// Materials Atlas - data checks. Runs inside the page, against the same data and checker the user gets.
// BASE=http://localhost:8765/ node data-check.mjs     (CHROME=/path uses an installed Chrome)
import { chromium } from 'playwright';
const BASE = process.env.BASE || 'http://localhost:8765/';
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {});
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE); await p.waitForTimeout(1500);
// Shown on the card but deliberately not scored. Each needs a reason; anything else fails.
const KNOWN = { '12.9|C': 'the limit depends on which designation the maker used (said on the card)', 'Type 1|Si': 'the limit depends on carbon, boron or alloy steel (said on the card)' };
const res = await p.evaluate(KNOWN => {
  const o = [], bad = (k, n, t) => o.push(k + ' | ' + n + ' | ' + t);
  const rg = x => { if (x == null) return null; if (typeof x === 'number') return [x, null]; const m = String(x).match(/^\D{0,3}(\d+(?:\.\d+)?)\s*(?:[–-]\s*(\d+(?:\.\d+)?))?/); return m ? [+m[1], m[2] ? +m[2] : null] : null; };
  const seen = new Set(); let rows = 0, fieldsSeen = 0;
  DATA.forEach((r, i) => {
    rows++; const n = r.g + ' | ' + r.s + ' | ' + r.c, id = n + '|' + (r.form || '');
    if (seen.has(id)) bad('same row twice', n, ''); seen.add(id);
    if (!r.src || r.src.trim().length < 8) bad('no source', n, '');
    if (!['SPEC', 'TYP', 'MFR'].includes(r.st)) bad('unknown status', n, r.st);
    if (r.st === 'SPEC' && !editionOf(r) && !/(19|20)\d\d|[A-Z]\d+M?-\d\d/.test(r.s + ' ' + r.src)) bad('no edition named', n, r.src);
    for (const [m, k, l] of [[r.ym, r.yk, 'yield'], [r.tm, r.tk, 'tensile']]) {
      const a = rg(m), c = rg(k);
      for (const z of [a, c]) if (z && z[1] != null && z[0] > z[1]) bad('minimum above maximum', n, l + ' ' + z.join('–'));
      if (a && c) { if ((a[1] == null) !== (c[1] == null)) bad('range in one unit only', n, l + ' ' + m + ' / ' + k);
        [0, 1].forEach(j => { if (a[j] != null && c[j] != null && Math.abs(a[j] - c[j] * 6.894757) > Math.max(6, a[j] * .012)) bad('MPa and ksi disagree', n, l + ' ' + m + ' / ' + k); }); }
    }
    const y = rg(r.ym), t = rg(r.tm); if (y && t && y[0] > t[0]) bad('yield above tensile', n, r.ym + ' / ' + r.tm);
    // a tensile range that is only in the note never reaches the checker (found 2026-12-22: S355J2, SS400, Q235B)
    if (r.st === 'SPEC' && t && t[1] == null) for (const m of String(r.n || '').matchAll(/(\d{3,4})\s*[–-]\s*(\d{3,4})\s*MPa/g))
      if (+m[1] === t[0] && +m[2] > t[0]) bad('tensile maximum only in the note', n, m[0]);
  });
  // the card's chemistry against what the checker scores, grade by grade
  const S = document.getElementById('chkGrade');
  for (const op of [...S.options].filter(x => x.value)) {
    S.value = op.value; S.dispatchEvent(new Event('change', { bubbles: true }));
    if (!chkEnt || chkEnt.ns) continue; const F = {}; chkFields().forEach(f => F[f.e] = f);
    const rules = (CHKRULES[chkKeyOf(chkRow)] || []).flatMap(x => x.need);
    for (const e in F) { fieldsSeen++; if (F[e].min != null && F[e].max != null && F[e].min > F[e].max) bad('minimum above maximum', op.textContent, e); }
    const card = chkRow.chemMap || {};
    for (const e in card) { const c = card[e], f = F[e]; if (c.rem || (f && f.rem) || rules.includes(e)) continue;
      if (!f && KNOWN[chkRow.g + '|' + e]) continue; if (!f) bad('on the card, not in the checker', op.textContent, e + ' ' + fmtRange(c));
      else if ((c.min ?? null) !== (f.min ?? null) || (c.max ?? null) !== (f.max ?? null)) bad('card and checker disagree', op.textContent, e + ' card ' + fmtRange(c) + ', checker ' + fmtRange(f)); }
    for (const e in F) if (!card[e] && !F[e].rem && !F[e].cap && Object.keys(card).length) bad('in the checker, not on the card', op.textContent, e + ' ' + fmtRange(F[e]));
  }
  // every edition note has a known label and belongs to at least one row
  for (const e of EDWATCH) { if (!EDK[e.k] || !e.n || !e.t) bad('edition note without a label', e.m, e.k); if (!DATA.some(r => (r.s + ' | ' + editionOf(r)).includes(e.m))) bad('edition note matches no row', e.m, ''); }
  const m = DATAREV.match(/· (\d+) GRADE.*?· (\d+) CHEM/); if (!m || +m[1] !== DATA.length) bad('row count in the footer is wrong', DATAREV, String(DATA.length));
  return { o, rows, fieldsSeen };
}, KNOWN);
await b.close();
errs.forEach(e => res.o.push('JavaScript error | ' + e));
res.o.forEach(x => console.log('FAIL ' + x));
console.log(`${res.rows} rows and ${res.fieldsSeen} scored limits checked, ${res.o.length} problem(s)`);
process.exit(res.o.length || res.rows < 400 || res.fieldsSeen < 1000 ? 1 : 0);

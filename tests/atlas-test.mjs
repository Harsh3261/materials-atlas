// Materials Atlas - automated test. Reads the site only; it changes nothing online.
// GitHub runs this on every update (.github/workflows/test-and-publish.yml).
// Setup:  npm i playwright && npx playwright install webkit chromium
// Run:    node atlas-test.mjs            (iPhone-size Safari engine, iPhone-size Chrome, desktop Chrome)
//         node atlas-test.mjs chrome     (Chrome only, if WebKit will not install)
//         BASE=http://localhost:8000/ node atlas-test.mjs   (test a local copy)
import { webkit, chromium, devices } from 'playwright';
import fs from 'node:fs';
const BASE = process.env.BASE || 'https://harsh3261.github.io/materials-atlas/';
const only = process.argv[2];
const opt = process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {};
const phone = devices['iPhone 14'];
const { defaultBrowserType, ...phoneOpts } = phone;
const RUNS = [
  { name: 'iphone-safari-engine', type: webkit, ctx: phoneOpts, launch: {} },
  { name: 'iphone-size-chrome', type: chromium, ctx: phoneOpts, launch: opt },
  { name: 'desktop-chrome', type: chromium, ctx: { viewport: { width: 1280, height: 800 } }, launch: opt },
].filter(r => !(only === 'chrome' && r.type === webkit));

// [grade, start of standard, values typed in, expected result]. All values are made up for testing.
const CERTS = [
  ['E355', 'EN 10305-1', { C: .18, Si: .3, Mn: 1.4, P: .02, S: .02 }, 'CONFORMS'],
  ['E355', 'EN 10305-1', { C: .18, Si: .3, Mn: 1.4, P: .02, S: .038 }, 'NOT DECIDED'],
  ['E355', 'EN 10305-1', { C: .25, Si: .3, Mn: 1.4, P: .02, S: .02 }, 'DOES NOT CONFORM'],
  ['E355', 'EN 10297-1', { C: .18, Si: .3, Mn: 1.4, P: .028, S: .03 }, 'CONFORMS'],
  ['E235', 'EN 10297-1', { C: .18, Si: .2, Mn: 1, P: .02, S: .03 }, 'DOES NOT CONFORM'],
  ['A516 Grade 70', 'ASTM A516', { C: .2, Mn: 1.1, P: .01, S: .005, Si: .3 }, 'CONFORMS'],
  ['A516 Grade 70', 'ASTM A516', { C: .29, Mn: 1.1, P: .01, S: .005, Si: .3 }, 'NOT DECIDED'],
  ['A105', 'ASTM A105', { C: .25, Mn: 1.3, P: .01, S: .01, Si: .2, Cu: .1, Ni: .1, Cr: .1, Mo: .02, V: .01 }, 'CONFORMS'],
  ['A105', 'ASTM A105', { C: .25, Mn: 1.5, P: .01, S: .01, Si: .2, Cu: .1, Ni: .1, Cr: .1, Mo: .02, V: .01 }, 'NOT DECIDED'],
  ['A105', 'ASTM A105', { C: .30, Mn: 1.5, P: .01, S: .01, Si: .2, Cu: .1, Ni: .1, Cr: .1, Mo: .02, V: .01 }, 'DOES NOT CONFORM'],
  ['A105', 'ASTM A105', { C: .15, Mn: 1.7, P: .01, S: .01, Si: .2, Cu: .1, Ni: .1, Cr: .1, Mo: .02, V: .01 }, 'DOES NOT CONFORM'],
  ['A106 Grade B', 'ASTM A106', { C: .29, Mn: 1.2, P: .01, S: .01, Si: .2 }, 'DOES NOT CONFORM'],
  ['S690QL', 'EN 10025-6', { C: .16, P: .023, S: .002 }, 'NOT DECIDED'],
  ['1.4057', 'EN 10088-3', { C: .17, Si: .4, Mn: .7, P: .02, S: .01, Cr: 16, Ni: 1.8 }, 'CONFORMS'],
  ['1.4404', 'EN 10088-3', { C: .02, Si: .4, Mn: 1.7, P: .03, S: .02, Cr: 17, Ni: 10.5, Mo: 2.3, N: .05 }, 'CONFORMS'],
  ['1.4404', 'EN 10088-3', { C: .02, Si: .4, Mn: 1.7, P: .03, S: .02, Cr: 17, Ni: 10.5, Mo: 2.7, N: .05 }, 'NOT DECIDED'],
  ['1.4404', 'EN 10088-3', { C: .02, Si: .4, Mn: 1.7, P: .03, S: .02, Cr: 17, Ni: 10.5, Mo: 3.1, N: .05 }, 'DOES NOT CONFORM'],
  ['1.4401', 'EN 10088-3', { C: .05, Si: .4, Mn: 1.7, P: .03, S: .02, Cr: 17, Ni: 10.1, Mo: 2.7, N: .05 }, 'DOES NOT CONFORM'],
  ['S355J2', 'EN 10025-2', { C: .19, Si: .3, Mn: 1.4, Cu: .2 }, 'CONFORMS'],
  ['S355J2', 'EN 10025-2', { C: .215, Si: .3, Mn: 1.4, Cu: .2 }, 'NOT DECIDED'],
  ['S355J2', 'EN 10025-2', { C: .23, Si: .3, Mn: 1.4, Cu: .2 }, 'DOES NOT CONFORM'],
  ['E235', 'EN 10305-4', { C: .1, Si: .2, Mn: .5, P: .01, S: .012 }, 'CONFORMS'],
  ['E235', 'EN 10305-4', { C: .1, Si: .2, Mn: .5, P: .01, S: .02 }, 'DOES NOT CONFORM'],
  ['TP316L', 'ASTM A213', { C: .033, Mn: 1.2, P: .02, S: .01, Si: .4, Cr: 16.8, Ni: 10.5, Mo: 2.1 }, 'CONFORMS'],
  ['TP316', 'ASTM A213', { C: .05, Mn: 1.2, P: .02, S: .01, Si: .4, Cr: 16.8, Ni: 10.5, Mo: 2.1 }, 'NOT DECIDED'],
  ['8630', 'SAE J404', { C: .3, Mn: .8, Si: .25, Ni: .55, Cr: .5, Mo: .2, P: .01, S: .01, Cu: .2 }, 'CONFORMS'],
  ['ER70S-6', 'AWS A5.18', { C: .08, Mn: 1.3, Si: .9, P: .01, S: .01, Ni: .02, Cr: .02, Mo: .01, V: .01, Cu: .2 }, 'DOES NOT CONFORM'],
  ['7075', 'ASTM B209', { Zn: 5.6, Mg: 2.5, Cu: 1.6, Cr: .22, Fe: .6 }, 'DOES NOT CONFORM'],
  ['A563 Grade DH', 'ASTM A563', { C: .45, Mn: .8, P: .02, S: .03 }, 'CONFORMS'],
  ['A563 Grade DH', 'ASTM A563', { C: .45, Mn: .5, P: .02, S: .03 }, 'DOES NOT CONFORM'],
  ['A563 Grade D', 'ASTM A563', { C: .45, Mn: 1.4, P: .02, S: .1 }, 'NOT DECIDED'],
  ['A563 Grade A', 'ASTM A563', { C: .2, P: .05, S: .1 }, 'CONFORMS'],
  ['Class J', 'ASTM A668', { P: .02, S: .03 }, 'DOES NOT CONFORM'],
];
// [A grade, A condition contains, B grade, B condition contains, result of B for A, result of A for B]
const PAIRS = [
  ['304', 'hot-finished', '316', 'hot-finished', null, 'NOT INTERCHANGEABLE'],
  ['E355', '+SR', 'E235', '+SR', 'NOT INTERCHANGEABLE', 'NOT INTERCHANGEABLE'],
  ['1.4401', '≤160', '1.4404', '≤160', 'CONDITIONAL', 'CONDITIONAL'],
  ['A105', '', 'LF2', 'Class 1', 'CONDITIONAL', 'CONDITIONAL'],
];
// typed in search -> text the explanation box must contain
const HINTS = [['6061 T3', 'cold worked'], ['BKS', 'Stress relieved'], ['+SR', 'Stress relieved'], ['H1150', 'ageing temperature'], ['T651', 'stretch']];

// Search must never answer with a different metal. [typed, first grade shown (null = nothing shown), text the notice must contain]
const FINDS = [
  ['8630', '8630'], ['1026', '1026'], ['17-4 H1150', '17-4 PH'], ['A434 BD', 'Class BD'], ['1.7225', '42CrMo4'], ['C954', 'C95400'], ['A48', 'G2'], ['TP316L', 'TP316L'], ['A563 DH', 'A563 Grade DH'], ['A563', 'A563 Grade A'],
  ['C26000', null, 'C26000 is not in Atlas'], ['A1018', null, 'not in Atlas'], ['4145', null, 'different materials, not equivalents'], ['C45R', null, 'C45E'], ['C35E', null, 'not in Atlas'],
  ['7075-T651', null, 'Nothing matches all of'], ['EN 10305-2', null, ''], ['black oxide', null, 'cards linked above'], ['NBR', null, 'cards linked above'], ['FKM', null, 'cards linked above'],
];

const all = [];
for (const run of RUNS) {
  const out = []; const ok = (name, pass, detail = '') => { out.push({ run: run.name, name, pass: !!pass, detail: String(detail) }); console.log((pass ? 'PASS ' : 'FAIL ') + run.name + ' | ' + name + (pass || !detail ? '' : '  -> ' + detail)); };
  let b; try { b = await run.type.launch(run.launch); } catch (e) { console.log('SKIPPED ' + run.name + ' (browser not installed): ' + String(e.message).split('\n')[0]); all.push({ run: run.name, name: 'browser started', pass: null, detail: 'SKIPPED' }); continue; }
  const cx = await b.newContext(run.ctx), p = await cx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const step = async (name, fn) => { try { await fn(); } catch (e) { ok(name, false, 'test stopped: ' + String(e.message).split('\n')[0]); } };
  const tab = async id => { await p.click('#tab-' + id); await p.waitForTimeout(250); };
  const search = async t => { await tab('browse'); await p.fill('#q', t); await p.waitForTimeout(200); };

  await step('page loads', async () => {
    await p.goto(BASE, { waitUntil: 'load' }); await p.waitForTimeout(1500);
    ok('header shows the logo beside the name', await p.evaluate(() => { const h = document.querySelector('h1'), m = h.querySelector('.mark').getBoundingClientRect(), w = h.querySelector('.wm').getBoundingClientRect(), r = h.getBoundingClientRect(); return h.textContent.trim() === 'Materials Atlas' && m.width >= 36 && Math.abs(m.width - m.height) < 1 && m.right <= w.left && w.right <= r.right - 8; }));
    ok('page title and list are there', await p.locator('.famgrp').count() >= 17, await p.locator('.famgrp').count() + ' families');
    ok('first page is short (no cards built yet)', await p.locator('#results details.card').count() === 0);
    const f = await p.locator('footer').innerText(); ok('footer shows the data revision', /material rows/.test(f) && /R\d+/.test(f), f.slice(0, 120));
    console.log('     data: ' + (await p.locator('#footRev').innerText()));
  });
  await step('no sideways scrolling', async () => {
    for (const t of ['browse', 'check', 'compare', 'coat', 'tol', 'learn']) { await tab(t); const w = await p.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]); ok('no sideways scroll: ' + t, w[0] <= w[1] + 1, w.join(' > ')); }
  });
  await step('family and grade open on tap', async () => {
    await search(''); await p.locator('.famgrp > summary').first().click(); await p.locator('.gradegrp > summary').first().click(); await p.waitForTimeout(200);
    ok('tap family, tap grade, card appears', await p.locator('#results details.card').count() > 0);
  });
  await step('search explains conditions', async () => {
    for (const [q, want] of HINTS) { await search(q); const t = await p.locator('#condHint').innerText(); ok('search "' + q + '" explains it', t.includes(want), t.slice(0, 100)); }
    for (const [q, first, note] of FINDS) { await search(q);
      const r = await p.evaluate(() => { const g = document.querySelector('#results .gradegrp > summary'), c = g || document.querySelector('#results details.card .grade'), n = document.querySelector('#results .qnote'); return [c ? c.textContent.trim() : null, n ? n.textContent : '']; });
      ok('search "' + q + '" ' + (first ? 'finds ' + first : 'shows no other metal'), (first ? !!r[0] && r[0].startsWith(first) : r[0] === null) && r[1].includes(note || ''), r.join(' | ').slice(0, 160)); }
    await search('4145'); await p.locator('#results .qnote [data-qgo]').first().click(); await p.waitForTimeout(150); ok('a suggested grade opens with one tap', (await p.inputValue('#q')) === '4140');
    await search('17-4 H1150'); ok('17-4 H1150 lists only H1150 rows', await p.evaluate(() => [...document.querySelectorAll('#results details.card .cond')].length > 0 && [...document.querySelectorAll('#results details.card .cond')].every(e => /1150/.test(e.textContent))));
    await search('zzzzqq'); ok('nonsense search says no match', /No rows match/.test(await p.locator('#results').innerText()));
  });
  await step('cert check', async () => {
    for (const [g, s, v, want] of CERTS) {
      await tab('check');
      const val = await p.evaluate(([g, s]) => { const o = [...document.querySelectorAll('#chkGrade option')].find(o => o.textContent.startsWith(g + ' — ' + s) || (o.textContent.startsWith(g + ' ') && o.textContent.includes(s))); return o && o.value; }, [g, s]);
      if (!val) { ok('cert ' + g + ' ' + s, false, 'grade not in the list'); continue; }
      await p.selectOption('#chkGrade', val);
      for (const [e, x] of Object.entries(v)) await p.fill('#in-' + e, String(x));
      await p.click('#chkRun'); await p.waitForTimeout(150);
      const wd = await p.evaluate(() => [document.documentElement.scrollWidth, screen.width]); if (run.ctx.isMobile && wd[0] > wd[1] + 1) ok('result fits the screen: ' + g, false, wd.join(' > '));
      const rep = await p.evaluate(() => (/Disposition: ([^\n]*)/.exec(buildQualReport()) || ['', '?'])[1]);
      ok('cert ' + g + ' ' + s + ' ' + JSON.stringify(v), rep.startsWith(want), 'expected ' + want + ', got ' + rep);
    }
  });
  await step('compare and card links', async () => {
    for (const [ag, ac, bg, bc, wB, wA] of PAIRS) {
      await tab('compare');
      const ix = await p.evaluate(a => { const f = (g, c) => String(DATA.findIndex(r => r.g === g && r.c.includes(c))); return [f(a[0], a[1]), f(a[2], a[3])]; }, [ag, ac, bg, bc]);
      await p.selectOption('#cmpA', ix[0]); await p.selectOption('#cmpB', ix[1]); await p.waitForTimeout(150);
      const v = (await p.locator('.subcard .subv').allInnerTexts()).map(x => x.replace(/[^A-Z ]/g, '').trim());
      ok(`compare ${ag} with ${bg}`, v.length === 2 && (!wB || v[0] === wB) && (!wA || v[1] === wA), 'got ' + v.join(' / '));
    }
    const y0 = await p.evaluate(() => { window.scrollTo({ top: 200, behavior: 'instant' }); return window.scrollY; });
    await p.locator('#cmpOut [data-openrow]').first().click(); await p.waitForTimeout(800);
    const card = p.locator('#results details.card[open]').first();
    ok('Open A shows the right card', (await card.innerText()).includes('A105'));
    ok('card explains the condition', (await card.innerText()).toUpperCase().includes('WHAT THIS CONDITION MEANS'));
    const pos = await p.evaluate(() => { const b = document.querySelector('.backbar').getBoundingClientRect(), s = document.querySelector('#view-browse > .controls').getBoundingClientRect(); return [b.top, s.bottom, window.innerHeight]; });
    ok('Back button is visible and not under the search box', pos[0] >= pos[1] - 2 && pos[0] < pos[2], pos.map(Math.round).join(', '));
    await p.click('.backbar'); await p.waitForTimeout(1000);
    ok('Back returns to Compare', await p.locator('#view-compare').isVisible());
    const y1 = await p.evaluate(() => window.scrollY); ok('Back returns to the same place', Math.abs(y1 - y0) < 60, y0 + ' then ' + y1);
  });
  await step('share result', async () => {
    const pick = async (g, s, v, paste) => { await tab('check'); await p.evaluate(([g, s]) => { const S = document.getElementById('chkGrade'); S.value = [...S.options].find(o => o.textContent.startsWith(g + ' ') && o.textContent.includes(s)).value; S.dispatchEvent(new Event('change', { bubbles: true })); }, [g, s]);
      await p.fill('#chkPaste', paste || ''); for (const e in v) await p.fill('#in-' + e, String(v[e])); await p.click('#chkRun'); await p.waitForTimeout(150); await p.click('#chkShare'); return p.inputValue('#shText'); };
    let t = await pick('A105', 'A105M', { C: .2, Mn: 1 }); ok('share: a part-checked cert says so first', t.startsWith('NOT FULLY CHECKED: 2 of 10') && /Partial cert check/.test(t), t.slice(0, 120));
    const e355 = { C: .18, Si: .3, Mn: 1.4, P: .02, S: .02 };
    t = await pick('E355', 'EN 10305-1', e355); ok('share: a pass says strength was not checked', /All 5 elements/.test(t) && /Strength was not checked/.test(t), t.slice(0, 200));
    t = await pick('E355', 'EN 10305-1', { ...e355, S: .038 }); ok('share: a value to confirm becomes a question', t.startsWith('Please confirm: E355'), t.slice(0, 120));
    t = await pick('E355', 'EN 10305-1', { ...e355, C: .25 }); ok('share: a fail reads as a nonconformance', t.startsWith('Nonconformance: E355') && t.includes('C: cert 0.25 %, limit ≤ 0.22 %'), t.slice(0, 200));
    await p.fill('#shHeat', 'TEST1'); ok('share: heat number goes into the message and the saved check', (await p.inputValue('#shText')).includes('heat TEST1') && await p.inputValue('#svHeat') === 'TEST1');
    t = await pick('S355J2', 'EN 10025-2', { C: .15, Si: .3, Mn: 1.4, Cu: .1 }, 'Yield Strength 400 MPa Tensile Strength 700 MPa Elongation 25 %'); ok('share: good chemistry with a tensile fail is a nonconformance', t.startsWith('Nonconformance') && t.includes('limit 470–630 MPa'), t.slice(0, 200));
    await p.fill('#in-C', '0.16'); ok('share: disappears when a value changes', await p.locator('#chkShare').count() === 0);
    await p.fill('#chkPaste', ''); await p.click('#chkRun');
  });
  await step('saved check', async () => {
    await tab('check'); await p.click('#chkRun'); await p.waitForTimeout(300); await p.click('#svSave'); await p.waitForTimeout(200);
    ok('a check can be saved', await p.locator('#savedList .svrow').count() === 1);
    await p.reload(); await p.waitForTimeout(1200); await tab('check'); ok('saved check survives a reload', await p.locator('#savedList .svrow').count() === 1);
  });
  await step('coating and learn cards', async () => {
    await tab('coat'); for (const id of ['ct-pass', 'ct-fast', 'ct-phos', 'ct-black']) { await p.locator('#' + id + ' > summary').click(); await p.waitForTimeout(150); ok('coating card opens: ' + id, (await p.locator('#' + id).innerText()).length > 600); }
    await tab('learn'); await p.click('[data-lgo="seals"]'); await p.waitForTimeout(500); { const tx = await p.locator('#lt-seals').innerText(); ok('seal materials card opens with its tables', tx.length > 2000 && /EPDM/.test(tx) && /Shore A/.test(tx) && await p.locator('#lt-seals table').count() === 3); }
    await tab('learn'); await p.locator('#lt-glossary > summary').click(); ok('conditions glossary is filled in', (await p.locator('#condAll').innerText()).length > 3000);
  });
  await step('every card open', async () => {
    for (const id of ['check', 'compare', 'coat', 'tol', 'learn']) {
      await tab(id); await p.evaluate(id => document.querySelectorAll('#view-' + id + ' details').forEach(d => d.open = true), id); await p.waitForTimeout(400);
      const r = await p.evaluate(id => { const v = document.getElementById('view-' + id), b = v.getBoundingClientRect(); return { w: document.documentElement.scrollWidth, s: window.innerWidth, vis: b.height > 200 && getComputedStyle(v).opacity === '1' }; }, id);
      ok(id + ': page content is visible', r.vis); ok(id + ': fits the screen with every card open', r.w <= r.s + 1, r.w + ' > ' + r.s);
    }
  });
  await step('strength bars', async () => {
    const r = await p.evaluate(() => { const g = x => DATA.find(r => r.g === x), h = cmpBarsHTML(g('65-45-12'), g('80-55-06')); let bad = 0; DATA.forEach(x => { if (/undefined|NaN/.test(cmpBarsHTML(x, x))) bad++; }); return { h, bad }; });
    ok('Compare bars show MPa and ksi', /310 MPa \/ 45 ksi/.test(r.h) && /552 MPa \/ 80 ksi/.test(r.h)); ok('bars are clean for every row', r.bad === 0, r.bad);
  });
  await step('edition list', async () => { ok('Learn lists every edition check', await p.evaluate(() => document.querySelectorAll('#edAll .condx p').length === EDWATCH.length && EDWATCH.length > 20)); });
  await step('no SPC Tools link', async () => { ok('no SPC Tools link anywhere', !/spc.?tools/i.test(await p.evaluate(() => document.body.innerText + [...document.links].map(a => a.href)))); });
  await step('works offline', async () => {
    if (run.type === webkit) { console.log('     offline test is skipped in this engine; check it on the real phone'); return; }
    await p.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(1500);
    await cx.setOffline(true); await p.reload(); await p.waitForTimeout(1500); ok('opens with no internet', await p.locator('.famgrp').count() >= 17); await cx.setOffline(false);
  });
  ok('no JavaScript errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  await tab('browse').catch(() => {}); await p.waitForTimeout(1200); await p.screenshot({ path: 'shot-' + run.name + '.png' }).catch(() => {});
  all.push(...out); await b.close();
}
const f = all.filter(x => x.pass === false), s = all.filter(x => x.pass === null);
fs.writeFileSync('atlas-test-results.json', JSON.stringify(all, null, 1));
console.log(`\n${all.filter(x => x.pass).length} passed, ${f.length} failed, ${s.length} browser(s) skipped. Details: atlas-test-results.json`);
process.exit(f.length ? 1 : 0);

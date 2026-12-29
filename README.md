# Materials Atlas

A personal materials reference app for a quality engineer: chemical composition,
yield/tensile strength, elongation and hardness for engineering materials —
always tied to the **standard, product form and condition/heat treatment**,
because a strength without a condition is not a fact.

Live: https://harsh3261.github.io/materials-atlas/

## What it does

- **Materials** — dropdown by standard, family filters, full-text search,
  and reverse search (minimum yield, element content). Every strength is shown
  with its condition and a trust badge (below), plus its named source.
- **Compare** — two grades side by side: whether each can replace the other and why, with differences highlighted, and an
  equivalents panel that shows *where* cross-standard windows differ
  (e.g. 4140 vs GB/T 3077 42CrMo manganese windows) instead of just saying
  "equivalent".
- **Chemistry Checker** — type or paste a mill-cert chemistry (or load a
  .txt/.csv) and get an element-by-element PASS/FAIL against the grade's
  standard range. Results are scored against heat-analysis ranges. When
  "Product (check) analysis" is selected for a carbon or alloy bar grade
  (SAE J403/J404 chemistries, ASTM A311, A434), the permitted variations of
  ASTM A29 Table 5 (carbon) or Table 6 (alloy) are applied and named on each
  row (added 2026-12-12). For other standards the app still only warns that
  the governing standard's product-analysis variations must be checked. Materials whose standards set
  no chemistry limits (e.g. Dura-Bar cast irons, ASTM A536/A48) correctly
  return "not specified by standard" instead of a fake verdict.
- **CE calculator** — IIW carbon equivalent for weldability.
- **Learn** — one searchable page of six collapsible lessons: Quick rules,
  alloying elements, heat treatment, conditions glossary, which standard gives
  a number, and reading a cert (with a jump to the full checklist).
- **Qualify a Cert** — a 7-step mill-cert checklist with red flags folded in.
- **Saved checks and reports** — save a cert check (heat no., PO, supplier,
  checked by) on this device, and reopen it as a printable report / PDF.
- **Recently viewed** — the last 8 grades opened, as chips in Browse.

All processing is client-side: nothing entered or loaded into the app ever
leaves the device. Saved checks and recently viewed grades live in the
browser's localStorage on that device only. Certs can be loaded as pasted text, PDF or a photo. Photos
are read on-device (tesseract.js, vendored) and are never scored
automatically: every value read from a photo is shown back and low-confidence
or decimal-point-restored readings are flagged for checking against the cert
(a misread 0.08 vs 0.008 is the failure that matters).

## The badges (read this first)

- **SPEC MINIMUM** — the floor the standard guarantees. Below it = rejectable.
- **TYPICAL** — a published average (e.g. Alro mill-lab averages). Orientation
  only; never accept or reject against a typical. SAE bar grades (1018, 4140…)
  are chemistry-only standards (SAE J403/J404), so no spec strength exists —
  typicals are the honest best available.
- **MANUFACTURER** — the maker's own published data for that product
  (Dura-Bar). For A536 grades the name itself encodes the guaranteed minimums.

> Below a spec minimum is a rejection. Below a typical is just a Tuesday.

## Data provenance & verification

Data lives in two verified research files (kept outside this repo, in the
owner's Muse workspace: `research_notes/materials-app/`):

- The original build started from 66 grade-condition rows and 193 element
  ranges; the app now carries **500 grade-condition rows** (DATA REV R31, 2026-12-29), each with its
  standard, condition, trust badge and named source. Single-source values are
  flagged in their source text; anything not verifiable is withheld.
- Audit history (corrections, open items, test results) is logged round by
  round in `MUSE-NOTE.md`.

Rules used throughout: every value carries a source and a status; conflicts
between sources are logged (D1–D18 in the research files), never averaged;
anything that could not be verified is withheld, not filled in. Known traps
the data handles explicitly: ASTM A519's property table is headed "typical"
(not guaranteed); EN 10083-2/-3:2006 is withdrawn (Q&T steels now sit in
EN ISO 683-1/-2:2018, so open EN data is legacy-labelled); AR400 is not a
standard grade and is refused rather than listed.

Correction log (in-app values): **D11** — C36000 lead range is 2.5–3.7%
(ASTM B16 Table 1 + CDA), corrected from an initial 2.5–3.0 transcription.

Standard editions carried per row in the research data (examples of current
editions at build time: ASTM A519-24a, A513-25, A572-25, A240-25a, A514-22,
B16-24, B505-23, A36-19; GB/T 3077-2015; CSA G40.21-13 (R2023);
SAE J403 FEB2024 stabilized; EN 10088-1:2023). Where a value could only be
sourced from an older edition, the row says so.

## Files

- `index.html` — the whole app (single file, data embedded in readable tables).
- `manifest.json`, `sw.js`, `icon.svg` — PWA install/offline support.
  Service-worker cache name is versioned (see `CACHE` in `sw.js`);
  bump it on every published change.

## Look

"Real metals" (2026-12-29): near-black warm ground, a heat-tinted steel nameplate, and a rendered metal surface for each family
(`vendor/metal/`, made by `make.py`). Marcellus for headings, Mona Sans (slashed zero) for text and numbers. Pass = green, fail = red,
confirm = tan. No purple or yellow. The layer is `<style id="metal">`, switched on by `data-look="metal"` on `<html>`.

## Publish workflow (for whoever maintains this next)

1. Build/edit in Muse; verify against the research CSVs value-by-value.
2. Stage a byte-identical export in the publish folder.
3. Commit with a descriptive message; confirm the GitHub Pages build is green.
4. Verify on the live URL (anchors: 42CrMo 930/1080 MPa; C36000 Pb 2.5–3.7;
   checker test — 1018 with Mn 1.20 must return Mn FAIL).
5. Report repo, commits and live checks to the owner.
Round 5 stage 1 (2026-11-14): B505 aluminium-bronze roster (9 grades), C95400 chemistry completion (D54), C95500 corrected profile (D44), residual-cap scoring, 4140 HTSR + conditions glossary, checker smart fill, Identify-to-Verify handoff fixes. 96 grade-condition rows, 287 chemistry limits. B148 rows held pending B148-24 verification (D47).

### Typical values (orientation only)
Typical rows follow a fixed source order (decided 2026-12-13): a standard minimum where one exists; otherwise AISI handbook
typicals printed by two publishers (Machinery's Handbook Table 11a, ASM/MatWeb data sheets); otherwise two agreeing suppliers.
Conflicts show the lower strength and say so. A typical value is never an acceptance limit.

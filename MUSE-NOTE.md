# Note for Muse — Accuracy audit + product-analysis tolerances + AMS-QQ-N-290 (2026-12-12, v122, DATA REV R16)

Harsh asked for a thorough accuracy check and an overhaul, with additions that help hydraulic work.
**Audit method:** scripted checks over all 404 rows and 224 checker keys (MPa↔ksi conversions, yield ≤ tensile, display
chemistry vs checker limits, min ≤ max, duplicate tuples, rows sharing a checker key with different chemistry, edition labels,
hardness vs tensile plausibility), then spot checks against sources for the rows that failed or that matter most.
Clean: all MPa/ksi pairs within 3 %; no yield above tensile; no min > max; A311 Table 2 (62 rows) re-matched to an independent
reproduction (msci.org A311 Class B table); A513 DOM 1020 SR yield 55 ksi confirmed (McMaster A513 Type 5 listing); coating cards
B841 (classes, grades 5/8/10), B840 (grades 6/12/18), MIL-PRF-8625 Type III 0.002 ± 0.0004 in re-confirmed.

**Corrections (contradict earlier readings — flag):**
- 1020 Hot rolled (TYP): HB 137 → **HB 111** (137 is the 1022 figure).
- 1020 Cold drawn (TYP): row carried the 1018 CD values. Now **61 ksi / 51 ksi (421 / 352 MPa), 15 %, HB 121** (was 64/54, 24 %, HB 126).
  Sources: SAE J1397 estimated properties as reproduced by Summit Steel ("Estimated Minimum Values") + Smiths Metal Centres 1020
  sheet (420/350 MPa, 15 %, HB 121); Pivot Pins confirms the table is SAE J1397, ¾–1¼ in bar. The other J403 typical rows
  (1018, 1045 HR/CD, 12L14 CD) match J1397 exactly — their "Alro average" label is really the J1397 estimate table.
- A572 Grade 65: the two thickness bands shared one checker key, so the checker scored C ≤0.26 with Mn ≤1.65 — looser than
  either band. Split into **"A572 Grade 65 (≤½ in)"** (C ≤0.26 & Mn ≤1.35, or footnote H: C ≤0.21 & Mn ≤1.65) and
  **"A572 Grade 65 (>½–1¼ in)"** (C ≤0.23, Mn ≤1.65). Sources: A572-12a Table 2 (astm.org preview), A572-12 footnote H (ANSI
  preview), Baco Enterprises + Wikipedia band values.
- A519 4140 checker key held 4 duplicate tuples (merged first-wins, harmless) — removed.

**Added:**
- **Product-analysis tolerances (Check a Cert).** With "Product (check) analysis" selected, bar grades under SAE J403/J404,
  ASTM A311 and A434 are re-judged against **ASTM A29 Table 5 (carbon) / Table 6 (alloy)**: each out-of-range element shows
  the tolerance, the new limit and the table. Free-cutting 11xx/12xx S (and 12xx P) are not rejected on product analysis
  (footnote). Sources: A29/A29M-05 published text (all rows) × Charter Steel Technical Reference Guide (all carbon rows; alloy
  values and range counts) × SA-29 / A29-11 / A29-12e1 reproductions (C, Mn). A29-26 is current and was not readable.
  Not applied to EN/GB/JIS, case-hardening, stainless, plate, tube or non-ferrous rows. SAE J409 not verified.
  Tests run headless: 1045 C 0.52 → PASS (limit 0.53), Mn 0.94 → FAIL (limit 0.93); 4140 Cr 0.78 → PASS (limit 0.75);
  12L14 S 0.40 → not rejectable; heat-analysis mode unchanged.
- **AMS-QQ-N-290D nickel plating** in the Electroplated nickel card: Class 1/2 and Class 1 Grades A–G
  (0.0016 / 0.0012 / 0.0010 / 0.0008 / 0.0006 / 0.0004 / 0.0002 in). Sources: NASA JSC PRC-5004 Rev E (2026) × GlobalSpec
  AMS-QQ-N-290D record × Engineers Edge and Advanced Plating Technologies tables.

**Housekeeping:** GAPS #6 was stale (C86300 is already in the atlas, mechanicals two-sourced) — closed. README counts and the
product-analysis description updated. Saved-check reports say whether A29 variations were applied.
Checks: page loads headless (desktop and 390 px) with no page errors. sw.js → materials-atlas-v122-audit1. DATAREV R16
(404 rows, 1304 chemistry limits). selftest/golden.json lives in the Muse workspace, not this repo — its pinned hashes for
DATA, CHEMROWS, CHEMSTD and CHKRULES need refreshing.

**Not done / proposed next (needs sources or go-ahead):**
- ASTM B650 (engineering chromium) thickness classes — only blog summaries found, which disagree; not added.
- EN 10305-1 E355 +C / +LC / +A rows — no clean second source found this round.
- Alloy J404 typical rows (4130/4140/4340/8620): no independent copy of the source table found to re-pair them.
- A572 Grade 65 thickness band: newer A572 editions may extend Grade 65 plate to 2 in (SSAB lists Gr 65 to 2.00 in; an A572-21
  sample snippet shows >½–2 in). Rows still say >½–1¼ in. Flag.

# Note for Muse — What the new editions changed, from free official previews (2026-12-09, v121)

Harsh asked to search further for the new editions. No DATA rows changed (DATAREV stays R15); EDWATCH texts and the B841 card only.
Sources: legitimate free copies only, meaning official previews and samples (ANSI WebStore ISO previews, iTeh authorized
samples), store.astm.org pages and ASTM work items. Unauthorized uploads were not used.
- **ISO 683-3:2022 — a value change. Contradicts the stored 2019 reading.** The Foreword (ANSI ISO preview) says "the lower
  silicon content in Table 3 has been deleted and replaced by a new option in Clause A.4". In the iTeh 2022 sample, Table 3 reads
  Si ≤0.40. The 27 rows still show the 2019 range, Si 0.15–0.40, so a 2022 cert with Si below 0.15 would be wrongly flagged.
  For 16MnCr5, 20MnCr5, 18CrNiMo7-6 and 17CrNi6-6, the C, Mn, P, S, Cr, Mo and Ni limits read the same as the stored rows; for
  20NiCrMo2-2 the reading is condensed (one source). New grades 23MnCrMo5-5-4 and 17NiCrMoS6-4 are new scope, not added.
  Hardenability bands: no change is stated; not compared.
- A311-26: released Nov 2026; no free sample or summary of changes. A434-24: the only revision request found (WK90061) is
  editorial (terminology section). A193-26 revises -25. The -24 sample gives the same B7, B7M, B16 and B8 Class 1 minimums.
  Work item WK96380 (rounding SI and °C, fractions to decimals) may change printed SI values. A240-26: the revision requests found
  touch duplex hardness and a new ferritic grade, not 304/316. B841-26: its revision request was about baking and colour options.
Checks: page loads headless with no page errors. sw.js → materials-atlas-v121-edwatch2.
Flag for Satureday: should the 27 EN ISO 683-3 rows move to the 2022 Si limit (≤0.40)? The evidence is the official Foreword plus
the official sample table, both from ISO. That is one publisher, not two independent sources. Harsh to decide.
**Decision 2026-12-09 (Harsh): wait for an independent second source; rows unchanged. Tracked as GAPS #9.**


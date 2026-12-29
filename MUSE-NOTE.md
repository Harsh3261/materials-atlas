# Note for Muse — Why it looked dull, and the fix (2026-12-29, v153)

Harsh said the site looked dull and could not say why. Measured causes: the metal surfaces never went above about half brightness and two
dark overlays pushed them lower; ground, panels and secondary text were all brown-grey with a grain over them, which muddied copper and
blue; Marcellus has one light weight and looked faint.

**Metals.** `make.py` now grades every surface (`GRADE`): a set middle brightness, more contrast, a ceiling so white text still reads.
Highlights lose colour as they brighten, as on real metal; hot metal (`GLOW`) keeps its colour. The sheen uses `background-blend-mode:
overlay`, so it brightens the metal's own colour instead of laying white film on it. The bright band stays in the top third, above the text.
**Page.** Neutral graphite ground (#090A0C) and panels, cool light grey secondary text (#C6CDD5), brighter copper accent (#FFA477). The grain
is off the page. The chosen tab is a lit copper key. Each result card has a bar of its own metal along the top edge.
**Type.** Same typefaces. Marcellus headings and the name carry a hairline stroke for body. The name is white and light copper.
**Wording.** Intro and the note under the search box shortened; the disclaimer is unchanged.

Checked: 98 labels on metal measured against the pixels behind them, average contrast 6.8:1 or better, brightest 5 % of pixels 4.7:1 or
better. Blues measured at hue 195 to 216 (no violet). Icon, status bar and manifest colours moved to the new ground. No data change (R32).

---

# Note for Muse — 3D emblem, raised lettering, search well (2026-12-29, v152)

Harsh asked for a more impressive logo ("3D looking, worthy of the site"), the fonts at the top, and the UI.

**Emblem.** The unit cell is now a solid machined steel cube lit from the top left: bright top face, mid-steel left face, blued right face,
copper balls set into each face centre (the FCC signature), steel studs on the corners, a ground shadow. Same drawing in the header
(inline SVG, ids `mk…`) and in `icon.svg` / `icon-180/192/512.png`. The drawing script is `vendor/metal/mark.py`.
**Lettering.** The name is raised metal: ivory-to-steel gradient for "Materials", light copper for "Atlas", with a light top edge and a
hard dark edge below (CSS `filter: drop-shadow`, because `text-shadow` shows through gradient text). Still Marcellus, sentence case.
Lead sentence 21.5 px. **Search field.** Inset well with a magnifier icon; the placeholder ends in an ellipsis when it does not fit.
Screen look only; print unchanged (mark hidden). Checked at 320, 390, 768, 1280 px and in the short header: nothing overflows.
No purple, no yellow. No data change (DATAREV stays R32).

---

# Note for Muse — Seal materials card (2026-12-29, v151)

Harsh gave the go-ahead for the seal card (new scope, GAPS 31). His answer did not pick between "narrowest range" and "each maker side by
side", so the narrower range is in the table (the Atlas rule for disagreeing sources) and each maker's figure is in the bullets under it.
Easy to switch if he prefers the other layout.

**Where.** Learn, card 14 `lt-seals`, chip "Seals". Searching NBR, FKM, polyurethane or D2000 in Materials now says no material has that
name and links to the card. No DATA rows, so DATAREV stays R32.

| Code | Shown | Freudenberg (Dichtomatik) | Trelleborg text (in the Max Spare guide) |
|---|---|---|---|
| NBR | −30 to +100 °C | −30 to +100 | −30 to +100 (short +120) |
| HNBR | −30 to +140 °C | −30 to +150 | −30 to +140 (short +160) |
| FKM | −20 to +200 °C | −25 to +200 | −20 to +200 (short +230) |
| EPDM | −45 to +150 °C; sulfur cured +130 | −50 to +150; −45 to +130 | −45 to +150; −45 to +130 |
| AU / EU | −30 to +80 °C | −30 to +100 (TPU; +60 in water) | −40 to +80 in a table, −50 to +110 in the text |
| PTFE | −200 to +260 °C | −200 to +260 | not read; Parker catalogue 5291 gives −450 to +550 °F |

Fluid notes are two-sourced: EPDM not for mineral oil (Freudenberg, Trelleborg oil rating, Power & Motion); FKM not for glycol brake fluid
or steam (Freudenberg, ERIKS). D2000 type and class tables, M, grade, hardness and tensile digits and suffix letters agree in the D2000
texts, All Seals, Elasto Proxy and the Gallagher article.

**Flags.** (1) The polyurethane range is a choice between three printed ranges; the card says so. (2) The Max Spare guide is a seal maker's
reprint that matches the Trelleborg (Busak+Shamban) guide sentence for sentence; it is cited as that. (3) Which rubber a D2000 letter pair
means is left out: one source. (4) "FPM means FKM" and "Buna-N means NBR" are naming notes, each seen once in a maker's list.

**Tests.** Search cases for NBR and FKM, and one that opens the card. Cache `materials-atlas-v151-seals`.

---

# Note for Muse — Logo in the header (2026-12-29, v150)

Harsh asked for the logo in the header to look good. The nameplate had the name only, pushed to the bottom-left with empty steel above it.
Now the app icon's unit cell (steel lattice, three copper face-centre atoms) sits in a dark recessed well at the left of the nameplate, with the
name beside it, centred top to bottom. Inline SVG in the `h1` (`.mark` + `.wm`), sized in em so it scales with the name; hidden outside the
screen look, so print is unchanged. Checked at 320, 390, 768 and 1280 px and in the short header on the other tabs: nothing overflows.
One test added. No data change (DATAREV stays R32).

---

# Note for Muse — Full audit, six nut rows, edition notes (2026-12-29, v149, DATA REV R32, 506 rows)

Harsh asked for an audit of all data and for what is still needed to be added.

**What was audited.** All 500 rows (strength, elongation, hardness, size bands), all 257 checker chemistry entries, and the 13 coating and
7 tolerance cards were read against independent knowledge of the standards. Nine values that looked wrong were then checked against sources.
Eight of the nine turned out to be right as stored (the doubt came from older editions). None of the stored numbers changed.

| Checked | Result | Sources read today |
|---|---|---|
| A574 hardness 39–44 / 37–44 | Right for -17 and later. Up to -16 the max was 45. Note added to both rows | A574-00 and -16 texts (45), a -17 copy (44) |
| A668 Class J, TC 10–20 in, HBW 207–255 | Right | Portland Bolt table |
| A668 sulfur 0.025 all classes | Right per the standard. **Conflict recorded:** Portland Bolt shows 0.050 / 0.040 | A668-14 redline and A668-23 previews (both 0.025) |
| A434 last band "over 7 to 10 in" | Right for -18. The -06 (2012) text ends at 9½ in with the same strengths. Note replaces the old "single reproduction" flag on BB, BC, BD | A434-18 preview, A434-06 (2012) preview |
| 431 under A240 | Right (came over from withdrawn A176) | Total Materia A240 S43100 entry, A176-99 text |
| A105 hardness 137–197, A354 BD single band, A311 RA 23 % | Already explained on the rows; left as is | — |
| SAE J403 P 0.040 / S 0.050 | Right for bar | ASTM A1040 long-product columns |
| A519 hot-finished card said "current edition -23" | **Fixed:** -24a is current (matches the row labels) | ASTM store listing |
| A519 1026 typical rows | **Flag, not changed** — see below | Sanon Pipe copy of the table |

**Flag for Satureday (contradicts a recorded reading).** The three "A519 1026" rows (CW 75/65/5 %/RB 80, SR 70/55/8 %, N 55/36/22 %/RB 60)
match what one copy of the A519 typical table prints under **1025**, and that copy has no 1026 line. The two supplier reproductions used
before quote the values for 1026. The standard's chemistry table lists both grades (Mn 0.30–0.60 and 0.60–0.90). The rows are typical values
and not scored, so nothing unsafe follows, but the grade label may be wrong. A sentence on each row says so. GAPS 37. Needs the A519 table.

**Added: ASTM A563 nuts** (family Fasteners & bolting, standard label "ASTM A563/A563M", coarse thread). Sources: A563-15 and
A563/A563M-21 texts (Tables 1 and 3) and the Portland Bolt page.

| Grade, style, size | Proof load plain / zinc, ksi | Hardness | Chemistry scored |
|---|---|---|---|
| A, hex, ¼–1½ in | 90 / 68 | HBW 116–302, HRB 68 to HRC 32 | C ≤0.55, P ≤0.12, S ≤0.15 |
| A, heavy hex, ¼–4 in | 100 / 75 | same | same |
| C, heavy hex, ¼–4 in | 144 / 144 | HBW 143–352, HRB 78 to HRC 38 | same |
| D, heavy hex, ¼–4 in | 150 / 150 | HBW 159–352, HRB 84 to HRC 38 | C ≤0.55, Mn ≥0.30, P ≤0.04, S ≤0.05 |
| DH, heavy hex, ¼–4 in | 175 / 150 | HBW 248–352, HRC 24–38 | C 0.20–0.55, Mn ≥0.60, P ≤0.04, S ≤0.05 |
| DH, hex, ¼–1½ in | 150 / 150 | same | same (standard texts only; the supplier lists heavy hex) |

Conflicts recorded on the rows: Portland Bolt prints 248 as the Brinell minimum for grade D (standard: 159) and a manganese 0.30 minimum
for grades O to C (standard: none). The standard is shown. Checker: sulfur 0.05–0.15 on D / DH and 0.15–0.23 on A give "not decided"
with the reason (manganese 1.35 min; buyer approval). Fine-thread proof loads were read in one text only and are left out.

**Not added, and why.** Seal materials (GAPS 31): temperature limits differ between seal makers, so two agreeing sources per value is not
possible in the usual way; it needs a decision on how to show ranges. SAE J995, ISO 898-2, A194 2HM, 7075 / 2024 plate bands and the Asian
cylinder grades stay open (GAPS 26, 30, 36): not enough paired sources were read in this session.

**Tests.** Five checker cases (A563 DH pass and fail, D sulfur with high manganese, A pass, A668 Class J sulfur 0.030 fails) and two search
cases added. data-check: 506 rows, 1707 scored limits, 0 problems.

**Housekeeping.** Cache `materials-atlas-v149-audit`. DATAREV R32, 506 rows, 1559 chemistry limits. No company data used.

---

# Note for Muse — Metal look, search rebuilt, 36 rows added (2026-12-29, v148, DATA REV R31, 500 rows)

Harsh chose the look from a preview and asked for the search fix and the gaps to be done with it.

**Look.** New last style layer `<style id="metal">`, active through `data-look="metal"` on `<html>`. Each family has its own rendered surface in
`vendor/metal/` (procedural, no photos; the script is `vendor/metal/make.py`). Headings are Marcellus with its digits left out, because its 0 looks like
the letter O. Text and all numbers are Mona Sans with a slashed zero. No purple, no yellow (his words). Do not put digits back into Marcellus.
Text on every surface measured at 6.3:1 contrast or better.

**Search (safety fix).** `8630` used to show bronze C86200 first with a SPEC MIN tag, `1026` showed 38MnVS6, `C26000` showed C36000, and
`17-4 H1150` and `A434 BD` found nothing. Now every word must match, a designation matches from its start or not at all, and near-miss spelling is
only for plain words. An unknown grade gets "not in Atlas", with similar names offered as different materials. Tests cover all of these.

**Data, two sources each (named on every card).**
- S355J2 over 16 / 40 / 63 / 80 / 100 to 150 mm: ReH 345 / 335 / 325 / 315 / 295; A 22 / 21 / 20 / 20 / 18 %. C 0.20–0.22 is CONFIRM (thickness).
- SS400 235 / 215 / 205; Q235B 225 / 215 / 215 / 195 / 185 with A 26 / 25 / 24 / 22 / 21 %.
- 6061-T651 plate: 42 / 35 ksi, A 10 / 9 / 8 / 6 %; 40 ksi over 4 in. C36000 H02 rod: ≤½, 1–2, 2–4 and over 4 in.
- EN 10305-4 E235+N, E355+N. ASTM A213 TP304 / TP304L / TP316 / TP316L. 1026, 8630, E52100, 41L40. ISO 3506 A2-70, A4-70, A4-80 (no chemistry). ER70S-6.
- Conflicts: TP316 nickel starts at 10.0 or 11.0 (10–11 is CONFIRM); TP316L nickel stops at 14.0 or 15.0 (14–15 is CONFIRM).
- New Coatings cards: phosphate (MIL-DTL-16232G; H is current, not read) and black oxide (MIL-DTL-13924D, one copy of the free text).
Still open: GAPS 26–36. Not tested on a real iPhone.
sw.js → materials-atlas-v148-metal.

# Note for Muse — ksi on the Compare strength bars (2026-12-23, v147, data unchanged at R30)

- Harsh asked for ksi beside MPa. It is the row's stored ksi; a row without one shows a converted value marked ≈.
- Caption: hatched now reads "typical or maker's data" (MFR bars were called typical).
sw.js → materials-atlas-v147-bars-ksi.

# Note for Muse — Third edition round (2026-12-23, v146, DATA REV R30)

- EN 10088-3:2023 Table 2 read on the publisher sample: 1.4404 Mo 2.00–3.00 confirmed; the other limits for 1.4404, 1.4401 and 1.4301 match 2014. The 1.4404 card no longer says Mo is capped at 2.50.
- A479-23a: 2205 chemistry same. No free sample found for A106, A216, A311, A354, A434, A479 or A564 in the 2024 to 2026 editions.
sw.js → materials-atlas-v146-editions-3.

# Note for Muse — Second edition round (2026-12-23, v145, DATA REV R29)

- ERROR FIXED: A356.0-T6 tensile was 33 ksi / 228 MPa. B26/B26M-18 and the Aluminum Association table both give 34 / 235.
- EN 10088-3:2023 changed 1.4404: Mo 2.00–3.00 (was 2.00–2.50). Sources: EN 10088-1:2023 sample, data sheet citing EN 10088-3:2023 Table 2, foreword naming the grade. 2.51 to 3.00 is CONFIRM.
- 303 / 416: A582-22 prints no Mo limit; above 0.60 is CONFIRM, not FAIL.
- J524: small-tube elongation 25 % in DEC2007 against 30 % on distributor sheets; both shown. A2 annealed maximum is 248 HB (235 is H13).
sw.js → materials-atlas-v145-editions-2.

# Note for Muse — Edition comparison (2026-12-23, v144, DATA REV R28)

29 flagged standards compared with their newer editions as far as public texts allow.
- A105: Mn cap at low carbon is 1.65 in the -23 and -24 texts (iTeh sample, second copy of -24). Atlas had 1.35 from -05. Cap now 1.65; 1.35 to 1.65 is CONFIRM (one 2026 guide citing -26 still says 1.35).
- A350 LF2: the 22 % elongation is for a 4D round specimen (-24 text), so it is now scored on that basis. Strip 30 % is in the note only (one source).
- EDWATCH entries now carry n (name) and k (same / part / changed / updated / unread / unknown). Cards show the label first; Learn card 5 lists them all.
- "part" means nothing different was seen in what was read. It is not a full re-verification; the entry names what was not read.
sw.js → materials-atlas-v144-editions.

# Note for Muse — Share result, and tests on every update (2026-12-23, v143, DATA REV R27)

- Cert check: "Share result" under the verdict opens an editable message (nonconformance / please confirm / partial / pass). It says first when a check is partial,
  always says whether strength was checked, and a strength fail (from the pasted cert or the mechanicals step) makes it a nonconformance. "Copy check result" removed;
  "Copy check summary" is now "Copy full report" and carries a strength line.
- tests/: data-check.mjs (min/max order, MPa vs ksi, card vs checker, source, edition, a tensile max left in a note) and atlas-test.mjs. GitHub runs both on every push.
  The site is held back on a failure only after Settings > Pages > Source is set to "GitHub Actions"; until then a push still publishes straight away.
- Cards: A36 Si ≤0.40 and A572 Nb ≤0.05, V ≤0.15 are now shown. The checker already scored them; no limit changed.
sw.js → materials-atlas-v143-share.

# Note for Muse — Report date uses the local day (2026-12-22, v142, DATA REV R26)

- The chemistry and mechanical reports took the date from UTC, so any check after 7 or 8 pm in Ontario carried the next day's date. Use localDay(), not toISOString(), for a date a person reads.
- A105 card: Mn now shows 0.60–1.35 with the 1.05 base and carbon rule, like A106 and A516. The checker already applied it; no limit changed.
sw.js → materials-atlas-v142-local-date.

# Note for Muse — Tensile maximums now scored on three plates (2026-12-22, v141, DATA REV R25)

From an outside spot-check of 15 materials.
- S355J2 (470–630), SS400 (400–510) and Q235B (370–500 MPa): the maximum was only in the note, so the checker passed certs above it. It is now in tm.
  A max belongs in tm as "min–max", never only in the note. All other SPEC rows with a single tm were reviewed; none has a max in its note.
- 7075 B209: 9% elongation kept. B209M-14 prints 9 for 1.00–3.20 mm; B209-00 prints 8. Both editions named in the row. B209-21a itself was not read.
sw.js → materials-atlas-v141-tensile-max.

# Note for Muse — Page width in Safari (2026-12-22, v140, data unchanged at R24)

Found by a WebKit test run: Tolerances scrolled sideways on a phone.
- Cause: WebKit lets a select's long option text spill past its box. select now has contain:paint; keep it. The wide wall table was not the cause.
- Learn, Hardenability: the band table had no scroll box and widened the page. table.mass now sits in .tscroll, like the other wide tables.
- Changing tabs no longer starts from an invisible page. Cert check boxes line up when a label wraps.
sw.js → materials-atlas-v140-safari-width.

# Note for Muse — Cert check fits the phone again (2026-12-22, v139, data unchanged at R24)

On a phone, a check on 10 grades with an extra rule row (A105, A572 Gr 65, 321, 347, 6005A, A516, LF2, A106 B/C, WCB) made the page wider than the
screen and pushed the tab bar out of view. Rule rows (Mn/C trade-off, residual sums, Cu + named elements) now span the full table width.
Limits and results unchanged. After adding a CHKRULES entry, check the result at 390 px.
sw.js → materials-atlas-v139-rule-rows.

# Note for Muse — Jump to a material's card (2026-12-22, v138, data unchanged at R24)

Harsh asked for a way from Compare to a material's card. The Cert check tab did not have one either, so both do now.
- Compare: "Open A" and "Open B" above the result (one button when only one material is chosen). Cert check: a button under the grade, which follows the condition.
- openMaterial() clears Browse filters, opens the exact row and adds "← Back to …", which returns to the same tab and scroll position. Entries are kept.
- Recently viewed uses the same function, so its card no longer lands under the search strip.
sw.js → materials-atlas-v138-card-links.

# Note for Muse — SPC Tools references removed (2026-12-22, v136, data unchanged at R24)

Harsh asked for this. Removed: the footer button, the "In SPC Tools" search hints, and the "Open in SPC Tools" run chart on saved cert checks.
Do not add them back. SPC Tools itself was not touched. The old code is in commit 687d452 if it is ever wanted.
sw.js → materials-atlas-v136-no-spc.

# Note for Muse — Conditions explained, passivation and fastener cards (2026-12-22, v135, DATA REV R24)

Harsh did not know what 6061 T3 meant and asked for conditions to be explained, plus another search for the missing standards.
- CONDX: one list of condition and temper codes in plain words. Shown on every material card, in Compare, as a hint when a code is searched
  ("6061 T3", "BKS", "H1150"), and in full in Learn › Conditions glossary. Explanations only: no limits come from it. New conditions need an entry
  if no pattern matches (every current row has one).
- New coating cards: Passivation (ASTM A967-17 text) and Plated fasteners (F1941/F1941M-16 text, ISO 4042:2022 preview). Measuring is now card 11.
- Learn › Hardenability: A304 bands for six H-steels from Gerdau's databook. ONE SOURCE, labelled, not used by the checker.
- 5052 (B209) impurity limits added: B209M-04 text plus United Aluminum, Aalco (EN 573-3), BlueScope. 1473 limits.
- F1941 salt spray hours left out: the only copy found was garbled.
sw.js → materials-atlas-v135-conditions.

# Note for Muse — Gap closing and stainless bar (2026-12-22, v134, DATA REV R23)

Harsh gave the go-ahead to find and fill gaps. 19 new rows, 58 new limits (464 rows, 1468 limits). Two-source rule kept throughout.
- EN 10088-3 stainless bar: 1.4301, 1.4401, 1.4404 (to 160, 160–250 mm); 1.4057 QT800 / QT900 (to 60, 60–160 mm), the stainless rod grade.
  N 0.10 per the 2014 edition; 0.10–0.11 is CONFIRM (older editions). HB 215 is guidance only in the standard, so it is a note, not a limit.
- ASTM A350 LF2 Class 1 and 2: Charpy in Compare, both residual sums scored, Nb 0.02–0.05 CONFIRM.
- E235 hot-finished tube (EN 10297-1), five wall bands. S355J2H 80–100 and 100–120 mm.
- 7075 and 2024 (B209): impurity limits added, so the checker now scores Si, Fe, Mn / Cr, Ti (and Zn for 2024). The only existing rows changed.
- Edition watch: newer editions found for A106 (-26), A516 (-25), A216 (-26), A148 (-24), A350 (-26), EN 10088-3 (2023). Values not re-verified against them.
Withheld and why: GAPS.md.
sw.js → materials-atlas-v134-r23.

# Note for Muse — Plate, tube and steel castings added (2026-12-22, v133, DATA REV R22)

Harsh approved five additions. 23 new rows, 72 new checker limits (445 rows, 1410 limits). No existing row changed.
- S690QL, EN 10025-6: 3–50, 50–100, 100–150 mm. Ladle P 0.020 / S 0.010 (Kalmar K-standard, two mill/stockist tables). AZoM/Masteel and others
  quote 0.025 / 0.015, which is the S690Q limit; values in between are marked CONFIRM.
- A516 Grade 70, A516/A516M-17: two rows (to and over 1½ in). Carbon maximum depends on thickness (0.27 / 0.28 / 0.30 / 0.31): over 0.27 is CONFIRM.
- E355, EN 10297-1:2003, hot-finished tube: five wall bands. S355J2H, EN 10210-1:2006: four wall bands to 80 mm.
- A106 Grade B and C, A106/A106M-19a: Mn trade-off to 1.65 and residual sum ≤1 % scored by rule. Older editions stop at 1.35.
- New family "Steel castings": A216 WCB (-21; Mn trade-off to 1.28, residual sum) and A148 80-40 to 130-115 (-20). A148 limits only P and S.
- Compare: impact values for S690QL and S355J2H; A148 pairs always ask for a chemistry comparison.
Gaps left open: see GAPS.md 16–20.
sw.js → materials-atlas-v133-r22.

# Note for Muse — Short materials list (2026-12-22, v132, data unchanged at R21)

Harsh: the first page lists so many materials that scrolling takes too long.
- The Materials page opens as 16 family lines. A family opens to one line per grade (conditions, yield range); a grade opens to its cards.
  A grade with one row opens straight to its detail.
- 12 results or fewer (LIST_FLAT): full cards, as before. More: grouped. A broad search keeps families closed, except the one with an exact match.
- Sorting by strength lists cards in order inside each family, 20 at a time.
- The family buttons show only while a search or filter is on; otherwise the list does that job.
- Cards are built only when opened, so the first load puts 0 cards on the page instead of 422 (relevant to the 22 Nov iOS crash).
sw.js → materials-atlas-v132-shortlist.

# Note for Muse — Footer redone (2026-12-22, v131, data unchanged at R21)

Harsh asked for the bottom of the page to be consolidated and centred.
- One centred block: status key with the real badges, section-size note, data line, SPC Tools button, one credit line, safe mode line last.
- The two credit lines are now one: "Built by Harsh Patel · © 2026 · All rights reserved".
- The footer's counts and date are written from DATAREV, so there is no second copy to update.
sw.js → materials-atlas-v131-footer.

# Note for Muse — Interchangeability in Compare (2026-12-22, v130, data unchanged at R21)

Harsh asked for Compare to say whether two materials are interchangeable.
- Two results, one per direction (B in place of A, A in place of B): INTERCHANGEABLE / CONDITIONAL / NOT INTERCHANGEABLE, each with its reasons.
  Also included in "Copy comparison". Code: subCheck(), subHTML(), subText() above cmpRender().
- Uses only loaded limits: checker chemistry and standard caps, mechLimits(), KV where a row states it, condition, form, size band.
- NOT = a limit that cannot be met, alloying the other grade does not call for, or a lower guaranteed yield / tensile / elongation / RA.
  CONDITIONAL = windows overlap, no limit loaded, or condition, form or size differs. Typical and supplier values never give INTERCHANGEABLE.
- A strength gap of 3 MPa or less is CONDITIONAL (unit rounding between standards), not a fail.
- The old NEAR / XREF-ONLY banner is now one cross-reference line under the results. Ratings unchanged.
- Expect few INTERCHANGEABLE results: 4 of 177,662 ordered pairs (6005A profile and tube). Different standards almost always leave a cert check.
Checks: every ordered pair run without an error; known pairs read by hand; no page errors at phone and desktop width.
sw.js → materials-atlas-v130-interchange.

# Note for Muse — Cylinder grades added (2026-12-21, v129, DATA REV R21)

Harsh approved adding the cylinder-relevant gaps from the R20 audit. Rows 408 → 422; chemistry limits 1318 → 1338.
- **E235 / EN 10305-1:2016** (5 rows). Rm/ReH/A: +SR 420/350/16 · +N 340–480/235/25 · +C 480/–/6 · +LC 420/–/10 · +A 315/–/25.
  C ≤0.17, Si ≤0.35, Mn ≤1.20, P/S ≤0.025. Standard text × CTS Tubes.
- **17-4 PH / A564** (6 rows). ksi UTS/yield/El: H925 170/155/10 · H1025 155/145/12 · H1075 145/125/13 · H1100 140/115/14 ·
  H1150D 125/105/16 (24–33 HRC, a max as well) · H1150M 115/75/18. Boltport A564 × Atlas Steels or the A1082 table.
  **Conflict:** some web tables print 655 MPa / 18 % for H1150D; not used. H900 hardness now HBW ≥388 / HRC ≥40, so it can be checked.
- **38MnVS6 / EN 10267:1998** (current): +P, 30–120 mm, 520 / 800–950 / 12 %, Z 25. Saarstahl, Gerdau, Lucefin.
- **20MnV6: supplier data only (MFR badge).** No current bar standard. 450/580/16 to 25 mm, 420/550/16 to 80 mm (Lucefin × Alok; they may
  share an origin). Van Leeuwen publishes higher values; the lower are shown. Out-of-range → CONFIRM; full match → "WITHIN SUPPLIER LIMITS".
- **E355:** found by "ST52", "St52-3", "St 52.3". Small-tube note added (OD ≤30 and wall ≤3 mm: ReH 10 MPa lower), read in the standard text.
- **New CONFIRM cases:** E235/E355 S 0.025–0.040 (Option 2); 38MnVS6 V below 0.08 (Nb may replace V).
- Removed the EN 10305-1 edition-watch line that said the edition was unconfirmed (2016 text has been read).
Checks: headless, no page errors; no existing row lost; 29 test certs as expected. sw.js → materials-atlas-v129-cylinder-r21.

# Note for Muse — Data audit R20: corrections (2026-12-21, v128, DATA REV R20)

Harsh asked for an audit of errors and gaps, then approved the fixes. Rows 408 (unchanged); chemistry limits 1308 → 1318.
**Checker limits corrected**
- **C36000 / B16:** Pb 2.5–3.7 → **2.5–3.0** (B16-24 listing × CDA alloy record; 3.1–3.7 is C36010). **This contradicts an earlier
  reading**, which had replaced 3.0 with 3.7 from the -05 text.
- **304 and 316 / A240:** Si ≤0.75, P ≤0.045, S ≤0.030, N ≤0.10 added (Mn ≤2.00 also added to 316). Two A240 table texts each.
- **A514 Grade B:** Ti 0.01–0.10 added (A514-18 Table 1 preview × supplier table; -05 printed 0.01–0.04). Max thickness 1¼ in noted.
- **EN ISO 683-2, 22 rows** (34CrNiMo6, 41Cr4, 25CrMo4, 34CrMo4, 51CrV4): Si ≤0.40 → 0.10–0.40; Cu ≤0.40 added.
  **51CrV4 also Mn 0.70–1.10 → 0.60–1.00 and Cr 0.90–1.20 → 0.80–1.10** (Augustfehn, Einsal, IMS; old values were EN 10083-3).
**New result: CONFIRM** (neither PASS nor FAIL; disposition "NOT DECIDED") for two cases the chemistry cannot settle:
- Si below 0.10 on EN ISO 683-2 grades (allowed with other deoxidation); also applies to 42CrMo4, which used to FAIL.
- A36 P or S between 0.030 and the general limit (plate over 15 in wide is held to 0.030).
**Display and text**
- parseChem drops bracketed remarks and ignores sums: 6082 Ti showed "573–3", 6005A Mn showed the Mn+Cr sum, ISO 898-1 12.9 showed
  carbon as Al, and 8.8/9.8/10.9 showed one steel option's carbon as if it were the only one.
- A519 4140 normalized: 855 MPa / 124 ksi → 827 / 120 (stricter-value rule; the published pair does not convert).
- Stale notes fixed: B148 "not yet included", GB/T 3077 P/S (now 0.030, as scored), A572 Gr 65 "union caps".
Checks: headless, no page errors; all 408 rows compared before and after; 17 test certs gave the expected result.
sw.js → materials-atlas-v128-audit-r20. selftest/golden.json: CHEMROWS, STDCAPS, STDNOTES and DATA hashes need re-pinning.

# Note for Muse — Release checklist removed (2026-12-13, v127)

Harsh: the cert checker stays (the chemistry work is the point), but he does not want people to follow a checklist as a procedure.
- Removed Cert check "Step 3: Release checklist" (the seven tick boxes, counter, reset and "What qualified looks like").
- Its content moved to Learn › **Reading a cert** as reference notes (one card per topic, no numbering, no ticks), introduced as
  "not an inspection procedure — follow your own quality system". The Learn "Open the full checklist" button is gone.
- Cert check now lists its steps as Chemistry · Mechanical properties · Carbon equivalent. Quick start text updated.
- Quick rules summary reworded ("Ten points behind most questions about a cert"); "No condition, no number." → "Read the condition first."
- selftest/golden.json: the "qualify checklist" markup block no longer exists — remove its pinned hash. qualSync() is gone.
Checks: headless, no page errors; checker tests unchanged; Learn search finds the moved text. sw.js → materials-atlas-v127-nochecklist.

# Note for Muse — Interface pass (2026-12-13, v126)

Harsh asked for the whole interface to be reviewed: tabs that make sense, professional and understandable wording.
**Navigation:** tabs reordered by task and renamed — **Materials · Cert check · Compare · Coatings · Tolerances · Learn**
(was Browse & Search · Compare · Check a Cert · Learn · Coatings · Tolerances). Each tab has a line icon; on phones the bottom bar
shows icon + label in sentence case (no more hyphenated "TOLER-ANCES"). Element ids are unchanged (tab-browse, view-check, …).
**Materials tab:** header shortened to one sentence plus the disclaimer; the "one rule" box became a plain line under the search.
The search box is now first (full width) and "Start here" became **Quick start** below it, with plain task names (Check a mill
certificate · Look up a grade · Compare two grades). Filter labels rewritten (Minimum yield, Minimum tensile, Contains element…).
**Cert check:** headings "Step 1: Chemistry", "Step 1b: Mechanical properties…", "Step 2: Carbon equivalent…", "Step 3: Release
checklist"; run button "Check chemistry"; file picker styled; result and status lines now in the body font instead of monospace.
**Wording:** removed the footer slogan ("…just a Tuesday") and the stale "389 rows"; informal phrases replaced ("buys" → adds/gives,
"manufactures fake failures" → produces false failures, "STEEL NUMBER TRAP" → steel number caution, "falls off" → loses strength
through the section). Coatings and Tolerances intros rewritten; Compare panel titles plain ("Compare two grades", "Equivalent grades
are not identical"). Source lines on the re-sourced alloy rows now end "Verified 2026-12-13" (change history stays in this file).
**Layout:** Compare inputs now full width per column. Checked at 375, 768 and 1366 px: no page errors, no page-level horizontal scroll.
No data values changed. Checker tests re-run (product analysis, A572 bands, 6061, C95820, 16MnCr5) — same results.
sw.js → materials-atlas-v126-interface. Not touched: the qualify-checklist markup (hash-pinned in selftest) — its wording is unchanged.

# Note for Muse — Alloy typical values re-sourced (GAPS #14 closed) (2026-12-13, v125, DATA REV R19)

Harsh asked which sources are reliable for typical values and to decide. **Decision (standing for typical rows):**
1. A standard's minimum, where one exists (e.g. A434 classes for Q&T 4140/4340 bar) — always preferred.
2. Handbook typicals from the AISI data set (Bethlehem / Republic Steel, Metal Progress Databook), as printed in Machinery's
   Handbook Table 11a and in ASM/MatWeb data sheets — consistent, named heat treatment, 25 mm round. Two printings must agree.
3. Supplier / stockist typicals (Alro, Chicago Tube, etc.) only when two suppliers agree; they vary by mill and size.
   MatWeb is a reliable carrier of ASM data; MakeItFrom and similar sites are not used (their values do not trace to a table).
4. Where sources conflict, the lower strength is shown and the conflict is written in the row note (stricter-value rule).
**Applied (10 single-source Alro rows → 11 paired rows):**
- 4130: Annealed 865 °C 560/360 MPa (yield conflict 360 vs 460 — lower shown), 21.5–28.2 %, HB 156–217 (sources differ);
  Normalized 870 °C 670/435 MPa, 25.5 %, HB 197 (MH × MatWeb × compraco).
- 4140: Annealed 815 °C 655/417 MPa, 25.7 %, HB 197; Normalized 870 °C 1020/655 MPa, 17.7 %, HB 302 (MH × MatWeb/Elgin × compraco);
  Cold drawn annealed 105/85 ksi, 15 %, HB 215 (Chicago Tube × Alro 41L40; was 102/90 ksi); Q&T 540 °C 1055/903 MPa, 15.5–16 %,
  HB 311 (Alro × ASM-derived 1075/986 — lower shown).
- 4340: Annealed 810 °C 745/472 MPa, 22 %, HB 217; Normalized 870 °C 1282/862 MPa, 12.2 %, HB 363; Q&T 540 °C 1207/1145 MPa, 14 %,
  HB 352 (Alro × ASM-derived — agree).
- 8620: Normalized 915 °C 632/357 MPa, 26.3 %, HB 183; Annealed 870 °C 536/385 MPa, 31.3 %, HB 149 (MH × compraco).
- **Removed (no second source):** 4130 cold drawn annealed; 4130 Q&T water 845 / 480 °C; 8620 hot rolled and cold drawn
  (replaced by the handbook rows). Flag: earlier readings for these are withdrawn, not corrected.
Checks: headless, no page errors. Rows 408. sw.js → materials-atlas-v125-typicals.

# Note for Muse — Gap-closing round 1 (2026-12-13, v124, DATA REV R18)

Harsh asked to expand the research and close the open gaps. Results:
**Closed**
- **#9 EN ISO 683-3 Si** — all 27 rows moved to the 2022 limit **Si ≤0.40** (lower limit deleted; low-Si option Annex A.4) and
  relabelled EN ISO 683-3:2022. Independent confirmation Harsh asked for: Slovak national-body text STN EN ISO 683-3:2022
  (Foreword: "lower silicon content in Table 3 has been deleted…") + Trafileria Mauri 16MnCr5 and Sider Ticino 20MnCr5 data
  sheets citing EN ISO 683-3:2022 (Si max 0.40, no minimum). Other limits stay as read from the 2019 text (2022 Foreword lists no
  other Table 3 change). Edition-watch entry rewritten. **Flag:** 2019-edition certs with Si <0.15 now pass.
- **#5 6061 / B209** — checker now scores Fe ≤0.70, Mn ≤0.15, Ti ≤0.15 (AA Teal Sheets × BS EN 573-3 as printed by Aalco and
  Righton Blackburns). Card chemistry updated to match.
- **#3 C95820 tin** — **Sn ≤0.20** added to card and checker: B148-14 redline (0.02 struck, 0.20 inserted) × CDA alloy record.
- **#13 ASTM B650** — added to the Hard chrome card: B650-95(2023), Class 1 = 2.5–25 µm, Class 2 = over 25 µm (U.S. Chrome ×
  Armoloy × finishing.com letter quoting §4.1). No hardness given — sources did not agree.
**Narrowed**
- **#8 SAE J524 / J525** — current editions (J524_202512, J525_202511) are stabilizations with no technical change from the
  2016 revisions; edition labels now say so. Values still not tied to the 2016 text.
- **#12 SAE J409** — J409_202107 abstract says its tables were updated "to align with referenced ASTM standards"; supports
  using A29 for bars, values still unverified.
**Still open (why)**
- #1 MIL-DTL-32502 — ASSIST / EverySpec refuse the fetch tool; needs Claude in Chrome on Harsh's computer.
- #2 A354-26, #7 newer editions, #10 A29-26 — paywalled. Portland Bolt and Baco A354 tables (edition not stated) match the app.
- #4 B148 Cu + named elements — only CDA prints a value (C95820: 99.2 % min); one publisher.
- #11 A572 Gr 65 2-in band — still one readable copy.
- #14 alloy typicals — no second copy of the Alro table found.
Checks: headless, no page errors; 16MnCr5 Si 0.05 passes; 6061 B209 Fe 0.8 fails; C95820 Sn 0.15 passes. Chemistry limits 1308.
sw.js → materials-atlas-v124-gaps1.

# Note for Muse — Audit round 2: E355 delivery conditions, alloy typicals flagged, A572 Gr 65 evidence (2026-12-12, v123, DATA REV R17)

Scheduled continuation of the 2026-12-12 audit (Harsh asked for it to resume at 2:00).
**Added (3 rows, now 407):** EN 10305-1 E355 **+C** (Rm ≥640 MPa, A ≥4 %), **+LC** (Rm ≥580, A ≥7 %), **+A** (Rm ≥450, A ≥22 %).
No ReH is specified for these conditions; the standard's calculation-only ratios (ReH ≥0.8 / 0.7 / 0.5 Rm) are in the notes,
not shown as minimums. Sources, all agreeing: EN 10305-1:2016 Table 4 (published text), BS EN 10305-1:2002 Table 4, Mistal and
Botop tables. The +SR (450/580/10) and +N (355/490–630/22) rows re-match the 2016 text: edition now labelled EN 10305-1:2016,
the LEGACY badge removed. Closes the EN 10305-1 part of GAPS #8.
**Flagged:** the 10 SAE J404 alloy typical rows from the Alro guide (4130, 4140, 4340, 8620 — HR/CD/heat-treat columns) now carry a
SINGLE SOURCE badge. No independent copy of that table was found, and other published typicals differ (Chicago Tube 4140/42
annealed CF: 105/85 ksi, 15 %, HB 215 vs the row's 102/90 ksi, 18 %, HB 223). Values unchanged — typicals, orientation only.
**A572 Grade 65:** the A572-21 sample (iTeh, Scribd copy) shows Table 1 with two Grade 65 lines (plates 1¼ in and 2 in) and a
Table 2 line ">½–2 in" at C 0.23 / Mn 1.65 / Si 0.15–0.40; SSAB lists Gr 65 plate to 2.00 in. ASTM work item WK94811 (shapes to
2½ in for Gr 60/65) is open. One readable copy only — rows unchanged, GAPS #11 updated. Flag.
**Spot checks, no change:** ASTM B505 roster (26 rows) — strengths and elongations consistent with the earlier two-source
reading; A513 DOM rows; A434 BB/BC/BD.
**Not found again:** ASTM B650 thickness classes (only blog summaries).
Checks: headless load, no page errors; rows 407, chemistry limits 1304. sw.js → materials-atlas-v123-audit2.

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


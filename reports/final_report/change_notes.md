# Final report: change notes (read this first)

Every change to the final report starts here, in this order:
1. **What the instructor said:** the handwritten comments on the rough draft, written up as a checklist in
   [`docs/feedback_rough_draft.md`](../../docs/feedback_rough_draft.md) (IDs A1–A14, B1–B12, C1–C3, D1–D10,
   E1–E5).
2. **What Janset decided:** the team's instructions for each change, recorded below as they were given.
3. **What we changed:** in the repo (code, numbers, figures) and in the Google Doc "Final Report".

The model changes themselves (before / after / why) are in [`docs/model_changes.md`](../../docs/model_changes.md)
(C1–C13). This file is the working log that connects them to the report.

## Standing instructions (from Janset)

- **The report we edit** is the Google Doc copy "Final Report" in Janset's My Drive. The rough draft in the
  team folder ("Rough Draft - updated.docx") is never changed.
- **Every edit is a suggestion, in purple**, so the team can see it and accept or reject it.
- **Talk first, then change:** show the draft text or figure and wait for a yes, one item at a time.
- **Order of work:** C1–C2, C4, C5, C8, C9–C11 (fine as they are), C12, C13, then the C7 items one by one.
- **The target is fixed at R(2,920 h) ≥ 0.999 with 95% confidence;** it is not a setting.
- **Figures and results live in this folder** (`results/`, `financial/`), made by `analysis/final_report/`
  scripts, with every change logged here.
- Word documents stay outside the repo. Nothing is committed unless asked.

## Rules from the instructor that apply to every section

From `docs/feedback_rough_draft.md` (check before writing any text):
- Lead with the result: the best combination and its numbers (B10).
- One line at the start of each results subsection saying what we are doing and why (B12).
- Every chart states its goal and takeaway, is sorted meaningfully, and shows the 2.5th–97.5th band (A5, A7,
  A9, "Lessons" list).
- Units: FIT is a rate; failures per 1,000 vehicles is a count over the mission (A11).
- Equations on their own numbered lines, no underscores, no course references, every acronym defined (D1, D2,
  D4, D10).
- Numerals ("6 slots"), no contractions, "our simulator" (E2–E4).
- Kept because the instructor liked them: the zero-defects / 1 ppm paragraph ("NICE THIS"), FIT per vehicle,
  the failure-rate method, the shapes from the literature, the recall cost sources.

---

## C1–C2: TI is the model data; Renesas and ADI show how the input check flags (done 2026-12-07)

- **Instructor (A2):** "Where's the n? Should reproduce fine?", "weird, dunno why", "Is this necessary? Might
  distract." Add n, t, f to the validation table; explain in one sentence or move to Limitations.
- **Janset:** use all TI parts to show the model calculates accurately; use Renesas and ADI to explain how we
  flag them. Do not say they "don't reproduce". Check that they are not mentioned anywhere else in a way that
  contradicts this.
- **Repo:** no new numbers (A20, input check C9 already built).
- **Doc (purple suggestions):** 3.2 Data (data serve two purposes; acronyms; ISL78714 / MAX31730 as input
  check examples), 3.4 Limitations sentence, 4.1 three paragraphs on the flags, Table 4 result column and
  caption, 5 Discussion paragraph on the flags.

## C4: the exponential kept; lognormal and Weibull as a visible check (done 2026-12-07, rerun 2026-12-12)

- **Instructor (D7):** "cite a test instead" of the course for goodness of fit; shapes from the literature
  "great!" (D6).
- **Janset:** show it visually and give all the reasons we chose the exponential. Keep the note: the
  chi-square goodness-of-fit test needs failure times grouped into intervals, which HTOL reports do not give,
  so we try the lognormal and Weibull to see how much the answer depends on the assumption.
- **Repo:** `functions/life_check.py` (`life_model_check()`, 6 tests), figure `results/figures/c4_life_models.png`,
  table `results/tables/c4_life_models.csv`.
- **Doc:** 3.4 "four reasons" paragraph; 4.5 life-model paragraph, Figure 7 placeholder, Table 8.
- **Still to update in the doc (with C5):** the 4.5 text and Table 8 numbers. After the TI price fix and the
  report cost basis (2026-12-12) the recommended combination keeps 5 or 6 of its 6 suppliers under every model,
  not all 6; the slot that changes switches between tied hypothetical parts.

## C5: hypothetical suppliers in the results and financial impacts (done in the doc 2026-12-12)

- **Instructor:** A6 "Could be a cool heatmap" for the combinations; A7 parts figure "What's the goal of this
  chart? Maybe sort by FIT? Takeaway?"; A4 "Temperature has the largest effect: how did you determine that?";
  A5 the sensitivity dots were read as different combinations, show the range of the other combinations;
  A9 recall figure "Can you repeat for 2.5th so we see the band?"; A10 state the financial equations and how
  the bounds are made; A11 units of the combination table; A12 show the value against current practice;
  A14 recall cost for the final report; B10 lead with the result; B12 remind the reader what we are doing.
- **Janset:** in the dashboard the hypothetical suppliers got names, were combined in different ways and got
  prices; say what changed since 2026-12-03. Use the scenarios we had or the full number of combinations to
  show the results; new graphs are welcome if they represent the findings better (the instructor's comments on
  graphs). The financial impacts must be updated too. Use TI's real prices (approved 2026-12-12).
- **Repo (2026-12-12):**
  - TI rows of `data/examples/ti_and_hypothetical.csv` and `trade_off_demo.csv` now carry their own Sheet2
    price (were blank, so the slot average was used); dashboard example totals and their test updated.
  - `analysis/final_report/01_results.py` → `results/` and `02_financial_impacts.py` → `financial/`, on the
    4,096 TI + hypothetical combinations with the dashboard's cost basis ($520 per repair and per recalled
    vehicle, expected recall cost; A28).
  - Figures (each answers a comment): `results/figures/f1_parts.png` (A7), `f3_heatmap.png` (A6),
    `f4_reliability_vs_cost.png` (A12), `f5_temperature.png`, `f6_sensitivity.png` (A4, A5),
    `financial/figures/fin1_cost_breakdown.png` (A10), `fin2_recall_vs_temperature.png` (A9).
  - Numbers: `results/key_numbers.md`, `financial/key_numbers_financial.md`.
- **Doc (purple suggestions, 2026-12-12, after Janset's "Yes, insert it"):** text from
  [`drafts/c5_sections_4_5.md`](drafts/c5_sections_4_5.md).
  - 3.2: new paragraph on how the hypothetical suppliers were made (names, population, AEC-Q100 test designs,
    prices, labelled hypothetical, known truth).
  - 4: heading "Preliminary Results" → "Results"; intro now leads with the recommended combination (B10).
  - 4.2: purpose line (B12) + one paragraph; Table 5 replaced by a 7 × 7 table (one row per slot: TI and
    Hypothetical A/B/C as FIT estimate (95% max), recommended supplier), so the 24 candidates fit without an
    appendix; the full list is Figure 4.
  - 4.3: purpose line, picks paragraph, heatmap/cloud paragraph; Table 6 = recommended / cheapest to buy / least
    reliable with rate, count and total cost columns (A11); lowest-estimate pick in the text.
  - 4.4: purpose line + temperature paragraph. 4.5: purpose line, sensitivity paragraph, 1 ppm paragraph kept,
    Table 7 (11 settings; 2.5th percentile in the text), life-model paragraph and Table 8 with the 2026-12-12
    numbers (5 of 6 suppliers kept).
  - 5: first paragraph; 5.1 summary; 5.2 purpose line, equations (9)–(13) on their own lines (D1, A10), $520
    basis, Table 9 for the three choices, savings and the k / recall-cost sensitivity.
  - Figures 4–11 are placeholders "[Insert Figure N here: path]" with purple captions; the old figure images
    are suggested deletions. Janset inserts the PNGs by hand.
- **Still open:** the doc's table of contents must be refreshed (heading renamed); AEC-Q100 and the $520
  sources (dealer labour rate) get references in C12; Ford [29] and Atlas Copco [30] are no longer cited in 5.2.
  Section 3.5 does not yet describe the better-or-tied test (C8); 4.2 describes it in one sentence for now.

## Cost sources: real references for the repair and recall cost (repo done 2026-12-12)

- **Instructor:** A10 state the financial equations and how the bounds are made; A14 recall cost for the final
  report; D8 "Cite, date. Are these reputable vendors? Justify."; the recall cost sources got a check mark (keep
  sourcing everything).
- **Janset (2026-12-12):** before the next section, find real references for every cost number (labour, recall
  cost, prices), preferably from the car brands in the project charter (Mercedes-Benz 16V-899, Toyota J0V and H0U,
  BMW SI B01 09 24).
- **What the $520 used before:** 1.5 h (team assumption) × $146/h (a blog summary of Reynolds and Reynolds) + a $300
  module (a cybersecurity vendor's estimate). Only the labour rate traced to real data.
- **Sources found (all accessed 2026-12-12; text read from the PDFs):**

  | Cost item | Value | Source |
  |---|---|---|
  | Labour time, Toyota inverter assembly replacement (recall H0U, 6 × 2016 Prius) | 2.7 flat-rate hours (op code GGG82A; includes 0.1 h dealer admin) | Toyota dealer letter, NHTSA 17V-658, https://static.nhtsa.gov/odi/rcl/2017/RCMN-17V658-6685.pdf |
  | Labour time, Toyota hybrid inverter/ECU recall J0V (about 807,300 Prius and Prius V) | 0.5 h (software check/update only) up to 7.9 h (software plus inverter, IPM, ECU or current-sensor replacement), by op code | Toyota dealer letter, NHTSA 18V-684, https://static.nhtsa.gov/odi/rcl/2018/RCMN-18V684-2337.pdf (pp. 8–11); earlier campaign E0E, NHTSA 14V-053 (0.7–7.5 h), https://static.nhtsa.gov/odi/rcl/2014/RCMN-14V053-8663.pdf |
  | Labour time, Mercedes-Benz power-steering control unit recall 16V-899 (cause: improperly soldered contacts in the control unit) | 2.0 h (models 207, 212, 222) or 2.1 h (231) to replace the steering rack, + 0.9 h wheel-alignment check | Mercedes-Benz USA dealer notice, campaign 2016120005, NHTSA 16V-899, https://static.nhtsa.gov/odi/rcl/2016/RCMN-16V899-5147.pdf ; 70-vehicle ECU notice https://static.nhtsa.gov/odi/rcl/2016/RCMN-16V899-8261.pdf |
  | Dealer labour rate (effective labour rate, 2025) | $124.00 rural, $131.66 community, $151.04 metro, $166.88 major urban | Reynolds and Reynolds, "Fixed Operations Golden Metrics 2025", p. 6, https://www.reyrey.com/sites/default/media/2025-08/F1_FixedOps_Report_Digital_25_0.pdf (replaces the blog citation) |
  | Part: Toyota inverter current sensor G920J-52010 (in the J0V parts list) | MSRP $51.80 | Toyota OEM parts dealer, https://www.toyotapartsdeal.com/oem/toyota~sensor~sub~assy~inv~g920j-52010.html |
  | Part: Toyota power management ECU 89681-47441 (replaced by 89681-47442, in the J0V parts list) | MSRP $752.98 | https://www.toyotapartsdeal.com/oem/toyota~computer~power~mana~89681-47441.html |
  | Part: Toyota inverter assembly with converter G9200-49075 (2013–2015 Prius, in the J0V parts list) | MSRP $2,965.10 | https://www.toyotapartsdeal.com/oem/toyota~inverter~assy~w~con~g9200-49075.html |
  | Industry check | 53.1 million US vehicles recalled in 2016; US OEMs and suppliers paid about $11.8 billion in claims and recorded $10.3 billion of warranty and recall accruals; electronics recalls grew 30% a year | AlixPartners, "The auto industry's growing recall problem—and how to fix it", January 2018, pp. 1–2, https://www.alixpartners.com/media/14438/ap_auto_industry_recall_problem_jan_2018.pdf |

- **Not found publicly:** BMW SI B01 09 24 (dealer-only service information, no labour time or price online);
  the Mercedes part price (part number "determine via EPC"); the NADA $440 figure's original article; NADA's own
  customer-pay labour rate (only secondary summaries, $186–$191).
- **What it implies (to decide with Janset, nothing changed yet):** a real module swap costs more than $520.
  Built the same way (hours × rate + part): sensor swap 0.5 h × $124 + $52 ≈ $114; control-unit (ECU) swap
  2.0 h × $151 + $753 ≈ $1,055; inverter assembly 2.7 h × $167 + $2,965 ≈ $3,416.

- **Janset (2026-12-12, second round):** keep the part prices we have (Sheet2 and the $300 module); cite only the
  labour and the recall cost; explain how the low/high cases were chosen (they may be dropped); find what these
  brands paid for recalls of electronic units (the charter recalls are small); say what the dashboard cost
  margins are.
- **Recall cost of electronic units, charter brands (accessed 2026-12-12):**

  | Brand | Recall (electronic unit) | Vehicles | Cost to the brand | Source |
  |---|---|---|---|---|
  | BMW | Integrated Braking System (brake-by-wire control unit from a supplier), Sept 2024 | over 1.5 million | "additional warranty costs in a high three-digit million amount" (euros) in Q3 2024, i.e. about €470–670 per vehicle (€700–999M / 1.5M) | BMW Group press release, 10 Sept 2024, https://newsroom.bmwgroup.com/global/bmw-group-adjusts-guidance-for-2024-financial-year |
  | Mercedes-Benz (Daimler) | Engine control software update on existing diesel vehicles, 2017 | about 3 million (Daimler's July 2017 announcement, count not in the article) | €223 million charge in Q3 2017 (about €74 per vehicle, software only) | AP via phys.org, 20 Oct 2017, https://phys.org/news/2017-10-daimler-profits-diesel-emissions-recall.html |
  | Mercedes-Benz | eCall communication module software, 2021 | 1.29 million (US) | not disclosed | news only |
  | Toyota | Prius MG/power-management ECU software + inverter repair, 2014 (E0E, then J0V 2018) | 1.9 million worldwide (807,300 US for J0V) | not disclosed ("Toyota does not disclose recall costs") | NHTSA 14V-053 / 18V-684 dealer letters (labour hours above) |

- **Warranty spend per vehicle (all causes, 2024; for context):** Mercedes-Benz accrued €1,710 per vehicle sold
  (claims rate 3.00%); BMW €1,130 (2.51%); Toyota $561 (1.3%). Warranty Week, 29 May 2025,
  https://www.warrantyweek.com/archive/ww20250529.html and 30 Oct 2025, https://www.warrantyweek.com/archive/ww20251030.html
- **How the low/high cases were chosen (2026-11-17):** not percentiles. Low = 0.5 h × $124/h (rural rate) + $50
  (cheapest ECU, vendor estimate) ≈ $110; high = 3 h × $167/h (major-urban rate) + $300 ≈ $800; base = 1.5 h ×
  $146/h + $300 ≈ $520. The hours were a team guess; now the recall letters give 0.5 h (software only) to 2.7–2.9 h
  (inverter or steering-unit swap), so 0.5 / 1.5 / 3 h is close to cited ranges. The rates are now confirmed by the
  Reynolds report ($124.00 rural, $166.88 major urban); $146 sits between community and metro.
- **Dashboard cost margins:** the "95% CI" under total cost and failures is the cost rerun with every part at its
  2.5th and at its 97.5th percentile failure rate at once (`rank_combinations()`, `functions/candidates.py`). For
  one part that is its 95% interval; for a combination it is wider than a 95% CI of the sum (the code says so), so
  the label "95% CI" in `dashboard/web/src/components/Summary.jsx` overstates it. Repair and recall costs are fixed
  inside it (no cost uncertainty).

- **Done 2026-12-12 (Janset: "okey do these"):**
  - Repo: the comment in `functions/candidates.py` now cites the sources. The $110 / $800 rows are gone from
    `analysis/final_report/02_financial_impacts.py`, which was rerun with the same base numbers. The dashboard
    shows "range" instead of "95% CI" for combinations. ROADMAP A28 / A19 and the changelog,
    `docs/model_changes.md` and `docs/report_draft_notes.md` are updated.
  - Doc (suggestions): in 5.2, the NADA check is replaced by the cited hours, rate and BMW check. The $110 / $800
    sentence is deleted. References [29] and [30] now point to Toyota 17V-658 and Reynolds 2025, and [52]
    Mercedes 16V-899, [53] Toyota 18V-684 and [54] BMW were added. [6] WardsAuto stays for the intro sentence
    "hundreds of dollars per vehicle".
  - Goal (recall cost) inserted as suggestions 2026-12-12 (Goal Statement, Business Case 4, 1.2, 1.3); text in
    `drafts/goal_recall_cost.md`.

## Module cost per slot, the recall trigger k, and the overlap (2026-12-12)

- **Janset:** how can we get real module costs, aren't they the Sheet2 prices? Can we know which k is right and
  justify it? Would a different module price per slot be better, or can we say $300 is the average? Fix the overlap.
- **Sheet2 prices are chip prices ($1–$20), not module prices.** A dealer swaps the whole module (ECU, sensor,
  inverter), not the chip. OEM module prices (MSRP, accessed 2026-12-12):

  | Our slot | Module a dealer replaces | MSRP | Source |
  |---|---|---|---|
  | ECU MCU | Toyota power management ECU 89681-47441 (2013–14 Prius) | $752.98 | https://www.toyotapartsdeal.com/oem/toyota~computer~power~mana~89681-47441.html |
  | BMS AFE | Toyota battery voltage sensor 89892-47050 (cell-voltage board, 2016–22 Prius) | $163.22 | https://www.toyotapartsdeal.com/oem/toyota~sensor~battery~volt~89892-47050.html |
  | Digital isolator | on the same battery monitoring board (no separate part) | $163.22 | as above (assumption) |
  | Temperature sensor | BMW HV battery temperature sensor 61 27 7 639 893 | $62.44 | search result only; the page refused the fetch, so not verified |
  | Gate driver | Toyota inverter assembly G9200-49075 (driver board not sold alone, 2013–15 Prius) | $2,965.10 | https://www.toyotapartsdeal.com/oem/toyota~inverter~assy~w~con~g9200-49075.html |
  | Current sensor | Toyota inverter current sensor G920J-52010 | $51.80 | https://www.toyotapartsdeal.com/oem/toyota~sensor~sub~assy~inv~g920j-52010.html |

  Mean $693, median $163. So $300 is not the average. Of the six, only the ECU (and the inverter) cost more than
  $300.
- **Labour per slot from the recall letters:** inverter assembly 2.7 h (H0U); steering control unit 2.0 h
  (Mercedes); software only 0.5 h; J0V gives 0.5–7.9 h by combination.
- **k:** no law or agency sets a failure count. A recall follows once the maker decides there is a safety defect.
  The Part 573 reports show this: Toyota H0U recalled 6 cars after finding a bad rework in plant records ("records
  show contain a capacitor that may not have been attached"), i.e. before any field failure. J0V covered 807,329
  vehicles. Neither report puts a field count in the main form ("Please see the attached Part 573 Defect
  Information Report for the full chronology"). So k can't be proven from data. It is a scenario: k = 5 / 10 / 20
  stays as a sensitivity, and k = 10 is the middle.
- **Overlap fixed (done):** E31 is now P × N × (1 − F) × C. Code, tests, ROADMAP, model_changes and doc equation
  (12) are updated. Saving $19,229,435 → $19,227,749.

## Decision: keep the one $520 and call it representative (2026-12-12)

- **Janset:** "keep 520 but say it is representative from what we have found".
- **Per-slot check (scratch run, not in the repo):** with repair cost per slot = labour + that slot's module
  (ECU $972, AFE / isolator $382, temperature $281, gate driver $3,359 with 2.7 h, current sensor $271), at k = 10
  the recommended gate driver becomes HYP-GDR-A instead of HYP-GDR-B, and the saving vs price-only is $15.5M
  instead of $19.2M (purchase +3.6% instead of +0.7%). At k = 5 the saving is larger ($142M); at k = 20 both cases
  give 0. The conclusion (pick by reliability, not price) holds either way.
- **What the report says:** $520 is a representative module-level repair: the Toyota modules that hold our parts
  list at $52 (current sensor) to $753 (power management ECU), with the inverter assembly at $2,965 as the outlier;
  the $300 module lies within the range of the smaller modules, and the total agrees with BMW's EUR 470–670 per
  vehicle. Inverter-side failures cost more, which would only strengthen the case for reliability. The per-slot
  check is quoted. The BMW temperature sensor price is not cited (unverified).
- **Janset (second round):** listing every module price invites "why didn't you just use them?", and the inverter
  makes $300 look bad. Say $300 is an estimate, point to the references for the individual prices, and say
  expensive modules like the inverter would make the case for reliability stronger, with the check.
- **Inserted 2026-12-12** (Section 5.2, after the BMW check, purple suggestion with a yellow highlight to review
  later): "The $300 is an estimate for a typical electronic module; dealer list prices ... [55]–[58]. Some modules,
  such as the inverter, cost much more, and this would make the case for reliability stronger. ... With every part
  at its 97.5th percentile rate, the saving ... grows from $7.2M to $336M. At the estimate the saving is $15.5M
  instead of $19.2M, so the conclusion holds either way." (At the estimate the per-slot saving is smaller, so the
  "stronger" claim rests on the 97.5th percentile and the more reliable gate driver pick.) References [55]–[58]:
  Toyota current sensor, battery voltage sensor, power management ECU, inverter assembly (ToyotaPartsDeal MSRP).

## C8: the dashboard and better-or-tied; the method in Section 3.5 (done in the doc 2026-12-13)

- **Janset:** check whether the dashboard follows the better-or-tied method, and say how if it differs. Then:
  "leave the duplicate and dashboard about section unchanged, do only B … as a suggestion but do not highlight it".
- **Check:** the dashboard follows it. Its recommended scenario is `select()`'s pick (A23: cheapest that meets the
  target using only tier-1 parts, E34–E35); the scenario list puts it first, then the others by meeting the target
  and total cost, never by the estimate alone (`functions/scenarios.py` `scenario_order()`); figure (a) colours
  parts by tier, the hover card shows each part's verdict, and the "Recommended" help text states the rule.
- **Left unchanged (Janset):** the About page step 7 ("Pick the cheapest that passes", without the tie rule), and
  the two "Second, the failure rate…" paragraphs in 3.5 (the first is someone's pending suggestion).
- **Inserted (purple suggestion, no highlight):** Section 3.5, third step, the sentence "The simulator reports the
  most reliable…, the safest… and the cheapest combination that meets the target." replaced by the better-or-tied
  method: exact two-count test (f₂ ~ Binomial(f₁ + f₂, D₂/(D₁ + D₂)) under equal rates, one-sided p < 0.05), top
  group and ties, recommended = cheapest meeting the target from top-group parts, why not rank by the estimate
  (0.693/D ranks by test size), the other three picks shown for comparison, the dashboard uses the same rule.
- No code or numbers changed.

## C12: references for the prices and the other changes (done in the doc 2026-12-13)

- **Janset:** references for the prices and the other changes, with explanations. Then: put the listings that set
  each slot's range in a table in an appendix, with the reference numbers in the cells, and say in the text that
  the table is in the appendix; explain in more detail how the hypothetical suppliers are made.
- **Inserted (purple suggestions, no highlight):**
  - 3.2: the two sentences on the hypothetical suppliers replaced by six steps (anchor; population of 10,000 with
    ln-sd ln(10)/1.96 = 1.17, 95% within 10×, spread explained from the library's published FITs, 0.1–34 FIT for
    the AFEs; AEC-Q100 designs [59] with our 35/15/10/40% shares; Poisson failures with a fixed seed; one per third
    of the population, letters shuffled; price uniform in the slot's distributor range, current sensor 0.75–1.25 ×
    our $17.35 estimate), "The listings that set each slot's range are given in Table A1 in the Appendix", and the
    F280049 priced as F2800157 [14].
  - 4.5: charging hours labelled "an illustrative assumption of one hour of charging per day".
  - 5.2: N = 100,000 labelled "an assumed model-year volume"; k explained: no regulation sets a count, a defect
    report is due 5 working days after it is determined to be safety related [67], Toyota H0U covered six vehicles
    found through plant records [29], so k is a scenario (5, 10, 20).
  - New Appendix (heading, page break) with Table A1: per slot the lowest- and highest-priced listing with its
    reference, the hypothetical suppliers' price range and the TI part's own price.
  - References [59] AEC-Q100 Rev-J1 (Mar. 24, 2026); [60]–[66] Mouser / ADI listings from `data/prices.csv`;
    [67] 49 CFR § 573.6(b) (Cornell LII copy). [13]–[21] unchanged.
- **Not verified:** AEC-Q100 Table 2 itself (the PDF viewer could not be read); the test conditions in the text
  come from ROADMAP A22. The TLE9012 reference is a Mouser category page (that is the stored source).
- **Second round (Janset, 2026-12-13):** "why did we use [67], do we actually need it, if not remove it; instead
  of 6 steps write an explanatory paragraph for the hypothetical ones, detailed but not complicated".
  - [67] (49 CFR § 573.6) removed with its sentence: it only backed "no regulation sets a count", which the Toyota
    example already shows. 5.2 now reads: "A recall does not wait for a set number of failures: Toyota's H0U recall
    covered six vehicles found through plant records rather than through failures in the field [29]. So k is a
    scenario, shown at 5, 10 and 20 below." References now end at [66].
  - 3.2: the six steps replaced by one plain paragraph (built around the TI part; pool of 10,000 within 10× for
    95%; spread is our assumption, guided by the published FITs; AEC-Q100 [59] or pooled tests, mix our assumption;
    failures simulated by chance with a fixed seed, simulator sees only the test; one from each third, letters
    shuffled; price between the cheapest and dearest listing, Table A1; current sensor within 25% of $17.35).
- **Dashboard names (Janset, 2026-12-13):** the deployed dashboard
  (https://connect.systems-apps.com/content/60b38a0d-695b-4873-947d-401ae062fafb/, "TI + example suppliers")
  gives the hypothetical suppliers made-up company names, the same in every slot: Veltrix Micro = A, Norvane
  Devices = B, Quillon Semi = C (checked: test data and prices match HYP-<slot>-A/B/C). 3.2 now says so
  (suggestion). These names are not in this repo: the deployed app is a different, older build (its TI rows use
  slot-average prices and it shows $46,308 and "95% CI"), so its code lives elsewhere.
- No code or numbers changed.

## C13: hours powered per part, and a new 3.6 How to Use the Simulator (done in the doc 2026-12-13)

- **Janset's words:** "we have made a few changes into dashboard ... we also included a series and parallel option
  for each entered part and also the amount of the parts can be entered. we should have these changes written down
  somewhere along with all the parameters the user can change in a section called how to use the simulator";
  then "we dont need a table everything can be in the text".
- **3.5, end of the "Third... Fourth..." paragraph (new paragraph, suggestion):** each part can have its own powered
  hours; its rate counts as λᵢ × tᵢ/T; example HYP-AFE-A 1.44 FIT per powered hour, ×6 = 8.6 FIT at 2,920 h, 17.2 FIT
  at 5,840 h; with the four battery-side parts charging, recommended 31.3 → 46.8 FIT (95% max 137 → 204, under 343),
  same recommendation (computed from analysis/final_report/case_study.py, `with_charging`).
- **3.5 series sentence (suggestion):** "...where qᵢ is the quantity per vehicle; when the user marks components as
  parallel, they form one parallel branch in series with the rest (Section 3.6)."
- **New 3.6 How to Use the Simulator (HEADING_2 + 3 paragraphs, text only, no table):** system inputs (mission hours,
  vehicles, repair cost, example menu); each part's inputs (component, manufacturer, test temperature/hours/devices/
  failures, operating temperature, unit price, quantity per vehicle, hours powered, advanced Ea, series/parallel per
  component, the preview and the input check); outputs. Inputs taken from dashboard/web/src/components/PartForm.jsx,
  SystemPanel.jsx and dashboard/api/schemas.py.
- **Second round (Janset, 2026-12-13): "can you erase the example afe section from section 3.5".** Removed the
  HYP-AFE-A sentence (1.44 FIT, 8.6 / 17.2 FIT) from the powered-hours paragraph; the rest stays.
- **Third round (Janset, 2026-12-13):** the paragraph is now only "Individual powered hours can be set for certain
  components, because ... while driving. A part's failure rate ... λᵢ × tᵢ/T." The 31.3 → 46.8 FIT sentence is removed.
- New Section 3.6 means the TOC needs a refresh. No code or numbers changed.

## C7: remaining model items (started 2026-12-13)

- **A1 (zero-failure formula):** already done by a teammate in 3.5 (the 50% bound paragraph with its equation); left as is.
- **A3 (Monte Carlo):** Janset: "if we dont use monte carlo do not explain it". The final-report analysis never uses the
  Ea draws (only analysis/rough_draft did), so the 3.5 clause ", and Monte Carlo simulation is used only for an optional
  activation energy range of 0.5–0.9 eV" is deleted (suggestion). No other mention in the doc.

- **A12 + A13 (value against current practice, hours per evaluation).** Janset: "isnt our value in the time to compare,
  price comparison and better reliability calculation and having a best choice among many options"; "shouldnt we
  have the value added in earlier sections, there are reliability calculators for example ... ADI FIT calculator";
  "for the hours per evaluation make an educated guess ... and also state the recalls and the amount of money it is
  going to save". Source of A12: instructor p. 27 challenge 1 "frame the project's value added clearly" and p. 8.
  - 1.2: new paragraph after "Unlike conventional ...": one-part calculators [67] vs what TASER-EV does; estimate
    28 engineer-hours by hand (30 min x 24 candidates + 2 days spreadsheet; $2,090 at $74.66/h [5]) vs 4 hours with
    the tool (10 min x 24 entries; 4,096 combinations in 1.4 s, timed 2026-12-13), "our estimate, not a measurement";
    price-only 38% recall chance, $40.2M vs recommended 1%, $20.9M, saving $19.2M per model year.
  - New reference [67] Analog Devices Arrhenius/FIT Rate Calculator (checked in the browser 2026-12-13: one test in,
    one FIT out, plus a two-group form).
  - Section 5, end of "The most useful output..." paragraph: 4,096 combinations in 1.4 s, $192,294 less per 1,000
    vehicles than price only.
  - Earlier drafts using the Renesas/ADI mismatches or the TI 85 C example were dropped (Janset: the flagged parts were
    only for flagging).
  - Second round (Janset): "we dont have to mention the engineers being paid, we previously said we wanted to cut
    down the time by a certain amount". Removed "about $2,090 at $74.66 per hour [5]"; "well beyond the 20%
    reduction set in our charter" -> "a cut of about 86% against the 20% our charter aimed for" (1 − 4/28).
- **A8 (block diagram):** new Figure 4 in 3.5, `reports/final_report/results/figures/f0_block_diagram.png`
  (plotnine, `fr_fig_block_diagram()`); "is a series system (Figure 4)"; figures 4–11 renumbered 5–12 everywhere
  (captions, placeholders, text). Insert the PNG by hand.
- **A11 (units):** already clear (Table 6 "System FIT, rate" and "Warranty failures per 1,000 vehicles, count";
  Table 9 "(count)"); no change.
- **A4, A5, A6, A7, A9, A10:** already covered by Figures 5, 6, 9, 11, 12 and equations (9)–(13); no change.
- **M2 (likelihood ratio test):** new E40 `lrt_two_rates()` with 2 tests. 4.2: "The likelihood ratio test ... agrees
  on 33 of the 36 pairs; it calls three pairs different (p = 0.03 to 0.048) that the exact test does not (p = 0.095 to
  0.142) ... at most two failures ... so the simulator keeps the exact test."
- Noticed, not touched: an empty second copy of the Table 5 table sits under Table 5 in 4.2.

## After-changes 1 and 2: course wording and the Appendix (done in the doc 2026-12-13)

- **Janset's words:** "do not mention course anywhere, and we do not need citations for course material, move
  everything you see fit to the appendix".
- **Course wording (all suggestions):** 3.5 "the course's exponential method [22]" (twice) -> "the exponential
  method [22]"; "The model was tested against every worked example in Recitation 12 before producing results." ->
  "Before producing results, the calculation was checked against known answers: it reproduces TI's published 6.19
  FIT for the C2000 as 6.21 FIT (Section 4.1)."; reference [22] (course materials) -> P. A. Tobias and D. C.
  Trindade, Applied Reliability, 3rd ed., CRC Press, 2012 (same number kept, so no renumbering). No "course",
  "recitation", "SYSEN" or "lecture" left in the doc.
- **Moved to the Appendix** (rebuilt there as suggestions, originals marked deleted, a short summary left behind):
  - 4.1 Renesas/ADI flag details + Table 4 -> "Validation against published FITs" + Table A2. 4.1 keeps the TI
    reproduction, the 98.4% coverage and a two-sentence flag summary pointing to the Appendix.
  - 4.2 Table 5 -> "All 24 candidates on a common basis" + Table A3; 4.2 now says "Figure 5 shows ... (all values in
    Table A3 in the Appendix)".
  - 3.4 four-reason goodness-of-fit paragraph and 4.5 lifetime-model paragraph, Figure 10 and Table 8 -> "Lifetime
    models: why the exponential, and the lognormal and Weibull check" + Figure A1 + Table A4. 3.4 points to the
    Appendix; 4.5 keeps a two-sentence summary.
- **Renumbered:** Tables 6, 7, 9 -> 4, 5, 6; Figures 11, 12 -> 10, 11 (captions, placeholders, text). Main text now
  Tables 1–6, Figures 1–11; Appendix Tables A1–A4, Figure A1.
- Insert c4_life_models.png at the Figure A1 placeholder by hand; refresh the TOC.

## Citations check and reference [22] removed (done in the doc 2026-12-13)

- **Janset's words:** "have you checked if every table and figure is cited correctly in the text and also we do not need
  a reference for the exponential and chi square methods can you delete that refernece and change every reference
  number accordingly".
- **Tables and figures:** every caption (Tables 1–6, Figures 1–11, Tables A1–A4, Figure A1) has a matching in-text
  citation except Figure 3; 2.4 now says "The Voice of the Customer (VOC) tree in Figure 3 provides ...".
- **Reference [22]** (Tobias and Trindade, exponential/chi-square method) deleted with its three citations (3.4 and
  3.5). References [23]–[67] renumbered to [22]–[66] everywhere (71 citations; ranges now [13]–[21] and [54]–[57]).
  The list runs 1–66 with no gaps and every number cited in the text exists.
- **Noticed, not touched:** [26] (Webber, TI) and [30]–[50] (literature-review papers) are in the list but not cited
  anywhere in the text. This was the case before this change.
- **Then removed (Janset: "what are the 30-50 used for if they are not used remove them are they our data set"):**
  none of the 22 uncited references is our data set (that is parameter_table.xlsx and the supplier reports/price
  pages already cited). [30]–[49] were literature-review papers never cited; [26] Webber (TI design life) and [50]
  Vigrass (0.7 eV default) back ROADMAP assumptions A7/A2 but the report never cited them. All 22 deleted; the rest
  renumbered: [27]–[29] -> [26]–[28], [51]–[66] -> [29]–[44] (40 citations, range now [32]–[35]). The list is
  [1]–[44], every entry is cited, and each citation's sentence was checked against its entry.

## Eight references put back with citations (done in the doc 2026-12-13)

- **Janset's words:** "have we used any of the lit review like idealogically and maybe we should keep 26 and 50",
  then "add 26 and 50 and the six lit review papers".
- **Answer:** none of the literature-review papers was used in the code or the data; six make the same points as 2.1
  and our method, so they are cited for those ideas. Webber and Vigrass back assumptions already in the text.
- **New citation sentences (suggestions):**
  - 2.1: "Denson and Priore [7] developed a reliability prediction model specifically for automotive electronics."
  - 2.1: "Evans et al. [10] showed how field requirements for vehicle electronics can be translated into accelerated
    test conditions, the same link our simulator makes between mission hours and test hours."
  - 2.1: Arrhenius sentence ends "... under different thermal conditions [11]" (Reynolds 1974).
  - 2.1: "Ma et al. [13] used mission profiles in the same way to predict the wear-out life of power semiconductors in
    motor drives."
  - 2.1: "... may require different prediction approaches [14], [15], [16]" (Blaabjerg 2021, Huitink 2017).
  - 3.5: "an activation energy of 0.7 eV, the value every report uses [28]" (Vigrass, Intersil).
  - 3.4: "This is a warranty mission, not a design life: TI designs its automotive parts for 15 years at about a 12%
    duty cycle, about 15,800 powered hours [31]." (Webber, TI SPRABX4C; 15 x 8,766 x 0.12 = 15,779 h)
- **Renumbered** so the list stays in order of first citation in 2.1: [7]->[8], [8]->[9], [9]->[12], [10]->[14],
  [11]–[21]->[17]–[27], [22]–[23]->[29]–[30], [24]–[44]->[32]–[52] (90 citations and entries; ranges now
  [19]–[27] and [40]–[43]). The list is [1]–[52], every entry is cited, every citation was checked against its entry.

## C1–C3: SIPOC, process map and VOC tree redrawn (done in the doc 2026-12-13)

- **Prof:** "The process map + SIPOC should be about the product, not the research, i.e. how do EV electronic
  semiconductors get produced and/or used?" Also: walk us through the process map; is there only one VOC need;
  make every measure measurable.
- **Janset:** move the research map to the Appendix; no example numbers in the VOC; keep the existing style of the
  figures; show the figures before they go in.
- **New figures** (drawn in `analysis/plots.py`, written by `analysis/final_report/03_diagrams.py` to
  `reports/final_report/results/figures/`), shown to Janset and approved:
  - Figure 1 `d1_sipoc.png`: SIPOC of the product life: supplier HTOL and report → OEM shortlist → TASER-EV
    recommends → modules built → vehicles in use → warranty repair or recall.
  - Figure 2 `d2_process_map.png`: lanes Supplier / OEM / TASER-EV / OEM / Field, with the input check, the target
    loop back to the shortlist, and field returns back to the supplier and OEM.
  - Figure 3 `d3_voc_tree.png`: six needs → requirements → measurable standards; no result numbers.
  - Figure A2 `dA_research_process_map.png`: the old research map updated to the current model (input check, 2×
    flag, hours powered, parallel branch, better or tied, cost).
- **Doc (suggestions):** 2.2, 2.3 (two paragraphs walking through the steps in order; the generic sentence is gone)
  and 2.4 rewritten; captions updated; the old images marked for deletion with a placeholder for each new image; new
  Appendix section "Research process map" with Figure A2, cited at the end of 2.3.
- **Still for Janset:** insert the four images at the placeholders by hand.

## Dashboard URL added (done in the doc 2026-12-13)

- **Janset:** add the website's URL in 1.3 and 3.6.
- **Doc (suggestions, linked):** 1.3 gains "The simulator is published as a web dashboard at
  https://connect.systems-apps.com/content/60b38a0d-695b-4873-947d-401ae062fafb/."; 3.6 now opens "The simulator runs
  as a web dashboard, available at <URL>." Not added to the References (our own tool).

## Next: after all changes (reminders below)


- **After all the changes are done (Janset, 2026-12-13), remind her of these:**
  1. (Done 2026-12-13) Move several things to the appendix.
  2. (Done 2026-12-13) Reword everything that says "in the class", "in the recitation", "as we learned in the course", etc.: the
     Six Sigma council doesn't know or care about our course, and it reads as unprofessional.
  3. The report says somewhere that the hypothetical suppliers were renamed to made-up names in the dashboard;
     check and fix that statement. (Done 2026-12-13 in 3.2: Veltrix Micro = A, Norvane Devices = B, Quillon Semi = C.)
  4. Update the deployed dashboard to match all the new changes (TI prices, overlap fix, "range" labels, etc.)
     and change its look. Janset made the made-up names (Veltrix Micro / Norvane Devices / Quillon Semi) in VS
     Code herself; they are not in this repo's main or on GitHub as of 2026-12-13, so find where that code is
     (another folder or an uncommitted copy) and merge it first.

- **C13 (Janset):** explain that the mission and charging-hour differences can be handled by our simulator,
  with an example.
- **C7 (Janset):** the remaining items, one by one, after all of the above.

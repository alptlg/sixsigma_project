# Model changes after the rough draft

This file lists every change to the TASER-EV model since the rough draft: what it was, what we changed
and why. It is for the team and for writing the final report. Each change also has a line in the ROADMAP
changelog. Assumption and equation numbers (A#, E#) refer to `ROADMAP.md`. Feedback numbers (A1, B7…)
refer to `docs/feedback_rough_draft.md`. Course-material items (M1…) refer to
`docs/model_todo_new_material.md`.

**The "previous model"** is the one in the rough draft report: method v4 (2026-11-14), commit `f151716`.

**Status:** **Done** (in the code, tested) · **Decided** (agreed, not built yet) · **Planned** (to discuss
or build) · **Dropped** (tried and not kept).

## Summary

| # | Change | Status | Final report section |
|---|---|---|---|
| C1 | Only TI test data is model data; other suppliers are reference only | Done 2026-12-03 | Data, Limitations |
| C2 | Why RH850 and the ADI parts don't reproduce their published FITs | Done 2026-12-03 | Validation, Limitations |
| C3 | ADI parts entered as their published FIT (A17b) | Dropped 2026-12-03 | none |
| C4 | Exponential kept; lognormal and Weibull become a visible model check | Done 2026-12-07 | Methods, Results |
| C5 | Hypothetical suppliers: 3 per slot, drawn from a generated population | Done 2026-12-03 | Data, Results |
| C6 | Grade the simulator against a known truth (done); against a lognormal truth (planned) | Part done 2026-12-03 | Validation |
| C7 | Remaining model items from the feedback and the new course material | Planned | several |
| C8 | Step 7: "better or tied?" verdict at the vehicle level; cost decides among ties | Done 2026-12-03 | Methods, Results, Validation |
| C9 | Input check: every entry checked, unusable ones excluded with the reason, inconsistent reporting flagged | Done 2026-12-03 | Methods, Implementation |
| C10 | Operating temperature per part instead of one for the whole system (for the dashboard) | Done 2026-12-04 | Methods, Implementation |
| C11 | Series and parallel slots: a component may be connected in parallel within the system | Done 2026-12-04 | Methods, Implementation |
| C12 | Repair cost ($520) and recall risk in the dashboard's total cost | Done 2026-12-04 | Financial Impacts, Implementation |
| C13 | Hours powered per part instead of every part running the whole mission | Done 2026-12-04 | Methods, Implementation |

What did **not** change: Arrhenius AF (E2), device-hours D = n·t·AF (E3), the failure-rate estimate and
its chi-square bounds (E4), the series system λsys = Σ qλ, the requirement (95% lower bound on
R(mission) ≥ target), and the baseline setting (55 °C, 2,920 h, Ea 0.7 eV, exponential, the estimate).

---

## C1. Only TI test data is model data (A20) — Done

- **Before:** all 17 usable parts in the library were candidates: TI, Renesas and ADI. The rough draft
  case study compared 16 combinations built from them, and all 16 met the target.
- **After:**
  - The library has a new `role` column. The 9 TI parts (all 6 slots) are `model`. The 10 Renesas and
    ADI parts are `reference only`, and the reason is the first note in their `flag`.
  - `load_library(model_only=True)` returns only the model parts.
  - The reference rows stay in the library, unchanged. They are not used as candidates in results.
  - The case-study and report numbers are not rerun yet. They change once the hypothetical suppliers
    (C5) replace the non-TI candidates.
- **Why:**
  - The TI test data reproduces TI's published FITs within 2× (Section 11b), so we can check it.
  - The Renesas and ADI rows either miss values or state their FIT on a basis we can't recover (C2).
    Results built on them would rest on numbers nobody can check.
  - These rows are still useful: they show the problem our simulator solves, which is that suppliers
    report reliability in different, non-comparable ways (feedback A12, B5).
- **Where:**
  - `code/01_clean_data.py` (MODEL_SUPPLIER, REFERENCE_REASON);
  - `functions/library.py`;
  - `functions/validation.py` (a `role` column in `supplier_check()`);
  - `data/codebook.md`;
  - tests in `tests/test_library.py` and `tests/test_validation.py`.

## C2. Why 4 parts don't reproduce their published FIT — Done

The instructor asked "Where's the n? Should reproduce fine?" about the validation table (feedback A2).

- **Before:** the validation table said 4 parts "do not reproduce", with no reason.
- **After:** each mismatch has a measured reason, shown in `supplier_check()`'s `note` column:

  | Part | Published FIT | From the table's test data | Reason |
  |---|---|---|---|
  | Renesas RH850 | 0.0011 | 15.3 | Our test data matches the Renesas report (231 devices, 150 °C, 1,000 h, 0 failures, p. 3). The 0.0011 FIT is Renesas's process-level "basic failure rate" (p. 7), not a result of that test. |
  | ADI LTC6811-1 | 33.95 | 0.32 | The published FIT implies about 348 devices × 1,000 h; the table lists 37,101 (107×). The row's MTBF (0.165 FIT) contradicts its own FIT. |
  | ADI ADuM141E | 20.23 | 0.45 | Implies about 1,287 devices; the table lists 58,148 (45×). |
  | ADI ADuM4135 | 11.28 | 0.37 | Implies about 1,046 devices; the table lists 31,664 (30×). |

  No activation energy or confidence level explains the ADI gaps. All three ADI FITs were
  back-calculated at 60%, 55 °C and Ea 0.7 eV.
- **Why:** a validation table must say why a value fails. These four are evidence of inconsistent
  reporting, not of an error in our method: all TI parts reproduce.
- **For the report:** add n, t and f to the validation table. Put this explanation in Limitations, in one
  or two sentences.

## C3. ADI parts entered as their published FIT (A17b) — Dropped

- **What we tried (2026-12-02):** entering the 3 ADI parts through their published FIT (the
  report-summary input, E15) instead of the table's test data.
  - Effect at 55 °C: LTC6811-1 went from 1.9 to 205 FIT per vehicle.
  - Only 6 of 16 combinations met the target.
  - All-TI became the most reliable, safest and cheapest combination.
- **Why dropped:**
  - It mixed two bases in one comparison: test data for TI, a manufacturer's summary number for ADI.
  - It rested on FITs we could not verify (ADuM141E's source not found; ADuM4135's 11.28 not found).
  - C1 solves the same problem more cleanly. Never committed.

## C4. Life model: exponential kept, lognormal and Weibull as a visible check — Done

The course material says the lognormal is common for semiconductor failure mechanisms, so we
reconsidered it.

- **Before:**
  - The exponential (constant failure rate) is the model (A1).
  - The lognormal and Weibull exist only as rows of the sensitivity table (A16, E24–E26), internal to
    the team.
- **After (decided):**
  - The exponential stays the model that picks suppliers.
  - The lognormal (σ 0.5 and 1.5) and the Weibull (β 2.4 and 0.8) become a **visible model check**: the
    same inputs under each model, and whether the pick changes.
  - Present this check in the course form n·H(T) = A, with the shape assumed and stated.
- **Why:**
  - **The lognormal needs two numbers** (median life T50 and spread σ). A zero-failure test carries
    information for one, so σ must be assumed, and then σ sets the answer. TI C2000 at 55 °C over
    2,920 h, same test data:

    | Model | FIT |
    |---|---|
    | Exponential | 4.7 |
    | Lognormal σ 1.5 (defects) | 0.0045 |
    | Lognormal σ 0.5 (wear-out) | 5 × 10⁻¹⁸ |
    | Weibull β 0.8 (early failures) | 9.1 |

  - **The mission is shorter than the test.** One device at 125 °C for 1,000 h equals about
    77,700 h at 55 °C, against a 2,920 h mission. The lognormal says wear-out has barely started by
    then. The exponential spreads the risk evenly, so it is the conservative choice.
  - **The lognormal describes one wear-out mechanism.** Field failures in warranty are mostly random
    defects, which is why FIT is reported as a constant rate (JEDEC JESD85).
  - **The lognormal can change the pick for the wrong reason.** It favours long tests on few devices
    over many devices tested briefly. That is why RH850 moved ahead under it in the rough draft: its test design, not
    better parts.
  - We can't test which model fits: with zero failures no goodness-of-fit test is possible (feedback
    D7 asks us to cite a test; C6 gives evidence instead).
- **Built (2026-12-07):** `functions/life_check.py` `life_model_check()` runs the same `select()` under the
  five models and reports, per model, the recommended combination's system FIT (estimate and 95% maximum),
  how many combinations meet the target, and whether the recommended and most reliable picks match the
  exponential's (6 tests in `tests/test_life_check.py`). `analysis/final_report/01_results.py` writes
  `reports/final_report/results/` (table `c4_life_models.csv`, figure `c4_life_models.png`, `key_numbers.md`).
- **Result** (rerun 2026-12-12 with TI's own prices and the report's cost basis, A28; TI + hypothetical suppliers,
  4,096 combinations, 55 °C, 2,920 h, target at most 343 FIT):

  | Model | System FIT of the recommended (95% max) | Combinations meeting target | Same supplier as exponential |
  |---|---|---|---|
  | Exponential | 31.3 (137) | 1,236 | 6 of 6 slots |
  | Weibull β 0.8 | 40.2 (176) | 409 | 5 of 6 (gate driver Hyp. A for Hyp. B) |
  | Lognormal σ 1.5 | 0.043 (0.45) | 4,096 | 5 of 6 (AFE Hyp. B for Hyp. A) |
  | Weibull β 2.4 | 0.53 (2.3) | 4,096 | 5 of 6 (AFE Hyp. B for Hyp. A) |
  | Lognormal σ 0.5 | 4 × 10⁻¹⁷ (3 × 10⁻¹⁵) | 4,096 | 5 of 6 (AFE Hyp. B for Hyp. A) |

  The FIT moves by up to 18 orders of magnitude; the pick changes in one slot, always between hypothetical
  suppliers the tests cannot separate (tier 1, E34), where cost decides: once the model makes failures rare, the
  expected repair and recall cost vanish and the cheaper part wins. (First run, 2026-12-07, with TI at the slot
  average price and no recall cost: the same pick under all five.) The most reliable pick changes only under the
  lognormal σ 0.5: HYP-ISO-C (231 devices at 150 °C, exponential FIT 11.6) moves ahead of the TI ISO7741 (87,285
  devices, 0.10 FIT), the "wrong reason" above.
- **Where:** A1 in the ROADMAP (reconfirmed 2026-12-03); final report Sections 3.4 and 4.5, Table 8.

## C5. Hypothetical suppliers, 3 per slot — Done

- **Before:** the comparison between suppliers used the real Renesas and ADI rows.
- **After (built 2026-12-03; ROADMAP Section 4b, A21–A22, E32–E33):**
  - **The population.** For each slot, generate a large population of synthetic suppliers that look
    like real automotive parts:
    - true failure rates spread around the TI part's rate;
    - test designs drawn from real qualification patterns: one AEC-Q100 lot set (3 × 77 = 231
      devices) up to pooled datasets like TI's; 125 or 150 °C; 1,000 h.
  - **The suppliers.** Draw 3 per slot from that population (better, similar and worse than TI), so
    the simulator chooses from many candidates (with one TI part per slot, 4 candidates per slot give 4⁶ = 4,096 combinations).
  - **Their test results.** Each supplier's failures are simulated from its true rate, with a fixed
    seed.
  - **Labels.** Every supplier is labelled "Hypothetical", never presented as a real manufacturer.
  - **Files.** Saved as CSV files in the simulator's input template.
- **Why:**
  - The non-TI data can't be trusted (C1), but the report and the dashboard must show the simulator
    choosing among many suppliers.
  - Generated suppliers have a **known truth**, so we can check whether the simulator picks the truly
    best one.
- **The numbers used:**
  - The population's centre is the TI part's estimate at 55 °C.
  - Its spread puts 95% of suppliers within 10× of TI (A21).
  - Test designs (A22): AEC-Q100 qualification, 231 devices (60%: 125 °C / 1,000 h, 150 °C / 1,000 h or
    150 °C / 408 h), or pooled family data, 1,000–100,000 devices (40%).
  - 10,000 suppliers per slot, seed 5300.
- **First result (55 °C, 2,920 h):**
  - All 18 true FITs fall inside their 95% intervals.
  - The simulator's estimate picks the truly best hypothetical supplier in only **2 of 6** slots.
  - Why: most tests see zero failures, and a zero-failure estimate (0.693/D) measures how much testing was
    done, not how good the part is. A great part tested on 231 devices looks worse than an average part
    tested on 60,000.
  - This is a real finding for the report. The simulator must say when tests cannot tell suppliers apart
    (M2 likelihood ratio test), and C6 will measure the correct-pick rate over many draws.
- **Where:**
  - `functions/hypothetical.py`;
  - `code/04_make_hypothetical_suppliers.py`, which writes `data/examples/hypothetical_suppliers.csv`,
    `data/examples/ti_and_hypothetical.csv` and `data/reference/hypothetical_truth.csv`;
  - tests in `tests/test_hypothetical.py`.

- **Used in the final report (2026-12-12):** the Results and Financial Impacts move from the rough draft's 16
  TI / Renesas / ADI combinations to the 4,096 combinations of TI + hypothetical suppliers, with the dashboard's
  cost basis (A28: $520 per warranty repair and per recalled vehicle; expected recall cost, k = 10 in 100,000
  vehicles). `analysis/final_report/01_results.py` and `02_financial_impacts.py`; new figures answer the
  feedback: parts sorted by FIT (A7), a part × supplier heatmap (A6), reliability vs cost of every combination
  (A12), a ranked sensitivity chart with every combination's range (A4, A5), recall risk with its 2.5th–97.5th
  band (A9).
- **Fixed (2026-12-12): TI prices.** The TI rows of `ti_and_hypothetical.csv` and `trade_off_demo.csv` had no
  price, so the simulator used the Sheet2 slot average (e.g. BQ79656 $15.94 instead of its own $25.82; C2000
  $15.85 instead of $8.21). `code/04_make_hypothetical_suppliers.py` now writes each TI part's own Sheet2 price
  (TMCS1101 stays blank: Sheet2 lists none, so the slot average). The hypothetical rows are unchanged. Effect:
  dashboard example totals $46,308 → $48,380 (TI + hypothetical, recommended now also takes Hyp. B AFE and gate
  driver) and $60,384 → $53,154 (trade-off demo, same scenario); C4 rerun (below).
- **What changed after 2026-12-03 (dashboard, 2026-12-04):** the supplier rows themselves (names HYP-<slot>-A/B/C,
  manufacturer "Hypothetical A/B/C", test data, prices A24) are as generated on 12-03. The dashboard shows a part
  as "manufacturer [slot]" (one name in two slots is now excluded by the input check); the suppliers are
  combined into example systems (Small demo: 3 scenarios; TI + hypothetical: 4,096; Trade-off demo: 11 rows,
  24 scenarios, with battery-side parts powered 5,840 h as an illustrative A29 assumption); a warranty failure
  costs a $520 repair plus the expected recall cost (A28) instead of the part's unit price. The dashboard
  examples use 1 part per slot (2,954 of 4,096 meet the target); the report uses the A17 quantities (1,236).

## C6. Grading against a known truth — part done

Done: `pick_study()` grades every claim against the hypothetical suppliers' truth (C8 result, ROADMAP 11f).
Still planned: the same study with lognormal-lifetime suppliers, to test the exponential method against a
wear-out truth.

- **Plan:** give some hypothetical suppliers lognormal lifetimes (σ from SEMATECH) plus random defects,
  run our exponential simulator on their test results, and measure:
  - how often it picks the truly best supplier;
  - how often it passes a supplier that truly fails the target;
  - how often its 95% interval covers the true value.
- **Why:** it turns "why not the lognormal?" into evidence, and extends the coverage study we already
  have (Section 11e).

## C8. Step 7: "better or tied?" at the vehicle level — Done

- **Before:** the simulator's picks include "most reliable", the lowest estimated failure rate. It labels a
  part or combination best even when the tests cannot tell the candidates apart.
- **The finding behind it (C5):**
  - With zero failures, a test's whole result is one number, the device-hours D. Every measure we could rank
    by (the estimate 0.693/D, the mean 1/D, the 95% maximum 2.996/D) ranks suppliers by how much they
    tested, not by how good they are.
  - In the first draw the estimate picked the truly best hypothetical supplier in 2 of 6 slots. Over
    1,800 draws it picked the truly best 43% of the time at realistic test sizes (33% would be a random
    guess), rising to 99% with 10,000× larger tests. When a difference was significant, the pick was
    right 91–100% of the time.
  - At the vehicle level the wrong picks did not matter. The truly best combination had a true system FIT
    of 1.82; the simulator's pick had 2.88. That is 0.003 more failures per 1,000 vehicles over 2,920 h,
    both 100× below the target.
- **After (built 2026-12-03; ROADMAP A23–A24, E34–E35, Section 11f):**
  1. **Good enough?** Each part and combination is judged on its 95% maximum against the target, as now.
  2. **Does the choice matter for the vehicle?** Compare combinations on system FIT, failures per 1,000
     vehicles and total cost, at the estimate and at the bounds. Test whether the difference is real
     (the exact two-rate test, E21, and the likelihood ratio test, M2). If it is not significant or not
     material, the combinations are **tied**.
  3. **Best** = the cheapest combination that meets the target, unless one is significantly more
     reliable at the vehicle level. The output says "significantly better" or "tied", and how much more
     testing would separate tied suppliers (E27–E29).
  4. **No rank from the estimate alone.** Today the per-slot table ranks candidates by their estimate, so a
     truly excellent part with a small test is listed last (hypothetical isolator C: true 0.013 FIT,
     estimate 11.6, ranked worst). Tied candidates share one rank. A candidate whose test is too small to
     separate it is labelled "not enough test data to rank", never "worst". A part is called worse only when
     its failures show it significantly.
- **How we grade the simulator (C6):**
  - Every claim is checked against the known truth:
    - the target verdict is correct;
    - the truth is inside the 95% interval;
    - a "significantly better" claim is true.
  - The vehicle-level gap between the simulator's pick and the truly best combination is reported.
  - The **truly best combination** is the one made of the part with the lowest true FIT per vehicle in
    each slot, which we know only for generated suppliers.
  - On the first draw: 18 of 18 target verdicts correct, 18 of 18 truths inside the interval, and all
    6 slots correctly called "tied".
- **Result over 200 draws (ROADMAP Section 11f):**

  | Test size | Target verdict correct | False pass | 95% interval covers truth | Claims per slot | Claims correct | Lowest estimate truly best | Runs with a recommendation | Recommended truly meets | Median (95th pct) extra failures per 1,000 vehicles vs truly best |
  |---|---|---|---|---|---|---|---|---|---|
  | ×1 (realistic) | 99.8% | 0% | 99.4% | 0.09 | 99.1% | 38.6% | 91.5% | 100% | 0.015 (0.070) |
  | ×10 | 100% | 0% | 98.5% | 0.39 | 99.6% | 49.3% | 100% | 100% | 0.008 (0.035) |
  | ×100 | 100% | 0% | 97.5% | 1.06 | 99.9% | 67.7% | 100% | 100% | 0.002 (0.010) |
  | ×1,000 | 100% | 0% | 96.4% | 2.11 | 100% | 92.5% | 100% | 100% | 0.0003 (0.001) |
  | ×10,000 | 100% | 0% | 95.6% | 2.86 | 100% | 99.0% | 100% | 100% | 0.0000 (0.0001) |

  - 0% false passes and 99%+ correct claims at every test size; every recommended combination truly meets
    the target.
  - The lowest estimate is the truly best part 39% of the time at realistic sizes and 99% at 10,000×.
  - The recommendation is a median 0.015 failures per 1,000 vehicles from the truly best combination.
- **What the user sees:**
  - the summary starts with the recommended combination and why;
  - its gap to the lowest-estimate combination, and whether that gap is real;
  - one verdict per slot, e.g. "all 4 tied: the tests cannot separate them, so cost decides";
  - the candidate table shows tiers and verdicts, not ranks.
- **Where:**
  - `functions/verdicts.py`;
  - `select()` and `pick_combinations()` in `functions/candidates.py`;
  - `functions/interface.py`;
  - `pick_study()` in `functions/validation.py`;
  - tests in `tests/test_verdicts.py`, `tests/test_hypothetical.py` and `tests/test_validation.py`.
- **Built together with:**
  - truth stored as `fit_true_55c`, converted to the user's temperature;
  - realistic prices for the hypothetical suppliers (around the slot's Sheet2 prices), so cost can
    decide;
  - a demo scenario with one clearly worse supplier, labelled as a demo, to show a "significantly
    better" verdict;
  - the pick-rate study as a tested function.

## C9. Input check — Done

- **Before:**
  - One bad entry (a misspelled slot, a row with no data) stopped the whole run at the first error.
  - **Blank failures in raw test data were silently read as 0 failures**: a guess, and an optimistic one.
  - Test data and a published FIT that disagreed were not compared: the FIT was ignored without a note.
  - FIT and MTTF were not checked against each other.
- **After (ROADMAP A25, Section 5b; full table in `data/codebook.md`):**
  - Every entry is checked before any calculation, and all problems are reported at once.
  - Each entry is **used**, **used with warning** or **excluded**, with the reasons. Excluded entries are
    left out and the rest still run. The run stops only if nothing is usable, and then it lists every reason.
  - **Blanks are never filled.** Blank failures exclude the test data; the entry falls back to its published
    FIT or MTTF if it has one, otherwise it is excluded.
  - **"Reported differently":** when an entry gives both test data and a published value, the FIT is
    recalculated from the test data at the published value's own temperature and confidence. More than 2×
    apart is flagged. The test data is used (the common basis) unless the user sets `basis = published`.
  - **FIT vs MTTF more than 2× apart** is flagged.
  - Also noted:
    - a confidence level written as a percent (read as one);
    - an unusual Ea or test temperature;
    - a zero price;
    - unknown columns;
    - duplicates.
- **Why:**
  - The same mismatches that made us move the Renesas and ADI rows to reference only (C1, C2) will appear in
    any file a user uploads.
  - The tool must find them itself and say so, not hide them or stop.
- **Shown on real data:** `data/examples/input_check_demo.csv` gives the 7 real parts with their published
  FITs.
  - The check flags RH850 (14,000×), LTC6811-1 (107×; FIT vs MTBF 206×), ADuM141E (45×) and ADuM4135 (30×).
  - ISL78714 and MAX31730 fall back to their published FIT.
  - TI C2000 passes clean.
  - That is the team's manual finding, reproduced automatically.
- **Where:**
  - `functions/input_checks.py`;
  - `select()` in `functions/candidates.py`;
  - `read_candidates()` and `input_check_lines()` in `functions/interface.py`;
  - `code/05_make_input_check_demo.py`;
  - tests in `tests/test_input_checks.py` (12 tests).

## C10. Operating temperature per part — Done

- **Before:** `select()` takes one operating temperature (or one band) for every candidate (A3).
- **After (A26, E36):** each part may carry its own
  operating temperature, which overrides the system one. Without it, results are unchanged.
- **Why:** parts sit in different places in the vehicle (a gate driver on the inverter runs hotter than the
  ECU), and the dashboard asks for the temperature with each part (team decision 2026-12-04).
- **Where:** `select()` in `functions/candidates.py` (`op_temp_c` per candidate, `condition=None` allowed),
  `functions/input_checks.py`; tests in `tests/test_system.py`. Checked: per-part 55 °C reproduces the single
  55 °C run exactly (all 4,096 combinations), and two parts at different temperatures equal two separate runs.

## C11. Series and parallel slots — Done

- **Before:** every slot is in series: λsys = Σ qλ, R_sys = exp(−λsys t) (A4, E8).
- **After (A27, E37–E38):** each slot is marked series
  or parallel, meaning how that component is connected in the system circuit. The parallel slots form one
  parallel branch, in series with the series slots:
  R_sys = Π_series R_s × [1 − Π_parallel (1 − R_p)]. **Only the system reliability equation changes**;
  part rates, intervals, quantities, warranty, costs and per-slot verdicts are unchanged. The 95% lower
  bound uses each part's 95% maximum rate, as today. An equivalent system FIT, −ln R_sys(t_m)/t_m, equals
  Σ q·FIT when every slot is in series, so all current numbers stay the same.
- **Why:** the dashboard lets the user say how each component is connected (team decision 2026-12-04).
- **Where:** `functions/system.py`, `select(..., arrangement=...)` and `rank_combinations()` in
  `functions/candidates.py`, `functions/scenarios.py` for the dashboard; 12 tests in `tests/test_system.py`.
  With every slot in series the rough-draft tables are bit-for-bit unchanged.

## C12. Repair cost and recall risk in the dashboard's total cost — Done

- **Before (A14, E12):** total cost = purchase + expected warranty failures × the part's unit price. Reliability
  changed the total by cents to a few dollars per 1,000 vehicles (e.g. $0.14 for the recommended scenario of the
  TI + hypothetical example), so cost could not separate reliable from unreliable scenarios.
- **After (A28, E30–E31, A18–A19):** on the dashboard, total cost = parts + repairs + recall risk, per 1,000 vehicles.
  Repairs = expected warranty failures × $520 (1.5 h dealer labour + a $300 module). Recall risk = Σ over part
  types of P(Poisson(μ) ≥ 10) × 1,000 × $520, with μ the part's field failures in a model year of 100,000
  vehicles. The 95% interval reruns it at the 2.5th / 97.5th percentile rates.
- **Effect:** recommended scenarios cost $8–11 more per 1,000 vehicles (no recommended scenario changed); a
  scenario with a weak part becomes far more expensive (the highest-FIT TI + hypothetical scenario: $62,700 →
  $1.17 M per 1,000 vehicles).
- **Why:** team decision 2026-12-04, so cost reflects what failures cost the vehicle maker.
- **Where:** `select(..., recall=...)` and `rank_combinations()` in `functions/candidates.py` (opt-in; the CLI
  and the report analyses are unchanged), `system_scenarios()` in `functions/scenarios.py` (on by default);
  5 tests in `tests/test_recall_cost.py`.
- **Sources for the $520, low/high cases dropped (2026-12-12):**
  - *Before:* $520 = 1.5 h × $146/h + $300, checked against NADA's $440 and AlixPartners' ~$500 (neither found in
    a primary source); the final report also ran $110 and $800 per recalled vehicle (ends of assumed ranges, not
    percentiles). The dashboard labelled the combination intervals "95% CI".
  - *After:* $520 unchanged, now cited: dealer labour rate $124–$167/h (Reynolds and Reynolds 2025), 0.5–2.9 h
    per module repair (Toyota NHTSA 17V-658 and 18V-684, Mercedes-Benz 16V-899 dealer letters), and BMW's 2024
    brake control-unit recall (over 1.5 million vehicles, "a high three-digit million" euros, about €470–670 per
    vehicle) as the check. The $110 / $800 rows are gone from the final-report financial table; part prices are
    unchanged (Sheet2, $300 module). The dashboard now calls those intervals "range" (every part at its 2.5th /
    97.5th percentile at once, wider than a 95% CI of the system); a single part's interval stays a 95% CI.
  - *Effect:* no number changes (recommended $20.93 M vs cheapest-to-buy $40.16 M per 100,000 vehicles at 55 C).
  - *Why:* Janset, 2026-12-12: cite real labour and recall costs, preferably from the charter brands.
  - *Where:* `functions/candidates.py` (comment), `analysis/final_report/02_financial_impacts.py`,
    `dashboard/web/src/components/Summary.jsx`, `ScenarioTable.jsx`; sources in `reports/final_report/change_notes.md`.
- **Overlap fix (2026-12-12):**
  - *Before:* expected recall cost = P × N × C. A vehicle whose part failed in the warranty was paid for twice:
    once as a warranty repair, again in the recall.
  - *After:* P × N × (1 − F) × C, with F = 1 − e^(−qλt) the share of vehicles already repaired. Each vehicle is
    repaired once, so a certain recall costs N × C in all.
  - *Effect:* very small. At 55 °C with k = 10, the saving vs cheapest-to-buy goes from $19,229,435 to
    $19,227,749 and the recommendation is the same. For a part that fails in most vehicles the recall part shrinks,
    but recall + warranty still rises with the failure rate.
  - *Why:* Janset, 2026-12-12: "fix the small overlap".
- **One $520 kept, called representative (2026-12-12):**
  - *Considered:* a repair cost per slot (labour + that slot's module: ECU $972, AFE / isolator $382, temperature
    sensor $281, gate driver $3,359, current sensor $271). Scratch run at 55 °C, k = 10: recommended gate driver
    HYP-GDR-B → HYP-GDR-A, saving vs price-only $19.2M → $15.5M, purchase +0.7% → +3.6%.
  - *Decision:* keep $520 for every slot; the report says it is representative (module list prices $52–$753,
    inverter $2,965 the exception) and quotes the per-slot check. No code or numbers changed.
  - *Why:* Janset, 2026-12-12: "keep 520 but say it is representative from what we have found".
  - *Where:* `select()` in `functions/candidates.py`, `recall_risk()` in `functions/finance.py`; tests in
    `tests/test_recall_cost.py` (new degenerate case) and `tests/test_recall.py`.

## C13. Hours powered per part — Done

- **Before:** every part is powered for the whole mission T (A7: 2,920 h).
- **After (A29, E39):** each part may have its own powered hours t_i (default T). Its FIT stays per powered
  hour; at the vehicle level it acts as FIT × t_i / T, which feeds FIT per vehicle, R(mission), the target
  check, warranty failures, recall risk and the system. With t_i = T every number is exactly as before.
- **Why:** team decision 2026-12-04: parts in an EV run for different hours (a BMS part also works while
  charging, a gate driver only while driving). No values other than the mission are assumed.
- **Where:** `select()` in `functions/candidates.py` (`hours_powered`, `duty`, `sel.lam` at the vehicle level),
  `functions/input_checks.py` (hours must be positive), `functions/interface.py` (a candidates-file column),
  the dashboard part form; 4 tests in `tests/test_hours_powered.py`.

## C7. Remaining model items — Done in the report (2026-12-13)

One at a time, after C5. Each answers a feedback item.

| Item | Before (rough draft) | After (plan) | Why (feedback) |
|---|---|---|---|
| Zero-failure formula (A1, M1) | 0.693/D and 2.996/D | Written as λ = −ln(α)/(n·T·AF) | Instructor wrote this formula |
| Monte Carlo details (A3, M8) | "Monte Carlo over Ea" | State triangular(0.5, 0.7, 0.9) eV, 5,000 draws, seed 5300, and the standard error | "What params? How many samples?" |
| What matters most (A4, M3) | "Temperature has the largest effect" | Rank inputs by marginal effect on system FIT (tornado chart) | "How did you determine that?" |
| Sensitivity figure (A5) | One combination's dots | Add the range of the other combinations behind each dot | Dots misread as combinations |
| Combinations heatmap (A6) | Table of 16 combinations | Heatmap of system FIT / meets target | "Could be a cool heatmap" |
| Parts figure (A7) | Unsorted | Sorted by FIT, with the takeaway in the title | "Goal? Sort by FIT?" |
| System diagram (A8, M4) | Series system only in text | Reliability block diagram / fault tree of the 6 slots | "Just a diagram would help" |
| Recall band (A9) | 97.5th percentile line only | Estimate with 2.5th–97.5th band | "Repeat for 2.5th" |
| Financial equations (A10) | Described in words | E12, E30, E31 written out; bounds explained | "State equation" |
| Units (A11) | "Failures per 1,000 vehicles" next to FIT | FIT = rate, failures = count over the mission, labelled | "FIT? or failures?" |
| Value vs current practice (A12) | Not shown | Naive datasheet comparison next to our common-basis result | "Compare yours vs what exists now" |
| Supplier difference test (M2) | Exact two-rate test (E21) | Add the likelihood ratio test from the course | Course method for "are two vendors equivalent?" |
| More real candidates (M12) | Add other manufacturers' data | Superseded by C5 (hypothetical suppliers) | Non-TI data unreliable (C1) |

**Done 2026-12-13:** A1 (teammate, 3.5); A3 Monte Carlo removed from the report (not used in final results);
A4, A5, A6, A7, A9, A10, A11 already covered by the final-report figures, equations (9)–(13) and table headers;
A8 block diagram (new Figure 4, later figures renumbered 5–12); A12 + A13 value paragraph in 1.2 (ADI calculator
[67], 28 vs 4 engineer-hours, our estimate) and one sentence in 5; M2 likelihood ratio test E40 as a check
(agrees on 33/36 pairs; the 3 that differ have ≤ 2 failures, so the exact test stays).

The dashboard is on hold until the team discusses it.

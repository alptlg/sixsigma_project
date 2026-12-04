# Model to-dos from the week 13–14 course material

Read 2026-12-02. Material:
- Lesson 13 (Weibull, gamma, lognormal);
- Workshop 13 (parameter estimation, MLE);
- Recitation 13 (monitoring and control systems, dashboards and APIs);
- Lesson 14 (physical acceleration models);
- Workshop 14 (fault tree analysis);
- the course's Python helper code for MLE, test planning, k-factors and Arrhenius.

Each item says what to change and which feedback item it also answers (A1… refers to
`docs/feedback_rough_draft.md`). Nothing here is built yet. Implement with the method rules in CLAUDE.md:
test each statistic first (known answer + degenerate case), and update the ROADMAP.

## What the new material confirms (no change needed, cite it)

- **Zero-failure method.**
  - The course k-factor for a time-censored test with r = 0 is k = −ln(1 − p).
  - With failures it uses χ²(p; 2(r+1)) for the upper tail and χ²(p; 2r) for the lower.
  - This is exactly our E4: estimate −ln(0.5)/D, 95% maximum −ln(0.05)/D, bounds with 2r+2 and 2r
    degrees of freedom.
  - Write it in the course form λ = −ln(α)/(n·T·AF) (feedback A1).
- **Linear acceleration (Lesson 14).** λuse = λstress / AF, and for the Weibull cuse = AF · cstress with
  the same shape m. This is our test-time-to-use conversion D = n·t·AF and our t = T·AF for the life
  models.
- **Arrhenius (Lesson 14).**
  - AF = exp[(ΔH/k)(1/T1 − 1/T2)], with k = 1/11,605 eV/K (= 8.617 × 10⁻⁵, our constant) and
    temperature factor TF = 1/(kT).
  - The course asks how AF changes from ΔH = 0.7 to 1.0: our Ea sensitivity is the same question.
- **Matching a lognormal or Weibull to a zero-failure test (Workshop 13 test planning).**
  - The course plans a non-exponential life test with n · H(T) = A, where A = χ²(CL; 2(r+1))/2 is the
    k-factor and "shape must be assumed: try several".
  - This is our E25 (Σ n·H(t) = μ with an assumed shape).
  - Present the lognormal / Weibull check in that form and that notation:
    - Weibull: shape m, characteristic life c;
    - lognormal: median T50, shape σ.
- **AFR.** AFR(T) = (1/c)(T/c)^(m−1) for the Weibull (Lesson 13) is our E26.

## M. Changes to the model and analysis

- [ ] **M1. Course notation everywhere (feedback A1, D1, D2).**
  - Use ΔH or Ea consistently.
  - Write equations on their own numbered lines: AF, D, λ̂ with the k-factor, R(t), λsys, AFR.
  - Weibull m and c; lognormal T50 and σ.
  - No code-style names (no underscores) in the report or the dashboard.
- [ ] **M2. Supplier comparison by likelihood ratio test (Lesson 14) (feedback A2, A12).**
  - Lesson 14 asks: "two vendors, same component: equivalent or significantly different?"
  - For our censored HTOL data the exponential log-likelihood is ln L = r ln λ − λD.
  - Test equal rates in a slot:
    - L2 with separate λ̂ per supplier;
    - L1 with one pooled λ̂ = Σr / ΣD;
    - T = −2(L1 − L2) ~ χ²(1).
  - Report the p-value next to every "most reliable" pick.
  - Zero failures in both gives T = 0: "the tests cannot tell them apart". This makes the ranking
    honest.
  - Tests: a known answer (hand-computed T for r = (1, 0)), the degenerate case (identical data → T = 0),
    and agreement with the exact two-rate test we already have (E21).
- [ ] **M3. "What matters most" by marginal effect (Workshop 14) (feedback A4, A5).**
  - Rank inputs by how much a fixed change moves the system result:
    - cut each part's λ by 5%;
    - change each assumption one step (Ea, temperature, mission, quantity).
  - Report % change in system FIT or in P(meets target), as in the "which fix buys the most" chart.
  - This replaces the unsupported claim "temperature has the largest effect" and the current Figure 6.
- [ ] **M4. System as a fault tree (Workshop 14) (feedback A8).**
  - Top event "vehicle electronics failure" = OR gate over the 6 slots, each slot an OR over its q
    parts.
  - Every part is an order-1 minimal cut set (a single point of failure).
  - P(top) = 1 − Π(1 − pi)^qi, which equals our series model exp(−Σ q λ t).
  - Draw it as the reliability diagram the instructor asked for.
  - Add a test that P(top) equals 1 − Rsys.
- [ ] **M5. Weibull closure for the system (Lesson 13).**
  - With the same shape m for every part, the system is Weibull with cs = (Σ qi / ci^m)^(−1/m).
  - Use it in the internal Weibull check and test that it equals our summed AFR over the mission.
- [ ] **M6. Model selection rule stated with a test (Workshop 13) (feedback D7: "cite a test
  instead").**
  - The course picks a life distribution by:
    - a chi-square goodness-of-fit test (p < 0.05 rules a model out; cells pooled until expected ≥ 5;
      df = cells − parameters − 1);
    - then the highest log-likelihood (a gap under about 2 is a tie: prefer the simpler model).
  - Our HTOL data have no failure times and mostly zero failures, so neither can be run. Cite this
    procedure (Tobias & Trindade, *Applied Reliability*, 3rd ed., §3.8) as the reason the exponential
    is kept and shapes are assumed.
  - Optional, if any part's report gives readout data with failures: fit all four distributions
    (exponential, Weibull, gamma, lognormal) by interval MLE to show the procedure once.
- [ ] **M7. Gamma as an optional alternative (Lesson 13).**
  - The course now covers the gamma life distribution (failure at the k-th shock, shape k, rate λ).
  - Decide whether to add it to the life-model check, with an assumed k, next to the lognormal and
    Weibull.
  - Note that CLAUDE.md forbids gamma prior / posterior wording, which is a different use. A gamma
    life distribution is course material.
- [ ] **M8. Monte Carlo reported properly (Workshop 14 "uncertain λ") (feedback A3).**
  - For the Ea range, state the distribution (triangular 0.5, 0.7, 0.9 eV), the number of draws
    (5,000) and the seed.
  - Report the Monte Carlo standard error of each mean (s/√n) and its 95% CLT interval, as in the
    course example.
- [ ] **M9. Test planning in the dashboard (Workshop 13).**
  - Use the course relation n = A / H(t·AF) (k-factor) and the exact binomial option to answer "how
    many devices for how long to demonstrate the target?".
  - Align `functions/planning.py` with it; a known answer comes from the course examples.
  - This extends the 1 ppm analysis the instructor liked.
- [ ] **M10. Acceleration-model limits stated (Lesson 14).**
  - The Arrhenius model covers temperature only.
  - HTOL tests also run at elevated voltage; the course's Eyring model (temperature + voltage) would
    be needed for that.
  - Linear acceleration assumes the same failure mechanism at test and use.
  - Put both in Limitations. Optional: estimate ΔH by Arrhenius regression (ln c = ln A + ΔH·TF) for a
    part that has failures at two or more test temperatures (possible for ISL78714 once its failure
    counts are checked).

## Carried over from the earlier review (still to do)

- [ ] **M11. Realistic EV junction temperature as the headline case.** Use a sourced band or
  temperature; keep 55 °C as the "datasheet" comparison (feedback B5, A12).
- [x] **M12. More candidates.** Superseded 2026-12-03 by hypothetical suppliers (`docs/model_changes.md` C5). Add reliability data for the Infineon, NXP, ST, Microchip and onsemi
  parts already in the price list, so every slot has a real choice.
- [x] **M13. Validation table.** Reasons found 2026-12-03 (`docs/model_changes.md` C2); report still to show n. Show n; find why RH850 and the ADI parts do not reproduce (feedback A2).
- [ ] **M14. Financial model.**
  - Use the electronics recall cost (~$110 / $520 / $800).
  - Show the recall trigger as a small grid.
  - Show purchase saving and reliability saving separately.
  - State the equations and the uncertainty method (feedback A10).
- [ ] **M15. Figures.**
  - A heatmap of combinations × temperature (margin to target).
  - Datasheet FIT vs. common-basis FIT.
  - The fault-tree / reliability diagram.
  - The marginal-effect ranking.
  - The parts chart sorted with its takeaway.
  - The recall chart with the full 2.5th–97.5th band.

## D. Website / dashboard (Recitation 13: "design the API first, the dashboard is the add-on")

- [ ] **D1. Statistical engine as a REST API.**
  - The course architecture is: front end ↔ REST API (FastAPI in Python) ↔ data store (CSV / SQLite).
  - Wrap `select()` and the analysis functions; the front end only calls the API.
  - CLAUDE.md already requires the web front end to call the same `select()`.
- [ ] **D2. Endpoint map** (one endpoint per dashboard output), draft:
  - `GET /parts`: the candidate library (slot, supplier, test data, price).
  - `POST /select`: inputs (temperature or band, mission, target, quantities, candidates); returns the
    three picks, the combination table and the target check.
  - `POST /compare`: likelihood ratio test between candidates in a slot (M2).
  - `POST /sensitivity`: marginal-effect ranking (M3).
  - `POST /plan-test`: devices and hours to demonstrate a target (M9).
  - `POST /costs`: purchase, warranty and recall cost with percentile cases.
  - `GET /fault-tree`: the system tree and its cut sets (M4).
- [ ] **D3. Reactivity diagram and endpoint map** as figures for the final report (inputs → endpoints →
  outputs).
- [ ] **D4. Dashboard rules from the feedback:**
  - lead with the best combination and its numbers;
  - every chart has a goal, a takeaway, units and the 2.5th–97.5th band;
  - equations behind each number;
  - the datasheet comparison panel;
  - acronyms defined;
  - no class references in user-facing text.

## Final report: new required section (Recitation 13)

- [ ] **R1. Implementation & Control Plans** (part of R4 "Analysis, Recommendations & Conclusions",
  25%):
  - **Implementation plan table:** action item, person responsible, due date.
  - **Control plan table:**
    - name of measure;
    - input, process or output;
    - target;
    - data capture method;
    - checking frequency;
    - person responsible;
    - trigger point;
    - who responds;
    - reaction plan.
  - Candidate measures:
    - field failure rate per slot (ppm) against the predicted FIT;
    - recall-trigger count;
    - supplier report updates (new HTOL data);
    - evaluation time per comparison.
  - Describe both step by step in the text, plus a short summary.

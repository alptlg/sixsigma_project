# PRD: TASER-EV reliability dashboard

What the dashboard is, for whom, and what is in and out of scope. Decided by the team on 2026-12-03/04.
The method behind every number is in [`../ROADMAP.md`](../ROADMAP.md); this folder only plans the
dashboard. Where this file and ROADMAP disagree, ROADMAP wins and this file is fixed.

## 1. Problem

A vehicle maker choosing suppliers for EV electronics gets one HTOL qualification report per supplier.
Each report is run at a different temperature, for a different time, on a different number of devices,
so the reports cannot be compared directly. The dashboard brings every candidate to the user's own
operating temperature, puts the chosen parts into the vehicle's reliability circuit, and shows which
combination meets the reliability target at 95% confidence for the lowest cost.

## 2. User

- **Primary:** a component or reliability engineer at a vehicle maker who has the suppliers' HTOL
  reports (test temperature, test hours, devices tested, failures) and a price quote, and must
  recommend one supplier per component slot.
- **Secondary:** course staff and classmates at the demo, who should be able to follow the method from
  the screen.

## 3. Use case

1. Set the system: mission hours (default 2,920 h, A7). The reliability target is fixed at 0.999 (A13; team
   decision 2026-12-04: not shown or chosen on the page).
2. Add parts one at a time: component slot, manufacturer, operating temperature and the report's numbers.
3. Each submission updates the reliability circuit. Several manufacturers in one slot are alternatives;
   every combination of alternatives is a scenario.
4. Read the recommended scenario, the top 3 circuits, the scenario table with total costs, and the
   figures.

## 4. Core features (v1)

| # | Feature | Notes |
|---|---|---|
| F1 | System settings | Mission hours (the target is fixed at 0.999, not shown). Fleet size and replacement cost under "advanced" (A14 defaults). |
| F2 | Add-a-part form | Component slot (dropdown of the 6 slots), manufacturer (text), series / parallel (set per slot, see F4), then tunable knobs. |
| F3 | Knobs | Operating temperature (per part), test (base) temperature, devices tested, failures, test hours, unit price, quantity per vehicle. Advanced: Ea, "published FIT instead of test data". Each knob has a number box for exact values from a report. |
| F4 | Series / parallel | A property of the **slot**: how that component is connected in the system circuit, not of a manufacturer. The first part entered for a slot sets it; it can be changed for the slot later. Parallel slots form one parallel branch in series with the series slots. Only the system reliability equation changes (E37). |
| F5 | TI prefill | Picking a component prefills the knobs with the real TI part for that slot (A20); the user then changes them. |
| F6 | Live part preview | While knobs move: that part's failure rate at its operating temperature with its 95% interval, and R(mission). No submit needed. |
| F7 | Input check | Every submission goes through the A25 input check; warnings and exclusions show next to the part. |
| F8 | Parts list | Submitted parts grouped by slot; edit and remove. |
| F9 | Scenarios | Number of scenarios = product of manufacturers per slot (e.g. 2 MCUs × 1 gate driver = 2). Every scenario is computed. |
| F10 | Recommended scenario summary | A23: cheapest scenario that meets the target with 95% confidence using only tier-1 (not significantly worse) parts. Shown with 2–3 quantities of interest, each with a 95% CI. |
| F11 | Top 3 circuits | Reliability block diagrams of the recommended scenario and the next two, each block with the part's R(mission), the system's R(mission) and its 95% lower bound, pass/fail colour. |
| F12 | Scenario table | All scenarios: parts, system R and 95% lower bound, equivalent system FIT with 95% CI, meets target, verdict, **total cost**. Sortable. |
| F13 | Figures (plotnine) | (a) failure rate per part at its operating temperature with 95% intervals, coloured by tier; (b) scenario × slot heatmap: one row per scenario (first 30), one column per slot plus the system, colour = FIT per vehicle on a log scale, red outline = scenario below the target (rough-draft feedback A6); (c) reliability vs cost trade-off: every scenario as a faded point (95% lower bound on R(mission) vs total cost, green meets / red below the target), the scenarios no other beats on both joined by a line and numbered (`best_tradeoff`), recommended = star; cost intervals stay in the table. |
| F14 | Theme | Dark and light, with a toggle. |
| F15 | Example systems | Load buttons for the team's datasets (all-TI; TI + hypothetical suppliers; the input-check demo) for the demo. |

## 5. Quantities of interest (shown at the top, each with a 95% CI)

1. **System reliability over the mission** for the recommended scenario: estimate and 95% lower bound,
   against the target.
2. **Expected warranty failures per 1,000 vehicles** over the mission (E12).
3. **Total cost per 1,000 vehicles** (purchase + expected warranty, A14), and the difference to the
   next scenario.

## 6. Out of scope (v1)

- Logins, accounts, databases, saving to a server (the browser keeps the session in local storage).
- Cloud deployment. v1 runs on localhost; Posit Connect comes later (phase 7).
- Uploading a CSV of candidates (knobs only in v1; the CLI keeps `--candidates`).
- The Ea Monte Carlo range, temperature bands (E6) and lognormal / Weibull checks in the UI (they stay in
  `select()` and the CLI; can be added later as advanced options).
- Any statistic computed in the browser. Every number comes from `functions/` through the API.
- External APIs or keys. The only secret is the future Posit Connect publisher key, kept in GitHub
  repo secrets.
- Poster sections. This is a dashboard.

## 7. Success criteria

- Every number on screen equals what `select()` (and the new system functions) return for the same
  inputs, checked by API tests.
- The TI C2000 known answer (6.21 FIT at 60%, 4.70 FIT estimate at 55 °C) appears exactly when the
  prefilled MCU is submitted at 55 °C.
- A teammate who did not build it can add 3 parts, read the recommendation and explain each number.

# Dashboard ledger

Current state of the dashboard work. Update this file in the same commit as the work. Newest first.

## Status

| Phase | Status | Result |
|---|---|---|
| 0 Plan and tools | done | Six docs written 2026-12-04. fastapi 0.165.1, uvicorn 0.55.0 and Node 26.14 LTS (npm 11.21, via nodeenv) installed in `.venv`. |
| 1 Calculation changes | done | 2026-12-04: A26/E36 per-part temperature, A27/E37–E38 series/parallel in `select()`; `functions/system.py`, `functions/scenarios.py`; 12 new tests, 209 pass; rough-draft tables unchanged. |
| 2 UI shell + mock data | done | 2026-12-04: Vite + React app in `dashboard/web/` (knobs, system panel, add-a-part form with TI prefill, parts list with series/parallel switch, summary with 95% CIs, static top-3 circuits, sortable scenario table, figure placeholders, dark/light). Mock data from the real simulator (`dashboard/api/make_mock.py`, JSON shapes in `serialize.py`). 14 vitest tests; checked in the browser (prefill, drag, keyboard, submit, both themes, no console errors). Fixed: one manufacturer in two slots overwrote itself in `select()`; candidate names are now "manufacturer [slot]" and the input check refuses a name reused across slots (1 new test, 210 pass). |
| 3 API and wiring | done | 2026-12-04: FastAPI app `dashboard/api/app.py` (`/api/health`, `/api/library`, `/api/preview`, `/api/evaluate`; pydantic request shapes in `schemas.py`; CORS localhost only). The page calls it through `api.js` (Vite proxies `/api`); mock mode kept with `VITE_MOCK=1`; an "API not running" panel with the start command. 5 API tests (known answer, equals `select()` / `system_scenarios()`, bad input); checked in the browser: TI MCU preview 4.70 FIT [0, 25.0], 1 failure gives 6.78 FIT, results update on submit. |
| 4 Circuits | done | 2026-12-04: `circuit()` blocks carry the hover-card numbers (test data, AF, FIT [95% CI], verdict, meets alone), the parallel branch's 95% lower bound and `stop_at` (where the current stops, design.md Section 5). `Circuits.jsx`: status glow, one pulse when a block's numbers change, moving dots up to the stop, dimmed after it, hover/focus cards, legend; reduced motion = no pulse or dots. 4 new tests (branch known answer, stop at a series block / the branch / the system); `fmtR` never prints a reliability below 1 as 1 (new check in format.test.js). Checked in the browser at target 0.999 (all flow) and 0.99999 (stops at the ECU MCU), both themes. |
| 5 Summary, table, figures | done | 2026-12-04: summary and sortable scenario table already read the API (phase 3; table totals equal `select()`'s `total_cost_estimate`, tested). Figures: `analysis/plots.py` `dash_theme()` (dark/light), `dash_fig_a_rates`, `dash_fig_b_reliability`, `dash_fig_c_cost`, `to_svg`; `serialize.figure_tables()` / `figures_payload()`; `POST /api/figures` (theme dark/light, a lock around matplotlib). The page fetches them 400 ms after the results and greys the old ones while drawing (~1–5 s). 1 new API test (both themes, curves at the mission and costs equal the evaluate numbers, bad input). Checked in the browser in both themes. |
| 6 Polish and demo | done | 2026-12-04: `GET /api/examples` (small demo, all TI, TI + hypothetical with 4,096 scenarios, input-check demo, built from `data/examples/`) with a Load-example menu and buttons on the empty page; fleet size and replacement cost under Advanced (F1, A14); a "what changed" note after each change (`lib/changes.js`, 3 vitest tests); table sends the first 200 scenarios plus counts; figure (c) rasterizes its points above 300 and marks misses with ✕; light-theme colours darkened to pass WCAG AA on the page background; editing a part keeps fields the form has no knob for. `dashboard/README.md` (set up, run, use, the examples with their numbers, tests, accessibility); `test_example_systems_give_the_readme_numbers` locks the README table. Checked in the browser, both themes. Not done: a teammate's fresh-clone run of the README. |
| 7 Deploy to Posit Connect | **next (later)** | |

## Starting point (2026-12-04)

- Simulator: method v4, `select()` with the A25 input check and the step-7 better-or-tied verdicts;
  197 tests pass. Commits `f1f51c7` and `0a38fa2` on `main` (not pushed).
- Model data: the 9 TI parts (A20); 18 hypothetical suppliers (3 per slot); example files in
  `data/examples/`.

## Decisions (team, 2026-12-03/04)

- FastAPI + React; localhost first, Posit Connect later.
- Dark and light themes with a toggle; inspired by non-AI simulator interfaces.
- Dashboard, not a poster.
- Inputs as tunable knobs: operating temperature (per part), test temperature, devices tested,
  failures, test hours, price, quantity per vehicle; Ea and published FIT under advanced.
- Flow: system settings (mission hours, target) → per part: component dropdown, manufacturer text,
  series/parallel → knobs → Submit; circuit updates on each submit.
- Series/parallel is how the slot is wired, not a manufacturer property; manufacturers in one slot are
  alternatives; scenarios = product over slots.
- "Number of parts" = devices tested by that manufacturer; quantity per vehicle is a separate knob.
- Draw the top 3 circuits; table of all scenarios with total cost.
- Figures: failure rate per part with 95% CIs; a scenario × slot heatmap of FIT per vehicle (replaced R over hours, 2026-12-04, feedback A6); a reliability vs cost trade-off curve (replaced the cost scatter with interval bars, 2026-12-04).
- Prefill knobs with the real TI part for the chosen slot.
- 2026-12-04 (before phase 7): the target is always 0.999, not shown or chosen on the page; the parts list
  shows only test data and the FIT ("est." from test data, or "from published FIT" when the test data is
  incomplete), no price and no verdict text; input-check remarks sit behind a "! note" marker.
- 2026-12-04 (wording, "less AI-looking"): no explanation sentences on screen except a "?" beside
  "Recommended" with the selection rule; no toast; no system hint; summary = 3 numbers with 95% CIs and one
  pass/fail badge; circuits show "#n" and "Recommended", one R per block (95% lower bound in the hover card),
  no branch label or legend; table "Scenarios (n)" with Yes/No; figure captions kept; short footer and
  empty page. Reliability decimals: to revisit after seeing this.
- 2026-12-04: error log. A /api/figures call failed once (500) and could not be reproduced; every route
  now logs unexpected errors with the request to dashboard/api/errors.log (git-ignored).

## Open (team to confirm)

- None. Parallel settled 2026-12-04: a slot marked parallel is connected in parallel within the system
  circuit (all parallel slots form one branch, in series with the series slots). Only the system
  reliability equation changes (E37); part rates, quantities, warranty and costs do not.

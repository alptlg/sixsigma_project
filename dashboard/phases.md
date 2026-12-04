# Phases

Build order, one phase at a time. Statistics first, style last. Each phase has a check that must pass
before the next starts ("done" = the check ran and its output was read). Status lives in
[`memory.md`](memory.md).

## Phase 0: plan and tools

- The six docs in this folder, agreed by the team.
- `fastapi`, `uvicorn` and Node.js (via `nodeenv -p`) installed into `.venv`.
- **Done when:** `.venv/Scripts/node.exe --version` ≥ 20; `.venv/Scripts/python -c "import fastapi, uvicorn"` runs.

## Phase 1: calculation changes (Python only, no UI)

- A26/E36 operating temperature per part: `select()` accepts `op_temp_c` per candidate.
- A27/E37–E38 series and parallel slots: the system reliability equation, its 95% lower bound,
  equivalent FIT, R over hours.
- `part_preview()` and `system_scenarios()` in `functions/`.
- ROADMAP (A26–A27, E36–E38, changelog), `docs/model_changes.md` (C10, C11), codebook.
- **Done when:** the tests in `simulator-logic.md` Sections 2–3 pass, the TI C2000 known answer still
  passes, and the full suite passes (`.venv/Scripts/python -m pytest`) with rough-draft outputs unchanged.

## Phase 2: UI shell with local mock data

- Vite + React app in `dashboard/web/`; layout from `design.md`; dark/light themes; Knob component;
  part form with TI prefill (from a mock `/api/library` JSON); parts list; reducer + localStorage.
- Results panels render from saved mock responses (`src/mock/`) produced by phase 1 functions.
- **Done when:** `npm run dev` shows the full layout in both themes; adding/removing parts updates the
  parts list; knobs work by mouse, wheel and keyboard; `npm test` passes.

## Phase 3: API and wiring

- `dashboard/api/` routes from `architecture.md`; `tests/test_dashboard_api.py` checks each route
  against direct `functions/` calls (same numbers), the TI known answer, and a bad-input case.
- Front end calls the API instead of the mocks; live preview while knobs move.
- **Done when:** API tests pass; submitting the prefilled TI MCU at 55 °C shows 4.70 FIT and the same
  interval as `select()`.

## Phase 4: circuits

- SVG reliability block diagrams for the top 3 scenarios: series and parallel blocks, per-block R,
  system R, pass/fail status, pulse on change, current-flow dots, reduced-motion fallback, hover cards.
- **Done when:** the example "2 MCUs + 1 gate driver" shows 2 scenarios correctly; two parallel slots
  draw as one split/join branch; numbers under blocks match `/api/evaluate`.

## Phase 5: summary, table and figures

- Recommended-scenario summary with the 3 quantities of interest and their 95% CIs.
- Scenario table (all scenarios, sortable, total cost).
- Three plotnine figures in `analysis/plots.py` (dark and light), served by `/api/figures`.
- **Done when:** figures render in both themes; table totals equal `select()`'s `total_cost_estimate`.

## Phase 6: polish and demo

- Example-system buttons (all-TI, TI + hypothetical, input-check demo); empty and error states;
  accessibility pass (keyboard, contrast, colour-blind check); `dashboard/README.md` with how to run and
  a walk-through of each example.
- **Done when:** a teammate follows the README from a fresh clone and gets the same numbers.

## Phase 7: deploy (later)

- Posit Connect: FastAPI content + static front end, GitHub Actions with repo secrets.
- **Done when:** the public URL answers from a logged-out browser with the same numbers as localhost.

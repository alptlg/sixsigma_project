# Architecture

## 1. Stack

| Layer | Choice | Why |
|---|---|---|
| Statistics | `functions/` (existing Python, tested) | The only place numbers are computed (CLAUDE.md: the front end calls the same `select()`). |
| Figures | plotnine in `analysis/plots.py`, returned as SVG | Course rule (ggplot grammar); one figure code for reports and dashboard. |
| API | FastAPI + uvicorn, `dashboard/api/` | Thin: parse JSON, call `functions/`, return JSON. `/docs` page is a free backup demo. |
| Front end | React + Vite, `dashboard/web/` | Interactive knobs and animated SVG circuit. |
| Tests | pytest (API via FastAPI's TestClient), vitest (UI pieces only) | Every number the API returns is checked against `functions/`. |

New Python dependencies: `fastapi`, `uvicorn`, `nodeenv` (in `requirements.txt`). Node.js lives inside
`.venv` too: `.venv/Scripts/nodeenv -p --node=lts` installs it there (Node 26.14 LTS, npm 11.21), so
`.venv/Scripts/node.exe` and `.venv/Scripts/npm.cmd` work without a system install.

## 2. Folders

```
dashboard/
  PRD.md simulator-logic.md design.md architecture.md phases.md memory.md
  api/
    app.py            routes only; no statistics
    schemas.py        request / response shapes (pydantic)
    serialize.py      DataFrames and figures -> JSON / SVG strings
  web/
    index.html package.json vite.config.js
    src/
      api.js          the API address, in this one file
      state.js        useReducer: system settings, slots, parts
      components/     Knob, PartForm, PartsList, Summary, Circuit, ScenarioTable, Figure, ThemeToggle
      mock/           saved API responses for phase 2
      styles.css      theme variables (dark / light)
tests/test_dashboard_api.py
```

`functions/` gains `part_preview()` and `system_scenarios()` (+ E36–E38) in phase 1, with tests in
`tests/`. `analysis/plots.py` gains the three dashboard figures.

## 3. API (localhost:8000)

| Route | In | Out |
|---|---|---|
| `GET /api/health` | | `{status, version}` |
| `GET /api/library` | | the 6 slots, each with its TI prefill (part, test T, hours, devices, failures, Ea, price, default q) and the knob ranges |
| `GET /api/examples` | | the example systems (small demo, all TI, TI + hypothetical, input-check demo), each with system, arrangement and parts |
| `POST /api/preview` | one part + mission + target | input-check status/notes, AF, FIT estimate [95% CI], R(mission) [95% low] |
| `POST /api/evaluate` | system settings, slot arrangements, all parts | input report, per-part table (tier, verdict), scenarios (ranked; the first 200 rows plus `n_scenarios` and `n_meeting_target`), the top 3 circuits (block values, branch 95% lower bound, `stop_at`), quantities of interest with CIs |
| `POST /api/figures` | same as evaluate + theme | `{theme, rates_svg, heatmap_svg, cost_svg}` |

Figures are a separate call so the circuits appear at once (~0.2 s; ~2 s for 4,096 scenarios) and the figures follow
(~1–5 s; ~9 s for 4,096 scenarios, whose cost-figure points are drawn as one embedded image to keep the SVG small).

Errors: every route runs inside `_logged()` (`app.py`). An unexpected error is written to
`dashboard/api/errors.log` (git-ignored) with its traceback and the request, and the page gets a short 500
("… failed on the server"), shown as one line, not as the raw error.

Request shape (evaluate):

```json
{
  "system": {"mission_hours": 2920, "target_r": 0.999, "fleet_size": 1000, "replacement_cost": null},
  "slots": {"ECU MCU": "series", "Digital isolator": "parallel"},
  "parts": [
    {"slot": "ECU MCU", "manufacturer": "Texas Instruments", "op_temp_c": 55, "test_temp_c": 125,
     "test_hours": 1000, "sample_size": 1900, "failures": 0, "unit_price_usd": 12.5,
     "qty_per_vehicle": 1, "ea_ev": 0.7}
  ]
}
```

The manufacturer is the candidate's name in `select()` (one part per manufacturer per slot; a duplicate
is excluded by the input check, A25).

## 4. State management (front end)

- One `useReducer` store: `system`, `slots` (arrangement per slot), `parts` (submitted), `draft` (the
  form). Actions: setSystem, setDraft, submitPart, editPart, removePart, setArrangement, loadExample.
- The store is saved to `localStorage`, so a refresh keeps the session. No server state.
- Derived data (evaluation, figures) is fetched whenever `system`, `slots` or `parts` change; the last
  request wins (older responses ignored). The draft only calls `/api/preview`, debounced (~150 ms).
- No statistic is computed in the browser; the UI only formats numbers it receives.

## 5. Security and environment

- No external APIs, no API keys, no user accounts. Nothing secret lives in the code or the front end.
- Localhost only in v1: the API binds to 127.0.0.1; CORS allows only the Vite dev origin
  (`http://localhost:5173`).
- The API validates every request (pydantic) and the input check (A25) reports bad values instead of
  failing; request size is capped (at most 6 slots × 20 manufacturers).
- Later, on Posit Connect: the API and the static front end deploy as two pieces of content; the API
  URL is set once in `web/src/api.js` (via `VITE_API_URL`) at build time; the publisher key goes only into
  GitHub repo secrets (`CONNECT_SERVER`, `CONNECT_API_KEY`), never into a file or the chat.

## 6. Running locally

Node runs from `.venv`, so the commands call it there (no system Node needed).

```
# once, after a fresh clone: Python packages, Node into .venv, then the front end's packages
.venv/Scripts/python -m pip install -r requirements.txt
.venv/Scripts/nodeenv -p --node=lts
cd dashboard/web; ../../.venv/Scripts/npm.cmd install; cd ../..

# front end (http://localhost:5173); in the Claude app, the "dashboard-web" entry in .claude/launch.json
.venv/Scripts/node.exe dashboard/web/node_modules/vite/bin/vite.js dashboard/web

# API (phase 3)
.venv/Scripts/python -m uvicorn dashboard.api.app:app --port 8000

# tests: front-end logic, then everything in Python
cd dashboard/web; ../../.venv/Scripts/npm.cmd test; cd ../..
.venv/Scripts/python -m pytest

# mock data for the front end, from the real simulator (rerun after a model change)
.venv/Scripts/python -m dashboard.api.make_mock
```

`dashboard/api/serialize.py` already builds the JSON for every route (library, preview, evaluate); phase 2's
mock files in `web/src/mock/` are its output, so phase 3 only adds the routes.

# TASER-EV dashboard

A web page for the reliability simulator. You enter supplier candidates for the six EV electronics
slots and see which combination to buy:
- the recommended scenario with 95% intervals;
- the top 3 circuits;
- every scenario with its total cost;
- three plotnine figures.

The page runs no statistics: every number comes from `select()` (`functions/candidates.py`) through a
small FastAPI server. The plan and the decisions are in this folder:
- [PRD](PRD.md), [simulator logic](simulator-logic.md), [design](design.md),
  [architecture](architecture.md), [phases](phases.md);
- the ledger, [memory.md](memory.md).

## 1. Set up (once, from a fresh clone, Windows PowerShell)

Everything goes inside the project's `.venv`, Node.js included. From the project folder:

```powershell
py -3.13 -m venv .venv
.venv/Scripts/python -m pip install -r requirements.txt
.venv/Scripts/nodeenv -p --node=lts
cd dashboard/web; ../../.venv/Scripts/npm.cmd install; cd ../..
```

The third line puts Node 26 LTS and npm into `.venv/Scripts`. The fourth installs React, Vite and
Vitest into `dashboard/web/node_modules` (not committed).

## 2. Run it

You need two terminals, both opened in the project folder.

```powershell
.venv/Scripts/python -m uvicorn dashboard.api.app:app --port 8000
```

```powershell
.venv/Scripts/node.exe dashboard/web/node_modules/vite/bin/vite.js dashboard/web
```

Open http://localhost:5173. The API's own page, http://127.0.0.1:8000/docs, lists every route and lets you try
them. If the page says "The simulator API is not running", start the first command and click Retry.

**No server:** this shows the saved example results instead of live ones.

```powershell
$env:VITE_MOCK = '1'; .venv/Scripts/node.exe dashboard/web/node_modules/vite/bin/vite.js dashboard/web
```

**After a change to the simulator:** refresh the saved results.

```powershell
.venv/Scripts/python -m dashboard.api.make_mock
```

## 3. Use it

1. **System** (one line at the top): the vehicle's mission hours (default 2,920 h = 8 years × 1 h a day).
   The reliability target is fixed at 0.999 and is not shown or chosen on the page. Under *Fleet and repair
   cost* you can set the number of vehicles costs are reported for (default 1,000) and the cost of one
   warranty repair (default $520: 1.5 h dealer labour + a $300 module, A28).
2. **Add a part:**
   - Choose a component. Its knobs fill with the real TI part for that slot.
   - Enter the manufacturer.
   - Pick series or parallel for the slot.
   - Turn the knobs to your report's numbers: operating temperature, test temperature, devices tested,
     failures, test hours, price, quantity. Drag a knob up or down, scroll it, use the arrow keys, or type in
     its box.
   - *Hours powered* (A29) is how long this part runs during the vehicle's mission. It follows the mission
     until you turn it; "same as the mission" sets it back. A BMS part that also works while charging may
     run longer, a gate driver that only works while driving shorter. The part's FIT stays per powered hour;
     its effect on the vehicle is FIT × hours / mission.
   - The preview shows the part's FIT with its 95% interval and whether it meets the target alone.
   - The parts list has one row per component with its number of parts; click a row to open it and see
     each part (Edit, Remove). A "!" on a closed row means one of its parts has a note or was excluded.
   - In the parts list, "est." marks a FIT estimated from the part's own test data at its operating
     temperature. "From published FIT" appears only when the test data is incomplete. "! note" means the
     input check has a remark: hover over it to read it.
   - Click **Submit**.
3. **Alternatives:** several manufacturers for one component become alternative scenarios. The number of
   scenarios is the product over slots, so 2 MCUs × 1 of everything else = 2.
4. **Read the results:**
   - **Recommended scenario:** the cheapest scenario that meets the target with 95% confidence, among parts
     no other part is significantly more reliable than (A23). The page shows this rule behind the "?" next to
     the heading. The summary shows three numbers, each with its 95% interval, and one pass/fail badge.
   - **Circuits:** green means a part meets the target alone, amber that it does not. The moving dots mean
     "this path meets the target". Where a scenario misses it, the dots stop at the cause and the rest is
     dimmed. Each block shows the part's R. Hover over a block, or tab to it, for its test data, AF, FIT
     interval and 95% lower bound.
   - **Table:** every scenario with its total cost, sortable. It shows the first 3; "Show all scenarios (N)" opens
     the rest (the first 200 when there are more).
   - **Figures (a)–(c):** three small cards at the bottom; click one (or press Enter on it) to open it full size
     in a pop-up, with a line saying how to read it. Esc, ✕ or a click outside closes it. (b) is a heatmap: one row per
     scenario (first 30), one column per part; the stronger the colour, the higher that part's FIT; a red
     outline on the System cell means the scenario is below the target. (c) shows every scenario as a faded
     point; the line joins the ones no other scenario beats on both reliability and cost. When recalls
     separate the scenarios, costs form bands ("no recall likely", "1 recall likely", …) on a log cost axis.

## 4. The example systems (Load example…)

These are the numbers you should get at the defaults: 2,920 h, target 0.999, 1,000 vehicles. They come
from `tests/test_dashboard_api.py` and this README's check.

| Example | Parts | Scenarios (meeting the target) | Recommended | System R, 95% lower bound | Total cost per 1,000 vehicles |
|---|---|---|---|---|---|
| Small demo | 6 TI + 2 hypothetical MCUs; AFE and isolator in parallel; gate driver at 85 °C | 3 (3) | Hypothetical B MCU + TI | 0.9999855, 0.9999338 | $62,348 |
| All TI | one real TI part per slot, 55 °C, series | 1 (1) | all TI | 0.9999814, 0.9999198 | $64,541 |
| TI + example suppliers (the report's case) | TI + 3 made-up suppliers per slot (`data/examples/ti_and_hypothetical.csv`, shown as Veltrix Micro / Norvane Devices / Quillon Semi = Hypothetical A / B / C), A17 parts per vehicle | 4,096 (1,236) | MCU Norvane, AFE Veltrix, isolator Veltrix, temp. sensor TI, gate driver Norvane, current sensor Quillon (system FIT 31.3, as in the report) | 0.9999086, 0.9996014 | $209,278 |
| Teaching examples (5) | `data/examples/teaching_examples.json`, made-up suppliers: zero failures small vs large test, tied despite different counts, premium vs budget, same part in five climates, activation energy | 4, 3, 3, 5, 3 | one idea each | | |
| Trade-off demo | 3 TI + 8 hypothetical rows (`data/examples/trade_off_demo.csv`) | 24 (12) | TI MCU, Hyp. A AFE, TI isolator, Hyp. C temp. sensor, Hyp. B gate driver, Hyp. C current sensor | 0.9999561, 0.9998104 | $53,154 |
| Input-check demo | real report rows, TI + Renesas + ADI (`data/examples/input_check_demo.csv`) | 4 (0) | none meets the target | – | – |

**How the total cost is calculated** (per N = 1,000 vehicles, over the warranty t_w = the mission hours):

- Total cost = parts + repairs + recall risk.
- Parts = N × Σ q_i × unit price_i. The unit price is the part's Sheet2 price, or the slot's Sheet2 average where Sheet2 lists none (A14). The TI rows of the example files carry their own Sheet2 price (until 2026-12-12 they were blank and got the slot average).
- Repairs = Σ N × q_i × (1 − e^(−λ_i t_w)) × $520. That is the expected warranty failures × one field repair (A28).
- Recall risk = Σ_i P(recall of part i) × N × $520.
  - P(recall of part i) = P(Poisson(μ_i) ≥ 10), with μ_i = 100,000 × (1 − e^(−q_i λ_i t_w)).
  - That is the chance that one part type reaches 10 field failures in a model year of 100,000 vehicles (E30–E31, A18–A19).
  - The trigger counts failures in the model year; the cost is still reported per 1,000 vehicles.
- The 95% interval reruns all of this with every part at its 2.5th or 97.5th percentile failure rate.
- The repair cost, the trigger k = 10 and the model-year fleet are assumptions.

What each one shows:
- **Small demo:**
  - A parallel branch (the AFE and the isolator stacked between a split and a join), with the branch's 95%
    lower bound above it.
  - A part at its own temperature: the gate driver at 85 °C has 0.813 FIT, against 0.0877–1.28 for the TI
    parts at 55 °C.
  - Two hypothetical suppliers competing with TI for the MCU. Hypothetical B is recommended: it is cheaper
    and not significantly less reliable.
- **All TI:** the model's real data (A20) with nothing to choose. The TI MCU alone is the known answer:
  4.70 FIT [0, 25.0] at 55 °C.
- **TI + hypothetical:**
  - Many scenarios. The table shows the first 200 of 4,096.
  - Figure (c) shows the whole cost–reliability cloud.
  - The hypothetical suppliers are generated (seed 5300) and labelled as such; they are not real data.
- **Trade-off demo:**
  - 11 of the TI + hypothetical rows (`data/examples/trade_off_demo.csv`): TI or Hyp. A MCU, Hyp. A AFE,
    TI isolator, Hyp. B or C temperature sensor, Hyp. B or C gate driver, TI / Hyp. A / Hyp. C current sensor.
  - 24 scenarios, so the heatmap shows every one. The Hyp. C gate driver (about 37 FIT) darkens the System
    column wherever it is picked.
  - Hours powered (A29, **illustrative assumption**): the battery-side parts (AFE, isolator, temperature
    sensor, current sensor) are powered 5,840 h, the 2,920 h mission plus 1 h a day of charging for 8 years;
    the MCU and gate driver run the mission. Their FIT per vehicle is twice their FIT.
  - Figure (c) shows the three recall bands: 4 scenarios with no recall likely (the recommended one among
    them), 14 with one, 6 with two; the 12 below the target are red.
- **Input-check demo (A25):**
  - The two rows with a blank in their test data (Renesas ISL78714 failures, ADI MAX31730 sample size) use
    their published value instead, with the reason shown.
  - Four rows are flagged *reported differently*, because their published FIT and their own test data
    disagree more than 2×. Renesas RH850's 0.0011 FIT is 13,913× off.
  - These are why the non-TI reports are reference only (A20).
  - No scenario meets the 0.999 target: the published values put several parts far from it.

## If something fails

When a calculation fails on the server, the page says so in one line, and the server writes the details to
`dashboard/api/errors.log`: the time, the error with the lines of code it went through, and the full
request (parts and settings), so the failure can be reproduced. The file is not committed. Send it to
whoever is fixing the problem.

## 5. Tests

```powershell
.venv/Scripts/python -m pytest tests/test_system.py tests/test_dashboard_api.py
```

```powershell
cd dashboard/web; ../../.venv/Scripts/npm.cmd test; cd ../..
```

The Python tests check that every route returns `select()`'s exact numbers, including the TI known answer
and the circuit's stop rule. The front-end tests cover the formatting and the state.

## 6. Accessibility

- Every control works with the keyboard: knobs take the arrow keys, and circuit blocks take the focus for
  their card.
- Status is never colour alone: the page uses ✓ / ✕ text, figure (c) uses ✕ points, and the circuit blocks
  are labelled for screen readers.
- Text colours meet WCAG AA (4.5:1) in both themes.
- With reduced motion set in the operating system, the pulse and the moving dots are off.

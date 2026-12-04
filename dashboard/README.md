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
| Small demo | 6 TI + 2 example MCUs; AFE and isolator in parallel; gate driver at 85 °C | 3 (3) | Norvane Devices MCU + TI | 0.9999855, 0.9999338 | $62,348 |
| All TI | one real TI part per slot, 55 °C, series | 1 (1) | all TI | 0.9999814, 0.9999198 | $64,541 |
| TI + example suppliers | TI + 3 example suppliers per slot (`data/examples/ti_and_hypothetical.csv`) | 4,096 (2,954) | MCU ND, isolator VM, current sensor QS, rest TI | 0.9999844, 0.9999290 | $46,308 |
| Trade-off demo | 3 TI + 8 example rows (`data/examples/trade_off_demo.csv`) | 24 (12) | TI MCU, VM AFE, TI isolator, QS temp. sensor, ND gate driver, QS current sensor | 0.9999561, 0.9998104 | $60,384 |
| Input-check demo | real report rows, TI + Renesas + ADI (`data/examples/input_check_demo.csv`) | 4 (0) | none meets the target | – | – |
| Zero failures, small vs large test | 4 example MCUs, 0 failures each, 30 / 77 / 300 / 1,900 devices (`data/examples/zero_failures_demo.csv`) | 4 (2) | Halvern Systems, n = 1,900 | 0.9999863, 0.9999407 | $8,308 |
| Tied despite different counts | 3 example MCUs, 0 / 2 / 12 failures in 1,900 devices (`data/examples/tied_demo.csv`) | 3 (3) | Norvane Devices (2 failures, cheaper) | 0.9999604, 0.9998754 | $10,371 |
| Premium vs budget | 3 example MCUs: premium 0 failures, mid-range 3, budget 16 (`data/examples/premium_vs_budget_demo.csv`) | 3 (2) | Veltrix Micro (premium) | 0.9999863, 0.9999407 | $14,508 |
| Same part, five climates | one example MCU at 35, 55, 85, 105 and 125 °C (`data/examples/hot_climate_demo.csv`) | 5 (3) | the 35 °C row | 0.9999960, 0.9999812 | $7,202 |
| Activation energy sensitivity | one example MCU at 65 °C, Ea 0.5, 0.7 and 0.9 eV (`data/examples/activation_energy_demo.csv`) | 3 (2) | the 0.9 eV row | 0.9999073, 0.9997084 | $239,944 |

The last five are single-slot science demos. Their suppliers are made-up companies with generated data
(not real); each isolates one idea, and `tests/test_dashboard_api.py` pins the verdicts below.

**How the total cost is calculated** (per N = 1,000 vehicles, over the warranty t_w = the mission hours):

- Total cost = parts + repairs + recall risk.
- Parts = N × Σ q_i × unit price_i. The unit price is the Sheet2 price (A14).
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
  - Two example suppliers competing with TI for the MCU. Norvane Devices is recommended: it is cheaper
    and not significantly less reliable.
- **All TI:** the model's real data (A20) with nothing to choose. The TI MCU alone is the known answer:
  4.70 FIT [0, 25.0] at 55 °C.
- **TI + example suppliers:**
  - Many scenarios. The table shows the first 200 of 4,096.
  - Figure (c) shows the whole cost–reliability cloud.
  - The example suppliers have made-up company names (Veltrix Micro, Norvane Devices, Quillon Semi; VM, ND, QS in the heatmap). They are generated (seed 5300); they are not real data.
- **Trade-off demo:**
  - 11 of the TI + example rows (`data/examples/trade_off_demo.csv`): TI or VM MCU, VM AFE,
    TI isolator, ND or QS temperature sensor, ND or QS gate driver, TI / VM / QS current sensor.
  - 24 scenarios, so the heatmap shows every one. The QS gate driver (about 37 FIT) darkens the System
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
- **Zero failures, small vs large test:** every supplier reports 0 failures, so the point estimate says
  nothing; the 95% lower bound on R is what separates them. 30 and 77 devices miss the 0.999 target
  (the 30-device row also gets the small-test warning), 300 and 1,900 meet it.
- **Tied despite different counts:**
  - 0 and 2 failures in 1,900 devices each cannot be told apart by the exact two-rate test, so the two
    are tied, and the recommendation is the cheaper one (2 failures), not the lower estimate.
  - 12 failures is significantly worse; its recall risk raises its total cost to about $525,000 even
    though it still meets the target.
- **Premium vs budget:**
  - The budget part is cheapest per unit ($4.80 against $14.50) but misses the target, and its recall
    risk makes its total cost about $525,000.
  - The premium part costs $14,508 in total: price alone is the wrong comparison.
- **Same part, five climates:** identical test data (1 failure in 1,900 devices, 125 °C, 1,000 h) with only
  the use temperature changing. FIT rises from 1.4 at 35 °C to 526 at 125 °C (AF 387 down to 1.0). The part
  meets the target up to 85 °C and misses it at 105 and 125 °C. The page takes one temperature per part, so
  a duty cycle is shown as separate rows, not a weighted average.
- **Activation energy sensitivity:** identical test data (2 failures in 600 devices, 125 °C) at 65 °C.
  Ea 0.5 eV misses the target, 0.7 and 0.9 eV meet it: the verdict rests on an assumption (the method's
  sensitivity rows use 0.5 and 0.9 eV for this reason).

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

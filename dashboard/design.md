# Design: look and behaviour

## 1. Inspiration (non-AI simulator interfaces)

| Source | What we take |
|---|---|
| Falstad circuit simulator | Dots of "current" moving along the wires; the flow stops at a broken element. |
| Reliability block diagram tools (BlockSim style) | Blocks in series and parallel, each with its R value under it. |
| Oscilloscope and synthesizer front panels | Rotary knobs with a lit numeric readout; drag up/down or scroll to turn, double-click to type. |
| PhET simulations | Plain labelled sliders and big readable numbers; one idea per panel. |
| High-performance industrial HMI (ISA-101) | Calm grey panels; colour is kept for status (meets / fails / warning), never decoration. |
| Desktop engineering software (process simulators, numerical computing) | Since 2026-12-04: a blue title bar, white panes with grey titled frames, square controls, gridded tables with a yellow selected row, one blue accent, Segoe UI with Consolas for numbers, no glows. The figures match: a boxed axes with a light grid and the blue / orange / yellow-brown line order; they show as three small cards that open full size in a pop-up. |

## 2. Layout (home page, one screen on a laptop, stacks on narrow screens)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ TASER-EV  Reliability simulator                    [examples ▾] [◐ theme]  │
├──────────────────────┬─────────────────────────────────────────────────────┤
│ SYSTEM               │ RECOMMENDED SCENARIO                                │
│ (o) mission hours    │  R(2,920 h) 0.99986  95% low 0.99931  ✓ target      │
│ advanced: fleet, cost│  failures / 1,000 veh 0.41 [0.06, 2.0]  cost $…    │
├──────────────────────┤─────────────────────────────────────────────────────┤
│ ADD A PART           │ TOP 3 CIRCUITS                                      │
│ component [▾]        │  #1 ─[MCU]─[TMP]─┬[AFE]┬─[GD]─[CUR]─  0.9998        │
│ manufacturer [____]  │                  └[ISO]┘                            │
│ wiring (series|par)  │  #2 …                                               │
│ (o)(o)(o)(o) knobs   │  #3 …                                               │
│ preview: 4.7 FIT     ├─────────────────────────────────────────────────────┤
│  [0.12, 17.3]        │ ALL SCENARIOS  (table, sortable, total cost)        │
│ [ Submit ]           ├─────────────────────────────────────────────────────┤
│ PARTS (by slot)      │ FIGURES  (a) rates  (b) heatmap     (c) cost vs R │
└──────────────────────┴─────────────────────────────────────────────────────┘
```

## 3. Visual language

- **Themes:** dark (default for the demo) and light, toggled in the header; the choice is remembered.
  Both are one set of CSS variables, so every component works in both.
- **Status colours (only meaning, never decoration):** meets target = green, fails = red, warning /
  not enough data = amber, neutral = grey. Every status also has an icon and a word (✓ meets, ✕ fails,
  ! warning), so it reads without colour (colour-blind safe).
- **Type:** a monospace numeric font for readouts (tabular figures, numbers don't jump while a knob
  turns); a plain sans-serif for labels. Units always shown (°C, h, FIT, $).
- **Numbers:** reliabilities to enough decimals to see pass/fail (e.g. 0.99931); intervals in brackets
  `[low, high]`; FIT to 3 significant figures.

## 4. Knobs

- Rotary knob + numeric readout + number box. Drag vertically or use the scroll wheel; Shift for fine
  steps; double-click the readout to type; arrow keys when focused (keyboard accessible, ARIA slider).
- Log scale for wide ranges: devices tested (1–1,000,000), test hours (1–100,000), price
  ($0.01–$1,000), mission hours (100–200,000).
- Linear: operating temperature (−40 to 175 °C), test temperature (25–200 °C), failures (0 to devices
  tested), quantity per vehicle (1–200), Ea (0.3–1.5 eV, advanced).
- Out-of-usual values turn the readout amber with the input check's note (e.g. above 150 °C).

## 5. The circuit (reliability block diagram)

- Slots left to right in a fixed order: ECU MCU, BMS AFE, digital isolator, temperature sensor, gate
  driver, current sensor. Only slots with parts appear.
- Each slot is one block labelled with the manufacturer, "×q" when q > 1. Series slots sit one after
  another on the main wire; the parallel slots are stacked between one split and one join.
- Under each block: R(mission) and its 95% lower bound. At the right end: the system R and lower bound.
- **Pulse:** a block pulses softly once when it is added or its numbers change (draws the eye to
  what changed). Its border takes its status colour; no glow (engineering-desktop look, 2026-12-04).
- **Block colour:** green border when the part alone meets the target (its own 95% lower bound on
  R(mission) ≥ target, A13), amber when it does not. Parallel blocks have a dashed border. Above the
  parallel branch: the branch's 95% lower bound, 1 − Π(1 − R_lb,p).
- **Current flow:** dots flow along the wires of a scenario that meets the target. If the scenario
  misses it, going left to right the flow stops at the first series block that misses the target alone,
  or at the parallel branch if the branch's 95% lower bound misses it; if neither happens (every piece
  meets it alone, together they miss), the dots reach the system node, which shows red. Everything
  after the stop is dimmed and the caption says where the current stops. The rule is computed in
  `functions/scenarios.py` `circuit()` (`stop_at`), not in the browser. The animation means "this path
  meets the target", nothing more.
- Respect `prefers-reduced-motion`: no pulsing or moving dots, static colours only.
- Hover a block: a card with the part's test data, AF, FIT [95% CI], tier and verdict text.

## 6. Figures

- Rendered by plotnine on the server (SVG), styled to match the theme (dark and light variants of one
  plotnine theme in `analysis/plots.py`), with readable text (≥ 11 pt at display size).
- (a) Failure rate per part at its operating temperature, point + 95% interval, log axis, coloured by
  tier, target line. Drawn per vehicle (q × FIT) so the 95% maximum compares directly with the target;
  with q = 1 this is the part's FIT. (b) Scenario × slot heatmap (rough-draft feedback A6): one row per scenario in the table's order
  (first 30), one column per slot plus "System"; colour = FIT per vehicle on a log scale, the cell names the
  supplier (short name), the System cell gives the system FIT, and a red outline marks a scenario below the
  target. It shows which part drives each scenario. (c) Reliability vs cost trade-off: every scenario as a faded point
  (95% lower bound on R(mission) vs total cost), the scenarios no other scenario beats on both joined by a
  line (its ends numbered as in the table), recommended = star, target line. With recall risk in the cost, costs
  form bands (one per likely recall campaign); the cost axis is then logarithmic and the bands are named.
  Cost intervals stay in the table.
- Each figure has a one-line "how to read this" under it.

## 7. Feedback and empty states

- Before any part: the circuit area shows the empty wire and "Add a part to start".
- After Submit: the parts list and circuits update together; a short toast says what changed.
- Input-check warnings show on the part's row (amber) and excluded parts are greyed with the reason.
- If the API is not running: a red banner with the command to start it.

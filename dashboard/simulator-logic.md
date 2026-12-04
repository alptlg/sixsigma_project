# Simulator logic behind the dashboard

The math lives in [`../ROADMAP.md`](../ROADMAP.md) Sections 6–7 and in `functions/`. This file says which
equations each dashboard number uses, and the **new** pieces the dashboard needs. The new pieces were built
and tested in phase 1 (2026-12-04): A26–A27 and E36–E38 in ROADMAP, `functions/system.py`,
`functions/scenarios.py`, `tests/test_system.py`. Nothing here is computed in the browser.

## 1. Existing method (unchanged)

| Step | What | ROADMAP |
|---|---|---|
| Input check | Every part checked; used / used with warning / excluded; blanks never assumed | A25 |
| Acceleration | AF = exp[(Ea/k)(1/T_use − 1/T_test)], T in K, k = 8.617333e-5 eV/K, Ea 0.7 eV | E1–E2, A2 |
| Device-hours | D = n · t_test · AF | E3 |
| Failure rate | λ̂ = r/D, or 0.693/D when r = 0; 95% CI from chi-square: lower χ²(0.025; 2r)/2D (0 when r = 0), upper χ²(0.975; 2r+2)/2D | E4 |
| FIT, MTTF | FIT = λ·10⁹, MTTF = 1/λ | E5 |
| Part reliability | R(t) = exp(−λt) (constant hazard) | E7, A1 |
| Target | target rate λ* = −ln(R*)/t_m; meets if the 95% lower bound on R(t_m) ≥ R*, i.e. 95% maximum χ²(0.95; 2r+2)/2D ≤ λ* | E17–E18, A13 |
| Warranty | failures = N · q · (1 − e^(−λ t_w)); cost = failures × cost per failure; total = N·q·price + warranty | E12, A14 |
| Better or tied | exact two-rate test per pair in a slot, p < 0.05 → significantly better; tiers | E21, E34 |
| Combinations | dominance; recommended = cheapest meeting the target among tier-1 parts | E35, A23 |
| Report FIT | a published FIT turned back into test evidence | E15, A11 |

## 2. New: operating temperature per part (A26, E36)

- Each part carries its own operating temperature T_op,i (a knob). AF_i = AF(T_op,i ← T_test,i) (E2).
- `select()` today takes one `condition` for every candidate. Change: a candidate may carry `op_temp_c`,
  which overrides `condition` for that candidate. Without it, behaviour is unchanged.
- Same basis: candidates of one slot are compared at their own operating temperatures. If two
  manufacturers in one slot are given different operating temperatures, a note says the comparison mixes
  location and supplier. The form prefills a new part's operating temperature with the slot's previous
  value, so this is rare.
- Tests: one part at T_op = condition gives exactly today's numbers; the TI C2000 known answer at 55 °C;
  two parts at different T_op equal two separate runs.

## 3. New: series and parallel components (A27, E37–E38)

Series or parallel is a property of the **slot**: how that component is connected in the vehicle's
circuit. Only the overall system reliability equation changes. Each part's failure rate, interval,
R(mission), quantity per vehicle, warranty failures, cost and the better-or-tied verdicts are unchanged.

Each slot s in a scenario has its block reliability as today: R_s(t) = exp(−q_s λ_s t) (q_s parts per
vehicle, all needed, A10).

**E37 · System reliability.** The series slots S and the parallel slots P (the parallel slots form one
parallel branch, which is in series with the series slots):

  R_sys(t) = Π_{s∈S} R_s(t) × [ 1 − Π_{p∈P} (1 − R_p(t)) ]

- All slots series (today): R_sys = exp(−Σ q λ t), unchanged.
- Only one slot marked parallel: a branch of one is the same as series, and a note says so.
- Several manufacturers in one slot are still alternatives (separate scenarios), never parallel to each other.
- Example: a scenario with the MCU in series (R = 0.9999) and the AFE (0.999) and isolator (0.998) in
  parallel:
  R_sys = 0.9999 × [1 − 0.001 × 0.002] = 0.9998980.

**E38 · 95% lower bound and equivalent FIT.**
- R_sys increases with every part's R, so putting each part's 95% maximum rate (E18) into E37 gives the
  system's 95% lower bound, the same rule as today (A13: a system uses its parts' bounds; for an
  all-series system this is exactly exp(−Σ q λ_max t)). The estimate uses λ̂, the 95% interval the E4 bounds.
- A system with a parallel branch has no constant failure rate, so the system FIT is the **equivalent FIT
  over the mission**: FIT_eq = −ln R_sys(t_m) / t_m × 10⁹. With all slots in series it equals Σ q·FIT, so
  every current number is unchanged. The target check stays R_sys,low(t_m) ≥ R* (343 FIT equivalent at
  2,920 h and 0.999).
- **Figure (b), scenario × slot heatmap:** each cell is the part's FIT per vehicle (qty × FIT, estimate); the
  System cell is the scenario's system FIT (E37) and its outline the target check (E38). Replaced R over hours.
- Combination comparison (E35) and the recommended scenario (A23) use these system values; per-slot
  verdicts (E34) are unchanged.

Tests (phase 1): all series equals today exactly; one parallel slot equals series; the worked example
above; lower bound ≤ estimate; parallel branch R ≥ its best member; λ = 0 gives R = 1.

## 4. Scenarios

- Scenarios = every combination of one manufacturer per slot; count = Π_s (manufacturers in slot s).
- Order (as `rank_combinations()` / `pick_combinations()` today): the recommended scenario (A23) first,
  then the others that meet the target by total cost, then those that do not. Never by the estimate alone.
- Top 3 circuits = the first three in that order. The table shows all scenarios. Above 20,000 the engine
  already trims each slot to 3 candidates by tier and cost (stated on screen).

## 5. What each dashboard element calls

| Element | Function (in `functions/`) |
|---|---|
| Live part preview (F6) | `part_preview()`: `select()` on that one part |
| Everything after Submit | `select()` with per-part temperatures and slot arrangements, then E37–E38 (`system_scenarios()`, new) |
| Figures | new functions in `analysis/plots.py` (plotnine), fed by the same results |
| TI prefill | `load_library(model_only=True)` |

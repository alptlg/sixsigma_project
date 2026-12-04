# scenarios.py
# What the dashboard calls (dashboard/simulator-logic.md Sections 4-5). Thin wrappers around select():
# no new statistics here, only selection, ordering and reshaping of select()'s results.
#   part_preview()      one part's numbers while the user turns its knobs (F6)
#   system_scenarios()  every scenario after a submit: the order, the top 3 circuits, the quantities of
#                       interest (F9-F12)
#   reliability_curve() R_sys(t) and its 95% lower bound over hours for one scenario (figure b; E37-E38)
#
# A dashboard part is a candidate (see functions/candidates.py) given by its manufacturer: one part per
# manufacturer per slot. Its candidate name is "manufacturer [slot]" (select() needs unique names, and one
# manufacturer may supply several slots); the manufacturer is kept as the candidate's supplier. Several manufacturers in one slot are alternatives; every combination of one per
# slot is a scenario (count = product over slots).

import numpy as np
import pandas as pd

from functions.candidates import (DEFAULT_FLEET, DEFAULT_MISSION_HOURS, DEFAULT_RECALL, DEFAULT_TARGET_R,
                                  REPAIR_COST_USD, select)
from functions.input_checks import EXCLUDED
from functions.library import SLOTS
from functions.reliability import reliability
from functions.system import split_by_arrangement, system_reliability

TOP_CIRCUITS = 3


def as_candidate(part):
    c = dict(part)
    m = c.pop("manufacturer", None)
    if m is not None and str(m).strip():
        m = str(m).strip()
        c["supplier"] = m
        if not c.get("name"):
            c["name"] = f"{m} [{c.get('slot')}]"
    return c


# part_preview(): one part at its own operating temperature (A26), before it is submitted. Returns the
# input-check status and reasons and, if the part is usable, its AF, FIT estimate with the 95% interval
# (E4), the one-sided 95% maximum (E18), R(mission) for its q parts with the 95% lower bound, and whether
# it alone meets the target (A13). Exactly select()'s numbers for that part.
def part_preview(part, mission_hours=DEFAULT_MISSION_HOURS, target_r=DEFAULT_TARGET_R, condition=None):
    cand = as_candidate(part)
    try:
        sel = select([cand], condition, mission_hours=mission_hours, target_r=target_r)
    except ValueError as e:
        msg = str(e)
        reasons = msg.split("): ", 1)[1] if msg.startswith("no usable candidate") and "): " in msg else msg
        return {"status": EXCLUDED, "reasons": reasons}
    rep = sel.input_report.iloc[0]
    r = sel.candidates.iloc[0]
    q = int(r["qty_per_vehicle"])
    return {"status": rep["status"], "reasons": rep["reasons"], "warnings": sel.warnings,
            "op_temp_c": r["op_temp_c"], "af": float(r["af_eff"]),
            "fit_estimate": float(r["fit_estimate"]), "fit_lower": float(r["fit_lower"]),
            "fit_upper": float(r["fit_upper"]), "fit_upper_one_sided": float(r["fit_upper_one_sided"]),
            "qty_per_vehicle": q, "hours_powered": float(r["hours_powered"]),
            # A29: q parts, each powered hours_powered of the mission (fit_per_vehicle = q x FIT x t_i / T)
            "r_mission_estimate": float(reliability(r["fit_per_vehicle_estimate"] / 1e9, mission_hours)),
            "r_mission_lower_bound": float(r["r_mission_lower_bound"]),
            "meets_target_at_confidence": bool(r["meets_target_at_confidence"])}


# scenario_order(): the order the dashboard shows (simulator-logic Section 4): the recommended scenario
# (A23) first, then the others that meet the target by estimated total cost, then those that do not, by
# total cost. Never by the estimate alone (C8). Adds "scenario" (1, 2, ...) and "recommended".
def scenario_order(combos, recommended):
    out = combos.copy()
    rec = None if recommended is None else recommended["combination"]
    out["recommended"] = out["combination"] == rec
    out = out.sort_values(["recommended", "meets_target_at_confidence", "total_cost_estimate",
                           "system_fit_upper_one_sided"], ascending=[False, False, True, True])
    out = out.reset_index(drop=True)
    out.insert(0, "scenario", np.arange(1, len(out) + 1))
    return out


# circuit(): the blocks of one scenario for the diagram: per slot (in SLOTS order) the manufacturer, how
# the slot is connected, q, the block's R(mission) estimate and 95% lower bound (exp(-q lambda t), A10),
# plus the system's R and lower bound (E37-E38).
#
# Hover card fields per block: test temperature, device-hours and failures, operating temperature, AF, FIT
# with its 95% interval, the better-or-tied verdict (E34) and whether the part alone meets the target (A13).
#
# Where the current stops (design.md Section 5, phase 4): the diagram's moving dots mean "this path meets
# the target". If the scenario meets it (E38), nothing stops. Otherwise, going left to right, the flow stops
# at the first series block whose own 95% lower bound misses the target, or at the parallel branch if the
# branch's 95% lower bound, 1 - prod(1 - R_lb,p) from each parallel part's 95% maximum rate (E37-E38 for
# the branch alone), misses it; if no single block or the branch misses it, the misses add up across the
# series blocks and the flow stops at the system node. stop_at is the slot, "branch" or "system".
def circuit(sel, row):
    t = sel.settings["mission_hours"]
    target = sel.settings["target_r"]
    arr = sel.settings["arrangement"]
    info = sel.candidates.set_index("name")
    blocks = []
    for s in SLOTS:
        if s not in row or pd.isna(row.get(s)):
            continue
        n = row[s]
        c = info.loc[n]
        q = int(c["qty_per_vehicle"])
        blocks.append({"slot": s, "name": n, "manufacturer": c["supplier"] or n, "arrangement": arr.get(s, "series"), "qty": q,
                       "r_estimate": float(reliability(q * sel.lam[n]["estimate"], t)),
                       "r_lower_bound": float(reliability(q * sel.lam[n]["upper_one_sided"], t)),
                       "tier": int(c["reliability_tier"]),
                       "meets_alone": bool(c["meets_target_at_confidence"]),
                       "verdict": c["reliability_verdict"],
                       "op_temp_c": c["op_temp_c"], "test_temp_c": c["test_temp_c"],
                       "device_hours_test": c["device_hours_test"], "failures": c["failures"],
                       "af": float(c["af_eff"]), "fit_estimate": float(c["fit_estimate"]),
                       "fit_lower": float(c["fit_lower"]), "fit_upper": float(c["fit_upper"])})
    par = [b for b in blocks if b["arrangement"] == "parallel"]
    branch_lb = None
    if par:
        branch_lb = float(system_reliability([], [b["qty"] * sel.lam[b["name"]]["upper_one_sided"] for b in par], t))
    meets = bool(row["meets_target_at_confidence"])
    stop_at = None
    if not meets:
        stop_at = "system"
        branch_seen = False
        for b in blocks:
            if b["arrangement"] == "parallel":
                if not branch_seen and branch_lb < target:
                    stop_at = "branch"
                    break
                branch_seen = True
            elif not b["meets_alone"]:
                stop_at = b["slot"]
                break
    return {"scenario": int(row["scenario"]), "combination": row["combination"],
            "recommended": bool(row["recommended"]), "blocks": blocks,
            "branch_r_lower_bound": branch_lb, "stop_at": stop_at,
            "system_r_estimate": float(row["system_r_mission_estimate"]),
            "system_r_lower_bound": float(row["system_r_lower_bound"]),
            "meets_target_at_confidence": meets,
            "total_cost_estimate": float(row["total_cost_estimate"])}


# quantities(): the quantities of interest of one scenario, each with its 95% interval (PRD Section 5):
# system R(mission) (estimate, two-sided interval, one-sided 95% lower bound), expected warranty failures
# per fleet, and total cost (purchase + warranty). Lower/upper put every part at its 2.5th / 97.5th
# percentile at once (rank_combinations()).
def quantities(row):
    return {"system_r": {"estimate": float(row["system_r_mission_estimate"]),
                         "lower": float(row["system_r_mission_lower"]),
                         "upper": float(row["system_r_mission_upper"]),
                         "lower_bound_95": float(row["system_r_lower_bound"])},
            "system_fit": {"estimate": float(row["system_fit_estimate"]), "lower": float(row["system_fit_lower"]),
                           "upper": float(row["system_fit_upper"])},
            "warranty_failures": {"estimate": float(row["warranty_failures_estimate"]),
                                  "lower": float(row["warranty_failures_lower"]),
                                  "upper": float(row["warranty_failures_upper"])},
            "total_cost": {"estimate": float(row["total_cost_estimate"]), "lower": float(row["total_cost_lower"]),
                           "upper": float(row["total_cost_upper"])},
            # where the total comes from: purchase + warranty repairs + expected recall cost (A14, A28, E31)
            "purchase_cost": float(row["purchase_cost"]),
            **{k: {c: float(row.get(f"{k}_{c}", 0.0)) for c in ("estimate", "lower", "upper")}
               for k in ("warranty_cost", "recall_cost")}}


# system_scenarios(): everything the dashboard shows after a submit. parts: dashboard parts (each with its
# op_temp_c); arrangement: {slot: "series" | "parallel"}. Returns a dict with the Selection, the ordered
# scenarios, the top 3 circuits, the recommended scenario's quantities of interest (None if no scenario
# meets the target) and the next scenario's cost difference.
# Cost on the dashboard (team decision 2026-12-04): a warranty failure costs a field repair, REPAIR_COST_USD
# ($520, A28) unless replacement_cost is given, and the expected recall cost (E30-E31, A18-A19, DEFAULT_RECALL) is
# part of the total; both reported per fleet_size vehicles (default 1,000). recall=None leaves recalls out.
def system_scenarios(parts, mission_hours=DEFAULT_MISSION_HOURS, target_r=DEFAULT_TARGET_R, arrangement=None,
                     fleet_size=DEFAULT_FLEET, replacement_cost=None, condition=None, recall=DEFAULT_RECALL):
    sel = select([as_candidate(p) for p in parts], condition, mission_hours=mission_hours, target_r=target_r,
                 fleet_size=fleet_size, replacement_cost=REPAIR_COST_USD if replacement_cost is None else replacement_cost,
                 arrangement=arrangement, recall=recall)
    order = scenario_order(sel.combinations, sel.picks["recommended"])
    top = [circuit(sel, r) for _, r in order.head(TOP_CIRCUITS).iterrows()]
    rec = order[order["recommended"]]
    qoi = quantities(rec.iloc[0]) if len(rec) else None
    next_diff = (float(order.iloc[1]["total_cost_estimate"] - order.iloc[0]["total_cost_estimate"])
                 if len(rec) and len(order) > 1 else None)
    return {"selection": sel, "scenarios": order, "circuits": top, "recommended": qoi,
            "cost_difference_to_next": next_diff, "n_scenarios": len(order)}


# reliability_curve(): R_sys(t) (estimate) and its 95% lower bound (every part at its one-sided 95% maximum
# rate) for one scenario over the hours t (E37-E38). row: a row of the scenarios table (or any mapping with
# the slot columns).
def reliability_curve(sel, row, t):
    info = sel.candidates.set_index("name")
    picks = {s: row[s] for s in SLOTS if s in row and pd.notna(row.get(s))}
    out = {"hours": np.asarray(t, dtype=float)}
    for case, col in (("estimate", "r_estimate"), ("upper_one_sided", "r_lower_bound")):
        ser, par = split_by_arrangement({s: info.loc[n, "qty_per_vehicle"] * sel.lam[n][case]
                                         for s, n in picks.items()}, sel.settings["arrangement"])
        out[col] = system_reliability(ser, par, out["hours"])
    return pd.DataFrame(out)


# Best trade-off scenarios (dashboard figure (c)): a scenario is on the curve when no other scenario is both
# cheaper and more reliable. Reliability = the system 95% lower bound on R(mission) (A13), cost = the total cost
# estimate (A14). Sort by cost (ties: most reliable first) and keep each scenario that is more reliable than every
# cheaper one. Returns a boolean Series aligned to the table. A choice of display only: the recommended scenario
# is still chosen by A23.
def best_tradeoff(scenarios, r_col="system_r_lower_bound", cost_col="total_cost_estimate"):
    s = scenarios.sort_values([cost_col, r_col], ascending=[True, False], kind="stable")
    best_so_far = s[r_col].cummax().shift(fill_value=-np.inf)
    on_curve = s[r_col] > best_so_far
    return on_curve.reindex(scenarios.index)

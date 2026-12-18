# 01_results.py
# Final report: results of the simulator on the TI parts and the hypothetical suppliers (C5), 4,096
# combinations, with the dashboard's cost basis (A28). Writes reports/final_report/results/{tables,figures}/
# and key_numbers.md. Only calls functions/ (through case_study.py).
#   F1  parts on one basis: FIT estimate, 2.5th-97.5th percentile, 95% max, tier, price      (E2-E5, E34, A7 fb)
#   F2  the picks: recommended (A23), lowest estimate, cheapest to buy, least reliable     (E8, A13, A23)
#   F3  heatmap: share of the combinations holding each part that meet the target             (A6 feedback)
#   F4  reliability vs cost of all 4,096 combinations                                         (A12 feedback)
#   F5  temperature sweep of the recommended and the least reliable combination              (E2, E6)
#   F6  sensitivity, ranked, with the range of every combination behind each row           (A4, A5 feedback)
#   C4  life-model check (A1, A16, E24-E26; functions/life_check.py)
#   .venv/Scripts/python analysis/final_report/01_results.py

import sys
from pathlib import Path

import numpy as np
import pandas as pd

HERE = Path(__file__).resolve().parent
sys.path.extend([str(HERE), str(HERE.parent)])
import case_study as cs  # noqa: E402
import plots  # noqa: E402
from functions.candidates import DEFAULT_RECALL, REPAIR_COST_USD  # noqa: E402
from functions.life_check import life_model_check  # noqa: E402

OUT = cs.OUT / "results"
TABLES, FIGURES = OUT / "tables", OUT / "figures"
SLOTS = list(cs.QTY)


def fmt(x, nd=3):
    if x is None or (isinstance(x, float) and np.isnan(x)):
        return "-"
    if x == 0:
        return "0"
    if abs(x) >= 1000:
        return f"{x:,.0f}"
    if abs(x) < 1e-3:
        return f"{x:.2g}"
    return f"{x:.{nd}g}"


def supplier_kind(name):
    return "Hypothetical" if str(name).startswith("HYP-") else "Texas Instruments"


# --- F1 ------------------------------------------------------------------------------------------------
def f1_parts(sel):
    t = sel.candidates
    out = pd.DataFrame({
        "slot": t["slot"].astype(str), "part": t["name"], "supplier": t["supplier"],
        "kind": [supplier_kind(n) for n in t["name"]], "test_temp_c": t["test_temp_c"],
        "device_hours_test": t["device_hours_test"], "failures": t["failures"], "af": t["af_eff"],
        "fit_estimate": t["fit_estimate"], "fit_lower": t["fit_lower"], "fit_upper": t["fit_upper"],
        "fit_95_max": t["fit_upper_one_sided"], "qty_per_vehicle": t["qty_per_vehicle"],
        "fit_per_vehicle": t["fit_per_vehicle_estimate"], "tier": t["reliability_tier"],
        "verdict": t["reliability_verdict"], "unit_price_usd": t["unit_price_usd"],
        "price_source": t["price_source"], "meets_target_alone": t["meets_target_at_confidence"]})
    return out


# --- F2 ------------------------------------------------------------------------------------------------
PICK_LABELS = {"recommended": "Recommended (cheapest meeting the target among parts no other beats)",
               "lowest_estimate": "Lowest estimated FIT",
               "price_only": "Cheapest to buy (price only, no reliability check)",
               "least_reliable": "Least reliable (highest estimated FIT)"}


def pick_rows(sel):
    c = sel.combinations
    return {"recommended": sel.picks["recommended"], "lowest_estimate": sel.picks["most_reliable"],
            "price_only": c.loc[c["purchase_cost"].idxmin()],
            "least_reliable": c.loc[c["system_fit_estimate"].idxmax()]}


def f2_picks(sel):
    rows = []
    for key, r in pick_rows(sel).items():
        rows.append({"pick": key, "label": PICK_LABELS[key], "combination": " + ".join(cs.parts_of(r)),
                     "system_fit_estimate": r["system_fit_estimate"], "system_fit_lower": r["system_fit_lower"],
                     "system_fit_upper": r["system_fit_upper"], "system_fit_95_max": r["system_fit_upper_one_sided"],
                     "meets_target": bool(r["meets_target_at_confidence"]), "top_tier_parts": bool(r["top_tier_parts"]),
                     "r_mission_estimate": r["system_r_mission_estimate"], "r_mission_95_lower_bound": r["system_r_lower_bound"],
                     "failures_per_1000_estimate": r["warranty_failures_estimate"],
                     "failures_per_1000_lower": r["warranty_failures_lower"],
                     "failures_per_1000_upper": r["warranty_failures_upper"],
                     "purchase_per_1000": r["purchase_cost"], "repairs_per_1000": r["warranty_cost_estimate"],
                     "recall_risk_per_1000": r["recall_cost_estimate"],
                     "total_cost_per_1000": r["total_cost_estimate"], "total_cost_lower": r["total_cost_lower"],
                     "total_cost_upper": r["total_cost_upper"],
                     "p_any_recall_estimate": r["p_any_recall_estimate"], "p_any_recall_upper": r["p_any_recall_upper"]})
    return pd.DataFrame(rows)


# --- F3 ------------------------------------------------------------------------------------------------
def f3_heatmap(sel, parts):
    c = sel.combinations
    rows = []
    for slot in SLOTS:
        for part in c[slot].unique():
            sub = c[c[slot] == part]
            p = parts.set_index("part").loc[part]
            rows.append({"slot": slot, "part": part, "kind": p["kind"],
                         "letter": "TI" if p["kind"] == "Texas Instruments" else part.split("-")[-1],
                         "fit_per_vehicle": p["fit_per_vehicle"], "n_combinations": len(sub),
                         "share_meeting_target": sub["meets_target_at_confidence"].mean()})
    return pd.DataFrame(rows)


# --- F4 ------------------------------------------------------------------------------------------------
def f4_cloud(sel):
    c = sel.combinations
    picks = pick_rows(sel)
    out = pd.DataFrame({"combination": c["combination"], "system_fit_95_max": c["system_fit_upper_one_sided"],
                        "system_fit_estimate": c["system_fit_estimate"], "total_cost": c["total_cost_estimate"],
                        "purchase_cost": c["purchase_cost"], "meets_target": c["meets_target_at_confidence"],
                        "expected_recalls": c["expected_recalls_estimate"]})
    out["pick"] = ""
    for key, r in picks.items():
        out.loc[out["combination"] == r["combination"], "pick"] = key
    return out


# --- F5 ------------------------------------------------------------------------------------------------
def f5_sweep(cands, combos, temps=range(25, 131, 5)):
    by_name = {c["name"]: c for c in cands}
    rows = []
    for label, parts in combos.items():
        sub = [by_name[p] for p in parts]
        for temp in temps:
            r = cs.run(temp, cands=sub).combinations.iloc[0]
            rows.append({"temperature_c": temp, "system": label, "fit_estimate": r["system_fit_estimate"],
                         "fit_lower": r["system_fit_lower"], "fit_upper": r["system_fit_upper"],
                         "fit_95_max": r["system_fit_upper_one_sided"], "meets_target": r["meets_target_at_confidence"]})
    return pd.DataFrame(rows)


def max_meeting_temperature(sw, system):
    ok = sw[(sw["system"] == system) & sw["meets_target"]]
    return float(ok["temperature_c"].max()) if len(ok) else None


# --- F6 ------------------------------------------------------------------------------------------------
def f6_sensitivity(base, cands):
    rec = base.picks["recommended"]
    rec_name = rec["combination"]

    def row(setting, sel, case="estimate", group=""):
        c = sel.combinations
        fixed = c.loc[c["combination"] == rec_name].iloc[0]           # one combination under each setting (A5)
        new = sel.picks["recommended"]
        col = f"system_fit_{case}"
        tf = sel.settings["target_fit"]
        # share of the target used: system FIT / largest FIT the target allows (so the mission rows count too)
        return {"setting": setting, "group": group, "recommended_fit": fixed[col],
                "recommended_share_of_target": fixed[col] / tf,
                "all_min_share": c[col].min() / tf, "all_max_share": c[col].max() / tf,
                "recommended_95_max": fixed["system_fit_upper_one_sided"],
                "all_min": c[col].min(), "all_median": c[col].median(), "all_max": c[col].max(),
                "ratio_to_baseline": fixed[col] / rec["system_fit_estimate"] if rec["system_fit_estimate"] else np.nan,
                "recommended_meets_target": bool(fixed["meets_target_at_confidence"]),
                "combinations_meeting_target": sel.picks["n_meeting_target"],
                "target_fit": sel.settings["target_fit"],
                "recommended_pick_now": None if new is None else " + ".join(cs.parts_of(new)),
                "same_recommended": new is not None and new["combination"] == rec_name}

    rows = [row("Baseline: 55 C, 2,920 h, Ea 0.7 eV, estimate", base, group="baseline"),
            row("Every part at its 2.5th percentile rate", base, "lower", "statistical uncertainty"),
            row("Every part at its 97.5th percentile rate", base, "upper", "statistical uncertainty"),
            row("Operating temperature 40 C", cs.run(40), group="temperature"),
            row("Operating temperature 85 C", cs.run(85), group="temperature"),
            row("Operating temperature 105 C", cs.run(105), group="temperature"),
            row("Temperature band 40-105 C (time spread evenly)", cs.run(cs.BAND), group="temperature"),
            row("Ea 0.5 eV", cs.run(ea=0.5), group="activation energy"),
            row("Ea 0.9 eV", cs.run(ea=0.9), group="activation energy"),
            row("Mission 1,460 h (half)", cs.run(mission=cs.MISSION / 2), group="mission"),
            row("Mission 5,840 h (double)", cs.run(mission=cs.MISSION * 2), group="mission"),
            row("Battery-side parts also powered while charging (5,840 h, A29)",
                cs.run(cands=cs.with_charging(cands)), group="mission")]
    out = pd.DataFrame(rows)
    b = out.loc[0, "recommended_share_of_target"]
    out["share_ratio_to_baseline"] = out["recommended_share_of_target"] / b
    out["effect"] = np.abs(np.log(out["share_ratio_to_baseline"].replace(0, np.nan)))
    return out


# --- C4 ------------------------------------------------------------------------------------------------
def c4_life_models(cands):
    return life_model_check(cands, cs.T_REF, mission_hours=cs.MISSION, target_r=cs.TARGET, quantities=cs.QTY,
                            fleet_size=cs.FLEET_REPORT, replacement_cost=REPAIR_COST_USD, recall=DEFAULT_RECALL)


# --- key numbers ---------------------------------------------------------------------------------------
def key_numbers(sel, parts, picks, heat, sw, sens, chk):
    s = sel.settings
    rec = picks.iloc[0]
    L = ["# Final report key numbers", "",
         "Generated by analysis/final_report/01_results.py; do not edit by hand.", "",
         f"Case study (C5): one real TI part plus three hypothetical suppliers per slot "
         f"(data/examples/ti_and_hypothetical.csv; hypothetical rows are generated, not real data), "
         f"{sel.picks['n_combinations']:,} combinations, quantities per vehicle {cs.QTY} (A17). Baseline 55 C, "
         f"{cs.MISSION:,.0f} h, Ea 0.7 eV, exponential; target R >= {cs.TARGET} with 95% confidence = system 95% "
         f"maximum FIT at most {s['target_fit']:.0f}. Costs per {cs.FLEET_REPORT:,} vehicles: purchase at the "
         f"Sheet2 price (TI's own; hypothetical within the slot's Sheet2 range, A24), each warranty failure a "
         f"${REPAIR_COST_USD:.0f} repair (A28), plus the expected recall cost (k = {DEFAULT_RECALL['k']} in "
         f"{DEFAULT_RECALL['model_year_fleet']:,} vehicles). Ranges are the 2.5th-97.5th percentiles.", "",
         "## F1 Parts on one basis (sorted by FIT within each slot)"]
    for slot in SLOTS:
        g = parts[parts["slot"] == slot].sort_values("fit_estimate")
        L.append(f"- {slot}: " + "; ".join(
            f"{r['part']} {fmt(r['fit_estimate'])} ({fmt(r['fit_lower'])}-{fmt(r['fit_upper'])}), ${r['unit_price_usd']:.2f}"
            for _, r in g.iterrows()) + f". Verdict: {s['slot_verdicts'][slot]}")
    L += ["", "## F2 Picks",
          f"- {sel.picks['n_meeting_target']:,} of {sel.picks['n_combinations']:,} combinations meet the target."]
    for _, r in picks.iterrows():
        L.append(f"- {r['label']}: {r['combination']}: system FIT {fmt(r['system_fit_estimate'])} "
                 f"({fmt(r['system_fit_lower'])}-{fmt(r['system_fit_upper'])}), 95% max {fmt(r['system_fit_95_max'])}, "
                 f"meets target {'yes' if r['meets_target'] else 'NO'}; R(2,920 h) {r['r_mission_estimate']:.7f}, "
                 f"95% lower bound {r['r_mission_95_lower_bound']:.7f}; warranty failures per 1,000 vehicles "
                 f"{fmt(r['failures_per_1000_estimate'])} ({fmt(r['failures_per_1000_lower'])}-{fmt(r['failures_per_1000_upper'])}); "
                 f"total ${r['total_cost_per_1000']:,.0f} (${r['total_cost_lower']:,.0f}-${r['total_cost_upper']:,.0f}) = "
                 f"parts ${r['purchase_per_1000']:,.0f} + repairs ${r['repairs_per_1000']:,.0f} + recall risk "
                 f"${r['recall_risk_per_1000']:,.0f}")
    worst = picks.set_index("pick").loc["least_reliable"]
    L.append(f"- Least reliable / recommended system FIT: {worst['system_fit_estimate'] / rec['system_fit_estimate']:.1f}x.")
    L += ["", "## F3 Heatmap: share of the combinations holding each part that meet the target"]
    for slot in SLOTS:
        g = heat[heat["slot"] == slot]
        L.append(f"- {slot}: " + ", ".join(f"{r['letter']} {100 * r['share_meeting_target']:.0f}%" for _, r in g.iterrows()))
    L += ["", "## F5 Temperature"]
    for system in sw["system"].unique():
        L.append(f"- {system}: target demonstrated up to {max_meeting_temperature(sw, system)} C (5 C steps).")
    L += ["", "## F6 Sensitivity (the recommended combination under each setting; ranked by effect)"]
    for _, r in sens.sort_values("effect", ascending=False).iterrows():
        L.append(f"- {r['setting']}: system FIT {fmt(r['recommended_fit'])} ({fmt(r['ratio_to_baseline'], 2)}x baseline), "
                 f"{100 * r['recommended_share_of_target']:.0f}% of the target FIT ({r['target_fit']:.0f}); "
                 f"all combinations {fmt(r['all_min'])}-{fmt(r['all_max'])}; {r['combinations_meeting_target']:,} meet "
                 f"the target; recommended pick {'same' if r['same_recommended'] else 'changes: ' + str(r['recommended_pick_now'])}")
    ref = chk.iloc[0]
    L += ["", "## C4 Life-model check (Table 8, Figure 7)", "",
          f"Recommended under the exponential: {ref['recommended']}", "",
          "| Model | System FIT (estimate) | 95% max | Combinations meeting target | Same recommended (slots) | Same most reliable |",
          "|---|---|---|---|---|---|"]
    for _, r in chk.iterrows():
        L.append(f"| {r['model']} | {fmt(r['system_fit_estimate'])} | {fmt(r['system_fit_95_max'])} | "
                 f"{r['n_meeting_target']:,} of {r['n_combinations']:,} | {'yes' if r['same_recommended'] else 'NO'} "
                 f"({r['slots_same_recommended']} of {r['n_slots']}) | "
                 f"{'yes' if r['same_most_reliable'] else 'NO'} |")
    for _, r in chk[~chk["same_recommended"]].iterrows():
        L += ["", f"Recommended under {r['model']}: {r['recommended']}"]
    for _, r in chk[~chk["same_most_reliable"]].iterrows():
        L += ["", f"Most reliable under {r['model']}: {r['most_reliable']}"]
    return "\n".join(L) + "\n"


def main():
    TABLES.mkdir(parents=True, exist_ok=True)
    FIGURES.mkdir(parents=True, exist_ok=True)
    cands = cs.candidates()
    sel = cs.run(cands=cands)
    parts, picks = f1_parts(sel), f2_picks(sel)
    heat, cloud = f3_heatmap(sel, parts), f4_cloud(sel)
    pr = pick_rows(sel)
    sw = f5_sweep(cands, {"Recommended": cs.parts_of(pr["recommended"]),
                          "Least reliable": cs.parts_of(pr["least_reliable"])})
    sens = f6_sensitivity(sel, cands)
    chk = c4_life_models(cands)
    for name, t in (("f1_parts", parts), ("f2_picks", picks), ("f3_heatmap", heat), ("f4_all_combinations", cloud),
                    ("f5_temperature", sw), ("f6_sensitivity", sens), ("c4_life_models", chk)):
        t.to_csv(TABLES / f"{name}.csv", index=False)
    target = sel.settings["target_fit"]
    plots.fr_fig_block_diagram(cs.QTY, FIGURES / "f0_block_diagram.png")
    plots.fr_fig_parts(parts, FIGURES / "f1_parts.png")
    plots.fr_fig_heatmap(heat, FIGURES / "f3_heatmap.png")
    plots.fr_fig_cloud(cloud, FIGURES / "f4_reliability_vs_cost.png", target)
    plots.fr_fig_temperature(sw, FIGURES / "f5_temperature.png", target)
    plots.fr_fig_sensitivity(sens, FIGURES / "f6_sensitivity.png")
    plots.fr_fig_life_models(chk, FIGURES / "c4_life_models.png", target)
    (OUT / "key_numbers.md").write_text(key_numbers(sel, parts, picks, heat, sw, sens, chk), encoding="utf-8")
    print((OUT / "key_numbers.md").read_text(encoding="utf-8"))


if __name__ == "__main__":
    main()

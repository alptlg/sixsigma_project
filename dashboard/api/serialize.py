# serialize.py
# Turns the simulator's results into the JSON the dashboard reads (dashboard/architecture.md Section 3).
# No statistics here: every number comes from functions/ (select(), part_preview(), system_scenarios()).
# The same shapes are saved as the front end's mock data in phase 2 (make_mock.py) and served by the API
# in phase 3, so the page never changes when the mocks are swapped for the API.

import math
from pathlib import Path

import numpy as np
import pandas as pd

from functions.candidates import DEFAULT_MISSION_HOURS, DEFAULT_TARGET_R, load_prices, price_for
from functions.library import SLOTS, load_library
from functions.input_checks import check_candidates
from functions.scenarios import as_candidate, part_preview, reliability_curve, system_scenarios

# The real TI part that prefills each slot's knobs (A20: the TI rows are the model's data)
PREFILL_PART = {"ECU MCU": "F280049CPZQR", "BMS AFE": "BQ79656PAPRQ1", "Digital isolator": "ISO7741QDWRQ1",
                "Temperature sensor": "TMP4719QDGSRQ1", "Gate driver": "UCC21750QDWRQ1",
                "Current sensor": "TMCS1101A4UQDRQ1"}
MAX_TABLE_ROWS = 200           # scenario rows sent to the table (6 slots x 4 suppliers = 4,096 scenarios)
DEFAULT_OP_TEMP_C = 55          # the baseline operating temperature (CLAUDE.md method item 6)

# Knob ranges (dashboard/design.md Section 4). log: the knob turns on a log scale.
KNOBS = {
    "op_temp_c": {"label": "Operating temperature", "unit": "°C", "min": -40, "max": 175, "step": 1, "log": False},
    "test_temp_c": {"label": "Test temperature", "unit": "°C", "min": 25, "max": 200, "step": 1, "log": False},
    "sample_size": {"label": "Devices tested", "unit": "", "min": 1, "max": 1_000_000, "step": 1, "log": True},
    "failures": {"label": "Failures", "unit": "", "min": 0, "max": 100, "step": 1, "log": False},
    "test_hours": {"label": "Test hours", "unit": "h", "min": 1, "max": 100_000, "step": 1, "log": True},
    "unit_price_usd": {"label": "Unit price", "unit": "$", "min": 0.01, "max": 1000, "step": 0.01, "log": True},
    "qty_per_vehicle": {"label": "Quantity per vehicle", "unit": "", "min": 1, "max": 200, "step": 1, "log": False},
    "hours_powered": {"label": "Hours powered", "unit": "h", "min": 10, "max": 200_000, "step": 10, "log": True},
    "ea_ev": {"label": "Activation energy", "unit": "eV", "min": 0.3, "max": 1.5, "step": 0.01, "log": False},
}
SYSTEM_KNOBS = {
    "mission_hours": {"label": "Mission hours", "unit": "h", "min": 100, "max": 200_000, "step": 10, "log": True},
    "target_r": {"label": "Target reliability", "unit": "", "min": 0.9, "max": 0.999999, "step": 0.0001,
                 "log": False},
}


def clean(x):
    """JSON-safe: numpy scalars to Python, NaN / inf to None, recursively."""
    if isinstance(x, dict):
        return {str(k): clean(v) for k, v in x.items()}
    if isinstance(x, (list, tuple)):
        return [clean(v) for v in x]
    if isinstance(x, np.ndarray):
        return [clean(v) for v in x.tolist()]
    if isinstance(x, (np.bool_, bool)):
        return bool(x)
    if isinstance(x, (np.integer,)):
        return int(x)
    if isinstance(x, (np.floating, float)):
        return None if math.isnan(x) or math.isinf(x) else float(x)
    if x is pd.NA or x is None:
        return None
    return x


def library_payload():
    """GET /api/library: the six slots with their TI prefill values and the knob ranges."""
    lib = load_library(usable_only=True, model_only=True).set_index("part")
    prices = load_prices()
    slots = []
    for slot in SLOTS:
        part = PREFILL_PART[slot]
        r = lib.loc[part]
        price, source = price_for(slot, part, r["unit_price_usd"] if pd.notna(r["unit_price_usd"]) else None, prices)
        slots.append({"slot": slot, "prefill": {
            "part": part, "manufacturer": "Texas Instruments", "op_temp_c": DEFAULT_OP_TEMP_C,
            "test_temp_c": r["test_temp_c"], "test_hours": r["test_hours"], "sample_size": r["sample_size"],
            "failures": int(r["failures"]), "ea_ev": r["ea_ev"], "unit_price_usd": round(price, 2),
            "price_source": "Sheet2 price for this part" if source == "entered by user" else source,
            "qty_per_vehicle": 1}})
    return clean({"slots": slots, "knobs": KNOBS, "system_knobs": SYSTEM_KNOBS,
                  "defaults": {"mission_hours": DEFAULT_MISSION_HOURS, "target_r": DEFAULT_TARGET_R}})


# --- Example systems (PRD F15, GET /api/examples) ---------------------------------------------------------
# Built from the team's own files; every made-up supplier is labelled as generated in its source file.
EXAMPLES_DIR = Path(__file__).resolve().parents[2] / "data" / "examples"
PART_KEYS = ("slot", "manufacturer", "op_temp_c", "test_temp_c", "test_hours", "sample_size", "failures",
             "ea_ev", "unit_price_usd", "qty_per_vehicle", "hours_powered", "fit", "mttf_hours", "ref_temp_c", "conf_level", "basis")


def example_system(library):
    """The small demo: the six real TI parts at their prefill values (55 C), the gate driver at 85 C (it sits
    on the inverter), plus two example MCU suppliers (made-up names, generated, not real data); the AFE
    and the digital isolator wired in parallel. 3 MCUs x 1 x ... = 3 scenarios."""
    parts = []
    for s in library["slots"]:
        p = {"slot": s["slot"], **{k: v for k, v in s["prefill"].items() if k in PART_KEYS}}
        if s["slot"] == "Gate driver":
            p["op_temp_c"] = 85
        parts.append(p)
    hyp = pd.read_csv(EXAMPLES_DIR / "hypothetical_suppliers.csv")
    parts += _csv_parts(hyp[hyp["slot"] == "ECU MCU"].head(2))
    return parts, {"BMS AFE": "parallel", "Digital isolator": "parallel"}


def _csv_parts(d, prices=None):
    """Rows of a candidates file as dashboard parts: the supplier is the manufacturer, operating temperature
    55 C (the baseline), quantity 1. A blank stays blank (never read as 0, A25): it is left out and the input
    check reports it. A blank price is filled with the slot's Sheet2 price (A14), as the prefill does."""
    prices = load_prices() if prices is None else prices
    out = []
    for _, r in d.iterrows():
        op = r["op_temp_c"] if "op_temp_c" in r.index and pd.notna(r["op_temp_c"]) else DEFAULT_OP_TEMP_C
        p = {"slot": r["slot"], "manufacturer": r["supplier"], "op_temp_c": op, "qty_per_vehicle": 1}
        for k in PART_KEYS:
            if k in r.index and k not in p and pd.notna(r[k]):
                p[k] = r[k]
        if "unit_price_usd" not in p:
            p["unit_price_usd"] = round(price_for(r["slot"], r.get("name"), None, prices)[0], 2)
        out.append(p)
    return out


def examples_payload(library=None):
    """GET /api/examples: the example systems for the demo buttons, each with its system settings, wiring
    and parts, ready to load into the page."""
    library = library or library_payload()
    system = dict(library["defaults"])
    small, small_arr = example_system(library)
    all_ti = [{"slot": s["slot"], **{k: v for k, v in s["prefill"].items() if k in PART_KEYS}}
              for s in library["slots"]]
    mixed = _csv_parts(pd.read_csv(EXAMPLES_DIR / "ti_and_hypothetical.csv"))
    demo = _csv_parts(pd.read_csv(EXAMPLES_DIR / "input_check_demo.csv"))
    trade = _csv_parts(pd.read_csv(EXAMPLES_DIR / "trade_off_demo.csv"))
    zero_fail, tied, premium, hot, act_e = (pd.read_csv(EXAMPLES_DIR / f) for f in (
        "zero_failures_demo.csv", "tied_demo.csv", "premium_vs_budget_demo.csv", "hot_climate_demo.csv",
        "activation_energy_demo.csv"))
    ex = [
        {"id": "small", "title": "Small demo",
         "description": "The six real TI parts, the gate driver at 85 °C, two example MCU suppliers; "
                        "the AFE and the isolator in parallel.", "parts": small, "arrangement": small_arr},
        {"id": "all_ti", "title": "All TI",
         "description": "One real TI part per slot at 55 °C, all in series: the model's real data (A20).",
         "parts": all_ti, "arrangement": {}},
        {"id": "ti_hyp", "title": "TI + example suppliers",
         "description": "The real TI part plus three example suppliers per slot (made-up company names, generated, not real data).",
         "parts": mixed, "arrangement": {}},
        {"id": "trade_off", "title": "Trade-off demo",
         "description": "24 scenarios from the TI + example rows (data/examples/trade_off_demo.csv), picked so every "
                        "figure is readable: some scenarios meet the target, some miss it, and a weak gate driver "
                        "makes a recall likely. The battery-side parts are powered 5,840 h (illustrative: also while "
                        "charging, A29).", "parts": trade, "arrangement": {}},
        {"id": "input_check", "title": "Input-check demo",
         "description": "Real report rows from TI, Renesas and ADI (the non-TI rows are reference only, A20): two "
                        "have a blank in their test data, so their published value is used; four are flagged where "
                        "the test data and the published FIT disagree more than 2x.",
         "parts": demo, "arrangement": {}},
        # Science demos: one ECU MCU slot each, made-up company names, generated data (not real)
        {"id": "zero_failures", "title": "Zero failures, small vs large test",
         "description": "Four example suppliers, every test with 0 failures; only the number of devices tested "
                        "differs (30 to 1,900). The estimates all look excellent, but the 95% bound only clears "
                        "the target once the test is big enough.", "parts": _csv_parts(zero_fail), "arrangement": {}},
        {"id": "tied", "title": "Tied despite different counts",
         "description": "Three example suppliers with 0, 2 and 12 failures in 1,900 devices each. The exact test "
                        "cannot separate 0 from 2 (tied), so the recommendation is the cheaper of the two, not "
                        "the one with the lower estimate. 12 failures is significantly worse and carries a "
                        "recall risk.", "parts": _csv_parts(tied), "arrangement": {}},
        {"id": "premium", "title": "Premium vs budget",
         "description": "A premium supplier with 0 failures in 1,900 devices against a mid-range and a budget "
                        "supplier. The budget part is cheapest per unit but misses the target and carries a "
                        "recall risk, so its total cost per 1,000 vehicles is far higher than the premium "
                        "part's.",
         "parts": _csv_parts(premium), "arrangement": {}},
        {"id": "hot_climate", "title": "Same part, five climates",
         "description": "One example part with identical test data, used at 35, 55, 85, 105 and 125 °C. Arrhenius "
                        "acceleration shrinks as the use temperature rises, so the same part passes the target "
                        "in a cool car and fails in a hot engine bay. The page takes one operating temperature "
                        "per part, so a duty cycle is shown as separate rows.",
         "parts": _csv_parts(hot), "arrangement": {}},
        {"id": "activation_energy", "title": "Activation energy sensitivity",
         "description": "One example part, identical test data, assumed activation energy 0.5, 0.7 and 0.9 eV. "
                        "At 0.5 eV the part misses the target; at 0.7 and 0.9 it meets it. The verdict rests on "
                        "an assumption, which is why 0.5 and 0.9 eV are sensitivity rows in the method.",
         "parts": _csv_parts(act_e), "arrangement": {}},
    ]
    return clean({"examples": [{**e, "system": system} for e in ex]})


def preview_payload(part, mission_hours=DEFAULT_MISSION_HOURS, target_r=DEFAULT_TARGET_R):
    """POST /api/preview: one part's numbers while its knobs move."""
    return clean(part_preview(part, mission_hours, target_r))


PART_COLUMNS = ["slot", "name", "evidence", "op_temp_c", "arrangement", "test_temp_c", "test_hours_note", "device_hours_test",
                "failures", "ea_ev", "af_eff", "qty_per_vehicle", "hours_powered", "unit_price_usd", "price_source",
                "fit_estimate", "fit_lower", "fit_upper", "fit_upper_one_sided", "r_mission_estimate",
                "r_mission_lower_bound", "meets_target_at_confidence", "reliability_tier", "reliability_verdict",
                "warranty_failures_estimate", "total_cost_estimate"]
SCENARIO_COLUMNS = ["scenario", "recommended", "combination", "system_r_mission_estimate", "system_r_mission_lower",
                    "system_r_mission_upper", "system_r_lower_bound", "system_fit_estimate", "system_fit_lower",
                    "system_fit_upper", "system_fit_upper_one_sided", "meets_target_at_confidence",
                    "top_tier_parts", "warranty_failures_estimate", "warranty_failures_lower",
                    "warranty_failures_upper", "purchase_cost", "total_cost_estimate", "total_cost_lower",
                    "total_cost_upper"]


def _records(df, cols):
    return [clean({c: r.get(c) for c in cols if c in df.columns}) for r in df.to_dict("records")]


def evaluate_payload(parts, mission_hours=DEFAULT_MISSION_HOURS, target_r=DEFAULT_TARGET_R, arrangement=None,
                     fleet_size=1000, replacement_cost=None):
    """POST /api/evaluate: everything after a submit. If no part is usable, returns the input check's report
    and the reason instead of results (A25: every problem is shown at once)."""
    try:
        out = system_scenarios(parts, mission_hours, target_r, arrangement, fleet_size, replacement_cost)
    except ValueError as e:
        report = check_candidates([as_candidate(p) for p in parts])[1] if parts else pd.DataFrame()
        return clean({"error": str(e).split("\n")[0], "input_report": report.to_dict("records"),
                      "n_scenarios": 0, "scenarios": [], "circuits": [], "recommended": None, "parts": [],
                      "warnings": []})
    sel = out["selection"]
    cand = sel.candidates.copy()
    cand["slot"] = cand["slot"].astype(str)
    cand["r_mission_estimate"] = np.exp(-cand["fit_per_vehicle_estimate"] / 1e9 * mission_hours)   # A10, A29
    sc = out["scenarios"].copy()
    slots_used = [s for s in SLOTS if s in sc.columns]
    # the table gets the first MAX_TABLE_ROWS scenarios in the dashboard's order (recommended, then meeting
    # the target by cost); the counts cover all of them
    scenarios = _records(sc.head(MAX_TABLE_ROWS), SCENARIO_COLUMNS)
    for rec, (_, row) in zip(scenarios, sc.head(MAX_TABLE_ROWS).iterrows()):
        rec["parts"] = {s: row[s] for s in slots_used}
    # R over hours for the top 3 scenarios (figure b in phase 5), 0 to 2 x mission
    t = np.linspace(0, 2 * mission_hours, 41)
    curves = [{"scenario": int(r["scenario"]), **{k: v.tolist() for k, v in
               reliability_curve(sel, r, t).items()}} for _, r in sc.head(3).iterrows()]
    s = sel.settings
    return clean({
        "settings": {"mission_hours": s["mission_hours"], "target_r": s["target_r"], "target_fit": s["target_fit"],
                     "fleet_size": s["fleet_size"], "arrangement": s["arrangement"],
                     "repair_cost": s["replacement_cost"], "recall": s["recall"],
                     "slot_verdicts": s["slot_verdicts"]},
        "input_report": sel.input_report.to_dict("records"),
        "warnings": sel.warnings,
        "parts": _records(cand, PART_COLUMNS),
        "n_scenarios": out["n_scenarios"],
        "n_meeting_target": int(sc["meets_target_at_confidence"].sum()),
        "scenarios": scenarios,
        "circuits": out["circuits"],
        "recommended": out["recommended"],
        "cost_difference_to_next": out["cost_difference_to_next"],
        "curves": curves,
    })


MAX_HEAT_ROWS = 30               # scenarios drawn in the heatmap (figure b), in the table's order

SHORT_SLOT = {"ECU MCU": "MCU", "BMS AFE": "AFE", "Digital isolator": "Isolator", "Temperature sensor": "Temp. sensor",
              "Gate driver": "Gate driver", "Current sensor": "Current sensor"}


def short_maker(m):
    """A supplier name short enough for a heatmap cell: "Veltrix Micro" -> "VM", "Texas Instruments" -> "TI"."""
    words = str(m).split()
    if len(str(m)) <= 10:
        return str(m)
    if len(words) >= 2 and len(words[-1]) == 1:
        return f"{words[0][:3]}. {words[-1]}"
    if len(words) >= 2:
        return "".join(w[0] for w in words).upper()
    return str(m)[:9] + "."


def heat_table(cand, sc, max_rows=MAX_HEAT_ROWS):
    """Figure (b): one row per scenario (the first max_rows, in the dashboard's order) and one column per slot,
    each cell the part used there with its FIT per vehicle (q x FIT, E4) at its operating temperature; a last
    "System" column with the scenario's system FIT (E37) and whether it meets the target (E38). Numbers are
    select()'s, only rearranged."""
    info = cand.set_index("name")
    slots = [x for x in SLOTS if x in sc.columns and sc[x].notna().any()]
    rows = []
    for _, r in sc.head(max_rows).iterrows():
        label = f"#{int(r['scenario'])}" + (" rec." if r["recommended"] else "")
        for slot in slots:
            if pd.isna(r[slot]):
                continue
            c = info.loc[r[slot]]
            rows.append({"scenario": int(r["scenario"]), "row": label, "column": SHORT_SLOT[slot], "kind": "part",
                         "fit": float(c["fit_per_vehicle_estimate"]), "label": short_maker(c["manufacturer"]),
                         "meets": bool(c["meets_target_at_confidence"])})
        rows.append({"scenario": int(r["scenario"]), "row": label, "column": "System", "kind": "system",
                     "fit": float(r["system_fit_estimate"]), "label": f"{r['system_fit_estimate']:.3g}",
                     "meets": bool(r["meets_target_at_confidence"])})
    return pd.DataFrame(rows), [SHORT_SLOT[x] for x in slots] + ["System"]


def figure_tables(parts, mission_hours=DEFAULT_MISSION_HOURS, target_r=DEFAULT_TARGET_R, arrangement=None,
                  fleet_size=1000, replacement_cost=None):
    """The tables the dashboard figures draw (analysis/plots.py dash_fig_*), straight from system_scenarios():
    the submitted parts (a), the scenario x slot heatmap (b) and every scenario (c)."""
    out = system_scenarios(parts, mission_hours, target_r, arrangement, fleet_size, replacement_cost)
    sel = out["selection"]
    cand = sel.candidates.copy()
    cand["manufacturer"] = cand["supplier"].fillna(cand["name"])
    sc = out["scenarios"]
    heat, columns = heat_table(cand, sc)
    return cand, (heat, columns), sc, sel.settings


def figures_payload(parts, mission_hours=DEFAULT_MISSION_HOURS, target_r=DEFAULT_TARGET_R, arrangement=None,
                    fleet_size=1000, replacement_cost=None, mode="dark"):
    """POST /api/figures: the three plotnine figures as SVG text, in the page's theme. If no part is usable,
    returns the reason instead (the evaluate call already shows the input check)."""
    from analysis.plots import dash_fig_a_rates, dash_fig_b_heatmap, dash_fig_c_cost, to_svg
    try:
        cand, (heat, columns), sc, s = figure_tables(parts, mission_hours, target_r, arrangement, fleet_size,
                                            replacement_cost)
    except ValueError as e:
        return {"error": str(e).split("\n")[0]}
    return {"theme": mode,
            "rates_svg": to_svg(dash_fig_a_rates(cand, s["target_fit"], mode)),
            "heatmap_svg": to_svg(dash_fig_b_heatmap(heat, columns, len(sc), mode)),
            "cost_svg": to_svg(dash_fig_c_cost(sc, s["target_r"], s["fleet_size"], mode))}

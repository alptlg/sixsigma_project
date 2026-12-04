# test_system.py
# Tests for operating temperature per part (A26, E36), series / parallel slots (A27, E37-E38) and the
# dashboard wrappers (functions/system.py, functions/scenarios.py; docs/model_changes.md C10-C11).

import numpy as np
import pandas as pd
import pytest

from functions.candidates import library_candidate, select
from functions.scenarios import part_preview, reliability_curve, system_scenarios
from functions.system import equivalent_rate, system_b_life, system_reliability

EXAMPLE = "data/examples/ti_and_hypothetical.csv"
TI_MCU = "F280049CPZQR"


def _parts(temp=55):
    return [{**p, "op_temp_c": temp} for p in pd.read_csv(EXAMPLE).to_dict("records")]


# ---- E37-E38 equations ----

def test_all_series_is_the_series_system():
    # Known answer (E8): R = exp(-sum q lambda t); the equivalent rate is the sum itself
    lams, t = [2e-9, 5e-9, 1e-8], 2920
    assert system_reliability(lams, [], t) == pytest.approx(np.exp(-sum(lams) * t), rel=1e-15)
    assert equivalent_rate(lams, [], t) == pytest.approx(sum(lams), rel=1e-15)
    assert system_b_life(lams, []) == pytest.approx(-np.log(0.999) / sum(lams), rel=1e-12)


def test_parallel_known_answers():
    # Two parts of 1e-6 /h in parallel over 1,000 h: R = 1 - (1 - e^-0.001)^2 = 0.999999001
    assert system_reliability([], [1e-6, 1e-6], 1000) == pytest.approx(1 - (1 - np.exp(-0.001)) ** 2, rel=1e-15)
    assert float(system_reliability([], [1e-6, 1e-6], 1000)) == pytest.approx(0.999999001, abs=1e-9)
    # Worked example in dashboard/simulator-logic.md: series 0.9999, parallel 0.999 and 0.998
    t = 1000.0
    lam = lambda r: -np.log(r) / t
    r = float(system_reliability([lam(0.9999)], [lam(0.999), lam(0.998)], t))
    assert r == pytest.approx(0.9999 * (1 - 0.001 * 0.002), rel=1e-12)
    assert r == pytest.approx(0.999898, abs=1e-6)


def test_parallel_properties_and_degenerate_cases():
    t = np.array([0.0, 100.0, 2920.0, 1e6])
    # a parallel branch is at least as reliable as its best member
    branch = system_reliability([], [3e-7, 1e-6], t)
    assert np.all(branch >= np.exp(-3e-7 * t) - 1e-15)
    # one parallel slot = series; rate 0 = R 1; R(0) = 1
    assert system_reliability([], [4e-7], t) == pytest.approx(np.exp(-4e-7 * t), rel=1e-12)
    assert np.all(system_reliability([0.0], [0.0, 0.0], t) == 1.0)
    assert system_reliability([1e-6], [1e-6], 0.0) == 1.0
    # equivalent rate reproduces R; B0.1 solves R = 0.999
    ser, par = [2e-7], [1e-6, 3e-6]
    lq = equivalent_rate(ser, par, 2920)
    assert np.exp(-lq * 2920) == pytest.approx(system_reliability(ser, par, 2920), rel=1e-12)
    b = system_b_life(ser, par)
    assert system_reliability(ser, par, b) == pytest.approx(0.999, abs=1e-12)
    assert system_b_life([], [0.0, 0.0]) == np.inf


# ---- A26, E36: operating temperature per part ----

def test_ti_known_answer_with_its_own_temperature():
    # Known answer: TI C2000 (1,900 devices, 1,000 h, 125 C, 0 failures) at 55 C, Ea 0.7:
    # 60% bound 6.21 FIT (TI publishes 6.19), estimate 0.693 / D = 4.70 FIT
    ti = {**library_candidate(TI_MCU), "op_temp_c": 55}
    r = select([ti], None).candidates.iloc[0]
    assert r["fit_upper_60"] == pytest.approx(6.21, abs=0.005)
    assert r["fit_estimate"] == pytest.approx(4.70, abs=0.005)
    assert r["op_temp_c"] == 55


def test_per_part_temperature_equal_to_system_reproduces_it_exactly():
    a = select(pd.read_csv(EXAMPLE).to_dict("records"), 55)
    b = select(_parts(55), None)
    pd.testing.assert_frame_equal(a.combinations, b.combinations)
    pd.testing.assert_frame_equal(a.candidates, b.candidates)


def test_parts_at_different_temperatures_equal_separate_runs():
    mcu = {**library_candidate(TI_MCU), "op_temp_c": 85}
    gd = {**library_candidate("UCC21750QDWRQ1"), "op_temp_c": 105}
    both = select([mcu, gd], None).candidates.set_index("name")
    alone_mcu = select([library_candidate(TI_MCU)], 85).candidates.iloc[0]
    alone_gd = select([library_candidate("UCC21750QDWRQ1")], 105).candidates.iloc[0]
    for alone in (alone_mcu, alone_gd):
        for col in ("fit_estimate", "fit_upper", "fit_upper_one_sided", "af_eff"):
            assert both.loc[alone["name"], col] == pytest.approx(alone[col], rel=1e-12)


def test_missing_temperature_and_mixed_slot_temperatures():
    with pytest.raises(ValueError, match="no operating temperature"):
        select([library_candidate(TI_MCU)], None)
    a = {**library_candidate(TI_MCU), "name": "A", "op_temp_c": 55}
    b = {**library_candidate(TI_MCU), "name": "B", "op_temp_c": 85}
    assert any("different operating temperatures" in w for w in select([a, b], None).warnings)
    bad = {**library_candidate(TI_MCU), "op_temp_c": -300}
    sel = select([bad, b], None)
    assert sel.input_report.iloc[0]["status"] == "excluded"


# ---- A27: series / parallel in select() ----

def test_parallel_changes_only_the_system_reliability():
    parts = _parts()
    ser = select(parts, None)
    par = select(parts, None, arrangement={"Digital isolator": "parallel", "BMS AFE": "parallel"})
    # every per-part number, and the parts' warranty replacements and costs, are unchanged
    pd.testing.assert_frame_equal(ser.candidates.drop(columns="arrangement"),
                                  par.candidates.drop(columns="arrangement"))
    m = ser.combinations.merge(par.combinations, on="combination", suffixes=("", "_p"))
    for col in ("purchase_cost", "warranty_cost_estimate", "total_cost_estimate"):
        assert np.allclose(m[col], m[col + "_p"], rtol=1e-12)
    # a parallel branch only makes the system more reliable
    assert (m["system_r_mission_estimate_p"] >= m["system_r_mission_estimate"] - 1e-15).all()
    assert (m["system_r_lower_bound_p"] >= m["system_r_lower_bound"] - 1e-15).all()
    # 95% lower bound <= estimate; equivalent FIT reproduces R(mission)
    c = par.combinations
    assert (c["system_r_lower_bound"] <= c["system_r_mission_estimate"] + 1e-15).all()
    assert np.allclose(np.exp(-c["system_fit_estimate"] / 1e9 * 2920), c["system_r_mission_estimate"], rtol=1e-12)


def test_one_parallel_slot_is_series_with_a_note():
    parts = _parts()
    ser = select(parts, None)
    one = select(parts, None, arrangement={"gate driver": "Parallel"})
    assert np.allclose(ser.combinations["system_r_mission_estimate"], one.combinations["system_r_mission_estimate"],
                       rtol=1e-12)
    assert any("only parallel slot" in w for w in one.warnings)
    with pytest.raises(ValueError):
        select(parts, None, arrangement={"Gate driver": "sideways"})
    with pytest.raises(ValueError):
        select(parts, None, arrangement={"Flux capacitor": "parallel"})


# ---- dashboard wrappers ----

def test_part_preview_matches_select_and_reports_exclusions():
    ti = {**library_candidate(TI_MCU), "op_temp_c": 55}
    p = part_preview(ti)
    r = select([ti], None).candidates.iloc[0]
    assert p["status"] == "used"
    assert p["fit_estimate"] == r["fit_estimate"] and p["fit_upper"] == r["fit_upper"]
    assert p["r_mission_lower_bound"] == r["r_mission_lower_bound"]
    assert p["meets_target_at_confidence"] is True
    blank = {**ti, "failures": None}
    out = part_preview(blank)
    assert out["status"] == "excluded" and "failures blank" in out["reasons"]


def test_scenarios_two_mcus_one_gate_driver():
    a = {**library_candidate(TI_MCU), "manufacturer": "Supplier A", "name": None, "op_temp_c": 55}
    b = {**library_candidate(TI_MCU), "manufacturer": "Supplier B", "name": None, "op_temp_c": 55,
         "sample_size": 231, "unit_price_usd": 1.0}
    gd = {**library_candidate("UCC21750QDWRQ1"), "manufacturer": "Gate Co", "name": None, "op_temp_c": 85}
    out = system_scenarios([a, b, gd])
    s = out["scenarios"]
    assert out["n_scenarios"] == 2 and len(out["circuits"]) == 2
    assert s.iloc[0]["recommended"] and s["scenario"].tolist() == [1, 2]
    # the recommended one is the cheapest that meets the target among tier-1 parts (A23)
    rec = out["selection"].picks["recommended"]
    assert s.iloc[0]["combination"] == rec["combination"]
    assert out["recommended"]["system_r"]["lower_bound_95"] == rec["system_r_lower_bound"]
    q = out["recommended"]["total_cost"]
    assert q["lower"] <= q["estimate"] <= q["upper"]
    blocks = out["circuits"][0]["blocks"]
    assert [b["slot"] for b in blocks] == ["ECU MCU", "Gate driver"]


def test_reliability_curve_matches_the_table():
    out = system_scenarios(_parts(), arrangement={"Digital isolator": "parallel", "Current sensor": "parallel"})
    row = out["scenarios"].iloc[0]
    curve = reliability_curve(out["selection"], row, [0.0, 2920.0])
    assert curve["r_estimate"].iloc[0] == 1.0 and curve["r_lower_bound"].iloc[0] == 1.0
    assert curve["r_estimate"].iloc[1] == pytest.approx(row["system_r_mission_estimate"], rel=1e-12)
    assert curve["r_lower_bound"].iloc[1] == pytest.approx(row["system_r_lower_bound"], rel=1e-12)


def test_one_manufacturer_in_several_slots():
    # Degenerate case for names: "Texas Instruments" supplies two slots; each keeps its own numbers
    mcu = {**library_candidate(TI_MCU), "manufacturer": "Texas Instruments", "name": None, "op_temp_c": 55}
    gd = {**library_candidate("UCC21750QDWRQ1"), "manufacturer": "Texas Instruments", "name": None,
          "op_temp_c": 85}
    out = system_scenarios([mcu, gd])
    blocks = out["circuits"][0]["blocks"]
    assert [b["manufacturer"] for b in blocks] == ["Texas Instruments"] * 2
    alone = select([library_candidate("UCC21750QDWRQ1")], 85).candidates.iloc[0]
    gd_row = out["selection"].candidates.set_index("name").loc["Texas Instruments [Gate driver]"]
    assert gd_row["fit_estimate"] == pytest.approx(alone["fit_estimate"], rel=1e-12)
    # the same name in two slots, entered directly, is refused by the input check (A25)
    a = {**library_candidate(TI_MCU), "name": "X", "op_temp_c": 55}
    b = {**library_candidate("UCC21750QDWRQ1"), "name": "X", "op_temp_c": 55}
    rep = select([a, b], None).input_report
    assert rep["status"].tolist() == ["used", "excluded"] and "unique" in rep.iloc[1]["reasons"]


# ---- where the current stops in the circuit drawing (design.md Section 5, phase 4) ----

def _mcu(maker, slot="ECU MCU", **kw):
    return {**library_candidate(TI_MCU), "manufacturer": maker, "name": None, "slot": slot, "op_temp_c": 55, **kw}


def test_circuit_blocks_carry_the_part_numbers_and_nothing_stops_when_the_target_is_met():
    out = system_scenarios([_mcu("A"), _mcu("B", "Gate driver")])
    c = out["circuits"][0]
    assert c["meets_target_at_confidence"] and c["stop_at"] is None and c["branch_r_lower_bound"] is None
    cand = out["selection"].candidates.set_index("name")
    for b in c["blocks"]:
        row = cand.loc[b["name"]]
        assert b["r_lower_bound"] == pytest.approx(row["r_mission_lower_bound"], rel=1e-12)
        assert b["meets_alone"] == (b["r_lower_bound"] >= 0.999)
        assert b["fit_lower"] <= b["fit_estimate"] <= b["fit_upper"]
    # known answer: TI C2000 at 55 C, 0 failures -> 4.70 FIT
    assert c["blocks"][0]["fit_estimate"] == pytest.approx(4.70, abs=0.005) and c["blocks"][0]["fit_lower"] == 0


def test_circuit_stops_at_the_first_series_block_that_misses_the_target():
    bad = _mcu("Bad", "Gate driver", sample_size=50, failures=3)
    c = system_scenarios([_mcu("A"), bad, _mcu("C", "Current sensor")])["circuits"][0]
    assert not c["meets_target_at_confidence"]
    assert [b["meets_alone"] for b in c["blocks"]] == [True, False, True]
    assert c["stop_at"] == "Gate driver"


def test_circuit_branch_lower_bound_and_stop_at_the_branch():
    bad = dict(sample_size=5, failures=4)
    parts = [_mcu("A"), _mcu("P", "BMS AFE", **bad), _mcu("Q", "Digital isolator", **bad)]
    out = system_scenarios(parts, arrangement={"BMS AFE": "parallel", "Digital isolator": "parallel"})
    c = out["circuits"][0]
    r = {b["slot"]: b["r_lower_bound"] for b in c["blocks"]}
    # known answer: the branch works if either part works, 1 - (1 - R_P)(1 - R_Q) (E37 with lower bounds)
    assert c["branch_r_lower_bound"] == pytest.approx(1 - (1 - r["BMS AFE"]) * (1 - r["Digital isolator"]), rel=1e-12)
    assert c["branch_r_lower_bound"] < 0.999 and c["stop_at"] == "branch"
    # a branch of good parts passes even though the system is checked as a whole
    good = system_scenarios([_mcu("A"), _mcu("P", "BMS AFE"), _mcu("Q", "Digital isolator")],
                            arrangement={"BMS AFE": "parallel", "Digital isolator": "parallel"})["circuits"][0]
    assert good["branch_r_lower_bound"] > max(b["r_lower_bound"] for b in good["blocks"][1:])
    assert good["stop_at"] is None


def test_circuit_stops_at_the_system_when_only_the_sum_misses():
    # Degenerate case: each part meets the target alone, the two in series do not. Two identical parts with
    # 95% lower bound r and the target r^1.5 (r >= r^1.5 > r^2)
    one = system_scenarios([_mcu("A")])["circuits"][0]["blocks"][0]["r_lower_bound"]
    target = one ** 1.5
    c = system_scenarios([_mcu("A"), _mcu("B", "Gate driver")], target_r=target)["circuits"][0]
    assert all(b["meets_alone"] for b in c["blocks"])
    assert c["system_r_lower_bound"] == pytest.approx(one ** 2, rel=1e-12)
    assert not c["meets_target_at_confidence"] and c["stop_at"] == "system"


def test_best_tradeoff_known_answer_and_degenerate_cases():
    from functions.scenarios import best_tradeoff
    # known answer: A cheapest; B costs more and is more reliable; C costs more than B and is less reliable
    # (beaten by B); D costs the most and is the most reliable; E ties A's cost but is less reliable
    d = pd.DataFrame({"system_r_lower_bound": [0.9990, 0.9995, 0.9993, 0.9999, 0.9980],
                      "total_cost_estimate": [100.0, 120.0, 130.0, 150.0, 100.0]}, index=list("ABCDE"))
    assert best_tradeoff(d).to_dict() == {"A": True, "B": True, "C": False, "D": True, "E": False}
    # degenerate: one scenario is on the curve; identical scenarios keep only the first
    assert best_tradeoff(d.loc[["C"]]).tolist() == [True]
    same = pd.DataFrame({"system_r_lower_bound": [0.999] * 3, "total_cost_estimate": [50.0] * 3})
    assert best_tradeoff(same).tolist() == [True, False, False]
    # nothing on the curve is beaten on both by any scenario
    rng = np.random.default_rng(1)
    r = pd.DataFrame({"system_r_lower_bound": rng.uniform(0.998, 1, 200), "total_cost_estimate": rng.uniform(1, 9, 200)})
    on = best_tradeoff(r)
    for _, p in r[on].iterrows():
        assert not ((r["system_r_lower_bound"] > p["system_r_lower_bound"]) & (r["total_cost_estimate"] < p["total_cost_estimate"])).any()
    assert on.sum() >= 1

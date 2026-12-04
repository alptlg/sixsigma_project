# test_hours_powered.py
# Hours powered per part (A29, E39): a part powered t_i hours of the vehicle's mission T acts with the rate
# lambda_i * t_i / T at the vehicle level; its FIT per powered hour is unchanged.

import math

import numpy as np
import pandas as pd
import pytest

from functions.candidates import select
from functions.scenarios import part_preview

T = 2920.0
TI = {"slot": "ECU MCU", "name": "TI", "test_temp_c": 125, "test_hours": 1000, "sample_size": 1900, "failures": 0,
      "unit_price_usd": 10.0, "op_temp_c": 55}
GD = {"slot": "Gate driver", "name": "GD", "test_temp_c": 125, "test_hours": 1000, "sample_size": 231, "failures": 1,
      "unit_price_usd": 5.0, "op_temp_c": 85}
RECALL = {"k": 10, "model_year_fleet": 100_000, "cost_per_vehicle": 520.0}


def test_hours_equal_to_the_mission_change_nothing():
    a = select([TI, GD], None, mission_hours=T, recall=RECALL)
    b = select([{**TI, "hours_powered": T}, {**GD, "hours_powered": T}], None, mission_hours=T, recall=RECALL)
    num = a.candidates.select_dtypes("number").columns
    pd.testing.assert_frame_equal(a.candidates[num], b.candidates[num])
    numc = a.combinations.select_dtypes("number").columns
    pd.testing.assert_frame_equal(a.combinations[numc], b.combinations[numc])
    assert (a.candidates["duty"] == 1).all() and (a.candidates["hours_powered"] == T).all()


def test_known_answer_half_the_mission():
    # TI MCU at 55 C: 4.70 FIT per powered hour (known answer). Powered 1,460 h of 2,920 h: at the vehicle level
    # 2.35 FIT; R(mission) = exp(-4.70e-9 x 1,460); warranty failures per 1,000 = 1,000 (1 - exp(-4.70e-9 x 1,460))
    full = select([TI], None, mission_hours=T).candidates.iloc[0]
    half = select([{**TI, "hours_powered": 1460}], None, mission_hours=T).candidates.iloc[0]
    lam = full["fit_estimate"] / 1e9
    assert full["fit_estimate"] == pytest.approx(4.70, abs=0.005)
    assert half["fit_estimate"] == full["fit_estimate"] and half["mttf_hours_estimate"] == full["mttf_hours_estimate"]
    assert half["fit_per_vehicle_estimate"] == pytest.approx(full["fit_estimate"] / 2, rel=1e-12)
    assert half["r_mission_estimate"] == pytest.approx(math.exp(-lam * 1460), rel=1e-12)
    assert half["warranty_failures_estimate"] == pytest.approx(1000 * (1 - math.exp(-lam * 1460)), rel=1e-12)
    assert half["r_mission_lower_bound"] == pytest.approx(math.exp(-full["fit_upper_one_sided"] / 1e9 * 1460), rel=1e-12)
    # the preview shows the same numbers
    pv = part_preview({**TI, "manufacturer": "TI", "hours_powered": 1460})
    assert pv["r_mission_estimate"] == pytest.approx(half["r_mission_estimate"], rel=1e-12)
    assert pv["hours_powered"] == 1460
    assert pv["status"] == "used" and not pv["reasons"]          # a known column: no "not recognized" note


def test_system_sums_the_hour_weighted_rates():
    # series: lambda_sys = lambda_1 t_1 / T + lambda_2 t_2 / T; R_sys = exp(-lambda_sys T)
    s = select([{**TI, "hours_powered": 4000}, {**GD, "hours_powered": 1000}], None, mission_hours=T)
    c = s.candidates.set_index("name")
    lam_sys = c.loc["TI", "fit_estimate"] / 1e9 * 4000 / T + c.loc["GD", "fit_estimate"] / 1e9 * 1000 / T
    row = s.combinations.iloc[0]
    assert row["system_fit_estimate"] == pytest.approx(lam_sys * 1e9, rel=1e-12)
    assert row["system_r_mission_estimate"] == pytest.approx(math.exp(-lam_sys * T), rel=1e-12)
    # twice the mission doubles the vehicle-level rate, as two parts per vehicle do
    two = select([{**GD, "hours_powered": 2 * T}], None, mission_hours=T).combinations.iloc[0]
    pair = select([{**GD, "qty_per_vehicle": 2}], None, mission_hours=T).combinations.iloc[0]
    assert two["system_r_mission_estimate"] == pytest.approx(pair["system_r_mission_estimate"], rel=1e-12)
    assert two["system_r_lower_bound"] == pytest.approx(pair["system_r_lower_bound"], rel=1e-12)


def test_degenerate_and_bad_hours():
    # a very short powered time: the part barely matters, R(mission) close to 1, never above 1
    tiny = select([{**GD, "hours_powered": 1e-6}], None, mission_hours=T).candidates.iloc[0]
    assert 1 - 1e-9 < tiny["r_mission_estimate"] <= 1
    # zero or negative hours are refused with the reason; the other parts still run
    s = select([TI, {**GD, "hours_powered": 0}, {**GD, "name": "GD2", "hours_powered": -5}], None, mission_hours=T)
    rep = s.input_report.set_index("name")
    assert rep.loc["GD", "status"] == "excluded" and "hours powered 0 must be positive" in rep.loc["GD", "reasons"]
    assert rep.loc["GD2", "status"] == "excluded" and list(s.candidates["name"]) == ["TI"]
    # two candidates of one slot powered for different hours: a note, and the comparison follows the vehicle rate
    s = select([GD, {**GD, "name": "GD-long", "hours_powered": 2 * T}], None, mission_hours=T)
    assert any("powered for different hours" in w for w in s.warnings)
    c = s.candidates.set_index("name")
    assert c.loc["GD-long", "fit_per_vehicle_estimate"] == pytest.approx(2 * c.loc["GD", "fit_per_vehicle_estimate"])
    assert np.isfinite(s.combinations["system_fit_estimate"]).all()

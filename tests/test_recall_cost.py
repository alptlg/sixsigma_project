# test_recall_cost.py
# Repair cost (A28) and expected recall cost (E30-E31, A18-A19) in the simulator's total cost
# (functions/candidates.py select(recall=...), functions/scenarios.py system_scenarios()).

import math

import numpy as np
import pytest
from scipy.stats import poisson

from functions.candidates import DEFAULT_RECALL, REPAIR_COST_USD, select
from functions.finance import recall_risk
from functions.scenarios import system_scenarios

T = 2920.0
TI = {"slot": "ECU MCU", "name": "TI", "test_temp_c": 125, "test_hours": 1000, "sample_size": 1900, "failures": 0,
      "unit_price_usd": 10.0}
# a weak part: 6 failures in 77 x 1,000 h at 125 C, used at 125 C (AF = 1): lambda = 6 / 77,000 h
WEAK = {"slot": "Gate driver", "name": "WEAK", "test_temp_c": 125, "test_hours": 1000, "sample_size": 77,
        "failures": 6, "unit_price_usd": 5.0, "op_temp_c": 125}
RECALL = {"k": 10, "model_year_fleet": 100_000, "cost_per_vehicle": 520.0}


def test_repair_cost_is_the_built_up_dealer_claim():
    # A28: 1.5 h x $146 + $300 module = $519, rounded to $520; the recall repairs a vehicle at the same cost
    assert REPAIR_COST_USD == 520 and abs(1.5 * 146 + 300 - REPAIR_COST_USD) <= 1
    assert DEFAULT_RECALL == {"k": 10, "model_year_fleet": 100_000, "cost_per_vehicle": REPAIR_COST_USD}


def test_known_answer_by_hand():
    # Known answer: WEAK at its test temperature, lambda = 6 / 77,000 per h. Field failures in a model year of
    # 100,000 vehicles over 2,920 h: mu = 1e5 (1 - exp(-lambda t)); P(recall) = P(Poisson(mu) >= 10);
    # Warranty: 1,000 (1 - exp(-lambda t)) x $520. Recall cost per 1,000 vehicles = P x 1,000 x (1 - F) x $520: the
    # vehicles already repaired under warranty (share F) are not repaired again (overlap fix, 2026-12-12).
    sel = select([WEAK], None, mission_hours=T, replacement_cost=520.0, recall=RECALL)
    row = sel.candidates.iloc[0]
    lam = 6 / 77_000
    f = 1 - math.exp(-lam * T)
    mu = 1e5 * f
    p = poisson.sf(9, mu)
    assert row["recall_field_failures_estimate"] == pytest.approx(mu, rel=1e-12)
    assert row["recall_probability_estimate"] == pytest.approx(p, rel=1e-12)
    assert p == pytest.approx(1.0, abs=1e-12)                       # thousands of failures: a recall is certain
    assert row["recall_cost_estimate"] == pytest.approx(p * 1000 * (1 - f) * 520, rel=1e-12)
    assert row["warranty_cost_estimate"] == pytest.approx(1000 * f * 520, rel=1e-12)
    assert row["total_cost_estimate"] == pytest.approx(1000 * 5.0 + 1000 * f * 520 + p * 1000 * (1 - f) * 520,
                                                       rel=1e-12)
    # a certain recall (P = 1, one part per vehicle): every vehicle is repaired exactly once, 1,000 x $520
    assert row["warranty_cost_estimate"] + row["recall_cost_estimate"] == pytest.approx(1000 * 520, rel=1e-12)


def test_no_repair_twice_degenerate():
    # Degenerate case: a part so weak that every vehicle has failed within the warranty (F = 1). The warranty
    # repairs every vehicle, so a recall (certain) adds nothing: recall cost 0, warranty + recall = N x $520
    awful = {**WEAK, "name": "AWFUL", "sample_size": 7, "test_hours": 10, "failures": 6}   # 6 / 70 per h
    row = select([awful], None, mission_hours=T, replacement_cost=520.0, recall=RECALL).candidates.iloc[0]
    assert row["recall_probability_estimate"] == pytest.approx(1.0)
    assert row["recall_cost_estimate"] == pytest.approx(0.0, abs=1e-6)
    assert row["warranty_cost_estimate"] == pytest.approx(1000 * 520, rel=1e-9)


def test_scenario_recall_cost_matches_finance_recall_risk():
    # Cross-check with the tested E30-E31 code (functions/finance.py): the same mu and P per part type; its
    # cost is for the whole model year, ours per 1,000 vehicles
    sel = select([TI, WEAK], 55, mission_hours=T, replacement_cost=520.0, recall=RECALL)
    combo = sel.combinations.iloc[0]
    for case in ("estimate", "lower", "upper"):
        rr = recall_risk(sel, ["TI", "WEAK"], 10, 520.0, 100_000, case=case)
        assert combo[f"recall_cost_{case}"] == pytest.approx(rr["expected_recall_cost"] * 1000 / 100_000, rel=1e-10)
        assert combo[f"p_any_recall_{case}"] == pytest.approx(rr["p_any_recall"], rel=1e-10)
        assert combo[f"expected_recalls_{case}"] == pytest.approx(sum(x["p_recall"] for x in rr["parts"]), rel=1e-10)
        # the recall skips vehicles already repaired under warranty, so it costs at most expected recalls x N x C
        assert combo[f"recall_cost_{case}"] <= combo[f"expected_recalls_{case}"] * 1000 * 520 * (1 + 1e-12)
        assert combo[f"total_cost_{case}"] == pytest.approx(
            combo["purchase_cost"] + combo[f"warranty_cost_{case}"] + combo[f"recall_cost_{case}"], rel=1e-12)


def test_degenerate_cases():
    base = select([TI, WEAK], 55, mission_hours=T)
    # recall not asked for: no recall columns and the total is purchase + warranty, as before
    assert "recall_cost_estimate" not in base.candidates and "recall_cost_estimate" not in base.combinations
    c = base.combinations.iloc[0]
    assert c["total_cost_estimate"] == pytest.approx(c["purchase_cost"] + c["warranty_cost_estimate"], rel=1e-12)
    # recall at $0 per vehicle: P is still computed, the cost is 0, the total is unchanged
    free = select([TI, WEAK], 55, mission_hours=T, recall={**RECALL, "cost_per_vehicle": 0})
    assert free.combinations.iloc[0]["recall_cost_estimate"] == 0
    assert free.combinations.iloc[0]["total_cost_estimate"] == pytest.approx(c["total_cost_estimate"], rel=1e-12)
    # a very good part (zero failures, large test, 55 C): a recall is practically impossible
    ti = select([TI], 55, mission_hours=T, recall=RECALL).candidates.iloc[0]
    assert ti["recall_probability_estimate"] < 1e-5 and ti["recall_probability_lower"] <= ti["recall_probability_upper"]
    # the recall chance does not depend on the reporting fleet; its cost scales with it
    a = select([WEAK], None, mission_hours=T, fleet_size=1000, recall=RECALL).candidates.iloc[0]
    b = select([WEAK], None, mission_hours=T, fleet_size=2000, recall=RECALL).candidates.iloc[0]
    assert a["recall_probability_estimate"] == b["recall_probability_estimate"]
    assert b["recall_cost_estimate"] == pytest.approx(2 * a["recall_cost_estimate"], rel=1e-12)
    # bad settings are refused
    for bad in ({"k": 0}, {"k": 2.5}, {"model_year_fleet": 0}, {"cost_per_vehicle": -1}):
        with pytest.raises(ValueError):
            select([TI], 55, recall={**RECALL, **bad})


def test_dashboard_uses_repair_cost_and_recall_by_default():
    parts = [{**TI, "manufacturer": "TI", "op_temp_c": 55}, {**WEAK, "manufacturer": "W"}]
    for p in parts:
        p.pop("name")
    out = system_scenarios(parts)
    s = out["selection"].settings
    assert s["replacement_cost"] == REPAIR_COST_USD and s["recall"] == DEFAULT_RECALL and s["fleet_size"] == 1000
    q = out["scenarios"].iloc[0]
    assert q["total_cost_estimate"] == pytest.approx(
        q["purchase_cost"] + q["warranty_cost_estimate"] + q["recall_cost_estimate"], rel=1e-12)
    assert q["recall_cost_estimate"] > 100_000                    # the weak part makes a recall near certain
    # recall=None (or a user repair cost) is respected
    plain = system_scenarios(parts, recall=None, replacement_cost=5.0)["scenarios"].iloc[0]
    assert "recall_cost_estimate" not in plain and plain["warranty_cost_estimate"] < q["warranty_cost_estimate"]
    assert np.isfinite(out["recommended"]["recall_cost"]["upper"]) if out["recommended"] else True

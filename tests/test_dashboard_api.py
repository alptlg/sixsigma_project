# test_dashboard_api.py
# The dashboard API (dashboard/api/app.py) returns exactly the simulator's numbers (dashboard/phases.md,
# phase 3): every route is checked against a direct call to functions/, plus the TI known answer and bad input.

import json
import math

import pandas as pd
import pytest
from fastapi.testclient import TestClient

from dashboard.api.app import app
from dashboard.api.make_mock import example_system
from functions.candidates import library_candidate
from functions.hypothetical import SUPPLIER_NAMES
from functions.library import SLOTS
from functions.scenarios import part_preview, system_scenarios

client = TestClient(app)
TI_MCU = "F280049CPZQR"


def _finite_json(obj):
    """every number in a response is finite (JSON has no NaN / inf)"""
    text = json.dumps(obj, allow_nan=False)
    return text is not None


def test_health_and_library():
    assert client.get("/api/health").json()["status"] == "ok"
    lib = client.get("/api/library").json()
    assert [s["slot"] for s in lib["slots"]] == list(SLOTS)
    mcu = lib["slots"][0]["prefill"]
    ti = library_candidate(TI_MCU)
    assert mcu["part"] == TI_MCU and mcu["manufacturer"] == "Texas Instruments"
    for k in ("test_temp_c", "test_hours", "sample_size", "failures"):
        assert mcu[k] == ti[k]
    assert lib["defaults"] == {"mission_hours": 2920, "target_r": 0.999}
    assert _finite_json(lib)


def test_preview_ti_known_answer():
    # Known answer: TI C2000 at 55 C, Ea 0.7: estimate 0.693 / D = 4.70 FIT; equals part_preview()
    lib = client.get("/api/library").json()
    part = {k: v for k, v in lib["slots"][0]["prefill"].items() if k not in ("part", "price_source")}
    part["slot"] = "ECU MCU"
    got = client.post("/api/preview", json={"part": part, "system": {"mission_hours": 2920, "target_r": 0.999}})
    assert got.status_code == 200
    p = got.json()
    assert p["status"] == "used"
    assert p["fit_estimate"] == pytest.approx(4.70, abs=0.005)
    direct = part_preview(part)
    for k in ("fit_estimate", "fit_lower", "fit_upper", "fit_upper_one_sided", "r_mission_lower_bound"):
        assert p[k] == pytest.approx(direct[k], rel=1e-12)


def test_preview_without_manufacturer_and_with_bad_values():
    base = {"slot": "Gate driver", "op_temp_c": 85, "test_temp_c": 125, "test_hours": 1000,
            "sample_size": 87285, "failures": 0}
    assert client.post("/api/preview", json={"part": base}).json()["status"] == "used"
    bad = client.post("/api/preview", json={"part": {**base, "failures": 90000}}).json()
    assert bad["status"] == "excluded" and "exceed the sample size" in bad["reasons"]


def test_evaluate_matches_system_scenarios():
    lib = client.get("/api/library").json()
    parts, arrangement = example_system(lib)
    body = {"system": {"mission_hours": 2920, "target_r": 0.999}, "slots": arrangement, "parts": parts}
    got = client.post("/api/evaluate", json=body)
    assert got.status_code == 200
    e = got.json()
    direct = system_scenarios(parts, 2920, 0.999, arrangement)
    assert e["n_scenarios"] == direct["n_scenarios"] == 3
    assert e["recommended"]["system_r"]["lower_bound_95"] == pytest.approx(
        direct["recommended"]["system_r"]["lower_bound_95"], rel=1e-12)
    assert e["recommended"]["total_cost"]["estimate"] == pytest.approx(
        direct["recommended"]["total_cost"]["estimate"], rel=1e-12)
    d = direct["scenarios"]
    for rec, (_, row) in zip(e["scenarios"], d.iterrows()):
        assert rec["combination"] == row["combination"]
        assert rec["system_r_lower_bound"] == pytest.approx(row["system_r_lower_bound"], rel=1e-12)
        assert rec["total_cost_estimate"] == pytest.approx(row["total_cost_estimate"], rel=1e-12)
    assert e["settings"]["arrangement"] == arrangement
    assert [b["arrangement"] for b in e["circuits"][0]["blocks"]][1:3] == ["parallel", "parallel"]
    # R over hours starts at 1 and ends where the table says at the mission
    c = e["curves"][0]
    assert c["r_estimate"][0] == 1.0
    assert c["r_estimate"][20] == pytest.approx(e["scenarios"][0]["system_r_mission_estimate"], rel=1e-12)
    assert _finite_json(e)


def test_evaluate_reports_bad_parts_and_refuses_bad_requests():
    good = {"slot": "ECU MCU", "manufacturer": "A", "op_temp_c": 55, "test_temp_c": 125, "test_hours": 1000,
            "sample_size": 1900, "failures": 0}
    blank = {**good, "manufacturer": "B", "failures": None}
    e = client.post("/api/evaluate", json={"parts": [good, blank]}).json()
    status = {r["name"]: r["status"] for r in e["input_report"]}
    assert status == {"A [ECU MCU]": "used", "B [ECU MCU]": "excluded"}
    assert e["n_scenarios"] == 1
    # nothing usable: the reasons come back instead of results
    none = client.post("/api/evaluate", json={"parts": [blank]}).json()
    assert "no usable candidate" in none["error"] and none["input_report"][0]["status"] == "excluded"
    # malformed requests are refused before the simulator
    assert client.post("/api/evaluate", json={"parts": []}).status_code == 422
    assert client.post("/api/evaluate", json={"parts": [good], "slots": {"ECU MCU": "sideways"}}).status_code == 422
    assert client.post("/api/evaluate", json={"parts": [{**good, "colour": "red"}]}).status_code == 422
    assert client.post("/api/evaluate", json={"parts": [good], "system": {"target_r": 1.5}}).status_code == 422


def test_figures_draw_in_both_themes_from_the_same_tables():
    from dashboard.api.serialize import figure_tables
    lib = client.get("/api/library").json()
    parts, arrangement = example_system(lib)
    body = {"system": {"mission_hours": 2920, "target_r": 0.999}, "slots": arrangement, "parts": parts}
    for theme, surface in (("dark", "#26292d"), ("light", "#ffffff")):
        f = client.post("/api/figures", json={**body, "theme": theme})
        assert f.status_code == 200
        f = f.json()
        assert f["theme"] == theme
        for k in ("rates_svg", "heatmap_svg", "cost_svg"):
            assert f[k].lstrip().startswith("<?xml") and "<svg" in f[k] and surface in f[k]
    # the figures draw select()'s numbers: each heatmap cell is the part's FIT per vehicle, the System column
    # is the scenario's system FIT and pass/fail, and the cost points are the table's total costs
    cand, (heat, columns), sc, s = figure_tables(parts, 2920, 0.999, arrangement)
    e = client.post("/api/evaluate", json=body).json()
    assert columns == ["MCU", "AFE", "Isolator", "Temp. sensor", "Gate driver", "Current sensor", "System"]
    assert len(heat) == len(e["scenarios"]) * len(columns)          # 3 scenarios x 7 columns
    fit = cand.set_index("name")["fit_per_vehicle_estimate"]
    for rec in e["scenarios"]:
        rows = heat[heat["scenario"] == rec["scenario"]].set_index("column")
        assert rows.loc["MCU", "fit"] == pytest.approx(fit[rec["parts"]["ECU MCU"]], rel=1e-12)
        assert rows.loc["System", "fit"] == pytest.approx(rec["system_fit_estimate"], rel=1e-12)
        assert rows.loc["System", "meets"] == rec["meets_target_at_confidence"]
    assert heat["row"].iloc[0] == "#1 rec."
    assert sc["total_cost_estimate"].tolist() == pytest.approx([r["total_cost_estimate"] for r in e["scenarios"]], rel=1e-12)
    assert len(cand) == len(parts)
    # nothing usable: the reason, no figures; a theme that does not exist is refused
    blank = {**parts[0], "failures": None}
    assert "no usable candidate" in client.post("/api/figures", json={"parts": [blank]}).json()["error"]
    assert client.post("/api/figures", json={**body, "theme": "neon"}).status_code == 422


def test_heatmap_rows_are_capped_and_names_shortened():
    # Degenerate cases: 4,096 scenarios draw only the first 30 rows; supplier names fit a cell
    from dashboard.api.serialize import MAX_HEAT_ROWS, examples_payload, figure_tables, short_maker
    ex = {x["id"]: x for x in examples_payload()["examples"]}
    _, (heat, columns), sc, _ = figure_tables(ex["ti_hyp"]["parts"])
    assert len(sc) == 4096 and heat["scenario"].nunique() == MAX_HEAT_ROWS == 30
    assert heat["scenario"].drop_duplicates().tolist() == sc["scenario"].head(30).tolist()
    assert [short_maker(m) for m in ("Maker Corp B", "Veltrix Micro", "Texas Instruments", "Analog Devices", "Acme")] ==         ["Mak. B", "VM", "TI", "AD", "Acme"]
    # one scenario (all TI): one row, still drawn
    _, (one, _), sc1, _ = figure_tables(ex["all_ti"]["parts"])
    assert len(sc1) == 1 and one["scenario"].nunique() == 1


def test_example_systems_give_the_readme_numbers():
    # dashboard/README.md Section 4: each example loads through the API and gives the stated numbers
    ex = {e["id"]: e for e in client.get("/api/examples").json()["examples"]}
    assert list(ex) == ["small", "all_ti", "ti_hyp", "trade_off", "input_check", "zero_failures", "tied", "premium",
                        "hot_climate", "activation_energy"]
    got = {}
    for k, e in ex.items():
        if k in SCIENCE_DEMOS:
            continue
        body = {"system": e["system"], "slots": e["arrangement"], "parts": e["parts"]}
        r = client.post("/api/evaluate", json=body)
        assert r.status_code == 200
        got[k] = r.json()
    assert [(got[k]["n_scenarios"], got[k]["n_meeting_target"]) for k in got] == [(3, 3), (1, 1), (4096, 2954), (24, 12), (4, 0)]
    assert len(got["ti_hyp"]["scenarios"]) == 200
    for k, lb, cost in (("small", 0.9999338, 62348), ("all_ti", 0.9999198, 64541), ("ti_hyp", 0.9999290, 46308),
                         ("trade_off", 0.9998104, 60384)):
        q = got[k]["recommended"]
        assert q["system_r"]["lower_bound_95"] == pytest.approx(lb, abs=5e-8)
        assert q["total_cost"]["estimate"] == pytest.approx(cost, abs=1)
    assert got["input_check"]["recommended"] is None
    status = [r["status"] for r in got["input_check"]["input_report"]]
    assert status.count("used") == 1 and status.count("used with warning") == 6
    # the trade-off demo: all 24 scenarios fit the heatmap, and its costs fall in three recall bands
    from dashboard.api.serialize import MAX_HEAT_ROWS, figure_tables
    _, (heat, _), sc, _ = figure_tables(ex["trade_off"]["parts"])
    assert heat["scenario"].nunique() == len(sc) == 24 <= MAX_HEAT_ROWS
    assert sorted(sc["expected_recalls_estimate"].round().unique()) == [0, 1, 2]
    assert sc.loc[sc["recommended"], "expected_recalls_estimate"].round().iloc[0] == 0
    # illustrative hours powered (A29): the battery-side parts run 5,840 h, the MCU and gate driver the mission
    hours = {p["slot"]: p.get("hours_powered") for p in ex["trade_off"]["parts"]}
    assert hours == {"ECU MCU": None, "BMS AFE": 5840, "Digital isolator": 5840, "Temperature sensor": 5840,
                     "Gate driver": None, "Current sensor": 5840}
    # every made-up supplier in the example data uses one of the three made-up company names
    assert all(p["manufacturer"] == "Texas Instruments" or p["manufacturer"] in SUPPLIER_NAMES.values()
               for k in ("ti_hyp", "trade_off") for p in ex[k]["parts"])


SCIENCE_DEMOS = ("zero_failures", "tied", "premium", "hot_climate", "activation_energy")


def test_science_demos_show_the_statistical_point_they_claim():
    # Each demo is one ECU MCU slot of made-up suppliers (generated data). What it claims is what the model says.
    ex = {e["id"]: e for e in client.get("/api/examples").json()["examples"]}

    def run(k):
        e = ex[k]
        r = client.post("/api/evaluate", json={"system": e["system"], "slots": e["arrangement"], "parts": e["parts"]})
        assert r.status_code == 200
        return {s["parts"]["ECU MCU"].split(" [")[0]: s for s in r.json()["scenarios"]}, r.json()

    # 1. 0 failures everywhere: the estimate says nothing, the 95% bound needs a big enough test (A25 warns on n=30)
    sc, body = run("zero_failures")
    meets = {name.split("(")[-1].rstrip(")"): s["meets_target_at_confidence"] for name, s in sc.items()}
    assert meets == {"n=30": False, "n=77": False, "n=300": True, "n=1900": True}
    assert body["recommended"] is not None and sc["Halvern Systems (n=1900)"]["recommended"]
    # 2. tied: 0 vs 2 failures cannot be separated, so the cheaper one (2 failures) is recommended
    sc, _ = run("tied")
    assert sc["Norvane Devices"]["recommended"] and not sc["Veltrix Micro"]["recommended"]
    assert sc["Veltrix Micro"]["warranty_failures_estimate"] < sc["Norvane Devices"]["warranty_failures_estimate"]
    assert sc["Quillon Semi"]["total_cost_estimate"] > 10 * sc["Norvane Devices"]["total_cost_estimate"]
    # 3. premium vs budget: the budget part misses the target and its total cost is far higher
    sc, _ = run("premium")
    assert sc["Veltrix Micro (premium)"]["recommended"]
    assert sc["Quillon Semi (budget)"]["meets_target_at_confidence"] is False
    assert sc["Quillon Semi (budget)"]["total_cost_estimate"] > 10 * sc["Veltrix Micro (premium)"]["total_cost_estimate"]
    assert sc["Quillon Semi (budget)"]["purchase_cost"] < sc["Veltrix Micro (premium)"]["purchase_cost"]
    # 4. same test data, rising use temperature: passes at 35, 55, 85 C, misses at 105 and 125 C
    sc, _ = run("hot_climate")
    by_temp = {int(name.split(", ")[1].split(" ")[0]): s for name, s in sc.items()}
    assert {t: s["meets_target_at_confidence"] for t, s in by_temp.items()} == {35: True, 55: True, 85: True,
                                                                                 105: False, 125: False}
    assert [by_temp[t]["system_fit_estimate"] for t in (35, 55, 85, 105, 125)] == sorted(
        by_temp[t]["system_fit_estimate"] for t in (35, 55, 85, 105, 125))
    # 5. same test data, assumed Ea: 0.5 eV misses the target, 0.7 and 0.9 meet it
    sc, _ = run("activation_energy")
    by_ea = {name.split("Ea ")[1].split(" ")[0]: s["meets_target_at_confidence"] for name, s in sc.items()}
    assert by_ea == {"0.5": False, "0.7": True, "0.9": True}
    # every row says it is generated, and only made-up company names appear
    for k in SCIENCE_DEMOS:
        assert all(any(n in p["manufacturer"] for n in (*SUPPLIER_NAMES.values(), "Halvern Systems")) for p in ex[k]["parts"])


def test_a_server_error_is_logged_with_the_request(monkeypatch, caplog):
    # Degenerate case: the drawing code fails. The API answers a short 500 and writes the error, the lines of
    # code and the request to the error log (dashboard/api/errors.log), so the failure can be reproduced.
    import dashboard.api.app as api

    def broken(*a, **k):
        raise ZeroDivisionError("planted failure")
    monkeypatch.setattr(api, "figures_payload", broken)
    monkeypatch.setattr(api.log, "handlers", [])       # keep the planted error out of the real errors.log
    lib = client.get("/api/library").json()
    parts, arrangement = example_system(lib)
    with caplog.at_level("ERROR", logger="taser_ev.api"):
        r = client.post("/api/figures", json={"slots": arrangement, "parts": parts, "theme": "light"})
    assert r.status_code == 500 and "errors.log" in r.json()["detail"]
    rec = [x for x in caplog.records if x.name == "taser_ev.api"][-1]
    assert "/api/figures failed" in rec.getMessage() and '"theme":"light"' in rec.getMessage()
    assert rec.exc_info[0] is ZeroDivisionError
    # a request the API can answer is not logged
    caplog.clear()
    with caplog.at_level("ERROR", logger="taser_ev.api"):
        assert client.get("/api/health").status_code == 200
    assert not caplog.records

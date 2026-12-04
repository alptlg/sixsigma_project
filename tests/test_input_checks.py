# test_input_checks.py
# The input check (functions/input_checks.py; ROADMAP Section 5b, A25; docs/model_changes.md C9): every entry
# is checked before any calculation, problems are reported all at once, unusable entries are excluded with the
# reason, and the rest still run. A blank is never filled with a guess.

import pandas as pd
import pytest

from functions.candidates import select
from functions.input_checks import EXCLUDED, USED, WARNED, check_candidates
from functions.interface import read_candidates, summary_text

GD = "Gate driver"


def raw(name, n=1000, f=0, slot=GD, **kw):
    return {"slot": slot, "name": name, "test_temp_c": 125, "test_hours": 1000, "sample_size": n,
            "failures": f, **kw}


def status(entries):
    _, rep = check_candidates(entries)
    return rep.set_index("name")[["status", "reasons"]]


def test_clean_entries_pass_unchanged():
    # Known answer: TI C2000 test data with its published 6.19 FIT (55 C, 60%): ours is 6.21, so no flag
    s = status([raw("C2000", n=1900, fit=6.19, ref_temp_c=55, conf_level=0.6, ea_ev=0.7)])
    assert s.loc["C2000", "status"] == USED and s.loc["C2000", "reasons"] == ""


def test_example_files_are_clean():
    for f in ("data/examples/ti_and_hypothetical.csv", "data/examples/hypothetical_suppliers.csv"):
        _, rep = check_candidates(read_candidates(f))
        assert (rep["status"] == USED).all(), rep[rep["status"] != USED]


def test_blank_failures_never_assumed_zero():
    # Degenerate: blank failures and nothing else -> excluded; with a published FIT -> the FIT is used instead
    s = status([raw("blank", f=None), raw("blank+fit", f=None, fit=2.0, ref_temp_c=55, conf_level=0.6)])
    assert s.loc["blank", "status"] == EXCLUDED and "failures blank" in s.loc["blank", "reasons"]
    assert s.loc["blank+fit", "status"] == WARNED
    assert "test data not used (failures blank" in s.loc["blank+fit", "reasons"]
    sel = select([raw("blank", f=None), raw("ok")], 55, 2920)
    assert list(sel.candidates["name"]) == ["ok"]            # the run continues without the blank entry


def test_reported_differently_flagged():
    # Known answer: the LTC6811-1 row: 37,101 devices x 1,000 h at 125 C, 0 failures vs its published 33.95 FIT
    # (55 C, 60%): our FIT is 0.318, 107x apart -> "reported differently"; test data used by default
    e = raw("LTC6811-1", n=37101, fit=33.95, ref_temp_c=55, conf_level=0.6, ea_ev=0.7)
    s = status([e])
    assert s.loc["LTC6811-1", "status"] == WARNED
    assert "reported differently: published 34 FIT vs 0.318 FIT" in s.loc["LTC6811-1", "reasons"]
    assert "107x apart" in s.loc["LTC6811-1", "reasons"]
    used, _ = check_candidates([e])
    assert used[0]["sample_size"] == 37101                    # test data is the basis
    # basis = published: the report's value is used, and its 60% bound at 55 C is the published FIT (E15)
    pub = select([{**e, "basis": "published"}], 55, 2920).candidates.iloc[0]
    assert pub["evidence"] == "report FIT" and pub["fit_upper_60"] == pytest.approx(33.95, rel=1e-9)


def test_fit_and_mttf_contradiction_flagged():
    s = status([{"slot": GD, "name": "x", "test_temp_c": 125, "fit": 33.95, "mttf_hours": 6.07e9,
                 "ref_temp_c": 55, "conf_level": 0.6}])
    assert s.loc["x", "status"] == WARNED and "disagree" in s.loc["x", "reasons"]


def test_every_problem_reported_and_rest_runs():
    entries = [raw("typo", slot="Gate drivr"), raw("neg", f=-1), raw("toomany", n=10, f=11),
               raw("text", n="abc"), raw("qty", qty_per_vehicle=1.5), raw("price", unit_price_usd=-2),
               raw("cl", fit=1, conf_level=150), {"slot": GD, "name": "nodata", "test_temp_c": 125},
               raw("basis", basis="datasheet"), raw("good"), raw("good"), {"slot": GD, "test_temp_c": 125, "fit": 1},
               {"slot": GD, "name": "notemp", "fit": 1}]
    used, rep = check_candidates(entries)
    assert [u["name"] for u in used] == ["good"]
    ex = rep[rep["status"] == EXCLUDED]
    assert len(ex) == len(entries) - 1
    text = " | ".join(ex["reasons"])
    for reason in ("slot 'Gate drivr' not recognized", "failures -1 must be a whole number",
                   "failures 11 exceed the sample size", "sample_size is not a number", "quantity per vehicle 1.5",
                   "unit price is negative", "confidence level 150", "no test data", "basis must be",
                   "duplicate of an earlier entry", "no name", "test temperature blank"):
        assert reason in text, reason


def test_notes_that_do_not_exclude():
    s = status([raw("pct", fit=6.19, ref_temp_c=55, conf_level=60, n=1900, ea_ev=0.7),
                raw("odd", ea_ev=2.5, unit_price_usd=0, colour="red")])
    assert s.loc["pct", "status"] == WARNED and "read as 60%" in s.loc["pct", "reasons"]
    assert "reported differently" not in s.loc["pct", "reasons"]     # 60 read as 60%, so it still reproduces
    odd = s.loc["odd", "reasons"]
    assert "Ea 2.5 eV is unusual" in odd and "unit price is 0" in odd and "'colour' not recognized" in odd


def test_test_groups_checked():
    good = {"slot": GD, "name": "g", "test_temp_c": 125, "groups": [
        {"test_temp_c": 125, "test_hours": 1000, "sample_size": 77, "failures": 0},
        {"test_temp_c": 150, "test_hours": 1000, "sample_size": 77, "failures": None}]}
    s = status([good])
    assert s.loc["g", "status"] == EXCLUDED and "test group 2: failures blank" in s.loc["g", "reasons"]


def test_nothing_usable_stops_with_all_reasons():
    with pytest.raises(ValueError, match="no usable candidate") as e:
        select([raw("a", f=None), raw("b", slot="Wiper")], 55, 2920)
    assert "failures blank" in str(e.value) and "slot 'Wiper' not recognized" in str(e.value)
    with pytest.raises(ValueError):
        check_candidates([])


def test_summary_shows_input_check():
    sel = select([raw("a", f=None), raw("b"), raw("c", n=37101, fit=33.95, ref_temp_c=55, conf_level=0.6)], 55, 2920)
    text = summary_text(sel)
    assert "INPUT CHECK: 2 of 3 entries used, 1 excluded" in text
    assert "EXCLUDED entry 1 (a, Gate driver): failures blank" in text
    assert "Warning  entry 3 (c, Gate driver): reported differently" in text
    assert isinstance(sel.input_report, pd.DataFrame) and len(sel.input_report) == 3


def test_report_form_with_failures_is_clean():
    # A report summary normally states its failures with the FIT: no test hours or sample size is not a problem
    s = status([{"slot": GD, "name": "r", "test_temp_c": 125, "failures": 0, "fit": 0.2, "ref_temp_c": 55,
                 "conf_level": 0.6, "ea_ev": 0.7}])
    assert s.loc["r", "status"] == USED


def test_real_reference_rows_are_flagged():
    # The real Renesas / ADI rows with their published FITs (code/05_make_input_check_demo.py): the check finds
    # by itself what the team found by hand (ROADMAP Section 14); TI reproduces and passes clean
    _, rep = check_candidates(read_candidates("data/examples/input_check_demo.csv"))
    s = rep.set_index("name")
    assert s.loc["F280049CPZQR", "status"] == USED
    for part, ratio in (("R7F7010183AFP-C", "13913x"), ("LTC6811-1", "107x"), ("ADuM141E", "45x"), ("ADuM4135", "30x")):
        assert s.loc[part, "status"] == WARNED and f"reported differently" in s.loc[part, "reasons"]
        assert ratio in s.loc[part, "reasons"]
    assert "disagree 206x" in s.loc["LTC6811-1", "reasons"]                    # FIT vs MTBF
    assert "failures blank" in s.loc["ISL78714ANZ-T", "reasons"]
    assert "sample size blank" in s.loc["MAX31730", "reasons"]

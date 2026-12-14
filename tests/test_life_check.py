# test_life_check.py
# C4: the life-model check (functions/life_check.py). Known answers: each row is exactly what select() gives
# for that model; the TI C2000 alone reproduces the A1 numbers. Degenerate cases: one candidate per slot can't
# change the pick; nothing meeting the target under any model counts as the same (empty) pick.

import pytest

from functions.candidates import select
from functions.life_check import LIFE_CHECK_MODELS, life_model_check

MISSION = 2920


def raw(name, n, slot="Gate driver", t_test=125, hours=1000, f=0):
    return {"slot": slot, "name": name, "test_temp_c": t_test, "test_hours": hours, "sample_size": n, "failures": f}


# two slots, two candidates each: a big short test and a small long hot test (the C4 "wrong reason" case)
CANDS = [raw("GD-big", 87285), raw("GD-small-hot", 231, t_test=150),
         raw("CS-a", 6973, slot="Current sensor"), raw("CS-b", 2000, slot="Current sensor", f=1)]


def test_models_and_order():
    # A16 shapes, the exponential first (the reference)
    assert [m[0] for m in LIFE_CHECK_MODELS] == ["exponential", "weibull", "lognormal", "weibull", "lognormal"]
    assert [m[1] for m in LIFE_CHECK_MODELS] == [None, pytest.approx(0.8), 1.5, pytest.approx(2.4), 0.5]
    with pytest.raises(ValueError):
        life_model_check(CANDS, 55, models=LIFE_CHECK_MODELS[1:], mission_hours=MISSION)


def test_each_row_is_select():
    # known answer: every row equals select() run directly with that model
    chk = life_model_check(CANDS, 55, mission_hours=MISSION)
    assert len(chk) == 5 and chk.loc[0, "same_recommended"]
    for (model, shape, _), (_, row) in zip(LIFE_CHECK_MODELS, chk.iterrows()):
        rec = select(CANDS, 55, mission_hours=MISSION, life_model=model, shape=shape).picks["recommended"]
        assert row["system_fit_estimate"] == pytest.approx(rec["system_fit_estimate"])
        assert row["system_fit_95_max"] == pytest.approx(rec["system_fit_upper_one_sided"])
        assert row["recommended"] == f"{rec['Gate driver']} + {rec['Current sensor']}" or \
               row["recommended"] == f"{rec['Current sensor']} + {rec['Gate driver']}"


def test_ti_c2000_known_answer():
    # A1 / model_changes C4: TI C2000 (n 1,900, 125 C, 1,000 h, 0 failures) at 55 C over 2,920 h gives
    # 4.7 FIT (exponential), 9.1 (Weibull 0.8), 0.0045 (lognormal 1.5), ~5e-18 (lognormal 0.5)
    chk = life_model_check([raw("C2000", 1900, slot="ECU MCU")], 55, mission_hours=MISSION).set_index("life_model")
    fits = list(chk["system_fit_estimate"])
    assert fits[0] == pytest.approx(4.70, abs=0.01)
    assert fits[1] == pytest.approx(9.06, abs=0.01)
    assert fits[2] == pytest.approx(0.0045, abs=0.0001)
    assert 1e-18 < fits[4] < 1e-17


def test_one_candidate_per_slot_never_changes():
    # degenerate: with one candidate per slot there is only one combination, so the pick can't change
    chk = life_model_check([raw("only-gd", 5000), raw("only-cs", 5000, slot="Current sensor")], 55,
                           mission_hours=MISSION)
    assert chk["same_recommended"].all() and chk["same_most_reliable"].all()
    assert (chk["n_combinations"] == 1).all()
    assert (chk["slots_same_recommended"] == 2).all() and (chk["n_slots"] == 2).all()


def test_test_equal_to_mission_all_models_agree():
    # known answer (E24-E26): every model passes through the test point, so a test run at the use temperature
    # (AF = 1) for exactly the mission gives the same mission FIT under every shape: H(mission) = mu / n
    chk = life_model_check([raw("p", 100000, t_test=55, hours=MISSION, f=2)], 55, mission_hours=MISSION)
    assert chk["system_fit_estimate"].notna().all()
    assert chk["system_fit_estimate"].tolist() == pytest.approx([chk.loc[0, "system_fit_estimate"]] * 5, rel=1e-6)


def test_nothing_meets_target_is_same_empty_pick():
    # degenerate: half the devices failed within one mission-length test at use temperature, so no model can
    # meet R >= 0.999; no recommendation under any model, and None == None counts as the same pick
    bad = [raw("bad-a", 100, t_test=55, hours=MISSION, f=50), raw("bad-b", 100, t_test=55, hours=MISSION, f=40)]
    chk = life_model_check(bad, 55, mission_hours=MISSION)
    assert chk["recommended"].isna().all() and chk["same_recommended"].all()
    assert (chk["n_meeting_target"] == 0).all()

# test_hypothetical.py
# Tests for the hypothetical-supplier generator (functions/hypothetical.py; ROADMAP Section 4b, A21-A22,
# E32-E33; docs/model_changes.md C5).

import numpy as np
import pytest

from functions.arrhenius import accel_factor
from functions.candidates import library_candidate, select
from functions.hypothetical import (DESIGNS, SPREAD, SUPPLIER_NAMES, anchors, hypothetical_suppliers, pick_three,
                                    population)
from functions.interface import CANDIDATE_COLUMNS
from functions.library import SLOTS, load_library


def test_anchor_is_ti_estimate():
    # Known answer: TI C2000 (1,900 devices, 1,000 h, 125 C, 0 failures) at 55 C, Ea 0.7:
    # estimate = -ln(0.5) / (n t AF) * 1e9
    a = anchors()
    af = accel_factor(55, 125, 0.7)
    assert a["ECU MCU"][1] == pytest.approx(np.log(2) / (1900 * 1000 * af) * 1e9, rel=1e-9)
    assert a["ECU MCU"][1] == pytest.approx(4.70, abs=0.01)
    assert set(a) == set(SLOTS)


def test_population_follows_its_curve():
    # E32: ln FIT_true ~ Normal(ln anchor, s); E33: failures are Poisson with the expected count
    pop = population(1.0, np.random.default_rng(1), size=40_000)
    ln = np.log(pop["fit_true"])
    assert ln.median() == pytest.approx(0.0, abs=0.03)
    assert ln.std() == pytest.approx(SPREAD, rel=0.02)
    assert np.mean(np.abs(ln) <= np.log(10)) == pytest.approx(0.95, abs=0.01)   # 95% within 10x
    assert pop["failures"].sum() == pytest.approx(pop["expected_failures"].sum(), rel=0.05)
    shares = pop["design"].value_counts(normalize=True)
    for _, d in DESIGNS.iterrows():
        assert shares[d["design"]] == pytest.approx(d["weight"], abs=0.01)
    pooled = pop[pop["design"] == "pooled family data"]["sample_size"]
    assert pooled.between(1_000, 100_000).all()
    assert (pop.loc[pop["design"] != "pooled family data", "sample_size"] == 231).all()


def test_degenerate_population():
    # Spread 0: every supplier has the anchor's FIT exactly; a zero anchor is refused
    pop = population(2.5, np.random.default_rng(2), size=500, spread=0)
    assert np.allclose(pop["fit_true"], 2.5)
    with pytest.raises(ValueError):
        population(0, np.random.default_rng(2))


def test_three_picks_one_per_third():
    rng = np.random.default_rng(3)
    pop = population(1.0, rng, size=3_000)
    picks = pick_three(pop, rng)
    assert sorted(picks["third"]) == [1, 2, 3]
    assert sorted(picks["letter"]) == ["A", "B", "C"]
    assert picks.sort_values("third")["fit_true"].is_monotonic_increasing


def test_hypothetical_suppliers_reproducible_and_labelled():
    c1, t1 = hypothetical_suppliers()
    c2, _ = hypothetical_suppliers()
    assert c1.equals(c2)                                      # fixed seed 5300
    assert len(c1) == 18 and (c1.groupby("slot").size() == 3).all()
    assert c1["supplier"].isin(SUPPLIER_NAMES.values()).all()   # made-up company names, not real ones
    assert c1["source"].str.contains("HYPOTHETICAL").all()
    assert "fit_true" not in c1.columns                        # the truth is not a simulator input
    assert set(c1.columns) - {"source"} <= set(CANDIDATE_COLUMNS)
    assert (t1.groupby("slot")["third"].apply(sorted).apply(list) == [[1, 2, 3]] * 6).all()


def test_supplier_identical_to_ti_reproduces_ti():
    # Degenerate known truth: a supplier with TI's design and a true FIT of 0 sees no failures, so the
    # simulator gives it exactly TI's result
    lib = load_library(usable_only=True, model_only=True)
    ti = library_candidate("F280049CPZQR", lib)
    pop = population(1e-12, np.random.default_rng(4), size=1000)
    assert pop["failures"].sum() == 0
    twin = {**ti, "name": "twin", "supplier": "Hypothetical twin"}
    out = select([ti, twin], 55, 2920).candidates.set_index("name")["fit_estimate"]
    assert out["twin"] == pytest.approx(out["F280049CPZQR"], rel=1e-12)


def test_hypothetical_suppliers_run_in_the_simulator():
    cands, _ = hypothetical_suppliers()
    sel = select(cands.to_dict("records"), 55, 2920)
    assert len(sel.candidates) == 18
    assert sel.candidates["fit_estimate"].gt(0).all()


def test_true_fit_moves_with_temperature():
    # Known answer: at 55 C the truth is unchanged; at 125 C it is multiplied by AF(55 -> 125) (E2)
    from functions.hypothetical import true_fit_at
    assert true_fit_at(2.0, 55) == pytest.approx(2.0, rel=1e-12)
    assert true_fit_at(2.0, 125) == pytest.approx(2.0 * accel_factor(55, 125, 0.7), rel=1e-12)


def test_hypothetical_prices_inside_slot_range():
    from functions.candidates import load_prices
    c, t = hypothetical_suppliers()
    assert "fit_true_55c" in t.columns and "fit_true" not in t.columns
    p = load_prices()
    for slot, g in c.groupby("slot"):
        parts = p[(p["slot"] == slot) & (p["kind"] == "part")]["unit_price_usd"]
        if len(parts) >= 2:
            assert g["unit_price_usd"].between(parts.min(), parts.max()).all()
        else:   # A24: 0.75-1.25 x the slot average when Sheet2 has fewer than two part prices
            avg = p[(p["slot"] == slot) & (p["kind"] == "slot average")]["unit_price_usd"].iloc[0]
            assert g["unit_price_usd"].between(0.75 * avg, 1.25 * avg).all()

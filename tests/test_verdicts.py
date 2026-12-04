# test_verdicts.py
# Step 7 (functions/verdicts.py, ROADMAP E34-E35, A23; docs/model_changes.md C8): the simulator says a
# candidate is better only when its failures show it, and recommends the cheapest combination that meets
# the target among those no other combination significantly beats.

import numpy as np
import pytest
from scipy import stats

from functions.candidates import select
from functions.verdicts import better_matrix, combination_better, slot_verdicts, tiers


def raw(name, n, f=0, slot="Gate driver", price=5.0, temp=125):
    return {"slot": slot, "name": name, "test_temp_c": temp, "test_hours": 1000, "sample_size": n,
            "failures": f, "ea_ev": 0.7, "unit_price_usd": price}


def test_better_matrix_known_answer():
    # Known answer: equal device-hours, 0 vs 6 failures. Under equal rates, 6 | 6 total ~ Binomial(6, 0.5):
    # p = 0.5^6 = 0.0156 < 0.05, so the zero-failure candidate is significantly better
    m = better_matrix([0, 6], [1e9, 1e9])
    assert m[0, 1] and not m[1, 0]
    assert 0.5 ** 6 == pytest.approx(stats.binom.sf(5, 6, 0.5))
    # 0 vs 4 failures: p = 0.0625, not significant
    assert not better_matrix([0, 4], [1e9, 1e9]).any()


def test_zero_failures_everywhere_is_a_tie():
    # Degenerate: no failures at all carry no evidence, whatever the test sizes (the C5 isolator case)
    tier, text, better = slot_verdicts(["A", "B", "C"], [0, 0, 0], [5.1e9, 3.0e9, 6.0e7])
    assert list(tier) == [1, 1, 1] and not better.any()
    assert all(t.startswith("not enough test data") for t in text)


def test_tiers_order_and_text():
    # A (0 failures) and B (1) are both far better than C (40) with equal device-hours; A vs B not separable
    tier, text, better = slot_verdicts(["A", "B", "C"], [0, 1, 40], [1e9, 1e9, 1e9])
    assert list(tier) == [1, 1, 2]
    assert text[2] == "significantly less reliable than A, B"
    assert text[0].startswith("tied for most reliable")
    assert list(tiers(np.zeros((1, 1), dtype=bool))) == [1]


def test_combination_better():
    names = ["A", "B", "C"]
    better = {"s1": (names, better_matrix([0, 1, 40], [1e9] * 3)), "s2": (["x", "y"], np.zeros((2, 2), bool))}
    assert combination_better({"s1": "A", "s2": "x"}, {"s1": "C", "s2": "y"}, better)
    assert not combination_better({"s1": "A", "s2": "x"}, {"s1": "B", "s2": "y"}, better)   # tied everywhere
    assert not combination_better({"s1": "C", "s2": "x"}, {"s1": "A", "s2": "x"}, better)


def test_recommended_is_cheapest_untied_not_lowest_estimate():
    # A has the lowest estimate (biggest test) but costs more; B is tied with it (both zero failures), so the
    # cheaper B is recommended. C has many failures: significantly worse, never recommended even if cheapest.
    cands = [raw("A", 100_000, price=9.0), raw("B", 231, price=4.0), raw("C", 100_000, f=40, price=1.0)]
    sel = select(cands, 55, 2920)
    t = sel.candidates.set_index("name")
    assert t.loc["C", "reliability_tier"] == 2 and t.loc["A", "reliability_tier"] == 1
    assert sel.picks["most_reliable"]["combination"] == "A"
    assert sel.picks["recommended"]["combination"] == "B"
    gap = sel.picks["recommended_vs_most_reliable"]
    assert gap["most_reliable_significantly_better"] is False and gap["only_top_tier"]
    assert gap["cost_difference"] == pytest.approx(-5.0 * 1000, rel=1e-3)


def test_no_recommendation_when_nothing_meets_target():
    sel = select([raw("tiny", 2)], 55, 2920)
    assert sel.picks["recommended"] is None and sel.picks["recommended_vs_most_reliable"] is None


def test_summary_shows_recommendation_and_verdicts():
    from functions.interface import summary_text
    text = summary_text(select([raw("A", 100_000, price=9.0), raw("B", 231, price=4.0)], 55, 2920))
    assert text.index("RECOMMENDED COMBINATION") < text.index("OTHER VIEWS")
    assert "all 2 tied: the tests cannot separate them, so cost decides" in text

# life_check.py
# C4 (A1, A16, E24-E26): the life-model check shown in the final report. The exponential (A1) is the model
# that picks suppliers. A zero-failure test fixes only the expected failures; the lognormal and Weibull also
# need a shape, which can't be estimated from it, so the shapes are assumed (A16, SEMATECH 2000). This runs
# the same select() under each shape and reports whether the recommended combination changes. No new
# statistics: every number comes from select() (E24-E26 do the fitting, n*H(t) summed = mu).

import pandas as pd

from functions.candidates import select
from functions.library import SLOTS
from functions.life_models import LOGNORMAL_SIGMA, WEIBULL_BETA

# (life_model, shape, label): the exponential first, it is the reference every other row is compared with
LIFE_CHECK_MODELS = [
    ("exponential", None, "Exponential (our model)"),
    ("weibull", WEIBULL_BETA["defects"], "Weibull, shape 0.8 (early failures)"),
    ("lognormal", LOGNORMAL_SIGMA["defects"], "Lognormal, spread 1.5 (defects)"),
    ("weibull", WEIBULL_BETA["wear-out"], "Weibull, shape 2.4 (wear-out)"),
    ("lognormal", LOGNORMAL_SIGMA["wear-out"], "Lognormal, spread 0.5 (wear-out)"),
]


def _parts(pick, slots):
    return None if pick is None else [str(pick[s]) for s in slots]


def _combo(pick, slots):
    return None if pick is None else " + ".join(str(pick[s]) for s in slots)


# life_model_check(): one row per life model, same candidates and settings (any select() keyword).
# recommended / most_reliable: the combination ("part + part + ..."), None if nothing meets the target;
# same_recommended / same_most_reliable: equal to the exponential row's.
def life_model_check(candidates, condition, models=LIFE_CHECK_MODELS, **select_kw):
    if models[0][0] != "exponential":
        raise ValueError("the first model must be the exponential (the reference)")
    rows = []
    for life_model, shape, label in models:
        sel = select(candidates, condition, life_model=life_model, shape=shape, **select_kw)
        present = set(sel.candidates["slot"].astype(str))
        slots = [s for s in SLOTS if s in present] + sorted(present - set(SLOTS))   # report slot order
        rec, most = sel.picks["recommended"], sel.picks["most_reliable"]
        rows.append({"model": label, "life_model": life_model, "shape": shape, "_rec_parts": _parts(rec, slots),
                     "recommended": _combo(rec, slots),
                     "system_fit_estimate": None if rec is None else rec["system_fit_estimate"],
                     "system_fit_95_max": None if rec is None else rec["system_fit_upper_one_sided"],
                     "most_reliable": _combo(most, slots),
                     "n_meeting_target": sel.picks["n_meeting_target"],
                     "n_combinations": sel.picks["n_combinations"]})
    out = pd.DataFrame(rows)
    # plain == so that "nothing meets the target" (None) under both models counts as the same pick
    out["same_recommended"] = [r == rows[0]["recommended"] for r in out["recommended"]]
    out["same_most_reliable"] = [r == rows[0]["most_reliable"] for r in out["most_reliable"]]
    # slots whose recommended supplier matches the exponential's (a change between tied suppliers is often
    # only a change in which of them is cheapest once the expected repair and recall cost shrink)
    ref = rows[0]["_rec_parts"]
    out["slots_same_recommended"] = [None if (r is None or ref is None) else sum(a == b for a, b in zip(r, ref))
                                     for r in out["_rec_parts"]]
    out["n_slots"] = None if ref is None else len(ref)
    return out.drop(columns="_rec_parts")

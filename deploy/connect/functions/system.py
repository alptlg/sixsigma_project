# system.py
# System reliability with series and parallel slots (ROADMAP A27, E37-E38; docs/model_changes.md C11).
# Each slot is marked "series" or "parallel": how that component is connected in the system circuit.
# The parallel slots form one parallel branch, which is in series with the series slots. Only the system
# reliability equation changes; each part's failure rate, bounds, quantity, warranty and cost do not.
#
# A slot's block is its q parts per vehicle, all needed (A10): R_s(t) = exp(-q_s lambda_s t), so a slot is
# given here by its block rate q_s * lambda_s.
#
# E37:  R_sys(t) = prod_{series s} R_s(t) * [1 - prod_{parallel p} (1 - R_p(t))]
#       (no parallel slots: the bracket is 1, so R_sys = exp(-sum q lambda t), the series system E8)
# E38:  equivalent system failure rate over a time t: lambda_eq(t) = -ln R_sys(t) / t, FIT_eq = lambda_eq 1e9.
#       It equals sum q lambda when every slot is in series. R_sys increases with every part's R, so the
#       parts' 95% maximum rates (E18) give the system's 95% lower bound (A13), as for a series system.

import numpy as np
from scipy.optimize import brentq

from functions.reliability import b_life, reliability, unreliability

ARRANGEMENTS = ("series", "parallel")


# system_reliability(): E37. series, parallel: lists of block rates q * lambda (per hour); t: hours,
# a number or an array. Every rate may also be an array of the same shape (e.g. Ea draws).
def system_reliability(series, parallel, t):
    t = np.asarray(t, dtype=float)
    lam_series = sum(series) if series else 0.0
    r = reliability(lam_series, t) * np.ones(np.broadcast(t, *series, *parallel).shape)   # E7-E8
    if parallel:
        all_fail = np.ones_like(r)
        for lam in parallel:
            all_fail = all_fail * -np.expm1(-np.asarray(lam, dtype=float) * t)
        r = r * (1 - all_fail)
    return r


# Sums of plain numbers use Python's sum() (compensated summation since Python 3.12), as the series code
# always has, so all-series results are bit-for-bit what they were before the parallel option.
# system_unreliability(): 1 - R_sys(t). For an all-series system computed as 1 - exp(-sum q lambda t) with
# expm1 (E7, as before the parallel option), so small probabilities keep their precision.
def system_unreliability(series, parallel, t):
    if not parallel:
        lam = sum(series) if series else 0.0
        return unreliability(lam, t)
    return 1 - system_reliability(series, parallel, t)


# equivalent_rate(): E38. -ln R_sys(t) / t, per hour. With every slot in series this is sum q lambda
# exactly; it is computed in that form then (no rounding through exp and log).
def equivalent_rate(series, parallel, t):
    if not parallel:
        return sum(series) if series else 0.0
    r = system_reliability(series, parallel, t)
    with np.errstate(divide="ignore"):
        return -np.log(r) / t


# system_b_life(): the time at which R_sys falls to 1 - p (B0.1 for p = 0.001). For an all-series system
# this is E9, -ln(1 - p) / sum q lambda; with a parallel branch it is solved numerically. inf if R_sys never
# falls that far (every rate 0).
def system_b_life(series, parallel, p=0.001):
    if not parallel:
        lam = float(sum(series)) if series else 0.0
        return float(b_life(lam, p)) if lam > 0 else np.inf                                # E9
    target = 1 - p
    f = lambda t: float(system_reliability(series, parallel, t)) - target
    hi = 1.0
    while f(hi) > 0:
        hi *= 10
        if hi > 1e40:
            return np.inf
    return brentq(f, 0.0, hi, xtol=1e-12 * hi, rtol=1e-12)


# split_by_arrangement(): the block rates of a scenario's slots, split into (series, parallel) lists.
# block_rates: {slot: q * lambda}; arrangement: {slot: "series" | "parallel"} (missing slots are series).
def split_by_arrangement(block_rates, arrangement=None):
    arrangement = arrangement or {}
    series = [v for s, v in block_rates.items() if arrangement.get(s, "series") == "series"]
    parallel = [v for s, v in block_rates.items() if arrangement.get(s, "series") == "parallel"]
    return series, parallel

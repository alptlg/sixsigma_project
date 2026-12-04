# verdicts.py
# Step 7 (docs/model_changes.md C8; ROADMAP E34-E35, A23): say only what the test data can show.
#
# The failure-rate estimate of a zero-failure test is 0.693 / D, so ranking by the estimate ranks
# candidates by how much they were tested, not by how reliable they are (C5: a truly excellent part
# tested on 231 devices was ranked last). So a candidate is called better or worse than another only when
# their failures show it:
#
#   E34 (slot tiers). For candidates i, j of one slot, the exact two-rate test (E21) of
#       H0: q_i lambda_i = q_j lambda_j  against  H1: q_j lambda_j > q_i lambda_i
#       on the per-vehicle rates (failures f, device-hours D / q at the user's condition). i is
#       "significantly more reliable" than j when the one-sided p < alpha = 0.05.
#       Tier 1 = the candidates no other candidate is significantly more reliable than; remove them and
#       repeat for tier 2, and so on. Candidates in one tier are tied: the tests cannot separate them.
#   E35 (vehicle level). A combination is significantly more reliable than another only if, in every slot
#       where they differ, its part is not significantly less reliable, and in at least one slot it is
#       significantly more reliable. A combination made of tier-1 parts is therefore never beaten.
#
# Recommended combination (A23): among the combinations that meet the target with 95% confidence and use
# only tier-1 parts, the one with the lowest estimated total cost (purchase + warranty). Reliability decides
# where the tests show a real difference; where they cannot, cost decides.

import numpy as np

from functions.significance import two_rate_test

ALPHA = 0.05


# better_matrix(): E34, better[i, j] is True when candidate i is significantly more reliable than j
# f: failures; d: device-hours per vehicle (D / q) at the user's condition
def better_matrix(f, d, alpha=ALPHA):
    n = len(f)
    better = np.zeros((n, n), dtype=bool)
    for i in range(n):
        for j in range(n):
            if i != j:
                better[i, j] = two_rate_test(int(f[i]), float(d[i]), int(f[j]), float(d[j]))["p_one_sided"] < alpha
    return better


# tiers(): E34, tier 1 = not significantly less reliable than any remaining candidate, then repeat
def tiers(better):
    n = better.shape[0]
    out = np.zeros(n, dtype=int)
    remaining, t = set(range(n)), 1
    while remaining:
        top = [j for j in remaining if not any(better[i, j] for i in remaining)]
        top = top or sorted(remaining)          # cannot happen for one-sided tests; guards a cycle
        for j in top:
            out[j] = t
        remaining -= set(top)
        t += 1
    return out


# slot_verdicts(): E34 for one slot. names, f, d (per vehicle) -> (tier per candidate, verdict text per
# candidate, better matrix)
def slot_verdicts(names, f, d, alpha=ALPHA):
    better = better_matrix(f, d, alpha)
    tier = tiers(better)
    n = len(names)
    text = []
    for i in range(n):
        beats = [names[j] for j in range(n) if better[i, j]]
        beaten_by = [names[j] for j in range(n) if better[j, i]]
        if n == 1:
            text.append("only candidate in this slot")
        elif tier[i] > 1:
            text.append("significantly less reliable than " + ", ".join(beaten_by))
        elif not beats:
            text.append("not enough test data to rank against the others")
        elif (tier == 1).sum() == 1:
            text.append("most reliable: significantly more reliable than " + ", ".join(beats))
        else:
            text.append("tied for most reliable; significantly more reliable than " + ", ".join(beats))
    return tier, text, better


# slot_summary(): one line per slot for the output
def slot_summary(names, tier, better):
    n = len(names)
    top = [names[i] for i in range(n) if tier[i] == 1]
    if n == 1:
        return "only candidate"
    if not better.any():
        return f"all {n} tied: the tests cannot separate them, so cost decides"
    if len(top) == 1:
        return f"{top[0]} is significantly more reliable than the rest"
    return f"{len(top)} tied for most reliable ({', '.join(top)}); the others are significantly less reliable"


# combination_better(): E35, True if combination a is significantly more reliable than combination b
# a, b: {slot: candidate name}; better: {slot: (names, better matrix)}
def combination_better(a, b, better):
    strictly = False
    for slot in a:
        if a[slot] == b[slot]:
            continue
        names, m = better[slot]
        i, j = names.index(a[slot]), names.index(b[slot])
        if m[j, i]:
            return False
        strictly = strictly or bool(m[i, j])
    return strictly

# hypothetical.py
# Hypothetical suppliers for the multi-supplier comparison (ROADMAP Section 4b, A20-A22, E32-E33;
# docs/model_changes.md C5). The real non-TI rows are reference only (A20), so the simulator's choice
# among many suppliers is shown with generated ones whose TRUE failure rate we set (a known truth).
#
# Method, per slot:
#   1. Anchor: the TI part's failure-rate estimate at the use temperature (E4 on its own test data,
#      Ea 0.7 eV): 0.693 / D for a zero-failure test.
#   2. Population (E32, A21): N synthetic suppliers whose true FIT is lognormal around the anchor:
#         ln FIT_true ~ Normal(ln anchor, s),  s = ln(10) / 1.96
#      so 95% of suppliers lie within 10 times better or worse than TI. This is the "curve" the
#      suppliers are drawn from.
#   3. Test design (A22): each supplier gets a realistic HTOL design: one AEC-Q100 qualification
#      (3 lots x 77 = 231 devices; 125 C / 1,000 h, 150 C / 1,000 h or 150 C / 408 h) or pooled family
#      data like TI's (1,000-100,000 devices, log-uniform, 125 C / 1,000 h).
#   4. Test result (E33): failures r ~ Poisson(lambda_true * n * t * AF(test -> use)), the constant-rate
#      model (A1) the truth is generated under; Ea 0.7 eV in truth and estimate.
#   5. Three suppliers per slot: one drawn at random from each third of the population sorted by true
#      FIT (better, similar, worse than TI; TI's anchor is the population median, in the middle third).
#      Their labels A, B, C are shuffled so the letter does not reveal the third.
#   6. Unit price (A24): uniform between the lowest and highest Sheet2 part price of the slot (a separate
#      random stream, so prices never change which suppliers are drawn); a slot with fewer than two Sheet2
#      part prices uses 0.75-1.25 times its Sheet2 average.
# The true FIT is stated at 55 C (fit_true_55c); true_fit_at() moves it to any condition with the same
# Arrhenius model (E2, E6) the simulator uses, so the known truth works at the user's temperature.
# Every supplier gets a made-up company name (SUPPLIER_NAMES, the same three in every slot; not real companies).
# The source column of every row still says generated, not real data. The true FIT is kept apart from the
# simulator's input.

import numpy as np
import pandas as pd

# Shown to users in place of "supplier A, B, C". Made up; check a name against real companies before changing it.
SUPPLIER_NAMES = {"A": "Veltrix Micro", "B": "Norvane Devices", "C": "Quillon Semi"}

from functions.arrhenius import EA_MODE, accel_factor, effective_af
from functions.candidates import load_prices
from functions.evidence import lambda_ci
from functions.library import SLOTS, load_library

SEED = 5300
USE_TEMP_C = 55                       # baseline use temperature (A7)
POP_SIZE = 10_000                     # suppliers per slot in the population
SPREAD = np.log(10) / 1.96            # A21: sd of ln FIT_true; 95% within 10x of the anchor
SLOT_CODE = {"ECU MCU": "MCU", "BMS AFE": "AFE", "Digital isolator": "ISO", "Temperature sensor": "TMP",
             "Gate driver": "GDR", "Current sensor": "CUR"}

# A22: realistic HTOL designs and how often each is drawn. AEC-Q100 (Rev J) Table 2, test B1: 3 lots x 77
# devices; Grade 1 at 125 C for 1,000 h (or 150 C for 408 h), Grade 0 at 150 C for 1,000 h. "pooled" is
# family data accumulated over many lots, like TI's (1,900-101,758 devices in our library).
DESIGNS = pd.DataFrame([
    ("AEC-Q100 Grade 1", 231, 125, 1000, 0.35),
    ("AEC-Q100 Grade 0", 231, 150, 1000, 0.15),
    ("AEC-Q100 Grade 1 (150 C, 408 h)", 231, 150, 408, 0.10),
    ("pooled family data", None, 125, 1000, 0.40),
], columns=["design", "sample_size", "test_temp_c", "test_hours", "weight"])
POOLED_RANGE = (1_000, 100_000)


# true_fit_at(): the true FIT at the user's condition (a temperature or a band), from the true FIT at 55 C.
# lambda(cond) = lambda(55 C) * AF(55 C -> T_ref) / AF_eff(cond -> T_ref), for any reference T_ref (E2, E6)
def true_fit_at(fit_true_55c, condition, ea=EA_MODE, t_ref_c=150):
    return np.asarray(fit_true_55c) * accel_factor(USE_TEMP_C, t_ref_c, ea) / effective_af(condition, t_ref_c, ea)


# hypothetical_prices(): step 6, one unit price per supplier (A24)
def hypothetical_prices(slot, size, rng, prices=None):
    prices = load_prices() if prices is None else prices
    rows = prices[prices["slot"] == slot]
    parts = rows.loc[rows["kind"] == "part", "unit_price_usd"].dropna()
    if len(parts) >= 2:
        lo, hi = parts.min(), parts.max()
    else:
        avg = float(rows.loc[rows["kind"] == "slot average", "unit_price_usd"].iloc[0])
        lo, hi = 0.75 * avg, 1.25 * avg
    return np.round(rng.uniform(lo, hi, size), 2)


# anchors(): step 1, the TI part's estimated FIT at the use temperature, one per slot (the median over a
# slot's TI parts; the 4 C2000 parts share one data set, A9). Returns {slot: (part, fit)}.
def anchors(library=None, t_use_c=USE_TEMP_C, ea=EA_MODE):
    lib = load_library(usable_only=True, model_only=True) if library is None else library
    out = {}
    for slot in SLOTS:
        rows = lib[lib["slot"] == slot]
        if rows.empty:
            raise ValueError(f"no TI model part in slot {slot!r}")
        d = rows["sample_size"] * rows["test_hours"] * accel_factor(t_use_c, rows["test_temp_c"], ea)
        fits = lambda_ci(rows["failures"].to_numpy(), d.to_numpy())["estimate"] * 1e9
        i = int(np.argsort(fits)[len(fits) // 2])
        out[slot] = (rows["part"].iloc[i], float(fits[i]))
    return out


# population(): steps 2-4 for one slot. One row per synthetic supplier: true FIT, test design, AF,
# expected and observed failures. spread = 0 gives every supplier the anchor's FIT (degenerate case).
def population(anchor_fit, rng, size=POP_SIZE, spread=SPREAD, t_use_c=USE_TEMP_C, test_scale=1, ea=EA_MODE):
    if anchor_fit <= 0:
        raise ValueError("anchor FIT must be positive")
    fit_true = np.exp(rng.normal(np.log(anchor_fit), spread, size))
    k = rng.choice(len(DESIGNS), size, p=DESIGNS["weight"] / DESIGNS["weight"].sum())
    des = DESIGNS.iloc[k].reset_index(drop=True)
    lo, hi = np.log(POOLED_RANGE)
    pooled = np.round(np.exp(rng.uniform(lo, hi, size)))
    n = np.round(des["sample_size"].astype(float).fillna(pd.Series(pooled)).to_numpy() * test_scale)
    af = accel_factor(t_use_c, des["test_temp_c"].to_numpy(), ea)
    expected = fit_true / 1e9 * n * des["test_hours"].to_numpy() * af
    return pd.DataFrame({"fit_true": fit_true, "design": des["design"], "sample_size": n.astype(int),
                         "test_temp_c": des["test_temp_c"], "test_hours": des["test_hours"], "af": af,
                         "expected_failures": expected, "failures": rng.poisson(expected)})


# pick_three(): step 5. One supplier at random from each third of the population by true FIT, with the
# letters A-C shuffled. Returns the 3 rows with a "third" column (1 = lowest true FIT).
def pick_three(pop, rng):
    third = pd.qcut(pop["fit_true"].rank(method="first"), 3, labels=[1, 2, 3]).astype(int)
    rows = [pop[third == t].sample(1, random_state=rng).assign(third=t) for t in (1, 2, 3)]
    out = pd.concat(rows, ignore_index=True)
    out["letter"] = rng.permutation(list("ABC"))
    return out


# hypothetical_suppliers(): the 3 suppliers of every slot. Returns (candidates, truth):
#   candidates: simulator input in the candidates-file format (no true values in it);
#   truth: the same suppliers with their true FIT, third, design and expected failures (evaluation only).
# test_scale multiplies every test's sample size (the evidence study, C6); 1 = realistic designs.
def hypothetical_suppliers(seed=SEED, size=POP_SIZE, spread=SPREAD, library=None, t_use_c=USE_TEMP_C, test_scale=1):
    rng = np.random.default_rng(seed)
    price_rng = np.random.default_rng([seed, 1])      # A24: a separate stream for prices
    cands, truth = [], []
    for slot, (ti_part, anchor) in anchors(library, t_use_c).items():
        picked = pick_three(population(anchor, rng, size, spread, t_use_c, test_scale), rng)
        picked = picked.sort_values("letter").reset_index(drop=True)
        picked["unit_price_usd"] = hypothetical_prices(slot, len(picked), price_rng)
        for _, r in picked.iterrows():
            name = f"HYP-{SLOT_CODE[slot]}-{r['letter']}"
            supplier = SUPPLIER_NAMES[r["letter"]]
            cands.append({"slot": slot, "name": name, "supplier": supplier, "test_temp_c": r["test_temp_c"],
                          "test_hours": r["test_hours"], "sample_size": r["sample_size"],
                          "failures": int(r["failures"]), "ea_ev": EA_MODE, "unit_price_usd": r["unit_price_usd"],
                          "source": f"HYPOTHETICAL, generated (seed {seed}): {r['design']}, price within the slot's "
                                    "Sheet2 range; not real data"})
            truth.append({"slot": slot, "name": name, "fit_true_55c": r["fit_true"], "third": r["third"],
                          "anchor_part": ti_part, "anchor_fit": anchor, "ratio_to_anchor": r["fit_true"] / anchor,
                          "design": r["design"], "expected_failures": r["expected_failures"],
                          "failures": int(r["failures"])})
    return pd.DataFrame(cands), pd.DataFrame(truth)

# input_checks.py
# Input check for the simulator (ROADMAP Section 5b, A25; docs/model_changes.md C9). Every candidate the
# user enters is checked BEFORE any calculation, and every problem is reported at once, one line per entry:
#   used                 the entry is simulated as given
#   used with warning    simulated, with a note the user should read (e.g. "reported differently")
#   excluded             not simulated, with the reason; the other entries still run
# Rules:
#   - A blank is never filled with a guess. Blank failures in raw test data exclude the test data (the
#     entry falls back to its published FIT / MTTF if it has one, else it is excluded).
#   - Test data and a published value that disagree by more than 2x at the same temperature and confidence
#     level are flagged "reported differently" (the ADI / RH850 lesson, Section 14). The test data is used
#     (the common basis) unless the entry sets basis = "published".
#   - A FIT and an MTTF that disagree by more than 2x are flagged (the LTC6811-1 lesson); the FIT is used.
#   - Unrecognized columns, a confidence level written as a percent, unusual Ea or temperature, and a zero
#     price are noted.

import numpy as np
import pandas as pd

from functions.arrhenius import accel_factor
from functions.evidence import lambda_bound

USED, WARNED, EXCLUDED = "used", "used with warning", "excluded"
MISMATCH = 2.0                   # A25: published vs calculated more than 2x apart -> "reported differently"
DEFAULT_CONF = 0.60              # A11: the supplier convention when a report gives no confidence level
EA_USUAL = (0.3, 1.5)            # eV; outside this an entered Ea is noted (JEDEC JEP122 mechanisms span ~0.3-1.4)
TEMP_USUAL = (25, 200)           # C; HTOL stress temperatures outside this are noted
NUMERIC = ("test_temp_c", "test_hours", "sample_size", "failures", "fit", "mttf_hours", "ref_temp_c",
           "conf_level", "ea_ev", "unit_price_usd", "qty_per_vehicle", "op_temp_c",   # op_temp_c: A26
           "hours_powered")                                                                  # A29
TEXT = ("slot", "name", "supplier", "basis", "source")
BASES = ("test data", "published")


def _blank(v):
    return v is None or (isinstance(v, float) and np.isnan(v)) or (isinstance(v, str) and not v.strip())


def _number(v):
    """float, None for a blank, or raises ValueError for text that is not a number"""
    if _blank(v):
        return None
    return float(str(v).replace(",", "").strip()) if isinstance(v, str) else float(v)


# check_entry(): all checks for one entry. Returns (cleaned entry or None, status, reasons)
def check_entry(c, default_ea, known_columns, slot_of):
    bad, notes = [], []
    unknown = [k for k, v in c.items() if k not in known_columns and not _blank(v)]
    if unknown:
        notes.append(f"column(s) {', '.join(map(repr, unknown))} not recognized, ignored")
    name = "" if _blank(c.get("name")) else str(c["name"]).strip()
    slot = slot_of(c.get("slot")) if not _blank(c.get("slot")) else None
    if not name:
        bad.append("no name")
    if slot is None:
        bad.append(f"slot {c.get('slot')!r} not recognized" if not _blank(c.get("slot")) else "slot blank")

    v = {}
    for k in NUMERIC:
        try:
            v[k] = _number(c.get(k))
        except (TypeError, ValueError):
            bad.append(f"{k} is not a number ({c.get(k)!r})")
            v[k] = None
    basis = "test data" if _blank(c.get("basis")) else str(c["basis"]).strip().lower()
    if basis not in BASES:
        bad.append(f"basis must be 'test data' or 'published', not {c.get('basis')!r}")

    # confidence level: a fraction; 1 < x <= 100 is read as a percent
    cl = v["conf_level"]
    if cl is not None:
        if 1 < cl <= 100:
            notes.append(f"confidence level {cl:g} read as {cl:g}%")
            cl = cl / 100
        if not 0 < cl < 1:
            bad.append(f"confidence level {v['conf_level']:g} must be between 0 and 1 (or 0-100%)")
    ea = v["ea_ev"]
    if ea is not None:
        if ea <= 0:
            bad.append(f"Ea {ea:g} eV must be positive")
        elif not EA_USUAL[0] <= ea <= EA_USUAL[1]:
            notes.append(f"Ea {ea:g} eV is unusual (most mechanisms are {EA_USUAL[0]}-{EA_USUAL[1]} eV)")
    op = v["op_temp_c"]                   # A26: the part's own operating temperature (absolute zero is impossible)
    if op is not None and op <= -273.15:
        bad.append(f"operating temperature {op:g} C is below absolute zero")
    price = v["unit_price_usd"]
    if price is not None and price < 0:
        bad.append("unit price is negative")
    elif price == 0:
        notes.append("unit price is 0")
    hp = v["hours_powered"]               # A29: hours powered over the mission
    if hp is not None and hp <= 0:
        bad.append(f"hours powered {hp:g} must be positive")
    q = v["qty_per_vehicle"]
    if q is not None and (q < 1 or q != int(q)):
        bad.append(f"quantity per vehicle {q:g} must be a whole number of at least 1")

    groups = c.get("groups")
    if groups:
        gbad = _check_groups(groups)
        bad += gbad
        raw_ok, raw_problem = not gbad, None
    else:
        raw_ok, raw_problem = _check_raw(v)
        t = v["test_temp_c"]
        if t is None:
            bad.append("test temperature blank")
        elif not TEMP_USUAL[0] <= t <= TEMP_USUAL[1]:
            notes.append(f"test temperature {t:g} C is unusual for a life test ({TEMP_USUAL[0]}-{TEMP_USUAL[1]} C)")
    fit_ok = v["fit"] is not None and v["fit"] > 0
    mttf_ok = v["mttf_hours"] is not None and v["mttf_hours"] > 0
    for k in ("fit", "mttf_hours"):
        if v[k] is not None and v[k] <= 0:
            bad.append(f"{k} must be positive")
    summary_ok = fit_ok or mttf_ok

    # FIT vs MTTF: both are the same rate, so they must agree (LTC6811-1: 33.95 FIT vs MTBF 6.07e9 h)
    if fit_ok and mttf_ok:
        implied = 1e9 / v["mttf_hours"]
        ratio = max(v["fit"], implied) / min(v["fit"], implied)
        if ratio > MISMATCH:
            notes.append(f"FIT {v['fit']:g} and MTTF {v['mttf_hours']:,.0f} h (= {implied:.3g} FIT) disagree "
                         f"{ratio:.0f}x; the FIT is taken as the published value")

    # which evidence the entry uses
    use = None
    if basis == "published":
        if summary_ok:
            use = "published"
        else:
            bad.append("basis is 'published' but no FIT or MTTF is given")
    elif raw_ok:
        use = "test data"
    elif summary_ok:
        use = "published"
        if raw_problem and raw_problem != "no test data":
            notes.append(f"test data not used ({raw_problem}); the published value is used")
    elif not bad:
        bad.append(raw_problem if raw_problem != "no test data" else
                   "no test data (hours + sample size + failures) and no FIT or MTTF")
    if raw_problem and raw_problem != "no test data" and use is None and raw_problem not in bad:
        bad.append(raw_problem)

    # test data vs the published value, at the published value's own temperature and confidence (E4, E15)
    if use is not None and raw_ok and summary_ok and not groups and v["test_temp_c"] is not None:
        e = ea if ea is not None and ea > 0 else default_ea
        ref = v["ref_temp_c"] if v["ref_temp_c"] is not None else v["test_temp_c"]
        level = cl if cl is not None and 0 < cl < 1 else DEFAULT_CONF
        d = v["sample_size"] * v["test_hours"] * accel_factor(ref, v["test_temp_c"], e)
        calc = float(lambda_bound(int(v["failures"]), d, level)) * 1e9
        pub = v["fit"] if fit_ok else 1e9 / v["mttf_hours"]
        ratio = max(pub, calc) / min(pub, calc)
        if ratio > MISMATCH:
            used = "the published value is used (basis = published)" if use == "published" else \
                "the test data is used (the common basis); set basis = published to use the report's value"
            notes.append(f"reported differently: published {pub:.3g} FIT vs {calc:.3g} FIT from its own test "
                         f"data at {ref:g} C and {level:.0%} ({ratio:.0f}x apart); check the report; {used}")

    if use == "published" and v["failures"] is None:
        notes.append("failures not given: 0 assumed to convert the published value (the least evidence, "
                     "so the widest bounds)")

    if bad:
        return None, EXCLUDED, bad + notes
    out = {k: c.get(k) for k in TEXT if not _blank(c.get(k))}
    out.update({"slot": slot, "name": name})
    out.update({k: x for k, x in v.items() if x is not None})
    if cl is not None:
        out["conf_level"] = cl
    if groups:
        out["groups"] = groups
    if use == "published":
        out.pop("test_hours", None)
        out.pop("sample_size", None)
    return out, (WARNED if notes else USED), notes


def _check_raw(v):
    """(usable, problem) for an entry's own raw test data"""
    given = [k for k in ("test_hours", "sample_size") if v[k] is not None]   # failures alone go with a report value
    if not given:
        return False, "no test data"
    if v["test_hours"] is None or v["sample_size"] is None:
        missing = [k.replace("_", " ") for k in ("test_hours", "sample_size") if v[k] is None]
        return False, f"{' and '.join(missing)} blank"
    if v["test_hours"] <= 0 or v["sample_size"] <= 0:
        return False, "test hours and sample size must be positive"
    f = v["failures"]
    if f is None:
        return False, "failures blank (never assumed to be 0)"
    if f < 0 or f != int(f):
        return False, f"failures {f:g} must be a whole number of at least 0"
    if f > v["sample_size"]:
        return False, f"failures {f:g} exceed the sample size {v['sample_size']:g}"
    return True, None


def _check_groups(groups):
    bad = []
    for i, g in enumerate(groups, start=1):
        try:
            gv = {k: _number(g.get(k)) for k in ("test_temp_c", "test_hours", "sample_size", "failures")}
        except (TypeError, ValueError):
            bad.append(f"test group {i}: a value is not a number")
            continue
        if gv["test_temp_c"] is None:
            bad.append(f"test group {i}: test temperature blank")
        ok, problem = _check_raw(gv)
        if not ok:
            bad.append(f"test group {i}: {problem}")
    return bad


# check_candidates(): the input check for a list of entries. Returns (usable entries, report), the report
# one row per entry: entry number, slot and name as entered, status, reasons. Duplicate (slot, name) entries
# after the first are excluded, and so is a name already used in another slot (select() keys its results by
# name, so names must be unique).
def check_candidates(candidates, default_ea=0.7):
    from functions.candidates import slot_of             # here: candidates.py imports this module
    from functions.interface import CANDIDATE_COLUMNS
    if not candidates:
        raise ValueError("enter at least one candidate")
    known = set(CANDIDATE_COLUMNS) | {"groups", "source", "basis"}
    usable, report, seen, slot_of_name = [], [], set(), {}
    for k, c in enumerate(candidates, start=1):
        out, status, reasons = check_entry(dict(c), default_ea, known, slot_of)
        if out is not None and (out["slot"], out["name"]) in seen:
            out, status, reasons = None, EXCLUDED, ["duplicate of an earlier entry with the same slot and name"]
        elif out is not None and out["name"] in slot_of_name:
            out, status, reasons = None, EXCLUDED, [f"name already used in {slot_of_name[out['name']]}; "
                                                    "names must be unique across slots"]
        if out is not None:
            seen.add((out["slot"], out["name"]))
            slot_of_name[out["name"]] = out["slot"]
            usable.append(out)
        report.append({"entry": k, "slot": c.get("slot"), "name": c.get("name"), "status": status,
                       "reasons": "; ".join(reasons)})
    return usable, pd.DataFrame(report)

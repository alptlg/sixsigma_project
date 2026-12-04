# 05_make_input_check_demo.py
# Write data/examples/input_check_demo.csv: real library rows entered as a user would, WITH each part's
# published FIT, so the input check (functions/input_checks.py, A25) can be shown on real data:
#   TI C2000         test data reproduces its 6.19 FIT                 -> used
#   Renesas RH850    test data vs 0.0011 FIT, ~14,000x apart           -> used with warning (reported differently)
#   ADI LTC6811-1    test data vs 33.95 FIT, 107x apart; MTBF disagrees -> used with warning
#   ADI ADuM141E / ADuM4135   30-45x apart                             -> used with warning
#   Renesas ISL78714 failures blank in the raw table                   -> published FIT used instead, warning
#   ADI MAX31730     sample size blank                                 -> published FIT used instead, warning
# Values come from data/components.csv and data/reference/published_fit.csv; nothing is invented.
# Run from the project root:  .venv/Scripts/python code/05_make_input_check_demo.py

import sys
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
sys.path.append(str(ROOT))
from functions.library import load_library  # noqa: E402

PARTS = ["F280049CPZQR", "R7F7010183AFP-C", "LTC6811-1", "ISL78714ANZ-T", "ADuM141E", "MAX31730", "ADuM4135"]
OUT = ROOT / "data" / "examples" / "input_check_demo.csv"

if __name__ == "__main__":
    lib = load_library().set_index("part")
    pub = pd.read_csv(ROOT / "data" / "reference" / "published_fit.csv").set_index("part")
    rows = []
    for p in PARTS:
        r, q = lib.loc[p], pub.loc[p]
        rows.append({"slot": r["slot"], "name": p, "supplier": r["supplier"], "test_temp_c": r["test_temp_c"],
                     "test_hours": r["test_hours"], "sample_size": r["sample_size"], "failures": r["failures"],
                     "fit": q["fit_published"], "mttf_hours": q["mtbf_published_h"],
                     "ref_temp_c": q["ref_temp_c"], "conf_level": q["ref_conf_level"], "ea_ev": r["ea_ev"],
                     "source": f"parameter_table.xlsx: test data and published FIT ({r['role']})"})
    pd.DataFrame(rows).to_csv(OUT, index=False)
    print(f"Wrote {OUT.relative_to(ROOT)}")

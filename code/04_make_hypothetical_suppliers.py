# 04_make_hypothetical_suppliers.py
# Generate the hypothetical suppliers (functions/hypothetical.py; ROADMAP Section 4b, A21-A22, E32-E33;
# docs/model_changes.md C5) and write them as simulator input files:
#   data/examples/hypothetical_suppliers.csv   3 hypothetical suppliers per slot (simulator input)
#   data/examples/ti_and_hypothetical.csv      the same plus one real TI part per slot (4 per slot)
#   data/reference/hypothetical_truth.csv      their TRUE FIT (for evaluation only, never an input)
# Then runs the simulator on the hypothetical suppliers and prints each one's true FIT next to the estimate.
# Run from the project root:  .venv/Scripts/python code/04_make_hypothetical_suppliers.py [--seed 5300]

import argparse
import sys
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
sys.path.append(str(ROOT))
from functions.candidates import library_candidate, select  # noqa: E402
from functions.hypothetical import SEED, hypothetical_suppliers  # noqa: E402
from functions.library import SLOTS, load_library  # noqa: E402

# One real TI part per slot (the C2000 family shares one data set, A9; F280049 is the known-answer part)
TI_PARTS = {"ECU MCU": "F280049CPZQR", "BMS AFE": "BQ79656PAPRQ1", "Digital isolator": "ISO7741QDWRQ1",
            "Temperature sensor": "TMP4719QDGSRQ1", "Gate driver": "UCC21750QDWRQ1",
            "Current sensor": "TMCS1101A4UQDRQ1"}
OUT = ROOT / "data" / "examples"
TRUTH = ROOT / "data" / "reference" / "hypothetical_truth.csv"


def ti_rows(lib):
    rows = []
    for slot in SLOTS:
        c = library_candidate(TI_PARTS[slot], lib)
        # the part's own Sheet2 price (A14); blank only where Sheet2 lists none (TMCS1101), then select() uses
        # the slot average. Fixed 2026-12-12: before, every TI row was blank and got the slot average.
        price = lib.set_index("part").loc[TI_PARTS[slot], "unit_price_usd"]
        rows.append({**c, "ea_ev": 0.7, "source": "parameter_table.xlsx (raw HTOL data, real TI part)",
                     "unit_price_usd": float(price) if pd.notna(price) else None})
    return pd.DataFrame(rows)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--seed", type=int, default=SEED)
    seed = ap.parse_args().seed

    cands, truth = hypothetical_suppliers(seed=seed)
    lib = load_library(usable_only=True, model_only=True)
    both = pd.concat([ti_rows(lib), cands], ignore_index=True)
    both["_order"] = both["slot"].map({s: i for i, s in enumerate(SLOTS)})
    both = both.sort_values("_order", kind="stable").drop(columns="_order")

    cands.to_csv(OUT / "hypothetical_suppliers.csv", index=False)
    both.to_csv(OUT / "ti_and_hypothetical.csv", index=False)
    truth.to_csv(TRUTH, index=False)
    for p in (OUT / "hypothetical_suppliers.csv", OUT / "ti_and_hypothetical.csv", TRUTH):
        print(f"Wrote {p.relative_to(ROOT)}")

    # The simulator's view (55 C, 2,920 h, the baseline) next to the truth it never sees
    sel = select(cands.to_dict("records"), 55, 2920).candidates.set_index("name")
    show = truth.set_index("name")[["slot", "fit_true_55c", "third", "design", "failures"]].join(
        sel[["fit_estimate", "fit_lower", "fit_upper"]])
    show["truth_inside_95"] = (show["fit_true_55c"] <= show["fit_upper"]) & (show["fit_lower"] <= show["fit_true_55c"])
    pd.set_option("display.width", 250)
    print(f"\nHypothetical suppliers (seed {seed}) at 55 C: true FIT vs the simulator's estimate and 97.5th pct")
    print(show.to_string(float_format=lambda v: f"{v:.3g}"))
    for slot, g in show.groupby("slot", sort=False):
        best_true, best_est = g["fit_true_55c"].idxmin(), g["fit_estimate"].idxmin()
        print(f"  {slot:20s} truly best {best_true}; simulator's estimate picks {best_est}")

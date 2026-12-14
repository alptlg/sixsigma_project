# case_study.py
# Inputs of the final-report case study, shared by the analysis/final_report scripts. Only calls functions/.
# Candidates: the TI parts (model data, A20) plus the hypothetical suppliers built around them
# (data/examples/ti_and_hypothetical.csv; hypothetical rows are labelled as generated, not real data).

import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.path.append(str(ROOT))
from functions.interface import read_candidates  # noqa: E402
from functions.reliability import DEFAULT_WARRANTY_HOURS  # noqa: E402

OUT = ROOT / "reports" / "final_report"
CANDIDATES_CSV = ROOT / "data" / "examples" / "ti_and_hypothetical.csv"

# Baseline setting (method item 6): 55 C, mission 2,920 h (A7), Ea 0.7 eV (A2), target R >= 0.999 (A13)
T_REF = 55
MISSION = DEFAULT_WARRANTY_HOURS
TARGET = 0.999
TARGET_FIT = -np.log(TARGET) / MISSION * 1e9      # the largest system FIT that meets the target (E17)

# A17 [ASSUMPTION, team decision 2026-11-17]: parts per vehicle per slot, 400 V pack and one inverter
QTY = {"ECU MCU": 1, "BMS AFE": 6, "Digital isolator": 2, "Temperature sensor": 2, "Gate driver": 6,
       "Current sensor": 3}


def candidates():
    return read_candidates(CANDIDATES_CSV)


# --- The final-report run (2026-12-12, C5): the dashboard's cost basis, so the report and the website agree.
# A28 [ASSUMPTION, sourced]: a warranty failure costs one $520 field repair; the expected recall cost (E30-E31;
# A18 trigger k = 10 field failures of one part type in a model year of 100,000 vehicles; $520 per recalled
# vehicle) is part of the total. Costs per 1,000 vehicles.
from functions.candidates import DEFAULT_RECALL, REPAIR_COST_USD, select  # noqa: E402

FLEET_REPORT = 1_000
BAND = (40, 105)                        # sensitivity: parts spread across 40-105 C (time spread evenly)
BATTERY_SIDE = ("BMS AFE", "Digital isolator", "Temperature sensor", "Current sensor")
CHARGING_HOURS = 2 * MISSION            # A29 [ILLUSTRATIVE]: mission + 1 h/day charging x 8 years = 5,840 h


def run(condition=T_REF, mission=MISSION, cands=None, qty=True, recall=DEFAULT_RECALL, ea=None,
        fleet_size=FLEET_REPORT, **kw):
    cands = candidates() if cands is None else cands
    if ea is not None:                  # sensitivity: every part at this Ea (each candidate carries its own, A2)
        cands = [{**c, "ea_ev": ea} for c in cands]
    return select(cands, condition, mission_hours=mission, target_r=TARGET, fleet_size=fleet_size,
                  replacement_cost=REPAIR_COST_USD, recall=recall, quantities=QTY if qty else None, **kw)


def with_charging(cands):
    """A29 sensitivity row: the battery-side parts are also powered while charging (illustrative)."""
    return [{**c, "hours_powered": CHARGING_HOURS} if c["slot"] in BATTERY_SIDE else c for c in cands]


def parts_of(row, slots=tuple(QTY)):
    return [row[s] for s in slots]

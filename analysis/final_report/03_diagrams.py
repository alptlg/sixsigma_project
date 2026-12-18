# 03_diagrams.py
# Final report diagrams (feedback C1-C3): SIPOC and process map of the product (how an EV semiconductor is
# qualified, selected and used, with TASER-EV at the selection step), the VOC tree, and the research process
# map brought up to the current model (Appendix). Content only, no results numbers; drawn in plots.py.
#   .venv/Scripts/python analysis/final_report/03_diagrams.py

import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.extend([str(HERE), str(HERE.parent), str(HERE.parent.parent)])
import plots  # noqa: E402

FIGURES = HERE.parent.parent / "reports" / "final_report" / "results" / "figures"


def main():
    FIGURES.mkdir(parents=True, exist_ok=True)
    plots.fr_fig_sipoc(FIGURES / "d1_sipoc.png")
    plots.fr_fig_process_map(FIGURES / "d2_process_map.png")
    plots.fr_fig_voc(FIGURES / "d3_voc_tree.png")
    plots.fr_fig_research_map(FIGURES / "dA_research_process_map.png")
    print("diagrams written to", FIGURES)


if __name__ == "__main__":
    main()

# make_mock.py
# Writes the front end's mock data (dashboard/web/src/mock/) from the real simulator, so the page shell
# (phase 2) shows the exact shapes and numbers the API will serve in phase 3.
# Run: .venv/Scripts/python -m dashboard.api.make_mock
#
# Mock results are for the small example system (serialize.example_system()); examples.json holds every
# example system for the "Load example" menu.

import json
from pathlib import Path


from dashboard.api.serialize import (evaluate_payload, example_system, examples_payload, figures_payload,  # noqa: F401
                                     library_payload, preview_payload)

OUT = Path(__file__).resolve().parents[1] / "web" / "src" / "mock"


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    lib = library_payload()
    parts, arrangement = example_system(lib)
    system = {"mission_hours": lib["defaults"]["mission_hours"], "target_r": lib["defaults"]["target_r"]}
    files = {
        "library.json": lib,
        "examples.json": examples_payload(lib),
        "evaluate.json": evaluate_payload(parts, system["mission_hours"], system["target_r"], arrangement),
        "figures_dark.json": figures_payload(parts, system["mission_hours"], system["target_r"], arrangement, mode="dark"),
        "figures_light.json": figures_payload(parts, system["mission_hours"], system["target_r"], arrangement, mode="light"),
        "preview.json": preview_payload(parts[0], system["mission_hours"], system["target_r"]),
    }
    for name, data in files.items():
        (OUT / name).write_text(json.dumps(data, indent=1, ensure_ascii=False), encoding="utf8")
        print("wrote", OUT / name)


if __name__ == "__main__":
    main()

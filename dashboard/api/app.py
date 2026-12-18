# app.py
# The dashboard API (dashboard/architecture.md Section 3). Routes only: every number comes from functions/
# through serialize.py. Interactive docs at http://127.0.0.1:8000/docs.
# Run: .venv/Scripts/python -m uvicorn dashboard.api.app:app --port 8000

import logging
import threading
from pathlib import Path

import matplotlib

matplotlib.use("Agg")             # no screen: figures are drawn to SVG text

from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from dashboard.api.export import export_file
from dashboard.api.schemas import EvaluateRequest, ExportRequest, FiguresRequest, PreviewRequest
from dashboard.api.serialize import (evaluate_payload, examples_payload, figures_payload, library_payload,
                                     preview_payload)

VERSION = "0.7.0"
app = FastAPI(title="TASER-EV reliability simulator API", version=VERSION,
              description="Supplier selection for EV electronics: Arrhenius acceleration, chi-square 95% bounds, "
                          "constant hazard, series and parallel slots (ROADMAP E1-E38).")

# Localhost only in v1: the Vite dev server on any local port may call the API
app.add_middleware(CORSMiddleware, allow_origin_regex=r"http://(localhost|127\.0\.0\.1)(:\d+)?",
                   allow_methods=["GET", "POST"], allow_headers=["Content-Type"], expose_headers=["Content-Disposition"])

_LIBRARY = None
_EXAMPLES = None
_DRAWING = threading.Lock()      # matplotlib is not thread-safe; routes run in a thread pool

# Error log: when a route fails, the time, the error with the lines of code it went through, and the request
# (parts and settings) go to dashboard/api/errors.log (not committed), so a failure can be reproduced. The
# page only gets a short message.
ERROR_LOG = Path(__file__).resolve().parent / "errors.log"
log = logging.getLogger("taser_ev.api")
if not log.handlers:
    _h = logging.FileHandler(ERROR_LOG, encoding="utf-8", delay=True)
    _h.setFormatter(logging.Formatter("%(asctime)s %(levelname)s %(message)s"))
    log.addHandler(_h)
    log.setLevel(logging.ERROR)


def _logged(route, req, run):
    """Runs a route; on any error writes it to the error log with the request and answers a short 500."""
    try:
        return run()
    except HTTPException:
        raise
    except Exception:
        log.exception("%s failed. Request: %s", route, req.model_dump_json() if req is not None else "-")
        raise HTTPException(500, detail=f"{route} failed on the server (details in dashboard/api/errors.log)")


def _parts(parts):
    return [p.model_dump(exclude_none=True) for p in parts]


@app.get("/api/health")
def health():
    return {"status": "ok", "version": VERSION}


@app.get("/api/library")
def library():
    """The six slots with the real TI part that prefills each slot's knobs, and the knob ranges."""
    global _LIBRARY
    if _LIBRARY is None:
        _LIBRARY = _logged("/api/library", None, library_payload)
    return _LIBRARY


@app.get("/api/examples")
def examples():
    """The example systems for the demo (PRD F15): small demo, all TI, TI + hypothetical, input-check demo."""
    global _EXAMPLES
    if _EXAMPLES is None:
        _EXAMPLES = _logged("/api/examples", None, lambda: examples_payload(library()))
    return _EXAMPLES


@app.post("/api/preview")
def preview(req: PreviewRequest):
    """One part's numbers at its own operating temperature, before it is submitted."""
    part = req.part.model_dump(exclude_none=True)
    if not part.get("manufacturer", "").strip():
        part["manufacturer"] = "this part"          # a name is required; the preview doesn't need the real one
    return _logged("/api/preview", req, lambda: preview_payload(part, req.system.mission_hours, req.system.target_r))


@app.post("/api/evaluate")
def evaluate(req: EvaluateRequest):
    """Every scenario for the submitted parts: input check, part table, ordered scenarios, top 3 circuits,
    the recommended scenario's quantities of interest, R over hours for the top 3."""
    s = req.system
    return _logged("/api/evaluate", req, lambda: evaluate_payload(
        _parts(req.parts), s.mission_hours, s.target_r, req.slots or None, s.fleet_size, s.replacement_cost))


@app.post("/api/figures")
def figures(req: FiguresRequest):
    """The three plotnine figures (analysis/plots.py dash_fig_*) as SVG text in the page's theme. A separate
    call from evaluate so the circuits appear at once and the figures follow."""
    s = req.system

    def draw():
        with _DRAWING:
            return figures_payload(_parts(req.parts), s.mission_hours, s.target_r, req.slots or None,
                                   s.fleet_size, s.replacement_cost, req.theme)
    return _logged("/api/figures", req, draw)


@app.post("/api/export")
def export(req: ExportRequest):
    """The results as an Excel workbook or a PDF with the sections the user ticked (recommendation, top 3
    scenario circuits, figures). Same numbers as /api/evaluate and /api/figures."""
    def run():
        try:
            with _DRAWING:
                data, media, name = export_file(_parts(req.parts), req.system.model_dump(), req.slots,
                                                req.format, req.sections)
        except ValueError as e:
            raise HTTPException(422, detail=str(e).split("\n")[0])
        return Response(data, media_type=media, headers={"Content-Disposition": f'attachment; filename="{name}"'})
    return _logged("/api/export", req, run)


# The built page (npm run build in dashboard/web) is served by this same app, so on Posit Connect the page and
# the API are one content item and share one address. Must stay last: the "/" mount only catches what no
# /api route answered. Without a build (development) the Vite server on port 5173 serves the page instead.
DIST = Path(__file__).resolve().parents[1] / "web" / "dist"
if DIST.is_dir():
    app.mount("/", StaticFiles(directory=DIST, html=True), name="site")
else:
    @app.get("/")
    def root():
        return {"message": "TASER-EV simulator API is running", "docs": "/docs", "dashboard": "http://localhost:5173"}

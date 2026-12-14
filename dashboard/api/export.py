# export.py
# The dashboard's "Export" (POST /api/export): the results for the submitted parts as an Excel workbook or a
# PDF, with the sections the user ticked: the recommendation, the top 3 scenario circuits, every scenario and
# the figures.
# No statistics here: every number comes from evaluate_payload() and the figures from analysis/plots.py, the
# same calls the page uses, so the file shows the numbers on the screen.

import io
from datetime import date

from dashboard.api.serialize import evaluate_payload, figure_tables

SECTIONS = ("recommendation", "circuits", "scenarios", "figures")
FIGURE_TITLES = [("rates", "(a) Failure rate of each part at its operating temperature"),
                 ("heatmap", "(b) Which part drives each scenario"),
                 ("cost", "(c) Reliability vs cost, every scenario")]


def _f(x, digits=4):
    return "" if x is None else f"{x:.{digits}g}"


def _money(x):
    return "" if x is None else f"${x:,.0f}"


def _r(x):
    return "" if x is None else f"{x:.6f}"


def _range(d, fmt=_f):
    """'estimate (2.5th-97.5th percentile)' from {estimate, lower, upper}."""
    return f"{fmt(d['estimate'])} ({fmt(d['lower'])}-{fmt(d['upper'])})"


def summary_rows(res):
    """The run's settings and the recommended scenario, as (label, value) rows."""
    s = res["settings"]
    rows = [("Mission", f"{s['mission_hours']:,.0f} h"), ("Target", f"R >= {s['target_r']} with 95% confidence"),
            ("Fleet", f"{s['fleet_size']:,.0f} vehicles"),
            ("Scenarios", f"{res['n_scenarios']:,} ({res['n_meeting_target']:,} meet the target)")]
    rec = res["recommended"]
    top = next((c for c in res["circuits"] if c.get("recommended")), None)
    if rec is None or top is None:
        return rows + [("Recommended", "none: no scenario meets the target")]
    return rows + [
        ("Recommended scenario", f"#{top['scenario']}: {top['combination']}"),
        ("System reliability over the mission", _range(rec["system_r"], _r)),
        ("95% lower bound on R (checked against the target)", _r(rec["system_r"]["lower_bound_95"])),
        ("System FIT", _range(rec["system_fit"])),
        ("Field failures in the fleet", _range(rec["warranty_failures"])),
        ("Purchase cost", _money(rec["purchase_cost"])),
        ("Warranty cost", _range(rec["warranty_cost"], _money)),
        ("Expected recall cost", _range(rec["recall_cost"], _money)),
        ("Total cost", _range(rec["total_cost"], _money)),
    ]


BLOCK_HEAD = ["Component", "Manufacturer", "Connection", "Qty", "Op. temp (°C)", "Failures", "FIT estimate",
              "FIT 2.5th-97.5th", "R lower bound", "Better or tied"]


def block_rows(circuit):
    return [[b["slot"], b["manufacturer"], b["arrangement"], b["qty"], _f(b["op_temp_c"], 3), b["failures"],
             _f(b["fit_estimate"]), f"{_f(b['fit_lower'])}-{_f(b['fit_upper'])}", _r(b["r_lower_bound"]), b["verdict"]]
            for b in circuit["blocks"]]


def circuit_rows(res, circuit):
    """One scenario's system numbers from the scenario table."""
    sc = next((s for s in res["scenarios"] if s["scenario"] == circuit["scenario"]), None)
    if sc is None:
        return []
    return [("System R over the mission", f"{_r(sc['system_r_mission_estimate'])} "
                                          f"({_r(sc['system_r_mission_lower'])}-{_r(sc['system_r_mission_upper'])})"),
            ("95% lower bound on R", _r(sc["system_r_lower_bound"])),
            ("Meets the target", "yes" if sc["meets_target_at_confidence"] else "no"),
            ("System FIT", f"{_f(sc['system_fit_estimate'])} ({_f(sc['system_fit_lower'])}-{_f(sc['system_fit_upper'])})"),
            ("Total cost", f"{_money(sc['total_cost_estimate'])} ({_money(sc['total_cost_lower'])}-"
                           f"{_money(sc['total_cost_upper'])})")]


SCENARIO_HEAD = ["#", "Recommended", "Parts (one per component)", "R estimate", "R 2.5th-97.5th", "R lower bound",
                 "Meets target", "System FIT", "FIT 2.5th-97.5th", "Field failures", "Total cost", "Cost 2.5th-97.5th"]


def scenario_rows(res):
    """Every scenario in the dashboard's order (recommended first, then those meeting the target by cost)."""
    out = []
    for s in res["scenarios"]:
        parts = "; ".join(f"{slot}: {name.split(' [')[0]}" for slot, name in s["parts"].items() if name)
        out.append([s["scenario"], "yes" if s["recommended"] else "", parts, _r(s["system_r_mission_estimate"]),
                    f"{_r(s['system_r_mission_lower'])}-{_r(s['system_r_mission_upper'])}", _r(s["system_r_lower_bound"]),
                    "yes" if s["meets_target_at_confidence"] else "no", _f(s["system_fit_estimate"]),
                    f"{_f(s['system_fit_lower'])}-{_f(s['system_fit_upper'])}", _f(s["warranty_failures_estimate"]),
                    _money(s["total_cost_estimate"]), f"{_money(s['total_cost_lower'])}-{_money(s['total_cost_upper'])}"])
    return out


def figure_pngs(parts, system, arrangement):
    """The three dashboard figures (analysis/plots.py dash_fig_*) as PNG bytes, light theme."""
    from analysis.plots import dash_fig_a_rates, dash_fig_b_heatmap, dash_fig_c_cost
    cand, (heat, columns), sc, s = figure_tables(parts, system["mission_hours"], system["target_r"], arrangement,
                                                 system["fleet_size"], system.get("replacement_cost"))
    plots = {"rates": dash_fig_a_rates(cand, s["target_fit"], "light"),
             "heatmap": dash_fig_b_heatmap(heat, columns, len(sc), "light"),
             "cost": dash_fig_c_cost(sc, s["target_r"], s["fleet_size"], "light")}
    out = {}
    for k, p in plots.items():
        buf = io.BytesIO()
        p.save(buf, format="png", dpi=150, verbose=False)
        out[k] = buf.getvalue()
    return out


def export_file(parts, system, arrangement, fmt, sections):
    """POST /api/export: (bytes, media type, file name). sections: any of SECTIONS."""
    res = evaluate_payload(parts, system["mission_hours"], system["target_r"], arrangement or None,
                           system["fleet_size"], system.get("replacement_cost"), max_rows=None)
    if res.get("error"):
        raise ValueError(res["error"])
    figs = figure_pngs(parts, system, arrangement or None) if "figures" in sections else {}
    name = f"taser-ev-results-{date.today().isoformat()}"
    if fmt == "xlsx":
        return _xlsx(res, sections, figs), \
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", f"{name}.xlsx"
    return _pdf(res, sections, figs), "application/pdf", f"{name}.pdf"


def _xlsx(res, sections, figs):
    from openpyxl import Workbook
    from openpyxl.drawing.image import Image
    from openpyxl.styles import Font
    wb = Workbook()
    wb.remove(wb.active)
    bold = Font(bold=True)
    if "recommendation" in sections:
        ws = wb.create_sheet("Recommendation")
        ws.append(["TASER-EV results"]); ws["A1"].font = Font(bold=True, size=14)
        ws.append([])
        for label, value in summary_rows(res):
            ws.append([label, value])
            ws.cell(ws.max_row, 1).font = bold
        top = next((c for c in res["circuits"] if c.get("recommended")), None)
        if top:
            ws.append([]); ws.append(["Parts in the recommended scenario"]); ws.cell(ws.max_row, 1).font = bold
            ws.append(BLOCK_HEAD)
            for c in ws[ws.max_row]:
                c.font = bold
            for r in block_rows(top):
                ws.append(r)
        ws.column_dimensions["A"].width = 44
        ws.column_dimensions["B"].width = 60
    if "circuits" in sections:
        ws = wb.create_sheet("Top 3 scenarios")
        for c in res["circuits"][:3]:
            ws.append([f"Scenario #{c['scenario']}" + (" (recommended)" if c.get("recommended") else "")])
            ws.cell(ws.max_row, 1).font = Font(bold=True, size=12)
            for label, value in circuit_rows(res, c):
                ws.append([label, value])
            ws.append(BLOCK_HEAD)
            for cell in ws[ws.max_row]:
                cell.font = bold
            for r in block_rows(c):
                ws.append(r)
            ws.append([])
        for col, w in zip("ABCDEFGHIJ", (24, 24, 12, 6, 12, 9, 13, 18, 14, 40)):
            ws.column_dimensions[col].width = w
    if "scenarios" in sections:
        ws = wb.create_sheet("All scenarios")
        ws.append([f"All {res['n_scenarios']:,} scenarios ({res['n_meeting_target']:,} meet the target), "
                   "recommended first, then those meeting the target by cost"])
        ws["A1"].font = bold
        ws.append(SCENARIO_HEAD)
        for c in ws[2]:
            c.font = bold
        for r in scenario_rows(res):
            ws.append(r)
        ws.freeze_panes = "A3"
        ws.auto_filter.ref = f"A2:L{ws.max_row}"
        for col, w in zip("ABCDEFGHIJKL", (6, 12, 70, 11, 19, 12, 11, 10, 14, 12, 11, 20)):
            ws.column_dimensions[col].width = w
    if "figures" in sections:
        ws = wb.create_sheet("Figures")
        row = 1
        for key, title in FIGURE_TITLES:
            ws.cell(row, 1, title).font = bold
            img = Image(io.BytesIO(figs[key]))
            img.width, img.height = img.width * 0.5, img.height * 0.5
            ws.add_image(img, f"A{row + 1}")
            row += int(img.height / 20) + 4
    buf = io.BytesIO()
    wb.save(buf)
    return buf.getvalue()


def _pdf(res, sections, figs):
    from reportlab.lib import colors
    from reportlab.lib.pagesizes import A4, landscape
    from reportlab.lib.styles import getSampleStyleSheet
    from reportlab.lib.units import cm
    from reportlab.platypus import Image, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle
    styles = getSampleStyleSheet()
    small = styles["BodyText"].clone("small", fontSize=7.5, leading=9)
    buf = io.BytesIO()
    page = landscape(A4)
    doc = SimpleDocTemplate(buf, pagesize=page, leftMargin=1.5 * cm, rightMargin=1.5 * cm, topMargin=1.5 * cm,
                            bottomMargin=1.5 * cm, title="TASER-EV results")
    width = page[0] - 3 * cm
    grid = TableStyle([("GRID", (0, 0), (-1, -1), 0.25, colors.grey), ("VALIGN", (0, 0), (-1, -1), "TOP"),
                       ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#eeeeee"))])
    kv = TableStyle([("GRID", (0, 0), (-1, -1), 0.25, colors.lightgrey), ("VALIGN", (0, 0), (-1, -1), "TOP")])

    def kv_table(rows):
        return Table([[Paragraph(f"<b>{a}</b>", small), Paragraph(str(b), small)] for a, b in rows],
                     colWidths=[7 * cm, width - 7 * cm], style=kv)

    def blocks(c):
        data = [[Paragraph(f"<b>{h}</b>", small) for h in BLOCK_HEAD]] + \
               [[Paragraph(str(v), small) for v in r] for r in block_rows(c)]
        w = [3.1, 3.1, 2.2, 0.9, 1.8, 1.7, 2, 2.6, 2.3]
        w = [x * cm for x in w] + [width - sum(w) * cm]
        return Table(data, colWidths=w, style=grid, repeatRows=1)

    story = [Paragraph("TASER-EV results", styles["Title"]),
             Paragraph(f"Exported {date.today():%B %d, %Y}. Arrhenius acceleration, exponential failure rates with "
                       "chi-square 95% bounds, series/parallel system; ranges are 2.5th-97.5th percentiles.", small),
             Spacer(1, 8)]
    if "recommendation" in sections:
        story += [Paragraph("Recommendation", styles["Heading2"]), kv_table(summary_rows(res))]
        top = next((c for c in res["circuits"] if c.get("recommended")), None)
        if top:
            story += [Spacer(1, 6), Paragraph("Parts in the recommended scenario", styles["Heading3"]), blocks(top)]
    if "circuits" in sections:
        if len(story) > 3:
            story.append(PageBreak())
        story.append(Paragraph("Top 3 scenarios", styles["Heading2"]))
        for c in res["circuits"][:3]:
            story += [Paragraph(f"Scenario #{c['scenario']}" + (" (recommended)" if c.get("recommended") else ""),
                                styles["Heading3"]), kv_table(circuit_rows(res, c)), Spacer(1, 4), blocks(c),
                      Spacer(1, 8)]
    if "scenarios" in sections:
        if len(story) > 3:
            story.append(PageBreak())
        story += [Paragraph(f"All {res['n_scenarios']:,} scenarios", styles["Heading2"]),
                  Paragraph(f"{res['n_meeting_target']:,} meet the target. Recommended first, then the scenarios "
                            "meeting the target by cost.", small), Spacer(1, 4)]
        tiny = small.clone("tiny", fontSize=6.5, leading=8)
        w = [0.7, 1.9, 6.9, 1.6, 2.9, 1.6, 1.3, 1.3, 1.9, 1.4, 1.6]
        w = [x * cm for x in w] + [width - sum(w) * cm]
        data = [[Paragraph(f"<b>{h}</b>", tiny) for h in SCENARIO_HEAD]] + \
               [[Paragraph(str(v), tiny) for v in r] for r in scenario_rows(res)]
        story.append(Table(data, colWidths=w, style=grid, repeatRows=1))
    if "figures" in sections:
        for key, title in FIGURE_TITLES:
            img = Image(io.BytesIO(figs[key]))
            scale = min(width / img.imageWidth, (page[1] - 5 * cm) / img.imageHeight)
            img.drawWidth, img.drawHeight = img.imageWidth * scale, img.imageHeight * scale
            story += [PageBreak(), Paragraph(title, styles["Heading2"]), img]
    doc.build(story)
    return buf.getvalue()

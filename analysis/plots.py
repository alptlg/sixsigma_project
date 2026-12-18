# plots.py
# All report figures, drawn with plotnine (ggplot2's grammar in Python, as in the course's Python track).
# Each function takes a results table (the same CSVs written to reports/preliminary_results/tables/),
# returns the ggplot object and saves it as a PNG. Used by analysis/01_preliminary_results.py and
# analysis/02_significance.py.

import numpy as np
from mizani.breaks import breaks_extended
import pandas as pd
from plotnine import (aes, annotate, coord_flip, element_blank, element_line, element_rect, element_text,
                      geom_abline, geom_col, geom_hline, geom_line, geom_linerange, geom_point,
                      geom_pointrange, geom_ribbon, geom_segment, geom_step, geom_text, geom_vline, geom_tile, ggplot, guide_colorbar, guide_legend, guides, labs,
                      facet_wrap, position_dodge, scale_color_manual, scale_fill_manual, scale_shape_manual,
                      scale_color_identity, scale_fill_gradient, scale_size_manual, scale_x_continuous, scale_x_discrete, scale_x_log10, scale_y_continuous, scale_y_log10, theme, theme_classic)

from functions.library import SLOTS

# Reference palette: categorical colours in fixed order (by supplier), text and surface tokens
SUPPLIER_COLORS = {"Texas Instruments": "#2a78d6", "Analog Devices": "#eb6834", "Renesas Electronics": "#1baf7a"}
BLUE, ORANGE = "#2a78d6", "#eb6834"
INK, INK_2, GRID, SURFACE, MUTED = "#0b0b0b", "#52514e", "#e4e3df", "#fcfcfb", "#a3a29c"


def theme_taser(width=8, height=5, grid="x"):
    """theme_classic() with a light surface, recessive axes and one set of grid lines."""
    t = theme_classic(base_size=10) + theme(
        figure_size=(width, height), dpi=200,
        plot_background=element_rect(fill=SURFACE, color=SURFACE),
        panel_background=element_rect(fill=SURFACE),
        legend_background=element_rect(fill=SURFACE),
        axis_line=element_line(color=INK_2), axis_ticks=element_line(color=INK_2),
        axis_text=element_text(color=INK_2), axis_title=element_text(color=INK, size=9),
        plot_title=element_text(color=INK, size=11, ha="left"),
        plot_subtitle=element_text(color=INK_2, size=9, ha="left"),
        legend_position="top", legend_title=element_blank(), legend_text=element_text(size=8),
        legend_key=element_rect(fill=SURFACE, color=SURFACE))
    grid_line = element_line(color=GRID, size=0.5)
    if grid in ("x", "both"):
        t += theme(panel_grid_major_x=grid_line)
    if grid in ("y", "both"):
        t += theme(panel_grid_major_y=grid_line)
    return t


def slot_order(d, label_col, value_col, ascending=True):
    """Order rows by slot (top to bottom in SLOTS order after coord_flip), then by value."""
    d = d.copy()
    d["slot"] = pd.Categorical(d["slot"], categories=SLOTS, ordered=True)
    d = d.sort_values(["slot", value_col], ascending=[False, not ascending])
    d[label_col] = pd.Categorical(d[label_col], categories=list(dict.fromkeys(d[label_col])), ordered=True)
    return d


def save(p, path):
    p.save(path, verbose=False)
    return p


# --- Preliminary Results (analysis/01_preliminary_results.py) ---------------------------------------

def figure1_forest(t1, path):
    d = t1.assign(label=t1["slot"] + ": " + t1["part"])
    d = slot_order(d, "label", "fit_median", ascending=False)
    p = (ggplot(d, aes(x="label", y="fit_median", ymin="fit_lower", ymax="fit_upper", color="supplier"))
         + geom_pointrange(size=0.7, fatten=3)
         + coord_flip() + scale_y_log10()
         + scale_color_manual(values=SUPPLIER_COLORS, limits=list(SUPPLIER_COLORS))
         + labs(x="", y="FIT at 55 C, median and 95% CI (log scale)",
                title="Figure 1. Every candidate on one basis: 55 C")
         + theme_taser(8, 5.4, "x"))
    return save(p, path)


def figure2a_failures(sw, path, target_failures, mission):
    d = sw.assign(system=sw["system"] + " system")
    p = (ggplot(d, aes(x="temperature_c", y="failures_per_1000_median", color="system", fill="system"))
         + geom_ribbon(aes(ymin="failures_per_1000_lower", ymax="failures_per_1000_upper"), alpha=0.15, color="none")
         + geom_line(size=1.2)
         + geom_hline(yintercept=target_failures, linetype="dashed", color=INK_2)
         + annotate("text", x=27, y=target_failures * 1.6, label="target: 1 per 1,000", color=INK_2, size=8, ha="left")
         + scale_y_log10()
         + scale_color_manual(values=[BLUE, ORANGE], limits=["most reliable system", "least reliable system"])
         + scale_fill_manual(values=[BLUE, ORANGE], limits=["most reliable system", "least reliable system"])
         + labs(x="Operating temperature (C)", y=f"Failures per 1,000 vehicles in {mission:,.0f} h (log)",
                title="Figure 2a. Expected failures vs temperature (median, 95% CI)")
         + theme_taser(7, 4.6, "y"))
    return save(p, path)


def figure2b_probability(sw, path, confidence):
    d = sw.assign(system=sw["system"] + " system", p_pct=100 * sw["p_meets_target"])
    p = (ggplot(d, aes(x="temperature_c", y="p_pct", color="system"))
         + geom_line(size=1.2)
         + geom_hline(yintercept=100 * confidence, linetype="dashed", color=INK_2)
         + annotate("text", x=150, y=100 * confidence - 5, label="95% confidence needed", color=INK_2, size=8,
                    ha="right")
         + scale_y_continuous(limits=(0, 100))
         + scale_color_manual(values=[BLUE, ORANGE], limits=["most reliable system", "least reliable system"])
         + labs(x="Operating temperature (C)", y="P(system meets R >= 0.999), %",
                title="Figure 2b. Chance of meeting the target vs temperature")
         + theme_taser(7, 4.6, "y"))
    return save(p, path)


def figure3_tornado(sens, path, mission):
    d = sens.copy()
    d["lo"] = d[["low_setting", "high_setting"]].min(axis=1)
    d["hi"] = d[["low_setting", "high_setting"]].max(axis=1)
    d = d.sort_values("swing")
    d["assumption"] = pd.Categorical(d["assumption"], categories=list(d["assumption"]), ordered=True)
    d["label"] = d.apply(lambda r: f"  {r['lo']:.3f} - {r['hi']:.3f}", axis=1)
    base = d["base"].iloc[0]
    p = (ggplot(d, aes(x="assumption"))
         + geom_linerange(aes(ymin="lo", ymax="hi"), size=9, color=BLUE)
         + geom_hline(yintercept=base, color=INK)
         + geom_text(aes(y="hi", label="label"), ha="left", size=8, color=INK_2)
         + annotate("text", x=len(d) + 0.45, y=base, label=f" base {base:.3f}", ha="left", size=8, color=INK)
         + coord_flip()
         + scale_y_continuous(expand=(0.05, 0, 0.25, 0))
         + labs(x="", y=f"Median failures per 1,000 vehicles in {mission:,.0f} h, most reliable system",
                title="Figure 3. Sensitivity: one assumption changed at a time")
         + theme_taser(8, 3.8, "x"))
    return save(p, path)


# --- Significance and confidence (analysis/02_significance.py) -----------------------------------------

def sig_1a_chi_square(a, path):
    lo, hi = a["chi_square_fit95"].min() / 2, a["chi_square_fit95"].max() * 2
    p = (ggplot(a, aes(x="chi_square_fit95", y="simulator_fit95_mean", color="supplier"))
         + geom_abline(intercept=0, slope=1, linetype="dashed", color=INK_2)
         + geom_point(size=3.5)
         + annotate("text", x=hi / 1.4, y=hi / 1.1, label="simulator = formula", color=INK_2, size=8, ha="right")
         + scale_x_log10(limits=(lo, hi)) + scale_y_log10(limits=(lo, hi))
         + scale_color_manual(values=SUPPLIER_COLORS, limits=list(SUPPLIER_COLORS))
         + labs(x="95% maximum FIT, course chi-square formula",
                y="95% FIT from the simulator (mean of 20 seeds)",
                title=f"1a. Simulator vs chi-square: max difference {a['difference_pct'].abs().max():.2f}%")
         + theme_taser(6, 5.4, "both"))
    return save(p, path)


def sig_1b_published(fam, summary, path):
    s = summary.iloc[0]
    d = fam.sort_values("log10_ratio").copy()
    d["family"] = pd.Categorical(d["family"], categories=list(d["family"]), ordered=True)
    d["basis"] = np.where(d["same_basis"], "TI: same test data as published",
                          "published value rests on other data (Section 14)")
    p = (ggplot(d, aes(x="family", y="ratio", color="basis", shape="basis"))
         + annotate("rect", xmin=-np.inf, xmax=np.inf, ymin=s["ratio_lower"], ymax=s["ratio_upper"],
                    fill=BLUE, alpha=0.12)
         + geom_hline(yintercept=1, linetype="dashed", color=INK_2)
         + geom_point(size=3.5, stroke=1.2, fill=SURFACE)
         + coord_flip() + scale_y_log10()
         + scale_color_manual(values=[BLUE, MUTED], limits=["TI: same test data as published",
                                                             "published value rests on other data (Section 14)"])
         + scale_shape_manual(values=["o", "o"], limits=["TI: same test data as published",
                                                         "published value rests on other data (Section 14)"])
         + guides(color=guide_legend(nrow=2), shape=guide_legend(nrow=2))
         + labs(x="", y="Simulated / published FIT at 55 C, 60% (log scale; 1 = identical; band = 95% CI of TI mean)",
                title="1b. Simulator vs published FIT",
                subtitle=f"TI mean ratio {s['mean_ratio']:.2f} (95% CI {s['ratio_lower']:.2f}-{s['ratio_upper']:.2f}), "
                         f"one-sample t-test p = {s['p_value']:.2f}")
         + theme_taser(8, 5, "x"))
    return save(p, path)


def sig_1c_coverage(cov, path):
    d = cov[(cov["truth"] == "log-uniform") & (cov["expected_failures"] != "all")]
    order = [f"{b}\n({n} suppliers)" for b, n in zip(d["expected_failures"], d["suppliers"])]
    long = pd.concat([
        pd.DataFrame({"bin": order, "interval": "central 95% interval", "coverage": 100 * d["central_95_coverage"].values,
                      "lower": 100 * d["central_lower"].values, "upper": 100 * d["central_upper"].values}),
        pd.DataFrame({"bin": order, "interval": "upper 97.5% bound", "coverage": 100 * d["upper_975_coverage"].values,
                      "lower": 100 * d["upper_lower"].values, "upper": 100 * d["upper_upper"].values})])
    long["bin"] = pd.Categorical(long["bin"], categories=order, ordered=True)
    p = (ggplot(long, aes(x="bin", y="coverage", ymin="lower", ymax="upper", color="interval"))
         + geom_hline(yintercept=95, linetype="dashed", color=BLUE)
         + geom_hline(yintercept=97.5, linetype="dotted", color=ORANGE)
         + geom_pointrange(position=position_dodge(width=0.4), size=0.7, fatten=3)
         + scale_y_continuous(limits=(0, 102))
         + scale_color_manual(values=[BLUE, ORANGE], limits=["central 95% interval", "upper 97.5% bound"])
         + labs(x="Failures the test was expected to see", y="Coverage of the true FIT, % (exact 95% CI)",
                title="1c. Do the simulator's intervals contain the truth? (1,000 known-truth suppliers)",
                subtitle="Nominal: 95% (dashed) for the central interval, 97.5% (dotted) for the upper bound")
         + theme_taser(8, 4.8, "y"))
    return save(p, path)


def sig_1d_calibration(bins, briers, path):
    b = briers.set_index("truth")
    names = {t: f"true FIT {t}: Brier {b.loc[t, 'brier']:.2f} ({b.loc[t, 'brier_lower']:.2f}-{b.loc[t, 'brier_upper']:.2f})"
             for t in ("uniform", "log-uniform")}
    d = bins.assign(world=bins["truth"].map(names))
    p = (ggplot(d, aes(x="mean_p_b_outlasts_a", y="share_b_truly_better", ymin="lower", ymax="upper", color="world"))
         + geom_abline(intercept=0, slope=1, linetype="dashed", color=INK_2)
         + geom_line(size=1) + geom_pointrange(size=0.6, fatten=3)
         + scale_color_manual(values=[BLUE, ORANGE], limits=[names["uniform"], names["log-uniform"]])
         + guides(color=guide_legend(nrow=2))
         + labs(x="Simulator's P(B outlasts A), binned", y="Share of pairs where B is truly better (95% CI)",
                title="1d. Calibration of P(B outlasts A); a coin flip scores 0.25")
         + theme_taser(6, 5.6, "both"))
    return save(p, path)


def sig_2a_max_rate(parts, path):
    d = parts.assign(label=parts["slot"] + ": " + parts["part"])
    d = slot_order(d, "label", "fit95_max", ascending=False)
    target = d["target_fit"].iloc[0]
    p = (ggplot(d, aes(x="label", y="fit95_max", color="supplier"))
         + geom_hline(yintercept=target, linetype="dashed", color=INK_2)
         + geom_point(size=3.5)
         + annotate("text", x=len(d) + 0.3, y=target, label=f"target {target:.0f} FIT ", ha="right", size=8,
                    color=INK_2)
         + coord_flip() + scale_y_log10()
         + scale_color_manual(values=SUPPLIER_COLORS, limits=list(SUPPLIER_COLORS))
         + labs(x="", y="95% maximum failure rate at 55 C, FIT (chi-square; left of the line = target demonstrated)",
                title=f"2a. Every part demonstrates the target at 55 C (all p < 0.001)")
         + theme_taser(8, 5.2, "x"))
    return save(p, path)


def sig_2b_max_temp(parts, sysrows, path, t_ref=55):
    d = parts.assign(label=parts["slot"] + ": " + parts["part"], group=parts["supplier"])
    d = slot_order(d, "label", "max_demonstrated_temp_c", ascending=True)
    s = pd.DataFrame({"label": "SYSTEM, " + sysrows["system"], "max_demonstrated_temp_c": sysrows["max_demonstrated_temp_c"],
                      "group": "system (Monte Carlo)"})
    labels = list(d["label"].cat.categories) + list(s["label"][::-1])
    d = pd.concat([d[["label", "max_demonstrated_temp_c", "group"]].astype({"label": str}), s])
    d["label"] = pd.Categorical(d["label"], categories=labels, ordered=True)
    d["text"] = d["max_demonstrated_temp_c"].map(lambda v: f" {v:.0f} C")
    colors = {**SUPPLIER_COLORS, "system (Monte Carlo)": INK_2}
    p = (ggplot(d, aes(x="label", y="max_demonstrated_temp_c", fill="group"))
         + geom_col(width=0.6)
         + geom_text(aes(label="text"), ha="left", size=8, color=INK_2)
         + geom_hline(yintercept=t_ref, color=INK)
         + geom_hline(yintercept=150, linetype="dashed", color=INK_2)
         + annotate("text", x=len(labels) + 0.45, y=t_ref, label=" 55 C reference", ha="left", size=8, color=INK)
         + annotate("text", x=len(labels) + 0.45, y=150, label="150 C: usual automotive limit ", ha="right",
                    size=8, color=INK_2)
         + coord_flip()
         + scale_y_continuous(limits=(0, 205))
         + scale_fill_manual(values=colors, limits=list(colors))
         + labs(x="", y="Highest temperature (C) at which R(2,920 h) >= 0.999 is demonstrated with 95% confidence",
                title="2b. Maximum demonstrated temperature")
         + theme_taser(9, 6, "x"))
    return save(p, path)



# --- Rough draft (analysis/rough_draft/, method v4: course exponential method) -------------------------

def rd_fig1_parts(t, path, floor=1e-3):
    """FIT per part at the baseline: estimate with its 2.5th-97.5th percentile and the 95% maximum used
    for the target check. A lower bound of 0 (zero failures) is drawn at the axis edge."""
    d = t.assign(label=t["slot"] + ": " + t["part"],
                 lower_plot=t["fit_lower"].clip(lower=floor))
    d = slot_order(d, "label", "fit_estimate", ascending=False)
    p = (ggplot(d, aes(x="label", color="supplier"))
         + geom_linerange(aes(ymin="lower_plot", ymax="fit_upper"), size=1.1)
         + geom_point(aes(y="fit_estimate"), size=3)
         + geom_point(aes(y="fit_95_max"), shape="|", size=6)
         + coord_flip() + scale_y_log10()
         + scale_color_manual(values=SUPPLIER_COLORS, limits=list(SUPPLIER_COLORS))
         + labs(x="", y="FIT per part at 55 C (log scale): estimate (dot), 2.5th-97.5th percentile (line), "
                        "95% maximum (|)",
                title="Figure 1. Every candidate on one basis: 55 C, 2,920 h",
                subtitle="Lines reaching the left edge: zero failures, so the lower bound is 0")
         + theme_taser(8.5, 5.4, "x"))
    return save(p, path)


def rd_fig2_temperature(sw, path, target_fit):
    """System FIT vs operating temperature for the named combinations: estimate (line) and the 95% maximum
    used for the target check (dashed). The 2.5th percentile is 0 for zero-failure parts, so no band."""
    order = list(dict.fromkeys(sw["system"]))
    colors = [BLUE, ORANGE, "#1baf7a"][:len(order)]
    p = (ggplot(sw, aes(x="temperature_c", color="system"))
         + geom_line(aes(y="fit_estimate"), size=1.2)
         + geom_line(aes(y="fit_95_max"), linetype="dashed", size=0.8)
         + geom_hline(yintercept=target_fit, color=INK)
         + annotate("text", x=sw["temperature_c"].min(), y=target_fit * 1.5,
                    label=f"target: at most {target_fit:.0f} FIT for the system", color=INK, size=8, ha="left")
         + scale_y_log10(labels=lambda v: [f"{x:,.0f}" if x >= 1 else f"{x:g}" for x in v])
         + scale_color_manual(values=colors, limits=order)
         + labs(x="Operating temperature (C)", y="System FIT (log scale)",
                title="Figure 2. System failure rate vs operating temperature",
                subtitle="Solid: estimate; dashed: 95% maximum, which must stay under the target line")
         + theme_taser(8, 5, "y"))
    return save(p, path)


def rd_fig3_sensitivity(sens, path, base_fit):
    """Most reliable system's FIT under each sensitivity row (one change at a time). Rows with a FIT of 0
    (the 2.5th percentile) and the life-model rows (a different quantity, the AFR) stay in the table only."""
    d = sens[(sens["system_fit_estimate"] > 0) & ~sens["setting"].str.startswith("Life model")].copy()
    d["setting"] = pd.Categorical(d["setting"], categories=list(d["setting"])[::-1], ordered=True)
    d["pick"] = np.where(d["same_most_reliable"], "same most reliable pick", "different pick")
    p = (ggplot(d, aes(x="setting", y="system_fit_estimate", color="pick"))
         + geom_hline(yintercept=base_fit, color=INK_2, linetype="dashed")
         + geom_point(size=3.5)
         + coord_flip() + scale_y_log10()
         + scale_color_manual(values=[BLUE, ORANGE], limits=["same most reliable pick", "different pick"])
         + labs(x="", y="System FIT of the most reliable combination (log scale; 97.5th percentile row at its bound)",
                title="Figure 3. Sensitivity: one setting changed at a time",
                subtitle="Dashed: baseline (55 C, 2,920 h, Ea 0.7 eV, exponential, estimate)")
         + theme_taser(8.5, 6, "x"))
    return save(p, path)


def rd_fin1_recall(curve, path, k, fleet):
    """P(at least one recall) of the before and after combinations vs operating temperature (E30), at the
    estimate (line) and with every part at its 97.5th percentile (dashed)."""
    order = list(dict.fromkeys(curve["system"]))
    d = curve.assign(p_est=100 * curve["p_any_recall_estimate"], p_hi=100 * curve["p_any_recall_upper"])
    p = (ggplot(d, aes(x="temperature_c", color="system"))
         + geom_line(aes(y="p_est"), size=1.2)
         + geom_line(aes(y="p_hi"), linetype="dashed", size=0.8)
         + scale_y_continuous(limits=(0, 100))
         + scale_color_manual(values=[BLUE, ORANGE], limits=order)
         + labs(x="Operating temperature (C)", y="Chance of at least one recall, %",
                title="Figure F1. Recall risk: least vs most reliable combination",
                subtitle=f"{fleet:,} vehicles, 2,920 h; recall at {k} field failures of one part type\n"
                         "Solid: estimate; dashed: every part at its 97.5th percentile failure rate")
         + theme_taser(8, 5, "y"))
    return save(p, path)


# --- Final report (analysis/final_report/) ----------------------------------------------------------------

def fr_fig_life_models(check, path, target_fit):
    """C4 (A16, E24-E26): system FIT of the recommended combination under each life model, estimate (dot) to
    95% maximum (|), with the target line; each row says whether the pick matches the exponential's and how
    many combinations meet the target. Takes the table from functions.life_check.life_model_check()."""
    d = check.dropna(subset=["system_fit_estimate"]).copy()
    d["model"] = pd.Categorical(d["model"], categories=list(d["model"])[::-1], ordered=True)
    d["label"] = [f"same supplier in {k} of {ns} slots  |  {m:,} of {n:,} combinations meet the target"
                  for k, ns, m, n in zip(d["slots_same_recommended"], d["n_slots"], d["n_meeting_target"],
                                         d["n_combinations"])]
    x0 = 10 ** np.floor(np.log10(d["system_fit_estimate"].min()) - 3)
    p = (ggplot(d, aes(y="model"))
         + geom_segment(aes(x="system_fit_estimate", xend="system_fit_95_max", yend="model"), color=BLUE, size=1)
         + geom_point(aes(x="system_fit_estimate"), color=BLUE, size=3)
         + geom_point(aes(x="system_fit_95_max"), color=BLUE, shape="|", size=6)
         + geom_vline(xintercept=target_fit, linetype="dashed", color=ORANGE)
         + annotate("text", x=target_fit / 1.5, y=len(d) + 0.35, label=f"target: at most {target_fit:.0f} FIT",
                    ha="right", size=7, color=ORANGE)
         + geom_text(aes(x=x0, label="label"), ha="left", va="bottom", nudge_y=0.18, size=7, color=INK_2)
         + scale_x_log10(limits=(x0, 1e4), labels=lambda v: [f"{x:,.0f}" if x >= 1 else f"{x:.0e}" for x in v])
         + labs(x="System FIT of the recommended combination (log scale): estimate (dot) to 95% maximum (|)", y="",
                title="Same test data, five life models: the FIT moves by orders of magnitude, the pick hardly does",
                subtitle="Recommended combination under each model; TI + hypothetical suppliers; shapes from SEMATECH (2000)")
         + theme_taser(8.5, 4.2, "x"))
    return save(p, path)


# fr_fig_block_diagram(): A8 feedback, reliability block diagram of one vehicle (E8, A10): the six slots in series,
# slot i holding q_i parts in series, so lambda_sys = sum q_i * lambda_i. qty: {slot: q} in SLOTS order.
def fr_fig_block_diagram(qty, path):
    from plotnine import arrow, geom_rect
    names = {"ECU MCU": "ECU\nMCU", "BMS AFE": "BMS\nAFE", "Digital isolator": "Digital\nisolator",
             "Temperature sensor": "Temp.\nsensor", "Gate driver": "Gate\ndriver", "Current sensor": "Current\nsensor"}
    slots = [s for s in SLOTS if s in qty]
    b = pd.DataFrame({"x": range(len(slots)), "label": [names[s] for s in slots],
                      "q": [f"q = {qty[s]}" for s in slots]})
    w, h = 0.4, 0.32
    links = pd.DataFrame({"x": [-0.9] + list(b["x"] + w), "xend": list(b["x"] - w) + [len(slots) - 1 + 0.9]})
    p = (ggplot()
         + geom_segment(links, aes(x="x", xend="xend", y=0, yend=0), color=INK_2, size=0.6,
                        arrow=arrow(length=0.08, type="closed"))
         + geom_rect(b, aes(xmin=b["x"] - w, xmax=b["x"] + w, ymin=-h, ymax=h), fill="#e8f0fb", color=BLUE, size=0.7)
         + geom_text(b, aes(x="x", y=0.06, label="label"), size=8, color=INK, fontweight="bold")
         + geom_text(b, aes(x="x", y=-0.2, label="q"), size=7.5, color=INK_2)
         + annotate("text", x=-0.95, y=0.12, label="Vehicle\nworking", size=7.5, color=INK_2, ha="right")
         + annotate("text", x=len(slots) - 1 + 0.95, y=0.12, label="Mission\ncompleted", size=7.5, color=INK_2, ha="left")
         + scale_x_continuous(limits=(-1.6, len(slots) - 1 + 1.6))
         + scale_y_continuous(limits=(-0.5, 0.5))
         + labs(title="One vehicle is a series system: any part that fails ends the mission",
                subtitle="q = parts per vehicle, in series; system failure rate = sum of q x part failure rate. "
                         "A slot the user marks parallel joins one parallel branch.",
                x="", y="")
         + theme_taser(width=9, height=2.6, grid="none")
         + theme(axis_line=element_blank(), axis_ticks=element_blank(), axis_text=element_blank()))
    return save(p, path)


# --- Final report diagrams (C1-C3 feedback): SIPOC, process maps, VOC tree -------------------------
# Drawn in the style of the team's earlier diagrams (coloured SIPOC circles and columns, black flowchart,
# three-column VOC tree). Coordinates are in inches of the saved figure. Each shape: kind ('rect', 'round',
# 'ellipse', 'diamond', 'chevron', 'circle'), centre x, y, width w, height h, fill, edge, text.
DG = {"gray": ("#f5f5f5", "#666666"), "blue": ("#dae8fc", "#6c8ebf"), "green": ("#d5e8d4", "#82b366"),
      "orange": ("#ffe6cc", "#d79b00"), "yellow": ("#fff2cc", "#d6b656"), "red": ("#f8cecc", "#b85450"),
      "purple": ("#e1d5e7", "#9673a6"), "white": ("#ffffff", "#000000"), "lane": ("#f7f7f7", "#9e9e9e"),
      "voc": ("#cce5ff", "#6c8ebf")}


def _dg_poly(kind, x, y, w, h, r=0.12):
    a, b = w / 2, h / 2
    if kind in ("ellipse", "circle"):
        t = np.linspace(0, 2 * np.pi, 120)
        return x + a * np.cos(t), y + b * np.sin(t)
    if kind == "diamond":
        return np.array([x, x + a, x, x - a]), np.array([y + b, y, y - b, y])
    if kind == "chevron":
        k = min(0.22, a / 3)
        return (np.array([x - a, x + a - k, x + a, x + a - k, x - a, x - a + k]),
                np.array([y + b, y + b, y, y - b, y - b, y]))
    if kind == "round":
        r = min(r, a, b)
        xs, ys = [], []
        for cx, cy, t0 in ((x + a - r, y + b - r, 0), (x - a + r, y + b - r, 90), (x - a + r, y - b + r, 180),
                           (x + a - r, y - b + r, 270)):
            t = np.radians(np.linspace(t0, t0 + 90, 12))
            xs += list(cx + r * np.cos(t)); ys += list(cy + r * np.sin(t))
        return np.array(xs), np.array(ys)
    return np.array([x - a, x + a, x + a, x - a]), np.array([y - b, y - b, y + b, y + b])


def _dg_wrap(text, width):
    import textwrap
    return "\n".join("\n".join(textwrap.wrap(par, width)) if par else "" for par in text.split("\n"))


def _dg_draw(shapes, arrows, W, H, path, texts=()):
    """shapes: dicts (kind, x, y, w, h, color, text, size, bold, wrap, dashed); arrows: dicts (pts, color,
    label, lx, ly, head); texts: dicts (x, y, label, size, bold, ha). Saves a W x H inch PNG."""
    from plotnine import arrow, coord_fixed, geom_path, geom_polygon, theme_void
    p = ggplot()
    for i, s in enumerate(shapes):
        fill, edge = DG[s.get("color", "white")]
        xs, ys = _dg_poly(s["kind"], s["x"], s["y"], s["w"], s["h"], s.get("r", 0.12))
        d = pd.DataFrame({"x": xs, "y": ys})
        p += geom_polygon(d, aes("x", "y"), fill=fill, color=edge, size=s.get("lw", 0.6),
                          linetype="dashed" if s.get("dashed") else "solid")
    for a in arrows:
        pts, col = a["pts"], a.get("color", "#000000")
        if len(pts) > 2:
            p += geom_path(pd.DataFrame(pts[:-1], columns=["x", "y"]), aes("x", "y"), color=col, size=0.6)
        (x0, y0), (x1, y1) = pts[-2], pts[-1]
        p += geom_segment(pd.DataFrame({"x": [x0], "y": [y0], "xend": [x1], "yend": [y1]}),
                          aes(x="x", y="y", xend="xend", yend="yend"), color=col, size=0.6,
                          arrow=arrow(length=0.06, type="closed") if a.get("head", True) else None)
        if a.get("label"):
            p += annotate("text", x=a["lx"], y=a["ly"], label=a["label"], size=8.5, color=INK)
    for s in shapes:
        if s.get("text"):
            p += annotate("text", x=s["x"] + s.get("dx", 0), y=s["y"] + s.get("dy", 0),
                          label=_dg_wrap(s["text"], s.get("wrap", 30)), size=s.get("size", 8.5),
                          fontweight="bold" if s.get("bold") else "normal", color=INK,
                          ha=s.get("ha", "center"), va=s.get("va", "center"))
    for t in texts:
        p += annotate("text", x=t["x"], y=t["y"], label=t["label"], size=t.get("size", 9),
                      fontweight="bold" if t.get("bold") else "normal", color=t.get("color", INK),
                      ha=t.get("ha", "center"), va="center", angle=t.get("angle", 0))
    p += coord_fixed(xlim=(0, W), ylim=(0, H), expand=False)
    p += theme_void()
    p += theme(figure_size=(W, H), dpi=200, plot_background=element_rect(fill="white", color="white"))
    return save(p, path)


# fr_fig_sipoc(): C1 feedback, SIPOC of the product: how an EV semiconductor is qualified, selected and used,
# with TASER-EV at the selection step. Content only, no results numbers.
def fr_fig_sipoc(path):
    W, H = 14.5, 9.2
    heads = [("SUPPLIER", "gray", "circle"), ("INPUT", "blue", "circle"), ("Process\nRequirements", "green", "round"),
             ("PROCESS", "orange", "circle"), ("OUTPUT", "yellow", "circle"),
             ("Customer\nRequirements", "red", "round"), ("CUSTOMER", "purple", "circle")]
    body = ["Semiconductor manufacturers (Texas Instruments; hypothetical suppliers A, B, C)\n\n"
            "Qualification test labs and standards (AEC-Q100, JEDEC)\n\nDistributors for unit prices (Mouser, DigiKey)",
            "HTOL test results (temperature, hours, sample size, failures)\n\nUnit price, parts per vehicle, series or parallel\n\n"
            "Operating temperature or band, hours powered, warranty mission, reliability target",
            "Every part qualified by a stress test\n\nFailure rates from the raw test data, on one common basis\n\n"
            "Same method for every supplier\n\nEvery entry checked before use",
            "See High Level Process Below",
            "Selected supplier combination\n\nPart and system reliability with 95% bounds\n\n"
            "Vehicles in service; expected warranty failures, recall chance and total cost",
            "R(mission) ≥ target with 95% confidence\n\nA supplier called better only when the test data show it\n\n"
            "Lowest total cost: parts, warranty and recall",
            "Reliability / quality engineers\n\nPurchasing (supplier selection)\n\nWarranty and service (dealers)\n\nVehicle owners"]
    xs = [1.05 + i * 2.06 for i in range(7)]
    shapes, arrows = [], []
    for x, (lab, col, kind), txt in zip(xs, heads, body):
        shapes.append(dict(kind=kind, x=x, y=7.55, w=1.45 if kind == "circle" else 1.7, h=1.45 if kind == "circle" else 1.25,
                           color=col, text=lab, size=10.5, wrap=40, r=0.12))
        shapes.append(dict(kind="rect", x=x, y=4.65, w=1.78, h=4.1, color=col, text=txt, size=9, wrap=21))
    for a, b in zip(xs[:-1], xs[1:]):
        arrows.append(dict(pts=[(a + 0.86 if a in (xs[2], xs[5]) else a + 0.73, 7.55),
                                (b - 0.86 if b in (xs[2], xs[5]) else b - 0.73, 7.55)], color="#b20000"))
    arrows.append(dict(pts=[(xs[3], 2.6), (xs[3], 2.3)], color="#b20000"))
    arrows.append(dict(pts=[(0.25, 1.95), (0.25, 2.2), (W - 0.25, 2.2), (W - 0.25, 1.95)], color="#b20000", head=False))
    steps = [("Supplier runs the HTOL qualification test and publishes the report", "blue"),
             ("OEM shortlists candidate parts for each slot", "green"),
             ("TASER-EV puts the candidates on one basis and recommends a combination", "orange"),
             ("Parts are built into ECU, BMS and inverter modules", "yellow"),
             ("Vehicles are driven and charged in the field", "red"),
             ("Failures lead to warranty repairs, or a recall", "purple")]
    cw = (W - 0.4) / 6
    for i, (t, col) in enumerate(steps):
        shapes.append(dict(kind="chevron", x=0.2 + cw * (i + 0.5), y=1.05, w=cw - 0.08, h=1.35, color=col,
                           text=t, size=9, wrap=19))
    texts = [dict(x=W / 2, y=8.85, label="SIPOC Diagram: How EV Electronic Semiconductors Are Qualified, Selected and Used",
                  size=15, bold=True)]
    return _dg_draw(shapes, arrows, W, H, path, texts)


def _dg_flow_arrow(a, b, label=None, side=None):
    """Straight vertical arrow from the bottom of shape a to the top of shape b."""
    return dict(pts=[(a["x"], a["y"] - a["h"] / 2), (b["x"], b["y"] + b["h"] / 2)], label=label,
                lx=a["x"] + 0.28, ly=a["y"] - a["h"] / 2 - 0.15)


# fr_fig_process_map(): C1-C2 feedback, process map of the product: supplier qualification, OEM selection
# (with the TASER-EV steps), vehicle build and field use, with the failure, warranty and recall loop.
def fr_fig_process_map(path):
    W, cx, bw, gap, lane_gap = 10.0, 5.4, 4.4, 0.36, 0.3
    steps = [("Supplier", [("start", "ellipse", 0.5, "New EV electronic part"),
                           ("htol", "round", 0.8, "Qualification stress test (HTOL, AEC-Q100): n devices for t hours at "
                                                  "the test temperature; count the failures"),
                           ("report", "round", 0.55, "Publish the reliability report: test data and FIT")]),
             ("OEM", [("needs", "round", 0.8, "Define the vehicle's needs: slots, parts per vehicle, operating temperature, "
                                              "hours powered, warranty mission and target"),
                      ("short", "round", 0.65, "Shortlist candidate parts for each slot, with their test data and price")]),
             ("TASER-EV simulator", [("usable", "diamond", 1.0, "Entry usable?"),
                                     ("rate", "round", 0.65, "Arrhenius acceleration to the use temperature; failure rate "
                                                             "with its 95% interval"),
                                     ("sys", "round", 0.65, "System failure rate: parts per vehicle, series or parallel, "
                                                            "hours powered"),
                                     ("meet", "diamond", 1.2, "95% lower bound on R(mission) ≥ target?"),
                                     ("pick", "round", 0.8, "Keep the combinations no other is significantly better than; "
                                                            "choose the cheapest; warranty and recall cost")]),
             ("OEM", [("build", "round", 0.55, "Source the parts; build modules and vehicles")]),
             ("Field", [("use", "round", 0.55, "Vehicles in use: driving and charging"),
                        ("fail", "diamond", 1.1, "Part fails during the mission?"),
                        ("warr", "round", 0.6, "Warranty repair; widespread failures lead to a recall")])]
    S, lanes, y = {}, [], -1.0
    for lane, items in steps:
        top = y + 0.3
        for key, kind, h, text in items:
            w = {"ellipse": 3.0, "diamond": 3.2}.get(kind, bw)
            S[key] = dict(kind=kind, x=cx, y=y - h / 2, w=w, h=h, text=text, color="white", size=9,
                          wrap=22 if kind == "diamond" else 54)
            y -= h + gap
        lanes.append((lane, top, y + gap - 0.22))
        y -= lane_gap
    H = -y + 0.2
    for s_ in S.values():
        s_["y"] += H
    lanes = [(n, t + H, b + H) for n, t, b in lanes]
    S["excl"] = dict(kind="round", x=2.3, y=S["usable"]["y"], w=2.3, h=0.85, color="white", size=9, wrap=28,
                     text="Exclude it with the reason, or flag it as reported differently")
    S["none"] = dict(kind="round", x=2.3, y=S["meet"]["y"], w=2.3, h=1.0, color="white", size=9, wrap=28,
                     text="No combination meets it: ask for more test data, a cooler location or another part")
    S["ok"] = dict(kind="ellipse", x=8.45, y=S["fail"]["y"], w=2.0, h=0.55, color="white", size=9, text="Mission completed")
    L, R = 0.75, W - 0.75
    shapes = [dict(kind="rect", x=(L + R) / 2, y=(t + b) / 2, w=R - L, h=t - b, color="lane", lw=0.5, dashed=True)
              for _, t, b in lanes]
    texts = [dict(x=0.45, y=(t + b) / 2, label=n, size=10, bold=True, angle=90, color=INK_2) for n, t, b in lanes]
    shapes += list(S.values())
    order = ["start", "htol", "report", "needs", "short", "usable", "rate", "sys", "meet", "pick", "build", "use", "fail", "warr"]
    labels = {"usable": "Yes", "meet": "Yes", "fail": "Yes"}
    arrows = [_dg_flow_arrow(S[a], S[b], labels.get(a)) for a, b in zip(order[:-1], order[1:])]
    u, e, m, n, f, o, sh = S["usable"], S["excl"], S["meet"], S["none"], S["fail"], S["ok"], S["short"]
    side = lambda d, r: dict(pts=[(d["x"] - d["w"] / 2, d["y"]), (r["x"] + r["w"] / 2, r["y"])], label="No",
                             lx=(d["x"] - d["w"] / 2 + r["x"] + r["w"] / 2) / 2, ly=d["y"] + 0.15)
    arrows += [side(u, e), side(m, n),
               dict(pts=[(n["x"] - n["w"] / 2, n["y"]), (0.95, n["y"]), (0.95, sh["y"]), (sh["x"] - bw / 2, sh["y"])]),
               dict(pts=[(f["x"] + f["w"] / 2, f["y"]), (o["x"] - o["w"] / 2, o["y"])], label="No",
                    lx=(f["x"] + f["w"] / 2 + o["x"] - o["w"] / 2) / 2, ly=f["y"] + 0.15)]
    w_, ht = S["warr"], S["htol"]
    arrows.append(dict(pts=[(w_["x"] + bw / 2, w_["y"]), (W - 0.45, w_["y"]), (W - 0.45, ht["y"]),
                            (ht["x"] + bw / 2, ht["y"])]))
    texts.append(dict(x=W - 0.3, y=(w_["y"] + ht["y"]) / 2, label="Field returns go back to the supplier and the OEM",
                      size=9, angle=90))
    texts.append(dict(x=W / 2, y=H - 0.3, label="Process Map: From Supplier Qualification to the Vehicle in the Field",
                      size=13, bold=True))
    return _dg_draw(shapes, arrows, W, H, path, texts)


# fr_fig_research_map(): the earlier research process map (Appendix), brought up to the current model:
# input check (A25), better-or-tied (A23, E34-E35), series/parallel slots (A27), hours powered (A29, E39).
def fr_fig_research_map(path):
    W, cx, bw, gap = 10.0, 6.2, 5.0, 0.4
    seq = [("start", "ellipse", 0.55, "Candidate components for each slot"),
           ("enter", "round", 0.95, "Enter each candidate: HTOL test data (T, t, n, f) or published FIT / MTTF, unit price, "
                                    "parts per vehicle, series or parallel, hours powered"),
           ("usable", "diamond", 1.25, "Entry complete? (a blank is never read as 0)"),
           ("agree", "diamond", 1.25, "Test data and published value within 2×?"),
           ("arr", "diamond", 1.25, "Can thermal aging be modeled with Arrhenius?"),
           ("cond", "round", 0.7, "User enters the operating temperature or band and the mission hours"),
           ("af", "round", 0.7, "Acceleration factor AF = exp[(Ea/k)(1/T_use − 1/T_test)] and equivalent device-hours D = n·t·AF"),
           ("lam", "round", 0.7, "Failure rate λ = f/D (0.693/D if f = 0), its 2.5th–97.5th percentile and 95% maximum (chi-square)"),
           ("sys", "round", 0.95, "Combine one part per slot: λ_sys = Σ q·λ·(hours powered / mission), with a parallel branch "
                                  "where marked; check the 95% lower bound on R(mission) ≥ target"),
           ("tie", "round", 0.95, "Better or tied: exact two-rate test on failures (p < 0.05); recommend the cheapest "
                                  "combination that meets the target among those no other beats"),
           ("cost", "round", 0.7, "Warranty failures, recall chance and total cost per 1,000 vehicles"),
           ("sens", "round", 0.7, "Sensitivity (temperature, Ea, mission, quantities, life models); assumptions and limitations"),
           ("end", "ellipse", 0.55, "Supplier recommendation")]
    S, y = {}, -0.9
    for key, kind, h, text in seq:
        w = {"ellipse": 3.6, "diamond": 3.0}.get(kind, bw)
        S[key] = dict(kind=kind, x=cx, y=y - h / 2, w=w, h=h, text=text, color="white", size=9,
                      wrap=20 if kind == "diamond" else 56)
        y -= h + (0.75 if kind == "diamond" else gap)
    H = -y + 0.3
    for s_ in S.values():
        s_["y"] += H
    side = dict(kind="round", x=1.75, w=2.9, h=0.8, color="white", size=9, wrap=30)
    S["excl"] = dict(side, y=S["usable"]["y"], text="Exclude with the reason; the other entries still run")
    S["excl2"] = dict(kind="ellipse", x=1.75, y=S["usable"]["y"] - 0.85, w=1.8, h=0.45, color="white", size=9, text="Excluded")
    S["flag"] = dict(side, y=S["agree"]["y"], text="Flag as reported differently; use the test data")
    S["sep"] = dict(side, y=S["arr"]["y"], text="Flag for a separate model (thermal cycling, vibration, humidity)")
    S["sep2"] = dict(kind="ellipse", x=1.75, y=S["arr"]["y"] - 0.85, w=2.7, h=0.45, color="white", size=9,
                     text="Separate treatment required")
    order = [k for k, *_ in seq]
    labels = {"usable": "Yes", "agree": "Yes", "arr": "Yes"}
    arrows = [_dg_flow_arrow(S[a], S[b], labels.get(a)) for a, b in zip(order[:-1], order[1:])]
    for d_, r_ in (("usable", "excl"), ("agree", "flag"), ("arr", "sep")):
        d, r = S[d_], S[r_]
        arrows.append(dict(pts=[(d["x"] - d["w"] / 2, d["y"]), (r["x"] + r["w"] / 2, r["y"])], label="No",
                           lx=(d["x"] - d["w"] / 2 + r["x"] + r["w"] / 2) / 2, ly=d["y"] + 0.15))
    ag, ar = S["agree"], S["arr"]
    join = (ag["y"] - ag["h"] / 2 + ar["y"] + ar["h"] / 2) / 2
    arrows += [_dg_flow_arrow(S["excl"], S["excl2"]), _dg_flow_arrow(S["sep"], S["sep2"]),
               dict(pts=[(1.75, S["flag"]["y"] - 0.4), (1.75, join), (cx, join)], head=False)]
    texts = [dict(x=W / 2, y=H - 0.4, label="Research Process Map: How TASER-EV Turns Test Reports into a Recommendation",
                  size=12.5, bold=True)]
    return _dg_draw(list(S.values()), arrows, W, H, path, texts)


# fr_fig_voc(): C3 feedback, VOC tree: several customer needs, each with a requirement and a measure that can
# be counted. Measures are named, not filled with results.
def fr_fig_voc(path):
    W, H = 11.0, 13.1
    needs = ["Accurate and comparable reliability estimates", "Reliable EV electronic systems",
             "Fair comparison of suppliers", "Cost-effective component and supplier selection",
             "Efficient reliability evaluation", "Results the engineer can trust"]
    reqs = [["Estimate component reliability under user-defined operating conditions",
             "Put reports tested under different conditions on one basis"],
            ["Evaluate the combined system reliability against the target"],
            ["Call a supplier more reliable only when the test data show it"],
            ["Compare supplier combinations on reliability and cost together"],
            ["Compare many candidates and combinations quickly"],
            ["Check every entry and validate the method against known answers"]]
    meas = ["Component FIT at the use temperature, with its 95% interval",
            "95% lower bound on system R(mission) against the target; system FIT and its 95% maximum",
            "p-value of the exact two-rate test on failures (better only if p < 0.05)",
            "Expected warranty failures per 1,000 vehicles; chance of at least one recall (%); total cost per 1,000 vehicles ($)",
            "Engineer-hours per evaluation; combinations evaluated per run",
            "Calculated vs. published FIT ratio; share of 95% intervals that cover the true rate (%); entries excluded or flagged"]
    top, rowh = 10.2, 1.62
    shapes, arrows = [], []
    colx, colw = [1.65, 5.35, 9.2], [2.75, 3.9, 3.2]
    for x, w in zip(colx, colw):
        shapes.append(dict(kind="round", x=x, y=top - 3 * rowh + rowh / 2 + 0.02, w=w + 0.3, h=6 * rowh + 0.35, color="voc", r=0.35))
    texts = [dict(x=x, y=11.65, label=l, size=13) for x, l in zip(colx, ["Customer\nNeed", "Customer\nRequirement", "Performance\nStandard"])]
    for i in range(6):
        y = top - i * rowh
        shapes.append(dict(kind="round", x=colx[0], y=y, w=colw[0] - 0.25, h=rowh - 0.25, color="white", text=needs[i], size=9.5, wrap=24, r=0.2))
        rs = reqs[i]; hh = (rowh - 0.25) / len(rs)
        ry = [y + (rowh - 0.25) / 2 - hh * (j + 0.5) for j in range(len(rs))]
        for j, (r_, yy) in enumerate(zip(rs, ry)):
            shapes.append(dict(kind="round", x=colx[1], y=yy, w=colw[1] - 0.25, h=hh - 0.08, color="white", text=r_, size=9.5, wrap=36, r=0.2))
            arrows.append(dict(pts=[(colx[0] + (colw[0] - 0.25) / 2, y), (colx[1] - (colw[1] - 0.25) / 2, yy)], color="#2e7d32"))
            arrows.append(dict(pts=[(colx[1] + (colw[1] - 0.25) / 2, yy), (colx[2] - (colw[2] - 0.25) / 2, y)], color="#b20000"))
        shapes.append(dict(kind="round", x=colx[2], y=y - 0.12, w=colw[2] - 0.25, h=rowh - 0.25, color="white", text=meas[i], size=9, wrap=32, r=0.2))
        texts.append(dict(x=colx[2], y=y + (rowh - 0.25) / 2 - 0.2, label="MEASURE", size=9.5, bold=True))
    texts += [dict(x=W / 2, y=12.75, label="Voice of the Customer Tree", size=18, bold=True),
              dict(x=W / 2, y=12.35, label="for TASER-EV", size=12, bold=True),
              dict(x=W / 2, y=0.55, label="Customer: reliability/quality engineer who has to choose EV electronic components", size=11.5)]
    return _dg_draw(shapes, arrows, W, H, path, texts)


KIND_COLORS = {"Texas Instruments": BLUE, "Hypothetical": ORANGE}


def fr_fig_parts(t, path, floor=1e-3):
    """F1 (feedback A7): every candidate at 55 C, sorted by FIT within its slot, TI vs hypothetical; estimate,
    2.5th-97.5th percentile and the 95% maximum. A lower bound of 0 (zero failures) is drawn at the edge."""
    d = t.assign(label=t["slot"] + ": " + t["part"], lower_plot=t["fit_lower"].clip(lower=floor))
    d = slot_order(d, "label", "fit_estimate", ascending=False)
    p = (ggplot(d, aes(x="label", color="kind"))
         + geom_linerange(aes(ymin="lower_plot", ymax="fit_upper"), size=1.1)
         + geom_point(aes(y="fit_estimate"), size=2.6)
         + geom_point(aes(y="fit_95_max"), shape="|", size=5)
         + coord_flip() + scale_y_log10(labels=lambda v: [f"{x:g}" for x in v])
         + scale_color_manual(values=KIND_COLORS, limits=list(KIND_COLORS))
         + labs(x="", y="FIT per part at 55 C (log scale): estimate (dot), 2.5th-97.5th percentile (line), 95% maximum (|)",
                title="Within each slot the intervals overlap: the tests cannot rank the suppliers",
                subtitle="24 candidates sorted by estimated FIT within each slot\nLines reaching the left edge had zero failures "
                         "(lower bound 0)")
         + theme_taser(8.5, 7, "x"))
    return save(p, path)


def fr_fig_heatmap(h, path):
    """F3 (feedback A6): one cell per part, its slot by its supplier; colour and label = the share of the
    combinations that use that part and meet the target (95% confidence)."""
    d = h.copy()
    d["slot"] = pd.Categorical(d["slot"], categories=SLOTS[::-1], ordered=True)
    d["letter"] = pd.Categorical(d["letter"], categories=["TI", "A", "B", "C"], ordered=True)
    d["pct"] = 100 * d["share_meeting_target"]
    d["text"] = [f"{v:.0f}%" for v in d["pct"]]
    d["ink"] = np.where(d["pct"] > 55, "#ffffff", INK)
    p = (ggplot(d, aes(x="letter", y="slot", fill="pct"))
         + geom_tile(color=SURFACE, size=1.5)
         + geom_text(aes(label="text", color="ink"), size=9)
         + scale_color_identity()
         + scale_fill_gradient(low="#fdf1e4", high="#b4470e", limits=(0, 100), name="% meeting target")
         + labs(x="Supplier (TI = the real TI part; A, B, C = hypothetical)", y="",
                title="Which parts sink a vehicle system",
                subtitle="Each cell: of the 1,024 combinations using this part,\nthe % whose system meets R >= 0.999 with 95% confidence")
         + theme_taser(7.5, 4.6, "none") + theme(legend_position="right", legend_title=element_text(size=8)))
    return save(p, path)


PICK_NAMES = {"recommended": "Recommended", "lowest_estimate": "Lowest estimate",
              "price_only": "Cheapest to buy", "least_reliable": "Least reliable"}


def fr_fig_cloud(c, path, target_fit):
    """F4 (feedback A12): every combination's total cost per 1,000 vehicles against its 95% maximum system FIT
    (the number the target is checked on); the named picks labelled."""
    d = c.assign(status=np.where(c["meets_target"], "meets the target", "misses the target"))
    named = d[d["pick"] != ""].assign(name=lambda x: x["pick"].map(PICK_NAMES))
    p = (ggplot(d, aes(x="system_fit_95_max", y="total_cost"))
         + geom_point(aes(color="status"), alpha=0.35, size=1.2)
         + geom_vline(xintercept=target_fit, linetype="dashed", color=INK_2)
         + annotate("text", x=target_fit * 1.08, y=d["total_cost"].max(), label=f"target: {target_fit:.0f} FIT",
                    ha="left", va="top", size=7, color=INK_2)
         + geom_point(named, shape="*", size=6, color=INK)
         + geom_text(named[named["pick"] != "least_reliable"], aes(label="name"), ha="left", nudge_x=0.04, size=7, color=INK)
         + geom_text(named[named["pick"] == "least_reliable"], aes(label="name"), ha="right", nudge_x=-0.04, size=7, color=INK)
         + scale_x_log10() + scale_y_log10(labels=lambda v: [f"${x / 1000:,.0f}k" for x in v])
         + scale_color_manual(values={"meets the target": BLUE, "misses the target": ORANGE})
         + labs(x="System FIT, 95% maximum (log scale)", y="Total cost per 1,000 vehicles (log scale)",
                title="Every combination: the recommended one is cheap and inside the target",
                subtitle="Total = parts + $520 per warranty repair + expected recall cost; 4,096 combinations")
         + theme_taser(8.5, 5.4, "both"))
    return save(p, path)


def fr_fig_temperature(sw, path, target_fit):
    """F5: system FIT vs operating temperature: estimate (line), 2.5th-97.5th percentile (band, lower edge
    clipped where it is 0), 95% maximum (dashed) against the target."""
    order = list(dict.fromkeys(sw["system"]))
    d = sw.assign(lo=sw["fit_lower"].clip(lower=sw["fit_estimate"].min() / 10))
    p = (ggplot(d, aes(x="temperature_c", color="system", fill="system"))
         + geom_ribbon(aes(ymin="lo", ymax="fit_upper"), alpha=0.15, color="none")
         + geom_line(aes(y="fit_estimate"), size=1.1)
         + geom_line(aes(y="fit_95_max"), linetype="dashed", size=0.7)
         + geom_hline(yintercept=target_fit, color=INK)
         + annotate("text", x=d["temperature_c"].min(), y=target_fit * 1.4, label=f"target: at most {target_fit:.0f} FIT",
                    ha="left", size=7, color=INK)
         + scale_y_log10(breaks=[1, 10, 100, 1000, 10000, 100000], labels=lambda v: [f"{x:,.0f}" for x in v])
         + scale_color_manual(values=[BLUE, ORANGE], limits=order)
         + scale_fill_manual(values=[BLUE, ORANGE], limits=order)
         + labs(x="Operating temperature (C)", y="System FIT (log scale)",
                title="Temperature: how hot each system can run and still meet the target",
                subtitle="Solid: estimate; band: 2.5th-97.5th percentile; dashed: 95% maximum, which must stay under the line")
         + theme_taser(8, 5, "y"))
    return save(p, path)


def fr_fig_sensitivity(sens, path, floor=1e-3):
    """F6 (feedback A4, A5): the recommended combination under each setting, as a share of the largest system FIT
    the target allows (100% = on the target), ranked by how far it moves from the baseline; the grey bar is the
    range of all 4,096 combinations under that setting."""
    d = sens.copy()
    d["lo"] = (100 * d["all_min_share"]).clip(lower=100 * floor)
    d["hi"] = 100 * d["all_max_share"]
    d["rec"] = (100 * d["recommended_share_of_target"]).clip(lower=100 * floor)
    # rank the input settings by effect (top = largest); the baseline and the two percentile rows (statistical
    # uncertainty, not a setting) sit at the bottom, apart
    stat = d[d["group"] == "statistical uncertainty"]
    inputs = d[~d["group"].isin(["statistical uncertainty", "baseline"])].sort_values("effect")
    order = list(stat["setting"]) + list(d.loc[d["group"] == "baseline", "setting"]) + list(inputs["setting"])
    d["setting"] = pd.Categorical(d["setting"], categories=order, ordered=True)
    base = float(100 * sens.iloc[0]["recommended_share_of_target"])
    p = (ggplot(d, aes(y="setting"))
         + geom_segment(aes(x="lo", xend="hi", yend="setting"), color=GRID, size=5)
         + geom_vline(xintercept=base, linetype="dashed", color=INK_2)
         + geom_vline(xintercept=100, color=ORANGE)
         + annotate("text", x=105, y=0.6, label="target", ha="left", va="bottom", size=7, color=ORANGE)
         + geom_point(aes(x="rec"), color=BLUE, size=3)
         + scale_x_log10(labels=lambda v: [f"{x:g}%" for x in v])
         + labs(x="System FIT as % of the most the target allows (log): recommended (dot), all 4,096 (grey)", y="",
                title="What moves the answer most: operating temperature",
                subtitle="One setting changed at a time, largest effect at the top; dashed: baseline.\n"
                         "Bottom two rows: the tests' own uncertainty (a 0 is drawn at the left edge)")
         + theme_taser(9, 5.4, "x"))
    return save(p, path)


def fr_fin_costs(base, path, fleet):
    """Financial F1 (feedback A10): where the money goes for each choice, one model year: purchase, warranty
    repairs and expected recall cost (stacked, estimate), with the total's 2.5th-97.5th percentile as a bar."""
    est = base[base["case"] == "estimate"]
    order = list(dict.fromkeys(est["label"]))
    parts = {"purchase": "Parts", "warranty_repairs": "Warranty repairs", "expected_recall_cost": "Expected recall cost"}
    d = est.melt(id_vars=["label"], value_vars=list(parts), var_name="item", value_name="usd")
    d["item"] = pd.Categorical(d["item"].map(parts), categories=list(parts.values())[::-1], ordered=True)
    d["label"] = pd.Categorical(d["label"], categories=order[::-1], ordered=True)
    d["musd"] = d["usd"] / 1e6
    rng = base.pivot_table(index="label", columns="case", values="total").reset_index()
    rng["label"] = pd.Categorical(rng["label"], categories=order[::-1], ordered=True)
    for c in ("lower", "upper", "estimate"):
        rng[c] = rng[c] / 1e6
    p = (ggplot(d, aes(x="label", y="musd", fill="item"))
         + geom_col(width=0.6)
         + geom_linerange(rng, aes(x="label", ymin="lower", ymax="upper"), inherit_aes=False, color=INK, size=0.8)
         + coord_flip()
         + scale_fill_manual(values={"Parts": GRID, "Warranty repairs": BLUE, "Expected recall cost": ORANGE},
                             limits=list(parts.values()))
         + labs(x="", y=f"Cost for one model year of {fleet:,} vehicles ($ million)",
                title="The cheapest parts are not the cheapest choice: recall risk decides",
                subtitle="Bars: estimate; black line: total with every part at its 2.5th-97.5th percentile rate")
         + theme_taser(8.5, 3.8, "x"))
    return save(p, path)


def fr_fin_recall(curve, path, k, fleet):
    """Financial F2 (feedback A9): chance of at least one recall vs operating temperature for each choice:
    estimate (line) and the 2.5th-97.5th percentile band."""
    order = list(dict.fromkeys(curve["choice"]))
    d = curve.assign(est=100 * curve["p_any_recall_estimate"], lo=100 * curve["p_any_recall_lower"],
                     hi=100 * curve["p_any_recall_upper"])
    d["choice"] = pd.Categorical(d["choice"], categories=order, ordered=True)
    cols = [BLUE, "#1baf7a", ORANGE][:len(order)]
    p = (ggplot(d, aes(x="temperature_c", color="choice", fill="choice"))
         + geom_ribbon(aes(ymin="lo", ymax="hi"), alpha=0.2, color="none")
         + geom_line(aes(y="est"), size=1.2)
         + facet_wrap("~choice", ncol=3)
         + scale_y_continuous(limits=(0, 100))
         + scale_color_manual(values=cols, limits=order) + scale_fill_manual(values=cols, limits=order)
         + labs(x="Operating temperature (C)", y="Chance of at least one recall, %",
                title="The recommended choice stays recall-free up to about 60 C; the price-only choice up to about 45 C",
                subtitle=f"{fleet:,} vehicles, 2,920 h; recall at {k} field failures of one part type\n"
                         "Line: estimate; band: every part at its 2.5th-97.5th percentile rate")
         + theme_taser(9.5, 4.2, "y") + theme(legend_position="none"))
    return save(p, path)


# --- Dashboard (dashboard/design.md Section 6, served by POST /api/figures) -------------------------------
# Same grammar as the report figures, drawn on the dashboard's panel colours (dark or light) and returned as
# SVG text. Each takes the tables the API already computes (functions/scenarios.py); nothing is recomputed.

# Dashboard figure colours, matching the page's engineering-desktop look (2026-12-04): a boxed white (or charcoal)
# axes with a light grid, and the numerical-computing default line order (blue, orange, yellow-brown).
DASH = {
    "dark": {"surface": "#26292d", "ink": "#e8e8e8", "ink_2": "#a3a9b1", "grid": "#3a3f45", "box": "#8a9098",
             "tiers": ["#4ea5f0", "#f08a4b", "#d9b84a"], "ok": "#5cc46f", "bad": "#ff6b6b",
             "lines": ["#4ea5f0", "#f08a4b", "#d9b84a"]},
    "light": {"surface": "#ffffff", "ink": "#1a1a1a", "ink_2": "#4d535b", "grid": "#e3e5e8", "box": "#4d535b",
              "tiers": ["#0072bd", "#d95319", "#8a6d00"], "ok": "#1e7b34", "bad": "#c00000",
              "lines": ["#0072bd", "#d95319", "#8a6d00"]},
}


def dash_theme(mode="dark", width=8, height=4.2, grid="x"):
    """theme_classic() on the dashboard's panel colour with a full box around the axes (engineering-desktop look);
    base size 11 pt so text stays readable on screen."""
    c = DASH[mode]
    t = theme_classic(base_size=11) + theme(
        figure_size=(width, height), dpi=100,
        plot_background=element_rect(fill=c["surface"], color=c["surface"]),
        panel_background=element_rect(fill=c["surface"]),
        legend_background=element_rect(fill=c["surface"]),
        legend_key=element_rect(fill=c["surface"], color=c["surface"]),
        axis_line=element_blank(), axis_ticks=element_line(color=c["box"]),
        panel_border=element_rect(color=c["box"], fill=None, size=0.8),
        axis_text=element_text(color=c["ink_2"], size=10), axis_title=element_text(color=c["ink"], size=11),
        legend_position="top", legend_title=element_blank(), legend_text=element_text(color=c["ink"], size=10),
        text=element_text(color=c["ink"]))
    line = element_line(color=c["grid"], size=0.5)
    if grid in ("x", "both"):
        t += theme(panel_grid_major_x=line)
    if grid in ("y", "both"):
        t += theme(panel_grid_major_y=line)
    return t


def to_svg(p):
    """The figure as SVG text (text drawn as paths, so it looks the same in every browser)."""
    import io
    buf = io.BytesIO()
    p.save(buf, format="svg", verbose=False)
    return buf.getvalue().decode("utf-8")


TIER_LABELS = {1: "most reliable or tied", 2: "second group", 3: "third group or lower"}


def dash_fig_a_rates(parts, target_fit, mode="dark", floor=1e-3):
    """(a) FIT per vehicle (q x FIT) of every submitted part at its own operating temperature: estimate (dot),
    95% interval (line), one-sided 95% maximum (|, the value checked against the target, A13), coloured by
    the better-or-tied tier in its slot (E34). Dashed line: the target as a FIT. A lower bound of 0 (zero
    failures) is drawn at the axis edge."""
    c = DASH[mode]
    d = parts.assign(label=parts["slot"].astype(str) + ": " + parts["manufacturer"].astype(str),
                     lower_plot=parts["fit_per_vehicle_lower"].clip(lower=floor),
                     tier=parts["reliability_tier"].clip(upper=3).map(TIER_LABELS))
    d = slot_order(d, "label", "fit_per_vehicle_estimate", ascending=False)
    tiers = [TIER_LABELS[k] for k in sorted(TIER_LABELS) if TIER_LABELS[k] in set(d["tier"])]
    p = (ggplot(d, aes(x="label", color="tier"))
         + geom_hline(yintercept=target_fit, linetype="dashed", color=c["bad"], size=0.6)
         + geom_linerange(aes(ymin="lower_plot", ymax="fit_per_vehicle_upper"), size=1.1)
         + geom_point(aes(y="fit_per_vehicle_estimate"), size=3)
         + geom_point(aes(y="fit_per_vehicle_upper_one_sided"), shape="|", size=6)
         + coord_flip() + scale_y_log10()
         + scale_color_manual(values=dict(zip(TIER_LABELS.values(), c["tiers"])), limits=tiers)
         + labs(x="", y=f"FIT per vehicle (log scale); dashed = target, {target_fit:,.0f} FIT")
         + dash_theme(mode, 8, max(2.6, 0.9 + 0.42 * len(d)), "x"))
    return p


HEAT = {"dark": ("#2b2622", "#f5a25c"), "light": ("#fdf1e4", "#b4470e")}   # low / high FIT, one warm hue


def dash_fig_b_heatmap(heat, columns, n_scenarios, mode="dark"):
    """(b) Scenario x slot heatmap (rough-draft feedback A6): one row per scenario in the dashboard's order,
    one column per slot. Colour = the part's FIT per vehicle on a log scale (darker / brighter = more
    failures); the cell names the supplier. Last column: the system FIT (E37); a red outline marks a
    scenario below the target (E38)."""
    c = DASH[mode]
    low, high = HEAT[mode]
    d = heat.copy()
    d["log_fit"] = np.log10(d["fit"].clip(lower=1e-3))
    rows = list(dict.fromkeys(d["row"]))
    d["row"] = pd.Categorical(d["row"], categories=rows[::-1], ordered=True)
    d["column"] = pd.Categorical(d["column"], categories=columns, ordered=True)
    lo, hi = float(d["log_fit"].min()), float(d["log_fit"].max())
    mid = (lo + hi) / 2
    strong = (d["log_fit"] > mid) if mode == "light" else (d["log_fit"] <= mid)
    d["text_color"] = np.where(strong, "#ffffff", "#1b2128") if mode == "light" else np.where(strong, "#d9dfe6", "#1b2128")
    fails = d[(d["kind"] == "system") & ~d["meets"]]
    shown = len(rows)
    p = (ggplot(d, aes(x="column", y="row"))
         + geom_tile(aes(fill="log_fit"), color=c["surface"], size=1.2)
         + geom_text(aes(label="label", color="text_color"), size=9)
         + scale_fill_gradient(low=low, high=high, name="FIT per vehicle",
                               labels=lambda v: [f"{10 ** x:,.0f}" if x >= 1 else f"{10 ** x:.2g}" for x in v])
         + scale_color_identity()
         + scale_x_discrete(labels=lambda v: [x.replace(" ", "\n") for x in v])   # two-word names on two lines
         + guides(fill=guide_colorbar(display="rectangles", nbin=12))   # a few blocks, not thousands of paths
         + labs(x="", y="", caption=(f"First {shown} of {n_scenarios:,} scenarios" if shown < n_scenarios else ""))
         + dash_theme(mode, 8, 1.3 + 0.32 * shown, "none")
         + theme(axis_line=element_blank(), axis_ticks=element_blank(), legend_position="right",
                 legend_title=element_text(color=c["ink"], size=10),
                 plot_caption=element_text(color=c["ink_2"], size=9)))
    if len(fails):
        p += geom_tile(data=fails, fill="none", color=c["bad"], size=1.4, width=0.9, height=0.84)   # one box per cell
    return p


def money_labels(v):
    """$ axis labels with as many decimals as the spread needs, so no two labels read the same."""
    v = [x for x in v if np.isfinite(x)]
    spread = (max(v) - min(v)) if len(v) > 1 else 0
    dec = 0 if spread >= 20 or spread == 0 else (1 if spread >= 2 else 2)
    return [f"${x:,.{dec}f}" for x in v]


def dash_fig_c_cost(scenarios, target_r, fleet_size, mode="dark"):
    """(c) Trade-off between reliability and cost: every scenario as a faded point (system 95% lower bound on
    R(mission), A13, against the total cost estimate: parts + repairs + recall risk, A14, A28, E31), green if it
    meets the target and red if not. The scenarios no other scenario beats on both (functions/scenarios.py
    best_tradeoff) are joined by a line; its two ends are numbered as in the table and the recommended scenario
    (A23) is the star. Dashed: the target. A recall is close to all-or-nothing, so costs form bands, one per
    likely recall campaign (expected number of recalls, rounded); with recalls in the total the cost axis is
    logarithmic and the bands are named at the right. The 95% interval on cost is in the table and the summary."""
    from functions.scenarios import best_tradeoff
    c = DASH[mode]
    rec_color = c["tiers"][0]
    kind = np.where(scenarios["meets_target_at_confidence"], "meets target", "below target")
    d = scenarios.assign(kind=kind)
    rec = d[d["recommended"]]
    curve = d[best_tradeoff(d)].sort_values("total_cost_estimate")
    ends = curve.iloc[[0, -1]].drop_duplicates("scenario")
    ends = ends[~ends["scenario"].isin(rec["scenario"])].assign(lab=lambda e: ["  #" + str(x) for x in e["scenario"]])
    many = len(d) > 50
    raster = len(d) > 300          # thousands of points: drawn as one embedded image so the SVG stays small
    kinds = [k for k in ("meets target", "below target") if k in set(kind)]
    cost = d["total_cost_estimate"]
    log_axis = cost.max() > 2 * cost.min()             # wide range (recalls): log scale, so the cheap end has room
    bands = None
    if "expected_recalls_estimate" in d and log_axis:
        n = d["expected_recalls_estimate"].round().astype(int)
        bands = (d.assign(n=n).groupby("n")["total_cost_estimate"].median().reset_index()
                 .assign(lab=lambda b: ["no recall likely" if k == 0 else f"{k} recall{'s' if k > 1 else ''} likely"
                                        for k in b["n"]]))
    xr = d["system_r_lower_bound"]
    span = max(xr.max() - xr.min(), 1e-6)
    p = (ggplot(d, aes(x="system_r_lower_bound", y="total_cost_estimate"))
         + annotate("vline", xintercept=target_r, linetype="dashed", color=c["bad"], size=0.6)
         + geom_point(aes(color="kind", shape="kind"), size=1.4 if many else 3, alpha=0.22 if many else 0.55,
                      stroke=0 if many else 0.5, raster=raster)
         + geom_step(data=curve, color=c["ink"], size=0.9, direction="vh")
         + geom_point(data=curve, color=c["ink"], size=2.4)
         + scale_color_manual(values={"meets target": c["ok"], "below target": c["bad"]}, limits=kinds)
         + scale_shape_manual(values={"meets target": "o", "below target": "X"}, limits=kinds)
         + guides(color=guide_legend(override_aes={"alpha": 1, "size": 3}))
         # room on the right for the curve's numbers and, with recalls, the band names
         + scale_x_continuous(expand=(0.03, 0, 0.30 if bands is not None else 0.09, 0),
                              breaks=lambda lim: [b for b in breaks_extended(n=5)(lim) if b <= 1])   # R is at most 1
         + (scale_y_log10(labels=money_labels) if log_axis else scale_y_continuous(labels=money_labels))
         + labs(x="System R, 95% lower bound",
                y=f"Total cost per {fleet_size:,.0f} vehicles{' (log scale)' if log_axis else ''}")
         + dash_theme(mode, 8, 4.4, "both"))
    if len(ends):
        p += geom_text(data=ends, mapping=aes(label="lab"), color=c["ink"], size=9, ha="left", va="bottom")
    if bands is not None:
        p += geom_text(data=bands.assign(x=xr.max() + 0.06 * span), mapping=aes(x="x", y="total_cost_estimate", label="lab"),
                       color=c["ink_2"], size=9, ha="left", va="center", inherit_aes=False)
    if len(rec):
        p += geom_point(data=rec, color=rec_color, size=9, shape="*")
        p += annotate("text", x=rec["system_r_lower_bound"].iloc[0], y=rec["total_cost_estimate"].iloc[0],
                      label="recommended   ", ha="right", va="center", color=rec_color, size=10)
    return p

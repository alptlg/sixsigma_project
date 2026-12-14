# Draft: sections 4 and 5 on TI + hypothetical suppliers (C5)

**Status:** inserted into the Google Doc as purple suggestions on 2026-12-12 (Table 5 as a one-row-per-slot
table, heading renamed to "Results"; see change_notes.md), replacing the rough draft's 16-combination text (4 intro, 4.2–4.5, 5, 5.1, 5.2). Section 4.1
(validation, done in C1–C2) stays.

**Where every number comes from:** `results/key_numbers.md` and `financial/key_numbers_financial.md`
(regenerate with `analysis/final_report/01_results.py` and `02_financial_impacts.py`).

**Instructor comments each part answers** (see `change_notes.md`): B10 lead with the result, B12 one-line
purpose per subsection, A7 parts figure, A6 heatmap, A12 value vs current practice, A4/A5 sensitivity,
A11 units, A9/A10/A14 financial, D1 numbered equations, "NICE THIS" 1 ppm paragraph kept.

**Figure and table numbers** (new, in order): Figure 4 parts, 5 heatmap, 6 reliability vs cost, 7 temperature,
8 sensitivity, 9 life models (was 7), 10 cost breakdown, 11 recall vs temperature. Table 4 validation (kept),
5 parts, 6 picks, 7 sensitivity, 8 life models, 9 financial.

---

## 4. Results *(rename from "Preliminary Results")*

**[intro, replaces "This section presents the preliminary findings… 10 usable components…"]**

Our simulator recommends HYP-MCU-B, HYP-AFE-A, HYP-ISO-A, the TI TMP4719, HYP-GDR-B and HYP-CUR-C: a system
failure rate of 31.3 FIT (0.07–167), a 95% maximum of 137 FIT against the 343 FIT the target allows, and
0.09 expected warranty failures per 1,000 vehicles over 2,920 hours. It is the cheapest of the 1,236
combinations that meet R(2,920 h) ≥ 0.999 with 95% confidence among parts no other part is significantly more
reliable than. This section shows how it got there. The case study has 24 candidates, the real TI part and
3 hypothetical suppliers for each of the 6 slots, giving 4⁶ = 4,096 combinations, each evaluated with the
quantities per vehicle in Table 3, at 55°C over 2,920 hours. Every number is the estimate with its 2.5th–97.5th
percentile unless it is a bound.

### 4.2. Components on a Common Basis

**[replaces both paragraphs]**

*Purpose: before comparing systems, every candidate is put on the same basis, so that tests run at different
temperatures, on different numbers of devices, can be compared.*

Figure 4 and Table 5 show the 24 candidates at 55°C, sorted by estimated FIT within each slot. The MCUs have
the highest failure rates, from 2.8 FIT (HYP-MCU-B) to 40.9 FIT (HYP-MCU-A); the TI AFE, isolator, temperature
sensor and gate driver are near 0.1 FIT. Only 3 of the 24 tests saw a failure, so most intervals start at
zero, and within every slot the intervals overlap. Our simulator's two-rate test (Section 3.5) therefore finds
no candidate significantly more reliable than another in any slot: the tests cannot rank these suppliers, and
cost decides among them. The ranking matters more once quantities are applied: a part used 6 times per
vehicle, such as an AFE or a gate driver, contributes 6 times its FIT to the system.

> Figure 4: FIT per part at 55°C, sorted within each slot: estimate, 2.5th–97.5th percentile and 95% maximum
> (`results/figures/f1_parts.png`). Takeaway in the figure title: within each slot the intervals overlap.

> Table 5: Candidates at 55°C, 2,920 h: slot, part, HTOL test (temperature, n, f), FIT estimate (2.5th–97.5th
> percentile), 95% maximum, quantity per vehicle, FIT per vehicle, unit price (`results/tables/f1_parts.csv`;
> 24 rows; could go to an appendix with only the 6 recommended parts in the text).

### 4.3. Best Supplier Combinations

**[replaces the paragraph and Table 6]**

*Purpose: find the combination to buy, and show what other ways of choosing would give.*

Of the 4,096 combinations, 1,236 meet the target (Table 6). We compare the recommended combination with three
other ways of choosing:
- **Recommended:** 31.3 FIT, $209,278 per 1,000 vehicles (parts $206,030, warranty repairs $48, expected recall
  cost $3,200).
- **Lowest estimated FIT:** 8.16 FIT, the most reliable on paper, but $271,423, because it uses the more
  expensive TI parts in the AFE, isolator, gate driver and current sensor slots. It is not significantly more
  reliable than the recommended combination.
- **Cheapest to buy**, choosing on price alone: the same parts as the recommended combination except the AFE,
  HYP-AFE-B. It costs $1,500 less in parts per 1,000 vehicles but $401,572 in total, because its AFE was tested
  on only 1,798 devices and is used 6 times per vehicle, which gives a 38% chance of a recall in one model year
  (Section 5.2).
- **Least reliable:** 448 FIT (1.04–2,397), 14 times the recommended rate; it misses the target.

Figure 5 shows which parts decide whether a system meets the target. Every combination with the hypothetical
gate driver C, or with the hypothetical current sensors A or B, misses it: each was tested on only 231
devices, so its 95% maximum is about 167 FIT per part, and used 6 or 3 times per vehicle it alone exceeds the
343 FIT the whole system is allowed. Figure 6
places every combination by its 95% maximum FIT and its total cost: the recommended combination sits at the
low-cost end of the combinations inside the target.

> Table 6: The recommended combination and three other ways of choosing, 55°C, 2,920 h
>
> | Pick | Combination (MCU + AFE + isolator + temp. sensor + gate driver + current sensor) | System FIT, rate (2.5th–97.5th %) | 95% max FIT (≤ 343) | Warranty failures per 1,000 vehicles, count (2.5th–97.5th %) | Total cost per 1,000 vehicles |
> |---|---|---|---|---|---|
> | Recommended | HYP-MCU-B + HYP-AFE-A + HYP-ISO-A + TMP4719 + HYP-GDR-B + HYP-CUR-C | 31.3 (0.07–167) | 137 | 0.091 (0.0002–0.49) | $209,278 |
> | Lowest estimated FIT | HYP-MCU-B + BQ79656 + ISO7741 + TMP4719 + UCC21750 + TMCS1101 | 8.16 (0.07–44.1) | 36.4 | 0.024 (0.0002–0.13) | $271,423 |
> | Cheapest to buy | HYP-MCU-B + HYP-AFE-B + HYP-ISO-A + TMP4719 + HYP-GDR-B + HYP-CUR-C | 52.5 (0.07–280) | 228 | 0.15 (0.0002–0.82) | $401,572 |
> | Least reliable | HYP-MCU-A + HYP-AFE-B + HYP-ISO-C + HYP-TMP-A + HYP-GDR-C + HYP-CUR-A | 448 (1.04–2,397) | 1,955 (misses) | 1.31 (0.003–6.97) | $1,945,255 |

> Figure 5: Share of the combinations using each part that meet the target (`results/figures/f3_heatmap.png`).
> Figure 6: Total cost per 1,000 vehicles vs 95% maximum system FIT, all 4,096 combinations
> (`results/figures/f4_reliability_vs_cost.png`).

### 4.4. Effect of Operating Temperature

**[replaces the paragraph and Figure 5 caption]**

*Purpose: the same parts run hotter in some vehicles and positions, so we check how far the choice holds as
the temperature rises.*

Figure 7 shows the system failure rate of the recommended and the least reliable combination from 25°C to
130°C. The rate rises about 26 times between 55°C and 105°C. The recommended combination demonstrates the
target up to 65°C; the least reliable only up to 30°C. Across a 40–105°C band, only 39 of the 4,096
combinations still meet it, and the recommendation changes to the TI AFE, temperature sensor, gate driver and
current sensor, whose larger tests give lower 95% maxima. So at higher temperatures the size of a supplier's
test, not only its price, decides the choice, and the temperature a user enters should be the part's junction
temperature, not the air temperature.

> Figure 7: System FIT vs operating temperature: estimate, 2.5th–97.5th percentile band and 95% maximum
> (`results/figures/f5_temperature.png`).

### 4.5. Sensitivity Analysis and Lifetime Models

**[replaces the first paragraph, Table 7 and Figure 6 caption]**

*Purpose: find out which assumption moves the answer most, so the reader knows which input to get right.*

Each assumption was changed one at a time from the baseline (Table 7, Figure 8). To rank them on one scale,
Figure 8 shows the recommended combination's system FIT as a share of the largest FIT the target allows, so
that changes in the mission, which move the target rather than the rate, are counted too. At the baseline the
recommended combination uses 9% of the allowed FIT. Operating temperature moves it most: to 73% at 85°C and
241% at 105°C, where no combination meets the target. Activation energy is second: 32% at 0.5 eV and 3% at
0.9 eV. Doubling the mission to 5,840 hours doubles the share to 18%, and powering the battery-side parts
while charging (5,840 hours for those parts) raises it to 14%. The statistical uncertainty of the tests
themselves is as large as a temperature change: with every part at its 97.5th percentile rate the share is
49%. The grey bars show the range of all 4,096 combinations under each setting, so each dot is one
combination, the recommended one, under that setting. The recommendation stays the same at the 2.5th and
97.5th percentiles, for a shorter mission and with charging hours; it changes at 40°C, 85°C, across the band,
for either Ea and for a doubled mission, always by swapping suppliers within a slot.

The industry goal of "zero defects", below 1 ppm per component [28], cannot be demonstrated by any candidate:
the best, the TI BQ79656 and TMP4719, reach 1.1 ppm at their 95% maximum, since proving 1 ppm with no failures
needs about 8.7 billion equivalent device-hours at 55°C. *(kept from the rough draft: the instructor marked it
"NICE THIS")*

> Table 7: Sensitivity analysis, one setting changed at a time (recommended combination)
>
> | Setting (one change from the baseline) | System FIT | Share of the allowed FIT | Combinations meeting target (of 4,096) | Same recommended |
> |---|---|---|---|---|
> | Baseline: 55°C, 2,920 h, Ea 0.7 eV, estimate | 31.3 | 9% of 343 | 1,236 | — |
> | Operating temperature 105°C | 827 | 241% | 0 | none meets |
> | Operating temperature 85°C | 249 | 73% | 9 | No |
> | Temperature band 40–105°C | 204 | 59% | 39 | No |
> | Ea 0.5 eV | 109 | 32% | 176 | No |
> | Ea 0.9 eV | 9.03 | 3% | 3,341 | No |
> | Operating temperature 40°C | 9.57 | 3% | 3,168 | No |
> | Mission 5,840 h (double) | 31.3 | 18% of 171 | 380 | No |
> | Mission 1,460 h (half) | 31.3 | 5% of 685 | 2,160 | Yes |
> | Battery-side parts powered 5,840 h (charging) | 46.8 | 14% | 684 | Yes |
> | Every part at its 97.5th percentile rate | 167 | 49% | 1,236 | Yes |
> | Every part at its 2.5th percentile rate | 0.07 | 0.02% | 1,236 | Yes |

> Figure 8: What moves the answer most: the recommended combination under each setting, ranked, with the range
> of all 4,096 combinations (`results/figures/f6_sensitivity.png`).

**[replaces the life-model paragraph already suggested in C4, and Table 8 / Figure 7 → Figure 9]**

We also checked the life model itself (Figure 9, Table 8). Each alternative is fitted to the same test
evidence: the summed cumulative hazard of the tested devices equals the expected failures, Σ n·H(t) = μ
(μ = 0.693 for a zero-failure test), with shapes from Blish and Durrant [12], and the failure rate compared with
the target is the average over the mission, H(2,920 h)/2,920 h. The system FIT of the recommended combination
ranges from 40 FIT (Weibull, shape 0.8) to 4 × 10⁻¹⁷ FIT (lognormal, spread 0.5), and the models disagree on
how many combinations meet the target (409 to all 4,096), because the shape decides how many failures fall
inside a 2,920-hour mission. The recommended combination, however, keeps 5 of its 6 suppliers under every
model. The one slot that changes, the AFE or the gate driver, switches between hypothetical suppliers the tests
cannot separate: once a model makes failures rare, the expected repair and recall costs vanish and the slightly
cheaper part wins. Since the shape cannot be estimated from zero-failure tests, the exponential stays our
model: it does not depend on an assumed shape, and it is the method behind every supplier FIT.

> Table 8: System FIT of the recommended combination under each lifetime model (4,096 combinations; shapes from [12])
>
> | Lifetime model (shape) | System FIT: estimate (95% maximum) | Combinations meeting the target | Same suppliers as the exponential |
> |---|---|---|---|
> | Exponential (final model) | 31.3 (137) | 1,236 | — |
> | Lognormal σ = 1.5 (defects) | 0.043 (0.45) | 4,096 | 5 of 6 (AFE) |
> | Lognormal σ = 0.5 (wear-out) | 4 × 10⁻¹⁷ (3 × 10⁻¹⁵) | 4,096 | 5 of 6 (AFE) |
> | Weibull β = 0.8 (defects) | 40.2 (176) | 409 | 5 of 6 (gate driver) |
> | Weibull β = 2.4 (wear-out) | 0.53 (2.3) | 4,096 | 5 of 6 (AFE) |

> Figure 9: System FIT of the recommended combination under each lifetime model (`results/figures/c4_life_models.png`).

*Also to change in 3.4 (C4 paragraph): "a hypothetical isolator tested on 231 devices at 150 °C ranks ahead of the
TI ISO7741" stays true (lognormal 0.5, most reliable pick); no number there changes.*

---

## 5. Discussion

**[replaces the first paragraph; the second (data problem, from C1–C2) stays]**

Our simulator's answer for the case study is a combination of 5 hypothetical suppliers and the TI temperature
sensor at 31.3 FIT (0.07–167), with a 95% lower bound on R(2,920 h) of 0.9996 and a total cost of $209,278 per
1,000 vehicles. That answer rests on a calculation we validated separately: the TI parts reproduce their
published FITs and the 95% interval covers the true value in 98.4% of simulated cases (Section 4.1, a
validation exercise, not a result). The most useful output for an engineer is not a single FIT but the check
of whole combinations: most suppliers cannot be told apart by their tests, so the choice comes down to cost,
including the cost of the recalls that a small test cannot rule out. At higher temperatures, the size of a
supplier's test starts to decide the choice.

### 5.1. Summary of Findings

**[replaces the paragraph]**

At 55°C over 2,920 hours, 1,236 of the 4,096 combinations meet R ≥ 0.999 with 95% confidence. The recommended
combination uses 9% of the allowed failure rate and demonstrates the target up to 65°C. Operating temperature
moves the answer most, then activation energy; the statistical uncertainty of the tests is of the same
order as running the parts 30°C hotter. Choosing on price alone saves $1,500 per 1,000 vehicles in parts but carries a 38% chance of a
recall per model year. The alternative lifetime models change the failure rate by orders of magnitude but
change at most one supplier, between parts the tests cannot separate.

### 5.2. Financial Impacts

**[replaces both paragraphs, Table 9 and the recall figure]**

*Purpose: put a price on the choice: what does it cost the carmaker to choose without our simulator?*

We compare three choices for one model year of 100,000 vehicles over the 2,920-hour warranty (Table 9,
Figure 10): the recommended combination, the cheapest to buy (price only, what a buyer does without a
reliability comparison), and the least reliable (the worst case). The costs are:

(9) Expected field failures: F = Σᵢ N qᵢ (1 − e^(−λᵢ t)), with N = 100,000 vehicles, qᵢ parts per vehicle, λᵢ the
failure rate and t = 2,920 h.

(10) Warranty repairs = F × $520.

(11) Chance that part type i is recalled: P(recallᵢ) = P(Poisson(μᵢ) ≥ k), with μᵢ = N (1 − e^(−qᵢ λᵢ t)) and
k = 10 field failures.

(12) Expected recall cost = Σᵢ P(recallᵢ) × N × $520 per recalled vehicle.

(13) Cost of poor quality (COPQ) = warranty repairs + expected recall cost; total = purchase + COPQ.

A field repair and a recalled vehicle each cost $520: 1.5 hours of dealer labour at $146 per hour plus a $300
electronic module, which agrees with NADA's $440 and AlixPartners' $500 averages [cite]. Each number is
computed at the failure-rate estimate and again with every part at its 2.5th and at its 97.5th percentile
rate, which gives the bounds.

The recommended combination costs $20.9 million for the model year, almost all of it parts: 9.1 expected field
failures (0–48.9) and a 1% chance of a recall. Choosing on price alone saves $150,000 in parts but raises the
chance of a recall to 38%, for a total of $40.2 million: our simulator saves $19.2 million at the estimate.
With every part at its 97.5th percentile the saving is $7.2 million; at the 2.5th percentile no part fails and
the cheaper parts save $150,000. Against the least reliable combination, which is all but certain to be
recalled, the saving is $173.6 million. Figure 11 shows the chance of a recall as the operating temperature
rises: the recommended combination stays near zero up to about 60°C, the price-only choice up to about 45°C.

The saving depends on the recall assumptions. With a trigger of 5 failures, the price-only choice is recalled
with 96% probability and the saving grows to $61.4 million; with a trigger of 20, neither is likely to be
recalled and the recommendation becomes the cheapest combination. With $110 or $800 per recalled vehicle
instead of $520, the saving is $4.0 million or $29.7 million. Supplier qualification time is not included.

> Table 9: Cost for one model year of 100,000 vehicles, 55°C: estimate (2.5th–97.5th percentile case);
> recall at 10 field failures, $520 per repair and per recalled vehicle
>
> | | Recommended | Cheapest to buy | Least reliable |
> |---|---|---|---|
> | Expected field failures (count) | 9.1 (0–48.9) | 15.3 (0–81.7) | 130.9 (0.3–697) |
> | Chance of at least one recall | 1% (0–100%) | 38% (0–100%) | 100% (0–100%) |
> | Warranty repairs | $4,756 ($11–$25,414) | $7,970 ($11–$42,522) | $68,091 ($157–$363,845) |
> | Expected recall cost | $0.32 M ($0–$125.5 M) | $19.7 M ($0–$132.9 M) | $170.2 M ($0–$291.5 M) |
> | Cost of poor quality | $0.32 M ($0–$125.6 M) | $19.7 M ($0–$132.9 M) | $170.2 M ($0–$291.8 M) |
> | Purchase | $20.60 M | $20.45 M | $24.29 M |
> | Total | $20.9 M ($20.6–$146.2 M) | $40.2 M ($20.5–$153.4 M) | $194.5 M ($24.3–$316.1 M) |

> Figure 10: Where the money goes for each choice (`financial/figures/fin1_cost_breakdown.png`).
> Figure 11: Chance of at least one recall vs operating temperature, with the 2.5th–97.5th percentile band
> (`financial/figures/fin2_recall_vs_temperature.png`).

---

## Open points for Janset

1. **Table 5 has 24 rows.** Keep it in the text, or move it to an appendix and show only the 6 recommended parts?
2. **References to add (C12):** AEC-Q100 (test designs), the $520 sources (dealer labour rate, NADA, AlixPartners),
   and drop Ford [29] and Atlas Copco [30] if no longer cited.
3. **"Preliminary Results" → "Results"** in the heading (final report).
4. The Section 3.2 paragraph on how the hypothetical suppliers were made (drafted earlier) goes in with this.

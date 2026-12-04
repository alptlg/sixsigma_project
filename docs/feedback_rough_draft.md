# Rough draft feedback: changes to make

Source: the instructor's handwritten comments on the printed rough draft (`taser-ev-compressed.pdf`,
22 scanned pages, received 2026-12-02). Grade **4.5 / 5**, "on track", "it's really quite good".
Page numbers below are the report's printed page numbers.

**The instructor's four main challenges (p. 27):**
1. Frame the project's value added clearly.
2. Surface the math to the reader more.
3. Adjust the SIPOC and the process map.
4. Clarity checks.

Every item has a status box: `[ ]` to do, `[x]` done. Items marked **(model)** change the simulator or
the analysis, so they also apply to the website/dashboard; the rest change the report only.

---

## A. Model, analysis and dashboard

- [ ] **A1. Zero failures: show the course formula (model, p. 12).** The instructor wrote the formula
  for zero failures in the exponential: λ₁₀₀₍₁₋α₎ = −ln(α) / (nT). Our values are the same numbers:
  - estimate 0.693/D = −ln(0.5)/D;
  - 95% maximum 2.996/D = −ln(0.05)/D;
  - with D = n·T·AF.

  Write them in that form, and use the course's notation in the dashboard's "how it is calculated"
  panel.
- [x] **A2. Validation table: explain RH850 and ADI (model, p. 14).** Done 2026-12-03: RH850 explained
  (process-level rate), ADI mismatch measured (30–107×); all 4 are reference only (A20), only TI rows are
  model data. Report: show n in the validation table and move the detail to Limitations.
  - Instructor's comments: "Where's the n? Should reproduce fine?", "weird, dunno why", "Is this
    necessary? Might distract."
  - Add n (and t, f) to the validation table.
  - Find out why these 4 parts do not reproduce. Check each report's actual basis: sample size, Ea,
    reference temperature, confidence level.
  - Then either explain it in one sentence or move the detail to Limitations.
- [ ] **A3. Monte Carlo: state the details (model, p. 13).** "What params? From what distribution, how
  many samples?" State them every time Monte Carlo is mentioned: Ea ~ triangular(0.5, 0.7, 0.9) eV,
  5,000 draws, seed 5300, shared across parts.
- [ ] **A4. "Temperature has the largest effect": prove it (model, p. 17).** "How did you determine
  that? Not clear yet."
  - Rank the sensitivity rows by how much each changes the system FIT, e.g. a ratio or a tornado
    chart.
  - Say how the ranking was made.
- [ ] **A5. Sensitivity figure: add context (model, p. 19).**
  - The instructor first read the dots as different combinations.
  - Make it clear that it is one combination under each setting.
  - Show the range of the other 15 combinations for context, e.g. a band or min–max bar behind each
    dot.
- [ ] **A6. Combinations: heatmap (model, p. 16).** "Could be a cool heatmap" for the 16 combinations,
  e.g. system FIT or meets-target for each combination. Good candidate for the dashboard.
  *Dashboard done 2026-12-04: figure (b) is a scenario × slot heatmap. The report figure is still open.*
- [ ] **A7. Parts figure: purpose and order (model, p. 16).** "What's the goal of this chart? Maybe
  sort by FIT? Takeaway?"
  - Sort by FIT.
  - State the takeaway in the caption or title.
- [ ] **A8. Reliability per vehicle: diagram (model, p. 15).** "Need somewhere that describes how you
  conceive of the reliability per vehicle. Is it series? etc. Just a diagram would help." Add a
  reliability block diagram: the six slots in series, with q parts per slot. Also show it in the
  dashboard.
- [ ] **A9. Recall figure: add the 2.5th percentile (model, p. 22).** "Can you repeat for 2.5th so we
  see the band?" Show the estimate with a 2.5th–97.5th percentile band instead of only the 97.5th line.
- [ ] **A10. Financial equations and uncertainty (model, p. 21).**
  - "State equation" for the chance of a recall and the cost of poor quality: E30, E31 and E12 written
    out.
  - "State that you evaluated uncertainty by getting upper/lower CIs."
  - Say how the percentile cases are formed and what they mean.
- [ ] **A11. Units of the combination table (p. 16).** "Failures per 1,000 vehicles: FIT? or failures?"
  Label units clearly: FIT is a rate; failures per 1,000 vehicles is a count over the mission.
- [ ] **A12. Show the value against current practice (model and report, pp. 8, 27).** "Make this
  really clear, and compare yours vs what exists now." Show what an engineer does today, comparing
  datasheet FITs stated at different temperatures and confidence levels, next to the TASER-EV result
  on one basis. A natural dashboard panel.
- [ ] **A13. Evaluation-time measure (p. 8).** "Clarify hours per evaluation." The VOC tree and the
  charter promise faster evaluation. Define the measure (engineer-hours to compare N candidates), and
  measure or estimate it with and without the tool.
- [ ] **A14. Recall cost for the final report** (carried over, `docs/report_draft_notes.md`): replace
  $440 / Ford with the built-up electronics recall cost (~$110 / $520 / $800).

## B. Framing and structure

- [ ] **B1. Goal statement (p. 3).** "Your project is a 4-month project: re-orient the goal to match
  what your project achieves." Replace the December 2031 / 20%-in-5-years goal with a goal for this
  term, e.g. a working simulator that does X with Y accuracy by the final report date.
- [ ] **B2. Problem statement (p. 2).** "Relocate to intro", "crisp 1 paragraph, with numbers needed".
- [ ] **B3. Business case (p. 2).** "Add numbers, $$s."
- [ ] **B4. Charter (p. 2).** Put the charter on one page.
- [ ] **B5. What is different about our project (p. 5).** "True, but seems too general. Can we make it
  clearer what's different about your project?" (end of 1.2). Clarify "for EV electronics" in 1.3.
- [ ] **B6. Our product serves engineers (p. 8).** "Your 'product' is meta, you're serving engineers.
  Make this really clear."
- [ ] **B7. Research question (p. 10).** "Make question 'testable': 1 possible answer." Rewrite as a
  question with a definite answer, e.g. "At 55 °C over a 2,920 h mission, does the most reliable
  combination of the candidate EV components meet R ≥ 0.999 with 95% confidence?"
- [ ] **B8. Literature before diagrams (p. 9).** "Put this before your SIPOC and process map; I think it
  will make them clearer." Move 2.4 Background Literature ahead of 2.1–2.3.
- [ ] **B9. Methods list (p. 11).** "This part was just to help you plan; OK to relocate if needed."
  Move the Research Design methods list into Methodology.
- [ ] **B10. Discussion leads with the result (p. 20).**
  - "Your result is what? The best combo + stats. Say that here."
  - The current first sentence is the validation exercise: label it as such.
- [ ] **B11. Limitations at the end (p. 20).** Move the data-problem paragraph (zero failures, the 4
  parts that do not reproduce, assumed quantities) into a Limitations section at the end.
- [ ] **B12. Remind the reader what we are doing (p. 15).** "I've lost the plot, I confess. Remind the
  reader what we're trying to do here and why." Add a one-line purpose at the start of each results
  subsection.

## C. SIPOC, process map, VOC tree

- [ ] **C1. SIPOC and process map about the product (p. 7).**
  - "The process map + SIPOC should be about the product, not the research, i.e. how do EV electronic
    semiconductors get produced and/or used?"
  - "You made a diagram of your research process. Also helpful, but different. Can you amend or add to
    cover the core objective?"
  - Plan:
    - a new product process: supplier qualification test (HTOL) → datasheet FIT → OEM component
      selection → vehicle build → field use → failures, warranty and recall;
    - mark where TASER-EV enters (at selection);
    - keep the research map as a second figure.
- [ ] **C2. Process map text (p. 6).** "Walk us through it." Describe the steps in order. Delete the
  generic sentence ("The map helps the reader…").
- [ ] **C3. VOC tree (p. 8).**
  - "Is there only 1 need?" Add more customer needs.
  - "Three picks; failures, warranty and recall cost per fleet: is that a measure? Unclear." Make every
    measure measurable.
  - "Clarify hours per evaluation" (see A13).

## D. Math, definitions, citations

- [ ] **D1. Equations on their own lines, numbered (p. 13).** "Put in its own line, give a label, e.g.
  Eq. 8." For AF, D, λ, the bounds, λsys, R(t), warranty, P(recall), COPQ.
- [ ] **D2. No underscores in text (p. 13).** "Rule of thumb: no underscores in text writing. It scares
  off your reader." Write λsys, Tuse with subscripts, not λ_sys or T_use.
- [ ] **D3. Who calculated the failure rates (p. 12).** "By you? By them? If by you, show equation in
  text with ID."
- [ ] **D4. Define every term on first use** ("I already forgot what that meant"):
  - HTOL;
  - constant failure rate;
  - B0.1 life;
  - ECU, MCU, BMS, AFE ("meaning unclear", Table 3);
  - FIT;
  - activation energy.
- [ ] **D5. Cite the Arrhenius-average studies (p. 9).** "What studies? Cite a few [1, 2, 3, etc.]"
- [ ] **D6. Name the industry method (p. 9).** "…the industry method, called JEDEC JESD85A…". State the
  lognormal and Weibull shape values in the literature review ("great! state a few here if relevant").
- [ ] **D7. Explain why (p. 12).**
  - Why Ea = 0.7 eV ("explain why").
  - Why 2,920 h and why 1 failure per 1,000 vehicles ("clarify why").
  - Instead of the course reference for the goodness-of-fit point: "cite a test instead".
- [ ] **D8. Data sources (p. 11).** "Cite, date. Are these reputable vendors? Justify." Add access dates
  and a sentence on why TI, ADI, Renesas, Mouser and DigiKey are reputable sources.
- [ ] **D9. State n (p. 12).** "n = 10" for the usable parts.
- [ ] **D10. No course references in the text (pp. 12, 13, 17).** The instructor crossed out "Following
  the instructors' feedback", circled "the course gives", and wrote "they won't know what that is"
  about "every worked example in Recitation 12". Describe the method itself; cite real sources.

## E. Style

- [ ] **E1. 12 pt font** throughout (p. 5, "12 pt font common").
- [ ] **E2. Numerals:** "10 usable components", "6 slots" (p. 14).
- [ ] **E3. No contractions:** "cannot", not "can't" (p. 6).
- [ ] **E4. "Our simulator"**, not "the simulator"; "data published in different formats, units,
  parameters, etc." (p. 20).
- [ ] **E5. Grammar:** "The SIPOC diagram, in Figure 1, is used…" (p. 5).

## What the instructor liked (keep)

- The zero-defects / 1 ppm paragraph: "NICE THIS" (p. 17).
- FIT per vehicle: "good!" (p. 15).
- The failure-rate method: "OK", "But good job!!!" (p. 13).
- Shapes for semiconductors from the literature: "great!" (p. 9).
- The recall cost sources: ✓ (p. 21).

## Lessons for the website / dashboard (do not repeat)

- Lead with the answer: the best combination and its numbers first, method details on demand.
- Every chart states its goal and takeaway, is sorted meaningfully, and shows the uncertainty band
  (both percentiles), with units on every number.
- Show the math: each number links to its equation, written as an equation, not as code
  (no underscores).
- Make the value visible: TASER-EV result next to the naive datasheet comparison.
- Define every acronym in the interface (tooltips or a glossary).
- No references to the class in user-facing text.

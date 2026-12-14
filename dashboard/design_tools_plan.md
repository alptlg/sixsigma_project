# Dashboard redesign: tools plan

Working plan for the 2-hour redesign (started 2026-12-13). Written for Claude, kept in the repo so the team can see
how the design skills are used. The look-and-feel decisions themselves go in [design.md](design.md) once Janset
approves them.

## Ground rules

1. **Numbers first, looks second.** The page runs no statistics; every number comes from `select()` through the
   API. A restyle must not change, round differently or hide any number, interval, verdict or warning. After each
   step: `npm test` (format/scale/state tests) and `pytest tests/test_dashboard_api.py`.
2. **Model changes before style.** Step 0 brings the page up to the current model: TI prices, the E31 overlap
   fix, "range" labels, hours powered, better-or-tied verdicts, input-check messages. Only then restyle.
3. **One change at a time.** Janset answers the look-and-feel questions first. Then each step is: say what will
   change → build → screenshot in the browser pane → Janset approves → next. Nothing is committed until she says so.
4. **The skills are guides, not authorities.** Their hard rules (tokens, focus states, reduced motion, no
   invented metrics, no purple gradients, no emoji icons) apply. Their taste defaults lose to Janset's answers
   and to `design.md`.
5. **No third-party scripts run.** Some skills ship Node scripts (hallmark `sloplint.mjs`, taste-skill checkers).
   We use their written rules and check the page ourselves in the browser pane instead of running those scripts.
6. **Facts stay true.** Hypothetical suppliers stay labelled as hypothetical. The display names (Veltrix Micro = A,
   Norvane Devices = B, Quillon Semi = C) are only for looks, and the report says so (3.2). No fake testimonials,
   logos or usage counts.

## Which skill does what

| Stage | Skill | Used for | Not used for |
|---|---|---|---|
| Audit (read-only) | `impeccable` (critique/audit) | First pass over the current page: hierarchy, spacing, type, colour, states, accessibility. Gives the fix list we work from. | Writing the code itself |
| Audit (read-only) | `unslop` | Second opinion on the AI-generated look (glows, gradient text, tracked caps, emoji labels, uneven spacing), fixed in its order: spacing → colour → icons → copy → type → layout → details → motion | Picking a new direction without Janset |
| Direction | `impeccable` + Janset's answers | Writing the chosen direction into `design.md` (tokens: colours, type scale, spacing, radius) as the one system every component uses | — |
| Direction (optional) | `brand-identity` | Only if Janset wants a TASER-EV wordmark/logo and palette made as one set | Not needed if we keep the current name styling |
| Layout and density | `taste-skill` | Its layout, density and variety settings for a data-heavy tool page (the summary, the circuits, the scenario table); its rule of one idea per screen | Its marketing-site rules (photos, hero shaders) don't apply to a dashboard |
| Landing / About page | `hallmark` (`/hallmark redesign`) | Only if we add or redo a landing/About section: hero headline, one sentence, one action visible at 1280 × 800, about 80 words a screen | The dashboard working area (hallmark is for new pages) |
| Components | `emil-design-eng` | Knobs, buttons, part form, tooltips, popovers: press/hover states, timing, focus | — |
| Motion | `animate`, `choreograph` | Purposeful motion only: results appearing after a run (staggered summary → circuits → table), knob feedback, panel open/close | Decorative motion on numbers |
| Motion check | `review-animations`, `interrupt-ui`, `animation-performance` | Every animation interruptible, composite-only properties, reduced-motion fallback | — |
| Motion ideas | `find-animation-opportunities` | Read-only list of where motion would help, before `animate` | — |
| Stability | `fix-layout-shift` | No jumping when results, fonts or figures load, or when numbers change width (tabular numerals) | — |
| Stress test | `break-ui` | Worst-case inputs: long part names, 0 candidates in a slot, every combination failing, huge FITs, excluded entries | — |
| Polish | `apple-design`, `learn-taste` | Final details: type tracking/leading, depth, restraint | — |
| Library choice | `pick-ui-library` | Only if we decide to add a library (e.g. Motion for animation); default is no new dependency | — |

Not installed: astryx (download failed, about 200 MB), 21st-dev (needs Janset's own account and key; she adds it
through the Plugins section if wanted), the Awwwards MCP (optional; would give reference sites before the
direction step).

## Order of work (about 2 hours)

| # | Step | Time | Output |
|---|---|---|---|
| 0 | Run the page (API + Vite), screenshot every view, list model gaps | 10 min | Gap list |
| 1 | Fix the model gaps (data, labels, verdicts) | 20 min | Page matches the report |
| 2 | Janset's look-and-feel questions | 10 min | Answers |
| 3 | `impeccable` + `unslop` audit of the current page | 10 min | Prioritised fix list |
| 4 | Direction → tokens in `design.md` and `styles.css` | 15 min | One visual system |
| 5 | Layout and components, one area at a time (system panel, part form, summary, circuits, table, figures, About) | 35 min | Screenshots per area |
| 6 | Motion (`find-animation-opportunities` → `animate` → `review-animations`) | 10 min | Purposeful motion |
| 7 | `break-ui` + `fix-layout-shift` + light/dark + mobile width | 10 min | Fixes |
| 8 | Tests, mock refresh, Janset's final check, then redeploy to Posit Connect | 10 min | Live site updated |

## Checks after every step

- `.venv/Scripts/node.exe dashboard/web/node_modules/vitest/vitest.mjs run` (from `dashboard/web`) and
  `.venv/Scripts/python -m pytest tests/test_dashboard_api.py -q`.
- Screenshot in the browser pane, light and dark, laptop and narrow width.
- Every number on screen still matches `select()` for the same inputs (compare with the API response).

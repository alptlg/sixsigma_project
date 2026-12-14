import { useEffect, useRef, useState } from 'react'
// Figures: the three plotnine figures (PRD F13, dashboard/design.md Section 6), drawn by the Python server
// (analysis/plots.py dash_fig_*) as SVG in the page's theme and fetched after the results (POST /api/figures).
// The SVG comes from our own API, never from user text, so it is inserted as markup.
// The figures are small cards; a click (or Enter) opens one full size in a pop-up (a modal <dialog>: Esc, the
// close button or a click outside closes it).
const FIGS = [
  { id: 'a', key: 'rates_svg', title: 'Failure rate of each part at its operating temperature',
    read: 'FIT per vehicle (quantity × FIT), log scale. Dot = estimate, line = 95% interval, | = 95% maximum, the value checked against the target (dashed). Colour: better-or-tied group within the slot. A line reaching the left edge: zero failures, lower bound 0.' },
  { id: 'b', key: 'heatmap_svg', title: 'Which part drives each scenario',
    read: "One row per scenario, in the table's order; one column per component. Colour = that part's FIT per vehicle (log scale): the stronger the colour, the more failures. The last column is the system FIT; a red outline means the scenario is below the target." },
  { id: 'c', key: 'cost_svg', title: 'Reliability vs cost, every scenario',
    read: 'Right and low is better: more reliable for less money. Each faded point is a scenario (green meets the target, red is below it). The line joins the scenarios no other scenario beats on both; the star is the recommended scenario; dashed = target. When recalls separate the scenarios, costs form bands (log scale): a recall is close to all-or-nothing, so each band up is one more part type likely to be recalled. Cost intervals are in the table.' },
]

export default function Figures({ results, figs }) {
  const [open, setOpen] = useState(null)          // the id of the figure shown in the pop-up, or null
  const dialog = useRef(null)
  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  if (!results) return null
  const shown = FIGS.find((f) => f.id === open)
  return (
    <section className="panel figures" aria-labelledby="fig-h" aria-busy={!!figs?.loading}>
      <h2 id="fig-h">Figures {figs?.loading && <span className="count">drawing…</span>}</h2>
      {figs?.error && <p className="error-note" role="alert">The figures could not be drawn.</p>}
      <p className="hint fig-hint">Click a figure to open it full size.</p>
      <div className="fig-list">
        {FIGS.map((f) => (
          <button key={f.id} type="button" className={`fig-card ${figs?.loading ? 'stale' : ''}`} disabled={!figs?.[f.key]}
            onClick={() => setOpen(f.id)} aria-label={`Open figure (${f.id}): ${f.title}`}>
            {figs?.[f.key]
              ? <span className="fig-thumb" aria-hidden="true" dangerouslySetInnerHTML={{ __html: figs[f.key] }} />
              : <span className="fig-placeholder" aria-hidden="true">{figs?.error ? 'not drawn' : 'drawing…'}</span>}
            <span className="fig-title">({f.id}) {f.title}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="fig-dialog" aria-labelledby="fig-dialog-h" onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) setOpen(null) }}>
        {shown && (
          <figure className="fig">
            <header className="fig-dialog-head">
              <h3 id="fig-dialog-h">({shown.id}) {shown.title}</h3>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close the figure">Close</button>
            </header>
            <div className="fig-svg" role="img" aria-label={`(${shown.id}) ${shown.title}`}
              dangerouslySetInnerHTML={{ __html: figs?.[shown.key] ?? '' }} />
            <figcaption>{shown.read}</figcaption>
          </figure>
        )}
      </dialog>
    </section>
  )
}

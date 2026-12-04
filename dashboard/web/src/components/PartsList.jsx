import { fmtInt, fmtNum } from '../lib/format.js'

// PartsList: submitted parts grouped by component (PRD F8), with each slot's series / parallel switch and,
// once evaluated, each part's FIT at its operating temperature: estimated from its own test data (E4), or, only
// when the test data is incomplete, the report's published FIT (A25), labelled as such. Kept short on purpose: no price, no verdict text; an input-check note shows as a marker with
// the reason on hover, and an excluded part shows why.
// Each component is one row that opens to show its parts (closed by default, so a long system stays short);
// the row shows how many parts it has and a marker if any of them has a note or is excluded.
export default function PartsList({ slots, parts, arrangement, results, dispatch }) {
  const byName = Object.fromEntries((results?.parts ?? []).map((p) => [p.name, p]))
  const report = Object.fromEntries((results?.input_report ?? []).map((r) => [r.name, r]))
  const used = slots.filter((s) => parts.some((p) => p.slot === s))
  if (!used.length) return (
    <section className="panel parts" aria-labelledby="parts-h"><h2 id="parts-h">Parts in the system</h2>
      <p className="empty">No parts yet. Choose a component above, check its knobs and submit.</p></section>
  )
  return (
    <section className="panel parts" aria-labelledby="parts-h">
      <h2 id="parts-h">Parts in the system <span className="count">{parts.length}</span></h2>
      {used.map((slot) => {
        const how = arrangement[slot] ?? 'series'
        const mine = parts.filter((p) => p.slot === slot)
        const statuses = mine.map((p) => report[`${p.manufacturer} [${p.slot}]`]?.status)
        const flag = statuses.includes('excluded') ? 'excluded' : statuses.includes('used with warning') ? 'note' : null
        return (
          <details key={slot} className="slot-group">
            <summary className="slot-head">
              <span className="slot-name">{slot} <span className="dim part-count">{mine.length} part{mine.length === 1 ? '' : 's'}</span>
                {flag && <span className={flag === 'excluded' ? 'error-text' : 'warn-text'}> ! {flag}</span>}</span>
              <button type="button" className={`chip ${how}`} title="Switch how this component is connected"
                onClick={(e) => { e.preventDefault(); dispatch({ type: 'setArrangement', slot, value: how === 'series' ? 'parallel' : 'series' }) }}>
                {how}
              </button>
            </summary>
            <ul>
              {mine.map((p) => {
                const name = `${p.manufacturer} [${p.slot}]`
                const r = byName[name]
                const rep = report[name]
                return (
                  <li key={p.id} className={rep?.status === 'excluded' ? 'excluded' : ''}>
                    <div className="part-main">
                      <strong>{p.manufacturer}</strong>
                      <span className="num dim">{fmtNum(p.op_temp_c)} °C · {fmtInt(p.sample_size)} dev · {fmtInt(p.failures)} f · {fmtInt(p.test_hours)} h @ {fmtNum(p.test_temp_c)} °C</span>
                    </div>
                    {r && <div className="part-result">
                      {r.evidence === 'report FIT'
                        ? <span className="num" title="Test data incomplete: the report's published FIT, converted to this part's operating temperature">{fmtNum(r.fit_estimate)} FIT <span className="dim">from published FIT</span></span>
                        : <span className="num" title="Estimated from this part's own test data at its operating temperature">est. {fmtNum(r.fit_estimate)} FIT</span>}
                      {rep?.status === 'used with warning' && <span className="warn-text note-mark" tabIndex={0} title={rep.reasons}
                        aria-label={`Input-check note: ${rep.reasons}`}>! note</span>}</div>}
                    {rep?.status === 'excluded' && <div className="error">✕ excluded: {rep.reasons}</div>}
                    <div className="row-actions">
                      <button type="button" onClick={() => dispatch({ type: 'edit', id: p.id })}>Edit</button>
                      <button type="button" onClick={() => dispatch({ type: 'remove', id: p.id })} aria-label={`Remove ${p.manufacturer} from ${slot}`}>Remove</button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </details>
        )
      })}
    </section>
  )
}

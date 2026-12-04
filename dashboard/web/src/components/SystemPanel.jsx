// SystemPanel: the system settings on one line (PRD F1): the vehicle's mission hours, and under "Fleet and
// repair cost" the number of vehicles and the cost of one repair (A28: $520 when blank). Each part's own hours
// powered (A29) are set in the part form. The reliability target is fixed at 0.999 (state.js TARGET_R).
import { useEffect, useState } from 'react'

export default function SystemPanel({ system, knobs, dispatch }) {
  const set = (key) => (value) => dispatch({ type: 'setSystem', key, value })
  const spec = knobs.mission_hours
  const shown = (x) => Number(x).toLocaleString('en-US')
  const [text, setText] = useState(shown(system.mission_hours))
  useEffect(() => setText(shown(system.mission_hours)), [system.mission_hours])
  const commit = () => {
    const x = Number(String(text).replace(/[,\s]/g, ''))
    if (Number.isFinite(x) && x >= spec.min && x <= spec.max) set('mission_hours')(x)
    else setText(shown(system.mission_hours))
  }
  return (
    <section className="panel system system-bar" aria-labelledby="system-h">
      <h2 id="system-h">System</h2>
      <label className="inline">
        Mission hours
        <input className="num" inputMode="decimal" value={text} onChange={(e) => setText(e.target.value)}
          onBlur={commit} aria-label="Mission hours" onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} />
        h
      </label>
      <details className="advanced">
        <summary>Fleet and repair cost</summary>
        <div className="adv-row">
          <label className="inline">
            Vehicles
            <input className="num" type="number" min="1" step="1" value={system.fleet_size ?? 1000}
              onChange={(e) => {
                const x = Number(e.target.value)
                if (x > 0) set('fleet_size')(x)
              }} />
          </label>
          <label className="inline">
            Cost of one repair, $
            <input className="num" type="number" min="0" step="0.01" placeholder="520"
              value={system.replacement_cost ?? ''}
              onChange={(e) => {
                const v = e.target.value
                if (v === '') set('replacement_cost')(null)
                else if (Number(v) >= 0) set('replacement_cost')(Number(v))
              }} />
          </label>
        </div>
        <p className="hint">Costs are per this many vehicles (default 1,000). A warranty failure costs one field
          repair, $520 unless you enter a cost here (1.5 h dealer labour + a $300 module).</p>
      </details>
    </section>
  )
}

import Knob from './Knob.jsx'
import { fmtInterval, fmtNum, fmtR } from '../lib/format.js'

// PartForm: add one part (PRD F2-F6): component, manufacturer, series / parallel, then the knobs.
// Picking a component prefills the knobs with the real TI part for that slot. The preview under the knobs is
// that part's own numbers at its operating temperature, before it is submitted. Hours powered (A29) is how
// long this part runs during the vehicle's mission; blank means the whole mission.
const MAIN = ['op_temp_c', 'test_temp_c', 'sample_size', 'failures', 'test_hours', 'unit_price_usd', 'qty_per_vehicle']

export default function PartForm({ library, missionHours, draft, editing, preview, mock, dispatch }) {
  const prefill = (slot) => library.slots.find((s) => s.slot === slot)?.prefill
  const setValue = (key) => (value) => dispatch({ type: 'setValue', key, value })
  const knobs = library.knobs
  const v = draft.values
  const spec = (k) => (k === 'failures' ? { ...knobs.failures, max: Math.max(0, Math.min(knobs.failures.max, v.sample_size ?? 0)) } : knobs[k])

  return (
    <section className="panel part-form" aria-labelledby="part-h">
      <h2 id="part-h">{editing ? 'Edit part' : 'Add a part'}</h2>
      <div className="form-row">
        <label className="field">
          <span className="field-label">Component</span>
          <select value={draft.slot} disabled={editing}
            onChange={(e) => e.target.value && dispatch({ type: 'selectSlot', slot: e.target.value, prefill: prefill(e.target.value) })}>
            <option value="">Choose…</option>
            {library.slots.map((s) => <option key={s.slot} value={s.slot}>{s.slot}</option>)}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Manufacturer</span>
          <input type="text" value={draft.manufacturer} placeholder="e.g. Supplier B" disabled={!draft.slot}
            onChange={(e) => dispatch({ type: 'setDraft', key: 'manufacturer', value: e.target.value })}
            onKeyDown={(e) => { if (e.key === 'Enter') dispatch({ type: 'submit' }) }} />
        </label>
      </div>

      {draft.slot && (
        <>
          <div className="field">
            <span className="field-label" id="arr-label">Connected in the system</span>
            <div className="segmented" role="radiogroup" aria-labelledby="arr-label">
              {['series', 'parallel'].map((a) => (
                <button key={a} type="button" role="radio" aria-checked={draft.arrangement === a}
                  className={draft.arrangement === a ? 'on' : ''}
                  onClick={() => dispatch({ type: 'setDraft', key: 'arrangement', value: a })}>{a}</button>
              ))}
            </div>
            <span className="hint">Applies to every manufacturer of {draft.slot}.</span>
          </div>

          <div className="knob-grid">
            {MAIN.map((k) => <Knob key={k} spec={spec(k)} value={v[k]} onChange={setValue(k)} />)}
            <div className="knob-with-note">
              {/* A29: blank = powered for the whole mission; follows the mission until turned */}
              <Knob spec={knobs.hours_powered} value={v.hours_powered ?? missionHours} onChange={setValue('hours_powered')} />
              {v.hours_powered == null
                ? <span className="hint">same as the mission</span>
                : <button type="button" className="link" onClick={() => setValue('hours_powered')(null)}>same as the mission</button>}
            </div>
          </div>
          <details className="advanced">
            <summary>Advanced</summary>
            <div className="knob-grid">
              <Knob spec={knobs.ea_ev} value={v.ea_ev} onChange={setValue('ea_ev')} />
            </div>
            <p className="hint">Activation energy 0.7 eV is what every report in our data assumes.</p>
          </details>

          <Preview preview={preview} mock={mock} />

          {draft.error && <p className="error" role="alert">{draft.error}</p>}
          <div className="actions">
            <button type="button" className="primary" onClick={() => dispatch({ type: 'submit' })}>
              {editing ? 'Save changes' : 'Submit to system'}
            </button>
            {editing && <button type="button" onClick={() => dispatch({ type: 'cancelEdit' })}>Cancel</button>}
          </div>
        </>
      )}
    </section>
  )
}

function Preview({ preview, mock }) {
  if (!preview) return null
  if (preview.status === 'excluded') {
    return <div className="preview bad" role="status"><strong>Can't be used:</strong> {preview.reasons}</div>
  }
  return (
    <div className={`preview ${preview.meets_target_at_confidence ? 'ok' : 'bad'}`} role="status" aria-live="polite">
      {mock && <span className="tag">sample numbers</span>}
      <div><span className="k">Failure rate at {fmtNum(preview.op_temp_c)} °C</span>
        <span className="num">{fmtNum(preview.fit_estimate)} FIT</span>
        <span className="num dim">95% CI {fmtInterval(preview.fit_lower, preview.fit_upper)}</span></div>
      <div><span className="k">R, 95% lower bound</span>
        <span className="num">{fmtR(preview.r_mission_lower_bound)}</span>
        <span className={`badge ${preview.meets_target_at_confidence ? 'ok' : 'bad'}`}>
          {preview.meets_target_at_confidence ? 'Meets target alone' : 'Below target alone'}</span></div>
      {preview.reasons && <div className="warn-text">! {preview.reasons}</div>}
    </div>
  )
}

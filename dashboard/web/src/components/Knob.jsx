import { useEffect, useId, useRef, useState } from 'react'
import { angle, fromNorm, nudge, snap, toNorm } from '../lib/scale.js'
import { fmtValue } from '../lib/format.js'

// Knob: a rotary control in the style of an instrument front panel (dashboard/design.md Section 4).
//   drag up / down (Shift: fine) . scroll wheel . arrow keys, Page Up / Down, Home / End . type in the box
// spec: {label, unit, min, max, step, log}. onChange gets a snapped value. warn: a note shown in amber.
const R = 30
const C = 40
const polar = (deg, r = R) => {
  const a = ((deg - 90) * Math.PI) / 180
  return [C + r * Math.cos(a), C + r * Math.sin(a)]
}
function arc(from, to) {
  if (to - from < 0.01) return ''
  const [x0, y0] = polar(from)
  const [x1, y1] = polar(to)
  return `M ${x0} ${y0} A ${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${x1} ${y1}`
}

export default function Knob({ spec, value, onChange, warn, small }) {
  const id = useId()
  const ref = useRef(null)
  const drag = useRef(null)
  const cancelled = useRef(false)
  const [text, setText] = useState(String(value ?? ''))
  const [editing, setEditing] = useState(false)
  const v = Number.isFinite(value) ? value : spec.min
  const norm = toNorm(v, spec)

  useEffect(() => { if (!editing) setText(String(value ?? '')) }, [value, editing])

  // wheel needs a non-passive listener to stop the page scrolling while turning the knob
  useEffect(() => {
    const el = ref.current
    const onWheel = (e) => {
      e.preventDefault()
      onChange(nudge(v, spec, e.deltaY < 0 ? 1 : -1, false))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [v, spec, onChange])

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { y: e.clientY, norm }
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    const px = e.shiftKey ? 1000 : 200            // 200 px of drag = the full turn
    const n = drag.current.norm + (drag.current.y - e.clientY) / px
    const next = snap(fromNorm(n, spec), spec)
    if (next !== v) onChange(next)
  }
  const onPointerUp = () => { drag.current = null }

  const onKeyDown = (e) => {
    const k = e.key
    let next = null
    if (k === 'ArrowUp' || k === 'ArrowRight') next = nudge(v, spec, 1, e.shiftKey)
    else if (k === 'ArrowDown' || k === 'ArrowLeft') next = nudge(v, spec, -1, e.shiftKey)
    else if (k === 'PageUp') next = nudge(v, spec, 1, true)
    else if (k === 'PageDown') next = nudge(v, spec, -1, true)
    else if (k === 'Home') next = spec.min
    else if (k === 'End') next = spec.max
    if (next !== null) { e.preventDefault(); onChange(snap(next, spec)) }
  }

  const commit = () => {
    setEditing(false)
    if (cancelled.current) { cancelled.current = false; setText(String(value ?? '')); return }
    const x = Number(String(text).replace(/[,$\s]/g, ''))
    if (Number.isFinite(x)) onChange(snap(x, spec))
    else setText(String(value ?? ''))
  }

  const a = angle(norm)
  const [px, py] = polar(a, R - 9)
  const [ix, iy] = polar(a, R - 20)
  return (
    <div className={`knob ${small ? 'knob-small' : ''} ${warn ? 'warn' : ''}`}>
      <div
        ref={ref}
        className="knob-dial"
        role="slider"
        tabIndex={0}
        aria-labelledby={`${id}-label`}
        aria-valuemin={spec.min}
        aria-valuemax={spec.max}
        aria-valuenow={v}
        aria-valuetext={`${fmtValue(v, spec.unit)} ${spec.unit}`.trim()}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        onDoubleClick={() => { setEditing(true); setTimeout(() => document.getElementById(`${id}-box`)?.select(), 0) }}
      >
        <svg viewBox="0 0 80 80" aria-hidden="true">
          {[...Array(11)].map((_, i) => {
            const t = -135 + 27 * i
            const [x0, y0] = polar(t, R + 5)
            const [x1, y1] = polar(t, R + (i % 5 === 0 ? 9 : 7))
            return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} className="tick" />
          })}
          <path d={arc(-135, 135)} className="track" />
          <path d={arc(-135, a)} className="value" />
          <circle cx={C} cy={C} r={R - 6} className="cap" />
          <line x1={ix} y1={iy} x2={px} y2={py} className="pointer" />
        </svg>
      </div>
      <label id={`${id}-label`} htmlFor={`${id}-box`} className="knob-label">{spec.label}</label>
      <div className="knob-readout">
        {spec.unit === '$' && <span className="unit">$</span>}
        <input
          id={`${id}-box`}
          className="num"
          inputMode="decimal"
          value={editing ? text : (spec.unit === '$' ? v.toFixed(2) : fmtValue(v, spec.unit))}
          onFocus={() => { setEditing(true); setText(String(value ?? '')) }}
          onChange={(e) => setText(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); if (e.key === 'Escape') { cancelled.current = true; e.currentTarget.blur() } }}
        />
        {spec.unit && spec.unit !== '$' && <span className="unit">{spec.unit}</span>}
      </div>
      {warn && <div className="knob-warn" role="note">{warn}</div>}
    </div>
  )
}

import { useState } from 'react'

// Home-page picture of an EV with the six component slots the simulator covers. Click a marker (or its button
// below the car) to read one sentence on what the part does. Decorative: the sentences are plain descriptions,
// no data. The slot names match the library (ECU MCU, BMS AFE, ...). Motion (turning wheels, moving road,
// current flowing from the battery to the inverter) stops under prefers-reduced-motion (styles.css).
const PARTS = [
  { id: 'ecu', n: 1, name: 'ECU MCU', abbr: 'ECU = Electronic Control Unit, MCU = Microcontroller Unit', x: 700, y: 186,
    text: "The car's main computer chip: it runs the driving software and tells every other part what to do." },
  { id: 'iso', n: 2, name: 'Digital isolator', abbr: null, x: 572, y: 200,
    text: 'Passes signals between the high-voltage battery side and the low-voltage electronics while keeping the two electrically apart.' },
  { id: 'bms', n: 3, name: 'BMS AFE', abbr: 'BMS = Battery Management System, AFE = Analog Front End', x: 470, y: 244,
    text: 'Measures the voltage of every battery cell so the pack is charged and used safely.' },
  { id: 'temp', n: 4, name: 'Temperature sensor', abbr: null, x: 565, y: 244,
    text: 'Watches the temperature of the battery and the power electronics so the car can cool down or limit power before anything overheats.' },
  { id: 'cur', n: 5, name: 'Current sensor', abbr: null, x: 372, y: 244,
    text: 'Measures how much current flows to the motor, which keeps the torque accurate and protects against overloads.' },
  { id: 'gate', n: 6, name: 'Gate driver', abbr: null, x: 330, y: 196,
    text: "Switches the inverter's power transistors on and off, turning the battery's direct current into the alternating current the motor needs." },
]

function Wheel({ cx }) {
  return (
    <g transform={`translate(${cx} 262)`}>
      <circle r="52" className="ev-tire" />
      <g className="ev-spin">
        <circle r="33" className="ev-rim" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <line key={a} x1="0" y1="0" x2="0" y2="-31" className="ev-spoke" transform={`rotate(${a})`} />
        ))}
      </g>
      <circle r="7" className="ev-hub" />
    </g>
  )
}

export default function EVCar() {
  const [sel, setSel] = useState(null)
  const part = PARTS.find((p) => p.id === sel)
  const pick = (id) => setSel(sel === id ? null : id)
  const key = (id) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(id) } }

  return (
    <section className="panel ev-panel" aria-labelledby="ev-h">
      <h2 id="ev-h">The six parts in the car</h2>
      <p className="ev-hint dim">Click a part on the car to see what it does.</p>
      <svg viewBox="30 82 860 250" className="ev-svg" role="group" aria-label="Side view of an electric car with six numbered parts">
        <line x1="20" x2="900" y1="316" y2="316" className="ev-road" />
        <path className="ev-body"
          d="M 70 262 L 70 230 Q 70 205 100 198 L 215 178 Q 260 120 340 104 L 560 100 Q 640 104 700 150 L 790 172 Q 850 182 852 225 L 852 262 L 742 262 A 52 52 0 0 0 638 262 L 282 262 A 52 52 0 0 0 178 262 Z" />
        <path className="ev-glass" d="M 262 176 Q 300 128 352 118 L 455 116 L 455 176 Z" />
        <path className="ev-glass" d="M 475 116 L 560 114 Q 625 120 668 160 L 685 176 L 475 176 Z" />
        <rect x="335" y="226" width="285" height="36" rx="8" className="ev-battery" />
        <rect x="296" y="178" width="68" height="34" rx="6" className="ev-inverter" />
        <path d="M 335 244 H 316 V 212" className="ev-wire" />
        <path d="M 296 195 H 232 V 262" className="ev-wire" />
        <Wheel cx={230} />
        <Wheel cx={690} />
        {PARTS.map((p) => (
          <g key={p.id} transform={`translate(${p.x} ${p.y})`} role="button" tabIndex={0}
            aria-pressed={sel === p.id} aria-label={p.name}
            className={`ev-marker${sel === p.id ? ' on' : ''}`}
            onClick={() => pick(p.id)} onKeyDown={key(p.id)}>
            <circle r="17" className="ev-pulse" />
            <circle r="15" className="ev-dot" />
            <text y="5" textAnchor="middle" className="ev-num">{p.n}</text>
          </g>
        ))}
      </svg>
      <div className="ev-chips">
        {PARTS.map((p) => (
          <button key={p.id} type="button" className={sel === p.id ? 'on' : ''} aria-pressed={sel === p.id} onClick={() => pick(p.id)}>
            <span className="ev-chip-n">{p.n}</span>{p.name}
          </button>
        ))}
      </div>
      <div className="ev-card" aria-live="polite">
        {part ? (
          <>
            <strong>{part.name}</strong>
            {part.abbr && <span className="ev-abbr">{part.abbr}</span>}
            <p>{part.text}</p>
          </>
        ) : <p className="dim">No part selected.</p>}
      </div>
    </section>
  )
}

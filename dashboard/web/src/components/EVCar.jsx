import { useEffect, useRef, useState } from 'react'
import { createCarScene } from './ev3d.js'

// Home-page 3D electric car: a see-through blue shell with the six component slots the simulator covers drawn
// inside it (ev3d.js). Drag to turn it, click a part (on the car, a number, or a button) and the camera flies to
// it while a one-sentence description appears. Decorative: the sentences are plain descriptions, no data.
// The slot names match the library (ECU MCU, BMS AFE, ...). Motion stops under prefers-reduced-motion.
const PARTS = [
  { id: 'ecu', n: 1, name: 'ECU MCU', abbr: 'ECU = Electronic Control Unit, MCU = Microcontroller Unit',
    text: "The car's main computer chip: it runs the driving software and tells every other part what to do." },
  { id: 'iso', n: 2, name: 'Digital isolator', abbr: null,
    text: 'Passes signals between the high-voltage battery side and the low-voltage electronics while keeping the two electrically apart.' },
  { id: 'bms', n: 3, name: 'BMS AFE', abbr: 'BMS = Battery Management System, AFE = Analog Front End',
    text: 'Measures the voltage of every battery cell so the pack is charged and used safely.' },
  { id: 'temp', n: 4, name: 'Temperature sensor', abbr: null,
    text: 'Watches the temperature of the battery and the power electronics so the car can cool down or limit power before anything overheats.' },
  { id: 'cur', n: 5, name: 'Current sensor', abbr: null,
    text: 'Measures how much current flows to the motor, which keeps the torque accurate and protects against overloads.' },
  { id: 'gate', n: 6, name: 'Gate driver', abbr: null,
    text: "Switches the inverter's power transistors on and off, turning the battery's direct current into the alternating current the motor needs." },
]

export default function EVCar() {
  const host = useRef(null)
  const scene = useRef(null)
  const marks = useRef({})
  const [sel, setSel] = useState(null)
  const [ok, setOk] = useState(true)
  const part = PARTS.find((p) => p.id === sel)

  useEffect(() => {
    const theme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
    let s
    try {
      s = createCarScene(host.current, {
        theme: theme(), reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        onPick: (id) => setSel(id),
        onProject: (id, x, y, vis) => {
          const el = marks.current[id]
          if (el) { el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`; el.style.opacity = vis ? '' : '0' }
        },
      })
    } catch (e) { console.error("3D car failed:", e); setOk(false); return undefined }
    scene.current = s
    const mo = new MutationObserver(() => s.setTheme(theme()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => { mo.disconnect(); s.dispose(); scene.current = null }
  }, [])
  useEffect(() => { scene.current?.focus(sel) }, [sel])
  const pick = (id) => setSel((cur) => (cur === id ? null : id))

  return (
    <section className="panel ev-panel" aria-labelledby="ev-h">
      <div className="ev-top">
        <div>
          <h2 id="ev-h">The six parts in the car</h2>
          <p className="ev-hint dim">Drag to turn the car. Click a part to fly to it.</p>
        </div>
        <button type="button" onClick={() => setSel(null)} disabled={!sel}>Full view</button>
      </div>
      {ok ? (
        <div className="ev3-stage">
          <div ref={host} className="ev3-host" />
          {PARTS.map((p) => (
            <button key={p.id} type="button" ref={(el) => { marks.current[p.id] = el }} aria-pressed={sel === p.id}
              aria-label={p.name} className={`ev3-marker${sel === p.id ? ' on' : ''}`} onClick={() => pick(p.id)}>
              <span className="ev3-n">{p.n}</span><span className="ev3-name">{p.name}</span>
            </button>
          ))}
        </div>
      ) : <p className="dim">The 3D view needs WebGL, which this browser has turned off. The parts are described below.</p>}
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

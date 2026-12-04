import { useRef, useState } from 'react'
import { fmtInt, fmtInterval, fmtNum, fmtR } from '../lib/format.js'

// Circuits: reliability block diagrams of the top 3 scenarios (PRD F11, dashboard/design.md Section 5).
// Series slots sit one after another on the main wire; all parallel slots form one branch between a split and a
// join, drawn where the first parallel slot would be.
// Phase 4: each block glows in its status colour (its own 95% lower bound vs the target, A13) and pulses once
// when it appears or its numbers change; dots of "current" flow along the wires up to where the API says the
// flow stops (circuit.stop_at, functions/scenarios.py circuit()), and the wires after it are dimmed; hover or
// focus a block for its card. prefers-reduced-motion: no pulse, no moving dots (styles.css).
const SHORT = { 'ECU MCU': 'ECU MCU', 'BMS AFE': 'BMS AFE', 'Digital isolator': 'Isolator',
  'Temperature sensor': 'Temp. sensor', 'Gate driver': 'Gate driver', 'Current sensor': 'Current sensor' }
const W = 136
const H = 60
const GAP = 34
const VGAP = 14
const PAD = 26
const SYS_W = 96

export function layout(blocks) {
  // groups in order: a series block, or the parallel branch (once)
  const groups = []
  let branch = null
  for (const b of blocks) {
    if (b.arrangement === 'parallel') {
      if (!branch) { branch = { parallel: [] }; groups.push(branch) }
      branch.parallel.push(b)
    } else groups.push({ block: b })
  }
  const rows = Math.max(1, branch?.parallel.length ?? 1)
  const height = rows * H + (rows - 1) * VGAP + 2 * PAD
  const mid = height / 2
  let x = PAD + 16
  const items = []
  for (const g of groups) {
    if (g.block) {
      items.push({ kind: 'block', b: g.block, x, y: mid - H / 2, left: x, right: x + W })
      x += W + GAP
    } else {
      const branchX = x
      x += 18
      const n = g.parallel.length
      const top = mid - (n * H + (n - 1) * VGAP) / 2
      const ys = g.parallel.map((b, i) => top + i * (H + VGAP))
      g.parallel.forEach((b, i) => items.push({ kind: 'block', b, x, y: ys[i], inBranch: true, left: branchX, right: x + W + 18 }))
      items.push({ kind: 'branch', x0: branchX, x1: x + W + 18, ys: ys.map((y) => y + H / 2), bx0: x, bx1: x + W, top })
      x += W + 18 + GAP
    }
  }
  const sysX = x + 8
  return { items, width: sysX + SYS_W + 6, height, mid, sysX }
}

// where the dots stop and where the dimmed part starts (x on the main wire)
export function flowStops(c, items, sysX) {
  if (!c.stop_at) return { flowTo: sysX, dimFrom: null }
  if (c.stop_at === 'system') return { flowTo: sysX, dimFrom: null }
  const it = c.stop_at === 'branch'
    ? items.find((i) => i.kind === 'branch')
    : items.find((i) => i.kind === 'block' && !i.inBranch && i.b.slot === c.stop_at)
  if (!it) return { flowTo: sysX, dimFrom: null }
  return it.kind === 'branch' ? { flowTo: it.x0, dimFrom: it.x1 } : { flowTo: it.x, dimFrom: it.x + W }
}

function Card({ card }) {
  if (!card) return null
  const { b, left, top } = card
  return (
    <div className="block-card" role="tooltip" style={{ left, top }}>
      <strong>{b.slot}</strong> · {b.manufacturer}{b.qty > 1 ? ` ×${b.qty}` : ''} <span className="dim">({b.arrangement})</span>
      <dl>
        <dt>Test</dt><dd className="num">{fmtInt(b.device_hours_test)} device-h at {fmtNum(b.test_temp_c)} °C, {fmtInt(b.failures)} failure{b.failures === 1 ? '' : 's'}</dd>
        <dt>Use</dt><dd className="num">{fmtNum(b.op_temp_c)} °C · AF {fmtNum(b.af)}</dd>
        <dt>FIT</dt><dd className="num">{fmtNum(b.fit_estimate)} {fmtInterval(b.fit_lower, b.fit_upper)}</dd>
        <dt>R</dt><dd className="num">{fmtR(b.r_estimate)}</dd>
        <dt>95% lower</dt><dd className="num">{fmtR(b.r_lower_bound)}</dd>
      </dl>
      <p className={b.meets_alone ? 'ok-text' : 'warn-text'}>{b.meets_alone ? 'Meets the target alone' : 'Below the target alone'}</p>
    </div>
  )
}

function Circuit({ c }) {
  const { items, width, height, mid, sysX } = layout(c.blocks)
  const { flowTo, dimFrom } = flowStops(c, items, sysX)
  const status = c.meets_target_at_confidence ? 'ok' : 'bad'
  const after = (x) => dimFrom != null && x >= dimFrom
  const [card, setCard] = useState(null)
  const fig = useRef(null)
  const show = (b, el) => {
    const f = fig.current.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    setCard({ b, left: Math.max(4, Math.min(r.left - f.left, f.width - 300)), top: r.bottom - f.top + 6 })
  }
  const branch = items.find((i) => i.kind === 'branch')
  const branchLit = branch && branch.x1 <= flowTo
  const stopText = c.stop_at === 'system' ? 'every part meets the target alone, together they miss it'
    : c.stop_at === 'branch' ? 'the parallel branch misses the target'
      : c.stop_at ? `${c.stop_at} misses the target` : null
  return (
    <figure ref={fig} className={`circuit ${status} ${c.recommended ? 'recommended' : ''}`} onMouseLeave={() => setCard(null)}>
      <figcaption>
        <span className="num">#{c.scenario}</span>
        {c.recommended && <span className="badge ok">Recommended</span>}
      </figcaption>
      <div className="circuit-scroll">
        <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img"
          aria-label={`Scenario ${c.scenario}: ${c.blocks.map((b) => `${b.slot} ${b.manufacturer} (${b.arrangement})`).join(', ')}; system reliability ${fmtR(c.system_r_estimate)}, 95% lower bound ${fmtR(c.system_r_lower_bound)}${stopText ? `; current stops: ${stopText}` : ''}`}>
          {/* main wire: lit up to the stop, dimmed after it */}
          <line x1={4} x2={dimFrom ?? sysX} y1={mid} y2={mid} className="wire" />
          {dimFrom != null && <line x1={dimFrom} x2={sysX} y1={mid} y2={mid} className="wire dimmed" />}
          <line x1={6} x2={flowTo} y1={mid} y2={mid} className="flow" />
          <circle cx={6} cy={mid} r={4} className="terminal" />
          {branch && (
            <g className={`branch ${after(branch.x0) ? 'dimmed' : ''}`}>
              <rect x={branch.x0 - 2} y={Math.min(...branch.ys) - 2} width={branch.x1 - branch.x0 + 4} height={Math.max(...branch.ys) - Math.min(...branch.ys) + 4} className="wire-mask" />
              <line x1={branch.x0} x2={branch.x0} y1={Math.min(...branch.ys)} y2={Math.max(...branch.ys)} className="wire" />
              <line x1={branch.x1} x2={branch.x1} y1={Math.min(...branch.ys)} y2={Math.max(...branch.ys)} className="wire" />
              {branch.ys.map((y, j) => <g key={j}>
                <line x1={branch.x0} x2={branch.bx0} y1={y} y2={y} className="wire" />
                <line x1={branch.bx1} x2={branch.x1} y1={y} y2={y} className="wire" />
                {branchLit && <>
                  <polyline points={`${branch.x0},${mid} ${branch.x0},${y} ${branch.bx0},${y}`} className="flow" />
                  <polyline points={`${branch.bx1},${y} ${branch.x1},${y} ${branch.x1},${mid}`} className="flow" />
                </>}
              </g>)}
            </g>
          )}
          {items.filter((i) => i.kind === 'block').map(({ b, x, y, left }) => (
            <g key={`${b.name}|${b.r_estimate}|${b.r_lower_bound}`} transform={`translate(${x},${y})`}>
              <g className={`block pulse ${b.arrangement} ${b.meets_alone ? 'ok' : 'warn'} ${after(left) ? 'dimmed' : ''}`}
                tabIndex={0} role="button"
                aria-label={`${b.slot}: ${b.manufacturer}${b.qty > 1 ? ` ×${b.qty}` : ''}, ${b.arrangement}. FIT ${fmtNum(b.fit_estimate)} ${fmtInterval(b.fit_lower, b.fit_upper)}; R ${fmtR(b.r_estimate)}, 95% lower bound ${fmtR(b.r_lower_bound)}; ${b.meets_alone ? 'meets' : 'misses'} the target alone`}
                onMouseEnter={(e) => show(b, e.currentTarget)} onFocus={(e) => show(b, e.currentTarget)}
                onBlur={() => setCard(null)}>
                <rect width={W} height={H} rx={6} />
                <text x={10} y={16} className="b-slot">{SHORT[b.slot] ?? b.slot}{b.qty > 1 ? ` ×${b.qty}` : ''}</text>
                <text x={10} y={33} className="b-maker">{b.manufacturer.length > 18 ? `${b.manufacturer.slice(0, 17)}…` : b.manufacturer}</text>
                <text x={10} y={51} className="b-r">R {fmtR(b.r_estimate)}</text>
              </g>
            </g>
          ))}
          <g transform={`translate(${sysX},${mid - 22})`}>
            <g key={`${c.combination}|${c.system_r_lower_bound}`} className={`sys-node pulse ${status}`}>
              <title>{`95% lower bound ${fmtR(c.system_r_lower_bound)}: ${c.meets_target_at_confidence ? 'meets' : 'below'} the target`}</title>
              <rect width={SYS_W} height={44} rx={22} />
              <text x={SYS_W / 2} y={18} textAnchor="middle" className="b-slot">system</text>
              <text x={SYS_W / 2} y={34} textAnchor="middle" className="b-r">{fmtR(c.system_r_estimate)}</text>
            </g>
          </g>
        </svg>
      </div>
      <Card card={card} />
    </figure>
  )
}

export default function Circuits({ results }) {
  if (!results) return null
  return (
    <section className="panel circuits" aria-labelledby="circ-h">
      <h2 id="circ-h">Top {Math.min(3, results.circuits.length)} circuits</h2>
      {results.circuits.map((c) => <Circuit key={c.scenario} c={c} />)}
    </section>
  )
}

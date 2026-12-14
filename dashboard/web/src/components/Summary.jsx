import { fmtInterval, fmtMoney, fmtNum, fmtR } from '../lib/format.js'
import Help from './Help.jsx'

// Summary: the recommended scenario (A23) and its three quantities of interest, each with its range: every part at
// its 2.5th and at its 97.5th percentile failure rate at once (rank_combinations(); wider than a 95% CI of the
// system, so it is not labelled one, 2026-12-12) (PRD F10, Section 5). Pass / fail: the 95% lower bound on R(mission) vs the fixed target (A13).
const RULE = 'The cheapest scenario that meets the target with 95% confidence, using only parts that no other part '
  + 'in their slot is significantly more reliable than (exact two-rate test, p < 0.05).'

const RANGE = 'Range: the same quantity with every part at its 2.5th and at its 97.5th percentile failure rate at '
  + 'once. Each part\'s own interval is a 95% CI; all parts at their extremes together is a wider, cautious range. '
  + 'Repair and recall costs are fixed inside it.'

const cost = (repair) => `Parts: purchase price. Repairs: expected warranty failures × ${repair} per repair. Recall risk: `
  + `chance that a part type reaches 10 field failures in a model year of 100,000 vehicles, × ${repair} per recalled `
  + 'vehicle, counting only vehicles not already repaired. All per the number of vehicles shown.'

// Better or tied (A23, E34-E35): each slot's verdict from the exact two-rate test, as select() words it.
function Verdicts({ verdicts }) {
  const rows = Object.entries(verdicts ?? {})
  if (!rows.length) return null
  return (
    <details className="verdicts">
      <summary>Better or tied, by slot <Help text="A part is called more reliable only when the exact two-rate test on failures shows it (p < 0.05); otherwise the parts are tied and cost decides." /></summary>
      <ul>{rows.map(([slot, text]) => (
        <li key={slot}><span className="dim">{slot}</span> {text.replace(/ \[[^\]]+\]/g, '')}</li>))}</ul>
    </details>
  )
}

export default function Summary({ results, system }) {
  if (!results) return null
  const q = results.recommended
  const fleet = results.settings.fleet_size
  const title = <h2 id="sum-h">Recommended <Help text={RULE} /> <span className="dim">ranges <Help text={RANGE} /></span></h2>
  if (!q) {
    return (
      <section className="panel summary bad" aria-labelledby="sum-h">
        {title}
        <p>No scenario meets the target.</p>
        <Verdicts verdicts={results.settings.slot_verdicts} />
      </section>
    )
  }
  const rec = results.scenarios.find((s) => s.recommended)
  const meets = q.system_r.lower_bound_95 >= system.target_r
  return (
    <section className="panel summary" aria-labelledby="sum-h">
      {title}
      <p className="combo">{Object.entries(rec?.parts ?? {}).map(([slot, name]) => (
        <span key={slot} className="combo-part"><span className="dim">{slot}</span> {name.replace(` [${slot}]`, '')}</span>))}</p>
      <Verdicts verdicts={results.settings.slot_verdicts} />
      <div className="qoi">
        <div className="stat">
          <span className="k">System R</span>
          <span className="big num">{fmtR(q.system_r.estimate)}</span>
          <span className="num dim">Range {fmtInterval(q.system_r.lower, q.system_r.upper, fmtR)}</span>
          <span className={`badge ${meets ? 'ok' : 'bad'}`} title={`95% lower bound ${fmtR(q.system_r.lower_bound_95)}`}>
            {meets ? 'Meets target' : 'Below target'}</span>
        </div>
        <div className="stat">
          <span className="k">Failures per {fmtNum(fleet)} vehicles</span>
          <span className="big num">{fmtNum(q.warranty_failures.estimate)}</span>
          <span className="num dim">Range {fmtInterval(q.warranty_failures.lower, q.warranty_failures.upper)}</span>
        </div>
        <div className="stat">
          <span className="k">Total cost per {fmtNum(fleet)} vehicles</span>
          <span className="big num">{fmtMoney(q.total_cost.estimate)}</span>
          <span className="num dim">Range {fmtInterval(q.total_cost.lower, q.total_cost.upper, fmtMoney)}</span>
          <span className="num dim cost-parts"><Help text={cost(fmtMoney(results.settings.repair_cost ?? 520))} /></span>
        </div>
      </div>
    </section>
  )
}

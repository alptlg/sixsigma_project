import { useMemo, useState } from 'react'
import { fmtInt, fmtInterval, fmtMoney, fmtNum, fmtR } from '../lib/format.js'

// ScenarioTable: every scenario with its reliability, target check and total cost (PRD F12). Click a heading
// to sort; the default order is the simulator's (recommended first, then meeting the target by cost).
// Only the first SHORT rows show until "Show all scenarios" is clicked.
const SHORT = 3
const COLS = [
  { key: 'scenario', label: '#' },
  { key: 'parts', label: 'Parts', sort: false },
  { key: 'system_r_mission_estimate', label: 'System R' },
  { key: 'system_r_lower_bound', label: '95% lower bound' },
  { key: 'system_fit_estimate', label: 'System FIT [range*]' },
  { key: 'meets_target_at_confidence', label: 'Meets target' },
  { key: 'total_cost_estimate', label: 'Total cost [range*]' },
]

export default function ScenarioTable({ results, slots }) {
  const [sort, setSort] = useState({ key: 'scenario', dir: 1 })
  const [all, setAll] = useState(false)
  const rows = useMemo(() => {
    const r = [...(results?.scenarios ?? [])]
    return r.sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : a[sort.key] < b[sort.key] ? -1 : 0) * sort.dir)
  }, [results, sort])
  if (!results) return null
  const multi = slots.filter((s) => new Set(results.scenarios.map((x) => x.parts[s])).size > 1)
  const by = (key) => setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }))
  return (
    <section className="panel table-panel" aria-labelledby="tab-h">
      <h2 id="tab-h">Scenarios ({fmtInt(results.n_scenarios)})</h2>
      {all && results.scenarios.length < results.n_scenarios && <p className="hint">First {fmtInt(results.scenarios.length)} shown.</p>}
      <div className="table-scroll">
        <table>
          <thead><tr>{COLS.map((c) => (
            <th key={c.key} aria-sort={sort.key === c.key ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}>
              {c.sort === false ? c.label : <button type="button" onClick={() => by(c.key)}>{c.label}{sort.key === c.key ? (sort.dir > 0 ? ' ▲' : ' ▼') : ''}</button>}
            </th>))}</tr></thead>
          <tbody>
            {(all ? rows : rows.slice(0, SHORT)).map((s) => (
              <tr key={s.scenario} className={s.recommended ? 'recommended' : ''}>
                <td className="num" title={s.recommended ? 'Recommended' : undefined}>{s.scenario}</td>
                <td>{(multi.length ? multi : Object.keys(s.parts)).map((slot) => (
                  <span key={slot} className="combo-part"><span className="dim">{slot}</span> {s.parts[slot].replace(` [${slot}]`, '')}</span>))}</td>
                <td className="num">{fmtR(s.system_r_mission_estimate)}</td>
                <td className="num">{fmtR(s.system_r_lower_bound)}</td>
                <td className="num">{fmtNum(s.system_fit_estimate)} <span className="dim">{fmtInterval(s.system_fit_lower, s.system_fit_upper)}</span></td>
                <td><span className={`badge ${s.meets_target_at_confidence ? 'ok' : 'bad'}`}>{s.meets_target_at_confidence ? 'Yes' : 'No'}</span></td>
                <td className="num">{fmtMoney(s.total_cost_estimate)} <span className="dim">{fmtInterval(s.total_cost_lower, s.total_cost_upper, fmtMoney)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="hint">* Range: every part at its 2.5th and at its 97.5th percentile failure rate at once (wider than a 95% CI of the system).</p>
      {rows.length > SHORT && (
        <button type="button" className="show-all" aria-expanded={all} onClick={() => setAll((a) => !a)}>
          {all ? `Show first ${SHORT}` : `Show all scenarios (${fmtInt(results.n_scenarios)})`}
        </button>
      )}
    </section>
  )
}

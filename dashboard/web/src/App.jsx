import { Suspense, lazy, useEffect, useReducer, useRef, useState } from 'react'
import { API_COMMAND, MOCK, evaluate, figures as getFigures, getExamples, getLibrary, preview as getPreview } from './api.js'
import { evaluateRequest, initialState, reducer } from './state.js'
import SystemPanel from './components/SystemPanel.jsx'
import PartForm from './components/PartForm.jsx'
import PartsList from './components/PartsList.jsx'
import About from './components/About.jsx'
import Summary from './components/Summary.jsx'
import Circuits from './components/Circuits.jsx'
import ScenarioTable from './components/ScenarioTable.jsx'
import Figures from './components/Figures.jsx'
import Export from './components/Export.jsx'
const EVCar = lazy(() => import('./components/EVCar.jsx'))  // three.js loads only when the home page shows the car

// the server draws the figures on a light surface in either page theme (2026-12-13), so they are always asked for as 'light'
const THEME = 'light'
const THEME_KEY = 'taser-ev-theme'
const SERVER_FAULT = 'server-fault'

export default function App() {
  const [library, setLibrary] = useState(null)
  const [state, dispatch] = useReducer(reducer, null, () => initialState())   // blank on open (2026-12-14)
  const [results, setResults] = useState(null)
  const [preview, setPreview] = useState(null)
  const [busy, setBusy] = useState(false)
  const [apiError, setApiError] = useState(null)
  const latest = useRef(0)
  const [figs, setFigs] = useState(null)
  const latestFig = useRef(0)
  const [examples, setExamples] = useState([])
  const [tab, setTab] = useState('simulator')
  const [exporting, setExporting] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) ?? 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const loadLibrary = () => getLibrary().then((l) => { setLibrary(l); setApiError(null) }).catch((e) => setApiError(e.message))
  useEffect(() => { loadLibrary() }, [])
  useEffect(() => { if (library) getExamples().then((e) => setExamples(e.examples)).catch(() => setExamples([])) }, [library])
  const loadExample = (id) => {
    const example = examples.find((e) => e.id === id)
    if (example) dispatch({ type: 'loadExample', example })
  }

  // results for the submitted parts: refetched whenever the system, the parts or the wiring change; the
  // newest request wins
  const request = JSON.stringify(evaluateRequest(state))
  useEffect(() => {
    if (!state.parts.length) { setResults(null); return }
    const n = ++latest.current
    setBusy(true)
    evaluate(JSON.parse(request))
      .then((r) => { if (n === latest.current) { setResults(r); setApiError(null) } })
      .catch((e) => { if (n === latest.current) { setResults(null); setApiError(e.serverFault ? SERVER_FAULT : e.message) } })
      .finally(() => { if (n === latest.current) setBusy(false) })
  }, [request])

  // the figures: after the results, in the page's theme; debounced so a knob drag draws once at the end;
  // the newest request wins
  useEffect(() => {
    if (!state.parts.length) { setFigs(null); return }
    const n = ++latestFig.current
    setFigs((f) => ({ ...(f ?? {}), loading: true }))
    const t = setTimeout(() => getFigures(JSON.parse(request), THEME)
      .then((f) => { if (n === latestFig.current) setFigs(f) })
      .catch((e) => { if (n === latestFig.current) setFigs({ error: e.message }) }), 400)
    return () => clearTimeout(t)
  }, [request])

  // the draft part's own numbers while its knobs move (debounced)
  const draftKey = JSON.stringify([state.draft.slot, state.draft.values, state.system])
  useEffect(() => {
    if (!state.draft.slot) { setPreview(null); return }
    const part = { slot: state.draft.slot, manufacturer: state.draft.manufacturer, ...state.draft.values }
    const t = setTimeout(() => getPreview(part, state.system).then(setPreview)
      .catch((e) => setPreview({ status: 'excluded', reasons: `the API did not answer (${e.message})` })), 150)
    return () => clearTimeout(t)
  }, [draftKey])

  if (!library) {
    return apiError ? (
      <div className="panel api-down" role="alert">
        <h2>The simulator API is not running</h2>
        <p>Start it from the project folder, then retry:</p>
        <pre className="num">{API_COMMAND}</pre>
        <p className="dim">({apiError})</p>
        <button type="button" className="primary" onClick={loadLibrary}>Retry</button>
      </div>
    ) : <p className="loading">Loading…</p>
  }
  const slots = library.slots.map((s) => s.slot)
  const shown = results && !results.error ? results : null
  const knobs = { ...library.system_knobs }
  return (
    <>
      <header className="topbar">
        <div className="brand">
          <svg className="logo" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="23" fill="#2fa04f" />
            <path d="M8 30v-5c0-2 1.2-2.8 3-3.2l4-.9 4.2-5.2c.8-1 1.8-1.4 3-1.4h8.6c1.2 0 2.2.4 3 1.4l4 5.2 3.2.9c1.8.4 2.9 1.2 2.9 3.2v5c0 .8-.6 1.4-1.4 1.4H9.4c-.8 0-1.4-.6-1.4-1.4z" fill="#000" />
            <circle cx="16" cy="31" r="4.2" fill="#000" stroke="#2fa04f" strokeWidth="1.6" />
            <circle cx="33" cy="31" r="4.2" fill="#000" stroke="#2fa04f" strokeWidth="1.6" />
            <rect x="12.5" y="11" width="24" height="4.6" fill="#fff" />
            <rect x="22.2" y="11" width="4.6" height="26" fill="#fff" />
          </svg>
          <h1>TASER<span className="ev">-EV</span></h1>
        </div>
        <nav className="nav" aria-label="Sections">
          {[['simulator', 'Simulator'], ['about', 'About']].map(([id, label]) => (
            <button key={id} type="button" className={tab === id ? 'on' : ''} aria-current={tab === id ? 'page' : undefined}
              onClick={() => setTab(id)}>{label}</button>))}
        </nav>
        <div className="top-actions">
          {MOCK && <span className="tag" title="Results are the example system's saved numbers (VITE_MOCK=1)">mock results</span>}
          <label className="example-pick">
            <span className="sr-only">Load an example system</span>
            <select value="" onChange={(e) => { loadExample(e.target.value); setTab('simulator') }} disabled={!examples.length}>
              <option value="">Load example…</option>
              {examples.map((e) => <option key={e.id} value={e.id} title={e.description}>{e.title}</option>)}
            </select>
          </label>
          <button type="button" onClick={() => setExporting(true)} disabled={!shown || MOCK}
            title={shown ? 'Download the results as Excel or PDF' : 'Add parts first'}>Export</button>
          <button type="button" className="theme" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀ Light' : '☾ Dark'}</button>
          <button type="button" className="clear" onClick={() => { dispatch({ type: 'clear' }); setTab('simulator') }}
            disabled={!state.parts.length && !state.draft.slot}>Clear</button>
        </div>
      </header>
      <Export open={exporting} onClose={() => setExporting(false)} request={JSON.parse(request)} />
      <div className="main">
        <header className="page-head">
          <p className="crumb">TASER-EV / {tab === 'about' ? 'About' : 'Simulator'}</p>
          <h2 className="page-title">{tab === 'about' ? 'About TASER-EV' : 'Reliability simulator'}</h2>
          <p className="page-sub">{tab === 'about' ? 'What it does, how to use it and who built it.' : 'For EV electronics suppliers'}</p>
        </header>

      {tab === 'about' ? <main className="about-page"><About /></main> : (
      <main className="layout">
        <aside className="inputs">
          <SystemPanel system={state.system} knobs={knobs} dispatch={dispatch} />
          <PartForm library={library} missionHours={state.system.mission_hours} draft={state.draft} editing={state.editingId != null} preview={preview} mock={MOCK} dispatch={dispatch} />
          <PartsList slots={slots} parts={state.parts} arrangement={state.arrangement} results={results} dispatch={dispatch} />
        </aside>
        <section className="results" aria-busy={busy}>
          {!state.parts.length ? (
            <>
            <div className="panel empty-state">
              <svg viewBox="0 0 400 60" aria-hidden="true"><line x1="10" x2="390" y1="30" y2="30" className="wire" /><circle cx="12" cy="30" r="4" className="terminal" /><circle cx="388" cy="30" r="4" className="terminal" /></svg>
              <h2>Add a part or load an example</h2>
              <div className="example-list">
                {examples.map((e) => (
                  <button key={e.id} type="button" className={e.id === 'small' ? 'primary' : ''} onClick={() => loadExample(e.id)}>
                    <strong title={e.description}>{e.title}</strong>
                  </button>
                ))}
              </div>
            </div>
            <Suspense fallback={null}><EVCar /></Suspense>
            </>
          ) : (
            <>
              {MOCK && <p className="mock-note" role="note">Mock mode: these results are the example system's saved
                numbers from the simulator, whatever you enter.</p>}
              {apiError === SERVER_FAULT && <p className="error-note" role="alert">The calculation failed on the server. The error is saved in dashboard/api/errors.log.</p>}
              {apiError && apiError !== SERVER_FAULT && <p className="error-note" role="alert">The simulator API did not answer: {apiError}. Start it with <code>{API_COMMAND}</code>.</p>}
              {results?.error && <div className="panel summary bad" role="alert"><h2>No results</h2>
                <p>{results.error}. Every part was excluded by the input check; see the reasons in the parts list.</p></div>}
              <p className="busy" aria-live="polite">{busy ? 'Calculating…' : ''}</p>
              <Summary results={shown} system={state.system} />
              <Circuits results={shown} />
              <ScenarioTable results={shown} slots={slots} />
              <Figures results={shown} figs={figs} />
            </>
          )}
        </section>
      </main>)}
      </div>
    </>
  )
}

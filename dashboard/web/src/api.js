// api.js: the only file that knows where the numbers come from (dashboard/architecture.md Section 3).
// The FastAPI server computes everything (dashboard/api/app.py). In development the Vite server forwards
// /api to it (vite.config.js), so API_URL is empty; a deployed build sets VITE_API_URL to the API's address.
// VITE_MOCK=1 serves the saved responses in src/mock/ instead (phase 2 shell, no server needed).

import library from './mock/library.json'
import examplesMock from './mock/examples.json'
import evaluateMock from './mock/evaluate.json'
import previewMock from './mock/preview.json'
import figuresDark from './mock/figures_dark.json'
import figuresLight from './mock/figures_light.json'

export const MOCK = import.meta.env?.VITE_MOCK === '1'
export const API_URL = import.meta.env?.VITE_API_URL ?? ''
export const API_COMMAND = '.venv/Scripts/python -m uvicorn dashboard.api.app:app --port 8000'

// With no VITE_API_URL the path is relative ('api/evaluate'), so it resolves under whatever address serves the
// page: localhost, or a Posit Connect content path like /content/<id>/. An absolute '/api/...' would miss it.
const url = (path) => (API_URL ? `${API_URL.replace(/\/$/, '')}${path}` : path.replace(/^\//, ''))

async function call(path, body) {
  const res = await fetch(url(path), body === undefined ? undefined : {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  })
  if (!res.ok) {
    let detail = `${res.status} ${res.statusText}`
    let answered = false     // the API itself answered (an error it logged), not a proxy failing to reach it
    try {
      const j = await res.json()
      if (Array.isArray(j.detail)) detail = j.detail.map((d) => `${d.loc?.slice(1).join('.')}: ${d.msg}`).join('; ')
      else if (j.detail) detail = String(j.detail)
      answered = j.detail != null
    } catch { /* not JSON */ }
    const err = new Error(detail)
    err.serverFault = answered && res.status >= 500
    throw err
  }
  return res.json()
}

export const getLibrary = () => (MOCK ? Promise.resolve(library) : call('/api/library'))

// the example systems for the demo buttons (GET /api/examples, built from data/examples/ on the server)
export const getExamples = () => (MOCK ? Promise.resolve(examplesMock) : call('/api/examples'))

// preview(): one part's numbers while its knobs move (POST /api/preview)
export function preview(part, system) {
  if (MOCK) return Promise.resolve(previewMock)
  return call('/api/preview', { part, system })
}

// evaluate(): everything for the submitted parts (POST /api/evaluate)
export function evaluate(request) {
  if (MOCK) return Promise.resolve(evaluateMock)
  return call('/api/evaluate', request)
}

// figures(): the three plotnine figures as SVG text in the page's theme (POST /api/figures). Slower than
// evaluate (a few seconds), so the page asks for them after the circuits.
export function figures(request, theme) {
  if (MOCK) return Promise.resolve(theme === 'light' ? figuresLight : figuresDark)
  return call('/api/figures', { ...request, theme })
}

// exportFile(): the results as an Excel workbook or a PDF with the ticked sections (POST /api/export);
// returns {blob, name} for the page to download
export async function exportFile(request, format, sections) {
  if (MOCK) throw new Error('export needs the simulator API (not available in mock mode)')
  const res = await fetch(url('/api/export'), {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...request, format, sections }),
  })
  if (!res.ok) {
    let detail = `${res.status} ${res.statusText}`
    try { const j = await res.json(); if (j.detail) detail = typeof j.detail === 'string' ? j.detail : JSON.stringify(j.detail) } catch { /* not JSON */ }
    throw new Error(detail)
  }
  const name = /filename="([^"]+)"/.exec(res.headers.get('Content-Disposition') ?? '')?.[1] ?? `taser-ev-results.${format}`
  return { blob: await res.blob(), name }
}

import { useEffect, useRef, useState } from 'react'
import { exportFile } from '../api.js'
// Export: a pop-up (modal <dialog>) to download the results as Excel or PDF with the ticked sections
// (POST /api/export, dashboard/api/export.py). The numbers are the same as on the page.
const SECTIONS = [
  ['recommendation', 'Recommendation', 'The recommended scenario, its reliability, failures and cost, and its parts'],
  ['circuits', 'Top 3 circuit scenarios', 'Each scenario’s system numbers and its parts'],
  ['scenarios', 'All scenarios', 'Every scenario with its reliability, whether it meets the target, failures and cost'],
  ['figures', 'Figures', 'The three figures: failure rates, which part drives each scenario, reliability vs cost'],
]

export default function Export({ open, onClose, request }) {
  const dialog = useRef(null)
  const [format, setFormat] = useState('xlsx')
  const [picked, setPicked] = useState(['recommendation', 'circuits', 'scenarios', 'figures'])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) { setError(null); d.showModal() }
    if (!open && d.open) d.close()
  }, [open])
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const download = async () => {
    setBusy(true); setError(null)
    try {
      const { blob, name } = await exportFile(request, format, SECTIONS.map(([id]) => id).filter((id) => picked.includes(id)))
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      onClose()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <dialog ref={dialog} className="fig-dialog export-dialog" aria-labelledby="export-h" onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <header className="fig-dialog-head">
        <h3 id="export-h">Export the results</h3>
        <button type="button" onClick={onClose} aria-label="Close">Close</button>
      </header>
      <div className="export-body">
        <fieldset>
          <legend>File</legend>
          <div className="segmented" role="radiogroup" aria-label="File type">
            {[['xlsx', 'Excel'], ['pdf', 'PDF']].map(([id, label]) => (
              <button key={id} type="button" role="radio" aria-checked={format === id} className={format === id ? 'on' : ''}
                onClick={() => setFormat(id)}>{label}</button>))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Include</legend>
          {SECTIONS.map(([id, label, note]) => (
            <label key={id} className="check">
              <input type="checkbox" checked={picked.includes(id)} onChange={() => toggle(id)} />
              <span><strong>{label}</strong><span className="dim small">{note}</span></span>
            </label>))}
        </fieldset>
        {error && <p className="error-note" role="alert">The file could not be made: {error}</p>}
        <div className="export-actions">
          <button type="button" className="primary" onClick={download} disabled={busy || !picked.length}>
            {busy ? 'Making the file…' : `Download ${format === 'xlsx' ? 'Excel' : 'PDF'}`}</button>
          {!picked.length && <span className="dim small">Tick at least one section.</span>}
        </div>
      </div>
    </dialog>
  )
}

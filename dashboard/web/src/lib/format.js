// format.js: how numbers are written on screen (dashboard/design.md Section 3). Formatting only; every
// value comes from the API. Tested in format.test.js.

const isNum = (x) => typeof x === 'number' && Number.isFinite(x)

// fmtR(): a reliability with enough decimals to see pass / fail near 1: two digits past the first non-9
// (0.9999854 -> 0.999985, 0.99931 -> 0.99931), at least 4 and at most 9 decimals
export function fmtR(r) {
  if (!isNum(r)) return '–'
  if (r >= 1) return '1'
  const nines = Math.floor(-Math.log10(1 - r))
  const d = Math.min(9, Math.max(4, nines + 2))
  // below 1 but rounds to 1 at 9 decimals: never print a reliability of exactly 1
  if (r.toFixed(d).startsWith('1')) return '> 0.999999999'
  return r.toFixed(d)
}

// fmtNum(): 3 significant figures, thousands separators, no scientific notation for everyday sizes
export function fmtNum(x, sig = 3) {
  if (!isNum(x)) return '–'
  if (x === 0) return '0'
  const a = Math.abs(x)
  if (a >= 1e9 || a < 1e-4) return x.toExponential(sig - 1)
  const d = Math.max(0, sig - 1 - Math.floor(Math.log10(a)))
  return x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
}

export const fmtInt = (x) => (isNum(x) ? Math.round(x).toLocaleString('en-US') : '–')

export function fmtMoney(x) {
  if (!isNum(x)) return '–'
  const d = Math.abs(x) < 100 ? 2 : 0
  return (x < 0 ? '−$' : '$') + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
}

// fmtInterval(): "[low, high]" with the same formatter as its estimate
export const fmtInterval = (lo, hi, f = fmtNum) => `[${f(lo)}, ${f(hi)}]`

// fmtValue(): a knob's readout, by unit
export function fmtValue(x, unit) {
  if (!isNum(x)) return '–'
  if (unit === '$') return fmtMoney(x)
  if (unit === 'eV') return x.toFixed(2)
  if (Number.isInteger(x)) return fmtInt(x)
  return fmtNum(x, 4)
}

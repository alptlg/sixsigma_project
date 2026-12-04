// scale.js: knob position <-> value. Plain functions, no React, tested in scale.test.js.
// A knob position is a number from 0 (min) to 1 (max). Linear knobs move evenly; log knobs (devices tested,
// test hours, price, mission hours) move evenly in log10, so 10 -> 100 takes the same turn as 1,000 -> 10,000.
// No statistics here: these only turn a hand movement into an input value.

export const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x))

export function toNorm(value, { min, max, log }) {
  const v = clamp(value, min, max)
  if (log) return (Math.log10(v) - Math.log10(min)) / (Math.log10(max) - Math.log10(min))
  return (v - min) / (max - min)
}

export function fromNorm(norm, { min, max, log }) {
  const n = clamp(norm, 0, 1)
  if (log) return 10 ** (Math.log10(min) + n * (Math.log10(max) - Math.log10(min)))
  return min + n * (max - min)
}

// snap(): a value as the knob shows and stores it: on the step grid, inside [min, max]; on a log knob also
// rounded to 3 significant figures, so turning it gives 1,230 rather than 1,234.5678
export function snap(value, { min, max, step = 1, log }) {
  if (!Number.isFinite(value)) return min
  let v = value
  if (log && v > 0) {
    const mag = 10 ** (Math.floor(Math.log10(v)) - 2)
    v = Math.round(v / mag) * mag
  }
  v = Math.round(v / step) * step
  const decimals = Math.max(0, -Math.floor(Math.log10(step) + 1e-9))
  return clamp(Number(v.toFixed(decimals)), min, max)
}

// nudge(): one keyboard or wheel step. Linear knobs move by step (x10 for big steps); log knobs by 1% (or 10%)
// of their turn, since one step of 1 device means nothing at 100,000 devices.
export function nudge(value, spec, direction, big = false) {
  if (spec.log) {
    const n = toNorm(value, spec) + direction * (big ? 0.1 : 0.01)
    const next = snap(fromNorm(n, spec), spec)
    // always move at least one step, so small values still change
    if (next === value) return snap(value + direction * spec.step, spec)
    return next
  }
  return snap(value + direction * spec.step * (big ? 10 : 1), spec)
}

// angle(): the pointer angle for a position, a 270 degree sweep from -135 (min) to +135 (max)
export const angle = (norm) => -135 + 270 * clamp(norm, 0, 1)

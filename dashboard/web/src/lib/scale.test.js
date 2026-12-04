import { describe, expect, test } from 'vitest'
import { angle, fromNorm, nudge, snap, toNorm } from './scale.js'

const lin = { min: -40, max: 175, step: 1, log: false }
const log = { min: 1, max: 1_000_000, step: 1, log: true }

describe('knob scales', () => {
  test('known answers: ends and middle', () => {
    expect(toNorm(-40, lin)).toBe(0)
    expect(toNorm(175, lin)).toBe(1)
    expect(fromNorm(0.5, lin)).toBeCloseTo(67.5)
    expect(toNorm(1000, log)).toBeCloseTo(0.5)            // 10^3 is half way between 10^0 and 10^6
    expect(fromNorm(0.5, log)).toBeCloseTo(1000)
  })
  test('round trip', () => {
    for (const v of [-40, 0, 55, 125, 175]) expect(fromNorm(toNorm(v, lin), lin)).toBeCloseTo(v)
    for (const v of [1, 231, 1900, 101758]) expect(fromNorm(toNorm(v, log), log)).toBeCloseTo(v, 6)
  })
  test('degenerate: outside the range is clamped; NaN goes to min', () => {
    expect(toNorm(500, lin)).toBe(1)
    expect(fromNorm(-2, log)).toBe(1)
    expect(snap(NaN, lin)).toBe(-40)
    expect(snap(10_000_000, log)).toBe(1_000_000)
  })
  test('snap: step grid and 3 significant figures on log knobs', () => {
    expect(snap(54.6, lin)).toBe(55)
    expect(snap(1234.5678, log)).toBe(1230)
    expect(snap(3.456, { min: 0.01, max: 1000, step: 0.01, log: true })).toBe(3.46)
    expect(snap(0.70004, { min: 0.3, max: 1.5, step: 0.01, log: false })).toBe(0.7)
  })
  test('nudge moves at least one step and stays in range', () => {
    expect(nudge(55, lin, 1)).toBe(56)
    expect(nudge(55, lin, -1, true)).toBe(45)
    expect(nudge(175, lin, 1)).toBe(175)
    expect(nudge(1, log, 1)).toBe(2)
    expect(nudge(1900, log, 1)).toBeGreaterThan(1900)
  })
  test('pointer sweep is 270 degrees', () => {
    expect(angle(0)).toBe(-135)
    expect(angle(1)).toBe(135)
  })
})

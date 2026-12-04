import { describe, expect, test } from 'vitest'
import { draftError, evaluateRequest, initialState, load, reducer, save } from './state.js'
import library from './mock/library.json'
import examples from './mock/examples.json'
const example = examples.examples[0]

const prefill = (slot) => library.slots.find((s) => s.slot === slot).prefill
const run = (state, ...actions) => actions.reduce(reducer, state)

describe('dashboard state', () => {
  test('choosing a component prefills the real TI values', () => {
    const s = run(initialState(), { type: 'selectSlot', slot: 'ECU MCU', prefill: prefill('ECU MCU') })
    expect(s.draft.manufacturer).toBe('Texas Instruments')
    expect(s.draft.values).toMatchObject({ sample_size: 1900, test_hours: 1000, test_temp_c: 125, failures: 0, op_temp_c: 55 })
  })

  test('submit adds parts; a second manufacturer in a slot is an alternative', () => {
    let s = run(initialState(), { type: 'selectSlot', slot: 'ECU MCU', prefill: prefill('ECU MCU') }, { type: 'submit' })
    expect(s.parts).toHaveLength(1)
    s = run(s, { type: 'setValue', key: 'op_temp_c', value: 70 }, { type: 'setDraft', key: 'manufacturer', value: 'Supplier B' },
      { type: 'submit' })
    expect(s.parts.map((p) => p.manufacturer)).toEqual(['Texas Instruments', 'Supplier B'])
    // the next part of the slot starts at the slot's last operating temperature, with an empty manufacturer
    s = run(s, { type: 'selectSlot', slot: 'ECU MCU', prefill: prefill('ECU MCU') })
    expect(s.draft.values.op_temp_c).toBe(70)
    expect(s.draft.manufacturer).toBe('')
  })

  test('hours powered: blank means the mission; the next part of a slot starts at the last one (A29)', () => {
    let s = run(initialState(), { type: 'selectSlot', slot: 'BMS AFE', prefill: prefill('BMS AFE') }, { type: 'submit' })
    expect(s.parts[0].hours_powered ?? null).toBeNull()
    expect(JSON.parse(JSON.stringify(evaluateRequest(s))).parts[0]).not.toHaveProperty('hours_powered')
    s = run(s, { type: 'setValue', key: 'hours_powered', value: 4000 }, { type: 'setDraft', key: 'manufacturer', value: 'B' },
      { type: 'submit' }, { type: 'selectSlot', slot: 'BMS AFE', prefill: prefill('BMS AFE') })
    expect(s.parts[1].hours_powered).toBe(4000)
    expect(s.draft.values.hours_powered).toBe(4000)
    // back to "same as the mission"
    s = run(s, { type: 'setValue', key: 'hours_powered', value: null })
    expect(s.draft.values.hours_powered).toBeNull()
  })

  test('degenerate entries are refused with a reason', () => {
    let s = run(initialState(), { type: 'submit' })
    expect(s.draft.error).toBe('Choose a component.')
    s = run(s, { type: 'selectSlot', slot: 'Gate driver', prefill: prefill('Gate driver') }, { type: 'submit' },
      { type: 'selectSlot', slot: 'Gate driver', prefill: prefill('Gate driver') },
      { type: 'setDraft', key: 'manufacturer', value: ' texas instruments ' }, { type: 'submit' })
    expect(s.parts).toHaveLength(1)
    expect(s.draft.error).toMatch(/already entered/)
    s = run(s, { type: 'setDraft', key: 'manufacturer', value: '' }, { type: 'submit' })
    expect(s.draft.error).toBe('Enter the manufacturer.')
    // failures can never exceed devices tested
    s = run(s, { type: 'setValue', key: 'failures', value: 50 }, { type: 'setValue', key: 'sample_size', value: 10 })
    expect(s.draft.values.failures).toBe(10)
    expect(draftError({ ...s, draft: { ...s.draft, manufacturer: 'Z', values: { failures: 11, sample_size: 10 } } }))
      .toMatch(/exceed/)
  })

  test('series / parallel belongs to the slot', () => {
    let s = run(initialState(), { type: 'selectSlot', slot: 'BMS AFE', prefill: prefill('BMS AFE') },
      { type: 'setDraft', key: 'arrangement', value: 'parallel' }, { type: 'submit' })
    expect(s.arrangement).toEqual({ 'BMS AFE': 'parallel' })
    s = run(s, { type: 'selectSlot', slot: 'BMS AFE', prefill: prefill('BMS AFE') })
    expect(s.draft.arrangement).toBe('parallel')
    s = run(s, { type: 'remove', id: s.parts[0].id })
    expect(s.arrangement).toEqual({})
  })

  test('edit replaces the part; the example loads; the request has no ids', () => {
    let s = run(initialState(), { type: 'loadExample', example })
    expect(s.parts).toHaveLength(example.parts.length)
    const id = s.parts[0].id
    s = run(s, { type: 'edit', id }, { type: 'setValue', key: 'failures', value: 2 }, { type: 'submit' })
    expect(s.parts.find((p) => p.id === id).failures).toBe(2)
    expect(s.parts).toHaveLength(example.parts.length)
    const req = evaluateRequest(s)
    expect(req.parts[0].id).toBeUndefined()
    expect(req.slots).toEqual({ ...example.arrangement, [s.parts[0].slot]: "series" })
    expect(req.system).toEqual(example.system)
  })

  test('saved and loaded through storage', () => {
    const store = new Map()
    const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }
    const s = run(initialState(), { type: 'loadExample', example })
    save(s, storage)
    expect(load(storage).parts).toEqual(s.parts)
    expect(load({ getItem: () => '{bad json' })).toBeNull()
  })

  test('the target is always 0.999: it cannot be set, and an old saved value is replaced', () => {
    expect(initialState().system.target_r).toBe(0.999)
    const s = run(initialState(), { type: 'setSystem', key: 'target_r', value: 0.99999 })
    expect(evaluateRequest(s).system.target_r).toBe(0.999)
    const old = { getItem: () => JSON.stringify({ system: { mission_hours: 1000, target_r: 0.9999 }, parts: [] }) }
    expect(load(old).system).toEqual({ mission_hours: 1000, target_r: 0.999 })
  })
})

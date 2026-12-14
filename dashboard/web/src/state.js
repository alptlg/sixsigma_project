// state.js: what the user has entered (dashboard/architecture.md Section 4). A plain reducer, no React,
// tested in state.test.js. Results are NOT stored here: they are fetched from the API for these inputs.
//
//   system       mission hours, fleet size, replacement cost; the target is fixed at TARGET_R (team decision
//                2026-12-04: always 0.999, not shown or chosen on the page)
//   arrangement  {slot: 'series' | 'parallel'}: how each slot is connected (a slot property, A27)
//   parts        submitted parts, one per manufacturer per slot
//   draft        the add-a-part form
//   editingId    id of the part being edited, or null

export const STORAGE_KEY = 'taser-ev-dashboard-v1'
export const PART_FIELDS = ['op_temp_c', 'test_temp_c', 'sample_size', 'failures', 'test_hours',
  'unit_price_usd', 'qty_per_vehicle', 'hours_powered', 'ea_ev']   // hours_powered: blank = the mission (A29)

export function emptyDraft() {
  return { slot: '', manufacturer: '', arrangement: 'series', values: {}, error: null }
}

export const TARGET_R = 0.999

export function initialState(defaults = { mission_hours: 2920 }) {
  return { system: { ...defaults, target_r: TARGET_R }, arrangement: {}, parts: [], draft: emptyDraft(), editingId: null, nextId: 1 }
}

const key = (slot, manufacturer) => `${slot}|${manufacturer.trim().toLowerCase()}`

// draftError(): what stops a submit (the API's input check (A25) still checks everything after it)
export function draftError(state) {
  const d = state.draft
  if (!d.slot) return 'Choose a component.'
  if (!d.manufacturer.trim()) return 'Enter the manufacturer.'
  const clash = state.parts.find((p) => p.id !== state.editingId && key(p.slot, p.manufacturer) === key(d.slot, d.manufacturer))
  if (clash) return `${d.manufacturer.trim()} is already entered for ${d.slot}.`
  const v = d.values
  if (v.failures > v.sample_size) return 'Failures cannot exceed the devices tested.'
  return null
}

export function reducer(state, action) {
  switch (action.type) {
    case 'setSystem':
      if (action.key === 'target_r') return state          // fixed at TARGET_R
      return { ...state, system: { ...state.system, [action.key]: action.value } }
    case 'selectSlot': {
      // a new component: knobs start at the real TI part for that slot (prefill); the operating temperature
      // and hours powered start at the slot's last entered part, so parts of one slot are compared on one basis
      const last = [...state.parts].reverse().find((p) => p.slot === action.slot)
      const values = Object.fromEntries(PART_FIELDS.map((f) => [f, action.prefill[f]]))
      if (last) { values.op_temp_c = last.op_temp_c; values.hours_powered = last.hours_powered }
      // the manufacturer starts as the prefill's (Texas Instruments) only for a slot with no parts yet
      return { ...state, editingId: null, draft: { slot: action.slot, manufacturer: last ? '' : (action.prefill.manufacturer ?? ''),
        arrangement: state.arrangement[action.slot] ?? 'series', values, error: null } }
    }
    case 'setDraft':
      return { ...state, draft: { ...state.draft, [action.key]: action.value, error: null } }
    case 'setValue': {
      const values = { ...state.draft.values, [action.key]: action.value }
      if (action.key === 'sample_size' && values.failures > values.sample_size) values.failures = values.sample_size
      return { ...state, draft: { ...state.draft, values, error: null } }
    }
    case 'submit': {
      const error = draftError(state)
      if (error) return { ...state, draft: { ...state.draft, error } }
      const d = state.draft
      const part = { slot: d.slot, manufacturer: d.manufacturer.trim(), ...d.values }
      const arrangement = { ...state.arrangement, [d.slot]: d.arrangement }
      if (state.editingId != null) {
        // fields the form has no knob for (a published FIT from an example file) stay with the part
        const parts = state.parts.map((p) => (p.id === state.editingId ? { ...p, ...part, id: p.id } : p))
        return { ...state, parts, arrangement, editingId: null, draft: emptyDraft() }
      }
      return { ...state, parts: [...state.parts, { ...part, id: state.nextId }], arrangement,
        nextId: state.nextId + 1, draft: { ...d, manufacturer: '', error: null } }
    }
    case 'edit': {
      const p = state.parts.find((x) => x.id === action.id)
      if (!p) return state
      const values = Object.fromEntries(PART_FIELDS.map((f) => [f, p[f]]))
      return { ...state, editingId: p.id, draft: { slot: p.slot, manufacturer: p.manufacturer,
        arrangement: state.arrangement[p.slot] ?? 'series', values, error: null } }
    }
    case 'cancelEdit':
      return { ...state, editingId: null, draft: emptyDraft() }
    case 'remove': {
      const parts = state.parts.filter((p) => p.id !== action.id)
      // a slot with no parts left forgets its arrangement
      const arrangement = Object.fromEntries(Object.entries(state.arrangement).filter(([s]) => parts.some((p) => p.slot === s)))
      return { ...state, parts, arrangement, editingId: state.editingId === action.id ? null : state.editingId }
    }
    case 'setArrangement':
      return { ...state, arrangement: { ...state.arrangement, [action.slot]: action.value },
        draft: state.draft.slot === action.slot ? { ...state.draft, arrangement: action.value } : state.draft }
    case 'loadExample': {
      const parts = action.example.parts.map((p, i) => ({ ...p, id: i + 1 }))
      return { ...initialState(action.example.system), arrangement: { ...action.example.arrangement }, parts,
        nextId: parts.length + 1 }
    }
    case 'clear':          // the whole page back to blank, settings included (2026-12-14)
      return initialState()
    default:
      throw new Error(`unknown action ${action.type}`)
  }
}

// evaluateRequest(): the body of POST /api/evaluate (dashboard/architecture.md Section 3)
export function evaluateRequest(state) {
  const slots = Object.fromEntries(Object.entries(state.arrangement).filter(([s]) => state.parts.some((p) => p.slot === s)))
  return { system: { ...state.system }, slots, parts: state.parts.map(({ id, ...p }) => p) }
}

export function load(storage = globalThis.localStorage) {
  try {
    const s = JSON.parse(storage?.getItem(STORAGE_KEY) ?? 'null')
    return s && Array.isArray(s.parts)
      ? { ...initialState(), ...s, system: { ...s.system, target_r: TARGET_R }, draft: emptyDraft(), editingId: null }
      : null
  } catch {
    return null
  }
}

export function save(state, storage = globalThis.localStorage) {
  const { draft, editingId, ...keep } = state
  storage?.setItem(STORAGE_KEY, JSON.stringify(keep))
}

/* Fog Harbor | Rules are separate from the display. Positions are zero-based internally. */
(function (root, build) {
  'use strict'
  const api = build()
  if (typeof module === 'object' && module.exports) module.exports = api
  else root.FogRules = api
})(globalThis, function () {
  'use strict'
  const fleets = ['ABCD', 'ABCDE']

  function start(stage = 0) {
    if (!Number.isInteger(stage) || !fleets[stage]) throw new RangeError('stage must be 0 or 1')
    return {stage, slots: Array(fleets[stage].length).fill(''), selected: '',
      attempts: 0, result: null, won: false, history: []}
  }

  // evaluate(stage, slots) => null for invalid/incomplete input or one boolean per radio clue.
  // action(state, operation, value?) => next state. Never modify the input state.
  // select 'A'...'E' | dock 0...4 | cancel | undo | check | reset
  // result is null before checking. history stores previous slot arrays oldest first.

  function evaluate(stage, slots) {
    if (!Number.isInteger(stage) || !fleets[stage] || !Array.isArray(slots)) return null
    const ids = fleets[stage]
    if (slots.length !== ids.length || ![...ids].every(id => slots.includes(id))) return null
    const pos = Object.fromEntries(slots.map((id, index) => [id, index]))
    const {A, B, C, D, E} = pos
    const gapAC = Math.abs(A - C)
    return stage === 0
      ? [A + 1 === B, gapAC === 2, D < B, C !== 3]
      : [Math.abs(A - B) === 1, gapAC === 2, E - B >= 2, C < D, Math.abs(D - E) > 1]
  }

  function action(state, op, value) {
    const {stage, slots, selected, history} = state
    if (op === 'reset') return start(stage)
    if (state.won) return state
    if (op === 'cancel') return selected ? {...state, selected: ''} : state
    if (op === 'select' && typeof value === 'string' && value.length === 1 &&
        fleets[stage].includes(value)) {
      return {...state, selected: selected === value ? '' : value}
    }
    if (op === 'dock' && Number.isInteger(value) && value >= 0 && value < slots.length) {
      if (!selected) return slots[value] ? {...state, selected: slots[value]} : state
      const old = slots.indexOf(selected)
      if (old === value) return {...state, selected: ''}
      const next = slots.slice()
      if (old >= 0) next[old] = slots[value]
      next[value] = selected
      return {...state, slots: next, selected: '', result: null, history: history.concat([slots])}
    }
    if (op === 'undo' && history.length) {
      return {...state, slots: history[history.length - 1], selected: '',
        result: null, history: history.slice(0, -1)}
    }
    if (op === 'check') {
      const result = evaluate(stage, slots)
      if (result === null) return state
      return {...state, selected: '', result, attempts: state.attempts + 1, won: result.every(Boolean)}
    }
    return state
  }

  return {start, evaluate, action}
})


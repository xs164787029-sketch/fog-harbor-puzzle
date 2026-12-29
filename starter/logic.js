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
    // TODO R3 · validate fleet and evaluate clues in display order.
    return null
  }
  function action(state, op, value) {
    if (op === 'reset') return start(state.stage)
    // TODO R2, R4 · selection, swaps, undo, checks, progress and victory lock.
    return state
  }
  return {start, action, evaluate, starter: true} // Remove starter: true when implementing.
})


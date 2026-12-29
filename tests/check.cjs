'use strict'
const spec = require('./suite.js')
const rules = require('../solution/logic.js')
const demoFailure = process.argv.includes('--demonstrate-failure')
console.log('Fog Harbor | Node '+process.version+' | '+(demoFailure?'INTENTIONAL NEGATIVE CONTROL':'REFERENCE'))
try {
  // Exercise the failure path without editing files or the original game.
  const subject=demoFailure?{...rules,evaluate:(stage,slots)=>{
    const result=rules.evaluate(stage,slots)
    if(result && stage===1 && slots.join('')==='ABCDE')result[0]=!result[0]
    return result
  }}:rules
  spec.run(subject,line=>console.log(line))
  if(demoFailure)throw new Error('negative control | expected=failed check | actual=undetected defect')
} catch(error) {
  console.error('FAIL '+error.message)
  process.exitCode=1
}


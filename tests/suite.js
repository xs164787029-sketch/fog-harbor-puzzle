/* Independent behavioral oracle. Both the console and the browser run this exact file. */
(function (root, build) {
  'use strict'
  if (typeof module === 'object' && module.exports) module.exports = build()
  else root.FogSpec = build()
})(globalThis, function () {
  'use strict'
  function permutations(text) {
    if (!text) return ['']
    return [...text].flatMap(id => permutations(text.replace(id, '')).map(suffix => id + suffix))
  }
  // Deliberately use patterns on strings rather than the game's position arithmetic.
  function oracle(stage, s) {
    return stage === 0
      ? [/AB/.test(s), /A.C|C.A/.test(s), /D.*B/.test(s), !/C$/.test(s)]
      : [/AB|BA/.test(s), /A.C|C.A/.test(s), /B.+E/.test(s), /C.*D/.test(s), !/DE|ED/.test(s)]
  }
  function equal(where, actual, expected) {
    if (JSON.stringify(actual) !== JSON.stringify(expected))
      throw new Error(where+' | expected='+JSON.stringify(expected)+' | actual='+JSON.stringify(actual))
  }
  function run(game, report) {
    let assertions = 0, cases = 0, step = ''
    function expect(label, actual, expected) {
      assertions++
      equal(step+' / '+label, actual, expected)
    }
    function trial(label, test) {
      step = label
      const detail = test() || ''
      cases++
      report('PASS '+step+(detail?' | '+detail:''))
    }
    function move(s, op, arg) {
      const old = JSON.stringify(s)
      const next = game.action(s,op,arg)
      expect('no mutation on '+op+' '+String(arg), JSON.stringify(s), old)
      return next
    }
    function place(s,id,i) { return move(move(s,'select',id),'dock',i) }
    function board(stage, order) {
      return [...order].reduce((s,id,i) => place(s,id,i), game.start(stage))
    }
    function layout(s) { return s.slots.map(v=>v||'_').join('') }
    trial('T01 initial state and incomplete checks',()=>{
      for(const stage of [0,1]) {
        const s = game.start(stage)
        expect('empty '+stage, layout(s), '_'.repeat(4+stage))
        expect('flags', [s.selected,s.result,s.won,s.attempts,s.history], ['',null,false,0,[]])
        expect('no false win', move(s,'check'), s)
        const t = place(s,'B',0)
        expect('partial does not count',move(t,'check'),t)
        expect('invalid board',game.evaluate(stage,t.slots),null)
      }
    })
    trial('T02 duplicate selection, cancel, invalid input',()=>{
      const s=game.start()
      const a=move(s,'select','A')
      expect('A selected',a.selected,'A')
      expect('again cancels',move(a,'select','A'),s)
      expect('cancel',move(a,'cancel'),s)
      expect('switch',move(a,'select','D').selected,'D')
      for(const id of ['E','a','AB','',null,1])expect('unknown ship',move(a,'select',id),a)
      for(const i of [-1,4,100,1.5,'0',NaN,null])expect('outside berth '+String(i),move(a,'dock',i),a)
      for(const op of ['noop','dock','undo'])expect('no effect '+op,move(s,op,0),s)
      for(const slots of [null,'CDAB',[],[...'AAAB'],[...'ABCE'],[...'ABCDE'],Array(4),['A','B','CD','']])
        expect('invalid or duplicate',game.evaluate(0,slots),null)
      expect('invalid stage',game.evaluate(2,[...'ABCD']),null)
    })
    trial('T03 relocation, replacement, exchange, undo',()=>{
      let s=place(game.start(),'C',1)
      expect('place',layout(s),'_C__')
      expect('same berth cancels',move(move(s,'dock',1),'dock',1),s)
      s=place(s,'C',2)
      expect('move',layout(s),'__C_')
      s=place(s,'A',2)
      expect('return displaced to fleet',layout(s),'__A_')
      s=place(s,'B',3)
      s=move(move(s,'dock',3),'dock',2)
      expect('swap',layout(s),'__BA')
      for(const prior of ['__AB','__A_','__C_','_C__','____']){
        s=move(s,'undo')
        expect('undo to '+prior,layout(s),prior)
      }
      expect('end of history',s,game.start())
    })
    for (const [stage,bad,good,wrong,pair] of [[0,'DCAB','CDAB',1,[0,1]],[1,'BADCE','BAECD',3,[2,4]]]) {
      trial(stage?'T05 main conflict and recovery':'T04 tutorial conflict and recovery',()=>{
        let s=move(board(stage,bad),'check')
        expect('failed check',[layout(s),s.won,s.attempts,s.result],[bad,false,1,[...bad].map((_,i)=>i!==wrong)])
        expect('retry',move(s,'check').attempts,2)
        s=move(move(s,'dock',pair[0]),'dock',pair[1])
        expect('exchange removes stale feedback',[layout(s),s.result,s.attempts],[good,null,1])
        const previous=move(s,'undo')
        expect('undo keeps attempts',[layout(previous),previous.result,previous.attempts],[bad,null,1])
        s=move(s,'check')
        expect('passed',[s.won,s.attempts,s.selected,s.result],[true,2,'',Array(good.length).fill(true)])
        for(const [op,value] of [['dock',1],['undo'],['check'],['select','A'],['cancel']])
          expect('win lock '+op,move(s,op,value),s)
        expect('play again',move(s,'reset'),game.start(stage))
        return bad+' conflict '+String(wrong+1).padStart(2,'0')+' -> '+good+' PASS | attempts=2'
      })
    }
    for(const [stage,fleet,winner,omit] of [[0,'ABCD','CDAB',[3,2,2,2]],[1,'ABCDE','BAECD',[3,2,6,5,5]]]){
      trial(stage?'T07 enumerate all main boards':'T06 enumerate all tutorial boards',()=>{
        const all=permutations(fleet)
        expect('distinct permutations',new Set(all).size,stage?120:24)
        const wins=[],counts=Array(fleet.length).fill(0)
        for(const order of all){
          const flags=oracle(stage,order)
          const expected=flags.every(Boolean)
          const before=board(stage,order)
          const checked=move(before,'check')
          expect(order+' assembled',layout(before),order)
          expect(order+' individual rule flags',game.evaluate(stage,[...order]),flags)
          expect(order+' via gameplay',[checked.result,checked.won,checked.attempts],[flags,expected,1])
          if(checked.won)wins.push(order)
          for(let i=0;i<counts.length;i++)if(flags.every((ok,j)=>i===j||ok))counts[i]++
        }
        expect('single winning order',wins,[winner])
        expect('leave-one-out counts',counts,omit)
        return all.length+' permutations | accepted='+wins.join(',')+
          ' | rejected='+(all.length-wins.length)+' | omit each='+counts.join(',')
      })
    }
    trial('T08 deterministic stress, no duplicate ships',()=>{
      let seed=8731
      const next=limit=>{seed=(seed*16807)%2147483647;return seed%limit}
      for(const stage of [0,1]){
        let s=game.start(stage)
        const fleet=stage?'ABCDE':'ABCD'
        for(let i=0;i<600;i++){
          const op=['select','dock','dock','undo','select','dock','check','cancel'][next(8)]
          s=move(s,op,op==='select'?fleet[next(fleet.length)]:next(fleet.length))
          const active=s.slots.filter(Boolean)
          expect('step '+i+' unique',new Set(active).size,active.length)
          expect('step '+i+' valid entries',s.slots.every(v=>v===''||fleet.includes(v)&&v.length===1),true)
          expect('step '+i+' length',s.slots.length,fleet.length)
          expect('step '+i+' victory',s.won,active.length===fleet.length&&s.result!==null&&oracle(stage,layout(s)).every(Boolean))
          if(s.won||i%101===100)s=move(s,'reset')
        }
      }
      return '1200 actions | seed=8731'
    })
    report('PASS rules | '+cases+' groups | '+assertions+' assertions')
    return {assertions,cases}
  }
  return {run,equal,oracle,permutations}
})


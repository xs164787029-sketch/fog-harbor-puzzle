/* Fog Harbor | Native DOM controls shared by the game and its acceptance page. */
(function () {
  'use strict'
  const {ships, boat, makeScene} = FogArt
  const {start, action, starter} = FogRules
  const $ = id => document.getElementById(id)
  const pad = i => String(i+1).padStart(2,'0')
  const named = id => ships.find(s => s.id === id)
  const anchor = '<svg width="27" height="27" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3" aria-hidden="true"><circle cx="20" cy="7" r="4"/><path d="M20 11v23M11 16h18M5 21q4 13 15 13t15-13M4 28l1-7 7 4m16 0 7-4 1 7"/></svg>'
  const shifts = [
    {title:'暮色入港', time:'19:40', freq:'16', goal:'海雾逼近。按电报将四艘船各停一位。', clues:[
      '雨燕在白鹭的紧左侧。',
      '海鲸与雨燕之间恰隔一个泊位。',
      '金鳍在白鹭左侧，不一定相邻。',
      '海鲸不在最右端的 04 号泊位。'
    ]},
    {title:'午夜归航', time:'23:50', freq:'21', goal:'核对五封电报，为最后一班船点亮引航灯。', clues:[
      '雨燕与白鹭相邻，左右不限。',
      '海鲸与雨燕之间恰隔一个泊位。',
      '星鲤在白鹭右侧，中间至少隔一个泊位。',
      '海鲸在金鳍左侧，不一定相邻。',
      '金鳍与星鲤不相邻。'
    ]}
  ]
  $('game').innerHTML = `
  <header>
    <div class="brand"><span class="roundel">${anchor}</span>
    <div><h1>雾港夜班</h1><div class="sub">FOG HARBOR &nbsp; / &nbsp; NIGHT WATCH</div></div></div>
    <nav aria-label="切换班次">
      <button id="shift0"><b>01</b> 四船教学</button>
      <button id="shift1"><b>02</b> 五船夜航</button>
    </nav>
  </header>
  <section class="stage">
    <div class="bay">
      <div class="view">
        <canvas id="harbor" aria-hidden="true"></canvas>
        <div class="clock"><i></i><time id="clock"></time><span>港区时间</span></div>
        <div id="piers" role="group" aria-label="从左到右排列的泊位"></div>
      </div>
      <div class="dockbar">
        <div class="strip"><h2>船队名册</h2><span id="count"></span>
          <button id="undo" aria-label="撤销上次排泊" title="撤销上次排泊"><span aria-hidden="true">↶</span> 撤销</button>
        </div>
        <div id="waiting" role="group" aria-label="选择船只"></div>
      </div>
    </div>
    <aside aria-label="电报与核对">
      <div class="cap"><span class="frequency"><i></i><span id="radioNo"></span></span><span id="attempts"></span></div>
      <h2 id="title"></h2>
      <p id="goal"></p>
      <ol id="radio" aria-label="全部电报"></ol>
      <p id="status" role="status" aria-live="polite"></p>
      <div class="actions">
        <button id="reset">重新排泊</button><button id="check">核对电报 →</button>
      </div>
    </aside>
  </section>
  <footer><span>先选船，再点泊位。依次点两艘已停的船即可换位。</span>
    <span id="keys"></span></footer>`
  const states = [start(0), start(1)]
  const paint=makeScene($('harbor'),$('piers'))
  let current = -1
  function build(stage) {
    const shift = shifts[stage]
    const n = states[stage].slots.length
    current = stage
    $('game').dataset.shift=stage
    $('game').style.setProperty('--n',n)
    $('radioNo').textContent='频道 '+shift.freq+'  /  港务电报'
    $('clock').textContent=shift.time
    $('title').textContent=shift.title
    $('goal').textContent=shift.goal
    $('keys').textContent='A–'+ships[n-1].id+' 选船　1–'+n+' 靠泊　Esc 取消　Enter 核对'
    ;[0,1].forEach(i=>$('shift'+i).setAttribute('aria-pressed',i===stage))
    $('waiting').replaceChildren()
    $('piers').replaceChildren()
    $('radio').replaceChildren()
    ships.slice(0,n).forEach((s,i)=>{
      const card=document.createElement('button')
      card.dataset.ship=s.id
      card.className='vessel'
      card.innerHTML='<canvas width="308" height="184" aria-hidden="true"></canvas><span><b>'+s.id+'</b>'+s.name+'</span>'
      boat(card.firstChild.getContext('2d'),s,154,92,294)
      card.onclick=()=>play('select',s.id)
      $('waiting').append(card)
      const dock=document.createElement('button')
      dock.className='pier'
      dock.dataset.berth=pad(i)
      dock.innerHTML='<span class="plus" aria-hidden="true">+</span><strong><b>'+pad(i)+'</b><span></span></strong>'
      dock.onclick=()=>play('dock',i)
      $('piers').append(dock)
      const item=document.createElement('li')
      item.innerHTML='<b>'+pad(i)+'</b><span>'+shift.clues[i]+'</span><em></em>'
      $('radio').append(item)
    })
    render()
  }
  function render(notice=''){
    const s=states[current], n=s.slots.length
    const size=s.slots.filter(Boolean).length
    $('count').textContent='已靠泊 '+size+' / '+n
    $('attempts').textContent='核对 '+s.attempts+' 次'
    $('undo').disabled=s.won||!s.history.length
    $('shift'+current).classList.toggle('passed',s.won)
    $('game').classList.toggle('victory',s.won)
    Array.from($('piers').children).forEach((dock,i)=>{
      const id=s.slots[i], name=id?named(id).name:'空泊'
      const pick=!!id&&s.selected===id
      dock.className='pier'+(id?' filled':'')+(pick?' pick':'')
      dock.lastChild.lastChild.textContent=name
      dock.setAttribute('aria-label',pad(i)+' 号泊位 '+name)
      dock.setAttribute('aria-pressed',pick)
      dock.disabled=s.won
      dock.dataset.id=id
    })
    Array.from($('waiting').children).forEach((b,i)=>{
      const {id,name}=ships[i], pos=s.slots.indexOf(id)
      b.className='vessel'+(pos>=0?' on':'')+(id===s.selected?' pick':'')
      b.setAttribute('aria-pressed',s.selected===id)
      b.setAttribute('aria-label',id+' '+name+(pos>=0?'，已在 '+pad(pos)+' 号泊位':'，待命'))
      b.disabled=s.won
    })
    Array.from($('radio').children).forEach((item,i)=>{
      const ok=s.result?.[i]
      item.className=s.result?(ok?'good':'bad'):''
      item.lastChild.textContent=s.result?(ok?'✓':'×'):''
      item.lastChild.setAttribute('aria-label',s.result?(ok?'符合':'冲突'):'尚未核对')
    })
    const conflicts=s.result?.flatMap((r,i)=>r?[]:[pad(i)])||[]
    const tip=$('status')
    const complete=states.every(st=>st.won)
    tip.className=s.won?'won':(notice||conflicts.length)&&!s.selected?'alert':''
    tip.textContent=starter?'起始工程 · 请在 logic.js 完成选船、换位与电报判定。':
      s.won?(complete?'两班全部通过，雾港平安交班！':current?'夜航通过，引航灯已点亮。':'教学通过！船队已安全入港。'):
      notice||(s.selected?'已选「'+named(s.selected).name+'」，点击目标泊位。':
      conflicts.length?'第 '+conflicts.join('、')+' 封电报冲突，请调整泊位。':
      size===0?'在船队名册中选一艘船，再点海上的泊位。':
      size<n?'还有 '+(n-size)+' 个空泊位。点击已停的船可换位。':'船队就位，可以核对电报了。')
    const next=s.won&&!complete
    $('check').textContent=next?(current?'返回教学 →':'进入夜航 →'):s.won?'✓ 全部通过':'核对电报 →'
    $('check').disabled=starter||complete
    paint(s)
  }
  function play(op,value){
    if(starter) return
    const s=states[current]
    const next=action(s,op,value)
    states[current]=next
    render(op==='check'&&s.slots.includes('')?'还有空泊位，先把船队排满。':'')
  }
  function change(i) {if(i!==current) build(i)}
  $('shift0').onclick=()=>change(0)
  $('shift1').onclick=()=>change(1)
  $('undo').onclick=()=>play('undo')
  $('reset').onclick=()=>play('reset')
  $('check').onclick=()=>states[current].won?change(1-current):play('check')
  // Tab users can activate the focused button. After a pointer or game shortcut, Enter checks.
  let focusNavigation=false
  document.addEventListener('pointerdown',()=>{focusNavigation=false})
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return
    if(e.target.matches?.('input, textarea, [contenteditable="true"]'))return
    const key=e.key.toUpperCase()
    if(key==='TAB'){focusNavigation=true;return}
    if(e.repeat){if(key==='ENTER')e.preventDefault();return}
    if(/^[A-E1-5]$/.test(key)||key==='ESCAPE')focusNavigation=false
    if(/^[A-E]$/.test(key))play('select',key)
    else if(/^[1-5]$/.test(key))play('dock',Number(key)-1)
    else if(key==='ESCAPE')play('cancel')
    else if(key==='ENTER'){
      if(focusNavigation&&e.target.matches?.('button'))return
      if(!states[current].won)play('check')
      else if(!$('check').disabled)change(1-current)
    }else return
    e.preventDefault()
  })
  build(0)
})()


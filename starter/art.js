/* All artwork is drawn from geometry. No remote resources. */
(function (root) {
'use strict'
const ships = [
  {id:'A', name:'雨燕', color:'#ed6550'},
  {id:'B', name:'白鹭', color:'#fff6e5'},
  {id:'C', name:'海鲸', color:'#50c7bd'},
  {id:'D', name:'金鳍', color:'#ffb955'},
  {id:'E', name:'星鲤', color:'#da9de4'}
]
function shape(c,col,pts,stroke=0){
  c.beginPath()
  for(let i=0;i<pts.length;i+=2)c[i?'lineTo':'moveTo'](pts[i],pts[i+1])
  if(stroke){c.strokeStyle=col;c.lineWidth=stroke;c.stroke()}
  else {c.closePath();c.fillStyle=col;c.fill()}
}
function box(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
function circle(c,col,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()}
function gradient(c,y,h,...colors){const g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function boat(c,s,x,y,size){
  c.save()
  c.translate(x,y);c.scale(size/154,size/154);c.translate(-77,-44)
  const dark='#112e38',hi='#fff1cf',accent=s.id==='B'?'#ff975f':s.color
  c.lineCap='round'
  if(s.id==='B'){
    shape(c,dark,[74,3,74,60],3)
    shape(c,hi,[69,9,68,53,27,53])
    shape(c,'#9dc6c5',[79,15,81,53,122,53])
    shape(c,accent,[74,3,52,4,74,11])
  }else if(s.id==='C'){
    box(c,'#f7e0ac',34,23,41,31);box(c,accent,29,19,50,6)
    box(c,dark,41,29,10,11);box(c,dark,57,29,10,11)
    box(c,'#29414c',93,25,17,31);box(c,'#ec7147',93,25,17,7)
    box(c,hi,23,45,70,10);shape(c,dark,[52,18,52,4],3)
    circle(c,'#ffb962',52,5,3)
  }else if(s.id==='D'){
    shape(c,dark,[27,54,41,8,55,53,90,13,126,50],2.7)
    shape(c,hi,[40,12,90,14,114,38],1.8)
    shape(c,accent,[40,7,17,8,40,13])
    box(c,'#ffe7b9',74,31,40,25);box(c,dark,70,28,48,5)
    box(c,dark,82,36,8,10);box(c,dark,95,36,11,10)
    for(let i=0;i<4;i++)box(c,'#cc623e',23+i*11,45,9,10)
  }else if(s.id==='E'){
    // Twin-deck night ferry. A scalloped canopy and circular stern wheel.
    box(c,'#e4cbff',28,34,86,21)
    box(c,hi,39,22,62,15)
    box(c,'#543f67',35,18,70,5)
    box(c,'#3a344f',24,32,94,6)
    for(let j=0;j<5;j++)box(c,dark,34+15*j,41,11,10)
    for(let j=0;j<4;j++)box(c,dark,44+14*j,25,9,6)
    shape(c,'#fee1ab',[67,18,67,3],2)
    shape(c,accent,[66,1,50,3,66,8])
    box(c,'#41395c',82,5,9,14)
    box(c,'#ffc563',81,5,11,4)
    circle(c,hi,114,40,9);circle(c,'#9a4d77',114,40,6);circle(c,hi,114,40,2)
  }else{
    shape(c,hi,[21,56,41,43,65,43,52,27,72,27,107,51,138,56])
    shape(c,'#467380',[67,32,75,32,92,44,75,44])
    shape(c,hi,[40,43,40,17],2.3);shape(c,accent,[40,18,18,18,40,27])
  }
  shape(c,dark,[8,54,143,50,121,82,27,82])
  shape(c,s.color,[7,52,148,48,126,72,22,72])
  shape(c,hi,[6,51,148,47,145,52,8,56])
  shape(c,'#20384577',[22,67,131,65,123,74,26,74])
  if(s.id==='C'){
    for(let i=0;i<3;i++){circle(c,dark,38+28*i,63,8);circle(c,'#357477',38+28*i,63,3.8)}
  }else for(let i=0;i<3;i++)circle(c,dark,70+13*i,60,3.1)
  c.restore()
}
function halo(c,x,y,r,a,b){
  const h=c.createRadialGradient(x,y,0,x,y,r)
  h.addColorStop(0,a);h.addColorStop(1,b)
  box(c,h,x-r,y-r,2*r,2*r)
}
function landscape(c,night){
  const ink=night?'#102039':'#18394b'
  const yellow=night?'#ffde8d':'#ffe9ac'
  let seed = 82
  const rand = () => (seed=seed*16807%2147483647)/2147483647
  const sky=night
    ? gradient(c,0,222,'#101c40','#254578','#7283ad','#f39079')
    : gradient(c,0,222,'#204967','#81a5b0','#ffcc98','#fc8263')
  box(c,sky,0,0,800,224)
  for(let i=0;i<(night?138:38);i++){
    const x=rand()*800, y=rand()*144, r=rand()**3*1.2+.25
    circle(c,night?'#fff4d9cc':'#fff3d899',x,y,r)
    if(i%13===1){
      box(c,'#fffbe589',x-2.1,y-.5,4.2,1)
      box(c,'#fffbe589',x-.5,y-2.1,1,4.2)
    }
  }
  const sunX=night?538:506, sunY=night?84:146
  halo(c,sunX,sunY,night?127:152,night?'#e6fcff6b':'#fff8b4e8','#ffde9400')
  circle(c,night?'#e3f8ff':'#fff1b1',sunX,sunY,night?30:44)
  if(night)for(const [x,y,r] of [[-12,10,6],[3,-16,4],[15,-3,5],[5,5,2],[-17,-5,3]]){
    circle(c,'#87b8cd38',sunX+x,sunY+y,r)
  }
  for(let i=0;i<22;i++){
    const x=rand()*800,y=61+rand()*114
    shape(c,night?'#abbad331':'#ffe3c857',[x-62,y+2,x+16,y-4,x+rand()*110+24,y+3,x+12,y+5])
  }
  shape(c,night?'#565984':'#b07a778c',[0,192,156,146,194,152,255,130,331,157,410,140,476,178,545,175,601,141,641,146,744,102,800,110,800,222,0,222])
  shape(c,night?'#303f66':'#47687b',[0,104,60,124,108,119,207,174,246,162,311,179,387,169,473,193,595,183,651,151,689,162,780,138,800,140,800,221,0,221])
  shape(c,night?'#c4dbed24':'#ffe6d449',[0,158,189,185,333,176,440,188,624,168,800,177,800,208,0,206])
  for(let i=0;i<24;i++){
    const x=565+rand()*229,y=166+rand()*35
    const wall=night?'#1e3154':'#29495e'
    box(c,wall,x,y,23,211-y)
    shape(c,wall,[x-3,y,x+10,y-8,x+25,y])
    if(i%3===1)box(c,wall,x+2,y-9,4,10)
    for(let j=0;j<2;j++)box(c,yellow,x+5+9*j,y+3,3,4)
    if(y<181)box(c,'#ffd084aa',x+9,y+13,3,4)
  }
  // Headland, pilot's cottage, gallery and lantern.
  shape(c,'#102e40',[0,156,48,151,104,175,139,160,198,169,219,186,247,192,262,207,0,209])
  shape(c,'#ffedc5',[145,92,169,92,180,177,132,177])
  shape(c,'#da5139',[143,107,171,107,174,128,140,128])
  shape(c,'#cb4e37',[137,151,176,151,179,169,134,169])
  shape(c,'#173b5155',[145,92,155,92,151,176,132,176])
  box(c,'#172e41',154,137,6,10)
  box(c,'#142d40',139,87,36,8)
  box(c,'#142d40',144,67,26,21)
  box(c,'#ffe99b',147,70,20,14)
  box(c,'#60453a',151,70,2,14)
  shape(c,'#132d42',[138,68,156,54,175,68])
  box(c,'#132d42',155,44,2.5,13)
  shape(c,ink,[51,159,76,138,103,157])
  box(c,'#ebc595',57,159,39,11)
  box(c,ink,61,163,6,8);box(c,ink,81,159,8,10)
  box(c,ink,64,136,6,16);box(c,yellow,82,161,6,6)
  shape(c,ink,[100,180,117,163,136,175,158,172,188,177,211,171,280,204,0,222,0,164,38,157,67,169])
  for(const [x,y,h] of [[23,164,53],[42,164,33],[104,175,26],[122,171,35],[201,181,29],[220,187,22],[788,220,62],[761,214,32]]){
    for(let i=0;i<3;i++)shape(c,ink,[x-h*(.24-.05*i),y-.2*h*i,x,y-h*(.62+.19*i),x+h*(.24-.05*i),y-.2*h*i])
  }
  for(let i=0;i<7;i++)box(c,'#182a3c',137+i*6.4,81,1.4,7)
  box(c,'#182a3c',136,80,42,1.5)
  for(let i=0;i<4;i++){
    const x=314+i*26,y=118+Math.sin(i*1.1)*12
    shape(c,night?'#192544':'#29445a',[x-7,y-3,x-3,y-2,x,y+1,x+4,y-3,x+8,y-4],1.6)
  }
  const sea=night?gradient(c,205,225,'#406992','#1b4562','#0b324b','#082c40')
    :gradient(c,205,225,'#4d878b','#245f6c','#0d414f','#0d3442')
  box(c,sea,0,205,800,226)
  for(let i=0;i<350;i++){
    const x=rand()*800,y=rand()**1.65*213
    const lit=Math.abs(x-sunX)<(.32+rand())*(49+y*.07)
    box(c,lit?(night?'#a4e3ef82':'#ffcb917d'):'#a2efed21',x,205+y,rand()*38+3,rand()*2+.34)
  }
  for(let i=0;i<40;i++){
    const y=rand()**1.5*73
    box(c,'#ffdb995b',158+rand()*27-17,205+y,rand()*10+2,1.8)
  }
  shape(c,ink,[800,187,769,194,705,205,667,221,800,225])
  for(const x of [298,684]){
    box(c,ink,x,198,5,28);circle(c,'#ffb65f',x+2,196,3)
    halo(c,x+2,196,10,'#ffb355ab','#ffe48200')
    box(c,'#ffca7766',x,228,5,7)
  }
  for(let i=0;i<10;i++){
    const x=337+i*7,y=210+Math.sin(i)*3
    box(c,ink,x,y,4,10);box(c,ink,333,211,74,3)
  }
}

function makeScene(canvas, piers) {
  const c=canvas.getContext('2d')
  const back=document.createElement('canvas')
  back.width=1600;back.height=860
  const bg=back.getContext('2d')
  bg.scale(2,2)
  const still=matchMedia('(prefers-reduced-motion: reduce)')
  let state, rect, berths=[], frame=0, last=-100
  function scene(t) {
    if(!rect||!rect.width||!rect.height)return
    const {width:w,height:h}=rect
    const {stage,slots,won}=state
    c.setTransform(canvas.width/800,0,0,canvas.height/430,0,0)
    c.drawImage(back,0,0,800,430)
    const cone=c.createLinearGradient(157,78,706,78)
    cone.addColorStop(0,won?'#fff4aaaf':'#fff1ad90')
    cone.addColorStop(1,'#fff0cb00')
    const sweep=Math.sin(t*.5)*35
    shape(c,cone,[156,75,720,2+sweep,720,111+sweep,156,82])
    halo(c,157,77,won?81:39,'#ffe3909f','#fff5b700')
    circle(c,'#fff5c5',157,77,5.8)
    for(let j=0;j<20;j++){
      const x=(j*97.3)%770+7*Math.sin(t*.85+j)
      box(c,stage?'#ade4ff50':'#b1eee14d',x,212+(j*41%187),13+5*Math.sin(t+j),1.35)
    }
    if(won)for(let i=0;i<6;i++) {
      const x=405+i*19
      shape(c,'#f6c675',[x,208,x+7,222,x-6,222])
      circle(c,'#fff6d5',x,211,2.5)
    }
    c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
    slots.forEach((id,i)=>{
      const b=berths[i]
      if(!id||!b)return
      const s=ships.find(ship=>ship.id===id)
      const x=b.left-rect.left+b.width/2
      const y=b.top-rect.top+(b.height-26)*.51+Math.sin(t*1.52+i*2)*1.35
      const size=Math.min(b.width*.96,(b.height-29)*1.49)
      for(let j=0;j<4;j++)box(c,s.color+'83',x-size*(.34-.07*j)+3*Math.sin(j+t),y+size*.25+j*2.8,size*(.65-.12*j),1.6)
      boat(c,s,x,y,size)
    })
  }
  function tick(t) {
    frame=0
    if(still.matches||document.hidden)return
    if(t-last>48){scene(t*.001);last=t}
    frame=requestAnimationFrame(tick)
  }
  function resize(){
    rect=canvas.getBoundingClientRect()
    const ratio=Math.min(2,window.devicePixelRatio||1)
    canvas.width=Math.max(1,Math.round(rect.width*ratio))
    canvas.height=Math.max(1,Math.round(rect.height*ratio))
    berths=Array.from(piers.children,b=>b.getBoundingClientRect())
    scene(still.matches?0:performance.now()*.001)
  }
  function animate() {
    if(frame)cancelAnimationFrame(frame)
    frame=0
    if(state&&!document.hidden){
      if(!still.matches)frame=requestAnimationFrame(tick)
      else scene(0)
    }
  }
  new ResizeObserver(()=>{if(state)resize()}).observe(canvas)
  document.addEventListener('visibilitychange',animate)
  still.addEventListener('change',animate)
  return next=>{
    const changed=!state||next.stage!==state.stage
    state=next
    if(changed){landscape(bg,next.stage===1);resize();animate()}
    else scene(still.matches?0:performance.now()*.001)
  }
}
root.FogArt={ships, boat, makeScene}
})(globalThis)


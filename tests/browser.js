/* No iframe, fetch or modules. Use the same scripts and controls as solution/index.html. */
(function () {
  'use strict'
  const $=id=>document.getElementById(id)
  const click=id=>$(id).click()
  const pick=id=>document.querySelector('[data-ship="'+id+'"]').click()
  const dock=pos=>$('piers').children[pos-1].click()
  const key=(key,target=document.body)=>target.dispatchEvent(
    new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}))
  const layout=()=>Array.from($('piers').children,b=>b.dataset.id||'_').join('')
  const conflicts=()=>Array.from(document.querySelectorAll('#radio .bad b'),n=>n.textContent)
  const attempts=()=>$('attempts').textContent
  const environment=navigator.userAgent.match(/(?:Chrome|Firefox|Version)\/[\d.]+/)
  $('environment').textContent='Canvas 2D  ·  '+(environment?environment[0]:'桌面浏览器')+'  ·  '+location.protocol
  function run() {
    const lines=[]
    const note=text=>lines.push(text)
    const verdict=$('verdict')
    const report=$('log')
    let id='rules', groups=0, assertions=0
    const expect=(label,actual,expected)=>{
      assertions++
      FogSpec.equal(id+' / '+label,actual,expected)
    }
    const group=(name,fn)=>{id=name;fn();groups++;note('PASS '+name)}
    verdict.textContent='测试中'
    verdict.className=''
    report.textContent=''
    try {
      const count=FogSpec.run(FogRules,note)
      click('shift1');click('reset');click('shift0');click('reset')
      group('B01 Canvas 场景与未排满核对',()=>{
        const canvas=$('harbor')
        expect('canvas ready',!!(canvas.width>0&&canvas.height>0&&canvas.getContext('2d')),true)
        const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data
        const colors=new Set()
        for(let i=0;i<pixels.length;i+=824)if(pixels[i+3])colors.add(pixels[i]+','+pixels[i+1]+','+pixels[i+2])
        expect('nonblank scene',colors.size>20,true)
        expect('start',[layout(),$('waiting').children.length,$('radio').children.length],['____',4,4])
        click('check')
        expect('blocked',[$('status').textContent.includes('空泊位'),attempts()],[true,'核对 0 次'])
      })
      group('B02 重复选择、移位、替换、撤销与越界',()=>{
        pick('C');pick('C');dock(1);key('E');key('5')
        expect('none selected',layout(),'____')
        pick('B');key('Escape');dock(2)
        expect('cancel',layout(),'____')
        pick('D');dock(1);dock(1);dock(3)
        expect('relocate',layout(),'__D_')
        pick('A');dock(3)
        expect('replace',layout(),'__A_')
        click('undo');expect('undo',layout(),'__D_')
        click('reset');expect('no earlier history',$('undo').disabled,true)
      })
      group('B03 鼠标排错、换位后回车、锁定',()=>{
        ;[...'DCAB'].forEach((s,i)=>{pick(s);dock(i+1)})
        click('check')
        expect('DCAB',[layout(),conflicts(),attempts()],['DCAB',['02'],'核对 1 次'])
        dock(1);dock(2)
        expect('no stale result',[layout(),conflicts()],['CDAB',[]])
        const focused=$('piers').children[1]
        focused.dispatchEvent(new Event('pointerdown',{bubbles:true}))
        focused.focus({preventScroll:true})
        key('Enter',focused)
        expect('CDAB win',[$('check').textContent,attempts(),$('piers').children[0].disabled],['进入夜航 →','核对 2 次',true])
        key('B');key('2');dock(3);expect('locked',layout(),'CDAB')
      })
      group('B04 五船按键、保留进度、多条冲突',()=>{
        click('check')
        expect('night',[layout(),$('radio').children.length,$('waiting').children.length],['_____',5,5])
        for(const k of 'a1c2b3e4d5')key(k)
        key('Enter')
        const flags=FogSpec.oracle(1,'ACBED')
        expect('all conflicts visible',conflicts(),['01','02','03','05'])
        expect('multiple conflicts',conflicts(),flags.flatMap((ok,i)=>ok?[]:['0'+(i+1)]))
        click('shift0');expect('tutorial preserved',layout(),'CDAB')
        click('shift1');expect('night preserved',layout(),'ACBED')
        click('reset')
      })
      group('B05 夜航纠错、两班通关与重玩',()=>{
        for(const k of 'b1a2d3c4e5')key(k)
        key('Enter')
        expect('BADCE',[layout(),conflicts(),attempts()],['BADCE',['04'],'核对 1 次'])
        key('3');key('5');expect('stale flags',conflicts(),[])
        key('Enter')
        expect('BAECD',[layout(),attempts(),$('check').disabled,$('status').textContent.includes('两班全部通过')],['BAECD','核对 2 次',true,true])
        expect('five checks',document.querySelectorAll('#radio .good').length,5)
        click('reset')
        expect('restart',[layout(),attempts(),$('undo').disabled,$('check').disabled],['_____','核对 0 次',true,false])
        click('shift0');expect('other shift stays won',$('piers').children[0].disabled,true)
        click('reset');expect('fresh start',layout(),'____')
      })
      note('PASS browser | '+groups+' groups | '+assertions+' assertions')
      verdict.textContent='通过 · '+(count.cases+groups)+' 组，'+(count.assertions+assertions)+' 项断言'
    } catch(error) {
      verdict.textContent='未通过 · '+id
      verdict.className='fail'
      note('FAIL '+error.message)
    }
    report.textContent=lines.join('\n')
    $('run').focus({preventScroll:true})
  }
  $('run').addEventListener('click',run)
})()


function journal(box){
 const marks=all('.beacon'),cards=all('#logbook section'),entries=all('#manifest button')
 const book=$('#logbook'),manifest=$('#manifest'),next=$('#another'),log=$('#journal')
 const key=i=>'crossing:'+box.dataset.home+':'+i
 const hunt=$('#hunt'),shortcut=$('#catchQuiz')
 let index=-1,active=-1
 const solved=i=>store[key(i)]==='yes'
 // Preserve stored crossing IDs while alternating airship and rail questions.
 const order=[7,0,1,2,8,3,4,5,9,6]
 const remaining=()=>order.find(i=>!solved(i))??-1
 box.airQuestion=()=>open(order.find(i=>i>=7&&!solved(i))??7)
 function track(i){
 active=i
 box.dataset.trail=String(i)
 box.classList.toggle('hunting',i>=0)
 hunt.setAttribute('aria-pressed',String(i>=0))
 hunt.textContent=i<0?(remaining()<0?'Trail complete':'Quiz trail'):'Exit trail'
 shortcut.hidden=i<0
 if(i>=0){
 shortcut.textContent='Open quiz · '+(marks.filter((_,k)=>solved(k)).length+1)+'/'+marks.length
 shortcut.setAttribute('aria-label','Open quiz · '+marks[i].getAttribute('aria-label'))
 }
 }
 box.stopTrail=()=>track(-1)
 hunt.onclick=()=>{
 if(active>=0){track(-1);return}
 const first=remaining()
 if(first<0){open(-1);return}
 box.openField(-1,false);track(first)
 shortcut.focus({preventScroll:true})
 }
 shortcut.onclick=()=>open(active)
 marks.forEach((m,i)=>{
 const title=document.createElement('span')
 title.textContent=m.getAttribute('aria-label')
 m.append(title)
 m.onpointerenter=e=>{if(e.pointerType==='mouse')box.pausedRoute=i}
 m.onpointerleave=()=>{box.pausedRoute=-1}
 m.onfocus=()=>{box.pausedRoute=i}
 m.onblur=()=>{box.pausedRoute=-1}
 })
 book.onclose=()=>{
 box.pausedRoute=-1
 if(active>=0&&solved(active)){
 track(remaining())
 ;(active<0?hunt:shortcut).focus({preventScroll:true})
 }
 }

 function update(){
 let total=0
 marks.forEach((m,i)=>{
 const done=store[key(i)]==='yes'
 if(done)total++
 m.classList.toggle('earned',done)
 entries[i].querySelector('b').textContent=done?'✓':'›'
 })
 const complete=total===marks.length
 if(active<0)hunt.textContent=complete?'Trail complete':'Quiz trail'
 manifest.querySelector('p').textContent=complete?'All crossings solved. Choose any question to revisit its explanation.':'Tap the airship for a dispatch or try Quiz trail to follow the couriers.'
 log.querySelector('b').textContent=total+' / '+marks.length
 }
 function open(i){
 next.textContent=active>=0?'Return to trail →':'Find next crossing →'
 index=i;manifest.hidden=i>=0;next.hidden=i<0
 cards.forEach((s,j)=>s.hidden=j!==i)
 if(!book.open)book.showModal()
 book.scrollTop=0;book.querySelector('.dismiss').focus({preventScroll:true})
 }
 log.onclick=()=>open(-1)
 book.querySelector('.dismiss').onclick=()=>book.close()
 book.onclick=e=>{if(e.target===book&&e.clientX<book.getBoundingClientRect().left)book.close()}
 marks.forEach((m,i)=>{
 entries[i].onclick=m.onclick=()=>open(i)
 const c=cards[i],options=[...c.querySelectorAll('.answers button')]
 const feedback=c.querySelector('[role=status]'),why=c.querySelector('.explain')
 function answer(j){
 const correct=j===Number(c.dataset.answer)
 feedback.textContent=correct?'Crossing complete':'Try the other route.'
 options[j].classList.add(correct?'correct':'retry')
 why.hidden=false
 if(correct){store[key(i)]='yes';update();if(active>=0)next.textContent=remaining()<0?'Finish trail':'Follow next courier →';options.forEach(o=>o.disabled=true)}
 }
 options.forEach((o,j)=>o.onclick=()=>answer(j))
 if(store[key(i)]==='yes')answer(Number(c.dataset.answer))
 })
 next.onclick=()=>{
 if(active>=0){book.close();return}
 for(let j=1;j<=marks.length;j++){
 const i=(index+j)%marks.length
 if(!store[key(i)]){open(i);return}
 }
 open(-1)
 }
 update();log.hidden=false
}
function wireQuiz(quiz,round){
 const refresh=quiz.querySelector('.newQuiz')
 if(refresh){
  if(!round){
   const pool=[...quiz.querySelectorAll('fieldset')].map(f=>f.cloneNode(true))
   const initial=pool.length
   for(const [prompt,answer,wrong,why,correction,url,title] of JSON.parse(refresh.dataset.bank)){
    if(!/^https:\/\//.test(url))continue
    const field=pool[0].cloneNode(true)
    field.querySelector('legend').textContent=prompt
    field.dataset.key=Math.random()<0.5?0:1
    field.querySelectorAll('button').forEach((b,j)=>b.textContent=j===+field.dataset.key?answer:wrong)
    const feedback=field.querySelector('.why')
    feedback.children[1].textContent=why
    feedback.children[2].textContent=correction
    const proof=field.querySelector('.proof'),source=document.createElement('a')
    source.href=url
    source.textContent=title
    proof.replaceChildren(proof.firstElementChild,source)
    pool.push(field)
   }
   round={pool,offset:initial,initial}
  }
  refresh.onclick=()=>{
   const {pool,offset,initial}=round
   const fields=Array.from({length:initial},(_,i)=>{
    const f=pool[(offset+i)%pool.length].cloneNode(true)
    const label=f.querySelector('legend')
    label.textContent=(i+1)+'. '+label.textContent.replace(/^\d+\. /,'')
    return f
   })
   round.offset=(offset+Math.min(initial,pool.length-initial))%pool.length
   quiz.querySelectorAll('fieldset').forEach(f=>f.remove())
   quiz.dataset.practice='1'
   refresh.before(...fields)
   wireQuiz(quiz,round)
   typesetRadar(quiz)
   fields[0].querySelector('button').focus()
  }
 }
 if(refresh)refresh.textContent='New quiz · question bank ('+round.pool.length+')'
 const memory=quiz.dataset.practice?{}:store
 const items=[...quiz.querySelectorAll('fieldset')],score=quiz.querySelector('.quizScore'),retry=quiz.querySelector('.retryQuiz')
 // A changed question must never inherit an answer by position.
 const version=items.map(f=>f.dataset.key+f.textContent).join('|').split('').reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619),2166136261)
 const key='selftest-v1:'+location.pathname+':'+version
 const answers=JSON.parse(memory[key]||'[]')
 function render(){
 let done=0,correct=0
 items.forEach((f,i)=>{
 const selection=answers[i],right=+f.dataset.key,solved=selection===right,answered=Number.isInteger(selection)
 const why=f.querySelector('.why'),buttons=[...f.querySelectorAll('button')]
 buttons.forEach((b,j)=>{
 b.dataset.plain??=b.textContent
 b.disabled=answered
 b.classList.toggle('true',answered&&j===right)
 b.classList.toggle('false',answered&&j===selection&&!solved)
 b.onclick=()=>{answers[i]=j;memory[key]=JSON.stringify(answers);render();why.focus({preventScroll:true})}
 })
 why.hidden=!answered
 if(!answered)return
 done++;if(solved)correct++
 why.tabIndex=-1
 why.querySelector('strong').textContent=solved?'Correct.':'Incorrect. The answer is “'+(buttons[right].dataset.plain||buttons[right].textContent)+'”.'
 why.children[2].hidden=solved

 })
 score.textContent=done===items.length?correct+' of '+done+' correct':done+' of '+items.length+' answered'
 retry.hidden=!done
 }
 retry.onclick=()=>{answers.length=0;delete memory[key];render();items[0].querySelector('button').focus()}
 render()
}

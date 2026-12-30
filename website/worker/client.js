const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],store=localStorage
const theme=()=>document.documentElement.classList.toggle('dark',store.theme==='dark')
theme()
$('#theme').onclick=()=>{store.theme=store.theme==='dark'?'light':'dark';theme()}
let dispose=()=>{}
function lab(el){
 const inputs=all('.lab input')
 function calc(){
 let [a,b,c]=inputs.map(i=>{i.previousElementSibling.value=i.value;return +i.value}),p=a/100
 let vals=Array.from({length:b<=12?b+1:1},(_,i)=>p**i)
 let [value,note]=({
 'training-optimizers':[(a*b/1000+c).toFixed(1)+' seconds','Step count × average step duration plus setup. Compare at the same target loss. Include synchronization in the step time and measure validation separately.'],
 'astra-6-3':[a*b+' sampled frames','Duration × uniform sampling rate. A hypothetical comparison baseline. Events between frames can disappear. This does not describe the internal sampling of any model.'],
 quantization:[a*b/8+' GB','Decimal payload with perfect packing. A 16-bit copy would take '+2*a+' GB. Add scales, padding, uncompressed layers and runtime buffers separately.'],
 'speculative-decoding':[(vals.reduce((s,v)=>s+v,0)/(1+b*c/100)).toFixed(2)+'× estimated speed','Each bar shows the chance of emitting at least that many tokens, starting at one. Verification costs one target step. Independent acceptance, no queue or stop tokens.'],
 'prefix-cache':[a*b*c*8+' MiB','Keys and values × 32 layers × 128 dimensions × heads × tokens × bytes. No block overhead or sharing.'],
 lora:[2*a*b+' weights','Two rank factors for one square projection. '+(200*a/b).toFixed(2)+'% of the original parameter count, excluding optimizer state.'],
 agents:[Math.ceil(a/b)+' rounds','Equal duration, no dependencies or dispatch overhead. Serial execution takes '+a+' rounds.'],
 'live-asr':[a*(b-1)+' ms','Additional wait after the first hypothesis if every subsequent chunk agrees. Excludes compute time.'],
 'structured-output':[(100*p**b).toFixed(2)+'% all correct','Independent errors with equal probability. Format validity alone cannot establish semantic accuracy.'],
 retrieval:[(1/(60+a)+1/(60+b)).toFixed(5)+' fusion score','Sum 1 / (60 + rank) over two lists for one document. Compare against a document ranked tenth in both (0.02857).'],
 'graph-rag':[a*b+' tokens','One summary per community before prompts and intermediate responses.'],
 'visual-retrieval':[a*b/512+' KiB per page','Two bytes per component, without index overhead.']
 })[el.dataset.lab]
 el.querySelector('strong').textContent=value;el.querySelector('p').textContent=note
 if(c!==undefined&&el.dataset.lab==='speculative-decoding')$('#bars').innerHTML=vals.map((v,i)=>'<div style="height:'+Math.max(2,v*100)+'%" title="'+(i+1)+' tokens · '+Math.round(v*100)+'%"></div>').join('')
 }
 el.oninput=calc;calc()
}
function journey(){
 const box=$('#ocean'),labels=all('#chart a'),panels=all('.isle'),pilot=$('#pilot')
 let world,disposed=false,index=+box.dataset.index
 journal(box)
 const route=box.dataset.home==='/'?[3,4,0,2,1,5]:[0,4,3,2,1,5]
 const pins=all('#pins button')
 box.stage=j=>{pins.forEach((b,k)=>b.setAttribute('aria-pressed',j===k));world?.stage(j)}
 pins.forEach((b,j)=>b.onclick=()=>panels[index].querySelectorAll('.phases button')[j].click())
 const resume=all('.isle .row').find(a=>a.pathname===store.lastTopic)
 for(const a of all('.isle .row'))if(store['read'+a.pathname]){
 a.classList.add('visited');a.querySelector('span').textContent='✓'
 }
 if(resume){
 const b=$('#guide')
 b.textContent='Resume'
 b.title=resume.querySelector('strong').textContent
 }
 const panel=$('#panel'),expand=$('#expand')
 function expandSheet(open){
 panel.classList.toggle('expanded',open)
 expand.setAttribute('aria-expanded',open)
 expand.textContent=open?'Show world':'Expand lesson'
 }
 expand.onclick=()=>expandSheet(!panel.classList.contains('expanded'))
 function show(i,push=true){
 expandSheet(false)
 if(i>=0)box.stopTrail?.()
 index=i
 if(push)history.pushState({},'',i<0?box.dataset.home:labels[i].pathname)
 document.title=(i<0?'Explore':labels[i].innerText.replace('›','').trim())+' · AI Evidence Radar'
 $('#panel').hidden=i<0
 panels.forEach((s,j)=>s.hidden=i!==j)
 box.classList.toggle('chosen',i>=0)
 pilot.innerHTML='Free flight'
 world?.select(i)
 if(i>=0){
 let steps=panels[i].querySelectorAll('.phases button')
 pins.forEach((b,k)=>{b.textContent=steps[k].textContent;b.setAttribute('aria-label',b.textContent)})
 const phase=panels[i].querySelector('.phases [aria-pressed=true]')
 ;(phase||steps[0]).click()
 let j=route[(route.indexOf(i)+1)%6]
 $('#next').textContent=labels[j].textContent.replace('›','')+' →'
 $('#panel').scrollTop=0
 if(push)$('#close').focus({preventScroll:true})
 }
 }
 box.openField=show
 labels.forEach((a,i)=>a.addEventListener('click',e=>{if(!e.ctrlKey&&!e.metaKey&&(!e.detail||!box.classList.contains('dragging'))){e.preventDefault();show(i)}}))
 $('#close').onclick=()=>{let old=index;show(-1);labels[old]?.focus({preventScroll:true})}
 $('#next').onclick=()=>show(route[(route.indexOf(index)+1)%6])
 $('#prev').onclick=()=>show(route[(route.indexOf(index)+5)%6])
 $('#guide').onclick=()=>show(resume?panels.indexOf(resume.closest('.isle')):route[0])
 pilot.onclick=()=>{world.fly();pilot.textContent=box.classList.contains('flying')?'End flight':'Free flight'}

 const escape=e=>{if(e.key==='Escape'&&!$('#logbook').open)show(-1)}
 window.addEventListener('keydown',escape)
 show(index,false)
 function showDirectory(){
 if(disposed)return
 $('.zoom').hidden=true
 box.classList.add('flat')
 }
 function end(){disposed=true;window.removeEventListener('keydown',escape);world?.dispose()}
 dispose=end
 import('/world.js?v=11').then(({launch})=>{
 if(disposed)return
 world=launch(box,labels,show);world.select(index);if(index>=0)panels[index].querySelector('.phases [aria-pressed=true]').click();pilot.hidden=false;$('#hunt').hidden=false
 all('.zoom button').forEach((b,i)=>b.onclick=()=>i===2?show(-1):world.zoom(i?.8:1.25))
 $('#random').onclick=()=>show(Math.floor(Math.random()*6))
 }).catch(showDirectory)
}

function mount(){
 document.documentElement.style.setProperty('--reading','0%')
 let path=location.pathname
 all('.row.route').forEach(a=>{if(store['read'+a.pathname])a.querySelector('span').textContent='✓'})
 all('nav a').forEach(a=>a.classList.toggle('active',a.pathname===path||(path.startsWith('/field/')||path==='/systems'||path==='/applied')&&a.pathname==='/'))
 all('.exhibit').forEach(wireLesson);if($('#ocean'))journey()
 if($('.lab'))lab($('.lab'))
 if($('#list')){
 const q=$('#query'),params=new URLSearchParams(location.search),tabs=all('.shelfTabs button')
 let kind=q?params.get('type')||'all':'saved'
 if(q&&!tabs.some(b=>b.dataset.kind===kind))kind='all'
 const records=all('#list .row').map(a=>[a,(a.textContent+' '+a.dataset.search).toLowerCase()])
 function filter(change=false){
 const words=(q?.value||'').trim().toLowerCase().split(/\s+/)
 let total=0
 for(const [a,text] of records){
 const match=kind==='saved'?store['save'+a.pathname]:kind==='all'||a.pathname.startsWith('/'+kind+'/')
 a.hidden=!match||!words.every(w=>text.includes(w))
 if(!a.hidden)total++
 }
 tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===kind))
 $('#resultCount').textContent=total+(total===1?' topic':' topics')
 $('#empty').hidden=!!total
 if(change){
 const next=new URLSearchParams()
 if(q.value)next.set('q',q.value)
 if(kind!=='all')next.set('type',kind)
 history.replaceState({},'','/library'+(next.size?'?'+next:''))
 }
 }
 if(q){
 q.value=params.get('q')||''
 q.oninput=()=>filter(true)
 tabs.forEach(b=>b.onclick=()=>{kind=b.dataset.kind;filter(true)})
 }
 filter()
 }
 if($('#quiz'))wireQuiz($('#quiz'))
 typesetRadar(document.querySelector('article'))
 if($('#listen')){
 store.lastTopic=path
 store['read'+path]='1'
 const contents=document.createElement('select')
 contents.className='chapters';contents.setAttribute('aria-label','Jump to section')
 contents.add(new Option('Chapters',''))
 all('article h2').forEach((h,i)=>{
 const section=h.closest('section')||h
 if(!section.id)section.id='part-'+i
 contents.add(new Option(h.innerText,section.id))
 })
 contents.onchange=()=>{if(contents.value){history.replaceState({},'','#'+contents.value);restore();contents.selectedIndex=0}}
 $('.tools').append(contents)

 let b=$('#bookmark'),key='save'+path
 function mark(){b.lastChild.textContent=store[key]?' Saved':' Save';b.setAttribute('aria-pressed',!!store[key])}
 mark();b.onclick=()=>{if(store[key])delete store[key];else store[key]=1;mark()}
 $('#listen').onclick=listen;$('#listen').hidden=!speech&&!Object.hasOwn(narrations,path.split('/').pop())
 $('#share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('#share').textContent='Copied'}catch{prompt('Article link',location.href)}}
 }
}
let serial=0
async function go(url,push=true){
 let id=++serial;document.body.classList.add("loading")
 try{
 let r=await fetch(url);if(!r.ok)throw Error()
 let doc=new DOMParser().parseFromString(await r.text(),'text/html')
 if(id!==serial)return
 document.body.classList.remove("loading");dispose();dispose=()=>{}
 if(push){store['pos'+location.pathname+location.search]=scrollY;history.pushState({},'',url)}
 $('main').replaceWith(doc.querySelector('main'));document.title=doc.title;mount()
 $('main').tabIndex=-1;;(location.search==='?search'&&$('#query')||$('main')).focus({preventScroll:true})
 restore()
 }catch{location.assign(url)}
}
function restore(){if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();else scrollTo(0,+store['pos'+location.pathname+location.search]||0)}
history.scrollRestoration='manual'
window.onscroll=()=>{
 store['pos'+location.pathname+location.search]=scrollY
 if($('article'))document.documentElement.style.setProperty('--reading',Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%')
}
document.onclick=e=>{let a=e.target.closest('a');if(a&&!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&a.origin===location.origin&&!a.getAttribute('href').startsWith('#')){e.preventDefault();go(a.href)}}
window.onpopstate=()=>{
 const box=$('#ocean'),i=all('#chart a').findIndex(a=>a.pathname===location.pathname)
 if(box&&!location.search&&(location.pathname===box.dataset.home||i>=0))box.openField(i,false)
 else go(location.href,false)
}
window.onkeydown=e=>{if(e.key==='/'&&!e.target.matches('input,select')){e.preventDefault();go('/library?search')}}
mount();restore()
function wireLesson(el){
 const preview=el.querySelector('.preview')
 if(preview){
 preview.hidden=!Object.hasOwn(narrations,preview.dataset.id)||!document.createElement('audio').canPlayType('audio/webm; codecs="opus"')
 preview.onclick=()=>playGuide(preview.dataset.id,el.closest('section').querySelector('h2').textContent)
 }
 const buttons=[...el.querySelectorAll('.phases button')],lines=el.querySelectorAll('p')
 const identity=el.querySelector('.dial').dataset.calc
 const memory='lesson:'+identity
 const initial=JSON.parse(sessionStorage.getItem(memory)||'{}')
 buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach((t,j)=>{t.setAttribute('aria-pressed',j===i);lines[j].hidden=j!==i})
 initial.stage=i;sessionStorage.setItem(memory,JSON.stringify(initial))
 $('#ocean')?.stage?.(i)
 })
 const s=el.querySelector('input'),p=el.querySelector('.dial')
 if(initial.value!=null)s.value=initial.value
 if(initial.stage!=null)buttons[initial.stage]?.click()
 function calculate(){
 initial.value=s.value;sessionStorage.setItem(memory,JSON.stringify(initial))
 let x=+s.value,a=x/100,r=v=>v.toFixed(2)
 let result={
 frames:()=>1+Math.floor((1000-x)/10)+' frames in 1 s · '+x+' ms first window',
 fusion:()=>'A '+(2/(x+5)).toFixed(4)+' · B '+(1/(x+1)).toFixed(4)+(x===3?' · tie':x>3?' · A leads':' · B leads'),
 capacity:()=>Math.max(0,x-30)+' excess · '+(100-Math.max(0,x-30))+' accepted',
 kv:()=>x/8+' GiB with 8 KV heads · '+x/2+' GiB with 32',
 queues:()=>r(1000/(10-x))+' ms mean total · '+r(1000/(10-x)-100)+' ms waiting',
 calibration:()=>'Brier '+(.21+(a-.7)**2).toFixed(4)+' · '+(x-70)+' percentage points from observed',
 moe:()=>12.5*x+'% of expert weights · '+8*x+' mean assignments per expert',
 dpo:()=>r(Math.log1p(Math.exp(-x/10)))+' loss · '+r(100/(1+Math.exp(-x/10)))+'% modeled preference',
 price:()=>'$'+r(26-.04*x)+' contribution · '+r(100*(26-.04*x)/30)+'%',
 band:()=>r(14000/x)+' ms minimum transfer for 14 GB',
 precision:()=>r(90*a/(.9*a+.05*(1-a)))+'% precision · 90% recall',
 vision:()=>x*x+' patches · '+(x**4).toLocaleString('en-US')+' attention pairs per head',
 attention:()=>r(100/(1+Math.exp(-x/10)))+'% weight on token one',
 rank:()=>x<4?'No match · reciprocal rank 0':'Reranker finds the answer · rank 1',
 mcp:()=>80*(2+x)+' ms cold · '+80*x+' ms warm',
 batch:()=>r(100*(6+x)/(3*Math.max(x,4)))+'% useful slots in a static batch',
 grad:()=>'After 5 steps from 1, w = '+Math.pow(1-a,5).toFixed(5),
 fold:()=>Math.min(x,8000-x)+' Hz apparent frequency at 8 kHz',
 roi:()=>{let n=3600-50*x;return n===0?'Break-even at 1,000 cases':("$"+Math.abs(n)+" monthly "+(n>0?'gain':'loss')+' · 1,000 cases')},
 rns:()=>'('+[3,5,7].map(m=>x*4%m).join(', ')+') → '+x*4%105+(x*4>=105?' · wrapped':' · exact'),
 control:()=>r((100+x)/32-x)+' cm true offset after 5 moves from 100 cm',
 risk:()=>r(20*(1-a))+' expected misses · 199.6 benign reviews',
 ab:()=>{let e=196*Math.sqrt((.24+a*(1-a))/1000);return '95% interval: '+r(x-60-e)+' to '+r(x-60+e)+' percentage points'},
 diff:()=>r(a/(1-a))+' signal/noise · '+r(Math.sqrt((1-a)/a))+'× error amplification',
 rnn:()=>r(100*a**20)+'% of initial signal after 20 steps',
 rl:()=>r(10*a**5)+' delayed vs 3 immediate'
 }
 diagram(p.querySelector('.measure'),p.dataset.calc,x)
 p.querySelector('output').value=x;p.querySelector('strong').textContent=result[p.dataset.calc]()
 }
 s.oninput=calculate;calculate()
}

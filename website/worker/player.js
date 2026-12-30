// The player belongs to the shell so the same media element survives route changes.
const player=document.getElementById('player')
const speech=window.speechSynthesis
let playback=null,version=0
function stopPlayback(){
 version++
 if(playback){playback.pause();playback.removeAttribute('src');playback.load();playback=null}
 speech?.cancel()
 player.hidden=true;player.replaceChildren()
 if('mediaSession' in navigator)navigator.mediaSession.metadata=null
}
function playGuide(id,title,reading=[]){
 stopPlayback()
 const generation=version
 const audio=document.createElement('audio')
 const guide=Object.hasOwn(narrations,id)&&audio.canPlayType('audio/webm; codecs="opus"')?narrations[id]:null
 const canRead=speech&&reading.length
 player.hidden=false
 player.innerHTML='<div class="now"><strong></strong><button aria-label="Close narration">×</button></div><div class="soundOptions"><span id="narrator"></span><details><summary>Transcript</summary><div></div></details></div><div id="caption"></div><input id="seek" aria-label="Seek" type="range" min="0" step="0.1"><div class="transport"><button aria-label="Previous passage">←</button><button id="pause">Pause</button><button aria-label="Next passage">→</button><span id="elapsed"></span><select id="speed" aria-label="Speed"><option value=".8">0.8×</option><option value="1" selected>1×</option><option value="1.15">1.15×</option><option value="1.3">1.3×</option><option value="1.5">1.5×</option></select></div>'
 $('#player strong').textContent=title
 $('#player .now button').onclick=stopPlayback
 const seek=$('#seek'),pause=$('#pause'),caption=$('#caption'),rate=$('#speed'),elapsed=$('#elapsed')
 const [prev,,next]=all('#player .transport button')
 let index=0,request=0,seq=[],narrated=!!guide,paused=false,currentVoice
 let key='guide:'+id
 if(store.readSpeed)rate.value=store.readSpeed
 const clock=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')
 function bestVoice(){
 const score=v=>/natural|enhanced|premium|neural/i.test(v.name)?3:/samantha|google|serena|ava/i.test(v.name)?2:v.default?1:0
 return speech.getVoices().filter(v=>/^en(-|_|$)/i.test(v.lang)).sort((a,b)=>score(b)-score(a))[0]
 }
 if(!guide&&!canRead){caption.textContent='Audio unavailable on this device.';return}
 function display(i){
 index=i;caption.textContent=seq[i]||''
 all('#player details button').forEach((b,j)=>b.classList.toggle('current',i===j))
 }
 function jump(i){
 i=Math.min(seq.length-1,Math.max(0,i))
 if(narrated){audio.currentTime=guide.times[i];play();return}
 speak(i)
 }
 function speak(i){
 const ticket=++request
 speech.cancel()
 if(i>=seq.length){store[key]=0;index=0;pause.textContent='Replay';return}
 paused=false;display(i);store[key]=i;seek.value=i;elapsed.textContent=(i+1)+' / '+seq.length
 const u=new SpeechSynthesisUtterance(seq[i])
 if(currentVoice)u.voice=currentVoice
 u.lang=currentVoice?.lang||'en-US';u.rate=+rate.value*.97
 u.onend=()=>{if(ticket===request&&generation===version)speak(i+1)}
 u.onerror=()=>{if(ticket===request&&generation===version){pause.textContent='Retry';caption.textContent='Audio unavailable. Retry or open the transcript.'}}
 pause.textContent='Pause';speech.speak(u)
 }
 function play(){
 audio.playbackRate=+rate.value
 audio.play().catch(()=>{if(generation===version&&narrated)pause.textContent='Play'})
 }
 function start(){
 request++;speech?.cancel();audio.pause()
 $('#narrator').textContent=narrated?'Heart · AI audio guide':'Article narration'
 key=(narrated?'guide:':'reader:')+id
 seq=narrated?guide.lines:reading
 const transcript=$('#player details div');transcript.replaceChildren()
 seq.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>jump(i);transcript.append(b)})
 seek.step=narrated?.1:1
 if(narrated){
 display(0);seek.max=audio.duration||1
 if(!audio.src)audio.src='/voice/'+id+'.webm'
 else audio.currentTime=+store[key]||0
 play()
 }else{
 currentVoice=bestVoice()
 seek.max=seq.length-1
 speak(Math.min(+store[key]||0,seq.length-1))
 }
 }
 playback=audio;player.append(audio)
 audio.onloadedmetadata=()=>{if(narrated){seek.max=audio.duration;audio.currentTime=Math.min(+store[key]||0,audio.duration)}}
 audio.ontimeupdate=()=>{
 if(!narrated||generation!==version||!Number.isFinite(audio.duration))return
 seek.value=audio.currentTime;store[key]=audio.ended?0:audio.currentTime
 elapsed.textContent=clock(audio.currentTime)+' / '+clock(audio.duration)
 const i=guide.times.filter(t=>t<=audio.currentTime).length-1
 if(i!==index)display(i)
 }
 audio.onpause=()=>{if(narrated&&generation===version)pause.textContent='Play'}
 audio.onplaying=()=>{if(narrated&&generation===version)pause.textContent='Pause'}
 audio.onended=()=>{if(!narrated||generation!==version)return;store[key]=0;pause.textContent='Replay'}
 audio.onerror=()=>{
 if(!narrated||generation!==version)return
 if(canRead){narrated=false;start();return}
 caption.textContent='Audio unavailable. Open the transcript to read along.'
 }
 seek.oninput=()=>{if(narrated)audio.currentTime=+seek.value}
 seek.onchange=()=>{if(!narrated)speak(+seek.value)}
 pause.onclick=()=>{
 if(narrated){if(audio.paused)play();else audio.pause();return}
 if(!speech.speaking)return speak(index)
 paused=!paused;if(paused)speech.pause();else speech.resume()
 pause.textContent=paused?'Play':'Pause'
 }
 prev.onclick=()=>jump(index-1);next.onclick=()=>jump(index+1)
 rate.onchange=()=>{store.readSpeed=rate.value;if(narrated)audio.playbackRate=+rate.value;else speak(index)}
 if('mediaSession' in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title,artist:'AI Evidence Radar'})
 start()
}
function listen(){
 const id=location.pathname.split('/').pop()
 const reading=all('.hero h1,.hero p,article h2,article p,article dd').filter(e=>!e.closest('.lab,.sources,#quiz')).flatMap(e=>{
 const copy=e.cloneNode(true)
 for(const formula of copy.querySelectorAll('[data-tex]'))formula.replaceWith(formula.title)
 return copy.textContent.split(/(?<=[.!?])\s+/)}).filter(Boolean)
 playGuide(id,$('h1').textContent,reading)
}

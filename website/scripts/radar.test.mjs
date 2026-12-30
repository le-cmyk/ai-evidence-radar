import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
import {research} from '../worker/research.mjs';
const base='https://radar.example';
const request=(path,env={},opts={})=>worker.fetch(new Request(base+path,opts),env);
async function page(path,env){
 const r=await request(path,env);
 assert.equal(r.status,200,path);
 return r.text();
}
async function call(name,args={},env={},headers={}){
 const response=await request('/mcp',env,{method:'POST',headers,body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}})});
 assert.equal(response.status,200);
 const json=await response.json();
 return JSON.parse(json.result.content[0].text);
}
const read=(id,env)=>call('read_radar_dossier',{id},env);
const owner={'oai-authenticated-user-id':'example-owner','oai-authenticated-user-email':'owner@example.org'};
const publish=(dossier,env,headers=owner)=>call('publish_radar_dossier',{dossier},env,headers);
function fakeBucket(){
 let serial=0;
 const objects=new Map();
 return {
  objects,
  async list({cursor}={}){
   const rows=[...objects].map(([key,record])=>({key,customMetadata:record.customMetadata}));
   const offset=Number(cursor||0);
   return {objects:rows.slice(offset,2),truncated:offset+2<rows.length,cursor:String(offset+2)};
  },
  async get(key){
   const record=objects.get(key);
   return record?{etag:record.etag,json:async()=>JSON.parse(record.body)}:null;
  },
  async put(key,body,options){
   const prior=objects.get(key);
   if(options.onlyIf instanceof Headers && options.onlyIf.get('if-none-match')==='*' && prior)return null;
   if(options.onlyIf?.etagMatches&&prior?.etag!==options.onlyIf.etagMatches)return null;
   const etag=String(++serial);
   objects.set(key,{body,etag,customMetadata:options.customMetadata});
   return {etag};
  }
 };
}
const makeEnv=()=>({RADAR:fakeBucket(),RADAR_OWNER_EMAILS:'owner@example.org'});
test('all v1 paths and new routes respond anonymously',async()=>{
 const {items}=await call('list_radar_dossiers');
 assert.equal(items.length,10);
 for(const d of items)assert.match(await page('/topic/'+d.id),/Current editorial record|Evidence record/);
 for(const path of ['/','/method','/coverage','/releases','/benchmarks'])assert.match(await page(path),/AI Evidence Radar/);
 assert.equal((await request('/topic/unknown')).status,404);
 const head=await request('/topic/agents',{}, {method:'HEAD'});
 assert.equal(head.status,200);assert.equal(await head.text(),'');
});
test('search, topic, evidence and depth filters, empty and reset',async()=>{
 assert.match(await page('/?q=graph+local&topic=Retrieval&depth=Deep+dive'),/1 deep dives · 0 briefs/);
 assert.match(await page('/?q=Voxtral'),/Choose live caption/);
 assert.match(await page('/?topic=Inference&evidence=Documentation+%2B+paper'),/Serve models/);
 assert.match(await page('/?q=___doesnotexist'),/No matching records/);
 assert.match(await page('/?q=%3Cscript%3E'),/&lt;script&gt;/);
 assert.match(await page('/?topic=Retrieval&depth=Brief'),/When does rewriting/);
});
test('deep guides, dated evidence, benchmark rank and coverage map',async()=>{
 for(const [id,g] of Object.entries(research)){
  const html=await page('/topic/'+id);
  for(const v of ['id="decision"','id="measurements"','id="test"','id="gap"','Observed 2026-12-11'])assert.ok(html.includes(v),id);
  for(const m of g.measurements)assert.ok(html.includes(m.source.url.replaceAll('&','&amp;')),id);
 }
 const b=await page('/benchmarks?topic=Retrieval');
 assert.match(b,/Kimi K3.1 Pro/);assert.match(b,/60.92/);assert.doesNotMatch(b,/48.47%/);
 const c=await page('/coverage');assert.match(c,/Awaiting deep dive/);assert.match(c,/Decision matrix by task/);
 const r=await page('/releases');assert.match(r,/Voxtral Transcribe 2/);
});
test('responsive styles and keyboard access are present on homepage and topic',async()=>{
 for(const p of ['/','/topic/graph-rag']){
  const html=await page(p);
  for(const v of ['width=device-width','@media (max-width: 820px)','@media (max-width: 540px)','overflow-x: auto','Skip to content'])assert.ok(html.includes(v));
 }
});
test('unauthorized publisher denied and browser routes disallow writes',async()=>{
 const env=makeEnv();
 for(const headers of [{},{'oai-authenticated-user-id':'visitor','oai-authenticated-user-email':'visitor@example.org'},{'oai-authenticated-user-email':'owner@example.org'}]){
  assert.match((await publish({},env,headers)).error,/authorized owner/);
 }
 assert.equal(env.RADAR.objects.size,0);
 assert.equal((await request('/',env,{method:'POST'})).status,405);
});
test('legacy update, enriched update, dedup, stale, unsafe source and R2 compatibility',async()=>{
 const env=makeEnv();
 const old=await read('agents',env);
 const v1={...old,title:'Revised agent workflow record'};
 assert.equal((await publish(v1,env)).status,'saved');
 assert.equal((await publish(v1,env)).status,'unchanged');
 assert.deepEqual(await read('agents',env),v1);
 const rich={...v1,research:{...research.agents,headline:'Updated agent workflow research'}};
 assert.equal((await publish(rich,env)).status,'saved');
 assert.match(await page('/topic/agents',env),/Updated agent workflow research/);
 assert.match(await page('/?q=Updated+agent+workflow+research',env),/1 deep dives/);
 const legacy={...v1,title:'New brief from legacy automation'};
 assert.equal((await publish(legacy,env)).status,'saved');
 assert.equal((await read('agents',env)).research.headline,rich.research.headline);
 assert.match((await publish({...legacy,updated:'2024-01-01'},env)).error,/Stale review/);
 const invalid=structuredClone(rich);invalid.research.sections[0].sources[0].url='https://example.internal/private';
 assert.match((await publish(invalid,env)).error,/validation/);
 assert.match((await publish({...legacy,sources:[v1.sources[0],{...v1.sources[0],url:v1.sources[0].url+'#link'}]},env)).error,/validation/);
 env.RADAR.objects.set('dossiers/old-record.json',{etag:'legacy',body:JSON.stringify({...v1,id:'old-record',title:'Metadata-free stored record'})});
 assert.match(await page('/?q=Metadata-free+stored+record',env),/Metadata-free stored record/);
 assert.equal((await read('old-record',env)).id,'old-record');
});
test('conditional writes prevent two concurrent updates silently overwriting',async()=>{
 const env=makeEnv();const d=await read('agents');
 const first={...d,title:'First concurrent update'},second={...d,title:'Second concurrent update'};
 const result=await Promise.all([publish(first,env),publish(second,env)]);
 assert.equal(result.filter(r=>r.status==='saved').length,1);
 assert.equal(result.filter(r=>r.error?.includes('changed during publication')).length,1);
 const stored=await read('agents',env);
 assert.ok([first.title,second.title].includes(stored.title));
});
test('tool schema preserves original required fields and tool names',async()=>{
 const response=await request('/mcp',{}, {method:'POST',body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/list'})});
 const tools=(await response.json()).result.tools;
 assert.deepEqual(tools.map(t=>t.name),['list_radar_dossiers','read_radar_dossier','publish_radar_dossier','search_radar_knowledge','read_radar_knowledge','neighbors_radar_knowledge']);
 for(const name of ['search_radar_knowledge','read_radar_knowledge','neighbors_radar_knowledge'])assert.equal(tools.find(t=>t.name===name).annotations.readOnlyHint,true);
 const object=tools[2].inputSchema.properties.dossier;
 assert.deepEqual(object.required,['id','topic','title','need','baseline','limits','test','verdict','evidence','updated','sources']);assert.ok(!object.required.includes('research'));assert.ok(object.properties.research);
});
test('all six curated dossiers can be published through the optional extended schema',async()=>{
 const env=makeEnv();
 for(const [id,guide] of Object.entries(research)){
  const legacy=await read(id,env);
  const result=await publish({...legacy,research:guide},env);
  assert.equal(result.status,'saved',id+': '+JSON.stringify(result));
  assert.deepEqual((await read(id,env)).research,guide);
 }
 assert.equal(env.RADAR.objects.size,6);
 assert.equal((await call('list_radar_dossiers',{},env)).items.length,10);
 assert.match(await page('/?q=Iberian',env),/1 deep dives/);
});
test('atlas to lab and direct library access',async()=>{
 const world=await page('/');
 for(const [,url] of world.matchAll(/href="(\/field\/[a-z-]+)"/g))assert.match(await page(url),/class="row"/)
 assert.match(await page('/field/inference'),/Speculative decoding/)
 assert.match(await page('/topic/speculative-decoding'),/Derive the correction/)
 assert.match(await page('/library'),/id="query"/)
 assert.equal((await request('/islands.webp')).headers.get('Content-Type'),'image/webp')
})
test('world assets and destination journeys',async()=>{
 for(const route of ['/world.js','/three.js','/client.js']){
  const res=await request(route)
  assert.equal(res.headers.get('Content-Type'),'text/javascript')
  assert.ok((await res.text()).length>1000)
 }
 assert.match(await page('/field/inference'),/data-index="3"/)
 assert.match(await page('/topic/speculative-decoding'),/href="\/field\/inference"/)
 assert.match(await page('/topic/speculative-decoding'),/NEXT STOP/)
})
test('Every field has a live experiment and each reading branch resolves',async()=>{
 const library=await page('/library')
 const urls=[...library.matchAll(/href="(\/learn\/[a-z-]+)"/g)].map(m=>m[1])
 assert.ok(new Set(urls).size>=26)
 const script=await (await request('/client.js')).text()
 for(const path of urls){
 const text=await page(path)
 const key=text.match(/data-calc="([a-z]+)"/)[1]
 assert.ok(script.includes(key+':()=>'),path)
 assert.match(text,/Design a test/)
 for(const [,u] of text.matchAll(/href="(\/(?:learn|topic|field)\/[a-z-]+)"/g))assert.equal((await request(u)).status,200,u)
 }
 for(const path of ['/','/applied','/systems']){
 const text=await page(path)
 assert.equal([...text.matchAll(/class="exhibit"/g)].length,6)
 assert.equal([...text.matchAll(/class="isle"/g)].length,6)
 }
})
test('All learning paths stay connected across reference articles and lessons',async()=>{
 const index=await page('/paths')
 const paths=[...index.matchAll(/href="(\/path\/[^"]+)"/g)]
 assert.ok(paths.length>=6)
 for(const [,url] of paths){
  const journey=await page(url)
  const steps=[...journey.matchAll(/href="(\/[^"]+\?path=[^"]+)"/g)]
  assert.ok(steps.length>=4)
  for(const [,step] of steps)assert.match(await page(step),/class="pathNav"/)
 }
})
test('Exercises and diagrams stay finite through each slider range',async()=>{
 const client=await (await request('/client.js')).text()
 const start=client.indexOf('function diagram('),end=client.indexOf('const player=')
 const wire=new Function('sessionStorage',client.slice(start,end)+'\n'+client.slice(client.indexOf('function wireLesson('))+'\nreturn wireLesson')({getItem:()=>null,setItem:()=>{}})
 const catalog=await page('/library')
 for(const [,path] of catalog.matchAll(/href="(\/learn\/[a-z-]+)"/g)){
  const text=await page(path)
  const [,kind,lo,hi,init]=text.match(/data-calc="([a-z]+)"[\s\S]*?min="(-?\d+)" max="(-?\d+)" value="(-?\d+)"/)
  const elements={'input':{value:init},output:{},strong:{},'.measure':{}}
  const fixture={dataset:{calc:kind},querySelector:k=>k==='.dial'?fixture:elements[k],querySelectorAll:()=>[]}
  wire(fixture)
  for(const v of [+lo,+init,+hi]){
   elements.input.value=v;elements.input.oninput()
   assert.match(elements['.measure'].innerHTML,/svg role="img"/,path)
   assert.doesNotMatch(elements.strong.textContent+elements['.measure'].innerHTML,/NaN|undefined|Infinity/,path)
  }
  if(kind==='roi'){elements.input.value=72;elements.input.oninput();assert.match(elements.strong.textContent,/Break-even/)}
 }
})
test('Narrated guide serves normal, partial and unsatisfiable requests',async()=>{
 const url='/voice/economics.webm'
 const audio=await request(url)
 assert.equal(audio.status,200);assert.equal(audio.headers.get('Content-Type'),'audio/webm')
 const file=new Uint8Array(await audio.arrayBuffer())
 const chunk=await request(url,{}, {headers:{Range:'bytes=0-63'}})
 assert.equal(chunk.status,206)
 assert.deepEqual(new Uint8Array(await chunk.arrayBuffer()),file.slice(0,64))
 assert.equal((await request(url,{}, {headers:{Range:'bytes=9999999-'}})).status,416)
 assert.equal((await request('/voice/fake.webm')).status,404)
})
test('Bundled site initializes on a plain article-independent page',async()=>{
 const client=await (await request('/client.js')).text()
 const theme={}
 const document={documentElement:{style:{setProperty(){}},classList:{toggle(){}}},querySelector:k=>k==='#theme'?theme:null,querySelectorAll:()=>[],getElementById:()=>({})}
 new Function('window','document','localStorage','history','location','scrollTo',client)({},document,{}, {},{pathname:'/method'},()=>{})
 assert.equal(typeof theme.onclick,'function')
})

test('Every topic has two self-test questions with explanations and evidence',async()=>{
 const library=await page('/library')
 const urls=new Set([...library.matchAll(/href="(\/(?:learn|topic)\/[a-z0-9-]+)"/g)].map(m=>m[1]))
 assert.ok(urls.size>=30)
 for(const path of urls){
 const html=await page(path)
 assert.match(html,/href="#quiz"/)
 const quiz=html.split('id="quiz"')[1].split('</section>')[0]
 assert.doesNotMatch(quiz,/undefined|Which baseline does this review recommend/)
 const questions=quiz.match(/<fieldset[^]*?<\/fieldset>/g)
 assert.equal(questions.length,2,path)
 for(const q of questions){
 assert.equal(q.match(/<button type="button">[^<]+/g).length,2)
 assert.match(q,/<strong><\/strong><div>[^<]+<\/div><div>[^<]+<\/div>/)
 assert.match(q,/href="https:\/\//)
 assert.ok(html.includes('id="'+q.match(/href="#([^"]+)"/)[1]+'"'),path)
 }
 }
})

test('Systems islands resolve, expose distinct labs and connect to their sources',async()=>{
 const world=await page('/systems')
 assert.doesNotMatch(world,/2D map|id="mode"|islands\.webp/)
 assert.equal(world.match(/class="beacon"/g).length,7)
 for(const [field,id] of Object.entries({voice:'frames',index:'fusion',routing:'capacity',edge:'kv',serving:'queues',audit:'calibration'})){
  const island=await page('/field/'+field)
  assert.match(island,/data-home="\/systems"/)
  assert.ok(island.includes('href="/learn/'+id+'"'))
  const lesson=await page('/learn/'+id)
  assert.match(lesson,/<pre><code>/)
  assert.ok(lesson.includes('href="/field/'+field+'"'))
  assert.ok(lesson.includes('data-calc="'+id+'"'))
  assert.ok(new Set([...lesson.matchAll(/href="(https:[^"]+)"/g)].map(m=>m[1])).size>=2)
 }
})
test('Quiz-only updates persist, validate references and survive old publishers',async()=>{
 const env=makeEnv(),base=await read('agents',env)
 const quiz=base.sources.slice(0,2).map((s,i)=>({
  prompt:'Test prompt '+i,answer:'Supported',why:'Reason for the correct choice',
  distractor:'Unsupported',correction:'Explain the misconception',source:s.url
 }))
 const send=q=>publish({...base,quiz:q},env)
 for(const patch of [{source:'https://example.org/absent'},{answer:' unsupported '},{why:quiz[0].correction},{prompt:quiz[1].prompt},{prompt:'<script>'}]){
  assert.match((await send([{...quiz[0],...patch},quiz[1]])).error,/Quiz/)
 }
 assert.match((await send(quiz.slice(0,1))).error,/Quiz/)
 assert.equal((await send(quiz)).status,'saved')
 const rendered=await page('/topic/agents',env)
 assert.match(rendered,/Test prompt 0/)
 assert.match(rendered,/Explain the misconception/)
 assert.equal((await publish({...base,title:'Revised agent orchestration brief'},env)).status,'saved')
 assert.deepEqual((await read('agents',env)).quiz,quiz)
})
test('All bundled dossiers and the two live-only topics have lab implementations',async()=>{
 for(const [,path] of (await page('/library')).matchAll(/href="(\/topic\/[a-z0-9-]+)"/g)){
  assert.match(await page(path),/class="lab"/,path)
 }
 const script=await (await request('/client.js')).text()
 const lab=new Function('all',script.slice(script.indexOf('function lab('),script.indexOf('function journey('))+';return lab')
 for(const [id,values,expected] of [['quantization',[7,4],'3.5 GB'],['training-optimizers',[1000,140,30],'170.0 seconds'],['astra-6-3',[90,2],'180 sampled frames']]){
  const fields={strong:{},p:{}}
  lab(()=>values.map(value=>({value,previousElementSibling:{}})))({dataset:{lab:id},querySelector:k=>fields[k]})
  assert.equal(fields.strong.textContent,expected)
 }
})
test('Each quiz trail has seven ground couriers and three airship dispatches with lesson links',async()=>{
 const names=new Set()
 for(const path of ['/','/applied','/systems']){
  const html=await page(path)
  assert.match(html,/id="hunt" aria-pressed="false"/)
  assert.match(html,/id="catchQuiz"/)
  assert.equal(html.match(/class="beacon air" hidden/g).length,3)
  const cards=[...html.matchAll(/<section hidden data-answer="[01]"><small>[^<]+<\/small><h2>([^<]+)<\/h2>[^]*?class="explain">([^<]+)<p><a href="(\/learn\/[a-z-]+)"/g)]
  assert.equal(cards.length,10)
  for(const [,title,why,href] of cards){
   assert.ok(!names.has(title),title)
   names.add(title)
   assert.ok(why.length>25)
   assert.equal((await request(href)).status,200,href)
  }
 }
})

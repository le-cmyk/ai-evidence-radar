import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
const base='https://radar.example';
const request=(path,env={},opts={})=>worker.fetch(new Request(base+path,opts),env);
async function mcp(name,args={},env={}){const r=await request('/mcp',env,{method:'POST',body:JSON.stringify({jsonrpc:'2.0',id:7,method:'tools/call',params:{name,arguments:args}})});assert.equal(r.status,200);return (await r.json()).result;}
test('exact dossier lookup, real source URLs, and typed graph links',async()=>{
 const r=await mcp('search_radar_knowledge',{query:'graph-rag',kind:'dossier'});assert.equal(r.structuredContent.results[0].id,'dossier:graph-rag');assert.deepEqual(JSON.parse(r.content[0].text),r.structuredContent);
 const d=(await mcp('read_radar_knowledge',{id:'dossier:graph-rag'})).structuredContent;assert.ok(d.node.citations.length>=2);assert.ok(d.node.limitations);
 const g=(await mcp('neighbors_radar_knowledge',{id:'dossier:graph-rag',depth:2,limit:12})).structuredContent;assert.ok(g.nodes.length<=13);assert.ok(g.edges.every(e=>g.nodes.some(n=>n.id===e.from)&&g.nodes.some(n=>n.id===e.to)));
 assert.ok(g.edges.some(e=>e.type==='contains'));assert.ok(g.edges.some(e=>e.type==='cites'));
});
test('lesson illustrative calculation and stable public topic route',async()=>{
 const q=(await mcp('search_radar_knowledge',{query:'attention',kind:'lesson'})).structuredContent;assert.equal(q.results[0].id,'lesson:attention');
 const g=(await mcp('neighbors_radar_knowledge',{id:'lesson:attention',edge_types:['contains']})).structuredContent;
 const c=g.nodes.find(n=>n.kind==='calculation');assert.ok(c);const x=(await mcp('read_radar_knowledge',{id:c.id})).structuredContent;assert.match(x.node.scope,/not empirical/);
 assert.equal((await request('/learn/attention')).status,200);assert.equal((await request('/topic/graph-rag')).status,200);
});
test('bounds, unknowns, legacy API and human HTML',async()=>{
 for(const args of [{query:'x'.repeat(301)},{query:''},{query:'a',limit:21},{query:'a',nonsense:true}])assert.equal((await mcp('search_radar_knowledge',args)).isError,true);
 assert.equal((await mcp('neighbors_radar_knowledge',{id:'dossier:agents',depth:3})).isError,true);
 assert.equal((await mcp('read_radar_knowledge',{id:'dossier:notfound'})).structuredContent.status,'not_found');
 assert.equal((await request('/api/knowledge/read?id=dossier%3Anotfound')).status,404);
 assert.equal((await request('/api/knowledge/search?query=graph-rag')).status,200);
 const page=await request('/knowledge?query=%3Cscript%3E');assert.equal(page.status,200);assert.match(await page.text(),/&lt;script&gt;/);
 assert.equal((await mcp('list_radar_dossiers')).content[0].type,'text');
 const unauth=await mcp('publish_radar_dossier',{});assert.equal(unauth.isError,true);
});
test('metadata-only hosted brief fetched in full; private history and extra citations omitted',async()=>{
 const record={id:'test-brief',topic:'Retrieval',title:'Unusual exact phrase YTR900',need:'Unique payload with enough useful detail',baseline:'Baseline text',limits:'Important limit',test:'Proposed test',verdict:'Test',evidence:'Documentation',updated:'2026-12-30',sources:[{title:'Original',url:'https://example.org/research#table',private_extra:'never expose'}],_history:['never expose']};
 const env={RADAR:{async list(){return {objects:[{key:'dossiers/test-brief.json',customMetadata:{id:'test-brief',title:record.title,hasResearch:'0'}}],truncated:false}},async get(key){return key==='dossiers/test-brief.json'?{json:async()=>record}:null}}};
 const q=(await mcp('search_radar_knowledge',{query:'YTR900',kind:'dossier'},env)).structuredContent;assert.equal(q.results[0].id,'dossier:test-brief');
 const d=(await mcp('read_radar_knowledge',{id:'dossier:test-brief'},env)).structuredContent;assert.equal(d.node.citations[0].url,'https://example.org/research#table');assert.ok(!JSON.stringify(d).includes('never expose'));
 record.need='revised evidence';const revised=(await mcp('read_radar_knowledge',{id:'dossier:test-brief'},env)).structuredContent;assert.notEqual(revised.node.revision_fingerprint,d.node.revision_fingerprint);
});
test('invalid public queries do not read storage and long excerpts expose the match',async()=>{
 let reads=0;
 const record={id:'late-metric',topic:'Retrieval',title:'Long record',need:'A'.repeat(650)+' UniqueMetric 56.7 and explicit caveat',baseline:'Baseline',limits:'Limit',test:'Proposed',verdict:'Test',evidence:'Original research',updated:'2026-12-30',sources:[]};
 const env={RADAR:{async list(){reads++;return {objects:[{key:'dossiers/late-metric.json',customMetadata:{id:'late-metric',title:record.title}}],truncated:false}},async get(k){reads++;return k==='dossiers/late-metric.json'?{json:async()=>record}:null}}};
 for(const [name,args] of [['search_radar_knowledge',{query:'x'.repeat(301)}],['read_radar_knowledge',{id:''}],['neighbors_radar_knowledge',{id:'dossier:late-metric',depth:3}]])assert.equal((await mcp(name,args,env)).isError,true);
 assert.equal(reads,0);
 const x=(await mcp('search_radar_knowledge',{query:'UniqueMetric 56.7',kind:'dossier'},env)).structuredContent.results[0];
 assert.equal(x.id,'dossier:late-metric');assert.match(x.excerpt,/UniqueMetric 56.7/);assert.equal(x.excerpt_truncated,true);assert.ok(x.excerpt_offset>0);
});

test('knowledge search is discoverable from the main world and library',async()=>{for(const path of ['/','/library','/topic/graph-rag','/learn/attention'])assert.match(await (await request(path)).text(),/href="\/knowledge"/);});

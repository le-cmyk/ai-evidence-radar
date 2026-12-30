// Derived public knowledge graph. No writes, external requests or generated assertions.
const KG_VERSION='1.0.0';
const kgTypes=['dossier','lesson','topic','source','section','measurement','limitation','test','explanation','calculation'];
const kgEdges=['belongs_to','cites','contains','next_lesson'];
const kgTokenize=s=>String(s??'').normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+(?:[.\-][\p{L}\p{N}]+)*/gu)||[];
const kgText=(x)=>typeof x==='string'?x:'';
const kgLex=(a,b)=>a<b?-1:a>b?1:0;
const kgKey=(x)=>encodeURIComponent(String(x));
const kgFingerprint=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.codePointAt(0),16777619);return (h>>>0).toString(16).padStart(8,'0')};
const kgSourceID=s=>'source:'+kgFingerprint(s.url+'\n'+(s.edition||'unspecified'))+kgFingerprint((s.edition||'unspecified')+'\n'+s.url);
const kgCitation=s=>({title:kgText(s.title),url:kgText(s.url),type:kgText(s.type)||null,edition:kgText(s.edition)||null,observed:kgText(s.observed)||null});
function kgSafeSource(s){try{return typeof s?.url==='string'&&s.url.length<=800&&new URL(s.url).protocol==='https:'&&!new URL(s.url).username&&!new URL(s.url).password&&!new URL(s.url).port&&!new URL(s.url).searchParams.has('token')&&!new URL(s.url).searchParams.has('key')&&typeof s.title==='string'}catch{return false}}
function kgBuild(records,lessonRecords=[],fallback={},fields=[]){
 const nodes=new Map(),edges=new Map();
 const put=n=>{nodes.set(n.id,n);return n.id};
 const edge=(from,to,type)=>{if(from===to||!nodes.has(from)||!nodes.has(to))return;const key=JSON.stringify([from,to,type]);edges.set(key,{from,to,type})};
 const topic=t=>{const id='topic:'+kgKey(t);if(!nodes.has(id))put({id,kind:'topic',title:t});return id};
 const cite=(node,source)=>{if(!kgSafeSource(source))return;const c=kgCitation(source),id=kgSourceID(c);const old=nodes.get(id);if(old&&(old.url!==c.url||old.edition!==c.edition))throw new Error('source ID collision');if(!old)put({id,kind:'source',title:c.title,url:c.url,edition:c.edition,citation_type:c.type,observations:c.observed?[c.observed]:[]});else if(c.observed&&!old.observations.includes(c.observed))old.observations.push(c.observed);edge(node,id,'cites');return c};
 const evidence=(parent,kind,key,title,body,extra={},sources=[])=>{
  const base=parent+':'+kind+':'+kgFingerprint(key);let id=base;for(let i=2;nodes.has(id);i++)id=base+':'+i;put({id,kind,title:kgText(title),text:kgText(body),record_id:parent,...extra,revision_fingerprint:kgFingerprint(JSON.stringify([title,body,extra,sources.map(kgCitation)])),citations:[]});edge(parent,id,'contains');
  for(const source of sources){const c=cite(id,source);if(c)nodes.get(id).citations.push(c)}
  return id;
 };
 for(const d of [...records].sort((a,b)=>kgLex(a.id,b.id))){
  if(!d||typeof d.id!=='string'||typeof d.title!=='string')continue;
  const id='dossier:'+d.id,r=d.research||(Object.hasOwn(fallback,d.id)?fallback[d.id]:null),sources=Array.isArray(d.sources)?d.sources:[];
  const meta={revision_fingerprint:kgFingerprint(JSON.stringify([d.title,d.need,d.baseline,d.limits,d.test,d.verdict,d.evidence,d.updated,sources.map(kgCitation),r?{headline:r.headline,reviewed:r.reviewed,summary:r.summary,sections:(r.sections||[]).map(x=>[x.heading,x.body,(x.sources||[]).map(kgCitation)]),measurements:(r.measurements||[]).map(x=>[x.setting,x.metric,x.baseline,x.challenger,x.source?kgCitation(x.source):null]),test:r.test,gap:r.gap}:null])),topic:kgText(d.topic),reviewed:kgText(d.updated),verdict:kgText(d.verdict),evidence_type:kgText(d.evidence),url:'/topic/'+d.id};
  put({id,kind:'dossier',title:d.title,text:[d.need,d.baseline,d.limits,d.test].filter(Boolean).join('\n'),...meta,need:kgText(d.need),baseline:kgText(d.baseline),limitations:kgText(d.limits),test:kgText(d.test),research_reviewed:kgText(r?.reviewed)||null,citations:[]});
  if(meta.topic)edge(id,topic(meta.topic),'belongs_to');
  for(const s of sources){const c=cite(id,s);if(c)nodes.get(id).citations.push(c)}
  if(d.limits)evidence(id,'limitation','editorial','Editorial limitations',d.limits,{...meta,scope:'dossier-level citations, not claim-level proof'},sources);
  if(d.test)evidence(id,'test','editorial','Falsifiable test',d.test,{...meta,scope:'proposed evaluation, not measured result'},sources);
  const rd={...meta,reviewed:kgText(r?.reviewed)||meta.reviewed,research_origin:d.research?'hosted-or-seed':'bundled-fallback'};
  for(const [i,s] of (r?.sections||[]).entries()) evidence(id,'section',s.heading,s.heading,s.body,{...rd,scope:'authored section; not an atomic assertion'},s.sources||[]);
  for(const [i,m] of (r?.measurements||[]).entries()) evidence(id,'measurement',m.setting+'|'+m.metric,m.metric,[m.setting,m.metric,m.baseline,m.challenger].join('\n'),{...rd,setting:kgText(m.setting),metric:kgText(m.metric),baseline:kgText(m.baseline),challenger:kgText(m.challenger),scope:'reported comparison; inspect original source and setting',limitations:kgText(d.limits)},m.source?[m.source]:[]);
  if(r?.gap)evidence(id,'limitation','research','Research gap',r.gap,{...rd,scope:'open evidence gap'},[]);
  if(r?.test)evidence(id,'test','research','Research test',r.test,{...rd,scope:'proposed evaluation, not measured result'},[]);
 }
 for(const l of [...lessonRecords].sort((a,b)=>kgLex(a.id,b.id))){
  if(!l?.id||!l.name)continue;
  const id='lesson:'+l.id,topics=typeof fields[l.island]?.[1]==='string'?fields[l.island][1].split('|'):[],ls=[{title:l.source,url:l.url},{title:l.source2,url:l.url2}],meta={url:'/learn/'+l.id,topics,scope:'educational material; illustrative, not measured results'};
  put({id,kind:'lesson',title:l.name,text:[l.title,l.need,l.math,l.example,l.test].filter(Boolean).join('\n'),...meta,citations:[]});
  for(const t of topics)edge(id,topic(t),'belongs_to');
  for(const s of ls){const c=cite(id,s);if(c)nodes.get(id).citations.push(c)}
  if(l.need||l.math)evidence(id,'explanation','concept','Concept and mechanism',[l.need,l.math].filter(Boolean).join('\n'),meta,ls);
  if(l.example)evidence(id,'calculation','example','Illustrative calculation',l.example,{...meta,scope:'illustrative calculation, not empirical evidence'},ls);
  if(l.test)evidence(id,'test','lesson','Suggested experiment',l.test,{...meta,scope:'proposed experiment, not empirical evidence'},ls);
 }
 for(const l of lessonRecords){const target=nodes.has('lesson:'+l.next)?'lesson:'+l.next:nodes.has('dossier:'+l.next)?'dossier:'+l.next:null;if(target)edge('lesson:'+l.id,target,'next_lesson')}
 for(const n of nodes.values())if(n.observations)n.observations.sort();
 return {nodes,dossier_count:records.length,lesson_count:lessonRecords.length,edges:[...edges.values()].sort((a,b)=>kgLex(JSON.stringify(a),JSON.stringify(b)))};
}
function kgCompact(n,chars=650){
 const {text,...rest}=n;const full=typeof text==='string'?text:'';
 return {...rest,...(full?{excerpt:full.slice(0,chars),excerpt_truncated:full.length>chars}: {})};
}
function kgError(error){return {ok:false,schema_version:KG_VERSION,error}}
function kgResult(g,body){return {ok:true,schema_version:KG_VERSION,coverage:{nodes:g.nodes.size,edges:g.edges.length,dossiers:g.dossier_count,lessons:g.lesson_count},...body}}
function kgExcerpt(text,terms){
 const full=kgText(text),lower=full.normalize('NFKC').toLowerCase();if(full.length<=500)return {excerpt:full,excerpt_truncated:false};
 const positions=terms.map(t=>lower.indexOf(t)).filter(i=>i>=0);
 let start=0,best=-1;for(const p of [0,...positions.map(i=>Math.max(0,i-100))]){const count=positions.filter(i=>i>=p&&i<p+450).length;if(count>best){best=count;start=p}}
 start=Math.min(start,Math.max(0,full.length-500));return {excerpt:full.slice(start,start+500),excerpt_truncated:true,excerpt_offset:start};
}
function kgSearch(g,args={}){
 const q=typeof args.query==='string'?args.query.trim():'';
 if(!q||q.length>300)return kgError('query must be 1–300 characters');
 if(args.kind!==undefined&&!kgTypes.includes(args.kind))return kgError('unknown kind');
 if(args.topic!==undefined&&(typeof args.topic!=='string'||args.topic.length>100))return kgError('invalid topic');
 if(args.limit!==undefined&&(!Number.isInteger(args.limit)||args.limit<1||args.limit>20))return kgError('limit must be 1–20');
 const terms=[...new Set(kgTokenize(q))],normalized=q.normalize('NFKC').toLowerCase();
 if(!terms.length)return kgError('query must contain searchable terms');
 const limit=args.limit??8,scored=[];
 for(const n of g.nodes.values()){
  if(args.kind&&n.kind!==args.kind)continue;
  if(args.topic&&n.topic!==args.topic&&!n.topics?.includes(args.topic))continue;
  const title=n.title.toLowerCase(),nid=n.id.toLowerCase(),tt=new Set(kgTokenize(n.title+' '+n.id)),body=new Set(kgTokenize([n.text,n.url,n.evidence_type,n.scope,n.setting,n.epoch].join(' ')));
  let score=0,matched=0;
  for(const t of terms){if(tt.has(t)){score+=5;matched++}else if(body.has(t)){score+=1;matched++}}
  if(!matched)continue;
  const exact=nid===normalized||nid.split(':').slice(1).join(':')===normalized||title===normalized;
  if(exact)score+=100;
  else if(title.includes(normalized))score+=10;
  score*=matched/terms.length;
  scored.push({n,score,matched});
 }
 scored.sort((a,b)=>b.score-a.score||kgLex(a.n.id,b.n.id));
 const matches=scored.slice(0,limit).map(x=>({id:x.n.id,kind:x.n.kind,title:x.n.title,record_id:x.n.record_id||null,url:x.n.url||null,topic:x.n.topic||null,reviewed:x.n.reviewed||null,scope:x.n.scope||null,evidence_type:x.n.evidence_type||null,score:+x.score.toFixed(3),matched_terms:x.matched,query_terms:terms.length,...kgExcerpt(x.n.text,terms),citations:(x.n.citations||[]).map(s=>({url:s.url,edition:s.edition,observed:s.observed})).slice(0,4)}));
 return kgResult(g,{method:'exact-weighted-lexical',status:matches.length?'matches':'no_match',total_matches:scored.length,truncated:scored.length>limit,results:matches,notice:'Relevance is not proof. Inspect the node, source and limitations.'});
}
function kgRead(g,args={}){
 if(typeof args.id!=='string'||!args.id.trim()||args.id.length>2048)return kgError('invalid node id');
 const n=g.nodes.get(args.id);
 return n?kgResult(g,{status:'found',node:n}):kgResult(g,{status:'not_found',node:null});
}
function kgNeighbors(g,args={}){
 if(typeof args.id!=='string'||!args.id.trim()||args.id.length>2048)return kgError('invalid node id');
 const depth=args.depth??1,limit=args.limit??16;
 if(!Number.isInteger(depth)||depth<1||depth>2||!Number.isInteger(limit)||limit<1||limit>24)return kgError('depth 1–2 and limit 1–24 required');
 if(args.edge_types!==undefined&&(!Array.isArray(args.edge_types)||args.edge_types.length>kgEdges.length||args.edge_types.some(t=>!kgEdges.includes(t))))return kgError('invalid edge_types');
 if(!g.nodes.has(args.id))return kgResult(g,{status:'not_found',nodes:[],edges:[]});
 const selected=new Set([args.id]);let frontier=[args.id],truncated=false;const found=[];
 for(let i=0;i<depth;i++){
  const next=[];
  for(const e of [...g.edges].sort((a,b)=>((a.type==='cites'?0:a.type==='contains'?1:2)-(b.type==='cites'?0:b.type==='contains'?1:2))||kgLex(JSON.stringify(a),JSON.stringify(b)))){if(args.edge_types&&!args.edge_types.includes(e.type))continue;
   const other=frontier.includes(e.from)?e.to:frontier.includes(e.to)?e.from:null;if(!other)continue;
   if(!selected.has(other)){if(selected.size>=limit+1){truncated=true;continue}selected.add(other);next.push(other)}
   if(!found.includes(e))found.push(e)
  }frontier=next;if(!frontier.length)break;
 }
 return kgResult(g,{status:'found',root:args.id,depth,truncated:truncated||found.length>48,nodes:[...selected].map(id=>{const n=g.nodes.get(id);return {id:n.id,kind:n.kind,title:n.title,url:n.url||null,record_id:n.record_id||null,scope:n.scope||null,reviewed:n.reviewed||null}}),edges:found.slice(0,48),notice:'Edges are structural, citation, or navigation relationships; none imply causal or comparative proof.'});
}
const kgToolSpecs=[
 {name:'search_radar_knowledge',description:'Search public evidence by exact identifiers and lexical terms; results are candidate evidence, not answers.',inputSchema:{type:'object',additionalProperties:false,required:['query'],properties:{query:{type:'string',minLength:1,maxLength:300},kind:{type:'string',enum:kgTypes},topic:{type:'string',maxLength:100},limit:{type:'integer',minimum:1,maximum:20}}},annotations:{readOnlyHint:true}},
 {name:'read_radar_knowledge',description:'Read a public evidence graph node, including original metadata, scope and citations.',inputSchema:{type:'object',additionalProperties:false,required:['id'],properties:{id:{type:'string',minLength:1,maxLength:2048}}},annotations:{readOnlyHint:true}},
 {name:'neighbors_radar_knowledge',description:'Traverse structural, citation and navigation relationships up to two hops, not causal proof.',inputSchema:{type:'object',additionalProperties:false,required:['id'],properties:{id:{type:'string',minLength:1,maxLength:2048},depth:{type:'integer',minimum:1,maximum:2},limit:{type:'integer',minimum:1,maximum:24},edge_types:{type:'array',maxItems:4,items:{type:'string',enum:kgEdges}}}},annotations:{readOnlyHint:true}}
];
async function kgLive(env){
 const ids=[...new Set((await index(env)).map(x=>x.id))],records=[];if(ids.length>200)throw new Error('Catalog exceeds graph scan budget');
 for(let i=0;i<ids.length;i+=6)records.push(...await Promise.all(ids.slice(i,i+6).map(id=>dossier(env,id))));
 if(records.some((r,i)=>!r||r.id!==ids[i]))throw new Error('public record changed or could not be read');
 return kgBuild(records,lessons,research,fields);
}
async function kgCall(name,args,env){
 const spec=kgToolSpecs.find(t=>t.name===name);
 if(!spec||!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).some(k=>!Object.hasOwn(spec.inputSchema.properties,k)))return kgError('unknown or invalid arguments');
 // Validate without expensive storage reads, including on malformed public requests.
 const empty={nodes:new Map(),edges:[],dossier_count:0,lesson_count:0};
 const checked=name==='search_radar_knowledge'?kgSearch(empty,args):name==='read_radar_knowledge'?kgRead(empty,args):kgNeighbors(empty,args);
 if(!checked.ok)return checked;
 const g=await kgLive(env);
 return name==='search_radar_knowledge'?kgSearch(g,args):name==='read_radar_knowledge'?kgRead(g,args):kgNeighbors(g,args);
}

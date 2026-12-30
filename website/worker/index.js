import {renderView} from './views.mjs';
import {research} from './research.mjs';
const seed = [
  {
    "id": "agents",
    "topic": "Agent systems",
    "title": "When should an agent compose its own tool calls?",
    "need": "MCP defines how clients discover and call tools. Code Mode changes where orchestration happens; it is not a new transport.",
    "baseline": "Keep direct parallel calls for independent requests. Test one programmable call when later arguments depend on earlier results; start with a deterministic composite endpoint if the sequence is stable.",
    "limits": "Measure model turns, client–server round trips, downstream calls, wall time and success separately. Server-side composition may remove round trips; host-side composition can still issue every MCP call. Check citations and artifacts survive the new path.",
    "test": "Benchmark three paths on the same workflows: parallel direct, fixed composite and Code Mode. Use a held-out workload with errors, deadlines, and mixed dependencies; use the plain workflow if end-to-end success or tail latency regresses.",
    "verdict": "Test",
    "sources": [
      {
        "title": "MCP specification",
        "url": "https://modelcontextprotocol.io/specification"
      },
      {
        "title": "FastMCP Code Mode",
        "url": "https://gofastmcp.com/servers/transforms/code-mode"
      }
    ],
    "evidence": "Original research",
    "updated": "2026-12-11"
  },
  {
    "id": "retrieval",
    "topic": "Retrieval",
    "title": "When does rewriting a query actually help?",
    "need": "Semantic retrieval can fail when a question implies evidence without naming it. Rewrite, search, then rerank as separate stages so their effects stay visible.",
    "baseline": "Start with lexical+dense retrieval and a strong reranker. For complex reasoning questions, test one rewrite alongside the original, not as its replacement.",
    "limits": "ReasonIR-8B on BRIGHT reported 24.4 nDCG@10 with original queries, 29.9 with reformulation and 36.9 after reranking. These are historical settings, not a current ranking or an end-answer accuracy measurement.",
    "test": "Log candidate recall, ranking and grounded answer accuracy separately. Compare the same corpus and candidate budget. Slice questions where literal identifiers or recent terms are rewritten away.",
    "verdict": "Test",
    "sources": [
      {
        "title": "ReasonIR paper",
        "url": "https://arxiv.org/abs/2504.20595"
      },
      {
        "title": "BRIGHT benchmark",
        "url": "https://brightbenchmark.github.io/"
      }
    ],
    "evidence": "Original research",
    "updated": "2026-12-11"
  },
  {
    "id": "graph-rag",
    "topic": "Retrieval",
    "title": "GraphRAG vs ordinary search",
    "need": "GraphRAG builds entities, relationships or communities to help synthesize across a corpus rather than only return a list of matching passages.",
    "baseline": "For a fact lookup, use hybrid retrieval with citations. For corpus-wide themes, compare community summaries to map-reduce over retrieved chunks under an equal context budget.",
    "limits": "Graph building adds indexing and refresh cost. Graph edges can bake in extraction errors, and a plausible community summary is not a substitute for auditable supporting passages.",
    "test": "Use two suites: lookup questions with exact supporting passages and global questions spanning documents. Stress updates by editing a fact and measuring how long the old answer survives.",
    "verdict": "Test",
    "sources": [
      {
        "title": "Microsoft GraphRAG research",
        "url": "https://www.microsoft.com/en-us/research/project/graphrag/"
      },
      {
        "title": "Original GraphRAG paper",
        "url": "https://arxiv.org/abs/2404.16130"
      }
    ],
    "evidence": "Original research",
    "updated": "2026-12-11"
  },
  {
    "id": "speculative-decoding",
    "topic": "Inference",
    "title": "When drafting tokens makes serving faster",
    "need": "A smaller predictor proposes multiple tokens that the target model verifies together. The gain depends on accepted depth and the extra work the device can absorb.",
    "baseline": "Always include an optimized no-speculation baseline. Compare a profiled fixed table and an adaptive draft length under identical arrivals, hardware, cache policy and model weights.",
    "limits": "CurveK v1: on the paper’s A100 / LLaMA-3.1-8B / EAGLE-3 mixed trace, the maximum rate with at least 90% tight-target attainment rose from 7.5 to 10 requests/s, tying BanditSpec. With looser targets both vanilla and CurveK reached 12. This is not a production replication.",
    "test": "Choose by valid requests per GPU-hour that meet both first-token and output-token latency limits. If a method wins on tokens/s but falls short after a burst, retain the no-speculation fallback.",
    "verdict": "Test",
    "sources": [
      {
        "title": "CurveK paper, Tables 2–3",
        "url": "https://arxiv.org/html/2612.05252v1"
      },
      {
        "title": "TableTune v2",
        "url": "https://arxiv.org/abs/2610.38968"
      }
    ],
    "evidence": "Original research",
    "updated": "2026-12-11"
  },
  {
    "id": "prefix-cache",
    "topic": "Inference",
    "title": "What a prefix cache can and cannot speed up",
    "need": "A prefix cache reuses attention state for matching input tokens across requests. It avoids prefill; it does not speed the generation of new tokens by itself.",
    "baseline": "Measure cold and warm runs separately. Put stable shared material before request-specific content, and keep isolation and retention appropriate to the workload.",
    "limits": "A high hit rate measured by requests can hide short hits that save little compute. Long but rarely reused prefixes may occupy memory needed for other active sequences.",
    "test": "Report reused input tokens, time to first token, inter-token latency, and goodput under the same arrival trace. Vary prefix length and repetition, not just the number of users.",
    "verdict": "Use when applicable",
    "sources": [
      {
        "title": "vLLM automatic prefix caching",
        "url": "https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/"
      },
      {
        "title": "PagedAttention paper",
        "url": "https://arxiv.org/abs/2309.06180"
      }
    ],
    "evidence": "Documentation + paper",
    "updated": "2026-12-11"
  },
  {
    "id": "lora",
    "topic": "Fine-tuning",
    "title": "When adapters beat a larger fine-tuning budget",
    "need": "LoRA freezes a base weight matrix and trains a low-rank update. QLoRA stores frozen weights in 4-bit form and backpropagates into higher-precision trainable adapters.",
    "baseline": "Compare prompting, retrieval, LoRA and full tuning at matched data and evaluation. Use retrieval for changing facts; use tuning when behavior or format must change repeatedly.",
    "limits": "The QLoRA paper demonstrated tuning a 65B model on a single 48 GB GPU. It does not show parity for every task. Rank, target layers, activation memory, data quality and regression tolerance matter.",
    "test": "Sweep rank and target layers with held-out domains. Measure quality, peak memory, tokens trained and hours. Include a baseline with no fine-tuning and a repeat across seeds if differences are small.",
    "verdict": "Test",
    "sources": [
      {
        "title": "LoRA paper",
        "url": "https://arxiv.org/abs/2106.09685"
      },
      {
        "title": "QLoRA paper",
        "url": "https://arxiv.org/abs/2305.14314"
      }
    ],
    "evidence": "Original research",
    "updated": "2026-12-11"
  },
  {
    "id": "live-asr",
    "topic": "Audio & video",
    "title": "The first caption is not the first stable word",
    "need": "Live ASR emits provisional text that can be revised. Stable-word latency captures how soon a reader sees words that will survive to the final transcript.",
    "baseline": "Compare native streaming and chunked offline-capable ASR. Keep the same acoustic inputs, endpoints, language mix and revision rules.",
    "limits": "Whisper-Streaming reported 3.3 s latency in its long-form setting. That is not a universal target. Accent, silence, glossary terms, noise and the chunking policy can all move the quality–latency curve.",
    "test": "Record per-language WER, time to stable words, time to finalize, and revisions/minute. Include noisy clips and names: a lower overall WER can still hide worse critical-word recognition.",
    "verdict": "Test",
    "sources": [
      {
        "title": "Whisper-Streaming paper",
        "url": "https://arxiv.org/abs/2307.14743"
      },
      {
        "title": "SimulStreaming implementation",
        "url": "https://github.com/ufal/SimulStreaming"
      }
    ],
    "evidence": "Original research",
    "updated": "2026-12-11"
  },
  {
    "id": "visual-retrieval",
    "topic": "Audio & video",
    "title": "Search a PDF visually, or extract its text first?",
    "need": "Scanned pages, charts and merged table cells may lose meaning when flattened to text. Visual retrieval preserves layout cues but brings different indexing and compute costs.",
    "baseline": "Start with text retrieval plus reranking for regular prose; test page image retrieval for layout-heavy documents. Keep extraction, retrieval and final evidence grounding separate.",
    "limits": "ViDoRe V3 evaluates multilingual visual document retrieval. Higher ranking quality on retrieved candidates does not prove a reranker can rescue a page the first stage missed.",
    "test": "Slice prose, tables, charts and scans. Report first-stage recall, fixed-candidate reranking, query-to-citation accuracy and index size. Test whether cited pages support final answers.",
    "verdict": "Test",
    "sources": [
      {
        "title": "ViDoRe V3 paper",
        "url": "https://arxiv.org/abs/2601.08620"
      },
      {
        "title": "ColPali paper",
        "url": "https://arxiv.org/abs/2407.01449"
      }
    ],
    "evidence": "Original research",
    "updated": "2026-12-11"
  },
  {
    "id": "structured-output",
    "topic": "Evaluation",
    "title": "A valid JSON response can still be wrong",
    "need": "Schema-constrained decoding limits output structure. It cannot verify that a number came from the right row or that paired fields are consistent.",
    "baseline": "Constrain syntax where supported, then validate business rules and compare against linked source evidence. Include an explicit abstention state for missing data.",
    "limits": "JSONSchemaBench evaluates schema coverage, efficiency and output quality across a large schema collection. Its results do not prove extracted facts are correct for your domain.",
    "test": "Score schema success, semantic field correctness, and unsupported-value rate independently. Check missing fields, nested unions, and noisy source text before trusting downstream automation.",
    "verdict": "Use when applicable",
    "sources": [
      {
        "title": "JSONSchemaBench paper",
        "url": "https://arxiv.org/abs/2501.10868"
      },
      {
        "title": "JSON Schema specification",
        "url": "https://json-schema.org/specification"
      }
    ],
    "evidence": "Original research",
    "updated": "2026-12-11"
  },
  {
    "id": "astra-6-3",
    "topic": "Model releases",
    "title": "GPT-6.3 Astra adds recorded audio and video",
    "need": "OpenAI announced rollout on 11 December 2026 for paid ChatGPT and Codex plans, and the API as gpt-6.3-astra. Its listed rates are unchanged from 6.2: $8 input, $0.40 cached input, $40 output per million tokens.",
    "baseline": "Test the model alongside the incumbent, not instead of it. For media, compare against transcripts plus sampled frames; for coding, match effort, tools and repository state.",
    "limits": "In the issuer’s launch table Astra 6.3 beats Fable 5.2 on Terminal-Bench 4.1 (67.3% vs 65.8%) and trails on FrontierCode-AA 2.0 (48.4% vs 48.8%). These are issuer-reported results, not an independent rank update or evidence of live speech recognition.",
    "test": "Use paired code tasks with cost per accepted change, and timed audio/video questions with human-verified evidence. Keep both audio-only and video-only controls to isolate cross-modal gains.",
    "verdict": "Test",
    "sources": [
      {
        "title": "OpenAI release notes",
        "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
      },
      {
        "title": "Artificial Analysis Terminal-Bench 4.1",
        "url": "https://artificialanalysis.ai/evaluations/terminalbench-4-1"
      }
    ],
    "evidence": "Issuer release",
    "updated": "2026-12-11"
  }
];
const groups=['Model releases','Agent systems','Retrieval','Inference','Fine-tuning','Audio & video','Evaluation','Robotics','Safety & reliability','Business','Hardware','Generation'];
const verdicts=['Test','Use when applicable','Watch','Avoid for now'];
const evidenceKinds=['Original research','Independent evaluation','Issuer release','Documentation + paper','Official documentation'];
const keyFor=id=>'dossiers/'+id+'.json';
async function index(env,includeResearch=false){
 const map=new Map(seed.map(x=>[x.id,x]));
 if(!env.RADAR) return [...map.values()];
 let cursor;
 do {
  const values=await env.RADAR.list({prefix:'dossiers/',limit:200,cursor,include:['customMetadata']});
  for(let start=0;start<values.objects.length;start+=6){
  await Promise.all(values.objects.slice(start,start+6).map(async o=>{
   const meta=o.customMetadata;
   if(!meta?.id||includeResearch&&meta.hasResearch==='1'){
    const id=o.key.match(/^dossiers\/([a-z0-9][a-z0-9-]{1,63})\.json$/)?.[1];
    if(!id)return;
    const record=await dossier(env,id);
    if(record?.id===id)map.set(id,record);
    return;
   }
   map.set(meta.id,{...meta,sources:[],dynamic:true});
  }));
 }
  cursor=values.truncated?values.cursor:undefined;
 }while(cursor);
 return [...map.values()];
}
async function dossier(env,id){
 const o=await env.RADAR?.get(keyFor(id));
 return o?o.json():seed.find(x=>x.id===id);
}
function sourceOK(s){
 try{let u=new URL(s.url);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&!/(^|\.)(chatgpt\.com|chatgpt\.site|slack\.com|google\.com|localhost|local|internal)$/.test(u.hostname)&&/\.[a-z]{2,}$/.test(u.hostname)&&!u.searchParams.has('token')&&!u.searchParams.has('key')&&typeof s.title==='string'&&s.title.length>2&&s.title.length<=130&&s.url.length<=400;}
 catch{return false}
}
const allowable=['id','topic','title','need','baseline','limits','test','verdict','evidence','updated','sources'];
function validate(d){
 if(!d||typeof d!=='object'||Array.isArray(d)||Object.keys(d).some(k=>!allowable.includes(k)&&k!=='research'&&k!=='quiz')||allowable.some(k=>!Object.hasOwn(d,k)))return false;
 if(!/^[a-z0-9][a-z0-9-]{1,63}$/.test(d.id)||!groups.includes(d.topic)||!verdicts.includes(d.verdict)||!evidenceKinds.includes(d.evidence)||typeof d.updated!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(d.updated))return false;
 if(d.research!==undefined&&!validateResearch(d.research))return false;
 const when=new Date(d.updated+'T00:00:00Z');
 if(Number.isNaN(+when)||when.toISOString().slice(0,10)!==d.updated||+when>Date.now()+86400000) return false;
 for(const [k,min,max] of [['title',8,135],['need',40,420],['baseline',40,1200],['limits',45,1900],['test',35,1100]]) if(typeof d[k]!=='string'||d[k].trim().length<min||d[k].length>max||/https?:\/\/|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(d[k])) return false;
 return Array.isArray(d.sources)&&d.sources.length>=2&&d.sources.length<=8&&d.sources.every(sourceOK)&&new Set(d.sources.map(s=>{const canonical=new URL(s.url);canonical.hash='';return canonical.href})).size===d.sources.length;
}
const textSchema={type:'string',minLength:1,maxLength:5000};
const dateSchema={type:'string',pattern:'^\\d{4}-\\d{2}-\\d{2}$'};
const shape=properties=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false});
const items=(item,maxItems)=>({type:'array',items:item,minItems:1,maxItems});
const quizText={type:'string',minLength:2,maxLength:480}
const quizSchema={type:'array',minItems:2,maxItems:6,description:'Write scenario questions with one correct answer and one plausible misconception. Explain each separately. source must exactly match a supporting URL in dossier.sources. Use plain text. Recheck every answer on revision.',items:shape({prompt:quizText,answer:quizText,why:quizText,distractor:quizText,correction:quizText,source:textSchema})}
function validQuiz(d){
 if(d.quiz===undefined)return true
 if(!matchesSchema(d.quiz,quizSchema))return false
 const normalize=x=>x.toLowerCase().trim().replace(/\s+/g,' ')
 return new Set(d.quiz.map(q=>normalize(q.prompt))).size===d.quiz.length&&d.quiz.every(q=>
  normalize(q.answer)!==normalize(q.distractor)&&normalize(q.why)!==normalize(q.correction)&&
  d.sources.some(s=>s.url===q.source)&&
  [q.prompt,q.answer,q.why,q.distractor,q.correction].every(x=>!/[<>]|https?:\/\//i.test(x)))
}
const citationSchema=shape({title:textSchema,url:textSchema,type:{type:'string',enum:['Research paper','Independent evaluation','Documentation','Issuer announcement']},edition:textSchema,observed:dateSchema});
const researchSchema=shape({headline:textSchema,task:textSchema,reviewed:dateSchema,summary:textSchema,baseline:textSchema,challenger:textSchema,sections:items(shape({heading:textSchema,body:textSchema,sources:items(citationSchema,10)}),20),measurements:items(shape({setting:textSchema,metric:textSchema,baseline:textSchema,challenger:textSchema,source:citationSchema}),40),test:textSchema,gap:textSchema});

function isDate(value){
 return typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value&&Date.parse(value)<=Date.now()+86400000;
}
function matchesSchema(value,definition){
 if(definition===dateSchema)return isDate(value);
 if(definition.type==='string'){
  if(typeof value!=='string')return false;
  if(definition.enum)return definition.enum.includes(value);
  return value.trim().length>=definition.minLength&&value.length<=definition.maxLength;
 }
 if(definition.type==='array')return Array.isArray(value)&&value.length>=definition.minItems&&value.length<=definition.maxItems&&value.every(v=>matchesSchema(v,definition.items));
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).length!==definition.required.length)return false;
 return definition.required.every(k=>Object.hasOwn(value,k)&&matchesSchema(value[k],definition.properties[k]));
}
function validateResearch(guide){
 if(!matchesSchema(guide,researchSchema))return false;
 const citations=[...guide.sections.flatMap(s=>s.sources),...guide.measurements.map(m=>m.source)];
 const publicTextFields=[guide.headline,guide.task,guide.summary,guide.baseline,guide.challenger,guide.test,guide.gap,...guide.sections.flatMap(s=>[s.heading,s.body]),...guide.measurements.flatMap(m=>[m.setting,m.metric,m.baseline,m.challenger]),...citations.flatMap(s=>[s.title,s.edition])];
 return citations.every(sourceOK)&&publicTextFields.every(text=>! /https?:\/\/|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(text));
}
const schema={type:'object',additionalProperties:false,required:['dossier'],properties:{dossier:{type:'object',additionalProperties:false,required:allowable,properties:{
 quiz:quizSchema,research:researchSchema,id:{type:'string',description:'Stable lowercase topic ID: use existing dossier ID for updates'},topic:{type:'string',enum:groups},title:{type:'string'},need:{type:'string',description:'Define the need and the technology in plain English'},baseline:{type:'string',description:'Incumbent, challenger and scenario where each wins'},limits:{type:'string',description:'Matched evidence, numbers and limitations; no private data'},test:{type:'string',description:'Falsifiable decision test'},verdict:{type:'string',enum:verdicts},evidence:{type:'string',enum:evidenceKinds},updated:{type:'string',description:'English review date YYYY-MM-DD'},sources:{type:'array',minItems:2,maxItems:8,items:{type:'object',required:['title','url'],properties:{title:{type:'string'},url:{type:'string'}}}}
}}}};
const toolsList=[{name:'list_radar_dossiers',description:'Lists public AI Evidence Radar dossiers and their stable IDs. Read before editing.',inputSchema:{type:'object',properties:{}}},{name:'read_radar_dossier',description:'Gets the current complete public dossier by stable ID.',inputSchema:{type:'object',required:['id'],properties:{id:{type:'string'}}}},{name:'publish_radar_dossier',description:'Owner-only: add or replace one public, externally sourced English research dossier. Does not publish private workspace material. Requires owner’s standing publication authorization.',inputSchema:schema}];
toolsList.push(...kgToolSpecs);
const rpc=(id,result)=>Response.json({jsonrpc:'2.0',id,result});
const mcpText=(id,x,error=false)=>rpc(id,{content:[{type:'text',text:JSON.stringify(x)}],...(error?{isError:true}:{})});
async function mcp(req,env){
 if(req.method!=='POST')return new Response('Method not allowed',{status:405});
 const raw=await req.text();
 if(raw.length>32000)return new Response('Payload too large',{status:413});
 let m;try{m=JSON.parse(raw)}catch{return new Response('Invalid JSON',{status:400})}
 const id=m?.id??null;
 if(m?.method==='server/discover') return rpc(id,{supportedVersions:['2026-07-28'],capabilities:{tools:{}}});
 if(m?.method==='initialize') return rpc(id,{protocolVersion:'2025-11-25',serverInfo:{name:'ai-evidence-radar',version:'2.0.0'},capabilities:{tools:{}}});
 if(m?.method==='notifications/initialized') return new Response(null,{status:202});
 if(m?.method==='tools/list') return rpc(id,{tools:toolsList});
 if(m?.method!=='tools/call')return Response.json({jsonrpc:'2.0',id,error:{code:-32601,message:'Method not found'}});
 const params=m.params||{}, args=params.arguments||{};
 if(params.name==='list_radar_dossiers')return mcpText(id,{items:(await index(env)).map(({id,topic,title,updated,verdict})=>({id,topic,title,updated,verdict}))});
 if(params.name==='read_radar_dossier'&&typeof args.id==='string'&&/^[a-z0-9][a-z0-9-]{1,63}$/.test(args.id)){
   const d=await dossier(env,args.id);if(d?._history)delete d._history;return mcpText(id,d||{error:'Unknown dossier'},!d);
 }
 if(kgToolSpecs.some(t=>t.name===params.name)){const value=await kgCall(params.name,args,env);return rpc(id,{structuredContent:value,content:[{type:'text',text:JSON.stringify(value)}],...(!value.ok?{isError:true}:{})})}
 if(params.name!=='publish_radar_dossier')return mcpText(id,{error:'Unknown tool or invalid arguments'},true);
 const actor=req.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
 const editable=(env.RADAR_OWNER_EMAILS??'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
 if(!actor||!req.headers.get('oai-authenticated-user-id')||!editable.includes(actor))return mcpText(id,{error:'An authorized owner account is required'},true);
 const d=args.dossier;
 if(!env.RADAR||!validate(d))return mcpText(id,{error:'Storage unavailable or dossier failed content validation'},true);
 const current=await env.RADAR.get(keyFor(d.id));
 const old=current?await current.json():seed.find(x=>x.id===d.id);
 // A v1 brief update must preserve an existing extended dossier.
 if(old?.quiz&&!d.quiz)d.quiz=old.quiz
 if(!validQuiz(d))return mcpText(id,{error:'Quiz needs 2–6 distinct questions, separate choices and explanations, and exact supporting URLs from sources. Update the quiz when replacing a cited source.'},true)
 if(old?.research&&!d.research)d.research=old.research;
 if(d.research&&(old?.research?.reviewed||(Object.hasOwn(research,d.id)?research[d.id].reviewed:''))>d.research.reviewed)return mcpText(id,{error:'Stale research review date'},true);
 if(old?.updated>d.updated)return mcpText(id,{error:'Stale review date; read current dossier first'},true);
 if(old&&[...allowable,'research','quiz'].every(k=>JSON.stringify(old[k])===JSON.stringify(d[k]))) return mcpText(id,{status:'unchanged',id:d.id});
 if(old)d._history=[{date:d.updated,previous:old.updated,verdict:old.verdict,changes:[...allowable,'research','quiz'].filter(k=>k!=='updated'&&JSON.stringify(old[k])!==JSON.stringify(d[k]))},...(old._history||[])].slice(0,20);
 const {id:slug,title,topic,need,verdict,evidence,updated}=d;
 const onlyIf=current?{etagMatches:current.etag}:new Headers({'If-None-Match':'*'});
 const saved=await env.RADAR.put(keyFor(slug),JSON.stringify(d),{onlyIf,httpMetadata:{contentType:'application/json'},customMetadata:{id:slug,title,topic,need,verdict,evidence,updated,hasResearch:d.research?'1':'0'}});
 if(!saved)return mcpText(id,{error:'Dossier changed during publication; read current record and retry'},true);
 const readback=await dossier(env,slug);
 if(JSON.stringify(readback)!==JSON.stringify(d))return mcpText(id,{error:'Persistence verification failed'},true);
 return mcpText(id,{status:'saved',id:slug,path:'/topic/'+slug,updated});
}
export default {async fetch(req,env={}){
 try{
 const u=new URL(req.url);
 if(u.pathname==='/islands.webp')return new Response(Uint8Array.from(atob(art),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=86400'}});
 if(Object.hasOwn(modules,u.pathname))return new Response(modules[u.pathname],{headers:{'Content-Type':'text/javascript','Cache-Control':'public,max-age=180'}});
 if(u.pathname==='/client.js')return new Response(client,{headers:{'Content-Type':'text/javascript'}});
 if(u.pathname==='/mcp')return await mcp(req,env);
 if(req.method!=='GET'&&req.method!=='HEAD')return new Response('Method not allowed',{status:405});
 if(u.pathname.startsWith('/api/knowledge/')||u.pathname==='/knowledge'){
  const q=u.searchParams,op=u.pathname.split('/').pop(),args={};for(const k of ['query','kind','topic','id'])if(q.has(k))args[k]=q.get(k);for(const k of ['limit','depth'])if(q.has(k))args[k]=Number(q.get(k));if(q.has('edge_types'))args.edge_types=q.get('edge_types').split(',');
  const names={search:'search_radar_knowledge',read:'read_radar_knowledge',neighbors:'neighbors_radar_knowledge'};
  let value;if(u.pathname==='/knowledge'){if(args.id)value=await kgCall(names.read,{id:args.id},env);else if(args.query)value=await kgCall(names.search,args,env);else value=null;const response=knowledgeView(u,value);return req.method==='HEAD'?new Response(null,response):response;}
  if(!Object.hasOwn(names,op))return Response.json(kgError('unknown knowledge endpoint'),{status:404});
  value=await kgCall(names[op],args,env);const response=Response.json(value,{status:!value.ok?400:value.status==='not_found'?404:200,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});return req.method==='HEAD'?new Response(null,response):response;
 }
 if(u.pathname.startsWith('/voice/'))return recording(req,u.pathname);
 const match=u.pathname.match(/^\/topic\/([a-z0-9][a-z0-9-]{1,63})$/);
 const entries=u.pathname==='/method'?[]:await index(env,!match);
 if(match){
  const record=await dossier(env,match[1]);
  if(record){
   const position=entries.findIndex(d=>d.id===record.id);
   if(position>=0)entries[position]=record;
   else entries.push(record);
  }
 }
 const response=renderView(u,entries,groups,verdicts,evidenceKinds);
 return req.method==='HEAD'?new Response(null,response):response;
 }catch{return new Response('The radar could not load. Please try again shortly.',{status:503,headers:{'Cache-Control':'no-store'}})}
}};

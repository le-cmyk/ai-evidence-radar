import {research,benchmarkSnapshots,releaseCatalog} from './research.mjs';
import {styles} from './styles.mjs';

const navItems = [['/','Research'], ['/coverage','Coverage'], ['/releases','Releases'], ['/benchmarks','Benchmarks'], ['/method','Method'], ['/knowledge','Knowledge']];
const esc = value => String(value ?? '').replace(/[&<>"']/g, char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const uncheckedSources=new Set([
 "https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/",
 "https://en.wikipedia.org/wiki/Residue_number_system",
 "https://json-schema.org/specification",
 "https://mitpress.mit.edu/9780262039246/reinforcement-learning/",
 "https://openai.com/index/introducing-gpt-6-3-astra/",
 "https://www.finops.org/framework/capabilities/unit-economics/",
 "https://www.itl.nist.gov/div898/handbook/prc/section3/prc33.htm",
 "https://www.nist.gov/itl/ai-risk-management-framework"
])
const link = (url,label) => '<a href="'+esc(url)+'">'+esc(label)+'</a>'+(uncheckedSources.has(url)?' <small>Source unverified · access blocked during review</small>':'');
const topicUrl = id => '/topic/'+encodeURIComponent(id);
const sourceView = s => link(s.url,s.title)+'<br><span class="source">'+esc([s.type,s.edition,s.observed&&'Observed '+s.observed].filter(Boolean).join(' · '))+'</span>';
const sourceList = list => '<ul class="sources">'+list.map(s=>'<li>'+sourceView(s)+'</li>').join('')+'</ul>';
const sectionView = (title,body,id='') => '<section'+(id?' id="'+esc(id)+'"':'')+'><h2>'+esc(title)+'</h2>'+body+'</section>';
const paragraph = value => '<p>'+esc(value)+'</p>';
const tableView = (headers,rows) => '<div class="scroll" tabindex="0" role="region" aria-label="Scrollable evidence table"><table><thead><tr>'+headers.map(v=>'<th scope="col">'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((value,i)=>i===0?'<th scope="row">'+value+'</th>':'<td>'+value+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
function layout(title,body,active,status=200){
 const nav=navItems.map(([url,label])=>'<a href="'+url+'"'+(active===url?' aria-current="page"':'')+'>'+label+'</a>').join('');
 return new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="AI research evidence for practical decisions"><title>'+esc(title)+' · AI Evidence Radar</title>'+(body.includes('id="ocean"')?'<link rel="modulepreload" href="/world.js?v=11">':'')+'<style>'+styles+'</style></head><body><a class="skip" href="#main">Skip to content</a>'+topbar+'<div id="player" hidden></div><script src="/client.js" defer></script><main id="main">'+body+'</main><footer><div class="wrap"><span>AI Evidence Radar</span>'+link('/method','Editorial method')+'</div></footer></body></html>',{status,headers:{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; script-src 'self'; img-src 'self'; media-src 'self'; connect-src 'self'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}});
}
const heroView=(label,title,summary,feature='')=>'<div class="hero'+(feature?' layout':'')+'"><div class="wrap"><div><div class="flag">'+esc(label)+'</div><h1>'+esc(title)+'</h1>'+(summary?paragraph(summary):'')+'</div>'+feature+'</div></div>';
const contentView=body=>'<div class="wrap content">'+body+'</div>';
const selectView=(name,label,values,current)=>'<label>'+esc(label)+'<select name="'+name+'"><option value="">All</option>'+values.map(value=>'<option'+(value===current?' selected':'')+'>'+esc(value)+'</option>').join('')+'</select></label>';
const researchFor = record => record.research || (Object.hasOwn(research,record.id)?research[record.id]:undefined);
const measureView = guide => tableView(['Study setting','Metric','Baseline arm','Comparison arm','Source edition'],guide.measurements.map(m=>[esc(m.setting),esc(m.metric),esc(m.baseline),esc(m.challenger),sourceView(m.source)]));
const noteView = d=>'<div class="note"><div class="meta">'+esc(d.evidence)+' · Review '+esc(d.updated)+'</div><h3>'+esc(d.title)+'</h3>'+paragraph(d.need)+'<p><strong>'+esc(d.verdict)+'</strong> · '+esc(d.baseline)+'</p>'+paragraph(d.limits)+'<h3>Proposed test</h3>'+paragraph(d.test)+sourceList(d.sources)+'</div>';
function cardView(d){
 const g=researchFor(d);
 return '<article class="card"><div class="flag">'+esc(d.topic)+'</div><h3>'+link(topicUrl(d.id),g.task)+'</h3>'+paragraph(g.summary)+'<small>'+g.measurements.length+' matched comparisons · Reviewed '+esc(g.reviewed)+'</small></article>';
}
function recordView(d){
 return '<article class="record"><span class="meta">'+esc(d.topic+' · '+d.evidence+' · '+d.updated)+'</span><h3>'+link(topicUrl(d.id),d.title)+'</h3>'+paragraph(d.need)+'</article>';
}
function exploreView(url,entries,groups,verdicts,evidenceKinds){
 const q=(url.searchParams.get('q')||'').trim().slice(0,160);
 const topic=url.searchParams.get('topic')||'',verdict=url.searchParams.get('verdict')||'',evidence=url.searchParams.get('evidence')||'',depth=url.searchParams.get('depth')||'';
 const tokens=q.toLowerCase().split(/\s+/).filter(Boolean);
 const selected=entries.slice().sort((a,b)=>b.updated.localeCompare(a.updated)||a.title.localeCompare(b.title)).filter(d=>(!topic||d.topic===topic)&&(!verdict||d.verdict===verdict)&&(!evidence||d.evidence===evidence)&&tokens.every(t=>JSON.stringify({...d,research:researchFor(d)}).toLowerCase().includes(t)));
 const guides=depth==='Brief'?[]:selected.filter(researchFor), notes=depth==='Deep dive'?[]:selected.filter(d=>!researchFor(d));
 const feature='<aside class="feature"><div class="flag">Evidence spotlight</div><h2>GraphRAG earns its cost selectively</h2><p>In one novel-corpus test, passage retrieval led on lookup and local GraphRAG led on reasoning.</p>'+link('/topic/graph-rag#measurements','Compare the reported outcomes')+'</aside>';
 const filters='<form class="filters" method="get" action="/#topics"><label>Search<input name="q" type="search" maxlength="160" value="'+esc(q)+'" placeholder="GraphRAG, cache, WER…"></label>'+selectView('topic','Topic',groups,topic)+selectView('depth','Depth',['Deep dive','Brief'],depth)+selectView('verdict','Editorial verdict',verdicts,verdict)+selectView('evidence','Record evidence',evidenceKinds,evidence)+'<button type="submit">Search</button></form>';
 const counts='<p class="meta result-count">'+guides.length+' deep dives · '+notes.length+' briefs · '+link('/#topics','Clear filters')+'</p>';
 const results=(guides.length?'<div class="cards">'+guides.map(cardView).join('')+'</div>':'')+(notes.length?'<section><h2>Research briefs</h2>'+notes.map(recordView).join('')+'</section>':'')+(!guides.length&&!notes.length?paragraph('No matching records. Try another term or clear filters.'):'');
 return layout('Research',heroView('Research reference','Choose an AI approach using evidence','Compare technical options by task, inspect measurements and see what remains uncertain.',feature)+contentView(sectionView('Find evidence',filters+counts+results,'topics')),'/');
}
function topicView(d,entries,url){
 const guided=pathStep(url,d.id)
 const g=researchFor(d);
 const revisions=d._history?.length?'<details><summary>Revision history</summary>'+d._history.map(h=>paragraph(h.date+' · '+(h.changes.join(', ')||'Review date')+' updated. Previous verdict on '+h.previous+' · '+h.verdict)).join('')+'</details>':'';
 const controls='<div class="tools"><button id="listen">'+icon('sound')+' Listen</button><button id="bookmark">'+icon('save')+' Save</button><button id="share">Share ↗</button><a class="quizLink" href="#quiz">Self-test</a></div>'+revisions+experiment(d.id)+(d.id==='speculative-decoding'?decoding:'');
 const related=entries.filter(item=>item.id!==d.id&&item.topic===d.topic);
 if(!related.length)related.push(...entries.filter(item=>item.id!==d.id&&['agents','structured-output','prefix-cache'].includes(item.id)).slice(0,2));const links=related.length?sectionView('Related topics','<ul>'+related.map(item=>'<li>'+link(topicUrl(item.id),item.title)+'</li>').join('')+'</ul>'):'';
 const field=fields.find(f=>f[1].split('|').includes(d.topic))?.[0]||'Explore';
 const back=field==='Explore'?'/':'/field/'+field.toLowerCase();
 const breadcrumb='<div class="trail">'+link(back,'← '+field)+'<span> / </span>'+esc(names[d.id]||d.topic)+'</div>'+(guided?.progress||'');
 const route=['speculative-decoding','prefix-cache','lora','structured-output','agents','retrieval','graph-rag','visual-retrieval','live-asr'];
 const next=route[(route.indexOf(d.id)+1)%route.length];
 const concepts=lessons.filter(l=>fields[l.island][1].split('|').includes(d.topic))
 const onward=guided?.onward||(concepts.length?sectionView('Explore the foundations',rows(concepts.map(l=>({...l,topic:field})))):'')+'<a class="onward" href="'+topicUrl(next)+'"><small>NEXT STOP</small><br>'+names[next]+' →</a>'+link(back,'Return to '+field);
 
 if(!g)return layout(d.title,breadcrumb+heroView(d.topic,names[d.id]||d.title,d.need)+contentView('<article>'+controls+sectionView('Evidence record',noteView(d),'record')+decisionExercise(d)+selfTest(d)+onward+links+'</article>'),'');
 const titles=[['decision','Decision matrix'],['measurements','Measured comparisons'],...g.sections.map((s,i)=>['section-'+i,s.heading]),['test','Decision test'],['gap','Coverage gaps'],['record','Editorial record']];
 const toc='<aside class="toc"><strong>In this dossier</strong><ul>'+titles.map(([id,title])=>'<li>'+link('#'+id,title)+'</li>').join('')+'</ul></aside>';
 const matrix='<dl class="comparison"><div><dt>Baseline</dt><dd>'+esc(g.baseline)+'</dd></div><div><dt>Challenger</dt><dd>'+esc(g.challenger)+'</dd></div></dl>';
 const sections=g.sections.map((s,i)=>sectionView(s.heading,paragraph(s.body)+sourceList(s.sources),'section-'+i)).join('');
 const article='<article>'+controls+'<p class="meta">Research review '+esc(g.reviewed)+' · '+esc(g.task)+'</p>'+sectionView('Decision matrix',matrix,'decision')+sectionView('Measured comparisons',paragraph('Each row compares reported arms for the same evaluation setting. The source edition and observation date identify the evidence.')+measureView(g),'measurements')+sections+sectionView('Decision test','<div class="callout">'+paragraph(g.test)+'</div>','test')+sectionView('Coverage gaps',paragraph(g.gap),'gap')+sectionView('Current editorial record',noteView(d),'record')+decisionExercise(d)+selfTest(d)+onward+links+'</article>';
 return layout(g.headline,breadcrumb+heroView(d.topic+' · Deep dive',g.headline,g.summary)+contentView('<div class="reader">'+article+toc+'</div>'),'');
}
function coverageView(entries,groups){
 const rows=groups.map(group=>{
  const records=entries.filter(d=>d.topic===group), guides=records.filter(researchFor);
  const gap=guides.map(d=>paragraph(researchFor(d).gap)).join('')||paragraph(group==='Robotics'?'No matched trials of physical manipulation reviewed.':group==='Safety & reliability'?'No matched deployment or adversarial reliability study reviewed.':'No comparative study reviewed yet. Field lessons are listed separately in the library.');
  return [esc(group),guides.map(d=>link(topicUrl(d.id),researchFor(d).task)).join('<br>')||'Awaiting deep dive',records.length?link('/?topic='+encodeURIComponent(group)+'#topics',records.length+' records'):'0 records',gap];
 });
 const matrix=tableView(['Task','Baseline','Challenger','Review date'],entries.filter(researchFor).map(d=>{const g=researchFor(d);return[link(topicUrl(d.id)+'#test',g.task),esc(g.baseline),esc(g.challenger),esc(g.reviewed)]}));
 return layout('Coverage',heroView('Coverage map','Research scope and gaps','Inspect the evidence by topic and see where comparisons are still needed.')+contentView(sectionView('Topic coverage',tableView(['Topic','Deep dive','Public records','Evidence gap'],rows))+sectionView('Decision matrix by task',matrix)),'/coverage');
}
function releasesView(entries){
 const records=entries.filter(d=>d.topic==='Model releases').sort((a,b)=>b.updated.localeCompare(a.updated));
 return layout('Releases',heroView('Release catalog','Model availability and capabilities','Issuer announcements document availability and product claims. Evaluate adoption through the linked task guides.')+contentView(sectionView('Current release records',records.map(recordView).join('')||paragraph('No records.'))+sectionView('Selected dated releases',tableView(['Release date','Model family','Capability','Announcement and related guide'],releaseCatalog.map(r=>[esc(r.date),esc(r.model),esc(r.detail),sourceView(r.source)+'<br>'+link(topicUrl(r.guide),'Related research')])))),'/releases');
}
function benchmarksView(url,entries,groups){
 const topic=url.searchParams.get('topic')||'';
 const snapshots=benchmarkSnapshots.map(b=>sectionView(b.name,paragraph('Observed '+b.effective+'. '+b.scope)+tableView(['Rank in snapshot','Model configuration','Mean pass@1'],b.results.map(([model,score],i)=>[String(i+1),esc(model),esc(score)]))+sourceList([b.source]))).join('');
 const matched=entries.filter(d=>researchFor(d)&&(!topic||d.topic===topic)).map(d=>sectionView(researchFor(d).headline,measureView(researchFor(d))+'<p>'+link(topicUrl(d.id),'Full dossier and limitations')+'</p>')).join('');
 const filter='<form action="/benchmarks#studies" method="get" class="filters">'+selectView('topic','Topic',groups,topic)+'<button>Filter</button></form>';
 return layout('Benchmarks',heroView('Benchmark reference','Measured outcomes by evaluation','Each study preserves its metric, arms, workload and edition. Independent rankings are dated snapshots.')+contentView(snapshots+sectionView('Research comparisons',filter,'studies')+matched),'/benchmarks');
}
export function renderView(url,entries,groups,verdicts,evidenceKinds){
 const world=atlas(url,entries);if(world)return world;
 if(url.pathname==='/')return exploreView(url,entries,groups,verdicts,evidenceKinds);
 if(url.pathname==='/coverage')return coverageView(entries,groups);
 if(url.pathname==='/releases')return releasesView(entries);
 if(url.pathname==='/benchmarks')return benchmarksView(url,entries,groups);
 if(url.pathname==='/method')return layout('Method',heroView('Editorial method','Read evidence in context','Each deep dive uses a baseline, proposed alternative, measured studies and a falsifiable local test.')+contentView(sectionView('Control the comparison',paragraph('Hold the task, checkpoint, data, harness, hardware and budget constant as applicable. Across unrelated settings, numerical scores have different denominators.'))+sectionView('Track provenance',paragraph('Source editions identify papers or benchmark revisions; the observation date indicates when an online source was checked. Research review dates indicate when a dossier was compiled. Dated releases describe announcements, and an independent benchmark ranking applies to its specific harness.'))+sectionView('Use verdicts as guidance',paragraph('Test calls for controlled evaluation. Use when applicable indicates a conditional fit. Watch identifies an open question. Avoid for now records a reason to defer adoption. Proposals include example acceptance thresholds to adapt to a real workload.'))+sectionView('Extend the evidence',paragraph('Current editorial records may be refreshed independently of the deep dives. A guide explicitly lists unresolved evidence. Coverage expands when comparable public research becomes available.'))),'/method');
 const match=url.pathname.match(/^\/topic\/([a-z0-9][a-z0-9-]{1,63})$/);
 const d=match&&entries.find(r=>r.id===match[1]);
 return d?topicView(d,entries,url):layout('Page not found',heroView('404','Page not found','The requested dossier is unavailable.')+contentView(link('/#topics','Search the research reference')),'',404);
}

// Accessible human entry point for the exact same derived knowledge API.
function knowledgeView(u,value){
 const q=u.searchParams.get('query')||'';
 const form='<form action="/knowledge" method="get" class="filters"><label>Find evidence<input name="query" maxlength="300" value="'+esc(q)+'" placeholder="Model, method, metric or evidence ID"></label><button>Search</button></form>';
 const docs='<p>AI agents: use <code>search_radar_knowledge</code>, <code>read_radar_knowledge</code>, or <code>neighbors_radar_knowledge</code> at /mcp. JSON endpoints: /api/knowledge/search?query=…, /api/knowledge/read?id=…, /api/knowledge/neighbors?id=… .</p><p>Matches and graph edges locate evidence; they are not scientific proof. Read original sources and limitations.</p>';
 let results='';
 if(value&&!value.ok)results=paragraph(value.error);
 else if(value?.status==='not_found'||value?.status==='no_match')results=paragraph('No matching public evidence found.');
 else if(value?.results)results=value.results.map(n=>'<article class="record"><span class="meta">'+esc(n.kind+' · '+(n.reviewed||'undated'))+'</span><h3>'+link('/knowledge?id='+encodeURIComponent(n.id),n.title)+'</h3>'+paragraph(n.excerpt||n.scope||'')+'<small>'+esc(n.id)+'</small></article>').join('')+(value.truncated?paragraph('Showing the first '+value.results.length+' matches. Refine your query.'):'');
 else if(value?.node){const n=value.node;results='<article class="record"><h2>'+esc(n.title)+'</h2>'+paragraph(n.scope||n.evidence_type||n.kind)+paragraph(n.text||'')+(n.limitations?sectionView('Limitations',paragraph(n.limitations)):'')+(n.kind==='source'&&kgSafeSource({url:n.url,title:n.title})?paragraph(n.edition||'Edition not specified')+'<p>'+link(n.url,'Open original source')+'</p>':'')+(n.citations?.length?sourceList(n.citations):'')+'<p>'+link('/api/knowledge/neighbors?id='+encodeURIComponent(n.id),'Inspect typed graph neighbors (JSON)')+'</p></article>'}
 return layout('Knowledge',heroView('Evidence graph','Search the evidence','Find exact evidence, provenance and relationships without inventing new claims.')+contentView(form+docs+results),'/knowledge',value?.status==='not_found'?404:200);
}

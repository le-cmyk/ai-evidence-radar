export const fields=[
 ['Models','Model releases','How do we know what a model can do?','Compare the same harness across models, then test whether a valid response actually solves the task.','State-space models, scaling laws, reasoning, interpretability','#668cf5'],
 ['Retrieval','Retrieval','Where should a search begin?','Rewrite the question for local matches or aggregate communities for corpus-wide themes.','Hybrid search, persistent memory','#ffae48'],
 ['Agents','Agent systems','Who chooses the next action?','Follow a tool call from a model decision to a bounded execution environment.','Multi-agent coordination, agent planning','#f27d66'],
 ['Inference','Inference','Where does the waiting happen?','Reuse shared input work or verify several predicted output tokens together. These affect different parts of latency.','Distributed serving, edge accelerators, GPU kernels','#ff754b'],
 ['Learning','Fine-tuning','Which weights need to change?','Compare updating low-rank factors with adapting a quantized backbone.','Distillation, continual learning','#86bb67'],
 ['Multimodal','Audio & video','What gets lost in translation?','Study when speech becomes stable text and when a page image carries more than its words.','Speech synthesis, vision, real-time voice, image and video generation','#b095e9']
,['Business','Business','','','Procurement, adoption, workflow redesign','#fa924a'],
 ['Hardware','Hardware','','','Interconnects, edge inference','#22aaa9'],
 ['Robotics','Robotics','','','World models, imitation learning, navigation','#d18df7'],
 ['Safety','Safety & reliability','','','Sandboxing, interpretability, robustness, auditing','#ed6955'],
 ['Evaluation','Evaluation','','','Benchmark contamination, model judges, calibration','#4c8dec'],
 ['Generation','Generation','','','Video generation, flow matching, speech synthesis','#de76b6']
,
 ['Voice','Speech','','','Echo cancellation, endpoint detection','#ff8455',['sampling','rnn'],['live-asr']],
 ['Index','Search','','','Hybrid search, multilingual recall','#19aa96',['embeddings','vision'],['retrieval','visual-retrieval','graph-rag']],
 ['Routing','Routing','','','Load balancing, tool selection','#7954be',['moe','mcp'],['agents']],
 ['Edge','Devices','','','Mobile power budgets, on-device runtimes','#e9a225',['bandwidth','rns'],['quantization']],
 ['Serving','Serving','','','Queue scheduling, tail latency','#3e76db',['batching','pricing'],['prefix-cache','speculative-decoding']],
 ['Audit','Audit','','','Drift monitoring, incident response','#d64d76',['precision','risk','experiments'],['structured-output']]
];
const paths={graph:'M12 3a3 3 0 1 0 0 6 3 3 0 1 0 0-6 M5 15a3 3 0 1 0 0 6 3 3 0 1 0 0-6 M19 15a3 3 0 1 0 0 6 3 3 0 1 0 0-6 M10 9l-4 6 M14 9l4 6 M8 18h8',map:'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15 M15 6v15',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',save:'M6 3h12v18l-6-4-6 4z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',dice:'M3 5Q3 3 5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19Z M7 7h.2M17 7h.2M12 12h.2M7 17h.2M17 17h.2',fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',sound:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4'};
const icon=k=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const topbar='<header><a class="brand" href="/"><b></b>AI Evidence Radar</a><nav>'+[['map','/','Explore'],['book','/library','Library'],['graph','/knowledge','Evidence'],['save','/saved','Saved']].map(([k,u,l])=>'<a href="'+u+'">'+icon(k)+l+'</a>').join('')+'</nav><a class="find" aria-label="Search" href="/library?search">'+icon('search')+'<span>Search topics</span><kbd>/</kbd></a><button aria-label="Change theme" id="theme">'+icon('moon')+'</button></header>';
const names={'quantization':'Weight quantization','speculative-decoding':'Speculative decoding','prefix-cache':'Prefix caching','agents':'Agent orchestration & MCP','lora':'LoRA & QLoRA','live-asr':'Streaming speech recognition','structured-output':'Structured generation','retrieval':'Query rewriting','visual-retrieval':'Visual document retrieval','graph-rag':'GraphRAG'};
function rows(items){return items.map(d=>'<a class="row" data-search="'+esc([d.need,d.math,d.example,d.test].filter(Boolean).join(" "))+'" data-id="'+esc(d.id)+'" href="'+(d.island!=null?'/learn/'+d.id:topicUrl(d.id))+'"><small>'+esc(d.topic)+'</small><strong>'+esc(d.name||names[d.id]||d.title)+'</strong>'+(d.name||names[d.id]?esc(d.title):'')+'<span>›</span></a>').join('')}
function atlas(url,entries){
 const path=url.pathname;
 const items=entries.slice().sort((a,b)=>Number(b.id==='speculative-decoding')-Number(a.id==='speculative-decoding'));
 const idx=fields.findIndex(([n])=>path==='/field/'+n.toLowerCase());
 const current=lessons.find(d=>path==='/learn/'+d.id)
 if(current)return lessonView(current,url)
 if(path==='/paths')return pathsPage()
 const tour=journeys.find(j=>path==='/path/'+j[0])
 if(tour)return journeyPage(tour)
 const systems=idx>=12||path==='/systems',second=idx>=6||path==='/applied',start=systems?12:second?6:0,region=fields.slice(start,start+6)
 const landing=systems?'/systems':second?'/applied':'/'
 const variants=['Observatory','Archive','Tool workshop','Token factory','Training summit','Signal station','Market square','Processor banks','Robot dock','Permission gate','Test tracks','Image studio','Waveform pier','Vector stacks','Switch tower','Memory mill','Batch terminal','Calibration lab']
 const curriculum=i=>systems?lessons.filter(d=>d.island===start+i).concat(region[i][6].map(id=>lessons.find(l=>l.id===id))):lessons.filter(d=>d.island===start+i)
 const cards=region.map(([n,t,q,p,g],i)=>{
 const lessonsHere=curriculum(i).map(x=>({...x,topic:n})),d=lessonsHere[0]
 const evidence=items.filter(x=>systems?region[i][7].includes(x.id):t.split('|').includes(x.topic))
 return '<section class="isle" hidden><div class="eyebrow">'+n+' · '+variants[start+i]+'</div><h2>'+esc(d.title)+'</h2>'+exhibit(d,true)+'<h3>Go deeper</h3>'+rows(lessonsHere.concat(evidence))+'<details><summary>Research still to cover</summary>'+g+'</details></section>'
 }).join('')
 const switcher='<div id="regions">'+[['/','Foundations'],['/applied','Applied AI'],['/systems','Systems']].map(([u,n])=>'<a href="'+u+'" '+(u===landing?'aria-current="page"':'')+'>'+n+'</a>').join('')+'</div>'
 const pins='<div id="pins">'+[1,2,3].map(n=>'<button aria-label="Explore stage '+n+'">'+n+'</button>').join('')+'</div>'
 const dock='<div id="dock"><button id="guide">Start here</button><a href="/paths">Paths</a><button id="hunt" aria-pressed="false" hidden>Quiz trail</button><button id="catchQuiz" hidden>Open quiz</button><button id="pilot" hidden>Free flight</button></div><aside id="panel" hidden><div class="sheetTools"><button aria-expanded="false" id="expand">Expand lesson</button><button aria-label="Close destination" id="close">×</button></div>'+cards+'<div class="step"><button id="prev" aria-label="Previous island">←</button><button id="next"></button></div></aside>';
 const pad='<div id="instruments"><div id="plot" role="group" aria-label="Select an island for automatic flight">'+region.map(([n,,,,,c],i)=>'<button aria-label="Fly to '+n+'" title="'+n+'" style="--color:'+c+'">'+(i+1)+'</button>').join('')+'<i id="needle"></i></div><button id="locate">Fly to island</button><button id="lift">Climb</button></div><div class="flightpad"><small>Steer with arrows or WASD</small><button aria-label="Turn left">↶</button><button aria-label="Forward">↑</button><button aria-label="Reverse">↓</button><button aria-label="Turn right">↷</button></div>';
 if((path==='/'&&!url.search)||idx>=0||path==='/applied'||systems)return layout(idx>=0?fields[idx][0]:'Explore','<div id="ocean" data-home="'+landing+'" data-index="'+(idx<0?-1:idx-start)+'">'+crossingUI(start/6,region)+pins+pad+'<div id="chart">'+region.map(([n,,,,,c],i)=>'<a aria-label="'+n+'" data-question="'+esc(curriculum(i)[0].title)+'" draggable="false" href="/field/'+n.toLowerCase()+'" style="--dot:'+c+';left:'+[[16,38],[50,37],[84,38],[15,84],[50,82],[85,84]][i].join('%;top:')+'%"><i></i>'+n+'<span>›</span></a>').join('')+'</div></div><div class="zoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button><button aria-label="Reset map">'+icon('fit')+'</button></div><button id="random">'+icon('dice')+'Surprise me</button>'+switcher+dock+'<div hidden>'+rows(items)+'</div>','/');
 if(['/library','/saved'].includes(path)){
 let saved=path==='/saved',title=saved?'Saved reading':'Research library';
 return layout(title,contentView('<div class="shelf"><h1>'+title+'</h1>'+(saved?'<p>Bookmarks on this device</p>':'<input id="query" type="search" aria-label="Search topics" placeholder="Search topics and research…" '+(url.search==='?search'?'autofocus':'')+'><div class="shelfTabs" role="group" aria-label="Filter library"><button data-kind="all">All</button><button data-kind="learn">Lessons</button><button data-kind="topic">Research</button><button data-kind="saved">Saved</button></div><p class="links">'+link('/paths','Learning paths')+' '+navItems.slice(1).map(([u,l])=>link(u,l)).join(' ')+link('/?depth=Deep+dive#topics','Filters')+'</p>')+ '<div id="resultCount" role="status"></div></div><div id="list">'+rows(lessons.map(d=>({...d,topic:fields[d.island][0]})).concat(items))+'</div><p hidden id="empty">'+(saved?'Use Save on any article to return here.':'No matching research.')+'</p>'),path)}
}

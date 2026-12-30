// A route expresses a practical question. Each step explains the reason for the next stop.
const journeys=[
 ['voice-search','Design a voice search service','Follow a spoken query through a search pipeline. Test where work accumulates and whether the answer deserves its confidence.',[
 ['frames','Capture the first syllable','Change the analysis window. How much audio is available before the first feature arrives?'],
 ['live-asr','Wait for a stable transcript','Measure the extra delay from confirming an update across chunks.'],
 ['fusion','Merge two search results','Test when repeated moderate matches outrank one exact hit.'],
 ['capacity','Route the answer model','Check how many assignments exceed local capacity in a sparse decoder.'],
 ['kv','Budget the conversation','Estimate per-session memory before admitting more requests.'],
 ['queues','Stress the service','Find the mean delay as arrivals approach the measured service rate.'],
 ['calibration','Audit the confidence','Compare predicted success with the fraction of correct answers in a held-out group.']]],
 ['support','Build a support assistant','Decide whether a tool-using assistant can resolve real requests profitably.',[
 ['embeddings','Retrieve the policy','Find the smallest candidate set that still includes the correct document.'],
 ['mcp','Look up a live order','Separate the inventory query from permission to change an order.'],
 ['risk','Set an approval boundary','Estimate how often the system will send harmless actions to a reviewer.'],
 ['experiments','Prove the improvement','Check whether a three-point gain is distinguishable from sampling noise.'],
 ['economics','Decide whether to launch','Find the review rate where the expected savings disappear.'],
 ['pricing','Choose a sustainable price','Test a heavy user against the proposed monthly subscription.']]],
 ['serve','Speed up a language model','Trace a request from device memory to the last generated word.',[
 ['bandwidth','Locate the bottleneck','Estimate how long loading fourteen gigabytes of weights takes.'],
 ['batching','Keep the device busy','Compare a short request with a much longer one.'],
 ['prefix-cache','Reuse shared work','Check how many layers and cache heads contribute to memory.'],
 ['speculative-decoding','Verify several guesses at once','Find a draft cost at which speculation becomes slower.'],
 ['rns','Explore another hardware design','See why local multiplication is attractive and reconstruction still matters.']]],
 ['architecture','Understand a modern model','Compare ways to carry information through a sequence and learn from feedback.',[
 ['rnn','Remember a signal','Follow a single input through twenty recurrent steps.'],
 ['attention','Choose a source','Watch how two positions compete for weight.'],
 ['moe','Route computation','Find out what two active experts mean for an eight-expert model.'],
 ['gradient','Adjust the weights','Try a step that crosses the minimum.'],
 ['lora','Adapt a model cheaply','Compare the parameter budget for two ranks.'],
 ['alignment','Learn from preferences','See why reversed preferences receive large updates.']]],
 ['media','Build a multimodal search engine','Follow visual and acoustic information from capture to retrieval.',[
 ['sampling','Sample a sound','Find two frequencies that produce the same sampled cosine.'],
 ['live-asr','Wait for stable words','Measure the delay from requiring a second matching update.'],
 ['vision','Turn a page into tokens','Double the image dimensions and count attention pairs.'],
 ['visual-retrieval','Search the original layout','Estimate storage per page.'],
 ['graph-rag','Connect themes across pages','Budget for summaries across many communities.'],
 ['diffusion','Explore image synthesis','Check how much noise a generated image can tolerate at one step.']]],
 ['autonomy','Give a robot a goal','Follow a policy from reward design to observed behavior.',[
 ['rl','Choose a reward','Compare a small immediate reward with a delayed one.'],
 ['control','Close the loop','Try correcting a biased sensor by taking more readings.'],
 ['precision','Check the alarms','Estimate the cost of false alerts for rare events.'],
 ['risk','Choose when to intervene','Weigh missed events against unnecessary reviews.']]]
]
const stepURL=(id,slug)=> (lessons.some(l=>l.id===id)?'/learn/':'/topic/')+id+'?path='+slug
function pathsPage(){
 return layout('Learning paths',contentView('<div class="eyebrow">Learning paths</div><h1>What would you like to do?</h1>'+journeys.map(([slug,title,p,steps])=>'<a class="row route" href="/path/'+slug+'"><small>'+steps.length+' stops</small><strong>'+esc(title)+'</strong>'+esc(p)+'<span>›</span></a>').join('')),'')
}
function journeyPage([slug,title,p,steps]){
 return layout(title,contentView(link('/paths','← Learning paths')+'<h1>'+esc(title)+'</h1>'+paragraph(p)+steps.map(([id,note,task],i)=>'<a class="row route" href="'+stepURL(id,slug)+'"><small>'+(i+1)+' / '+steps.length+' &nbsp; '+esc(lessons.find(x=>x.id===id)?.name||names[id])+'</small><strong>'+esc(note)+'</strong>'+esc(task)+'<span>›</span></a>').join('')),'')
}
function pathStep(url,id){
 const route=journeys.find(x=>x[0]===url.searchParams.get('path'))
 if(!route)return null
 const [slug,title,,steps]=route
 const i=steps.findIndex(x=>x[0]===id)
 if(i<0)return null
 const next=steps[i+1],previous=steps[i-1]
 const progress='<div class="pathNav"><a href="/path/'+slug+'">'+esc(title)+'</a> · '+(i+1)+' of '+steps.length+'<p>'+esc(steps[i][2])+'</p><div>'+ (previous?link(stepURL(previous[0],slug),'← Previous'):'')+link(next?stepURL(next[0],slug):'/path/'+slug,next?'Next stop →':'Review path')+'</div></div>'
 const onward='<a class="onward" href="'+(next?stepURL(next[0],slug):'/paths')+'"><small>'+(next?'NEXT STOP':'END OF PATH')+'</small><br>'+esc(next?next[1]:'Explore more paths')+' →</a>'
 return {progress,onward}
}

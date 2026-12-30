const labs={
 'training-optimizers':['Time to target loss','Steps to target',100,5000,1000,'Milliseconds per step',10,500,140,'Setup time (s)',0,300,30],
 'astra-6-3':['Video sampling budget','Clip length in seconds',10,600,90,'Sampled frames per second',1,30,2],
 quantization:['Packed weight storage','Billions of weights',1,100,7,'Bits per weight',2,16,4],
 'speculative-decoding':['Draft and verify','Acceptance per token (%)',0,100,75,'Draft length',1,12,4,'Draft cost (% of target step)',0,50,8],
 'prefix-cache':['KV memory for one sequence','Context (Ki tokens)',1,128,8,'KV heads',1,32,8,'Bytes per element',1,4,2],
 lora:['Trainable weights','Rank',1,128,16,'Layer width',512,8192,4096],
 agents:['Batch independent calls','Calls',1,20,5,'Parallel slots',1,10,3],
 'live-asr':['Confirmation delay','Chunk duration (ms)',50,1500,500,'Matching updates',1,6,2],
 'structured-output':['Compound reliability','Field accuracy (%)',50,100,96,'Required fields',1,50,15],
 retrieval:['Rank fusion','Original rank',1,100,3,'Rewrite rank',1,100,20],
 'graph-rag':['Summary budget','Communities',1,200,30,'Tokens each',50,2000,500],
 'visual-retrieval':['Patch storage','Patches',16,2048,1024,'Dimensions',16,256,128]
};
function experiment(id){
 if(!Object.hasOwn(labs,id))return '';let l=labs[id];
 let html='<section class="lab" data-lab="'+id+'"><small>INTERACTIVE LAB · SIMPLIFIED MODEL</small><h2>'+l[0]+'</h2>';
 for(let i=1;i<l.length;i+=4)html+='<label>'+l[i]+'<output></output><input type="range" min="'+l[i+1]+'" max="'+l[i+2]+'" value="'+l[i+3]+'"></label>';
 return html+'<div id="bars"></div><strong aria-live="polite"></strong><p></p></section>';
}
const decoding=`<section><h2>One expensive read, several guesses</h2>
<p>Imagine typing “the capital of France is” and letting a small model pencil in several words. A larger model checks all those positions with a causal mask. The first wrong guess invalidates the rest of the pencil marks. Even an entirely correct draft leaves room for one more prediction.</p>
<p>Why can this help? At low batch size a decode step can spend much of its time moving weights. Checking a short block reuses them across positions. At high concurrency the same device may already be busy doing arithmetic. <a href="https://proceedings.mlr.press/v202/leviathan23a.html">Leviathan et al., ICML 2023, §§2–4</a> model this trade-off and report experiments on T5-XXL. Their results do not predict your hardware.</p></section>
<section><h2>Keep the target distribution</h2><p>At a fixed prefix let p be the normalized target distribution and q the draft, both after sampling transforms on the same vocabulary. Draw x from q. Keep it with probability min(1, p(x)/q(x)). A proposed token has positive q. The accepted mass at x is therefore min(p(x), q(x)).</p>
<p>Take p = (0.7, 0.3) and q = (0.4, 0.6). Always accept the first symbol, but keep the second only half the time. Rejection leaves 0.3 mass, all of which must go to the first symbol. Drawing again from p would give it only 0.61 overall.</p>
<details><summary>Derive the correction and implement it</summary><p>Total rejection probability R equals 1 − Σ min(p,q) = Σ max(p−q,0), half the L1 distance. Conditional on rejection, sample the positive difference divided by R. Adding its unconditional mass to the accepted mass gives p coordinate by coordinate. When R is zero, rejection never occurs. Applying this identity at each committed prefix proves the sequence law by the chain rule.</p>
<pre>for i, x in enumerate(draft):
    if uniform() * q[i,x] &lt; p[i,x]:
        emit(x)
    else:
        r = maximum(p[i] - q[i], 0)
        emit(sample(r / sum(r)))
        discard_unverified_suffix()
        break
else:
    emit(sample(p[len(draft)]))</pre>
<p>Align logits to the token they predict. Roll back both caches to the accepted prefix and feed the replacement into the next step. Accumulate differences in sufficient precision. Equality in distribution does not imply identical random streams. See <a href="https://arxiv.org/abs/2302.01318">Chen et al., 2023 preprint</a> for a parallel formulation.</p></details></section>
<section><h2>Find the break-even point</h2><p>With independent constant acceptance a, reaching draft position i successfully has probability aⁱ. Sum the survival probabilities including the guaranteed token to get E = 1 + a + … + aᵏ. With draft cost c and verification cost v in ordinary step units, speedup is E / (v + kc). The lab sets v to one. Add a guess only if its marginal expected output divided by marginal cost exceeds the current rate.</p>
<p>A dense verifier with k positions attends over a prefix of length L with attention work proportional to kL + k² per head at fixed width. Full logits can require (k+1) × vocabulary size elements per request. Include draft weights and both KV caches in peak memory. <a href="/topic/prefix-cache">Estimate cache size →</a></p>
<p>Replay identical prompts, sampling settings and stop rules with speculation off and on. Sweep draft length and concurrency on the same accelerator after warming kernels. Track accepted prefixes, verification time, p95 inter-token gaps and total delivered tokens per second. Divide hourly fleet cost by 3,600 times aggregate tokens per second for cost per token. Report cold starts separately.</p></section>
<section><h2>Follow the research</h2><details open><summary>2023 · Separate draft model</summary><p><a href="https://proceedings.mlr.press/v202/leviathan23a.html">Algorithm 1 and Table 1</a> give the exact sampler and author measurements. The lab above is analytical, with no independent reproduction claimed.</p></details>
<details><summary>2024 · Multiple prediction heads</summary><p><a href="https://arxiv.org/abs/2401.10774">Medusa</a> proposes candidates from extra heads and verifies a tree. Check the acceptance rule before assuming exact sampling. Typical acceptance relaxes that constraint.</p></details>
<details><summary>2024 · Feature prediction</summary><p><a href="https://arxiv.org/abs/2401.15077">EAGLE</a> shifts drafting into feature space. Compare training and deployment overhead with a separately served draft. <a href="https://docs.vllm.ai/en/latest/features/spec_decode/">vLLM implementation notes</a></p></details>
<p>Open question · Can a scheduler predict when to switch speculation off under changing queue pressure? Test a fixed policy against an adaptive one at equal tail-latency budgets.</p></section>`;

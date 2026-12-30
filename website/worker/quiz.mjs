// Fields are prompt, correct answer, its rationale, distractor, misconception.
// Order rotates during rendering. A reader can review both rationales after answering.
export const checks={
attention:[
 ['Two visible keys have equal scores. What are their attention weights?','Half each','Equal exponentials divided by their sum each contribute one half.','One each','Raw scores need normalization. Two weights of one would sum to two.'],
 ['Can the last token affect the first output of a causal attention layer?','No','The causal mask excludes future positions before normalization.','Yes, if its score is high','A masked key has zero weight regardless of its original score.']],
embeddings:[
 ['The answer comes fourth in retrieval. Can a perfect reranker recover it from the top three?','No','The reranker only sees the supplied candidate set.','Yes','Reranking changes order, not membership. Retrieve at least four first.'],
 ['When do cosine similarity and exact Euclidean distance give the same ranking?','For unit vectors','Squared distance then equals two minus twice the cosine.','For any vectors','Unequal lengths can change Euclidean distances without changing directions.']],
mcp:[
 ['Which request discovers the available tools?','tools/list','The client can inspect names and input schemas before proposing a call.','tools/call','That requests execution of a particular tool. Discovery comes first.'],
 ['An order request times out. Does the request ID make it safe to repeat?','No, check the order state','The first call might have succeeded even though the response was lost.','Yes, the ID prevents duplicates','A JSON-RPC ID correlates a response with a request. Exactly-once effects require additional application logic.']],
batching:[
 ['Lengths 2, 4 and 8 share a padded batch. How many token slots are useful?','14 out of 24','The three lengths sum to 14. Three lanes running eight steps expose 24 slots.','24 out of 24','Padding occupies capacity even after a shorter request has finished.'],
 ['What can a continuous scheduler do after one sequence finishes?','Admit a waiting request','At a scheduling boundary the freed capacity can serve another request if memory allows.','Guarantee lower latency for everyone','New work can still contend for compute and cache. Check the latency distribution.']],
gradient:[
 ['For loss w²/2, start at w = 4 and use a learning rate of 0.5. What comes next?','2','Subtract half the gradient, which at this point equals four.','3.5','The learning rate multiplies the gradient. It is not the distance moved.'],
 ['What happens to a nonzero start at learning rate 2 on this curve?','It alternates at constant loss','Each update multiplies the weight by minus one. Its square stays fixed.','It converges in two steps','Convergence needs the absolute multiplier to be below one. This is the boundary.']],
sampling:[
 ['Sample a 6 kHz cosine at 8 kHz. Which frequency gives the same samples?','2 kHz','The tone folds about the 4 kHz Nyquist frequency.','4 kHz','Four is the folding boundary. The original tone lies two kilohertz above it.'],
 ['When should the anti-aliasing filter run?','Before downsampling','Suppress frequencies the new sampling grid cannot represent.','Only after downsampling','Once two tones produce identical samples, a later filter cannot identify the original.']],
economics:[
 ['At 1,000 cases and 72% review, what is the monthly result in the example?','Break-even','The $1,400 fixed and usage-related total plus $3,600 of reviews equals the $5,000 baseline.','$900 profit','That leaves out the monthly subscription. It still applies when reviewers are busy.'],
 ['The team saves time but payroll stays fixed. What belongs in a cash savings forecast?','Only avoidable spending','Separate actual reductions in spending from the potential value of redeployed hours.','All saved hours at salary cost','Valuable spare capacity does not automatically produce a cash saving.']],
rns:[
 ['What are the remainders of 23 modulo 3, 5 and 7?','2, 3, 2','Subtract 21, 20 and 21 respectively to find the remainders.','7, 4, 3','Those are the whole-number quotients. The lanes store what remains.'],
 ['Why does four times 27 reconstruct as 3 in these lanes?','The range repeats every 105','108 and 3 differ by 105, a multiple of all three moduli.','Division rounded the product','The arithmetic is exact modulo 105. The representation cannot distinguish values a full range apart.']],
control:[
 ['A sensor always adds 8 cm. At zero measured error, what is the true signed offset?','−8 cm','The measurement is x plus eight. Setting it to zero gives x equal to minus eight.','0 cm','The controller observes a biased measurement. Zero on the sensor does not prove a true zero.'],
 ['A robot corrects half the measured error per step. What fraction remains after five ideal steps?','1/32','Each update halves the previous measured error, so multiply one half five times.','1/10','Repeated proportional corrections compound. The step count does not simply double the denominator.']],
risk:[
 ['An assistant may draft invitations. Does that authorize sending them?','No','Sending changes external state and needs its own permission check.','Yes, if the draft is valid','A valid format establishes nothing about the authority to send.'],
 ['A gate flags 95% of 20 inappropriate actions. How many misses are expected?','1','The remaining five percent of twenty is one.','19','Nineteen is the expected number caught. Misses are the complement.']],
experiments:[
 ['Success goes from 60% to 63%. What is the absolute increase?','3 percentage points','Subtract the rates directly to measure the absolute difference.','5 percentage points','Five percent is the relative increase, obtained by dividing three by sixty.'],
 ['A 95% interval includes zero. What does that establish?','No clear direction at this threshold','The range is compatible with no effect as well as a difference.','The treatments are identical','An imprecise estimate cannot prove equivalence. That needs a defined margin and adequate precision.']],
diffusion:[
 ['Where does the training target come from in noise prediction?','The sampled noise added to the image','The training process creates the corruption, so it knows the injected noise.','A human labels every noisy pixel','The noise sample itself supplies a target without pixel-by-pixel labeling.'],
 ['At 20% signal retention, how much is a noise prediction error amplified in one-step inversion?','2 times','The multiplier is the square root of 0.8 divided by 0.2, giving two.','4 times','Four is the variance ratio. The amplitude multiplier uses its square root.']],
rnn:[
 ['Each step retains 90% of a signal. What remains after twenty steps?','About 12%','Raise 0.9 to the twentieth power to get about 0.122.','90%','Retention applies to the remaining signal at every step.'],
 ['What can a learned forget gate control?','How much old state is retained','A gate can preserve selected information or let it decay.','Unlimited access to all old inputs','The recurrent state still has a finite size. Retention does not create an unbounded archive.']],
rl:[
 ['Ten points arrive five steps later. At discount 0.8, what are they worth now?','About 3.28','Ten times 0.8 to the fifth power is 3.2768.','8','That would be a delay of just one step.'],
 ['Should a genuine terminal state have future reward in its continuation term?','No','A completed episode has no later reward to bootstrap.','Yes, just like a time limit','An observation cutoff may leave future rewards possible. True termination ends the process.']],
moe:[
 ['Two equal experts out of eight run per token. What share of expert weights is active?','25%','Two divided by eight is one quarter for this token.','75%','That is the inactive fraction, even though all experts still need storage.'],
 ['A batch contains 64 tokens with two assignments each. What is the average across eight experts?','16 assignments','128 assignments divided by eight gives sixteen. Actual peak load can be higher.','8 assignments','That counts each token once despite its two destinations.']],
alignment:[
 ['At zero relative margin, what preference probability does the DPO sigmoid give?','50%','The sigmoid of zero equals one half. Neither answer has a relative advantage.','0%','A zero margin is a tie, not certainty that the chosen answer loses.'],
 ['Reviewers prefer longer responses. Can a higher preference score alone establish factual improvement?','No','A model can learn the length preference independently of correctness.','Yes','Preference and factual accuracy require separate checks when style influences the labels.']],
pricing:[
 ['At $30 revenue, $4 other costs and $0.04 per task, when does contribution reach zero?','650 tasks','The remaining $26 buys 650 tasks at four cents each.','750 tasks','That spends all $30 on tasks and ignores the $4 already committed.'],
 ['How many tasks fit a 60% contribution margin on the same plan?','200','Costs may total $12. Subtract $4 and divide $8 by four cents.','450','That spends the target $18 contribution on tasks instead of retaining it.']],
bandwidth:[
 ['Seven billion weights occupy two bytes each. How much data is one full read?','14 decimal GB','Seven billion times two is fourteen billion bytes.','7 decimal GB','That would require one byte per weight.'],
 ['At 1,000 GB/s, how long must a 14 GB transfer take at minimum?','14 ms','Divide 14 by 1,000 and convert seconds to milliseconds.','1.4 ms','That would require ten times the bandwidth or a tenth of the data.']],
precision:[
 ['At 1% prevalence among 10,000 cases, how many positives does 90% recall catch?','90','There are 100 actual positives. Ninety percent of them are caught.','9,000','Recall uses actual positives as the denominator, not all cases.'],
 ['With 90 true alerts and 495 false alerts, what is precision?','About 15%','Divide 90 by all 585 alerts.','90%','That was the recall in the example. Precision asks how many alerts are truly positive.']],
vision:[
 ['How many 16 × 16 patches fit a 224 × 224 image?','196','There are fourteen patches along each dimension, so fourteen squared overall.','14','Fourteen is only the number across one row.'],
 ['Double both image dimensions at constant patch size. How does dense pair count change?','16 times as many','Four times as many tokens each attend to four times as many positions.','4 times as many','That describes token count. Dense attention pairs grow with its square.']],
agents:[
 ['Two independent price lookups need no shared state. Which baseline is appropriate?','Parallel calls','Neither depends on the other, so they can run concurrently.','Wait for the first result','Serializing independent calls adds a dependency the task does not require.'],
 ['One composed call replaces three model turns. Does this prove fewer downstream operations?','No, count both separately','A server can make several calls on behalf of one client request.','Yes, only one operation remains','The visible call count hides the work performed inside the composed call.']],
retrieval:[
 ['A rewrite may drop an exact product code. What protects the original intent?','Keep the original search alongside the rewrite','The original preserves identifiers while the rewrite can expand semantic coverage.','Use only the paraphrase','There is no guarantee a paraphrase preserves a rare code.'],
 ['A rewrite and reranker both changed. Can the gain be attributed entirely to rewriting?','No, isolate each change','Compare original and rewritten queries under the same reranking policy.','Yes, rewriting runs first','Pipeline order does not isolate the effect of a later reranker.']],
'graph-rag':[
 ['Which task is the better candidate for community summaries?','Find recurring themes across a corpus','Aggregated communities can collect evidence dispersed across many sources.','Retrieve one known invoice number','A direct lookup is a strong baseline for a localized fact and avoids graph construction.'],
 ['Does a plausible summary settle a disputed claim?','No, inspect its underlying passages','Extraction errors can propagate through graph edges and summaries.','Yes, if its community is large','A large community does not independently verify every extracted relation.']],
'speculative-decoding':[
 ['The draft gives a token probability 0.6 and the target gives 0.3. What is its acceptance probability?','0.5','Divide target by draft and cap at one. Here the ratio is one half.','0.3','The target probability alone ignores how often this token was proposed.'],
 ['After rejection, where does the exact correction draw from?','Normalized positive target-minus-draft mass','The correction fills only the probability left over after acceptance.','The unchanged target distribution','A fresh target draw can assign extra mass to tokens already fully covered by acceptance.']],
'prefix-cache':[
 ['Which part of serving benefits directly from an exact shared input prefix?','Processing the prompt','Previously computed keys and values can replace repeated prefill work.','Generating each new answer token','New tokens still need their own decoding steps.'],
 ['Two prompts express the same meaning with different initial tokens. Is that an exact prefix hit?','No','Prefix reuse depends on matching token sequences and relevant cache context.','Yes, if the embedding is close','Semantic similarity does not make the stored attention states interchangeable.']],
lora:[
 ['What learns in a standard LoRA adaptation?','Low-rank correction factors','Their product updates the effective transformation while the original weights stay frozen.','All backbone weights','That describes full fine-tuning, which carries different optimizer costs.'],
 ['Double the rank for one fixed-width projection. How does the factor parameter count change?','It doubles','Each of the two matrices has one dimension equal to the rank.','It quadruples','Both factors grow linearly in rank. Their parameter counts add rather than multiply.']],
'live-asr':[
 ['A caption appears quickly and is revised twice. Which metric captures when the wording settles?','Time to stable output','Measure when the final wording first appears and remains unchanged.','Time to first partial','The first partial can be fast even when it contains errors.'],
 ['Matching text is required across three updates spaced 500 ms apart. What extra wait follows the first match?','1,000 ms','Two more updates must arrive after the initial one.','1,500 ms','The first observation has already happened, leaving two intervals.']],
'visual-retrieval':[
 ['Which case most directly tests the value of preserving page layout?','A table linked to a footnote by position','Layout can encode relationships that flattened text loses.','A unique word in clean text','An exact text search may already solve that task without retaining pixels.'],
 ['A relevant page never enters the candidate set. Can reranking alone recover it?','No','Measure candidate recall before assessing the ordering of retrieved pages.','Yes, with a stronger scorer','The scorer cannot rank a page it never sees.']],
'structured-output':[
 ['A receipt passes JSON Schema validation. What remains to check?','Whether the values match the receipt','Schema checks can enforce form while a valid number still comes from the wrong document.','Nothing, validation proves correctness','A type constraint cannot verify an amount against external evidence.'],
 ['Assume two independent fields are each correct 90% of the time. How often are both correct?','81%','Multiply the two independent probabilities, 0.9 times 0.9.','90%','That is per-field accuracy. Whole-record success requires both events.']],
'astra-6-3':[
 ['Does support for recorded media establish low-latency live conversation?','No, test streaming separately','A recording can provide future context unavailable during live interaction.','Yes, both involve audio','Accepting audio does not establish interruption handling or response time.'],
 ['How should an issuer launch comparison be described?','As issuer-reported evidence','The source and evaluation conditions should travel with the result.','As independent replication','A vendor publishing a result does not make it an independent reproduction.']],
quantization:[
 ['If raw weights move from eight to four bits, what happens to their storage before overhead?','It halves','Each weight uses half as many bits at the same parameter count.','All serving memory halves','Scales, activations and KV caches need separate accounting.'],
 ['Does a low-batch win establish the same ranking at high concurrency?','No, repeat at the target load','Bandwidth, computation and kernel efficiency can change their relative importance.','Yes, smaller weights always win','Compression alone does not determine throughput at every batch size.']],
'training-optimizers':[
 ['One optimizer takes fewer steps to reach the same loss. What else determines time saved?','Elapsed time per step and overhead','Expensive updates and communication can erase a step-count advantage.','Only the final step count','Step counts ignore unequal costs and synchronization.'],
 ['Which comparison addresses a fixed training deadline?','Evaluate quality after equal wall time','Control the model, data and tuning budget, then compare outcomes within the same time limit.','Compare only theoretical FLOPs','A computation estimate omits device utilization and communication time.']]
}
function selfTest(d){
 const lesson=d.island!=null
 const reviewed=d.quiz?null:d.id==='attention'?
  [...checks.attention.map(([q,a,y,b,n])=>[q,a,b,y,n]),...practice.attention].map(q=>[...q,'https://arxiv.org/pdf/1706.03762v7','Attention Is All You Need v7 · §3 and Table 1']):
  Object.hasOwn(reviewedRounds,d.id)?reviewedRounds[d.id]:null
 const questions=reviewed?reviewed.slice(0,2).map(([q,a,b,y,n])=>[q,a,y,b,n]):d.quiz?d.quiz.map(q=>[q.prompt,q.answer,q.why,q.distractor,q.correction]):lesson&&d.questions?d.questions:Object.hasOwn(checks,d.id)?checks[d.id]:[
 ['Which baseline does this review recommend?',d.baseline,'This is the comparison proposed in the evidence record.','Skip the baseline and use the newest release','Without a comparison you cannot isolate the change.'],
 ['Which caveat belongs to this review?',d.limits,'This limitation constrains how far the result can be generalized.','The result holds across every dataset and device','The cited tests support only their reported conditions.']]
 const refs=lesson?[{url:d.url,title:d.source},{url:d.url2,title:d.source2}]:d.sources
 const extra=d.id==='speculative-decoding'?'<a href="https://proceedings.mlr.press/v202/leviathan23a.html">Exact sampling · Algorithm 1</a>':''
 const extraRounds=reviewed?reviewed.slice(2):[]
 const evidence=i=>link(lesson?'#mechanism':'#record',lesson?'Review the mechanism':'Review the evidence')+ (reviewed?link(reviewed[i][5],reviewed[i][6]):(d.quiz?'':extra)+refs.filter(s=>!d.quiz||s.url===d.quiz[i].source).map(s=>link(s.url,s.title)).join(''))
 return '<section id="quiz" aria-label="Self-test"><div class="eyebrow">Knowledge check</div><h2>Self-test</h2><div class="quizScore" role="status">Choose an answer</div>'+
 questions.map(([q,a,yes,b,no],i)=>{
 const right=(d.id.length+i)%2
 return '<fieldset data-key="'+right+'"><legend>'+(i+1)+'. '+esc(q)+'</legend>'+ (right?[b,a]:[a,b]).map(x=>'<button type="button">'+esc(x)+'</button>').join('')+'<div class="why" hidden><strong></strong><div>'+esc(yes)+'</div><div>'+esc(no)+'</div><div class="proof">'+evidence(i)+'</div></div></fieldset>'
 }).join('')+(extraRounds.length?'<button type="button" class="newQuiz" data-bank="'+esc(JSON.stringify(extraRounds))+'">New quiz · question bank</button>':'')+'<button class="retryQuiz" hidden>Try again</button></section>'
}

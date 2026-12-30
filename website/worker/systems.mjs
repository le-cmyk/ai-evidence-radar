// Named lesson records include their own checks. All numerical examples are synthetic.
export const systemsLessons=[
{
 id:'frames',island:12,name:'Streaming audio frames',title:'When is the first frame ready?',
 steps:['Capture','A microphone delivers 16,000 samples per second. Collect a complete window before the first analysis.','Stride','Move the window by a hop of 160 samples. Overlapping samples contribute to more than one spectrum.','Deliver','A causal consumer gets a new feature every 10 ms after the first window. Extra lookahead adds its own delay.'],
 need:'A live caption can feel late even with a fast recognizer. Record when the first sample arrives, when a feature becomes available and when the recognizer commits a word. Those are different clocks.',
 math:'For N samples, window W and hop H, frame j ends at jH + W, using an exclusive endpoint. Requiring that endpoint to fit gives j ≤ (N − W)/H. With zero-based indices there are max(0, 1 + floor((N − W)/H)) complete frames. This assumes no padding and center alignment disabled.',
 example:'One second at 16 kHz gives N = 16,000. With W = 400 and H = 160 the first frame needs 25 ms and 98 frames fit. A longer window improves frequency resolution for a stationary signal, while mixing events over more time. The FFT size must cover the window. Zero padding alone cannot separate two physically unresolved tones.',
 test:'Feed the same recording as one array and as irregular packets. Preserve the unconsumed suffix across calls. Compare every frame and its timestamp before checking word error rate and commit delay. Explicitly decide whether to discard or pad a trailing partial window. A centered offline transform can leak future audio into a streaming comparison.',
 code:'while len(buffer) >= W:\n    emit(spectrum(buffer[:W]), start + W)\n    buffer = buffer[H:]\n    start += H',
 source:'librosa · STFT framing',url:'https://librosa.org/doc/0.11.0/generated/librosa.stft.html',source2:'SciPy · STFT and boundary extension',url2:'https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.stft.html',
 next:'sampling',label:'Window duration in ms · 10 ms hop',min:10,max:60,value:25,calc:'frames',
 questions:[
 ['With a 40 ms window and no padding, when can the first full frame be computed?','After 40 ms','The complete window must arrive first.','After 10 ms','The hop sets spacing between successive frames.'],
 ['What happens to frame count if the hop doubles at fixed window size?','It roughly halves on long recordings','There are half as many valid starting positions in the long-run limit.','It doubles','A larger hop skips more starting positions.']]
},
{
 id:'fusion',island:13,name:'Reciprocal rank fusion',title:'How can two search engines vote together?',
 steps:['Retrieve','Search once by keyword and once by vector similarity. Keep stable document IDs.','Discount','Give each document a contribution of 1/(k + rank) in each list where it occurs. Rank starts at one.','Merge','Sum contributions by ID. Compare a document found twice at rank five to a single first-place hit.'],
 need:'A product code can be easy to match exactly and hard to paraphrase. A description like “quiet enough for a nursery” can favor a semantic match. Their raw scores use different units. Rank fusion lets both contribute.',
 math:'Call the document that ranks fifth twice A. Its score is 2/(k+5). B ranks first once and is absent elsewhere, scoring 1/(k+1). For k ≥ 0, multiply through by the positive denominators. A wins when 2k + 2 > k + 5, or k > 3. At three, a tie rule matters.',
 example:'At k = 1, A gets 0.333 and B gets 0.5. At k = 60, A gets about 0.0308 and B gets 0.0164. High k softens rank differences and rewards overlap. Duplicating a correlated retriever effectively gives its preferences more votes. A missing candidate gets zero from that list.',
 test:'Use equal retrieval budgets and freeze the relevance judgments. Compare each engine, their union recall and fused nDCG at ten. Sweep candidate depth separately from k. At depth four, both fifth-place votes vanish. For L lists of depth D, accumulation costs O(LD) with a hash table before final selection.',
 code:'for ranking in rankings:\n    for rank, doc in enumerate(unique(ranking), 1):\n        scores[doc] += 1 / (k + rank)\nreturn sort_by_score_then_id(scores)',
 source:'Cormack et al. · SIGIR 2009',url:'https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf',source2:'Elastic · RRF implementation',url2:'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion',
 next:'embeddings',label:'Rank constant k',min:0,max:60,value:3,calc:'fusion',
 questions:[
 ['At k = 3, which document wins in this example?','They tie','Both receive one quarter.','The single top hit','Its 1/4 is exactly matched by two contributions of 1/8.'],
 ['Can fusion recover a document absent from every list?','No','Only retrieved IDs enter the accumulator.','Yes, increase k','Changing k only reweights present candidates.']]
},
{
 id:'capacity',island:14,name:'Expert capacity and overflow',title:'Why can an expert overflow while others sit idle?',
 steps:['Route','Send 100 tokens to four experts using top-one routing. Each expert can process 30 tokens in this step.','Skew','Vary the number sent to the busiest expert. Divide the remainder as evenly as possible.','Dispatch','Count excess assignments before any rerouting. Idle slots elsewhere cannot fix them automatically.'],
 need:'Sparse layers save arithmetic by activating a subset of weights. The router can still concentrate demand on one device. The shape of traffic matters even when total capacity looks comfortable.',
 math:'A simple fixed-capacity design allocates C = ceil(fT/E) slots per expert for T tokens and E experts. Here f = 1.2 gives C = 30. Expert e receives nₑ tokens and accepts min(nₑ,C). Subtracting the accepted total from T gives overflow Σ max(nₑ − C, 0). This accounting assumes one assignment per token.',
 example:'For loads 55, 15, 15, 15, only 75 slots are used out of 120. There are 25 excess assignments and 45 unused slots. A residual path may still carry the token representation. Dropless kernels instead allow variable work and can shift the bottleneck to the slowest device.',
 test:'Replay recorded router decisions with fixed inputs. Compare overflow per expert, padding, communication bytes and slowest rank time. Evaluate quality by domain because a rare language may concentrate on one expert. Compare fixed capacity with a dropless implementation under the same token budget.',
 code:'loads = count_by_expert(argmax(router_logits))\naccepted = sum(min(n, C) for n in loads)\noverflow = T - accepted',
 source:'Switch Transformers · JMLR 2022',url:'https://www.jmlr.org/papers/v23/21-0998.html',source2:'MegaBlocks · preprint 2022',url2:'https://arxiv.org/abs/2211.15841',
 next:'moe',label:'Tokens routed to busiest expert',min:25,max:100,value:55,calc:'capacity',
 questions:[
 ['How many assignments overflow at loads 40, 20, 20, 20 and capacity 30 each?','10','Only the first expert exceeds its cap, by ten.','0','Unused slots have no effect without redistribution.'],
 ['Does removing the hard cap guarantee equal work?','No','Experts can still receive unequal loads.','Yes','A dropless implementation can process all assignments while some devices wait.']]
},
{
 id:'kv',island:15,name:'KV cache memory',title:'How much conversation fits on a device?',
 steps:['Store','Each attention layer retains a key and a value for every cached token.','Share','Grouped-query attention lets several query heads read the same key and value head.','Budget','Hold 32 layers and 128 channels per head fixed. Compare 8 KV heads to 32 at two bytes per scalar.'],
 need:'A model can fit in memory at startup and run out midway through a conversation. Weight storage stays fixed while a full-context decoder retains more attention state with each token.',
 math:'A single layer stores two tensors shaped [batch, KV heads, tokens, head width]. Multiply both element counts by bytes per element and layer count L. For a uniform dense batch the total is 2 × L × B × Hkv × T × D × bytes. Query heads do not get their own persistent query cache.',
 example:'For one sequence and eight KV heads the increment is 2 × 32 × 8 × 128 × 2 = 131,072 bytes per token. At 8,192 tokens it is 1 GiB. Using 32 KV heads makes it 4 GiB. This is a comparison of architecture configurations. Changing a deployed model’s head count generally requires weight changes.',
 test:'Warm up the runtime, fix batch size and record allocated memory versus decoded length. Compare the slope with the formula. Look for staircase growth from page allocation, plateaus from sliding windows and differences between reserved and used memory. Separately report weight residency, temporary buffers and allocator overhead.',
 code:'per_token = 2 * layers * kv_heads * width * bytes_per_value\npayload = per_token * sum(active_lengths)\ngib = payload / 2**30',
 source:'GQA · EMNLP 2023',url:'https://aclanthology.org/2023.emnlp-main.298/',source2:'Hugging Face · cache strategies',url2:'https://huggingface.co/docs/transformers/en/kv_cache',
 next:'bandwidth',label:'Context length in units of 1,024 tokens',min:1,max:32,value:8,calc:'kv',
 questions:[
 ['For eight KV heads, what does doubling the retained length do?','Doubles payload','There are twice as many cached positions at fixed precision.','Quadruples payload','The retained K and V arrays have only one sequence dimension each.'],
 ['Which head count controls the stored tensors in grouped-query attention?','KV heads','Each group shares one key and one value head.','Query heads','Several query heads can read the same stored pair.']]
},
{
 id:'queues',island:16,name:'Queueing and serving latency',title:'Why does latency jump near saturation?',
 steps:['Arrive','Requests arrive independently at a constant average rate.','Serve','One worker handles an average of ten requests per second with exponential service times.','Wait','Increase arrivals toward capacity. Bursts take longer to clear as spare capacity shrinks.'],
 need:'A single request can finish quickly in an empty service while users wait seconds at peak demand. A simple queue gives an analytical baseline for designing a load test.',
 math:'In a stationary M/M/1 queue with arrival rate λ and service rate μ, balance gives pₙ₊₁ = (λ/μ)pₙ. Let ρ = λ/μ. The geometric series normalizes to pₙ = (1−ρ)ρⁿ only for ρ < 1. Differentiating the geometric sum gives mean population ρ/(1−ρ). Divide by arrivals per second using Little’s law to get mean response time 1/(μ−λ).',
 example:'At eight requests per second, total time averages 500 ms. Service alone averages 100 ms, leaving 400 ms in queue. At nine, the mean total doubles. Neither number predicts a percentile in a real continuous-batching server. Shared decoding and variable output lengths violate the single independent service assumption.',
 test:'Use open-loop arrivals so the load generator keeps sending while requests wait. Capture enqueue, first token and completion timestamps. Report p50 and p99 separately, include rejections, and repeat with realistic prompt lengths. Stop interpreting steady-state averages if backlog keeps growing.',
 code:'assert 0 < arrival < service\nresponse = 1 / (service - arrival)\nwaiting = response - 1 / service',
 source:'MIT · queueing theory notes',url:'https://web.mit.edu/urban_or_book/www/book/chapter4/4.0.html',source2:'Little · Operations Research 1961',url2:'https://doi.org/10.1287/opre.9.3.383',
 next:'batching',label:'Mean arrivals per second · service rate 10',min:1,max:9,value:8,calc:'queues',
 questions:[
 ['At nine arrivals per second, what is mean response time?','One second','The spare rate is one per second.','100 milliseconds','That is mean service time alone.'],
 ['What happens at equal arrival and service rates in this model?','No finite steady-state mean','The geometric probabilities cannot be normalized at utilization one.','Waiting vanishes','Random arrivals can still form a backlog and there is no spare average capacity.']]
},
{
 id:'calibration',island:17,name:'Probability calibration',title:'Can a model be accurate and overconfident?',
 steps:['Group','Take 100 predictions with the same reported probability for a positive event.','Observe','Exactly 70 events occur. Keep the outcomes fixed and adjust the probability.','Score','Compare the predicted probability with the observed frequency and compute mean squared error.'],
 need:'A forecast of 90% can drive a different decision from a forecast of 55%, even when both predict the same class. Calibration asks whether similar forecasts agree with long-run event frequencies.',
 math:'For binary labels y and constant forecast p, the Brier score averages (p−y)². With positive fraction r, expand r(1−p)² + (1−r)p² to obtain (p−r)² + r(1−r). Only the first term changes with p in this fixed cohort. The second reflects outcome variation inside the group.',
 example:'At r = 0.70, a 0.90 forecast scores 0.25. A 0.70 forecast scores 0.21. Both yield 70% accuracy with a 0.5 threshold. A constant predictor matching prevalence can look calibrated in aggregate yet fail to separate high-risk and low-risk cases.',
 test:'Fit temperature on a validation split, freeze it and compare log loss, Brier score and reliability plots on held-out data. Show bin counts and uncertainty. Repeat by subgroup and time window. A small aggregate gap can hide large opposing errors, and a calibration fit can degrade under distribution shift.',
 code:'errors = [(p - y)**2 for p, y in zip(scores, labels)]\nbrier = mean(errors)\ngap = mean(scores) - mean(labels)',
 source:'Guo et al. · ICML 2017',url:'https://proceedings.mlr.press/v70/guo17a.html',source2:'scikit-learn · calibration and scoring',url2:'https://scikit-learn.org/stable/modules/calibration.html',
 next:'precision',label:'Reported probability in percent',min:0,max:100,value:90,calc:'calibration',
 questions:[
 ['Which constant probability minimizes squared error for 70 positives in 100?','70%','The squared gap vanishes at the empirical frequency.','100%','The 30 negative examples incur a full unit of error each.'],
 ['Does matching the overall event rate establish subgroup calibration?','No','Overprediction in one group can cancel underprediction in another.','Yes','A single mean conceals differences among groups.']]
}
]

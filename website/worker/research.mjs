// Curated evidence. Source editions are pinned where available; live pages carry an observation date.
const reviewed = '2026-12-11';
const source = (title, url, type, edition) => ({title,url,type,edition,observed:reviewed});
const study = (title,url,edition) => source(title,url,'Research paper',edition);
const independent = (title,url,edition) => source(title,url,'Independent evaluation',edition);
const docs = (title,url,edition) => source(title,url,'Documentation',edition);
const release = (title,url,edition) => source(title,url,'Issuer announcement',edition);
const block = (heading,body,...sources) => ({heading,body,sources});
const row = (setting,metric,baseline,challenger,source) => ({setting,metric,baseline,challenger,source});

const mcp=docs('MCP specification','https://modelcontextprotocol.io/specification/2026-07-28','2026-07-28');
const transport=docs('MCP transports','https://modelcontextprotocol.io/specification/2025-11-25/basic/transports','2025-11-25');
const version=docs('MCP versioning','https://modelcontextprotocol.io/docs/2026-07-28/learn/versioning','Current revision observed December 2026');
const codeMode=docs('FastMCP Code Mode','https://gofastmcp.com/docs/servers/transforms/code-mode','Current docs observed December 2026');
const wire=docs('MCP protocol compatibility','https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning','2026-07-28');
const reasonIR=study('ReasonIR, Table 1','https://arxiv.org/html/2504.20595v1','April 2025, v1');
const atlas=independent('Scale MCP-Atlas','https://labs.scale.com/leaderboard/mcp_atlas','April 2026 revised harness, observed 11 Dec 2026');
const tau=independent('τ-bench, §5','https://arxiv.org/html/2406.12045v1','June 2024, v1');
const graph=independent('GraphRAG-Bench Tables 2 and 5','https://arxiv.org/html/2506.05690v3','v3');
const wild=independent('WildGraphBench Table 2','https://arxiv.org/html/2602.02053v1','February 2026, v1');
const msgraph=study('From Local to Global: Graph RAG','https://arxiv.org/abs/2404.16130v2','February 2025, v2');
const cache=independent('KV-cache optimization benchmark Tables 3–4','https://arxiv.org/html/2607.05399v1','2026, v1');
const prefix=docs('vLLM automatic prefix caching','https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/','Stable docs observed December 2026');
const awq=study('AWQ weight quantization','https://arxiv.org/html/2306.00978v5','v5');
const curve=study('CurveK batched speculative decoding','https://arxiv.org/html/2612.05252v1','December 2026, v1');
const lora=study('LoRA, Table 15','https://arxiv.org/html/2106.09685v2','2021, v2');
const qlora=study('QLoRA','https://arxiv.org/abs/2305.14314','May 2023');
const less=independent('LoRA Learns Less and Forgets Less','https://arxiv.org/abs/2405.09673','May 2024');
const capacity=study('Maximizing Capacity Utilization of LoRA Adapters, §4.4','https://arxiv.org/html/2611.17191v1','November 2026 preprint, v1');
const llmbar=independent('LLMBar, Table 2','https://arxiv.org/pdf/2310.07641v2#page=6','ICLR 2024, v2');
const bias=independent('Reliability without Validity, Table 3 and §4.7','https://arxiv.org/html/2606.19544v1','June 2026 preprint, v1');
const schemaStudy=study('JSONSchemaBench','https://arxiv.org/html/2501.10868v1','January 2025, v1');
const vox=study('Voxtral Realtime Table 3','https://arxiv.org/html/2602.11298v1','February 2026, v1');
const iber=independent('ASR tools for Iberian languages, Table 3','https://arxiv.org/html/2609.36920v1','September 2026 preprint, v1');
const av=study('Robust Self-Supervised Audio-Visual Speech Recognition, Table 3','https://arxiv.org/pdf/2201.01763','July 2022, v3');
const vibe=study('VibeVoice-ASR-Streaming, Table 2','https://arxiv.org/html/2609.02812v1','September 2026, v1');

export const research = {
 agents:{
  headline:'Choose the agent loop, then choose the transport',
  task:'Build reliable multi-tool workflows',reviewed,
  summary:'Use deterministic execution for known sequences and model-directed branching when observations change the next action. Measure orchestration and protocol overhead separately.',
  baseline:'Fixed workflow, parallel direct calls, explicit retry policy, verified final state.',
  challenger:'Bounded model-directed orchestration over the same tools; compare direct adapters, MCP and composite operations independently.',
  sections:[
   block('The decision boundary','A fixed workflow works well when inputs and dependencies are known. An agent adds value when deciding the next query, reconciling partial responses or discovering missing inputs. Separate the planner, tool execution, policy checks and final-state verifier. A tool integration can be reused in either design. For predictable write sequences, deterministic steps with idempotency keys make failure recovery easier. For investigation, allow the model to choose reads adaptively, with a deadline and a maximum number of invocations.',mcp,tau),
   block('An accounting example','One user asks for two independent inventory lookups and a synthesis. The first inference emits two tool requests; the host executes them concurrently and submits both results for the second inference. Count one user message, two model responses, two tool invocations, and, if both model and tool servers are remote and catalogs are warm, four outbound requests at the host. The tool server could itself issue two or more downstream requests. Local stdio removes the remote hop at the host but may still make network calls downstream. Parallelism reduces elapsed waiting time while leaving the operation count unchanged.',transport,mcp),
   block('The protocol revision matters','The July 2026 specification declares version metadata per request and supports optional pre-discovery; legacy November 2025 clients initialize first. Pin the negotiated revision and inspect the actual trace, including catalog discovery, pagination, authentication, retries and any initialization exchange. A November 2025 transport trace can have different setup overhead from a current client. Compare cold and warm catalogs and measure tool schemas and response tokens as well as wire latency. Code execution inside a host can group model decisions but still issue many RPCs. A server composite can collapse host calls yet still invoke multiple downstream services.',version,transport,wire),
   block('Host-side code and server-side code','Suppose a first lookup returns an account ID required by the second. A direct agent may consume three inference responses, with two dependent tool invocations. If a code block or fixed composite operation handles both lookups, the model can produce the plan in one response and synthesize the results in the next. FastMCP can host code mode on the client, where each internal invocation still sends a normal tools/call RPC, or on a server. A remote server-side composite can eliminate a host round trip while retaining its internal backend operations. Count catalog reads and execute calls too. A tool budget prevents runaway loops but leaves slow calls possible, so cap elapsed time and verify state if execution stops partway. Use a static composite for a recurring fixed sequence with well-understood errors. Model-generated code becomes worth testing when variable fan-out or conditional results require flexible composition.',codeMode,wire),
   block('How to interpret tool benchmarks','The revised MCP-Atlas scores answers by averaging claim-level rubric scores over each task and counts a pass at 75% or greater coverage. The full set contains 1,000 tasks. In April 2026 the evaluator changed judging and retries and replaced a turn cap with a 100-tool-call limit. Its matched scores establish performance under that harness, rather than isolating the effect of MCP. For write-heavy processes τ-bench checks resulting database state and required user-facing information. The paper reports GPT-4o retail pass^1 around 61% but pass^8 below 25%, demonstrating the importance of repeated trials. Distinguish pass^k (all k trials successful) from pass@k (any success in k).',atlas,tau),
   block('Failure handling','For an irreversible operation, verify exact target and permissions before calling the tool. After a timeout query the destination before retrying. For dependencies, validate returned identifiers instead of inferring missing ones. Treat tool outputs as untrusted evidence, preserving citations and permissions at the host. Log model turns, MCP calls, backend calls and retries under a common task trace.',mcp,tau)
  ],
  measurements:[
   row('MCP-Atlas revised, 1,000 tasks; model effort label xhigh','Claim-threshold task pass rate ↑','GPT-5.4 70.6%','GPT-5.5 75.3%',atlas),
   row('MCP-Atlas revised, public 500; model effort label xhigh','Task pass rate ↑','GPT-5.4 75.4%','GPT-5.5 79.4%',atlas),
   row('MCP-Atlas revised, all 1,000','Task pass rate ↑','GPT-5.2 xhigh 67.6%','GPT-5.4 xhigh 70.6%',atlas)
  ],
  test:'Randomize 200 held-out tasks across fixed, adaptive and composite arms with the same models, tools and deadline. Include missing arguments, injected timeouts and duplicate write attempts. Log success, p50/p95 delay, retries, tokens and cost per verified completion. Adopt the adaptive arm only if verified completion improves by at least 5 points without additional policy violations or a p95 regression above 10%.',
  gap:'The cited model comparison varies the model; it cannot quantify the incremental network cost of MCP or the benefit of agent orchestration. Local measurements and repeated write trials are required.'
 },
 'graph-rag':{
  headline:'Retrieval and GraphRAG: match the structure to the question',
  task:'Ground answers in evolving document collections',reviewed,
  summary:'Hybrid passage search is a strong starting point. Build a graph when multi-hop or corpus-wide synthesis justifies the extra indexing, grounding and refresh costs.',
  baseline:'Lexical + dense search, reranking, cited chunks; add full-document and map-reduce controls.',
  challenger:'Entity/relationship graph and community summaries or graph-guided expansion using the same generation model.',
  sections:[
   block('Build the retrieval pipeline before the graph','Lexical search is valuable for exact names, codes and numbers. Dense embeddings recover semantic paraphrases. Fuse candidates and rerank before loading a bounded context into the generator. For multi-hop questions, expand the original query with one reformulation or follow-up retrieval. Keep the initial query as a control so identifiers are not lost. Retrieval recall and final answer grounding are separate outcomes; a fluent answer can still cite irrelevant passages.',wild,graph),
   block('Query reformulation before heavier indexing','ReasonIR-8B is a retriever adapted from Llama-3.1-8B with synthetic hard queries and documents of varying length. The BRIGHT study compares identical retrieval weights with original and rewritten queries. Improvement in nDCG@10 means the ranked evidence becomes more relevant by that metric. It leaves open recall of an exact identifier and downstream answer correctness. A rewrite model also incurs extra inference cost. A simple routing rule can send identifier-heavy queries directly and use reformulation for conceptual relationships. Assess both candidate sets before deduplicating and reranking, and preserve the original wording in the final generator input.',reasonIR),
   block('What graph construction buys','A graph indexes relationships or hierarchical document structure. Local GraphRAG can expand from entities into neighboring evidence, whereas global search can use community summaries to cover themes across a collection. HippoRAG2 supplies another graph-guided approach. Graph quality depends on extraction and entity linking; a wrong merge may send several later queries to the same incorrect evidence. Track the underlying passage for each edge and summary. For a frequently edited corpus, rebuild or invalidate affected summaries and verify deletion propagation.',msgraph,graph),
   block('Two independent benchmarks expose a reversal','In GraphRAG-Bench, a GPT-4o-mini generator on the novel corpus shows reranked RAG ahead of local GraphRAG on fact questions and behind it on complex reasoning. HippoRAG2 is another strong arm on that corpus. WildGraphBench finds local and global variants can behave very differently: global GraphRAG improves multi-fact accuracy versus NaiveRAG but loses single-fact accuracy. Its summary F1 is also lower. A graph budget is justified by the actual distribution of requests and quality criteria, rather than a single aggregate leaderboard.',graph,wild),
   block('Deployment economics and grounded updates','Track ingest model tokens, graph storage, refresh duration, retrieval latency, context tokens and query volume. An expensive index may amortize over an archive that is read often; it is harder to justify for a short-lived collection. Attach passage references to generated claims and test source deletion, contradictions, aliases and newly added facts. Use direct long-context reading for small documents and compare map-reduce for global themes. Measure unsupported claims alongside answer accuracy to catch hallucinated graph edges.',msgraph,wild)
  ],
  measurements:[
   row('GraphRAG-Bench novel corpus, GPT-4o-mini, fact retrieval','Answer ACC ↑','Reranked RAG 60.92','MS GraphRAG local 49.29',graph),
   row('GraphRAG-Bench novel corpus, GPT-4o-mini, complex reasoning','Answer ACC ↑','Reranked RAG 42.93','MS GraphRAG local 50.93',graph),
   row('GraphRAG-Bench novel corpus, GPT-4o-mini, complex reasoning','Answer ACC ↑','Reranked RAG 42.93','HippoRAG2 53.38',graph),
   row('WildGraphBench, single-fact','Accuracy ↑','NaiveRAG 66.87','MS GraphRAG global 56.52',wild),
   row('WildGraphBench, multi-fact','Accuracy ↑','NaiveRAG 35.08','MS GraphRAG global 47.64',wild),
   row('WildGraphBench, summaries','F1 ↑','NaiveRAG 15.84','MS GraphRAG global 13.78',wild),
   row('ReasonIR-8B, BRIGHT, original vs GPT-4 rewritten queries','nDCG@10 ↑','Original 24.4','Rewritten 29.9',reasonIR),
   row('GraphRAG-Bench §G.3, same novel of about 56K tokens','Index construction duration ↓','MS GraphRAG 292.45 s','HippoRAG2 96.71 s',graph),
   row('Same graph construction study','Total indexing tokens ↓','MS GraphRAG 654,673','HippoRAG2 329,993',graph)
  ],
  test:'Construct a blinded suite of 300 questions split among exact lookup, multiple facts, themes and unanswerable questions. Pin generation model and context budget. Compare reranked hybrid, graph-local, graph-global and direct-text controls. Adopt graph selectively if multi-fact accuracy rises at least 5 points with no more than 2-point loss in citation precision and measured indexing plus query costs fit a declared budget. Repeat after changing facts.',
  gap:'The reported accuracy and F1 are benchmark-specific; the indexing study uses one novel. Production cost and refresh-frequency evidence remain limited. Multilingual and access-filtered graphs need evaluation.'
 },
 'prefix-cache':{
  headline:'Inference: capacity, latency and quality are different objectives',
  task:'Serve models within a cost and latency budget',reviewed,
  summary:'Profile prefill, decode and memory pressure first. Shared prefix caches, weight quantization, KV compression and speculative decoding solve different constraints.',
  baseline:'Optimized full-precision or supported default model, batching and paging, cold/warm traces with the same load.',
  challenger:'Apply prefix reuse, low-bit weights, KV quantization or speculation individually before measuring combinations.',
  sections:[
   block('Prefill versus decode','Attention state stores key and value tensors for prior tokens. Prefill computes this state from inputs, while autoregressive decoding adds output tokens and attends back through it. Exact prefix reuse can avoid work when many requests share a long document or template, but it cannot eliminate the cost of generating new output. Prompt formatting changes and eviction can lower the observed hit rate. Measure tokens reused rather than treating all cache hits equally.',prefix),
   block('Weight quantization versus KV quantization','Low-bit weights reduce parameter storage and weight bandwidth; the best kernel depends on the accelerator, batch and shape. AWQ scales salient channels before quantizing weights. KV quantization targets memory that grows with context and concurrent sequences. Reducing KV precision may allow longer prompts or more active users; dequantization and layout transformations can cost time. Avoid interpreting a memory compression factor as a speedup. Check quality by context length and workload, particularly long summaries and precise numeric answers.',awq,cache),
   block('Measured trade-off','The independent long-context study compares full KV with KIVI, TurboQuant, SnapKV and CaM on two 7–8B model families. The Qasper rows show that compressing the cache can increase time to first token. But on Mistral NarrativeQA above 8K, the reported TurboQuant4 first-token time is lower than All KV. A serving implementation and workload matter as much as bit width. Missing runs, including GovReport with TurboQuant, cannot be treated as performance observations.',cache),
   block('Speculation and traffic','A draft predictor proposes tokens and the target checks them in groups. Accepted depth and surplus compute determine benefit. When the batch is already saturated, draft computation competes with other requests. The December 2026 CurveK study tests adaptive draft length under varying load and target constraints. Its tight service target is first token within 1s and mean per-output-token latency within about 22.8ms; the loose targets are 2s and about 45.5ms. Explicitly separate output correctness guarantees of the chosen sampling implementation from throughput claims. Measure accepted tokens per verification step and keep a plain-decoding fallback.',curve),
   block('Capacity planning','Record accelerator, driver, inference engine, model checkpoint, KV precision, tensor-parallel layout, context/output length distribution, tenant mix and cache state. Replay arrivals rather than timing one synthetic request. Track service-level goodput: valid completed requests meeting first-token and inter-token targets per GPU-hour. Compare cold runs and repeated long prefixes, and add bursts to reveal eviction or queueing regressions.',cache,prefix)
  ],
  measurements:[
   row('Llama-3.1-8B-Instruct, Qasper 4–8K, Table 3','Mean TTFT ↓','All KV 496.82 ms','KIVI4 541.85 ms',cache),
   row('Same model, workload and context band, Table 4','KV memory compression ↑','All KV 1× (reference)','KIVI4 3.17×',cache),
   row('Mistral-7B-Instruct-v0.3, NarrativeQA >8K','Mean TTFT ↓','All KV 4932.28 ms','TurboQuant4 4172.87 ms',cache),
   row('Llama-3.1-8B-Instruct, NarrativeQA >8K','Mean TTFT ↓','All KV 3873.34 ms','TurboQuant4 4273.93 ms',cache),
   row('AWQ Table 5, Mistral-7B-Instruct-v0.2, WikiText-2','Perplexity ↓','FP16 4.14','INT4-g128 4.30',awq),
   row('CurveK Table 3, LLaMA-3.1-8B + EAGLE-3, A100, tight SLO','Highest rate at ≥90% SLO attainment ↑','Vanilla 7.5 req/s','CurveK 10 req/s (BanditSpec also 10)',curve),
   row('Same CurveK trace, loose SLO','Highest rate at ≥90% SLO attainment ↑','Vanilla 12 req/s','CurveK 12 req/s',curve)
  ],
  test:'Replay production-like arrivals at three concurrency levels using identical prompts, output limits and model weights. Require lower cost per correct within-SLO completion and no more than 1-point aggregate task-accuracy loss, with zero additional critical-field errors on long-context probes. Report p95 first-token and inter-token delay, VRAM and cache-hit token fraction.',
  gap:'No comparative benchmark here isolates current weight-quantization kernels across GPU generations. The KV results are means and cannot establish tail-latency guarantees. Joint compression and speculation need matched measurement.'
 },
 lora:{
  headline:'Adaptation: train for behavior and protect what the model knows',
  task:'Specialize a model with limited compute',reviewed,
  summary:'Low-rank tuning can deliver strong task adaptation with few trainable weights. Retention, capacity and dataset regime determine whether it beats prompting or full fine-tuning.',
  baseline:'Prompted and retrieval-augmented model, plus full fine-tuning when feasible.',
  challenger:'LoRA or QLoRA with a measured rank and target-layer sweep, keeping the same data and base checkpoint.',
  sections:[
   block('Select the intervention','Retrieval is a first option for mutable knowledge and source-grounded answers. Prompt examples may suffice for a consistent output format. When repeated behavior needs to change, train an adapter against curated examples. Full fine-tuning changes base parameters and can learn stronger task-specific updates, but it increases optimizer and checkpoint costs and may alter unrelated capabilities.',lora,less),
   block('Mechanism and memory','LoRA represents a weight update as the product of two thin matrices while freezing the original matrix. Rank and selected projections govern trainable capacity. QLoRA stores the frozen pretrained base in a quantized representation and trains adapters, with NF4, double quantization and paged optimizers in the original implementation. The QLoRA authors demonstrated 65B tuning on a single 48 GB GPU. Activation memory and sequence length still matter, and adapter merging or loading many adapters changes serving economics.',lora,qlora),
   block('Accuracy and forgetting','The original GPT-3 175B LoRA experiments show 4.7M trainable parameters can approach full tuning on WikiSQL and exceed it on MNLI validation in the reported arm. The 2024 learning/forgetting study covers programming and mathematics, including instruction tuning and continued pretraining; it demonstrates that ordinary low-rank settings can lag full tuning in specialized learning while preserving more base abilities. Select with a retention suite rather than extrapolating from one benchmark.',lora,less),
   block('Why raising rank is not a universal solution','A November 2026 preprint studies realized effective rank and learning versus forgetting. For standard LoRA, higher nominal rank lowers training perplexity but degrades Wiki and StarCoder perplexity in the study. Effective rank also remains lower than the configured maximum. A capacity regularizer is worth investigating, but perplexity is a proxy: test the downstream behaviors that matter, and hold training tokens fixed for a fair comparison.',capacity),
   block('Training and serving plan','Deduplicate train/eval data, split by source or time to prevent near-copy leakage, and freeze a held-out general-capability set. Sweep rank, target projections and learning rate with the same number of tokens. Measure peak GPU memory and wall time from initialization to converged checkpoint, and record adapter bytes as well as peak activation memory. Check merged inference and dynamic multi-adapter serving with realistic traffic.',less,qlora)
  ],
  measurements:[
   row('GPT-3 175B, WikiSQL validation, Table 15','Accuracy ↑','Full tune 73.8% (175B)','LoRA r_v=2 73.4% (4.7M)',lora),
   row('Same model and arms, MNLI-matched validation','Accuracy ↑','Full tune 89.5%','LoRA r_v=2 91.7%',lora),
   row('November 2026 capacity study, standard LoRA rank sweep','Train perplexity ↓','r=4: 6.10','r=512: 4.38',capacity),
   row('Same rank sweep, Wiki retention corpus','Perplexity ↓','r=4: 13.62','r=512: 15.53',capacity),
   row('Same rank sweep, StarCoder retention corpus','Perplexity ↓','r=4: 3.93','r=512: 4.18',capacity)
  ],
  test:'Hold data, checkpoint and evaluation identical across prompting, LoRA, QLoRA and feasible full tune. Require at least 5 points target-task improvement against prompting, at most 2 points retention loss, and a training/serving cost reduction against any equally accurate full-tuned checkpoint. Repeat the best two settings on three seeds and evaluate on a temporal holdout.',
  gap:'GPT-3 results are historical; rank, data regime and retention vary by checkpoint. The cited 2026 work is a preprint and does not establish multilingual extraction or multi-adapter serving performance.'
 },
 'structured-output':{
  headline:'Evaluation: measure correctness, validity and judge reliability',
  task:'Build evaluation gates for model releases',reviewed,
  summary:'Combine exact checks, evidence-backed field evaluation and calibrated human review. Audit model judges on held-out, swapped and adversarial examples.',
  baseline:'Human-adjudicated sample, deterministic constraints, executable tests and a frozen held-out corpus.',
  challenger:'Schema-constrained generation plus calibrated LLM judge, abstention and a targeted review queue.',
  sections:[
   block('Three distinct denominators','A JSON grammar can constrain shape and value types. Evaluate schema validity on all attempts, then semantic correctness against the original source, and finally end-to-end completion. Penalize unsupported numbers and invalid cross-field relationships. JSONSchemaBench studies coverage and performance of constrained generation frameworks; framework support for a schema does not imply every populated field is supported by evidence. Measure compilation time and token latency separately.',schemaStudy),
   block('A judge is another model under test','Pairwise preference can be cheaper than reference-level scoring, but judge preference may track style instead of exact instruction compliance. LLMBar evaluates manually labeled pairs including adversarial examples. Adding rules, criteria and reference helps on mean accuracy while hurting one subtask in Table 2. A release gate should cover multiple failure slices and include checks for answer position, verbosity and ambiguity. A judge disagreement should route to review when correctness matters.',llmbar),
   block('Repeatability and systematic bias','The June 2026 independent preprint compares 21 judges using MT-Bench, JudgeBench and RewardBench. MT-Bench position bias is the absolute deviation of first-position wins from 0.5 across swapped evaluations. Gemini 2.5 Flash and Qwen 3 8B can be highly repeatable while preferring positions; a deterministic judge may repeatedly make the same error. Calibrate against expert labels, randomize order, and preserve judge ID, prompt and scoring version so drift can be diagnosed.',bias),
   block('Constraint engines have distinct performance profiles','In JSONSchemaBench, the llama.cpp backend comparison includes Guidance and Outlines. The study times grammar construction, first-token response, and subsequent tokens on multiple schema families. A framework that compiles a large grammar slowly may still be appropriate when the grammar is reused over many requests, while a dynamic constraint engine can reduce cold-start cost. The experiment reports medians, and the tested engine versions represent the published configuration. When a schema feature is unsupported, count it in the coverage denominator rather than restricting the speed test to successful schemas without disclosing the selection. Cache grammars by canonical schema and version; also time cold calls and nested variants.',schemaStudy),
   block('Design for shifts and abstention','When a source lacks an answer, let the system return an explicit unknown and score unsupported guesses as failures. Report coverage, selective accuracy and false abstentions separately. Pin version and compare across a time-split dataset, with contiguous documents kept in a single split. Interleave examples that tempt a fluent but unsupported response. Hold out a human-reviewed acceptance set from prompt and judge iteration. Report uncertainty with a paired bootstrap and examine domain-specific errors before rolling out.',llmbar,bias,schemaStudy)
  ],
  measurements:[
   row('LLMBar GPT-4-based evaluator, Table 2 overall mean','Accuracy ↑','Vanilla 77.2%','Rules + metrics + reference 85.4%',llmbar),
   row('Same experiment, GPTOut slice','Accuracy ↑','Vanilla 76.6%','Rules + metrics + reference 72.3%',llmbar),
   row('MT-Bench, AB/BA paired audit','Position bias ↓','Gemini 2.5 Flash 0.125','Gemini 2.5 Pro 0.002',bias),
   row('Same audit','Position bias ↓','Qwen 3 8B 0.192','GPT-5.4-mini 0.013',bias),
   row('JSONSchemaBench, llama.cpp backend, GitHub Medium schemas','Median TTFT ↓','Outlines 8.38 s','Guidance 0.54 s',schemaStudy),
   row('Same framework experiment','Median TPOT ↓','Outlines 46.57 ms','Guidance 7.57 ms',schemaStudy)
  ],
  test:'Before deployment, label 300 examples with two reviewers and adjudicate disagreements. Compare both candidate pipelines under the same input corpus. Require no schema failures, at least 95% critical-field correctness, and judge agreement above a predeclared 90% on a separate test set; reject a configuration if swapping answer order changes more than 5% of binary decisions. Report confidence bounds and review every severe error.',
  gap:'These judge studies evaluate specific tasks and older model versions, and the newer study is a preprint. No benchmark here proves the suitability of a current judge for a particular domain, or estimates its real-world cost under repeated calls.'
 },
 'live-asr':{
  headline:'Real-time speech: optimize the time to stable, correct words',
  task:'Choose live caption and audiovisual recognition systems',reviewed,
  summary:'Test native streaming against chunked offline models on the actual language, noise, speaker and latency mix. Treat configured model delay, compute throughput and displayed-caption latency as separate metrics.',
  baseline:'Chunked offline ASR, explicit endpointing and stable-prefix policy; audio-only control.',
  challenger:'Native streaming with adjustable delay; add speaker attribution or aligned video when needed.',
  sections:[
   block('How a streaming recognizer waits','An offline Whisper-style encoder sees a whole segment, so a streaming wrapper must repeatedly decode chunks and decide when to commit tokens. A causal encoder operates on present and past frames. Voxtral Realtime couples a causal encoder to a decoder trained to emit after a configured delay. The issuer reports a 4.4B configuration with 80ms audio/text frames. Output quality improves with lookahead delay on the same model, which creates a practical curve for subtitles versus interactive speech.',vox),
   block('Latency from mouth to display','Timestamp audio capture, packet arrival, decoding start, first partial, each revision, stable word and final caption. Configured algorithmic delay omits the network, queue and UI; real-time factor is inference duration divided by audio duration. A low RTF supports processing throughput but does not specify when a viewer sees the first stable word. Track finalization separately and compare normalized WER plus proper-name and critical-number error rates.',vox,iber),
   block('Independent language evaluation','The September 2026 Iberian-language evaluation uses a single RTX 3090 and sequential utterances, with Voxtral at its default delay. Whisper-large-v3 has lower macro WER than Voxtral Realtime on that particular language mix. The independent timing is RTF and not a direct measure of live display delay. Different language coverage and test-set weighting explain why an issuer benchmark can tell a different story. Test every language or dialect that the product supports rather than using one global average.',iber),
   block('Visual context and speakers','If the task needs a visible target speaker under overlapping sound, audio-visual recognition can use mouth movements to disambiguate. The 2022 AV-HuBERT matched noise experiments demonstrate this benefit under the specific labeled LRS3 setting, with smaller gains in clean audio. In production, missing faces, poor lighting, desynchronization and cuts can disrupt the video signal. Speaker-attributed ASR is another requirement: VibeVoice-ASR-Streaming reports lower speaker-attributed error than Azure ConversationTranscriber across its MLC challenge average, despite higher ordinary recognition error. Check speaker labels as well as words.',av,vibe),
   block('Choose a product threshold','For conversation, low time to stable words can matter more than perfect punctuation. For accessibility and archives, speaker identity and accurate names may dominate. Run the same audio bytes and arrival timing through every configuration. Replay packet gaps, long pauses, cross-talk and multilingual switches. Track real streaming sessions and count missing segments, revision bursts and delayed finalization. Evaluate video only on synchronized scenes and include an audio fallback.',vox,av,vibe)
  ],
  measurements:[
   row('Voxtral Realtime, FLEURS macro average, same model','WER ↓','240ms configured delay 10.80%','480ms delay 8.72%',vox),
   row('Same FLEURS test','WER ↓','480ms delay 8.72%','960ms delay 7.70%',vox),
   row('Iberian-language study, RTX 3090, macro across languages','WER ↓','Whisper-large-v3 19.34%','Voxtral Realtime default 48.47%',iber),
   row('Same sequential utterance benchmark','Median RTF ↓','Whisper-large-v3 0.0872','Voxtral Realtime 0.7258',iber),
   row('AV-HuBERT LARGE, noisy pretraining, LRS3 433h labels','Noisy WER ↓','Audio-only 25.8%','Audio + video 5.8%',av),
   row('Same audiovisual setup, clean audio','Clean WER ↓','Audio-only 1.6%','Audio + video 1.4%',av),
   row('VibeVoice report, MLC-Challenge language average','Speaker-attributed cpWER/cpCER ↓','Azure CT 27.06','VibeVoice 7B 22.75',vibe),
   row('Same MLC-Challenge average','Recognition WER/CER ↓','Azure CT 15.43','VibeVoice 7B 17.09',vibe)
  ],
  test:'Replay a representative 10-hour corpus in real time, with a language, noise and overlapping-speaker breakdown. Set the p95 viewer-visible stable-word target in advance (for example 1.2s for captions), accept at most a 1-point WER regression and reject critical-name or number regressions. Compare revisions/minute, finalization, speaker error, memory and cost. For audiovisual, repeat with delayed or missing frames.',
  gap:'No cited comparison gives matched p95 viewer-visible stable-word latency across all candidates. The audiovisual result is historical and the newer speaker-attribution and independent language studies are preprints.'
 }
};
export const benchmarkSnapshots = [{
 name:'Terminal-Bench 4.1',effective:reviewed,source:independent('Artificial Analysis Terminal-Bench 4.1','https://artificialanalysis.ai/evaluations/terminalbench-4-1','4.1 snapshot'),
 scope:'66 terminal tasks, mini-swe-agent, pass@1 averaged over three repeats per task. The 4.1 revision updates verifiers from 4.0.',
 results:[['Kimi K3.1 Pro','68.2%'],['GPT-6.3 Astra (Xhigh)','66.7%'],['GPT-6.3 Astra (Max)','66.2%']]
}];
export const releaseCatalog = [
 {date:'2026-02-04',model:'Voxtral Transcribe 2',detail:'Streaming Realtime with Apache 2.0 weights and batch Mini Transcribe V2 with speaker labeling.',source:release('Mistral AI release','https://mistral.ai/news/voxtral-transcribe-2/','2026-02-04'),guide:'live-asr'},
 {date:'2025-08-05',model:'gpt-oss 120B / 20B',detail:'Apache 2.0 weights. Issuer lists a single 80 GB GPU for 120B and 16 GB memory for 20B.',source:release('OpenAI release','https://openai.com/index/introducing-gpt-oss/','2025-08-05'),guide:'prefix-cache'}
];

// A group names the exact source for the calculations or interpretation below it.
// Each line carries prompt | key | alternative | worked explanation.
const reviewedRounds={}
function study(id,url,title,lines){
 const list=reviewedRounds[id]??=[]
 for(const line of lines.trim().split('\n')){
  const [prompt,key,other,why]=line.split('|')
  if(line.split('|').length!==4 || !prompt || !key || !other || key===other || !why || list.some(q=>q[0]===prompt))throw Error('Check question in '+id)
  list.push([prompt,key,other,why,'Review · '+title,url,title])
 }
}
const unitCost='https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point'
study('economics',unitCost,'SBA · Break-even point in units, applied to avoided cost',`
A manual case costs $8. Automation costs $3 per case before setup. What funds setup per case?|$5|$8|Only the $8 avoided minus $3 incurred contributes to recovery.
Monthly setup is $450. Net savings are $4 per case. First whole volume with no loss?|113|112|450/4 is 112.5. At 112 cases the shortfall is $2.
At 500 cases, $3 net savings each and $900 fixed, what remains?|$600|$1,500|The $1,500 contribution must cover $900 first.
At $1,000 fixed and 200 cases, how much net saving per case breaks even?|$5|$0.20|Spread $1,000 over 200 cases. Reversing the ratio gives cases per dollar.
A $7 baseline includes $4 of rent that continues unchanged. The remainder disappears. What is avoidable?|$3|$7|Only $7 minus $4 disappears. Continuing rent cancels between options.
Review costs $6 on 25% of cases. Expected review cost per incoming case?|$1.50|$4.50|Multiply $6 by the reviewed share, not the share that passes untouched.
Processing costs $2 per attempt. Every case gets one attempt and 20% get one retry. Expected cost per case?|$2.40|$2.50|There are 1.2 attempts on average. The geometric series would require repeated retries.
Avoided cost and variable cost both equal $3. Fixed cost is positive. Which volume recovers it?|No finite volume|One case per fixed dollar|Zero contribution leaves fixed cost unpaid at every volume.
Variable cost exceeds avoided cost by $1. What does adding 100 identical cases do?|Widens loss by $100|Narrows loss by $100|Each additional case has negative contribution even after setup.
A $600 setup lasts six months. Ignore discounting. At $2 saved per case, what constant monthly volume recovers it by month six?|50|300|300 cases are needed across all six months together.
Setup doubles while contribution triples. New break-even volume relative to old?|Two thirds|Three halves|Fixed cost is the numerator. Contribution is the denominator.
A system saves $5 on 80% of cases and loses $5 on the rest. Mean contribution?|$3|$4|The profitable group adds $4 and failures subtract $1 per incoming case.
With $2 margin and capacity 300, can $700 fixed be recovered in one period?|No, short by $100|Yes, with $100 left|Capacity caps total contribution at $600.
Two plans cost 100 + 3n and 400 + n dollars. Where do they tie?|150 cases|100 cases|The $300 fixed premium buys $2 lower cost per case.
A finished pilot cost $2,000 either way. Include it in the incremental renewal threshold?|Exclude it|Charge it only to renewal|A cost identical under both choices cancels when subtracting them.
Saving five minutes at $60/hour frees how much capacity value at that rate?|$5|$3|Five sixtieths of an hour times $60 is $5. Payroll savings still require avoidability.
Margin is $4 before a $1 quality reserve. How does a $600 threshold change?|150 to 200 cases|150 to 180 cases|The denominator falls to $3. Divide 600 by 3.
A $100 fee starts above 50 cases. At $2 margin, how much contribution remains at 51 after the fee?|$2|$102|The threshold triggers the entire fee. Subtract $100 from $102.
At 100 cases with $8 avoidable and $500 fixed, maximum variable cost at break-even?|$3|$5|Each case must cover $5 of fixed cost, leaving $3 for variable work.
Only 60% of 500 monthly cases qualify. At $2 saved per qualifying case, maximum affordable monthly fee?|$600|$1,000|Only 300 cases contribute. Multiply by $2.`)
study('pricing',unitCost,'SBA · Price, variable cost and contribution margin',`
A $40 plan costs $10 to serve. Contribution as a fraction of revenue?|75%|300%|Divide the $30 surplus by $40 revenue. Dividing by cost gives markup.
A plan costs $12 per subscriber. Price required for 60% contribution margin?|$30|$19.20|Cost can be 40% of price. A 60% markup uses the wrong base.
A $50 plan promises 70% margin. What cost budget follows?|$15|$35|The reserved contribution is $35, leaving $15 for service.
A $30 plan has $6 base cost and $0.08 per task. Maximum tasks at 60% margin?|75|150|Allowed cost is $12. Subtract $6 before dividing by eight cents.
At $20 revenue and $4 base cost, maximum affordable provider cost per task at 200 tasks and zero contribution?|$0.08|$0.10|Divide the $16 remaining budget by 200.
A plan includes 100 tasks. Each costs the provider two cents. At 80 tasks what usage cost has accrued?|$1.60|$0|Included means no extra invoice. All 80 tasks still incur cost.
An extra task earns $0.09 and costs $0.06. Contribution from 1,000 extras?|$30|$90|Subtract the six-cent marginal cost before multiplying.
A 20% discount on $50 leaves costs at $20. New margin?|50%|40%|Revenue becomes $40 and contribution $20. Divide by the new revenue.
Two subscribers pay $10 each. Costs are $2 and $14. Combined contribution?|$4|−$4|Revenue totals $20 against $16 cost. The heavier user alone loses $4.
At $8 contribution per account, how many accounts fund $4,000 of platform cost?|500|32,000|Divide overhead by account contribution to get account count.
A customer prepays $120 for twelve equal months. Service costs $8 monthly. Monthly contribution under even allocation?|$2|$112|Allocate $10 monthly and subtract $8 for that same month.
Heavy users cost $18 and light users $2. If one quarter are heavy, average cost?|$6|$10|Weight $18 by one quarter and $2 by three quarters.
A $12 plan has $3 base cost. Task cost doubles. What happens to the break-even task allowance?|Halves|Falls by $3 worth of tasks|The $9 usage budget stays fixed. Twice the unit cost buys half the tasks.
A 5% fee applies to $60 revenue. Other costs are $27. Contribution?|$30|$33|The fee takes $3 in addition to the $27 cost.
A $10 upgrade adds $6 usage and $5 support. Incremental contribution?|−$1|+$4|Both new costs count. The $4 after usage cannot cover $5 support.
At $15 revenue with $9 cost, what additional cost preserves at least 30% margin?|$1.50|$4.50|Reserve $4.50 from the current $6 surplus.
Five generated attempts cost $0.40 each. Four are accepted. Cost per acceptance?|$0.50|$0.40|Spread all $2 of spend over four accepted results.
Two tiers earn $100 and $300 with margins 20% and 60%. Combined margin?|50%|40%|Sum $20 and $180 and divide by $400. Equal weighting ignores tier size.
A $25 plan costs $5 plus $0.30 per task. Last whole task count without a loss?|66|67|The $20 budget covers 66.67 tasks. Round down to stay within budget.
A customer moves from 90 to 110 tasks. Only tasks above 100 earn $0.20 extra. All cost $0.05. Change in contribution?|+$1|+$3|Ten billable extras earn $2. Twenty new tasks cost $1.`)
study('rl','https://www.andrew.cmu.edu/course/10-703/textbook/BartoSutton.pdf','Sutton & Barto, 2nd ed. · §3.3, equations 3.7–3.9',`
Rewards 2, 4, 8 then stop. With discount 0.5 what is the return?|6|14|The contributions are 2, 2 and 2. Fourteen ignores discounting.
A reward of 16 is paid on the third transition only. Discount 0.5. Present value?|4|2|The first reward has exponent zero, so the third receives two factors.
Discount zero. Rewards −2 then 100. What is the return?|−2|0|Only the immediate reward survives, including its sign.
An episode pays 3, −5 and 1. With unit discount what is the return?|−1|−⅓|The episodic return adds rewards without dividing by episode length.
Immediate reward 1, next return 10 and discount 0.8. Current return?|9|8.8|Add 1 after discounting 10. Discounting the entire sum delays the first reward.
Current return 7, immediate reward 3 and discount 0.5. Next return?|8|2|Subtract 3 then divide by 0.5 to undo the recursion.
A constant reward of 2 continues forever with discount 0.75. Return?|8|6|Solve G = 2 + 0.75G. The first payment is immediate.
An infinite stream pays one each step with unit discount. Finite total?|No|Yes, one|Partial sums grow without bound. One is the average reward.
Choose 5 now or 8 one step later, no other reward. Discount 0.6. Which wins?|5 now|8 later|The later reward is worth 4.8 today.
At what discount do 3 now and 4 one step later tie?|0.75|0.25|Set 3 equal to four times the discount.
A final transition pays −4. What return does the preceding state see with no further rewards?|−4|0|The terminal state contributes no continuation, but the transition still pays −4.
A path earns −1 at each transition until termination. With no discount which is better?|Three transitions|Five transitions|−3 exceeds −5. Every extra step adds a penalty.
Delay an entire positive reward sequence by one empty step at discount 0.9. How does its return change?|Multiply by 0.9|Subtract 0.9|Each term gains one power of the discount.
Two trajectories share a first reward. Their next returns differ by 6. Discount 0.25. Present gap?|1.5|4.5|The common reward cancels. Multiply the difference by 0.25.
A two-step episode receives an extra 1 each step. Discount 0.5. Return increase?|1.5|2|The second increment contributes half as much as the first.
An unending stream has rewards bounded in magnitude by 3. At discount 0.9 what upper bound follows for absolute return?|30|27|Sum the geometric bound starting at exponent zero.
The next return is unknown. Can the current return reveal it when discount is zero?|No|Yes, subtract the first reward|Every possible continuation is multiplied by zero.
Two outcomes pay 10 or 0 immediately with equal probability. Expected return?|5|10|The mean weights each realized return by one half.
A reward of 8 is followed forever by zeros. Does changing discount from 0.2 to 0.9 affect its value now?|No|Yes, it rises by 5.6|Only the first term is nonzero and has coefficient one.
At discount 0.5 a repeating pair pays 1 then 0 forever. Return?|4/3|2|Two steps restore the same stream. Solve G = 1 + 0.25G.`)
study('rns','https://mathworld.wolfram.com/ChineseRemainderTheorem.html','MathWorld · Chinese Remainder Theorem and modular reconstruction',`
Moduli 3, 5 and 7 give how many distinct unsigned values?|105|15|Pairwise coprime lane sizes multiply, giving 3 × 5 × 7.
With moduli 3 and 5, largest canonical unsigned value?|14|15|There are 15 representatives starting at zero. Fifteen wraps.
Encode 23 in lanes 3, 5 and 7 in that order.|(2,3,2)|(1,3,2)|Subtract 21, 20 and 21 respectively to obtain the three remainders.
Which unsigned representative below 15 gives residues 2 mod 3 and 1 mod 5?|11|6|Both give 1 mod 5. Only 11 gives 2 mod 3.
Which pair guarantees a full product range?|8 and 9|8 and 10|Eight and nine have no common factor above one. Ten shares two with eight.
Can x be even and also 3 mod 4?|No|Yes, x = 6|Every number 3 mod 4 is odd. The shared factor creates a conflict.
What is the first positive repeat period for lanes 4 and 6?|12|24|A repeat must be divisible by both. Twelve is the smallest such number.
Add 4 and 3 in a mod 5 lane. Result?|2|7|Reduce the sum 7 by one modulus.
Multiply residues 4 and 6 modulo 7.|3|4|24 minus three groups of seven leaves 3.
Subtract 5 from 2 modulo 7. Nonnegative result?|4|3|Add 7 to −3. Taking the magnitude changes the residue.
What represents −1 modulo 11 in the canonical unsigned interval?|10|1|Ten differs from −1 by exactly one modulus.
Which number inverts 3 modulo 5?|2|3|3 × 2 leaves 1, whereas 3 × 3 leaves 4.
Does 2 have a multiplicative inverse modulo 6?|No|Yes, 3|Every multiple of 2 is even modulo 6. None gives 1.
With modulus product 105, which partial product isolates the mod 5 lane before scaling?|21|35|Divide 105 by 5. The result vanishes modulo 3 and 7.
Which coefficient is 1 mod 3 and zero mod 5 and 7?|70|35|Both are multiples of 35, but 35 leaves 2 modulo 3.
A lane vector is zero everywhere for 3, 5 and 7. Must an unrestricted input have been zero?|No, 105 also fits|Yes, only zero|Uniqueness holds within a single period.
At unsigned range size 105, unsigned inputs 90 and 30 are added. Decoded canonical result?|15|120|Subtract one full period from 120.
To distinguish all integers from 0 through 105 inclusive, is period 105 sufficient?|No|Yes|Both endpoints map to the zero vector. There are 106 inputs.
Append a coprime lane of size 11 to period 105. New period?|1,155|116|Independent choices multiply the range by 11.
A residue is 2 modulo 5. Can that lane alone distinguish 7 and 12?|No|Yes|Both differ from 2 by multiples of 5. A second compatible lane can distinguish them.`)
study('experiments','https://www.statsmodels.org/stable/generated/statsmodels.stats.proportion.confint_proportions_2indep.html','statsmodels · confint_proportions_2indep, parameters and estimands',`
Arm one has 60 successes in 80 trials. What belongs in count1?|60|80|count1 records successes. nobs1 records all trials.
Thirty successes and ten failures. What is nobs for that arm?|40|30|Add both outcomes to obtain the denominator.
Rates are 0.72 and 0.60. What is the first minus second difference?|12 percentage points|20 percentage points|Subtract the rates. Twenty percent is the relative increase.
Rates are 0.30 and 0.20. First-to-second risk ratio?|1.5|1.1|Divide 0.30 by 0.20. Adding the absolute difference to one mixes scales.
At probability 0.8 what are the odds of success?|4|0.8|Odds divide 0.8 by the remaining 0.2.
Rates are one half and one quarter. What is the odds ratio?|3|2|The odds are 1 and 1/3. Two is the risk ratio.
Swap arms when the rate difference was +0.08. New difference?|−0.08|0.92|Reversing subtraction negates the estimate.
Reverse a nonzero risk ratio of 2.5. New ratio?|0.4|−2.5|Switching numerator and denominator takes the reciprocal.
Which difference represents equal rates?|Zero|One|Subtracting a probability from itself gives zero.
Which odds ratio represents equal positive finite odds?|One|Zero|Identical positive odds divide to one.
For nominal 99% coverage what alpha is required?|0.01|0.99|Coverage equals one minus alpha.
Would 0.10 alpha produce a nominal 95% interval?|No, 90%|Yes, 95%|The stated alpha is the total excluded probability, not a per-side coverage setting.
Same cases scored twice. Is the independent-sample assumption automatic?|No, observations are paired|Yes, there are two scores|Shared cases can correlate outcomes. The documented routine assumes independent samples.
A control has zero observed successes and treatment has some. Is the raw treatment/control risk ratio finite?|No|Yes, it is zero|A positive numerator divided by zero has no finite value. Corrections change the estimator.
Treatment has 45/50 successes, control 60/100. Which rate is larger?|Treatment|Control|Compare 90% with 60%. Counts alone favor the larger arm.
A difference interval spans −0.02 to 0.09. Is equal performance excluded?|No|Yes|The difference under equality is zero, inside the interval.
A risk ratio interval runs from 0.98 to 1.20. Is a reduction compatible with it?|Yes|No|Values below one correspond to lower treatment risk.
A required improvement is 5 points. The difference interval is 2 to 9 points. Does the entire interval clear the target?|No|Yes|The positive lower limit still falls three points short.
Success rates change from 1% to 2%. What is the absolute gain?|One percentage point|100 percentage points|The relative gain is 100%, but the difference is 0.01.
Two arms both have rate 0.25 and different sample sizes. Raw risk ratio?|1|Depends on their sizes|The ratio uses normalized rates. Size affects uncertainty separately.`)
study('prefix-cache','https://raw.githubusercontent.com/vllm-project/vllm/v0.8.5/docs/source/features/automatic_prefix_caching.md','vLLM 0.8.5 · Automatic Prefix Caching, workloads and limits',`
Which work can a warm matching prefix skip?|Repeated prefill|All future decoding|The reusable state covers existing input tokens. New outputs still need generation.
Two requests start with different IDs and end with identical manuals. Does the shared suffix alone make the manual a shared prefix?|No|Yes|A common end does not repair the different initial context.
Where should a variable question go if a fixed document must form the reusable prefix?|After the document|Before the document|Keep the longest invariant sequence at the beginning when semantics permit.
A conversation appends one turn to an unchanged history. Which portion can be reused?|Previous history|Only the new turn|Existing keys and values cover earlier tokens, not unseen text.
An empty cache receives its first document. How much prior document work can it skip?|None|All but the query|No matching state is present yet.
Four requests share a 2,000-token document. Perfect retention after the first. How many document-token evaluations are avoided?|6,000|8,000|Three later requests skip 2,000 each. The first builds state.
A shared 800-token prefix precedes 200 unique tokens. Fraction of input tokens reusable on a full hit?|80%|100%|Only 800 of 1,000 tokens belong to the shared prefix.
Prefill is 40 ms, decode 360 ms. Ideal maximum total time reduction from reuse alone?|10%|90%|Only 40 of 400 ms can disappear.
At 60% hits saving 50 ms each, mean saving before overhead?|30 ms|50 ms|Multiply the conditional saving by the hit probability.
Lookup costs 10 ms per request. Hits save 40 ms. At what hit rate is net saving zero?|25%|20%|Set 40 times the hit fraction equal to 10.
Cold latency 500 ms, warm 300 ms. With one cold and three warm calls, mean?|350 ms|400 ms|Sum 500 and 900, then divide by four.
A full hit removes 150 ms from 600 ms. What is the speedup factor?|1.33× approximately|1.25×|Divide 600 by 450. A 25% time reduction differs from a 25% speedup.
Equal 100 ms prefill savings. Which workload has the larger relative improvement?|200 ms total|1,000 ms total|The same saving removes half of 200 but only a tenth of 1,000.
Two isolated replicas receive the same prefix once each from empty caches. How many initial fills?|Two|One|Each replica must build its own state under the isolation assumption.
A retained prefix is evicted before the next call. Does the old request still guarantee a hit?|No|Yes|Reuse requires the state to remain available.
Which timing isolates prefix savings more directly?|Time to first token|Mean spacing of later tokens|Prefill precedes the first output. Subsequent decoding is outside APC’s direct savings.
Ten sequential requests each share a 100-token prefix and add 20 different tokens. Ideal total input work in token evaluations?|300|200|Count the initial 100 once and all ten suffixes.
A hit saves 90 ms but routing adds 110 ms. Net effect?|20 ms slower|20 ms faster|The added wait exceeds the avoided work by 20 ms.
Should a warm-only latency sample represent a workload with 40% misses?|No|Yes if the sample is large|Sample size cannot restore the omitted cold requests. Mix both conditions.
A stable header ends after 30 tokens. The next token differs. How long is the exact common prefix?|30 tokens|31 tokens|The first differing token is outside the shared context. Implementation granularity may shorten reuse further.`)
const authDoc='https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization'
const toolDoc='https://modelcontextprotocol.io/specification/2025-06-18/server/tools'
study('risk',authDoc,'MCP 2025-06-18 · Access Token Usage and error handling',`
A protected request lacks authorization. Expected status?|401|403|Missing authentication falls under authorization required. Insufficient scope is separate.
A valid identity lacks the required permission. Which status fits?|403|400|A permission refusal differs from a malformed request.
A malformed authorization request arrives. Which response describes it?|400|401|The request itself is invalid, so the documented category is Bad Request.
A token was issued to another service. May a server accept it on signature validity alone?|No|Yes|The receiving server must also validate its intended audience.
Which limits the time a leaked token remains useful, all else equal?|Short lifetime|Long lifetime|Earlier expiration narrows the remaining validity period.
A user may read but lacks write scope. Does recognizing that user authorize a write?|No|Yes|Identity and permission for the requested operation are separate checks.
A valid token has expired. Is wider scope the appropriate fix?|No, obtain valid authorization|Yes, request all permissions|Expiry concerns token validity. More permissions do not extend it.
Of 50 requests, 7 lack authorization and 3 have insufficient scope. How many fall under 403?|3|10|The seven missing credentials belong to the 401 category.
A service accepts a token meant for any resource in its organization. Which check is missing?|Intended audience|Response formatting|Organizational membership alone does not bind the token to this resource.
Which observation establishes that a 403 was appropriate under the documented table?|Insufficient permissions|A syntactically malformed request|Malformed authorization requests belong to 400.`)
study('risk',toolDoc,'MCP 2025-06-18 · User interaction and security considerations',`
A tool proposes a sensitive action. What should a review show?|Actual arguments|Only the tool title|The title omits the specific targets and values a user must inspect.
Which control permits an informed veto?|Confirmation before the call|A receipt afterward|A receipt can support review but cannot prevent an executed call.
The target changes after approval. Which choice preserves meaningful review?|Show the revised inputs|Rely on the earlier title match|The earlier decision covered different arguments.
Can a confirmation dialog replace server input validation?|No|Yes|Server validation remains necessary even when a client asks for approval.
A user denies a proposed call. Which action respects that choice?|Cancel the invocation|Run and hide the result|A veto must prevent execution to be effective.
Two tools look identical in a menu. What helps distinguish the proposed operation?|A clear description and input preview|A shared icon alone|The operation and supplied values convey information the icon lacks.
If 5 of 80 sensitive calls lacked a required preview, what was preview coverage?|93.75%|6.25%|75 of 80 were previewed. Five of 80 is the omission rate.
Twelve calls were proposed. Three denied and all others executed once. How many executions should the audit find?|9|12|Subtract vetoed operations from proposed calls.
A review sample contains 15 previews but no recorded user decisions. Can it establish that all were approved?|No|Yes|A displayed proposal is compatible with either approval or denial.
Does MCP prescribe a single exact confirmation interface?|No|Yes|The interaction guidance allows different client interfaces while recommending human control.`)
study('structured-output','https://raw.githubusercontent.com/json-schema-org/json-schema-spec/2020-12/jsonschema-validation.xml','JSON Schema 2020-12 · Validation §6, keyword semantics',`
A numeric value equals maximum 5. Valid?|Yes|No|The maximum keyword includes its endpoint.
Does 5 pass exclusiveMinimum 5?|No|Yes|The value must be strictly greater than five.
Is 2.0 an integer under JSON Schema?|Yes|No|The numeric value has zero fractional part regardless of decimal notation.
Does the string "2" satisfy type number?|No|Yes|A quoted string remains a string. Type validation does not coerce it.
Can multipleOf use zero as its divisor?|No|Yes|The keyword requires a strictly positive number.
Does 1.25 satisfy multipleOf 0.25 mathematically?|Yes|No|The quotient is the integer five.
A schema requires a property x without restricting its value. Does an object with x set to null satisfy presence?|Yes|No|The name exists. Value restrictions require another assertion.
An empty object faces required names x and y. How many names are missing?|Two|One|Every listed property must be present.
A value must be one of red or blue. Does Red pass?|No|Yes|The differently capitalized string is unequal to either enumerated value.
Can null be included explicitly in an enum?|Yes|No|Enumerated candidates may include null.
A string has three characters. Does maxLength 3 allow it?|Yes|No|The limit is inclusive.
Does an empty string pass minLength 1?|No|Yes|The instance contains zero characters.
Does a three-element array pass maxItems 2 if two values repeat?|No|Yes|Length counts positions regardless of equality.
Does [1,1] satisfy uniqueItems true?|No|Yes|Two equal elements violate uniqueness.
Can an empty array satisfy uniqueItems true alone?|Yes|No|No pair of elements repeats. A nonempty requirement needs minItems.
At least two matching items are required by contains and minContains 2. Three items exist but only one matches. Valid?|No|Yes|Count matching elements, not all elements.
Does maxContains alone constrain an array without contains in that schema object?|No|Yes|Without the corresponding match condition the keyword has no effect.
An object has three keys, one holding an array of ten items. Does maxProperties 3 pass?|Yes|No|Only the three immediate property names count.
A dependency requires postcode whenever city appears. Neither property appears. Does that dependency fail?|No|Yes|The trigger is absent, so the conditional requirement does not activate.
A quantity is constrained only by integer type. Does −3 satisfy the schema even if a shop rejects negative orders?|Yes|No|The type permits negative integers. A minimum or a separate business check is needed.`)
study('astra-6-3','https://artificialanalysis.ai/evaluations/terminalbench-4-1','Artificial Analysis · Terminal-Bench 4.1 methodology and observed leaderboard, 2026-12-12',`
Which evaluation environment underlies the cited ranking?|mini-swe-agent|An unrestricted choice of agent per task|The methodology specifies a common harness. Changing it defines a new comparison.
How many unique tasks does one full pass cover?|66|198|Repeating tasks changes the run count, not task diversity.
Three runs per task over all 66 tasks. Total scheduled runs?|198|69|Each of 66 tasks receives three attempts. Multiply rather than add.
A task succeeds once in three repeats. What is its average pass@1 contribution before averaging across tasks?|One third|One|The metric averages individual outcomes rather than crediting any success as full credit.
A task succeeds twice and fails once. Is its best-of-three score the reported per-task mean?|No, the mean is 2/3|Yes, both equal one|Best-of-three rewards any success. The reported average counts the failure.
What changed between benchmark 4.0 and 4.1 according to the methodology?|Task verifiers|All task instructions|The release retained the tasks, instructions and environments while revising grading.
Can a change in score between verifier versions isolate a model improvement?|No|Yes, tasks are unchanged|Different graders can alter measured outcomes for identical behavior.
Which is the more controlled setting comparison?|Same harness and verifier version|Same task count with different graders|Task counts do not control grading or execution.
The observed Xhigh and Max entries were 66.7% and 66.2%. Displayed gap?|0.5 percentage points|5 percentage points|Subtract 66.2 from 66.7. These are rounded displayed scores.
Does the displayed Xhigh–Max gap alone establish a reliable difference?|No|Yes|The gap alone gives no paired uncertainty or information about variation across repetitions.
Can these entries establish performance at Low?|No|Yes, interpolate from Max|Low is a distinct configuration. The cited two rows do not measure it.
Does a terminal-task pass rate establish a live speech response time?|No|Yes|The measured outcome concerns terminal task success. Speech latency needs a timed voice test.
A hypothetical setting succeeds on 99 of 198 equally weighted runs. Mean success?|50%|33.3%|Divide successes by scheduled runs under equal coverage.
One failure flips to success in 198 equally weighted runs. Approximate increase?|0.51 percentage points|1.52 percentage points|One run contributes 100/198 points. A whole task contributes 100/66.
All repeats of one previously failed task now pass. Approximate gain?|1.52 points|0.51 points|Three changed outcomes contribute 300/198 percentage points.
Two tasks score 3/3 and 1/3. Equal-task mean?|Two thirds|One half|Average 1 and 1/3 to obtain 2/3.
Should three repeats of one task count as three independent task designs?|No|Yes|They share the same underlying task, instructions and verifier.
A setting costs $120 for 60 passes and another $150 for 100 passes. Which has lower observed cost per pass?|Second|First|Compare $1.50 against $2.00. Total spend alone misses success volume.
Only 60 of 66 tasks return results. Can a mean over those 60 be assumed comparable to full coverage?|No|Yes|The omitted six can systematically change the mix. Report coverage and failure policy.
Which evidence would support a local switch most directly?|Paired runs on representative tasks at the intended setting|The highest score at another setting|Matching workload and configuration addresses two gaps in transfer from the published leaderboard.`)
// A common setup is repeated so a question stands alone in any round.
function cases(id,url,title,body){
 let setup=''
 for(const row of body.trim().split('\n')){
  if(row.startsWith('@'))setup=row.slice(1)+' '
  else study(id,url,title,setup+row)
 }
}
cases('precision','https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_curve.html','scikit-learn · precision_recall_curve, definitions and thresholds',`
@A filter has 36 true alerts, 12 false alerts and 4 misses.
Precision?|75%|90%|36 out of 48 alerts are true.
Recall?|90%|75%|36 out of 40 actual positives are found.
How many actual positives?|40|48|Add misses to true alerts, giving 36 + 4.
What fraction of alerts are wrong?|25%|10%|12 false alerts divided by 48 alerts gives one quarter.
Six false alerts disappear. New precision?|6/7|7/8|36 true out of 42 remaining alerts reduces to 6/7.
@A cohort has 100 positives and 900 negatives. Recall is 80% and 10% of negatives trigger.
True alerts?|80|90|Take 80% of 100 positives.
False alerts?|90|100|Apply 10% to negatives only.
Misses?|20|10|Subtract 80 detections from 100 positives.
Do most alerts indicate real positives?|No|Yes|80 true alerts are outnumbered by 90 false ones.
Double only the negative population at unchanged rates. New precision?|80/260|80/170|180 false alerts accompany the same 80 true alerts.
@A queue contains 60 true alerts.
Maximum false alerts for at least 80% precision?|15|12|60/0.8 allows 75 total. Subtract 60.
At 75% recall how many positives were missed?|20|15|60/0.75 gives 80 positives, of which 20 were missed.
Add only false alerts. Which metric falls?|Precision|Recall|The denominator of precision grows while the actual positives stay fixed.
Remove only false alerts. Does recall improve?|No|Yes|The number of detected positives and missed positives stays fixed.
Add 100 correctly rejected negatives. What changes in precision?|Nothing|It rises|Neither true nor false alert counts change.
@Scores are 0.9, 0.7, 0.7 and 0.2. Labels in order are positive, positive, negative, negative. Include ties at threshold.
At threshold 0.7 how many are flagged?|3|2|Both tied items qualify along with the highest score.
At threshold 0.8 what is recall?|1/2|1|Only the highest of two positives qualifies.
At threshold 0.2 what is precision?|1/2|2/3|All four are flagged and two are positive.
Can a single threshold select both positives and no negatives?|No|Yes|The second positive ties a negative.
Lower the threshold from 0.7 to 0.2. Which metric stays fixed?|Recall|Precision|Both positives already qualify. Only a negative joins.`)
cases('calibration','https://scikit-learn.org/stable/modules/calibration.html','scikit-learn · §1.16.1, calibration curves',`
@100 cases each receive probability 0.7. Exactly 60 are positive.
Observed frequency?|0.6|0.7|Divide 60 events by 100 cases.
How many events did the scores imply in expectation?|70|60|Sum 100 forecasts of 0.7.
Direction of the observed gap?|Overprediction|Underprediction|The forecast exceeds observed frequency by 0.1.
Reliability point in (forecast, observed) order?|(0.7, 0.6)|(0.6, 0.7)|Mean prediction goes on the horizontal axis.
Would a 0.6 constant match this sample frequency?|Yes|No|The empirical rate is 60/100. Future calibration still needs evaluation.
@Two equal groups receive 0.2 and 0.8. Their positive frequencies are 0.4 and 0.6.
Overall predicted rate?|0.5|0.6|Average 0.2 and 0.8 with equal weights.
Does one pooled bin reveal the group errors?|No|Yes|Both pooled rates equal 0.5, hiding opposite deviations.
Which group underpredicts?|The 0.2 group|The 0.8 group|0.4 observed exceeds 0.2 forecast.
Do the scores order groups by event rate correctly?|Yes|No|0.6 exceeds 0.4 despite miscalibration.
Absolute gap in each group?|0.2|0.4|Take the magnitude of each forecast minus its observed rate.`)
cases('calibration','https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html','scikit-learn · binary Brier loss, mean squared probability error',`
@Use binary Brier loss, mean (p−y)².
p = 0.9 and y = 0. Loss?|0.81|0.01|Square 0.9 minus zero.
At p = 0.9, how many times larger is the loss for a negative outcome than a positive one?|81 times|9 times|The squared errors are 0.81 and 0.01. Divide the larger by the smaller.
At p = 0.5 does loss depend on the binary outcome?|No|Yes|Either sign of a half squares to 0.25.
Largest possible single loss for p in [0,1]?|1|2|The largest absolute difference is one.
Predictions 1 and 0, both outcomes 1. Mean loss?|0.5|1|Average zero and one.
For two positives, which constant scores better, 0.6 or 0.8?|0.8|0.6|0.04 is below 0.16.
One error magnitude doubles. Its squared contribution changes by what factor?|4|2|Squaring twice the error multiplies the result by four.
Four cases have one event. Loss for constant zero?|0.25|0|One unit of error divided by four cases gives 0.25.
Four cases have one event. Loss for constant 0.25?|0.1875|0.25|Average 0.75² and three copies of 0.25².
Can positive and negative errors cancel in this average?|No|Yes|Each term is squared before summation.`)
cases('embeddings','https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html','scikit-learn · cosine_similarity, normalized dot product',`
@Use cosine similarity on nonzero vectors.
Compare (3,4) and (1,0). Score?|0.6|3|The dot is 3 and the norms are 5 and 1.
A dot product vanishes for (1,2) and (2,−1). What geometric relationship does that imply?|Perpendicular|Opposite|The dot is 2 − 2 = 0, giving cosine zero. Opposite directions would score −1.
A candidate equals −2 times the query. Which endpoint does its cosine reach?|−1|+1|Positive scaling cancels in normalization, while the negative sign reverses direction.
Can two unequal vectors attain the maximum similarity?|Yes|No|For (1,1) and (2,2), both dot product and product of lengths equal four, giving one.
Multiply one vector by 7. What happens?|Score unchanged|Score times seven|The dot and denominator scale equally.
Negate one vector. What happens to a positive score?|Turns negative|Stays positive|The dot changes sign while the lengths stay fixed.
Exchange query and document. Does the score change?|No|Yes|Both the dot and product of norms are symmetric.
Normalize (3,4) to unit length. First component?|0.6|0.75|Divide 3 by length 5.
Two unit vectors have dot 0.3. Squared distance?|1.4|0.7|Expand the square to get 2 − 2 × 0.3.
Unit vectors are distance 2 apart. Cosine?|−1|0|Solve 4 = 2 − 2s.
Can a true cosine be 1.2 in exact real arithmetic?|No|Yes|The absolute dot cannot exceed the product of lengths.
A dot product is 12 and lengths are 4 and 6. Cosine?|0.5|2|Divide 12 by 24.
At cosine 0.25 with lengths 2 and 10, dot product?|5|2.5|Multiply 0.25 by both lengths.
A candidate has zero norm. Is division by the norm product defined?|No|Yes, always zero|The denominator vanishes. Libraries may supply a convention.
For a fixed query and equal candidate norms, can dot and cosine rank candidates differently?|No|Yes|Every dot is divided by the same positive constant.
Query (1,0), candidates (2,0) and (3,4). Which wins by cosine?|(2,0)|(3,4)|Scores are 1 and 0.6, even though the second dot is larger.
A score matrix compares five query rows against seven document rows. Shape?|5 × 7|7 × 5|Each row corresponds to one query and each column to one document.
Compare four vectors against themselves. How many distinct unordered off-diagonal pairs?|6|12|The 12 ordered off-diagonal entries form six symmetric pairs.
A vector is compared to itself. What is the score?|1|Its length|The self dot equals the squared norm.
Append a zero coordinate to both vectors. What changes?|Nothing|Similarity decreases|Zero adds nothing to the dot product or either squared norm.`)
cases('fusion','https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion','Elasticsearch · RRF formula and rank window',`
@Sum 1/(k+rank) over lists where the item appears. Ranks start at one.
At k = 1 what does first place contribute?|1/2|1|The denominator includes both the constant and rank one.
At k = 2 what does rank 3 contribute?|1/5|1/6|Add 2 and 3 instead of multiplying.
At k = 1 what do ranks 1 and 2 sum to?|5/6|1/3|Add 1/2 and 1/3.
At k = 3 compare rank 5 twice with rank 1 once.|Tie|The singleton wins|2/8 and 1/4 coincide.
At k = 1, how many rank-five appearances are needed to tie one first place?|Three|Two|Each adds 1/6 and the target is 1/2. Three contributions reach it.
For what range does rank five twice beat rank one once?|k greater than 3|k less than 3|Multiply 2/(k+5) > 1/(k+1) by the positive denominators. This gives 2k+2 > k+5.
An item is absent from every candidate list. Can fusion retrieve it?|No|Yes|There is no contribution or candidate to rank.
An item appears in exactly one of three lists. How many terms does it receive?|One|Three|Absence adds no reciprocal term.
Swap the order of two input lists. Does the sum change?|No|Yes|Addition is commutative.
Double every raw score without changing ranks. What happens?|No change|Fused scores double|Only ranks enter the sum.
At k = 4, a single contribution equals 1/10. What was the rank?|6|14|Subtract four from the denominator ten.
At k = 1, improve rank 3 to 1. Increment?|1/4|1/2|Subtract the old 1/4 from the new 1/2.
At k = 2, compare ranks (1,4) with (2,2).|Tie|(1,4) wins|1/3 plus 1/6 equals twice 1/4.
A top-three window truncates an item ranked fourth everywhere. Does it score?|No|Yes|Every list cuts it before fusion.
What does a second identical input list do to that list’s contribution?|Doubles it|Leaves it fixed|Each included list adds its own term, even for redundant evidence.
Can adding a positive term lower an item’s own score?|No|Yes|Its rank can fall if competitors gain more, but the sum increases.
At k = 1 what is the maximum across three lists?|1.5|3|Each first place contributes at most 0.5.
At k = 9, which improvement pays more, 2 to 1 or 10 to 9?|2 to 1|10 to 9|1/10 − 1/11 exceeds 1/18 − 1/19.
Increase k with all ranks fixed. What happens to each term?|It decreases|It increases|Each denominator grows.
At k = 99 compare rank 1 against rank 2. Ratio of their terms?|101/100|2|Divide 1/100 by 1/101. A large constant flattens rank differences.`)
cases('vision','https://arxiv.org/pdf/2010.11929v2','ViT v2 · §3.1, Figure 1 and Equation 1',`
@A 224 × 224 RGB image uses nonoverlapping 16 × 16 patches.
Patches across?|14|16|224/16 gives 14 columns.
Patch count?|196|224|14 rows times 14 columns.
Scalars per patch?|768|256|16 × 16 × 3 includes color channels.
Length with one class token?|197|196|Add one learned token to 196 patches.
Patch-only ordered attention pairs?|38,416|19,208|Each of 196 queries sees 196 keys, including itself.
With a class token, how many extra ordered pairs?|393|392|197² − 196² includes the new self-pair.
At width 512, patch projection weights excluding bias?|393,216|100,352|768 input scalars times 512 outputs. The projection is shared.
Convert to grayscale. Patch count?|196|One third as many|Channels change vector width, not spatial tiling.
Double image width only. New patch count?|392|784|Only the column count doubles.
Double both dimensions at fixed patch size. Pair count factor excluding class token?|16|4|Four times the tokens gives sixteen times the pairs.
@Use square, nonoverlapping patches with no padding or cropping.
A 128 × 256 image uses side 32. Tokens before special tokens?|32|16|Four rows times eight columns.
Can side 16 exactly tile 230 × 224?|No|Yes|230 is not divisible by 16.
Double patch side at fixed resolution. Patch vector width factor?|4|2|Each spatial dimension doubles.
Halve patch side. Patch-only sequence length factor?|4|2|There are twice as many rows and columns.
Double image and patch sides together. Patch count factor?|1|4|Both spatial ratios stay constant.
A 256-square image yields 64 patches. Patch side?|32|8|Eight per side gives 256/8.
A grayscale patch contains 49 scalars. Side?|7|49|Its area is the square of the side.
At fixed tiling, doubling latent width changes which dimension?|Embedding width|Sequence length|Projection acts on each patch independently.
Where is the original ViT classification representation read?|Class token output|First ordinary patch|The prepended learned position supplies the image representation.
What distinguishes patch locations in the initial sequence?|Position embeddings|Different shared projection weights per location|Equation 1 adds position information after projecting patches.`)
cases('frames','https://librosa.org/doc/0.11.0/generated/librosa.stft.html','librosa 0.11.0 · stft, n_fft, hop_length, win_length and center',`
@Use 16 kHz audio, 400-sample FFT and window, hop 160, center disabled. Frame indices start at zero.
Window duration?|25 ms|40 ms|400/16000 seconds equals 25 ms.
Time between starts?|10 ms|25 ms|160/16000 seconds equals 10 ms.
Overlap in samples?|240|160|Subtract the hop from the full length.
Overlap fraction?|60%|40%|240/400 is 0.6.
Frame 3 starts at sample?|480|640|Index 3 means three hops from zero.
Frame 3 ends at what exclusive index?|880|879|480 + 400 gives 880. The last sample is 879.
First full frame available after how much audio?|25 ms|10 ms|The first window must fill before any hop matters.
Complete frames in 720 samples?|3|2|Starts 0, 160 and 320 all fit.
Cut a 720-sample clip by one sample. Which frame is lost?|Index 2|Index 1|Frame 2 starts at 320 and needs the exclusive endpoint 720. Frame 1 ends at 560.
Minimum samples for five full frames?|1,040|1,200|One window plus four hops gives 400 + 640.
@Use left-aligned full-length frames with no padding.
Window 512, hop 512. Overlap?|Zero|256|The next frame starts at the exclusive end.
Window 256, hop 320. Gap?|64 samples|No gap|The next start lies 64 samples beyond the end.
Keep FFT size fixed but halve hop. What gets denser?|Time samples|Frequency bins|Column spacing shrinks. Bin count depends on FFT size.
A 1,024-point real FFT returns how many nonnegative frequency bins?|513|512|Include both zero and Nyquist, giving 1 + 1024/2.
At 8 kHz, how many samples span 20 ms?|160|400|Multiply 8,000 by 0.020.
At 48 kHz, hop 480. Starts per second in steady state?|100|10|48,000 samples divided by 480 per hop.
With 800 samples, window 400 and hop 200, how many full frames?|3|4|The fourth start at 600 would end at 1,000.
Window and hop fixed in samples. Double sample rate. What happens to duration?|Halves|Doubles|Each sample now spans half the time.
Frame 7 starts at sample 1,400. What is the hop?|200|175|Seven intervals separate positions zero and seven.
With window 600, which hop gives 75% overlap?|150|450|Keep one quarter of 600 as the advance.`)
cases('kv','https://aclanthology.org/2023.emnlp-main.298.pdf','Ainslie et al. · Figure 2 and §2, dense KV storage derived without overhead',`
@A dense cache has 32 query heads and eight KV groups, each of width 128. Use two bytes per scalar.
Query heads per group?|4|8|32 divided by eight.
How many key heads per layer?|8|32|One key head serves each group.
Key scalars per token per layer?|1,024|4,096|Eight heads times width 128.
Key plus value bytes per token per layer?|4,096|2,048|Multiply 1,024 by two tensors and two bytes.
Over 32 layers, bytes per token in KiB?|128 KiB|64 KiB|32 × 4 KiB gives 128 KiB.
One layer at 1,024 tokens, one sequence?|4 MiB|4 MB exactly|4,096 × 1,024 bytes equals four binary mebibytes.
Relative KV storage versus 32 independent KV heads?|One quarter|One eighth|Compare 8 with 32 at fixed width.
Change to one KV group. New fraction of previous cache?|1/8|1/32|The previous cache had eight groups, not 32.
Double only query heads at fixed KV shape. Cached KV bytes?|Unchanged|Double|Queries are not part of the stored K and V tensors.
Change to one byte per scalar. Raw payload change?|Halves|Quartered|Both tensors remain. Each scalar takes half the space.
@Assume dense, unpadded KV storage without sharing across sequences.
Which extreme shares one KV head across all query heads?|MQA|MHA|Multi-query attention uses one key and one value head.
When does GQA match ordinary multi-head KV counts?|Groups equal query heads|One group|One group per query head removes sharing.
Can 30 query heads split into eight equal integer groups?|No|Yes|30/8 is not an integer.
Triple token count and halve batch. Storage factor?|1.5|6|Multiply the two independent factors 3 and 0.5.
One token costs 64 KiB. How many fit in 1 GiB?|16,384|1,024|Divide 1,048,576 KiB by 64.
Four 2,048-token sequences at 128 KiB per token. Total?|1 GiB|256 MiB|8,192 × 128 KiB equals 1 GiB.
Two sequences have lengths 100 and 300. Stored positions?|400|600|The stated layout has no padding.
Double head width and halve group count. Payload?|Unchanged|Doubles|The product of width and groups stays fixed.
Does fourfold KV compression establish fourfold end-to-end speedup?|No|Yes|The byte count does not measure computation, scheduling or other traffic.
One layer stores 1,600 bytes per token at width 100 and two bytes per scalar. KV groups?|4|8|Divide by two tensors, 100 channels and two bytes.`)
cases('capacity','https://www.jmlr.org/papers/volume23/21-0998/21-0998.pdf','Switch Transformers · Equation 3 and Figure 3, top-one routing',`
@100 tokens choose one of four experts. Capacity factor 1.2, no rerouting.
Mean demand per expert?|25|30|100/4 gives 25 before adding slack.
Slots per expert?|30|25|Multiply mean demand 25 by 1.2.
Total reserved slots?|120|100|There are four allocations of 30.
Loads (40,20,20,20). Overflow?|10|0|Only the first expert exceeds 30. Spare slots are local.
Same loads (40,20,20,20). Accepted tokens?|90|100|Subtract ten dropped assignments from 100.
Loads (40,20,20,20). Empty slots?|30|20|Each of three lighter experts leaves ten unused slots.
Loads (35,35,20,10). Drops?|10|5|Two experts each exceed capacity by five.
Balanced loads. Unused slots per expert?|5|20|Each expert receives 25 of its 30 slots.
All tokens choose one expert. Accepted fraction?|30%|25%|Only the busy expert’s 30 slots can serve demand.
Maximum load 40. Minimum factor to prevent overflow without rounding?|1.6|1.4|Divide 40 by mean demand 25.
@Use top-one routing and round capacity up per expert.
Ten tokens, four experts, factor one. Capacity?|3|2|Round 2.5 upward.
Ten tokens, four experts, factor one. Total slots?|12|10|Each expert independently gets three.
Eight experts, 64 tokens, factor 1.5. Capacity?|12|16|Mean eight times 1.5.
At fixed tokens and factor, double expert count with exact division. Per-expert slots?|Halve|Double|Expert count appears in the denominator.
At fixed tokens, double expert count without rounding. Total slots?|Unchanged|Double|Twice as many experts each get half as many slots.
Can an idle expert eliminate another expert’s overflow automatically without rerouting?|No|Yes|An assignment can only use its selected expert.
Two experts each have six slots. Loads 8 and 4. Minimum reassigned tokens to avoid loss?|2|4|Move the two excess assignments to the two openings.
Capacity 10, load 10. Dropped assignments?|0|1|Only demand above the limit is dropped.
Factors 1 and 1.5 with exact division. Relative slot increase?|50%|150%|The new allocation is 150% of the old, a 50% increase.
Could unchanged average load conceal higher overflow?|Yes|No|Concentrating assignments changes excess above each cap even at fixed total.`)
cases('moe','https://arxiv.org/pdf/1701.06538v1','Shazeer et al. · Equations 1 and 3–5, noisy top-k gating',`
@Apply softmax after retaining the top two scores (3,1,2).
Which experts remain, indexed from one?|1 and 3|1 and 2|The largest scores are 3 and 2.
Weight of expert 2?|0|1/6|Its score is replaced by negative infinity before normalization.
Ratio of the two active weights, larger over smaller?|e|1.5|The ratio is exp(3−2), not a ratio of logits.
Add five to all scores. Do weights change?|No|Yes|A shared exponential factor cancels.
Raise the second score to 2.5. Which expert leaves?|3|1|Now 3 and 2.5 are the largest scores.
@A sparse gate produces weights (0.75,0,0.25).
Expert outputs are (4,100,8). Mixture output?|5|28|0.75 × 4 plus 0.25 × 8 gives five.
Double only the middle output. Effect?|None|Mixture doubles|Its coefficient is zero.
Which expert can be skipped for this input?|Second|Third|Only the second has zero weight.
Both selected outputs are 6. Mixture?|6|12|Weights sum to one. This is a weighted mean.
First output rises by 4. Change at fixed weights?|3|4|Multiply four by 0.75.
@Assume top-k gating with finite selected scores, no drops, normalized weights.
Eight tokens with k = 2. Assignments?|16|8|Each input selects two experts.
Twelve experts with k = 3. Active fraction per token?|25%|33%|Divide 3 by 12.
At k = 1, what is the selected softmax weight?|1|Depends on the top logit|A single exponential divided by itself equals one.
At k equal to expert count, is any expert eliminated by top-k?|No|Yes|The retained set includes every position.
Can two tokens select different expert sets?|Yes|No|The gate is a function of the input.
Does sparse activation alone imply equal loads?|No|Yes|All tokens could select the same experts.
With equal selected logits and k = 4, weight per expert?|0.25|0.5|The equal shares must sum to one.
Can an output exceed every selected scalar output?|No|Yes|Nonnegative normalized weights form a convex combination.
Why can repeated inputs route differently when noise is enabled?|Random logit perturbations|A changing count of parameters|Equation 4 adds a sampled noise term.
What happens to a rejected logit in KeepTopK?|It becomes negative infinity|It becomes zero|Zero would still contribute exp(0) to softmax.`)
cases('diffusion','https://arxiv.org/pdf/2006.11239v2','Ho et al. · §2, Equation 4 and forward marginal',`
@Let a be cumulative retention, x fixed, z independent standard normal. Observe y = √a x + √(1−a) z.
At a = 0.64 what multiplies x?|0.8|0.64|Take the square root of 0.64.
At a = 0.64 what is conditional variance?|0.36|0.6|Square the noise amplitude 0.6.
At a = 0.36 what is noise amplitude?|0.8|0.64|Take the square root of 1 − 0.36.
At a = 0.25 and x = 6, conditional mean?|3|1.5|The noise has zero mean and the signal coefficient is 0.5.
At a = 0.5 which coefficient is larger?|Neither|Signal|Both equal the square root of one half.
As a tends to zero, what remains?|Standard noise|Clean input|Signal amplitude vanishes and noise amplitude tends to one.
At a = 1, does z change y?|No|Yes|The noise coefficient equals zero.
At a = 0 can a single observation identify x?|No|Yes|The observation no longer depends on x.
At a = 0.25 and z = 0, y = 3. Recover x.|6|12|Divide by 0.5, not 0.25.
At a = 0.8, a unit overestimate of z changes reconstructed x by how much?|−0.5|+0.5|Subtract the estimated noise. The multiplier is −√(0.2/0.8).
@Use independent unit-variance signal and noise, cumulative retention a.
At a = 0.2, signal-to-noise variance ratio?|0.25|4|Divide 0.2 by 0.8.
At a = 0.9, total variance?|1|1.8|Independent variances add as 0.9 + 0.1.
For variance ratio three, what is a?|0.75|0.25|Solve a = 3(1−a).
Increasing a does what to the noise variance?|Decreases it|Increases it|Noise variance is 1−a.
Two successive retention factors 0.8 and 0.5. Cumulative retention?|0.4|0.65|Multiply the factors rather than averaging.
A single step has beta 0.1. Retention factor?|0.9|0.1|Alpha equals one minus beta.
Two steps each have beta 0.1. Cumulative noise variance?|0.19|0.20|Subtract 0.9² from one.
Can the marginal at a chosen step be sampled without simulating earlier states?|Yes|No|Equation 4 supplies a direct Gaussian draw given the clean input.
Does a direct marginal draw recover the actual preceding random trajectory?|No|Yes|A marginal specifies one time’s distribution without a full path.
At which retention is noise-estimation error amplified more during inversion, 0.1 or 0.9?|0.1|0.9|√((1−a)/a) is 3 versus 1/3.`)
cases('alignment','https://arxiv.org/pdf/2305.18290v3','Rafailov et al. · Equation 7, pairwise DPO loss',`
@Let m be winner-minus-loser log odds under the policy minus the reference log odds. β is positive.
If policy and reference coincide, m?|0|1|Equal log odds subtract to zero.
Policy odds 6 and reference odds 2. Margin?|ln 3|ln 4|Subtract logs by dividing odds.
Policy favors winner 2:1, reference 4:1. Margin sign?|Negative|Positive|ln(2/4) is below zero despite the policy preference.
Swap the labels. New margin?|−m|1/m|Both log odds differences change sign.
Scale both policy probabilities by the same positive factor within a valid distribution. Effect?|No change|Margin doubles|The shared factor cancels in the odds.
Hold policy fixed and raise reference winner odds. Margin?|Falls|Rises|The reference log odds are subtracted.
Double policy winner odds at fixed reference. Margin increment?|ln 2|2|The logarithm converts a multiplicative change into an additive one.
Policy odds and reference odds both triple. Margin?|Unchanged|Triples|The odds ratio stays fixed.
Can the margin be positive while policy winner odds are below one?|Yes|No|Odds 0.5 versus reference 0.25 give a positive ln 2 margin.
At positive margin, doubling β changes the preference logit how?|Doubles it|Halves it|The logit is β times the margin.
@For one pair use logit z and loss −ln σ(z).
At z = 0, modeled preference probability?|0.5|0|The sigmoid is 1/(1+1).
At z = 0, loss?|ln 2|0|The negative logarithm of one half is ln 2.
At z = ln 3, probability?|0.75|0.33|Odds of three mean three parts out of four.
At z = −ln 3, probability?|0.25|0.75|Negating the logit complements the probability.
At probability 0.8, loss?|ln 1.25|0.2|−ln 0.8 equals ln(1/0.8).
Which incurs greater loss, z = −2 or +2?|−2|+2|The lower sigmoid probability receives the larger negative log.
As z grows without bound, loss approaches what?|0|1|The probability approaches one and ln 1 is zero.
Derivative with respect to z at zero?|−0.5|+0.5|Differentiating gives σ(z) − 1.
Both labels appear equally often for an identical pair. Which probability minimizes average loss?|0.5|1|Maximize p(1−p), which peaks at one half.
Does smaller training loss alone establish accurate factual answers?|No|Yes|Equation 7 scores logged preferences. It contains no independent fact check.`)
const lifecycleDoc='https://modelcontextprotocol.io/specification/2025-06-18/basic/lifecycle'
cases('mcp',lifecycleDoc,'MCP 2025-06-18 · Lifecycle, negotiation and shutdown',`
@Use MCP 2025-06-18.
Which side sends initialize?|Client|Server|The client initiates the handshake.
Where does the client first declare supported capabilities?|initialize request|First tools/call|Negotiation precedes ordinary tool use.
Which version should the client initially request?|Latest it supports|Newest version regardless of support|The requested version must be supported locally.
A server supports the requested version. Which does it return?|The requested one|Any newer version|Version agreement requires echoing the supported request.
Server cannot support the request. What may it offer?|Another supported version|An arbitrary unsupported version|The alternative must be one it can implement.
The client cannot use the offered version. Recommended action?|Disconnect|Assume compatibility|Negotiation failed to find a usable version.
After successful initialization response, what does the client send?|notifications/initialized|tools/list_changed|Readiness and tool catalog changes are separate events.
Is the initialized message a request requiring a result?|No|Yes|It is a notification, completing initialization.
Where does a client learn server capabilities during setup?|initialize response|Its own request|Each side reports its own capabilities.
Is there a universal MCP shutdown method here?|No|Yes|The lifecycle describes transport-specific termination.`)
cases('mcp',toolDoc,'MCP 2025-06-18 · Tools, discovery, invocation and errors',`
@Use the MCP tools protocol.
Discover available tools with which method?|tools/list|tools/call|Listing retrieves descriptions without invoking a tool.
Execute a named tool using which method?|tools/call|tools/list|Invocation supplies a name and arguments.
Which field describes expected arguments?|inputSchema|description|The schema defines input structure. Prose describes intent.
Which notification indicates the available tools changed?|notifications/tools/list_changed|notifications/initialized|The catalog notification signals that the previous list may be stale.
A client receives a catalog-change notification. Which operation refreshes its choices?|List tools again|Repeat the last call|Listing discovers changes without replaying an operation.
Unknown tool name. Which error channel?|Protocol error|Successful tool result|An unknown method target is a protocol-level tool error.
Business rule rejects a well-formed call. Which tool result marker signals failure?|isError true|isError false|Execution errors are represented in the result.
Does receiving a JSON-RPC result alone prove tool success?|No|Yes|A valid result may still carry isError true.
Should a client inspect returned data before handing it onward?|Yes|No|Tool security guidance calls for validating results.
What distinguishes a human display label from a tool identifier?|The name identifies the call|The display label always identifies the call|Invocation refers to the tool name, even when a separate title exists.`)
cases('gradient','https://www.deeplearningbook.org/contents/optimization.html','Deep Learning · §8.3.1, gradient update specialized to a scalar quadratic',`
@Use gradient descent on w²/2 with fixed step η.
At w = −3 what is the derivative?|−3|3|Differentiation gives w, including its sign.
What multiplies w each step?|1−η|η|Subtract ηw from w.
From 8 with η = 0.25, next value?|6|2|Subtract 2 from 8. Two is the change in magnitude.
At a negative starting value and η = 0.5, which direction is the update?|Toward larger values|Toward smaller values|At −4 the gradient is −4. Subtracting half of it adds two.
Which rate reaches zero from any start in one step?|1|0|The multiplier must vanish.
At η = 0, what happens away from zero?|No movement|Immediate convergence|The update subtracts zero.
At η = 1.5 from 4, next value?|−2|2|The multiplier is −0.5, so the sign flips.
At η = 2 from 3, after two steps?|3|0|Two multiplications by −1 restore the start.
At η = 2.1 from 1, do magnitudes shrink?|No|Yes|The multiplier has magnitude 1.1.
Why does a negative step amplify a nonzero start here?|It adds a multiple of the gradient|The derivative switches sign|At η = −0.1 the multiplier is 1.1. The objective and its derivative have not changed.
At η = 0.5 from 16, after four steps?|1|2|16 times one half to the fourth is 1.
At η = 0.5, what fraction of loss remains after one nonzero step?|One quarter|One half|Loss is quadratic in the halved parameter.
Which contracts faster in magnitude, η = 0.9 or 1.5?|0.9|1.5|Compare absolute multipliers 0.1 and 0.5.
Which pairs give the same decay in magnitude, (0.4,1.6) or (0.4,1.4)?|(0.4,1.6)|(0.4,1.4)|The first pair gives opposite multipliers of magnitude 0.6.
From zero with η = 3, next value?|0|−2|Zero gradient keeps this exact start fixed even at an unstable rate.
For nonzero starts, which interval ensures convergence?|0 < η < 2|0 ≤ η ≤ 2|The magnitude of 1−η must be strictly below one.
From 10 to 7 in one step. Infer η.|0.3|0.7|The retained fraction is 0.7, leaving step 0.3.
From 1 with η = 0.5, first step below 0.125?|Fourth|Third|The third equals the threshold. The fourth gives 0.0625.
Does decreasing loss require keeping the same sign?|No|Yes|η = 1.5 flips sign while quartering loss.
At w = 2, loss before updating?|2|4|Square 2 and divide by two.`)
cases('control','https://www.cds.caltech.edu/~murray/books/AM08/pdf/fbs-dynamics_24Jul2020.pdf','Åström & Murray v3.1.5 · Exercise 5.10, applied to shifted state x+b',`
@A sensor reads x+b with constant bias b. Update true state by x′ = x−k(x+b).
What is the measured error at x = 5, b = −2?|3|7|Add the signed bias to the state.
At x = 4, b = 2 and k = 0.5, next true state?|1|3|Subtract half of 6 from 4.
For nonzero k, equilibrium state?|−b|b|Set the measured correction to zero.
At equilibrium with b = 3, sensor reading?|0|−3|The true state −3 cancels the bias.
Which multiplier acts on x+b?|1−k|−k|Add b to both sides and factor x+b.
At k = 1, true state after one step?|−b|Always zero|The correction removes x and leaves −b.
At k = 0, are all states fixed?|Yes|No|No correction occurs for any reading.
At k = 0.25, what fraction of measured error remains?|75%|25%|Subtract the corrected quarter.
At k = 1.2, what happens to nonzero measured error?|Alternates and shrinks|Alternates and grows|The error multiplier is −0.2.
At k = 2, does squared nonzero measured error decrease?|No|Yes|Sign reverses without changing magnitude.
At k = 3, squared measured error changes by what factor?|4|2|The state multiplier −2 is squared.
For k = −1, what happens to nonzero measured error?|Doubles|Vanishes|1−(−1) equals 2.
Which k values strictly decrease (x+b)² away from equilibrium?|Between 0 and 2, excluding endpoints|All positive gains|Require (1−k)² below one.
Initial reading 8 and k = 0.5. Reading after three steps?|1|2|Three successive halvings give 4, 2, 1.
Initial reading 8 and k = 0.5 with b = 1. True state after three steps?|0|1|The reading becomes 1. Subtract bias 1.
Which change eliminates a known constant measurement bias?|Subtract b before feedback|Increase k alone|Changing gain does not change the nonzero-gain equilibrium.
Reading zero but independent reference reports x = 7. Infer b.|−7|7|Solve 7+b = 0.
Can a single sensor value identify both unknown x and b?|No|Yes|Pairs (1,2) and (2,1) both read 3.
Bias changes from 1 to 4 while x stays fixed. Immediate change in reading?|+3|−3|Subtract the old bias from the new one.
Under a fixed bias, does convergence of readings establish true state zero?|No|Yes|True state tends to −b when the reading tends to zero.`)
cases('rnn','https://www.deeplearningbook.org/contents/rnn.html','Deep Learning · §10.1, Equation 10.4 specialized to a scalar linear state',`
@Use h(t) = a h(t−1) + x(t).
At a = 0 what reaches the current state?|Current input only|Previous state only|Zero removes the recurrent term.
At a = 1 with zero inputs, what happens?|State persists|State vanishes|The previous value passes through unchanged.
From 2 with a = 3 and input 4, next state?|10|18|Multiply the old state before adding input.
From zero with inputs 2 then 3 and a = 0.5, final state?|4|2.5|The earlier input halves. The latest enters fully.
Reverse inputs to 3 then 2 from zero with a = 0.5. Final?|3.5|4|Half of 3 plus 2 equals 3.5.
At a = 0.5, isolated unit impulse after four further steps?|1/16|1/8|Multiply by one half four times.
At a = −0.5, unit impulse after three further steps?|−0.125|0.125|Odd powers preserve the negative sign.
At a = −1 and zero input, nonzero state behavior?|Alternates at fixed magnitude|Decays|Multiplying by −1 preserves magnitude.
At a = 1.1, zero input, nonzero start. Magnitude?|Grows|Shrinks|Repeated multiplication by 1.1 increases magnitude.
At a = 0.8, constant input 2. Fixed point?|10|2.5|Solve 0.2h = 2.
At a = 1 and constant input 1, from zero after five updates?|5|1|Each step accumulates one more unit.
At a = 0.5, derivative of next state with respect to old state?|0.5|1|Differentiate the recurrent term at fixed input.
Derivative with respect to current input?|1|a|Input enters additively without scaling.
Derivative across three steps at a = 2?|8|6|Chain rule multiplies three factors of two.
Two starts differ by 8, same inputs and a = 0.5. Gap after two steps?|2|4|The common inputs cancel and the gap halves twice.
From 4 to 3 with a = 0.5, infer input.|1|−1|Subtract the retained component 2 from 3.
From 3 to 7 with input 1, infer a.|2|7/3|Remove the input before dividing by 3.
Which retains an impulse longer, a = 0.9 or 0.6?|0.9|0.6|Its positive powers shrink more slowly.
Reset state to zero before the next input. What historical contribution remains in that update?|None|Last input automatically survives|All earlier information in this model travels through the reset state.
Unroll a shared scalar a for ten steps. How many distinct learned a parameters?|One|Ten|Each copy uses the same recurrence parameter.`)
cases('queues','https://www.cs.tufts.edu/comp/250P/classpages/queue.html','Tufts · M/M/1 balance equations, stationary probabilities and response time',`
@An M/M/1 queue receives 8 arrivals/s and serves 10/s.
Utilization?|0.8|1.25|Divide arrivals by capacity.
Probability empty in stationarity?|0.2|0.8|Subtract utilization from one.
Probability of exactly one in system?|0.16|0.8|Multiply empty probability by utilization.
Probability of at least two in system?|0.64|0.16|Subtract 0.2 and 0.16 from one.
Mean service time?|0.1 s|0.125 s|Take the reciprocal of the service rate.
Mean response including service?|0.5 s|0.1 s|Invert the rate gap 10−8.
Mean wait before service?|0.4 s|0.5 s|Subtract service time 0.1 from response 0.5.
Mean number in system?|4|5|Multiply arrival rate 8 by response 0.5.
Mean number waiting excluding service?|3.2|4|Multiply 8 by 0.4 seconds of waiting.
Arrival rate rises to 9/s. Mean response factor?|2|1.125|The spare rate halves from 2 to 1, doubling response.
@Assume an infinite-buffer M/M/1 queue.
At equal positive arrival and service rates, finite stationary mean?|No|Yes|The geometric probability series fails to normalize at ratio one.
At arrival 12/s and capacity 10/s, can the response formula give a valid negative time?|No|Yes|The stationary expression requires arrivals below capacity.
Arrivals 6/s. Capacity for 0.25 s mean response?|10/s|4/s|Add reciprocal target time 4 to the arrival rate.
Capacity 20/s. Maximum arrivals for mean response at most 0.1 s?|10/s|18/s|The service gap must be at least 10/s.
Double both stable rates. What happens to mean response?|Halves|Unchanged|The gap doubles even though utilization stays fixed.
At utilization 0.5, ratio of probability of three to probability of two in system?|0.5|0.125|Adjacent stationary probabilities differ by one factor of utilization.
At utilization 0.75, mean number in system?|3|4|Use 0.75/(1−0.75).
At utilization 0.9, mean response in mean service times?|10|9|Including service gives 1/(1−0.9).
What does the final 1 in M/M/1 denote?|One server|One waiting slot|The third field counts servers.
Does the mean response alone guarantee every request meets that time?|No|Yes|A mean averages varying waits and service durations. It is not an upper bound.`)
cases('sampling','https://www.dsprelated.com/freebooks/mdft/Sampling_Theorem.html','Smith · Sampling Theorem, cosine periodicity and aliasing',`
@Sample zero-phase real cosines at 8 kHz.
Nyquist frequency?|4 kHz|8 kHz|The boundary is half the sample rate.
Sample interval?|125 µs|250 µs|One second divided by 8,000 gives 0.000125 s.
Which baseband tone matches 6 kHz?|2 kHz|3 kHz|Reflect 6 around the 4 kHz boundary.
A recorded 1 kHz tone could also have come from which higher frequency, 9 or 10 kHz?|9 kHz|10 kHz|Subtract one sample rate from each candidate. Nine maps to one and ten maps to two.
A colleague stops at 7 kHz after subtracting one sample rate from 15 kHz. Is that in baseband?|No, fold again to 1 kHz|Yes, 7 is below the sample rate|Baseband ends at 4 kHz. Reflect 7 across that boundary.
What sequence does 8 kHz produce?|Constant one|Alternating signs|Each sample advances exactly one full cycle.
Which tone alternates sign at every sample, 2 kHz or 4 kHz?|4 kHz|2 kHz|A half-cycle phase step flips the sign. A quarter-cycle step also visits zero.
How many samples per 1 kHz cycle?|8|4|Divide 8,000 by 1,000.
Does a 3 kHz tone lie strictly below Nyquist?|Yes|No|3 is below the 4 kHz boundary.
Can samples alone distinguish 3 kHz from 5 kHz here?|No|Yes|The two frequencies sum to the sample rate, giving identical cosine samples.
@Assume ideal uniform sampling of a low-pass signal.
For bandwidth 6 kHz which rate gives strict headroom, 12 or 16 kHz?|16 kHz|12 kHz|The theorem uses bandwidth strictly below half the rate.
A 20 kHz rate guarantees reconstruction for bandwidth 9 or 11 kHz?|9 kHz|11 kHz|Only nine lies below ten.
At 48 kHz how many samples in 25 ms?|1,200|1,920|48,000 × 0.025 equals 1,200.
Double the sample rate. What happens to the sample interval?|Halves|Doubles|The interval is the reciprocal rate.
At Nyquist, a zero-phase sine sampled from time zero yields what?|All zeros|Alternating ±1|sin(nπ) vanishes. This illustrates the boundary problem.
Downsample from 48 to 16 kHz. New Nyquist frequency?|8 kHz|24 kHz|Use half the destination rate.
A 10 kHz cosine reaches an unfiltered 16 kHz sampler. Folded frequency?|6 kHz|8 kHz|Subtract 10 from 16.
Does increasing observation time alone remove alias ambiguity?|No|Yes|Aliases match at every integer sample index.`)
study('sampling','https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.resample_poly.html','SciPy · resample_poly, order of operations and output rate',`
In polyphase resampling, when is the low-pass FIR applied?|Before downsampling|After downsampling|Filtering occurs after upsampling and before decimation to limit aliasing.
Input 24 kHz, up 2 and down 3. Output rate?|16 kHz|36 kHz|Multiply by 2/3 rather than its reciprocal.`)
cases('batching','https://www.usenix.org/system/files/osdi22-yu.pdf','Yu et al. · Orca, iteration-level scheduling and selective batching. Slot examples assume rectangular padding.',`
@A static padded batch has sequence lengths 2, 4 and 8.
Number of rectangular slots?|24|14|Three rows times maximum length eight.
Useful slots?|14|24|Add actual lengths 2 + 4 + 8.
Padding count?|10|8|Subtract 14 useful positions from 24.
Useful fraction?|7/12|5/12|14/24 simplifies to 7/12.
Which row has six pads?|Length two|Length four|Subtract two from the maximum eight.
Split the longest request into its own batch. Remaining two padded together. Total slots?|16|14|Two times four plus one times eight.
Append a length-eight row. Additional slots?|8|32|The maximum stays eight. Only one new row is needed.
Append a length-ten row. New total?|40|34|All four rows now extend to ten.
Extend only the shortest row to four. Padding change?|Two fewer|No change|The rectangle stays fixed while two positions become useful.
Does the useful fraction alone determine measured GPU throughput?|No|Yes|Counting positions omits scheduling and per-operation costs.
@Consider iteration-level scheduling as in Orca.
What unit of work is issued before rescheduling?|One model iteration|A whole request lifetime|The scheduler regains control between iterations.
One request finishes before the others. When can waiting work join if capacity allows?|At a subsequent iteration boundary|Only after every active request ends|Membership can change between iterations.
Does selective batching batch every operation identically?|No|Yes|The design batches selected operations.
Two requests need 2 and 5 iterations. Both start together. How many iterations have both active if neither stalls?|2|5|The shorter one leaves after its second iteration.
Two lanes run requests of lengths 2 and 5. A third needs 3 and enters the free lane immediately. Total iterations?|5|8|The short lane performs 2 + 3 while the other performs five.
Same lengths 2 and 5 with a waiting 3. A static barrier delays the third until both finish. Total iterations?|8|5|The first batch consumes five, then the next consumes three.
Four lanes, one finishes, two wait. How many new requests fit immediately without preemption?|One|Two|Only one active slot was released.
Does faster admission imply fewer generated tokens per request?|No|Yes|Scheduling changes when work runs, not the specified output size.
A scheduler adds 1 ms at each of ten boundaries. Total added time without overlap?|10 ms|1 ms|Each of ten decisions incurs the stated cost.
Which comparison better isolates scheduling?|Same arrival trace and lengths|Different output caps per system|Equal work and arrival timing control queue demand.`)
cases('bandwidth','https://docs.nvidia.com/deeplearning/performance/dl-performance-matrix-multiplication/index.html','NVIDIA · Matrix Multiplication Background, arithmetic intensity and FLOPS:B. Decimal units.',`
@Use an ideal roofline with peak 200 GOP/s and bandwidth 50 GB/s.
Ridge intensity?|4 operations/byte|0.25 operations/byte|Divide 200 by 50.
At 2 operations/byte, throughput ceiling?|100 GOP/s|200 GOP/s|50 × 2 is below peak.
At 8 operations/byte, limiting resource?|Compute|Bandwidth|Bandwidth permits 400 GOP/s but peak is 200.
At exactly four operations per byte, which limit is lower?|Neither|Memory|Both bounds equal 200 GOP/s.
Move 10 GB once. Minimum transfer time?|0.2 s|5 s|Divide 10 GB by 50 GB/s.
Perform 50 billion operations. Minimum compute time?|0.25 s|4 s|Divide work by peak 200 GOP/s.
50 billion operations and 10 GB, perfect overlap. Lower time bound?|0.25 s|0.45 s|Take the larger of 0.25 and 0.2 seconds.
Same 50 billion operations but 25 GB. Arithmetic intensity?|2 operations/byte|0.5 operations/byte|Work divided by traffic gives 50/25.
For 100 billion operations, largest traffic at the ridge?|25 GB|400 GB|Divide work by four operations per byte.
At intensity 1, double only peak compute. New ceiling?|50 GOP/s|100 GOP/s|Memory still delivers 50 GB/s.
@Assume ideal streaming and decimal GB.
Seven billion two-byte weights. Bytes read once?|14 GB|7 GB|Each scalar contributes two bytes.
Read 14 GB at 1,000 GB/s. Minimum time?|14 ms|1.4 ms|0.014 seconds equals 14 milliseconds.
Four billion densely packed 4-bit values. Payload?|2 GB|4 GB|Two 4-bit values occupy one byte.
Eight operations per 2-byte load. Intensity?|4 operations/byte|16 operations/byte|Divide operations by bytes.
Reuse each loaded value four times at identical work per use. Intensity factor?|4|1/4|Work quadruples for the same traffic.
Double traffic for fixed work. Intensity factor?|1/2|2|Traffic is the denominator.
Move 3 GB in 6 ms. Effective bandwidth?|500 GB/s|50 GB/s|Divide 3 by 0.006.
To move 8 GB in 4 ms, required rate?|2,000 GB/s|32 GB/s|8 divided by 0.004 equals 2,000.
An ideal bound is 5 ms. Does that ensure a 5 ms measured run?|No|Yes|The lower bound ignores stalls and unmodeled work.
At fixed compute, reducing already hidden transfer time changes the perfect-overlap bound how?|Unchanged|Falls proportionally|Compute remains the larger time.`)
cases('agents',toolDoc,'MCP 2025-06-18 · Tools, security considerations and error handling. Scheduling examples use stated dependencies.',`
@Assume ideal parallelism with no overhead.
Three independent reads take 2, 3 and 4 seconds. Minimum completion time?|4 s|9 s|The slowest parallel branch determines completion.
Those same 2, 3 and 4 second reads must run in a chain. Completion time?|9 s|4 s|Dependent durations add along the required path.
Two parallel reads take 100 and 250 ms. A 50 ms merge needs both. Critical path?|300 ms|400 ms|Wait 250 ms, then add 50.
A 200 ms call unlocks two 150 ms branches. Time to finish both?|350 ms|500 ms|Run both branches together after their shared dependency.
Six independent 1 s calls are limited to two concurrent slots. Minimum time?|3 s|2 s|Two calls per wave require three waves.
Five independent 1 s calls and two slots. Minimum waves?|3|2|Two full waves leave one call outstanding.
A planner adds 80 ms and removes 50 ms from the critical path. Net effect?|30 ms slower|30 ms faster|Subtract the saved time from added overhead.
Parallel branches take 100 and 300 ms. Shorten only the first to 20 ms. Total saving?|0 ms|80 ms|The 300 ms branch still determines completion.
A tool needs a customer ID emitted by another call. Can both begin with complete inputs at the same instant?|No|Yes|The ID is unavailable until the producer finishes.
Four independent lookups are composed behind one interface. Does one client call prove one underlying operation?|No|Yes|Four internal invocations can still occur. Count work at both boundaries.
@A planner composes several MCP tools.
Where should permissions still be enforced?|At the server serving each tool|Only in planner instructions|Server access controls apply even to internally selected calls.
Which policy bounds a fan-out burst directly?|Rate limit invocations|Shorten result text|Output size does not bound invocation count.
A sensitive final call follows routine reads. What should the user inspect?|Final arguments before execution|Only the original high-level goal|The plan can transform inputs. Review the actual proposed values.
A tool returns structured content with an output schema. What should happen before model use?|Validate the result|Assume successful transport is validation|Transport success does not check content structure.
A tool stops responding. What limits client waiting?|A per-call timeout|An output schema|A deadline bounds waiting even when no output arrives.
A timed-out operation has an unknown outcome. Does timeout itself prove rejection?|No|Yes|A client can stop waiting before the server result arrives.
Which record helps reconstruct an unexpected tool chain?|Per-call audit events|Only final prose|Invocation records reveal which calls took place.
The result has isError true. Should a dependent calculation consume it as a normal result?|No|Yes|The marker identifies a failed execution even within a response.
An unknown tool is selected. Should business logic treat this as an empty successful search?|No|Yes|The tools specification classifies unknown tools as protocol errors.
A planner proposes five operations but a cap allows three. How many must be deferred or removed at minimum?|Two|Three|Five proposed minus three permitted leaves two.`)
const reasonPaper='https://arxiv.org/pdf/2504.20595v1'
cases('retrieval',reasonPaper,'ReasonIR v1 · Table 1 and caption, BRIGHT nDCG@10',`
@Use ReasonIR Table 1 on BRIGHT.
Which cutoff defines the reported ranking score?|10|100|nDCG@10 evaluates the first ten positions. A reranking pool can be deeper.
ReasonIR-8B original 24.4 and GPT-4 rewrite 29.9. Absolute gain?|5.5 points|22.5 points|29.9 minus 24.4 gives 5.5. The larger figure is relative percent.
From 24.4 to 29.9. Approximate relative gain?|22.5%|5.5%|Divide 5.5 by the original 24.4.
Rewritten dense 29.9 and hybrid 32.0. Difference?|2.1 points|7.6 points|Subtract the rewritten control to keep query treatment fixed.
Rewritten hybrid 32.0 and reranked row 36.9. Gap?|4.9 points|7.0 points|Subtract 32.0 from 36.9. Seven uses the dense-only reference.
Can 36.9 minus 24.4 be credited entirely to rewriting?|No|Yes|The higher row also includes changes in retrieval and reranking.
What does the hybrid row combine?|Dense and BM25 scores|Two reader answers|The caption describes interpolating retrieval scores.
At interpolation 0.5, component scores 0.4 and 0.8 give what?|0.6|1.2|Use half of each score before summing.
With 0.5 interpolation, dense score increases 0.2 and lexical stays fixed. Combined increment?|0.1|0.2|Only the dense half changes.
Can a reranker limited to the first 100 candidates recover an item ranked 101 outside that set?|No|Yes|Reordering a fixed pool never adds an absent document.
Does a larger average prove every query improved?|No|Yes|Gains on some queries can offset losses elsewhere.
Do nDCG points directly state answer accuracy?|No|Yes|Ranking quality and correct final answers are distinct measurements.`)
cases('retrieval',reasonPaper,'ReasonIR v1 · Table 2 and rewriting discussion, paired application examples',`
@Compare original and rewritten queries.
Did the authors report uniformly better dense-retriever GPQA performance?|No|Yes|Their Table 2 discussion reports declines on GPQA for dense retrievers.
Search engine GPQA moves from 33.8 to 36.4. Difference?|2.6 points|3.6 points|Subtract the initial score from the rewritten score.
Is a weaker rewriter proven to explain all GPQA losses?|No|Yes|The authors describe it as a hypothesis, without an isolating comparison.
To test only the rewriter, what stays fixed?|Retriever, reader and corpus|Only the final answer format|Changing the retrieval stack would conflate interventions.
In 100 paired queries, 11 hits gained and 7 lost. Net hit-rate change?|+4 points|+11 points|Subtract regressions before dividing by 100.
In 200 queries, 20 change hit status and 12 of those improve. Losses?|8|20|Twenty changes minus twelve gains gives eight regressions.
A rewrite adds 80 ms to 400 ms retrieval. Relative added time?|20%|16.7%|Compare the added time with the original 400 ms.
Which check directly catches lost product codes?|Compare exact identifiers before and after rewriting|Track mean query length alone|Length can stay constant while a critical identifier changes.`)
const graphPaper='https://arxiv.org/pdf/2404.16130v2'
cases('graph-rag',graphPaper,'Edge et al. v2 · Table 2 and Figure 2, global summarization',`
@GraphRAG Table 2, podcast corpus.
Which needs fewer context tokens, C0 or global text summary TS?|C0|TS|C0 uses 26,657 compared with 1,014,611 for TS.
Approximate TS/C0 token ratio?|38×|2.6×|Divide 1,014,611 by 26,657. The 2.6 figure is a percentage.
C0 has 34 units and TS 1,669. Unit difference?|1,635|1,703|Subtract 34 from 1,669.
What is average C0 context tokens per unit?|About 784|About 34|26,657 divided by 34 is approximately 784.
C1 needs 225,756 tokens. Does a 200,000 total-token budget cover it?|No|Yes|It exceeds the cap by 25,756.
C2 uses 565,720 and C3 uses 746,100. Which costs more in context tokens?|C3|C2|C3 adds 180,380 tokens.
Is TS the same as a single local top-k vector lookup?|No|Yes|TS summarizes source chunks globally. It is a different baseline.
Does lower context volume prove equal answer quality?|No|Yes|Table 2 counts inputs. Figure 2 evaluates answers separately.
@GraphRAG Table 2, news corpus.
C0 uses 39,770 tokens. How many more than podcast C0 at 26,657?|13,113|66,427|Subtract the podcast count from the news count.
TS uses 1,707,694 tokens. Approximate TS/C0 ratio?|43×|23×|Divide by 39,770 and round.
C0 has 55 units while C1 has 555. Difference?|500|610|555 minus 55 gives 500.
Does the context count include building the graph?|No|Yes|The table describes the context provided by the different conditions.
@Consider the GraphRAG evaluation design.
Five users, five tasks each, five questions per task. Questions per dataset?|125|15|Multiply three branching factors of five.
Repeat 125 comparisons five times. Total evaluations per fixed pairing and dataset?|625|130|Each of 125 questions receives five evaluations.
Are five repeated judgments five new question designs?|No|Yes|They repeat a prompt and measure variation in judgments.
Did every GraphRAG condition beat naive RAG for comprehensiveness in Figure 2?|Yes|No|The caption reports that pattern for both comprehensiveness and diversity.
Does that result establish exact invoice lookup performance?|No|Yes|The evaluation targets global questions, not individual fact retrieval.
A graph costs $90 to build and saves $0.03 per query. Break-even count ignoring refresh?|3,000|300|Divide fixed construction cost by per-query savings.
A rebuild costs $50 after 1,000 queries saving $0.04 each. Is it recovered?|No, short by $10|Yes, $10 surplus|1,000 times four cents saves only $40.
Which control separates graph summaries from global summarization itself?|Global text summarization|An unanswered query|TS retains the global approach while replacing community summaries with source text.`)
cases('lora','https://arxiv.org/pdf/2106.09685v2','Hu et al. v2 · §4.1, Equation 3 and Table 2',`
@Adapt a 128 × 64 weight with rank 4 via BA.
Shape of B?|128 × 4|4 × 128|Its outer dimension must match output width 128.
Shape of A?|4 × 64|64 × 4|A first projects the 64 inputs to four coordinates.
How many entries in both factors?|768|512|128 × 4 plus 4 × 64 gives 768.
Entries in the original dense weight?|8,192|768|Multiply 128 by 64.
Factor entries as percentage of dense entries?|9.375%|6.25%|Divide 768 by 8,192 then multiply by 100.
Largest possible update rank?|4|64|The product passes through a four-dimensional space.
Input vector has 64 entries. Width immediately after A?|4|128|The rows of A determine its output size.
At rank 8 how many factor entries?|1,536|3,072|Rank doubles both linear terms. It does not quadruple their sum.
At alpha 16 and rank 4, scaling factor?|4|64|Divide alpha by rank.
With two independent adapters sharing the base, extra factor entries?|1,536|9,728|Count two sets of 768 without charging for the existing base.
@Use Hu et al.’s original parameterization.
Which weights are frozen during adaptation?|Original weight matrix|Both low-rank factors|Equation 3 learns A and B while keeping the base fixed.
Why is the initial update zero with random A?|B starts at zero|Random entries always cancel|Multiplying by the zero matrix eliminates the initial update.
If both factors started at zero, what happens to first-order gradients through BA alone?|Both vanish|Both are random|Each factor’s derivative includes the other zero factor.
Can a rank-four parameterization yield rank two?|Yes|No|Four is an upper bound. Factor columns need not be independent.
Which merged matrix reproduces an unscaled additive update?|W + BA|W × BA|The forward pass adds the two outputs by linearity.
At square width 100, what rank gives as many factor entries as dense entries?|50|100|Solve 200r = 10,000.
Does a small trainable fraction remove the frozen weights from inference?|No|Yes|The base contribution remains in the forward calculation.
Table 2 RoBERTa-base MNLI reports 87.5 versus 87.6 for full tuning. Absolute gap?|0.1 point|1 point|Subtract the displayed accuracies.
Is the starred full-tuning value in Table 2 a fresh paired rerun?|No|Yes|The caption identifies starred numbers as previously published.
Does the MNLI gap prove one method superior on every task?|No|Yes|One metric with reported variation cannot establish a universal ordering.`)
cases('speculative-decoding','https://arxiv.org/pdf/2211.17192v2','Leviathan et al. v2 · Algorithm 1 and Table 2',`
@Use exact speculative decoding with four guesses, no early stop.
Maximum emitted tokens per round?|5|4|After all four guesses pass, sample one additional target token.
First guess rejected. How many tokens emitted?|1|0|The adjusted distribution supplies a correction.
Third guess rejected. How many guessed tokens survive?|2|3|Keep only the prefix before the first rejection.
Second guess rejected. Can a high-scoring third guess still be committed?|No|Yes|Its conditioning prefix included the rejected token.
How many target distributions are evaluated including the bonus position?|5|4|Evaluate the current prefix and each of its four extensions.
Are the four draft guesses generated autoregressively?|Yes|No|The draft proposes them sequentially. The target checks prefixes in parallel.
@Let p denote target probability and q draft probability of the proposed token.
p = 0.2, q = 0.5. Acceptance probability?|0.4|0.3|Use p/q capped at one. Subtraction belongs to correction.
The target assigns twice the mass of the draft to the proposal. What does the probability cap do?|Accepts with certainty|Rejects half the time|The ratio is two. Every uniform draw from zero to one passes.
p = 0 and q positive. Acceptance probability?|0|1|A token with zero target mass cannot survive.
If p and q agree everywhere, how often are proposals rejected?|Never|Half the time|Every sampled proposal has ratio one.
At rejection, which residual is normalized?|Positive part of p−q|Positive part of q−p|Correction restores underrepresented target mass.
Target (0.7,0.3), draft (0.4,0.6). Which correction token has mass?|First|Second|The positive residual is (0.3,0). Normalize to (1,0).
Does exact sampling require identical output strings across independent runs?|No|Yes|The guarantee concerns probability distributions rather than random draws.
@Compare equal output lengths, including draft and verification time.
Ordinary cost 10 ms/token. Three emitted tokens take 24 ms. Speedup?|1.25×|3×|Compare 30 ms with 24 ms.
A 24 ms round emits only two tokens. Baseline 10 ms/token. Which is faster?|Baseline|Speculation|Two ordinary tokens take 20 ms, four less than the round.
Rounds emit 1 and 5 tokens in 10 and 20 ms. Pooled time per token?|5 ms|7 ms|Divide total 30 ms by six tokens. An unweighted mean over rounds is biased.
At 8 ms/token baseline, four emitted tokens break even at what round time?|32 ms|2 ms|Four ordinary token steps cost 4 × 8 ms.
Table 2, ENDE temperature zero and seven guesses. Which is faster, small or large draft?|Small|Large|Reported speedups are 3.4× and 1.7× despite higher acceptance for large.
Table 2 ENDE, small draft and seven guesses. Temperature zero versus one speedup gap?|0.8×|1.2×|Subtract 2.6 from 3.4.
Do the batch-one TPU-v4 measurements establish throughput at high GPU concurrency?|No|Yes|Hardware and batch conditions change. Repeat with the intended workload.`)
cases('live-asr','https://arxiv.org/pdf/2307.14743v2','Whisper-Streaming v2 · Figure 1, LocalAgreement-2 and Table 2',`
@Apply LocalAgreement-2 to token sequences in the unconfirmed suffix.
Updates “red fox” and “red box”. What becomes stable?|red|red fox|Only the first token matches before disagreement.
Updates “go now” and “go now please”. Stable prefix?|go now|go now please|The final word occurs in only one update.
Updates “cat runs” and “dog runs”. Any stable prefix?|None|runs|A shared ending cannot repair different initial words.
Updates “a b c” and “a x c”. How many tokens confirmed?|1|2|Stop at the first mismatch even though c matches later.
Two identical three-token updates. Stable token count?|3|2|All positions agree across both hypotheses.
First update empty, second has two words. Stable count?|0|2|No token appears in both prefixes.
Can two successive hypotheses agree on a wrong word?|Yes|No|Agreement tests consistency, without an external reference.
Should a fresh suffix be compared against text already confirmed as if it were new?|No|Yes|Figure 1 applies agreement to the unconfirmed portion.
@Measure illustrative latency from word end.
Word ends at 1.2 s, first appears at 1.4 s and commits at 2.1 s. Commitment lag?|0.9 s|0.2 s|Subtract word end from commitment, not first appearance.
First appearance 2.5 s, commitment 3.3 s. Time spent provisional?|0.8 s|3.3 s|Subtract first appearance from finalization.
Confirmations lag 1, 2 and 6 seconds. Mean?|3 s|2 s|Nine seconds divided by three. Two is the median.
Updates every 500 ms. First appearance on one update, agreement next update. Additional wait ignoring compute?|500 ms|1,000 ms|Two observations are separated by one interval.
Four nonoverlapping 0.5 s chunks. Audio duration?|2 s|0.5 s|Add the four disjoint spans.
Does a 0.5 s minimum chunk impose a 0.5 s maximum commitment lag?|No|Yes|Processing time and repeated disagreement can delay commitment.
@Whisper-Streaming Table 2, ESIC dev, minimum chunk 0.5 s.
German WER without and with VAD is 12.3% and 9.5%. Absolute reduction?|2.8 points|22.8 points|Subtract the percentages. Roughly 22.8% is the relative reduction.
German latency changes from 3.97 s to 4.11 s. Effect?|140 ms slower|140 ms faster|4.11 minus 3.97 is positive 0.14 s.
Does German VAD satisfy a strict mean latency cap of 4.0 s in this row?|No|Yes|The reported 4.11 exceeds the limit despite improved WER.
English WER changes from 8.5% to 8.3%. Reduction?|0.2 points|2.8 points|Subtract within English. The larger improvement belongs to German.
English latency with VAD 3.54 s, without 3.27 s. Added latency?|270 ms|27 ms|0.27 seconds times 1,000 gives 270 ms.
Do both language rows show lower WER and higher latency with VAD?|Yes|No|English trades 0.2 points for 0.27 s and German 2.8 points for 0.14 s.`)
cases('visual-retrieval','https://arxiv.org/pdf/2407.01449v6','ColPali v6 · Equation 1 and Table 2',`
@For late interaction, sum each query token’s largest patch dot product.
Rows [1,4] and [3,2]. Score?|7|6|Select 4 and 3 independently.
Rows [4,1] and [5,2]. Can the same patch win twice?|Yes|No|Both maxima are in the first column. There is no exclusivity constraint.
Row [−3,−1]. Contribution?|−1|0|The maximum is negative. Equation 1 does not clip at zero.
Row [2,2,2]. Contribution?|2|6|A tie still produces one maximum.
Two rows with maxima 4 and 6. Is the score their average?|No, it is 10|Yes, it is 5|The outer reduction is summation.
Append a patch below every row maximum. Score change?|Zero|It decreases|No existing maximum is displaced.
Append a patch improving one maximum from 2 to 5 only. Score increase?|3|5|Replace the old contribution, adding only the difference.
Can adding a patch decrease the score for fixed existing vectors?|No|Yes|A maximum over a superset cannot shrink.
Duplicate an existing patch vector. Effect on score?|None|Adds its full similarity|Duplicate columns cannot increase any maximum.
Duplicate a query row whose maximum is 3. Effect?|Adds 3|No effect|Every query row contributes separately.
Permute the patch columns after computing embeddings. Score?|Unchanged|Order-dependent|Each row retains the same set of values.
Three query vectors and 100 patch vectors. Pairwise comparisons?|300|103|Each of three rows is scored against 100 columns.
Halve patch count at fixed query length. Dot-product count?|Halves|Quarters|Only one dimension of the score matrix shrinks.
Page A maxima (8,0), page B (5,5). Winner?|B|A|The sums are 8 and 10. The largest individual match alone misleads.
Can two winning patches correspond to unrelated table rows?|Yes|No|Independent maxima do not enforce a shared row.
Does a high page score establish the correctness of a generated answer?|No|Yes|The score ranks pages and never checks generated claims.
@ColPali Table 2 on ViDoRe.
Which ranking cutoff is reported?|5|10|The table uses nDCG@5.
BiPali averages 58.8 and ColPali 81.3. Gap?|22.5 points|38.3 points|Subtract 58.8 from 81.3. The relative change uses a different scale.
Can those averages establish a latency advantage?|No|Yes|The displayed metric measures ranking, not wall time.
Are text-only results reported for every visual-only benchmark?|No|Yes|The table caption excludes these combinations. A missing result is not a zero.`)
cases('quantization','https://arxiv.org/pdf/2306.00978v6','AWQ v6 · Tables 1–3, low-bit weights and grouping. Payload examples assume dense packing.',`
@Count raw weight bits only, ignoring metadata.
Eight million 4-bit weights. Decimal payload?|4 MB|8 MB|Divide 32 million bits by eight.
A file holds exactly three bytes. How many complete 3-bit codes fit if codes may cross byte boundaries?|8|6|Three bytes supply 24 bits, enough for eight codes. Rounding down within every byte wastes space.
FP16 to 4-bit weights. Compression factor?|4×|2×|Divide 16 by four.
FP16 to 3-bit weights. Raw fraction retained?|18.75%|25%|3/16 equals 0.1875.
How many packed 4-bit weights fit in 64 bytes?|128|64|Each byte carries two weights.
1% at 16 bits and 99% at 3 bits. Mean bits per weight?|3.13|3.16|0.16 plus 2.97 equals 3.13.
Does a smaller bit count alone ensure lower end-to-end latency?|No|Yes|Packing, dequantization and kernels also cost time.
@Use 3-bit weights in groups of 128 with one hypothetical 16-bit scale per group.
Raw bytes per group?|48|384|384 is the bit count. Divide by eight.
Bytes including scale per group?|50|64|Add two bytes to the 48-byte payload.
Effective bits per weight?|3.125|3.5|Add 16/128 bits of scale overhead.
1,024 weights. Scale count?|8|16|Divide 1,024 by group size 128.
Halve group size at constant scale precision. Scale overhead per weight?|Doubles|Halves|Each scale is shared across half as many entries.
@AWQ Table 3, OPT-6.7B, 3-bit groups of 128 except the FP16 baseline.
Which is lower, AWQ perplexity 11.39 or RTN 23.54?|AWQ|RTN|Lower perplexity is preferred and 11.39 is smaller.
AWQ 11.39 versus FP16 10.86. Remaining gap?|0.53|1.53|Subtract the full-precision baseline.
RTN 23.54 to AWQ 11.39. Absolute reduction?|12.15|12.68|Subtract 11.39. Using FP16 instead changes the result.
Does the 1% FP16 row beat AWQ at displayed precision?|No, both are 11.39|Yes|Rounded results tie here. They need not be identical before rounding.
Does this table measure KV cache compression?|No|Yes|It compares weight quantization settings and perplexity.
@Practical interpretation of AWQ weight compression.
According to Table 1, which signal guided salient channel selection?|Activation distribution|Weight magnitude alone|The table contrasts activation-guided selection with weight-based selection.
Weights 8 GB and other allocations 8 GB. Quarter only weights. New total?|10 GB|4 GB|Two GB of weights remain alongside eight unchanged GB.
If the new total is 10 GB against a 9 GB cap, does a fourfold weight reduction suffice?|No|Yes|The complete allocation still exceeds capacity by 1 GB.`)
cases('training-optimizers','https://arxiv.org/pdf/2502.16982v1','Muon is Scalable v1 · §3.5 and Table 6, controlled application exercises',`
@Moonlight-1.2T Table 6. Compare fine-tuning optimizers at fixed pretraining.
Muon pretraining, GSM8K 68.0 vs 64.9 for Muon vs AdamW fine-tuning. Difference?|+3.1 points|+5.9 points|Subtract 64.9 from 68.0. Both use Muon pretraining.
AdamW pretraining, GSM8K 62.1 vs 64.6 for Muon vs AdamW fine-tuning. Difference?|−2.5 points|+2.5 points|62.1 minus 64.6 is negative.
Does GSM8K favor the same fine-tuning optimizer for both initializations?|No|Yes|Muon leads after Muon pretraining but trails after AdamW pretraining.
Fine-tuning effects +3.1 and −2.5. Difference between effects?|5.6 points|0.6 points|Subtract a negative effect rather than adding signed effects.
Muon pretraining, MMLU 55.7 vs 50.2. Muon fine-tuning advantage?|5.5 points|3.7 points|55.7 minus 50.2 equals 5.5.
AdamW pretraining, MMLU 55.3 vs 52.0. Muon fine-tuning advantage?|3.3 points|5.5 points|Subtract within the AdamW-pretrained columns.
Muon pretraining, HumanEval 57.3 vs 52.4. Difference?|4.9 points|3.6 points|Subtract the two HumanEval scores under the same pretraining.
AdamW pretraining, HumanEval 53.7 vs 53.1. Difference?|0.6 points|6 points|The displayed difference is six tenths.
Which benchmark uses five shots in Table 6?|GSM8K|HumanEval|HumanEval is listed at zero shots.
Can a comparison changing both pretraining and fine-tuning isolate fine-tuning?|No|Yes|Both factors vary, so use columns with the same pretraining.
Do these task scores alone establish faster training?|No|Yes|There is no time denominator in an exact-match score.
Does a displayed 0.6-point difference alone establish statistical significance?|No|Yes|A point estimate does not provide variability over runs.
@Compare optimizers on the same target loss. Times are hypothetical.
A takes 80 steps at 1.5 s. B takes 100 at 1 s. Which finishes first?|B|A|A takes 120 seconds, B 100.
A step costs 25% more. Fraction of baseline steps for a time tie?|80%|75%|Divide one by 1.25.
A takes 90 seconds plus 15 seconds setup. B takes 100 all-in. Winner?|B|A|A actually consumes 105 seconds.
Two methods each process 1,000 steps. One doubles tokens per step. Are token budgets matched?|No|Yes|Total tokens multiply steps by batch tokens.
A 600 s budget with 2.5 s per update and no setup permits how many complete updates?|240|1,500|Divide 600 by 2.5.
A takes 75 s instead of 100. Speedup factor?|1.33× approximately|1.25×|Divide old time by new time. A 25% reduction differs from a 25% speedup.
A fails to reach threshold before the deadline. Should its last step count be recorded as time to target?|No|Yes|The event did not occur. Report the unmet threshold and budget.
If curves cross, which measurement answers a fixed-deadline choice?|Quality at the deadline|Only the initial slope|An early lead can disappear before the budget runs out.`)

// Exact legacy phrases only. Never guess where natural-language equations end.
const legacyMath = new Map(Object.entries({
 "B × max(Lᵢ)":String.raw`B\times\max(L_i)`,
 "ΣLᵢ":String.raw`\sum_i L_i`,
 "Lᵢ":String.raw`L_i`,
 "w′ = w − ηw = (1−η)w":String.raw`w^{\prime}=w-ηw=(1-η)w`,
 "|1−η| < 1":String.raw`|1-η|<1`,
 "0 < η < 2":String.raw`0<η<2`,
 "cos(2π(f + mF)n/F)":String.raw`\cos(2π(f+mF)n/F)`,
 "cos(2πfn/F)":String.raw`\cos(2πfn/F)`,
 "N(b−c−rh−e)−F":String.raw`N(b-c-rh-e)-F`,
 "x = (70r₃ + 21r₅ + 15r₇) mod 105":String.raw`x=(70r_3+21r_5+15r_7)\bmod 105`,
 "x′+b = (1−k)(x+b)":String.raw`x^{\prime}+b=(1-k)(x+b)`,
 "(1−k)x−kb":String.raw`(1-k)x-kb`,
 "p(1−p)":String.raw`p(1-p)`,
 "aⁿ":String.raw`a^n`,
 "γᵏRₜ₊ₖ₊₁":String.raw`γ^k R_{t+k+1}`,
 "Gₜ":String.raw`G_t`,
 "log(1 + exp(−βΔ))":String.raw`\log(1+\exp(-βΔ))`,
 "30 − 4 − 0.04q":String.raw`30-4-0.04q`,
 "max(F/P,D/B)":String.raw`\max(\frac{F}{P},\frac{D}{B})`,
 "min(P,BF/D)":String.raw`\min(P,\frac{BF}{D})`,
 "0.05(1−p)":String.raw`0.05(1-p)`,
 "(W/P)²":String.raw`(W/P)^2`,
 "j ≤ (N − W)/H":String.raw`j\leq\frac{N-W}{H}`,
 "max(0, 1 + floor((N − W)/H))":String.raw`\max(0,1+\lfloor\frac{N-W}{H}\rfloor)`,
 "1/(k+1)":String.raw`\frac{1}{k+1}`,
 "min(nₑ,C)":String.raw`\min(n_e,C)`,
 "Σ max(nₑ − C, 0)":String.raw`\sum_e\max(n_e-C,0)`,
 "2 × L × B × Hkv × T × D × bytes":String.raw`2\times L\times B\times H_{kv}\times T\times D\times\mathrm{bytes}`,
 "ρ = λ/μ":String.raw`ρ=\frac{λ}{μ}`,
 "pₙ = (1−ρ)ρⁿ":String.raw`p_n=(1-ρ)ρ^n`,
 "ρ/(1−ρ)":String.raw`\frac{ρ}{1-ρ}`,
 "(p−y)²":String.raw`(p-y)^2`,
 "r(1−p)² + (1−r)p²":String.raw`r(1-p)^2+(1-r)p^2`,
 "(p−r)² + r(1−r)":String.raw`(p-r)^2+r(1-r)`,

 'sᵢ = q·kᵢ / √d':String.raw`s_i=\frac{q\cdot k_i}{\sqrt{d}}`,
 'wₙ = (1−η)ⁿw₀':'w_n=(1-η)^n w_0',
 'xₜ = √a x₀ + √(1−a) ε':String.raw`x_t=\sqrt{a}x_0+\sqrt{1-a}ε`,
 'hₜ = a hₜ₋₁ + xₜ':'h_t=a h_{t-1}+x_t',
 'Gₜ = Rₜ₊₁ + γGₜ₊₁':'G_t=R_{t+1}+γG_{t+1}',
 'pₙ₊₁ = (λ/μ)pₙ':String.raw`p_{n+1}=\frac{λ}{μ}p_n`,
 '1/(μ−λ)':String.raw`\frac{1}{μ-λ}`,
 '2/(k+5)':String.raw`\frac{2}{k+5}`,
 'C = ceil(fT/E)':String.raw`C=\lceil\frac{fT}{E}\rceil`
}))
function typesetRadar(root){
 if(!root || !window.MathMLElement || !window.temml)return
 // A browser can expose MathMLElement without actually laying out fractions.
 if(typesetRadar.supported===undefined){
  const probe=document.createElement('span')
  probe.hidden=false
  document.body.append(probe)
  try{
   temml.render(String.raw`\frac{1}{2}`,probe,{trust:false})
   const parts=probe.querySelector('mfrac')?.children
   typesetRadar.supported=!!parts && parts[1].getBoundingClientRect().top>parts[0].getBoundingClientRect().top
  }catch{typesetRadar.supported=false}finally{probe.remove()}
 }
 if(!typesetRadar.supported)return
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 const texts=[]
 while(walker.nextNode())if(!walker.currentNode.parentElement.closest('code,pre,math,script,style,textarea,svg,[data-tex]'))texts.push(walker.currentNode)
 const pattern=/(?<!\\)(?:\\\(([^\n]{1,400}?)\\\)|\\\[([\s\S]{1,400}?)\\\]|\$\$([^$]{1,400})\$\$|\$(?!\s)([^$\n]{1,200}?)(?<!\s)\$)/g
 for(const node of texts){
  const raw=node.data, matches=[...raw.matchAll(pattern)]
  for(const [phrase,tex] of legacyMath){
   for(let index=raw.indexOf(phrase);index>=0;index=raw.indexOf(phrase,index+phrase.length))matches.push(Object.assign([phrase,tex],{index}))
  }
  let start=0
  const frag=document.createDocumentFragment()
  for(const m of matches.sort((a,b)=>a.index-b.index||b[0].length-a[0].length)){
   const tex=m.slice(1).find(Boolean),block=!!(m[2]||m[3])
   if(m.index<start || (m[4] && /^\d+(?:[.,]\d+)?$/.test(tex)) || (m[4] && /\s/.test(tex) && !/[=^_\\]/.test(tex)))continue
   if(/[^\w\sα-ωΑ-Ω+*/=.,(){}^|\\<>−-]/u.test(tex)||/\\(?!(?:prime|max|min|cos|bmod|lfloor|rfloor|mathrm|frac|sqrt|cdot|times|sum|left|right|lceil|rceil|leq|geq|alpha|beta|gamma|theta|log|exp|infty)\b)/.test(tex))continue
   const el=document.createElement('span')
   try{
    temml.render(tex,el,{displayMode:block,throwOnError:true,trust:false,maxExpand:50})
    const math=el.querySelector('math')
    if(!math)continue
    el.dataset.tex=tex
    el.style.cssText=block?'display:block;overflow:auto;padding:.5em 0':'overflow-wrap:anywhere'
    // Preserve native fraction, script and root semantics for assistive tech.
    el.title=m[0]
    frag.append(raw.slice(start,m.index),el)
    start=m.index+m[0].length
   }catch{}
  }
  if(start){frag.append(raw.slice(start));node.replaceWith(frag)}
 }
}

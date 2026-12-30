// SVG primitives take numeric values from the experiment and fixed labels only.
function diagram(node,kind,x){
 const a=x/100,A='#75ebda',B='#ffbe75',C='#426180',ink='#e7f2ff'
 const n=(length,f)=>Array.from({length},(_,i)=>f(i))
 const rect=(x,y,w,h,c=A,r=2)=>'<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" fill="'+c+'" rx="'+r+'"/>'
 const point=(x,y,c=A,r=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const label=(x,y,t,c=ink,anchor='start')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+c+'" font-size="10">'+t+'</text>'
 const line=(points,c=A,w=2)=>'<polyline points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+c+'" fill="none" stroke-width="'+w+'" stroke-linejoin="round"/>'
 let caption='',svg=''
 function split(left,right,p){
 svg=label(3,18,left)+label(277,18,right,ink,'end')+rect(3,30,274,17,C)+rect(3,30,274*p,17,A)+rect(3+274*p,30,274*(1-p),17,B)+label(3,61,(100*p).toFixed(1)+'%',A)+label(277,61,(100-100*p).toFixed(1)+'%',B,'end')
 caption=left+' and '+right+' as shares of the total'
 }
 function series(title,ys,minimum,maximum){
 const low=Math.min(minimum,...ys),high=Math.max(maximum,...ys),py=y=>49-(y-low)/(high-low)*43
 const points=ys.map((y,i)=>[6+i*268/(ys.length-1),py(y)])
 svg=rect(2,py(0),276,1,C)+line(points)+points.map(([x,y])=>point(x,y,ink,2.2)).join('')+label(3,64,title)+label(276,64,ys.length-1+' steps',A,'end')
 caption=title+' over '+(ys.length-1)+' steps. The vertical scale adjusts to the data.'
 }
 function compare(l,r,u,v,max=Math.max(1,u,v)){
 svg=label(0,12,l)+label(280,12,Number(u.toFixed(2)),A,'end')+rect(0,18,280,8,C)+rect(0,18,280*u/max,8)+label(0,46,r)+label(280,46,Number(v.toFixed(2)),B,'end')+rect(0,52,280,8,C)+rect(0,52,280*v/max,8,B)
 caption=l+' '+u.toFixed(2)+', '+r+' '+v.toFixed(2)
 }
 switch(kind){
 case 'frames':compare('Window · ms','Hop · ms',x,10,60);break
 case 'fusion':compare('A · two fifths','B · one first',2/(x+5),1/(x+1),Math.max(2/(x+5),1/(x+1)));break
 case 'capacity':split('Accepted','Overflow',1-Math.max(0,x-30)/100);break
 case 'kv':compare('8 heads · GiB','32 heads · GiB',x/8,x/2,16);break
 case 'queues':split('Service','Queue',1-x/10);break
 case 'calibration':compare('Forecast','Observed',a,.7,1);break
 case 'attention':split('First token','Second token',1/(1+Math.exp(-x/10)));break
 case 'dpo':split('Preferred answer','Alternative',1/(1+Math.exp(-x/10)));break
 case 'diff':split('Signal variance','Noise variance',a);break
 case 'risk':split('Caught','Missed',a);break
 case 'precision':compare('True positives per 10,000','False positives per 10,000',9000*a,500*(1-a));break
 case 'roi':compare('Manual cost ($)','Assisted cost ($)',5000,1400+50*x);break
 case 'price':compare('Subscription ($)','Variable cost ($)',30,4+.04*x);break
 case 'rl':compare('Three now','Ten after five steps',3,10*a**5);break
 case 'band':compare('At 1,000 GB/s (ms)','At selected bandwidth (ms)',14,14000/x);break
 case 'mcp':compare('Cold session (ms)','Warm session (ms)',(x+2)*80,x*80);break
 case 'control':series('True offset in cm',n(6,i=>(100+x)/2**i-x),-20,100);break
 case 'grad':series('Weight from an initial value of 1',n(6,i=>(1-a)**i),-1,1);break
 case 'rnn':series('Share of original signal',n(21,i=>a**i),0,1);break
 case 'rns':
 caption='Residues after multiplying by four'
 svg=[3,5,7].map((m,i)=>{
 let left=i*93,rem=x*4%m
 return label(left+3,13,'mod '+m)+label(left+3,37,(x%m)+' × 4 → '+rem,A)+n(m,j=>rect(left+3+j*11,46,8,13,j<rem?A:C)).join('')
 }).join('');break
 case 'moe':
 caption='Selected experts out of eight'
 svg=n(8,i=>rect(3+i*35,12,28,30,i<x?A:C,6)+label(17+i*35,31,i+1,i<x?'#102944':ink,'middle')).join('')+label(2,60,'Selected experts',A)+label(276,60,'Idle on this token',ink,'end');break
 case 'vision':
 caption='Image grid and token count'
 svg=rect(2,1,64,64,A)+label(80,24,x*16+' × '+x*16+' pixels')+label(80,45,x*x+' patches of 16 × 16 pixels',A)
 for(let i=1;i<x;i++)svg+=rect(2+64*i/x,1,.6,64,C)+rect(2,1+64*i/x,64,.6,C)
 break
 case 'batch':
 caption='Useful slots and padding for each sequence'
 svg=[2,4,x].map((l,i)=>rect(0,2+i*15,280,11,C)+rect(0,2+i*15,280*l/Math.max(4,x),11,A)).join('')+label(0,61,'Useful tokens',A)+label(278,61,'Unused slots',ink,'end');break
 case 'rank':
 caption='Relevant document at position four'
 svg=n(10,j=>rect(1+j*28,10,24,28,j===3?B:j<x?A:C)+label(13+j*28,28,j+1,j<x||j===3?'#102944':ink,'middle')).join('')+rect(1,42,x*28-4,2,A)+label(1,61,'Retrieved',A)+label(278,61,'Relevant passage',B,'end');break
 case 'ab':{
 let y=x-60,e=196*Math.sqrt((.24+a*(1-a))/1000)
 caption='Difference in success rates with a 95 percent interval'
 svg=rect(139,4,1,39,C)+rect(140+5*(y-e),22,10*e,3,A)+point(140+5*y,23,B,5)+label(2,58,'−28 pts')+label(140,58,'No change',ink,'middle')+label(278,58,'+28 pts',ink,'end')
 break}
 case 'fold':{
 caption='Input wave with samples over one millisecond'
 const y=(i,f)=>24-19*Math.cos(Math.PI*2*i*f/8000)
 svg=line(n(181,i=>[4+272*i/180,y(i*8/180,x)]),C,2)+line(n(181,i=>[4+272*i/180,y(i*8/180,Math.min(x,8000-x))]),A,1.3)+n(9,i=>point(4+i*34,y(i,x),B,2.8)).join('')+label(2,62,'Samples',B)+label(277,62,'Aliased cosine · 1 ms',A,'end')
 break}
 }
 node.innerHTML='<svg role="img" aria-label="'+caption+'" viewBox="0 0 280 68">'+svg+'</svg>'
}

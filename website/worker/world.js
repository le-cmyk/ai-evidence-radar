import * as T from '/three.js'
import {software} from '/software.js?v=11'
// Fixed world coordinates shared by picking, camera destinations and island markers.
const overview=[[-11,-2],[-3.4,-7.4],[7.7,-5.9],[-6.45,7.36],[.12,.85],[10.23,5.33]]
const cream=0xfff0ca,white=0xfffef1,ink=0x203453,gold=0xffad33,red=0xe45532,blue=0x2a7196,wood=0xab6042,green=0x48804a
export function launch(box,labels,choose){
 const systems=box.dataset.home==='/systems'
 const applied=box.dataset.home==='/applied'
 const stages=[...box.querySelectorAll('#pins button')]

 const portrait=box.clientWidth/box.clientHeight<.81
 const layout=systems?(portrait?[[2,-12],[-5.65,-5.7],[-4.8,4.2],[6.02,-2.87],[3.3,5.63],[-1.28,13.8]]:[[-10.6,-4.88],[-1.4,-7.3],[8,-4.33],[-9.29,5.23],[-.65,2.14],[9.4,6.42]]):applied?(portrait?[[2,-12],[-5.7,-6.8],[-4,3.8],[5.3,-2.5],[3.3,6.1],[-1.85,13.7]]:[[8.9,-4.65],[-1.4,-7.2],[-10.6,-2.7],[10.6,5.36],[1.3,1.63],[-6.56,6.8]]):portrait?[[-.9,-11.65],[5.55,-4.65],[4.98,5.68],[-6.15,-3.6],[-3.03,4.1],[-1.8,13.43]]:overview
 const places=layout.map(([x,z])=>[x*1.48,z*1.5])
 let seed=427
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-18,18,11,-11,.1,180)
 const surface=document.createElement('canvas'),context=surface.getContext('webgl2',{antialias:true})
 const renderer=context?new T.WebGLRenderer({canvas:surface,context,antialias:true}):software()
 renderer.setPixelRatio(Math.min(1.6,devicePixelRatio))
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 const canvas=renderer.domElement
 canvas.setAttribute('aria-label','Flight over six research islands')
 const sun=new T.DirectionalLight(0xffefd0,2.1)
 sun.position.set(-14,28,12);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-31,right:31,top:29,bottom:-29,near:1,far:68})
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.025;sun.shadow.bias=-.0002
 scene.add(sun,new T.HemisphereLight(0xfffaff,0xacc7eb,1.98))
 scene.fog=new T.FogExp2(0xc8eeee,.005)
 scene.background=new T.Color(0x9bdce3)
 const batch=new Map(),tmp=new T.Object3D(),geos={},mats={},motion=[]
 function shape(k){
 if(!geos[k])geos[k]=k==='cube'?new T.BoxGeometry():k==='rock'?new T.DodecahedronGeometry(.5):k==='ball'?new T.SphereGeometry(.5,16,10):k==='ring'?new T.TorusGeometry(.46,.035,6,26):k==='gem'?new T.OctahedronGeometry(.5):new T.CylinderGeometry(k==='cone'?.015:k==='roof'?.29:.5,.5,1,12)
 return geos[k]
 }
 let ox=0,oz=0,oy=0,angle=0;const rotation=new T.Matrix4()
 // A mechanism pivots around a point in the island's own coordinates.
 let joint=null
 function begin(x,y,z,update){
 const base=new T.Group(),pivot=new T.Group()
 base.position.set(ox,oy,oz);base.rotation.y=angle
 pivot.position.set(x,y,z);base.add(pivot);scene.add(base)
 motion.push(t=>update(pivot,t))
 joint={pivot,x,y,z}
 }
 function finish(){joint=null}
 function part(k,c,x,y,z,w,h=w,d=w,rx=0,ry=0,rz=0,parent){
 if(joint&&!parent){
 const mesh=new T.Mesh(shape(k),mats[c]??=new T.MeshStandardMaterial({color:c}))
 mesh.position.set(x-joint.x,y-joint.y,z-joint.z);mesh.rotation.set(rx,ry,rz);mesh.scale.set(w,h,d)
 mesh.castShadow=true;joint.pivot.add(mesh);return mesh
 }
 const o=parent?new T.Mesh(shape(k),mats[c]??=new T.MeshStandardMaterial({color:c})):tmp
 o.position.set(x+ox,y+oy,z+oz);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d)
 if(parent){parent.add(o);o.castShadow=true;return o}
 o.updateMatrix()
 if(angle){
 o.matrix.setPosition(x,y+oy,z).premultiply(rotation)
 o.matrix.elements[12]+=ox;o.matrix.elements[14]+=oz
 }
 if(!batch.has(k))batch.set(k,[])
 batch.get(k).push([o.matrix.clone(),new T.Color(c)])
 }
 const block=(...a)=>part('cube',...a),cyl=(...a)=>part('cyl',...a)
 function tree(x,z,h){
 cyl(wood,x,h*.23,z,.13,h*.46)
 const c=[0x147162,0x368858,0x629f46,0x176152][Math.floor(rand()*4)]
 for(let j=0;j<3;j++)part('cone',c,x,h*(.42+.2*j),z,h*(.55-.105*j),h*.58,h*(.55-.105*j))
 }
 function windowBand(x,y,z,r,n){
 for(let j=0;j<n;j++){let a=j*6.283/n;block(ink,x+r*Math.sin(a),y,z+r*Math.cos(a),.24,.5,.08,0,a)}
 }
 function tower(x,z,r,h,c){
 cyl(cream,x,h/2,z,r*2,h)
 for(let y=.45;y<h;y+=.84){windowBand(x,y,z,r,Math.round(r*10));cyl(c,x,y+.34,z,r*2+.16,.12)}
 part('cone',c,x,h+.5,z,r*2.35,1.15,r*2.35)
 cyl(gold,x,h+1.18,z,.07,.45)
 }
 function house(x,z,w,h,c){
 block(cream,x,h/2,z,w,h,w*.78)
 for(let i of [-1,1])block(c,x,h+.27,z+i*w*.22,w+.24,.16,w*.58,i*.52)
 for(let j=-1;j<2;j++)block(ink,x+j*w*.29,h*.57,z+w*.4,.19,h*.43,.08)
 }
 const heights=systems?[.42,1.18,.52,.79,.12,1.45]:applied?[.28,1.1,.35,1.42,.16,.47]:[1.54,.34,.06,.23,1.08,.14]
 const spinner=new T.Group()
 for(let i=0;i<6;i++){
 ;[ox,oz]=places[i];oy=0
 angle=[.32,-.35,-.38,.46,-.4,-.23][i];rotation.makeRotationY(angle)
 // A single irregular profile per headland, swept from the reef to the meadow.
 const elevation=heights[i]
 const profile=a=>{
 const phase=i*2.35
 const radius=3.33+.36*Math.sin(3*a+phase)+.29*Math.cos(5*a-phase)+.14*Math.sin(9*a+phase)
 const bump=Math.max(0,Math.cos(a-[3.55,3.8,5.6,2.77,3.2,.3][i]))**5
 return radius+bump*[1.6,1.3,1.65,2.15,1.4,1.8][i]
 }
 const top=1.15+elevation,grass=[0x88af61,0xb6c75e,0x68af76,0xbbba64,0x62ac65,0xacce7e][i]
 const layers=[
 [2.12,.025,0x49caca],[1.68,.044,0x5ed6cf],[1.16,.06,0x83dfcf],[.83,.08,0xa1e6cb],[.61,.12,0xffdb9d],
 [.31,.33,0xf6cb90],[.27,top*.47,0x9b7662],[.13,top*.82,0xb99478],
 [.07,top-.12,0xd4ac7d],[.03,top,grass],[-1.4,top,grass]]
 const N=56,coords=[],colors=[],col=new T.Color()
 const point=(j,l)=>{
 const a=j*6.28318530718/N,[expand,h]=layers[l],r=profile(a)+expand*(1+.14*Math.sin(a*7+i))
 return new T.Vector3((r*Math.cos(a)),h,(r*.92*Math.sin(a))).applyMatrix4(rotation).add(new T.Vector3(ox,0,oz))
 }
 const triangle=(a,b,c,color,shade)=>{
 coords.push(...a.toArray(),...b.toArray(),...c.toArray())
 col.setHex(color).multiplyScalar(shade)
 for(let k=0;k<3;k++)colors.push(col.r,col.g,col.b)
 }
 for(let j=0;j<N;j++){
 for(let l=0;l<layers.length;l++){
 const a=point(j,l),b=point(j+1,l),color=layers[l][2],f=l<4?1:.91+rand()*.12
 if(l===layers.length-1)triangle(a,new T.Vector3(ox,top,oz),b,color,.99)
 else{
 let c=point(j,l+1),d=point(j+1,l+1)
 triangle(a,c,b,color,f);triangle(c,d,b,color,f)
 }
 }
 let a=j*2*Math.PI/N,r=profile(a)
 if(j%4!==1)block(white,Math.cos(a)*(r+.69),.132,Math.sin(a)*(r+.69)*.92,.1+rand()*.31,.018,.052,0,-a+1.57)
 if(j%3===0)part('rock',0x907d6f,Math.cos(a)*(r+.38),.31,Math.sin(a)*(r+.38)*.92,.36+rand()*.59,.55+rand()*.65,.64,0,a)
 if(j%2===0&&elevation>.45)part('rock',j%3?0xab8872:0xd3ac85,Math.cos(a)*r,top*.56,Math.sin(a)*r*.92,.66,top*.77,.76,0,a)
 }
 const bed=new T.BufferGeometry()
 bed.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 bed.setAttribute('color',new T.Float32BufferAttribute(colors,3));bed.computeVertexNormals()
 const cliff=new T.Mesh(bed,new T.MeshStandardMaterial({vertexColors:true,flatShading:true}))
 cliff.userData.terrain=true;cliff.receiveShadow=true;cliff.castShadow=true;scene.add(cliff)
 oy=top
 // Small coastal settlements face the open sea, away from the transport corridor.
 const outer=ox<0?-1:1
 const shore=outer*4.25
 const seaY=.16-top
 for(let j=0;j<3;j++){
 const a=(outer<0?Math.PI:0)+(j-1)*.52,r=profile(a)+.98
 const x=Math.cos(a)*r,z=Math.sin(a)*r*.92
 begin(x,seaY,z,(p,t)=>{
 const pulse=.5+.5*Math.sin(t*1.52+j+i)
 p.position.x=x+outer*.37*pulse;p.scale.z=.45+pulse
 })
 block(0xc9f9ee,x,seaY,z,.066,.023,.68,0,-a)
 block(white,x+.125,seaY,z+.39,.049,.021,.28,0,-a)
 finish()
 }
 const district=(i+(systems?2:applied?1:0))%3
 if(district===0){
 // Breakwater, striped light tower and rotating Fresnel lantern.
 const x=shore,z=-.45
 for(let k=0;k<12;k++){
 const a=k*2.4,r=.22+.071*k
 part('rock',k%3?0x677777:0x9d9587,x+Math.sin(a)*r,seaY+.06,z+Math.cos(a)*r,.78,.9-.024*k,.74)
 }
 cyl(ink,x,seaY+.45,z,1.3,.27)
 for(let j=0;j<5;j++)cyl(j%2?red:cream,x,seaY+.8+j*.42,z,1-j*.081,.43)
 for(let j=0;j<3;j++)block(ink,x,seaY+1.01+j*.59,z+.47-.045*j,.13,.23,.09)
 cyl(ink,x,seaY+2.69,z,1.08,.14)
 for(let j=0;j<8;j++)cyl(ink,x+.46*Math.cos(j*.7854),seaY+2.88,z+.46*Math.sin(j*.7854),.045,.33)
 part('ring',cream,x,seaY+3,z,1.04,1.04,1.04,Math.PI/2)
 cyl(gold,x,seaY+3.03,z,.5,.56)
 part('cone',red,x,seaY+3.53,z,.99,.49)
 begin(x,seaY+3.08,z,(p,t)=>p.rotation.y=t*1.45)
 block(ink,x,seaY+3.08,z-.2,.55,.42,.18)
 part('ball',0xfffbc3,x,seaY+3.08,z+.29,.4)
 finish()
 }else if(district===1){
 // A pair of offshore wind generators on pile foundations.
 for(let j=0;j<2;j++){
 const x=shore+outer*(.12+j*.74),z=-1.24+j*2.45,y=seaY+3.2-.72*j
 cyl(ink,x,seaY+.12,z,.68,.44)
 cyl(gold,x,seaY+.51,z,.37,.45)
 cyl(white,x,(y+seaY)/2,z,.17,y-seaY)
 block(cream,x,y,z,.38,.35,.76)
 begin(x,y,z+.42,(p,t)=>p.rotation.z=j*.83-t*(.86+j*.21))
 for(let k=0;k<3;k++){
 const a=k*2.0944
 for(let n=0;n<3;n++){
 const r=.29+n*.42
 block(n===2?red:white,x+Math.sin(a)*r,y+Math.cos(a)*r,z+.42,.16-.036*n,.45,.09,0,0,-a)
 }
 }
 part('ball',white,x,y,z+.45,.39);finish()
 }
 }else{
 // Container quay and working harbor crane.
 const x=shore,z=.48,y=seaY+.48
 block(ink,x,y-.16,z,1.74,.33,3.2)
 for(let j=-6;j<=6;j++)block(wood,x,y,z+j*.24,1.8,.11,.21)
 for(let j of [-1,1])for(let n of [-1,1])cyl(wood,x+.76*j,y-.16,z+1.42*n,.19,.95)
 for(let j=0;j<3;j++){
 block([blue,red,green][j],x,y+.24+j*.37,z+1,.97,.37,.55)
 for(let k=-2;k<=2;k++)block(cream,x+k*.18,y+.24+j*.37,z+1.29,.032,.3,.04)
 }
 cyl(ink,x,y+.55,z-.6,.51,1.12)
 begin(x,y+1,z-.6,(p,t)=>p.rotation.y=.77*Math.sin(t*.56))
 block(gold,x,y+1.67,z-.6,.37,1.56,.36)
 block(gold,x+outer*.58,y+2.37,z-.6,2.52,.23,.34)
 block(ink,x-outer*.62,y+2.23,z-.6,.52,.62,.56)
 cyl(ink,x+outer*1.62,y+1.74,z-.6,.04,1.14)
 block(red,x+outer*1.62,y+1.05,z-.6,.69,.44,.49)
 finish()
 }
 for(let j=0;j<39;j++){
 let a=rand()*6.28,r=2.49+rand()*Math.max(.05,profile(a)-2.69),x=Math.cos(a)*r,z=Math.sin(a)*r*.92
 if(z>1&&Math.abs(x)<1.9||i===0&&x< -2.35||i===4&&z>1.8)continue
 tree(x,z,.56+rand()*(z>0?.89:1.88))
 }
 if((!applied&&(i===0||i===4))||(applied&&(i===1||i===3))){
 for(let j=0;j<6;j++){
 const h=(i===0?3.7:2.6)-j*.32,x=-3.13+j*.43,z=-1.24-j*.24
 part('cone',j%2?0x718078:0x849083,x,h*.45,z,1.91,h,1.85,0,j*.9)
 part('cone',0xfbf8f0,x,h*.81,z,.59,h*.32,.56)
 }
 }
 if(i===4&&!applied){
 // River flowing over two ledges, ending in a foamy pool.
 for(let j=0;j<3;j++){
 const x=(j-1)*.34,z=profile(Math.PI*.5)*.92+.48
 block(0x56cddb,x,.045,(z+1)/2,.37,.09,z-1)
 block(j===1?0x6ddcf0:0xc2f6f7,x,-top*.44,z+.01,.37,top*.98,.2)
 begin(x,0,z+.16,(p,t)=>p.position.y=-((t*.75+j*.35)%1)*(top-.34))
 block(white,x,0,z+.16,.17,.33,.06);finish()
 for(let m=0;m<3;m++)part('rock',white,x,-top+.23,z+.13+m*.23,.49,.48-m*.09,.5)
 }
 }
 if(i===2){
 for(let j=0;j<4;j++){
 const x=.93+j*.49
 cyl(ink,x,.74,-2,.12,1.5)
 block(blue,x,1.43,-2,.45,.095,1.04,-.43)
 block(cream,x,1.49,-2,.038,.05,1.04,-.43)
 }
 }
 if(i===3||i===5){
 const side=i===3?-1:1
 for(let k=0;k<3;k++)house(side*(2.62+.42*k),-.22+k*.96,.94,1.12-.13*k,k%2?red:blue)
 }
 if(i===1){for(let j of [-1,1])tower(j*2.26,.62,.44,1.39,red)}
 for(let j=0;j<26;j++){let x=rand()*5-2.5,z=1.6+rand()*1.1;if(Math.abs(x)>.65)part('rock',j%3?white:gold,x,.11,z,.13)}
 if([0,2,4].includes(i)){
 for(let side of [-1,1]){
 for(let j=0;j<6;j++)part('rock',j%3?green:0x96b836,side*.78,.18,1.51+j*.25,.52,.43,.48)
 cyl(ink,side*.8,.58,2.77,.066,1.15);part('ball',gold,side*.8,1.19,2.77,.21)
 }
 }else{
 for(let j=0;j<17;j++){
 const floor=.03-(top-.5)*Math.max(0,(j-7)/9)
 block(j<9?cream:wood,0,floor-.13,1+j*.235,1.1,.31,.234)
 }
 for(let k=0;k<5;k++)block(wood,(k-2)*.27,.45-top,5.26,.24,.14,1.21)
 for(let side of [-1,1])cyl(wood,side*.54,.32-top,5.77,.16,1.14)
 for(let x of [-.51,.51])for(let z of [3.25,4.35])cyl(wood,x,-top*.5,z,.13,top+.07)
 }
 if(systems){
 const mint=0x22b4a1,coral=0xf16a51
 if(i===0){
 // A microphone with a waveform that marches along the pier.
 cyl(ink,0,.24,-.55,2.4,.48)
 cyl(wood,0,1.38,-.55,.38,2.25)
 for(let y of [2.28,3.8])part('ball',gold,0,y,-.55,1.69)
 cyl(gold,0,3,-.55,1.69,1.6)
 for(let j=0;j<7;j++)cyl(ink,0,2.3+j*.24,-.55,1.73,.085)
 for(let j=-5;j<=5;j++){
 begin(j*.4,.26,1.12,(p,t)=>p.scale.y=.25+1.3*Math.abs(Math.sin(j*.73-t*2)))
 block(j%2?mint:cream,j*.4,.87,1.12,.28,1.22,.34);finish()
 }
 }else if(i===1){
 // Two ranked stacks feed a common selector.
 for(let side of [-1,1]){
 const x=side*1.14
 for(let j=0;j<6;j++){
 const y=.44+j*.52
 block(ink,x,y,0,1.72,.46,1.87)
 block(side<0?mint:coral,x,y,.96,1.55,.37,.11)
 block(white,x,y,1.05,.65,.1,.12)
 }
 block(cream,x,3.45,0,1.97,.25,2.06)
 begin(x,2,1.26,(p,t)=>p.position.y=1.73+1.3*Math.cos(t*1.35+side))
 block(gold,x,2,1.26,1.9,.13,.22);finish()
 }
 }else if(i===2){
 cyl(ink,0,.4,0,3.1,.8)
 cyl(cream,0,1.45,0,1.55,2.1)
 begin(0,2.62,0,(p,t)=>p.rotation.y=t*.66)
 for(let j=0;j<4;j++){
 const a=j*Math.PI/2
 block(blue,Math.cos(a),2.62,Math.sin(a),2.1,.34,.5,0,-a)
 part('gem',j?mint:gold,2*Math.cos(a),2.94,2*Math.sin(a),.88,1.5,.88)
 }
 part('ball',coral,0,3,0,1.13);finish()
 }else if(i===3){
 for(let j=0;j<5;j++){
 const y=.52+j*.63
 block(ink,0,y,0,3.29,.49,2.42)
 for(let s of [-1,1])for(let n=-3;n<=3;n++)block(gold,n*.43,y,s*1.28,.19,.26,.29)
 block(j%2?mint:blue,0,y+.23,0,3.36,.1,2.5)
 }
 begin(0,3.7,0,(p,t)=>p.position.y=3.8+.28*Math.sin(t*2))
 block(coral,0,3.7,0,2.16,.52,1.76)
 block(white,0,4,0,1.21,.1,.69);finish()
 }else if(i===4){
 for(let j of [-1,1]){
 block(cream,j*1.57,1.54,-.58,.72,3.06,1.52)
 block(coral,j*1.57,3.12,-.58,.83,.3,1.64)
 }
 block(ink,0,2.75,-.58,3.68,.37,1.14)
 for(let j=-1;j<=1;j++){
 block(blue,j*.84,.48,.32,.76,.76,4.27)
 for(let k=0;k<3;k++){
 begin(j*.84,1,0,(p,t)=>p.position.z=2.14-((t*.84+k*1.17+j*.28+3.51)%3.51))
 block([mint,gold,coral][j+1],j*.84,1.19,0,.64,.65,.68);finish()
 }
 }
 }else{
 cyl(ink,0,.36,0,3.76,.7)
 block(cream,0,1.28,0,2.47,1.82,1.2)
 cyl(blue,0,2.47,0,3.52,1.05,3.52,Math.PI/2)
 cyl(cream,0,2.47,.56,3.18,.1,3.18,Math.PI/2)
 for(let j=-5;j<=5;j++){
 const a=j*.29
 block(j>3?coral:ink,1.34*Math.sin(a),2.47+1.34*Math.cos(a),.65,.085,.33,.13,0,0,-a)
 }
 begin(0,2.47,.8,(p,t)=>p.rotation.z=1.13*Math.sin(t))
 block(red,0,3.06,.8,.14,1.27,.14);finish()
 part('ball',ink,0,2.47,.88,.52)
 }
 }else if(applied){
 // Each building exposes a different part of a real workflow.
 if(i===0){
 for(let x of [-1.4,0,1.4]){
 let h=x+2.35
 block(cream,x,h/2,-.55,1.25,h,1.54)
 block(ink,x,h,-.55,1.38,.16,1.68)
 for(let y=.46;y<h-.1;y+=.57)for(let k of [-.32,.32]){
 block(blue,x+k,y,.236,.34,.34,.06)
 block(blue,x+.64,y,k-.55,.06,.34,.34)
 }
 }
 for(let x of [-1.2,1.2]){
 block(wood,x,.43,1.27,1.54,.8,.68)
 for(let k of [-.63,.63])cyl(wood,x+k,.98,1.27,.065,1.75)
 for(let j=0;j<7;j++){
 block(j%2?white:red,x+(j-3)*.225,1.69,1.33,.23,.12,1.17,.23)
 part('ball',j%2?white:red,x+(j-3)*.225,1.52,1.85,.23,.31,.19)
 part('ball',j%2?gold:green,x+(j-3)*.18,.92,1.34,.23)
 }
 }
 for(let j=0;j<3;j++){
 begin(1.4,4+j*.16,-.55,(p,t)=>p.position.y=4+j*.16+Math.max(0,Math.sin(t*1.6+j*.43))*.7)
 cyl(gold,1.4,4+j*.16,-.55,.93,.12);finish()
 }
 }else if(i===1){
 block(ink,0,.24,0,4.54,.43,3.54)
 block(0x157665,0,.49,0,4.4,.1,3.4)
 for(let j=-7;j<=7;j++)for(let side of [-1,1])block(gold,j*.27,.49,side*1.78,.13,.1,.56)
 for(let j=0;j<3;j++){
 let x=(j-1)*1.4,h=1.5+j*.58
 block(ink,x,h/2+.5,-.35,1.14,h,1.48)
 for(let k=0;k<3+2*j;k++){
 block(0x47d5d4,x,.8+k*.31,.406,.8,.12,.08)
 block(gold,x+.59,.8+k*.31,-.34,.05,.1,.86)
 }
 for(let z=-.9;z<.2;z+=.18)block(blue,x,.62+h,z,1.08,.24,.1)
 block(gold,x,.58,1,.075,.045,1.21)
 begin(x,.8,.44,(p,t)=>p.position.y=.78+(t*.7+j*.35)%1*(h-.52))
 block(white,x,.8,.44,.87,.13,.09);finish()
 }
 }else if(i===2){
 for(let x of [-1.25,1.25]){
 block(white,x,.11,0,1.34,.18,4.1)
 for(let k=-1;k<=1;k++)block(red,x,.22,k*1.3,1.36,.06,.18)
 }
 for(let x of [-.81,.81])for(let z of [-.83,.83]){
 cyl(ink,x,.61,z,1.08,.37,1.08,0,0,1.57)
 cyl(gold,x*1.23,.61,z,.63,.4,.63,0,0,1.57)
 }
 block(gold,0,1,0,1.68,.78,2.52)
 block(ink,0,1.45,0,1.36,.17,1.94)
 cyl(cream,0,2,0,.34,1.4)
 begin(0,2.2,0,(p,t)=>p.rotation.y=Math.sin(t*.95)*.83)
 block(white,0,2.73,0,1.92,1.36,1.25)
 block(ink,0,2.76,.64,1.73,.9,.09)
 for(let x of [-.45,.45])cyl(0x5efbff,x,2.77,.7,.41,.13,.41,1.57)
 cyl(ink,0,3.61,0,.08,.56);part('ball',red,0,3.96,0,.31);finish()
 }else if(i===3){
 for(let side of [-1,1]){
 tower(side*1.52,0,.72,3.32,blue)
 block(cream,side*1.98,.8,-.81,1.4,1.61,.7)
 }
 block(cream,0,2.55,0,3.32,.88,1.25)
 block(red,0,3.03,0,3.43,.2,1.35)
 begin(0,0,0,(p,t)=>p.position.y=.81+.8*Math.sin(t*1.36))
 for(let j=-4;j<=4;j++)block(ink,j*.2,1.22,0,.12,2.01,.16)
 finish();part('ring',gold,0,2.84,.76,1.14,1.51,1.14)
 block(gold,0,2.27,.95,1.31,1,.32);part('ball',ink,0,2.37,1.16,.27)
 block(ink,0,2.18,1.15,.12,.32,.1)
 }else if(i===4){
 for(let side of [-1,1]){
 let x=side*1.02,c=side<0?blue:red
 block(cream,x,.12,0,1.96,.28,4.2);block(c,x,.28,0,1.77,.1,4.13)
 for(let j=-3;j<=3;j++)block(white,x,.35,j*.53,.06,.06,.29)
 begin(x,.52,side*.73,(p,t)=>p.position.z=1.38*Math.cos(t*(side<0?.97:1.28)))
 block(ink,x,.52,side*.73,.82,.39,1)
 block(gold,x,.79,side*.73,.65,.25,.64)
 finish();cyl(wood,side*2,1.41,-1.69,.13,2.82)
 }
 for(let j=0;j<12;j++)for(let k=0;k<3;k++)block((j+k)%2?white:ink,(j-5.5)*.34,2.42+k*.32,-1.69,.34,.32,.1)
 }else{
 for(let j=0;j<3;j++){
 let x=(j-1)*1.61,z=(j-1)*-.83
 block(ink,x,1.87,z,1.64,3.34,.3)
 for(let u=0;u<7;u++)for(let v=0;v<12;v++){
 let c=v<3?green:v<5-Math.abs(3-u)*.74?blue:v>7&&v<11&&u>3?gold:0x96dded
 if(rand()<[1,.43,0][j])c=[red,cream,ink,blue,gold][Math.floor(rand()*5)]
 block(c,x+(u-3)*.215,.64+v*.232,z+.165,.214,.23,.08)
 }
 block(wood,x,.27,z,1.72,.38,.7)
 begin(x,1,z,(p,t)=>p.position.y=1.88+1.32*Math.sin(t*1.4+j*.75))
 block(white,x,1,z+.23,1.55,.086,.07);finish()
 }
 }
 }else if(i===0){

 cyl(cream,0,1,0,3.8,2);windowBand(0,1.2,0,1.91,18)
 cyl(ink,0,2,0,4,.28);part('ball',blue,0,2.06,0,3.82,3.6,3.82)
 for(let a=0;a<3.14;a+=.52)part('ring',gold,0,2.02,0,4,3.8,4,0,a)
 begin(0,2.22,0,(p,t)=>p.rotation.y=.56*Math.sin(t*.58))
 for(let [r,c,l] of [[1.8,ink,2.5],[2.91,gold,.3],[3.1,blue,.12]])cyl(c,-r*.62,2.22+r*.65,r*.44,.87,l,.87,.59,0,.67);finish()
 }else if(i===1){
 for(let x of [-1.52,1.52])tower(x,-.3,.75,2.7,red)
 block(cream,0,1.35,0,2.75,2.7,2.5)
 for(let x=-1.24;x<1.4;x+=.5)cyl(white,x,1.38,1.36,.23,2.7)
 for(let y of [.22,2.67])block(gold,0,y,1.25,3.05,.2,.7)
 tower(0,-.45,1.16,4,red);block(ink,0,.75,1.28,.8,1.5,.1);block(wood,0,.74,1.38,.64,1.48,.06);cyl(cream,0,2.84,1.34,.83,.16,.83,1.57);cyl(ink,0,2.84,1.45,.66,.08,.66,1.57);begin(0,2.84,1.51,(p,t)=>p.rotation.z=-t*.73);block(gold,0,2.97,1.51,.05,.26,.05);finish();block(gold,.1,2.84,1.51,.2,.05,.05)
 for(let j=0;j<5;j++)block(cream,0,.2-j*.04,1.65+j*.17,2.7,.18,.22)
 }else if(i===2){
 cyl(ink,0,.36,0,3.6,.7);cyl(gold,0,.82,0,2.9,.26)
 begin(0,.82,0,(p,t)=>p.rotation.y=.82*Math.sin(t*.81))
 for(let [x,y,w,a] of [[-.7,2,3,.54],[.1,3.7,3.45,-1.23],[1.75,3.34,1.38,.05]])block(gold,x,y,0,.81,w,.78,0,0,a)
 for(let [x,y] of [[0,1],[-1.42,3.19],[1.72,4.23],[1.8,2.68]]){cyl(ink,x,y,0,1,1,1,1.57);cyl(cream,x,y,.53,.58,.1,.58,1.57)}
 for(let j of [-1,1])block(ink,1.8+.32*j,2.13,0,.16,.71,.32,0,0,.32*j)
 finish();house(-1.3,1.17,1.42,1.05,blue)
 }else if(i===3){
 for(let x of [-1.4,0,1.4]){
 house(x,.24,1.45,1.68,red)
 for(let j=0;j<6;j++)cyl(j%2?red:cream,x,j*.6+.34,-.88,.8-j*.055,.61)
 cyl(ink,x,3.64,-.88,.63,.17)
 for(let j=0;j<4;j++){
 begin(x,4,-.88,(p,t)=>{const u=(t*.35+j*.25+Math.abs(x)*.15)%1;p.position.set(x+u*u*1.45,3.77+u*1.95,-.88);p.scale.setScalar(.12+Math.sin(u*Math.PI)**.65*(.69+.38*u))})
 part('rock',white,x,4,-.88,.95,.82,.8);finish()
 }
 }
 for(let x of [-1.9,1.9]){
 cyl(blue,x,.6,1.26,.75,1.2)
 for(let y of [.17,.98,1.22])cyl(gold,x,y,1.26,.79,.095)
 part('ball',blue,x,1.25,1.26,.72,.56,.72)
 }
 for(let x of [-1.4,0,1.4]){
 block(wood,x,.1,.84,1.4,.2,.17)
 block(cream,x,1.45,.84,1.4,.14,.17)
 for(let j=-1;j<2;j++)block(gold,x+j*.42,.94,.85,.23,.05,.06)
 for(let y of [2.4,3.54])cyl(ink,x,y,-.88,.75,.12)
 }
 block(wood,0,.58,.91,.74,1.16,.22);block(red,0,1.18,1.04,1.04,.12,.58,.2)
 for(let x of [-1.24,1.24]){cyl(gold,x,.27,1.25,.18,1.86,.18,0,0,1.57);cyl(gold,x,.7,1.26,.18,1.02)}
 }else if(i===4){
 for(let j=0;j<5;j++)cyl(j%2?green:cream,0,j*.3+.16,0,4.55-j*.5,.34)
 spinner.position.set(ox,oy+3.1,oz);scene.add(spinner)
 const orig=[ox,oy,oz];ox=oy=oz=0
 part('gem',gold,0,0,0,2.36,3.6,2.36,0,0,0,spinner)
 for(let j of [-1,1])part('ring',white,0,0,0,4,4,4,.65*j,.7*j,0,spinner)
 ;[ox,oy,oz]=orig
 }else{
 tower(-1.52,-.72,.59,2.7,blue);house(.42,.3,2.54,1.43,blue)
 cyl(ink,.5,2.15,0,.56,1.86)
 begin(.5,2.89,0,(p,t)=>p.rotation.y=.72*Math.sin(t*.69))
 for(let j=0;j<8;j++)cyl(j===7?cream:white,.5-j*.059,2.89+j*.095,j*.05,.72+j*.38,.15,.72+j*.38,.48,0,.55)
 for(let j=0;j<4;j++)part('ring',gold,.05,3.61,.38,3.4-j*.67,3.4-j*.67,3.4-j*.67,-1.09,0,.55)
 cyl(ink,-.22,4,.63,.12,1.9,.12,.48,0,.55);part('ball',red,-.78,4.75,1,.4);finish()
 }
 }
 angle=0;ox=oy=oz=0
 const beacons=[...box.querySelectorAll('.beacon')]
 const routes=beacons.filter(n=>+n.dataset.a>=0).map((node,k)=>{
 const a=+node.dataset.a,b=+node.dataset.b,[u,v]=places[a],[s,r]=places[b]
 const distance=Math.hypot(s-u,r-v),dx=(s-u)/distance,dz=(r-v)/distance
 const length=distance-5.1,midX=(s+u)/2,midZ=(r+v)/2
 const rise=d=>heights[a]+(heights[b]-heights[a])*(d/length+.5)
 const bend=d=>k>=4?0:(k%2?1:-1)*.62*Math.cos(Math.PI*d/length)
 const at=(d,h,lane=0)=>[midX+dx*d-dz*(lane+bend(d)),h+rise(d),midZ+dz*d+dx*(lane+bend(d))]
 const direction=d=>-Math.atan2(dz+dx*(bend(d+.01)-bend(d))/.01,dx-dz*(bend(d+.01)-bend(d))/.01)
 const dir=-Math.atan2(dz,dx)
 const slab=(d,h,lane,w,y,z,c)=>block(c,...at(d,h,lane),w,y,z,0,direction(d))
 if(k<4){
 // Elevated viaduct with sleepers, handrails and a shuttle carrying parcels.
 const steps=Math.ceil(length/.23)
 for(let j=0;j<=steps;j++){
 const d=length*(j/steps-.5)
 slab(d,1.07,0,.34,.26,.81,cream);slab(d,1.225,0,.215,.066,.71,wood)
 for(let side of [-1,1]){
 slab(d,1.48,side*.38,.32,.067,.067,red)
 if(j%2===0)slab(d,1.32,side*.38,.065,.37,.065,wood)
 }
 if(j%6===2){
 slab(d,.48-rise(d)/2,0,.39,.99+rise(d),.72,cream)
 slab(d,.88,0,.77,.24,.73,cream)
 slab(d,.14-rise(d),0,.62,.29,.88,0xbb9471)
 }
 }
 }else{
 for(let side of [-1,1]){
 const d=side*(length/2-.16)
 for(let l of [-.35,.35])slab(d,1.65,l,.13,3.3,.14,ink)
 slab(d,3.32,0,.25,.19,1.05,red);slab(d,.55,0,.54,1.1,.92,cream)
 cyl(gold,...at(d,3.55),.18,.32)
 }
 for(let j=0;j<12;j++){
 const d=length*((j+.5)/12-.5)
 block(ink,...at(d,2.95+1.6*(d/length)**2),length/12+.05,.05,.05,0,dir,Math.atan(3.2*d/length**2))
 }
 }
 let elapsed=0,previous=0
 const courier=new T.Vector3()
 begin(0,0,0,(g,t)=>{
 if(box.pausedRoute!==k)elapsed+=Math.min(.1,t-previous)
 previous=t
 const d=(length/2-.55)*Math.sin(elapsed*.37+k*1.72)
 g.position.set(...at(d,k<4?1.52:2.35+1.6*(d/length)**2))
 courier.copy(g.position)
 g.rotation.y=direction(d)
 })
 block(ink,0,-.17,0,.79,.15,.47)
 block(k%2?red:gold,0,.02,0,.68,.38,.45)
 block(blue,0,.13,0,.54,.15,.47);block(white,0,.27,0,.75,.09,.55)
 for(let side of [-1,1]){
 block(cream,side*.14,.12,0,.034,.18,.48)
 block(gold,side*.35,.015,0,.06,.105,.27)
 if(k<4)for(let wheel of [-1,1])cyl(ink,side*.23,-.21,wheel*.22,.16,.08,.16,Math.PI/2)
 }
 if(k>=4)cyl(ink,0,.43,0,.055,.35)
 finish()
 return {courier,midX:at(0,0)[0],midZ:at(0,0)[2],level:rise(0),node,a,b}
 })
 // Shipping lanes, foamy wakes and a small flock of gulls.
 for(let side of [-1,1]){
 const coast=portrait?14.1:22.45
 begin(0,0,0,(g,t)=>{
 g.position.set(side*(coast+Math.cos(t*.17)*.72),.2+.034*Math.cos(t*2),side*22*Math.sin(t*.091+side))
 g.rotation.y=side*Math.cos(t*.091+side)>0?0:Math.PI;g.rotation.z=Math.sin(t*1.8)*.055
 })
 block(ink,0,0,0,.69,.27,1.72);block(cream,0,.15,0,.71,.12,1.74)
 block(white,0,.41,-.36,.62,.44,.69);block(blue,0,.53,-.36,.64,.14,.71)
 block(red,0,.7,-.36,.71,.1,.76);cyl(ink,0,.87,-.59,.18,.43)
 for(let n=0;n<3;n++)block([gold,blue,red][n],0,.31,.16+n*.27,.54,.23,.23)
 for(let l of [-1,1])block(white,l*.53,-.13,-1.34,.08,.023,1.65,0,-l*.24)
 finish()
 }
 for(let i=0;i<5;i++){
 for(let side of [-1,1]){
 begin(0,0,0,(g,t)=>{
 const a=t*.107+i*.044
 g.position.set(Math.sin(a)*18+i*.46-1,5.3+.29*Math.sin(t+i),Math.cos(a)*16+i*.43)
 g.rotation.y=a+1.57;g.rotation.z=side*(.21+Math.sin(t*4.5+i)*.37)
 })
 block(white,side*.195,0,0,.42,.055,.14)
 block(ink,side*.408,-.016,0,.11,.04,.1)
 finish()
 }
 }
 for(let i=0;i<15;i++){
 const a=rand()*6.28,dist=portrait?18:24
 let x=Math.sin(a)*dist,z=Math.cos(a)*dist
 if(places.some(([u,v])=>Math.hypot(x-u,z-v)<5.4)||Math.abs(x)>(portrait?14:21))continue
 cyl(0x71dacc,x,.026,z,2.4,.035,1.9)
 for(let j=0;j<7;j++){
 const h=.55+rand()*1.23
 part('rock',j%3?0x678185:0x91aa89,x+rand()*1.6-.8,.17,z+rand()-.5,.82,h,.73)
 }
 }
 for(let j=0;j<900;j++){
 let x=rand()*70-35,z=rand()*54-27
 block(j%4?0x83dfdf:0xe9fffb,x,.026,z,.13+rand()*.55,.014,.028+rand()*.04)
 }
 for(let i=0;i<36;i++){
 let x=rand()*46-23,z=rand()*38-19
 if(places.some(([a,b])=>Math.hypot(a-x,b-z)<5.4)||routes.some(p=>Math.hypot(p.midX-x,p.midZ-z)<3.15))continue
 if(i%4){
 part('rock',0x76898a,x,.05,z,1.2,.9,1.2);part('rock',0x92be59,x,.48,z,.88,.36,.95)
 }else{
 block(wood,x,.14,z,1,.24,.46);cyl(wood,x,.75,z,.06,1.32);part('cone',white,x+.16,.88,z,.56,1,.1)
 }
 }
 for(const [k,items] of batch){
 const mesh=new T.InstancedMesh(shape(k),new T.MeshStandardMaterial({roughness:.88,flatShading:['gem','rock'].includes(k)}),items.length)
 items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
 mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
 }
 const seaShape=new T.PlaneGeometry(108,108,84,84)
 const waterColors=[]
 const positions=seaShape.attributes.position
 for(let k=0;k<positions.count;k++){
 const x=positions.getX(k),z=-positions.getY(k)
 const range=Math.min(...places.map(([u,v])=>Math.hypot(u-x,v-z)))
 const depth=T.MathUtils.clamp((range-3)/13+.036*Math.cos(.53*x+z)+.029*Math.sin(.61*z-x*.21),0,1)
 const tint=new T.Color(systems?0x63dfbc:applied?0x43c3d0:0x56d3c8).lerp(new T.Color(systems?0x20447c:applied?0x15447f:0x15699c),depth)
 waterColors.push(tint.r,tint.g,tint.b)
 }
 seaShape.setAttribute('color',new T.Float32BufferAttribute(waterColors,3))
 const water=new T.Mesh(seaShape,new T.MeshBasicMaterial({vertexColors:true}))
 water.rotation.x=-Math.PI/2;water.userData.ocean=true;water.receiveShadow=true;scene.add(water)
 const ship=new T.Group();scene.add(ship)
 const hull=(k,c,x,y,z,w,h,d)=>part(k,c,x,y,z,w,h,d,0,0,0,ship)
 hull('ball',cream,0,0,0,1.15,1.14,2.52)
 for(let s of [-1,1]){
 hull('ball',red,0,0,s*.56,1.072,1.064,.49)
 hull('cube',wood,s*.3,-.48,0,.04,.58,.06)
 hull('cube',red,s*.42,0,-.92,.74,.08,.51)
 }
 hull('cube',red,0,.43,-.92,.1,.68,.54);hull('cube',wood,0,-.76,0,.62,.34,.94)
 hull('cube',ink,0,-.71,.48,.5,.18,.04)
 let W,H,frame,prev=0,yaw=0,tilt=.66,scale=1,selected=-1,flight=false,move=0,turn=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let target=new T.Vector3(),focus=new T.Vector3(),craft=new T.Vector3(0,3.8,1.2),pointer=new Map(),drag=false,keys=new Set()
 ship.position.copy(craft);ship.rotation.y=1.05
 const abort=new AbortController(),on=(el,k,fn)=>el.addEventListener(k,fn,{signal:abort.signal})
 function size(){W=box.clientWidth;H=box.clientHeight;renderer.setSize(W,H)}
 size();on(window,'resize',size)
 const ray=new T.Raycaster(),sea=new T.Plane(new T.Vector3(0,1,0),-1)
 function hit(e){
 const r=canvas.getBoundingClientRect()
 ray.setFromCamera({x:2*(e.clientX-r.left)/W-1,y:1-2*(e.clientY-r.top)/H},camera)
 return ray.ray.intersectPlane(sea,new T.Vector3())
 }
 function select(i){
 selected=i;flight=false;navigate(-1);keys.clear();velocity=steer=0;ship.rotation.z=0;box.classList.remove('flying')
 yaw=0;tilt=i<0?(portrait?.88:.73):.56;scale=i<0?1:portrait?1.83:Math.min(2.35,W*0.0021)
 if(i<0){target.set(0,1.87,0);craft.set(portrait?0.65:-5.55,4.05,portrait?1.08:1.97)}
 else{let [x,z]=places[i];target.set(x,2.52+heights[i],z);craft.set(x-3.3,3.4,z+2)}
 }
 const zoom=f=>scale=Math.min(5,Math.max(.7,scale*f))
 function fly(){
 if(flight){select(-1);return}
 flight=true;scale=2.15;box.classList.add('flying');scale=2.15;tilt=.44;ship.rotation.y=Math.PI+yaw
 }
 const locate=box.querySelector('#locate')
 const plot=box.querySelector('#plot'),needle=box.querySelector('#needle')
 const destinations=plot.querySelectorAll('button')
 const clamp=T.MathUtils.clamp
 const coord=(el,x,z)=>{el.style.left=50+x*1.85+'%';el.style.top=50+z*1.85+'%'}
 let destination=-1,nearest=0,velocity=0,steer=0,high=false
 function navigate(i){
 destination=i
 destinations.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 }
 destinations.forEach((b,i)=>{
 coord(b,...places[i])
 on(b,'click',()=>navigate(destination===i?-1:i))
 })
 on(locate,'click',()=>{if(destination>=0){navigate(-1);return}
 const [x,z]=places[nearest]
 if(Math.hypot(x-craft.x,z-craft.z)<4.4)choose(nearest)
 else navigate(nearest)
 })
 const lift=box.querySelector('#lift')
 on(lift,'click',()=>{high=!high;lift.textContent=high?'Descend':'Climb';lift.setAttribute('aria-pressed',high)})
 function cockpit(dt){
 const down=(a,b)=>Number(keys.has(a)||keys.has(b))
 turn=down('a','arrowleft')-down('d','arrowright');move=down('w','arrowup')-down('s','arrowdown')
 if(turn||move)navigate(-1)
 if(destination>=0){
 const [x,z]=places[destination],dx=x-craft.x,dz=z-craft.z,len=Math.hypot(dx,dz)
 const delta=Math.atan2(-dx,-dz)-yaw
 const error=Math.atan2(Math.sin(delta),Math.cos(delta))
 turn=clamp(error*1.6,-1,1)
 move=Math.max(0,Math.cos(error))*clamp((len-2.4)*.42,0,1)
 if(len<2.8){navigate(-1);move=turn=0}
 }
 steer+=(turn-steer)*Math.min(1,dt*9);velocity+=(move*7-velocity)*Math.min(1,dt*5)
 yaw+=steer*dt*1.84
 craft.x=clamp(craft.x-Math.sin(yaw)*velocity*dt,-24,24)
 craft.z=clamp(craft.z-Math.cos(yaw)*velocity*dt,-24,24)
 craft.y=high?10:7.7
 ship.rotation.y=Math.PI+yaw;ship.rotation.z=reduced?0:-steer*.24
 target.set(craft.x-Math.sin(yaw)*2.65,high?4.7:5.7,craft.z-Math.cos(yaw)*2.65)
 if(!pointer.size)tilt+=((high?.87:.5)-tilt)*Math.min(1,dt*3)
 coord(needle,craft.x,craft.z);needle.style.transform='translate(-50%,-50%) rotate('+(-yaw)+'rad)'
 let best=Infinity
 places.forEach(([x,z],i)=>{const d=Math.hypot(x-craft.x,z-craft.z);if(d<best){best=d;nearest=i}})
 const name=labels[destination>=0?destination:nearest].getAttribute('aria-label')
 const title=destination>=0?'Stop flight to '+name:best<4.4?'Explore '+name:'Fly to '+name
 if(locate.textContent!==title)locate.textContent=title
 }
 const arrows=box.querySelectorAll('.flightpad button')
 arrows.forEach((b,i)=>{
 on(b,'pointerdown',e=>{b.setPointerCapture(e.pointerId);keys.add(['a','w','s','d'][i])})
 on(b,'lostpointercapture',()=>keys.delete(['a','w','s','d'][i]))
 })
 on(window,'keydown',e=>{if(flight&&!e.target.matches('input,select')&&!box.querySelector('dialog[open]')){keys.add(e.key.toLowerCase());if(e.key.startsWith('Arrow'))e.preventDefault()}})
 on(window,'keyup',e=>keys.delete(e.key.toLowerCase()));on(window,'blur',()=>keys.clear())
 on(canvas,'pointerdown',e=>{canvas.setPointerCapture(e.pointerId);if(!pointer.size)drag=false;pointer.set(e.pointerId,e)})
 on(canvas,'pointermove',e=>{
 let p=pointer.get(e.pointerId);if(!p)return
 let dx=e.clientX-p.clientX,dy=e.clientY-p.clientY
 if(!drag&&Math.hypot(dx,dy)<4)return
 drag=true
 if(pointer.size===2){
 let other=[...pointer.values()].find(a=>a.pointerId!==e.pointerId)
 const delta=v=>Math.hypot(v.clientX-other.clientX,v.clientY-other.clientY)
 zoom(delta(e)/Math.max(1,delta(p)))
 }else if(selected>=0||flight||e.shiftKey){yaw-=dx*.009;tilt=Math.min(1.25,Math.max(.28,tilt+dy*.005))}
 else{target.add(hit(p).sub(hit(e)));target.x=T.MathUtils.clamp(target.x,-19,19);target.z=T.MathUtils.clamp(target.z,-22,22)}
 pointer.set(e.pointerId,e)
 })
 on(canvas,'pointercancel',e=>pointer.delete(e.pointerId))
 on(canvas,'pointerup',e=>{
 pointer.delete(e.pointerId);if(drag||selected>=0)return
 hit(e)
 if(!flight&&ray.ray.distanceToPoint(ship.position)<Math.max(1.25,span*19/W)){
 if(+box.dataset.trail>=routes.length)beacons[+box.dataset.trail].click()
 else if(+box.dataset.trail>=0)return
 else box.airQuestion()
 return
 }
 let closest=-1,distance=4.7
 places.forEach(([x,z],i)=>{
 let r=ray.ray
 hit(e)
 let d=r.distanceToPoint(new T.Vector3(x,2,z))
 if(d<distance){distance=d;closest=i}
 })
 if(closest>=0)choose(closest)
 else if(!flight){let p=hit(e);craft.set(T.MathUtils.clamp(p.x,-22,22),3.7,T.MathUtils.clamp(p.z,-23,23))}
 })
 on(canvas,'wheel',e=>{if(!e.ctrlKey){e.preventDefault();zoom(Math.exp(-e.deltaY*.001))}})
 const propeller=new T.Group();propeller.position.set(0,0,-1.34);ship.add(propeller)
 part('cube',wood,0,0,0,.115,1.15,.064,0,0,0,propeller)
 part('cube',gold,0,0,0,1.15,.115,.065,0,0,0,propeller)
 for(let side of [-1,1]){
 hull('cube',cream,side*.31,-.71,0,.04,.16,.85)
 for(let j=-1;j<2;j++)hull('cube',ink,side*.34,-.71,j*.28,.045,.12,.17)
 }
 const world=new T.Vector3(),offset=new T.Vector3()
 const deliveries=routes.concat(beacons.filter(n=>+n.dataset.a<0).map(node=>({courier:ship.position,node})))
 let airTime=0
 let span=portrait?29:47
 function animate(ms){
 frame=requestAnimationFrame(animate)
 if(document.hidden||!box.isConnected||ms-prev<1000/40)return
 if(box.querySelector('dialog[open]')){prev=ms;return}
 const dt=Math.min(.095,(ms-prev)/1000);prev=ms
 const ease=reduced?1:1-Math.exp(-dt*6)
 let phone=W<750
 const trail=Number(box.dataset.trail??-1)
 if(trail>=routes.length){
 if(!reduced&&box.pausedRoute!==trail)airTime+=dt*.23
 craft.set(Math.sin(airTime)*(portrait?5:10),5.65,Math.sin(airTime*2)*(portrait?6:3)+2)
 }else if(trail>=0)craft.set(portrait?.65:-5.55,4.05,portrait?1.08:1.97)
 if(flight){
 cockpit(dt)
 }else if(craft.distanceTo(ship.position)>.35)ship.rotation.y=Math.atan2(craft.x-ship.position.x,craft.z-ship.position.z)
 ship.position.lerp(craft,ease);if(!reduced){ship.position.y+=Math.sin(ms*.002)*.014;spinner.rotation.y=ms*.0006}
 focus.lerp(target,ease)
 let base=portrait?Math.max(29,55*W/H):Math.max(47,32*W/H)
 if(selected>=0||flight)base=portrait?Math.max(21,41*W/H):Math.max(34,23*W/H)
 span+=(base/scale-span)*ease
 let height=span*H/W
 camera.left=-span/2;camera.right=span/2;camera.top=height/2;camera.bottom=-height/2
 let x=selected>=0&&!phone?-Math.min(218,W*.22)*span/W:0,y=selected>=0&&phone?-height*.19:phone&&!flight?-height*.058:height*.025
 camera.left+=x;camera.right+=x;camera.top+=y;camera.bottom+=y
 camera.updateProjectionMatrix()
 offset.setFromSphericalCoords(52,Math.PI/2-tilt,yaw)
 camera.position.copy(focus).add(offset);camera.lookAt(focus);camera.updateMatrixWorld()
 labels.forEach((a,i)=>{
 let [x,z]=places[i]
 world.set(x,1+heights[i]*.66,z+(portrait?2.75:3.12)).project(camera)
 a.style.left=(world.x+1)*W/2+'px';a.style.top=(1-world.y)*H/2+'px'

 a.style.visibility=selected>=0||Math.abs(world.x)>1.02||Math.abs(world.y)>.94?'hidden':'visible'
 })
 if(selected>=0){
 const [x,z]=places[selected]
 const anchors=applied?[
 [[-1.6,2.6,1],[0,3.6,0],[1.6,5.1,0]],
 [[-1.6,2.6,0],[0,3.6,0],[1.6,4.4,0]],
 [[0,4.4,0],[-1.4,2,1],[1.7,1.45,1.6]],
 [[-1.8,3.8,0],[0,3.25,.8],[1.8,4,0]],
 [[-1.55,1.7,1],[1.6,1.8,1],[0,4,-1.5]],
 [[-1.95,2.3,1],[0,3.4,0],[1.95,4,0]]
 ]:[
 [[-2,4.6,1],[0,4.1,0],[1.85,2.3,1]],
 [[-1.7,3.6,0],[0,5.4,0],[1.7,3.5,0]],
 [[0,1.7,1],[-1.7,4.2,0],[1.9,3.4,0]],
 [[-1.9,2,1],[0,4.5,0],[2,2.3,1]],
 [[0,5.8,0],[-1.7,3.2,0],[1.6,1.9,1]],
 [[0,4.9,0],[-1.75,3.6,0],[1.6,2.25,1]]
 ]
 stages.forEach((b,j)=>{
 const [dx,dy,dz]=anchors[selected][j]
 world.set(x+dx,dy+heights[selected],z+dz).project(camera)
 const px=(world.x+1)*W/2
 const dxScreen=phone?Math.sign(dx)*Math.max(0,Math.min(W*.30,103)-Math.abs(px-W/2)):0
 b.style.left=Math.min(W-45,Math.max(45,px+dxScreen))+'px'
 b.style.top=Math.min(phone?H*.44:H-40,Math.max(94,(1-world.y)*H/2))+'px'
 })
 }
 const seconds=reduced?1.2:ms/1000
 for(const fn of motion)fn(seconds)
 deliveries.forEach(({courier,node},i)=>{
 node.hidden=i!==trail||selected>=0||flight
 if(node.hidden)return
 world.copy(courier).project(camera)
 const px=(world.x+1)*W/2,py=(1-world.y)*H/2
 const left=clamp(px,91,W-91),top=clamp(py-43,phone?142:105,H-(phone?165:98))
 node.style.left=left+'px';node.style.top=top+'px'
 node.style.setProperty('--pin',clamp(px-left,-67,67)+'px')
 })
 propeller.rotation.z=seconds*(flight?13:5)
 renderer.render(scene,camera)
 }
 select(-1);prev=-200;animate(0);box.prepend(canvas);box.classList.add('rendered')
 return {select,zoom,fly,stage(i){

 if(selected<0)return
 const [x,z]=places[selected]
 craft.set(x+(i-1)*3.1,3.3+heights[selected]+i*.42,z+2.9)
 },dispose(){
 abort.abort();cancelAnimationFrame(frame);scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose();if(o.isInstancedMesh)o.dispose()});sun.shadow.dispose();renderer.dispose();canvas.remove()
 }}
}

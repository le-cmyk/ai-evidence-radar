import * as T from '/three.js'
// Orthographic software rasterizer for devices where WebGL is unavailable.
// Cache the static archipelago in world space, including baked directional lighting.
export function software(){
 const domElement=document.createElement('canvas'),ctx=domElement.getContext('2d',{alpha:false})
 let stillPixels,stillDepth
 let width,height,depth,image,pixels,terrain,still=0,last='',lastDraw=0
 const sun=new T.Vector3(-.5,1,.43).normalize()
 function build(scene,dynamic){
 const ocean=[],vertices=[],faces=[],matrix=new T.Matrix4(),v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),normal=new T.Vector3(),color=new T.Color()
 scene.traverse(o=>{
 if(!o.isMesh||!!(o.isInstancedMesh||o.userData.terrain||o.userData.ocean)===dynamic)return
 const g=o.geometry,pos=g.attributes.position
 for(let j=0;j<(o.count||1);j++){
 if(o.isInstancedMesh){o.getMatrixAt(j,matrix);o.getColorAt(j,color)}
 else{matrix.copy(o.matrixWorld);color.copy(o.material.color)}
 const offset=vertices.length
 for(let k=0;k<pos.count;k++){
 if(o.userData.ocean)ocean[offset+3*k]=color.fromBufferAttribute(g.attributes.color,k).getHex()
 v.fromBufferAttribute(pos,k).applyMatrix4(matrix);vertices.push(v.x,v.y,v.z)
 }
 const hex=color.getHex(),r=hex>>16,gc=hex>>8&255,bl=hex&255
 const indices=g.index?.array
 for(let k=0;k<(indices?.length||pos.count);k+=3){
 const ia=offset+3*(indices?indices[k]:k),ib=offset+3*(indices?indices[k+1]:k+1),ic=offset+3*(indices?indices[k+2]:k+2)
 a.fromArray(vertices,ia);b.fromArray(vertices,ib);c.fromArray(vertices,ic)
 normal.crossVectors(b.sub(a),c.sub(a)).normalize()
 const light=.67+normal.y*.08+Math.max(0,normal.dot(sun))*.45
 const clamp=t=>Math.min(255,Math.max(0,t))|0
 let shade=clamp(r*light+4)|clamp(gc*light+7)<<8|clamp(bl*(light*.89+.08)+13)<<16|0xff000000
 if(o.userData.terrain||o.userData.ocean){
 const tint=color.fromBufferAttribute(g.attributes.color,indices?indices[k]:k).getHex()
 shade=clamp((tint>>16)*light)|clamp((tint>>8&255)*light)<<8|clamp((tint&255)*light)<<16|0xff000000
 }
 faces.push(ia,ib,ic,shade)
 }
 }
 })
 return {ocean,v:new Float32Array(vertices),f:new Int32Array(faces),p:new Float32Array(vertices.length)}
 }
 function draw({ocean,v,f,p},m,w,h,d,shadow){
 for(let i=0;i<v.length;i+=3){
 const x=v[i],y=v[i+1],z=v[i+2]
 p[i]=(m[0]*x+m[4]*y+m[8]*z+m[12]+1)*w*.5
 p[i+1]=(1-m[1]*x-m[5]*y-m[9]*z-m[13])*h*.5
 p[i+2]=m[2]*x+m[6]*y+m[10]*z+m[14]
 }
 for(let k=0;k<f.length;k+=4){
 const a=f[k],b=f[k+1],c=f[k+2],x=p[a],y=p[a+1],z=p[a+2],u=p[b]-x,t=p[b+1]-y,l=p[c]-x,s=p[c+1]-y
 const area=u*s-l*t
 if(area>=-.001)continue
 const x0=Math.max(0,Math.ceil(Math.min(x,p[b],p[c]))),x1=Math.min(w-1,Math.floor(Math.max(x,p[b],p[c])))
 const y0=Math.max(0,Math.ceil(Math.min(y,p[b+1],p[c+1]))),y1=Math.min(h-1,Math.floor(Math.max(y,p[b+1],p[c+1])))
 if(x0>x1||y0>y1)continue
 const dx=s/area,dy=-l/area,ex=-t/area,ey=u/area,dz=p[b+2]-z,ez=p[c+2]-z
 for(let j=y0;j<=y1;j++){
 let q=(x0-x)*dx+(j-y)*dy,r=(x0-x)*ex+(j-y)*ey
 for(let i=j*w+x0,end=j*w+x1;i<=end;i++,q+=dx,r+=ex){
 if(q<-.00001||r<-.00001||q+r>1.00001)continue
 const distance=z+q*dz+r*ez
 if(distance>=d[i])continue
 d[i]=distance
 if(!shadow)continue
 let color=f[k+3]
 if(ocean[a]!=null){
 color=0xff000000
 for(let shift=0;shift<=16;shift+=8){
 const value=(1-q-r)*(ocean[a]>>shift&255)+q*(ocean[b]>>shift&255)+r*(ocean[c]>>shift&255)
 color|=Math.round(value)<<(16-shift)
 }
 }
 const ax=v[a]+q*(v[b]-v[a])+r*(v[c]-v[a]),ay=v[a+1]+q*(v[b+1]-v[a+1])+r*(v[c+1]-v[a+1]),az=v[a+2]+q*(v[b+2]-v[a+2])+r*(v[c+2]-v[a+2])
 const sx=Math.round((sm[0]*ax+sm[4]*ay+sm[8]*az+sm[12]+1)*768),sy=Math.round((1-sm[1]*ax-sm[5]*ay-sm[9]*az-sm[13])*768)
 if(sx>=0&&sx<1536&&sy>=0&&sy<1536&&sm[2]*ax+sm[6]*ay+sm[10]*az+sm[14]>shadow[sy*1536+sx]+.0028)color=0xff000000|((color&0xfcfcfc)>>>2)*3+0x040a13
 pixels[i]=color
 }
 }
 }
 }
 const light=new T.OrthographicCamera(-21,21,21,-21,.1,100)
 light.position.copy(sun).multiplyScalar(44);light.lookAt(0,0,0);light.updateMatrixWorld()
 const sm=new T.Matrix4().multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse).elements
 const shadow=new Float32Array(1536**2).fill(Infinity)
 return {domElement,shadowMap:{},setPixelRatio(){},dispose(){terrain=null},setSize(w,h){width=w;height=h;last='';domElement.style.width=w+'px';domElement.style.height=h+'px'},
 render(scene,camera){
 scene.updateMatrixWorld()
 const m=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).elements
 const key=m.map(n=>Math.round(n*5000)).join(',')
 const reuse=last===key&&still>1&&stillPixels
 if(reuse&&performance.now()-lastDraw<72)return
 if(performance.now()-lastDraw<30&&terrain)return
 lastDraw=performance.now();still=key===last?still+1:0;last=key
 if(!terrain){terrain=build(scene,false);draw(terrain,sm,1536,1536,shadow)}
 const factor=Math.min(still?1.6:1,Math.sqrt((still?2200000:620000)/(width*height)))
 const w=Math.round(width*factor),h=Math.round(height*factor)
 if(domElement.width!==w||domElement.height!==h||!image){
 domElement.width=w;domElement.height=h;image=ctx.createImageData(w,h);pixels=new Uint32Array(image.data.buffer);depth=new Float32Array(w*h)
 }
 if(reuse&&stillPixels.length===pixels.length){
 pixels.set(stillPixels);depth.set(stillDepth)
 }else{
 depth.fill(Infinity)
 for(let y=0;y<h;y++){
 const v=y/h
 pixels.fill(0xff000000|((222-36*v)<<16)|((208-28*v)<<8)|(91-48*v),y*w,(y+1)*w)
 }
 draw(terrain,m,w,h,depth,shadow)
 if(still===1){stillPixels=pixels.slice();stillDepth=depth.slice()}
 }
 draw(build(scene,true),m,w,h,depth,shadow)
 ctx.putImageData(image,0,0)
 }}
}

function recording(req,pathname){
 const key=pathname.match(/^\/voice\/([a-z0-9-]+)\.webm$/)?.[1]
 if(!key||!Object.hasOwn(tracks,key))return new Response('Unknown recording',{status:404})
 const bytes=Uint8Array.from(atob(tracks[key]),c=>c.charCodeAt(0))
 const total=bytes.length,range=req.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/)
 const headers={'Content-Type':'audio/webm','Accept-Ranges':'bytes','Cache-Control':'public,max-age=86400'}
 const start=range?+range[1]:0,end=range?.[2]?Math.min(+range[2],total-1):total-1
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+total}})
 if(range)headers['Content-Range']='bytes '+start+'-'+end+'/'+total
 headers['Content-Length']=String(end-start+1)
 return new Response(req.method==='HEAD'?null:bytes.subarray(start,end+1),{status:range?206:200,headers})
}

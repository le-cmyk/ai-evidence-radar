import http from 'node:http';
import worker from '../dist/server/index.js';
const arg=process.argv.indexOf('--port');
const port=Number(process.env.PORT||(arg>=0?process.argv[arg+1]:3000));
http.createServer(async(req,res)=>{
 const response=await worker.fetch(new Request(new URL(req.url,'http://localhost'),{method:req.method}));
 res.writeHead(response.status,Object.fromEntries(response.headers));
 res.end(Buffer.from(await response.arrayBuffer()));
}).listen(port,'0.0.0.0',()=>console.log('Preview listening on '+port));

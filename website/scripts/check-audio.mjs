import {readFile,readdir} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const dir=new URL('../worker/audio/',import.meta.url)
const files=await readdir(dir)
const recordings=files.filter(f=>f.endsWith('.webm'))
let duration=0
for(const file of recordings){
 const {times,lines}=JSON.parse(await readFile(new URL(file.replace(/webm$/,'json'),dir),'utf8'))
 const path=fileURLToPath(new URL(file,dir))
 const seconds=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',path],{encoding:'utf8'}))
 assert.equal(lines.length,times.length)
 assert.equal(times[0],0)
 assert.ok(times.every((t,i)=>t<seconds&&(!i||t>times[i-1])&&lines[i].length>0),file)
 const pcm=execFileSync('ffmpeg',['-v','error','-xerror','-i',path,'-ar','8000','-ac','1','-f','s16le','-'])
 assert.ok(Math.abs(pcm.length/16000-seconds)<.2,file)
 for(const [i,t] of times.entries()){
  let energy=0
  for(let n=Math.round(t*8000);n<Math.floor((times[i+1]??(pcm.length/16000))*8000);n++)energy+=pcm.readInt16LE(2*n)**2
  assert.ok(energy>1e8,file+' passage '+i)
 }
 duration+=seconds
}
assert.equal(recordings.length,files.filter(f=>f.endsWith('.json')).length)
console.log(recordings.length+' audio guides decoded successfully · '+Math.round(duration)+' seconds')

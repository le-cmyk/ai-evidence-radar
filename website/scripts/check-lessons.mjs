import assert from 'node:assert/strict'
import {lessons} from '../worker/lessons.mjs'
import {checks} from '../worker/quiz.mjs'
import {fields} from '../worker/atlas.mjs'
const filled=x=>typeof x==='string'&&x.trim().length>0
const ids=new Set()
for(const d of lessons){
 const fail=reason=>d.id+' — '+reason
 assert.ok(/^[a-z][a-z-]+$/.test(d.id)&&!ids.has(d.id),fail('duplicate or invalid slug'))
 ids.add(d.id)
 assert.ok(Number.isInteger(d.island)&&fields[d.island],fail('missing island'))
 for(const key of ['name','title','need','math','example','test','source','source2','label','next','calc']){
  assert.ok(filled(d[key]),fail('missing '+key))
 }
 assert.ok(d.steps.length===6&&d.steps.every(filled),fail('three labeled stages required'))
 assert.ok([d.min,d.value,d.max].every(Number.isFinite)&&d.min<d.max&&d.min<=d.value&&d.value<=d.max,fail('invalid control range'))
 const urls=[d.url,d.url2].map(value=>{
  const u=new URL(value)
  assert.ok(u.protocol==='https:'&&!u.username&&!u.password,fail('use public HTTPS sources'))
  u.hash=''
  return u.href
 })
 assert.notEqual(urls[0],urls[1],fail('duplicate sources'))
 const questions=d.questions||checks[d.id]
 assert.ok(questions?.length>=2,fail('two authored checks required'))
 const prompts=new Set()
 for(const q of questions){
  assert.ok(q.length===5&&q.every(filled),fail('check prompt, choices and rationales'))
  const [prompt,a,why,b,correction]=q.map(x=>x.trim().toLowerCase())
  assert.ok(!prompts.has(prompt)&&a!==b&&why!==correction,fail('duplicate quiz content'))
  prompts.add(prompt)
 }
}
console.log('Checked '+ids.size+' field lessons')

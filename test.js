const score=require('./engine.js'), assert=require('node:assert/strict')
const s={},normal=[100,102,104],stress=[100,104,136]
assert.ok(score(normal,s)[2]<=15)
const result=score(stress)[2]
assert.ok(Math.abs(result-36)<0.02,String(result))
assert.throws(()=>score([]))
assert.throws(()=>score(normal.map(()=>NaN)))
for(let i=0;i<4;i++)assert.ok(score(stress,s).every(x=>x===null||Number.isFinite(x)))

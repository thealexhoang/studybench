import test from 'node:test';
import assert from 'node:assert/strict';
import {bank} from '../dist/bank.js';
import {exams} from '../dist/catalog.js';
import {buildSet} from '../dist/engine.js';
const coverage={
 'ap-calculus-bc':[5,5,5,5,5,7,7,6,10,10],
 'ap-physics-1':Array(8).fill(3),
 'ap-physics-2':Array(7).fill(3),
 'ap-physics-c-mechanics':Array(7).fill(3),
 'ap-physics-c-electricity-and-magnetism':Array(6).fill(3),
};
for(const [id,counts] of Object.entries(coverage)){
 test(id+' has selectable unit drills and a balanced mixed set',()=>{
  const e=exams.find(e=>e.id===id);
  assert.equal(e.outline.length,counts.length);
  const rows=bank.filter(r=>r[5]?.includes(id)&&Number.isInteger(r[6]));
  assert.equal(rows.length,counts.reduce((a,b)=>a+b,0));
  assert.ok(rows.every(r=>e.scope.includes(r[0])));
  for(const [i,n] of counts.entries()){
   const unit=rows.filter(r=>r[6]===i+1);
   assert.equal(unit.length,n);
   assert.equal(buildSet(unit).length,n);
  }
  const mixed=buildSet(rows,10,()=>0,r=>r[6]);
  assert.equal(new Set(mixed.slice(0,counts.length).map(q=>q.row[6])).size,counts.length);
 });
}

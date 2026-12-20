import test from 'node:test';
import assert from 'node:assert/strict';
import {bank} from '../dist/bank.js';
import {exams} from '../dist/catalog.js';
import {buildSet} from '../dist/engine.js';
const ab=bank.filter(row=>row[5]?.includes('ap-calculus-ab'));
test('each official AB unit has exactly five dedicated original questions',()=>{
 assert.equal(exams.find(e=>e.id==='ap-calculus-ab').outline.length,8);
 assert.equal(ab.length,40);
 for(let u=1;u<=8;u++){
  const rows=ab.filter(r=>r[6]===u);
  assert.equal(rows.length,5);
  assert.deepEqual(new Set(buildSet(rows).map(q=>q.row)),new Set(rows));
 }
});
test('a mixed AP AB drill samples all eight units first',()=>{
 const mixed=buildSet(ab,10,()=>0,row=>row[6]);
 assert.equal(mixed.length,10);
 assert.equal(new Set(mixed.slice(0,8).map(q=>q.row[6])).size,8);
});

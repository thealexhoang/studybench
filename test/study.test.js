import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bank} from '../dist/bank.js';
import {topics,exams} from '../dist/catalog.js';
import {buildSet,scoreSet} from '../dist/engine.js';

test('catalog, coverage and original question structure',()=>{
  assert.equal(exams.length,15);
  assert.equal(new Set(exams.map(e=>e.id)).size,15);
  assert.ok(bank.length>=60);
  assert.equal(new Set(bank.map(r=>r[1])).size,bank.length);
  for(const [topic,prompt,choices,answer,why,scope] of bank){
    assert.ok(Object.hasOwn(topics,topic));
    assert.ok(prompt.length>12&&why.length>12);
    assert.equal(choices.length,4);
    assert.equal(new Set(choices).size,4);
    assert.ok(Number.isInteger(answer)&&answer>=0&&answer<4);
    if(scope)for(const id of scope)assert.ok(exams.some(e=>e.id===id&&e.scope.includes(topic)));
  }
  for(const e of exams){
    assert.ok(bank.filter(q=>e.scope.includes(q[0])&&(!q[5]||q[5].includes(e.id))).length>=4,e.id);
    assert.ok(['apcentral.collegeboard.org','clep.collegeboard.org'].includes(new URL(e.url).hostname));
  }
});
test('balanced sets and shuffled answer keys',()=>{
  const set=buildSet(bank,10,()=>0);
  assert.equal(set.length,10);
  assert.equal(new Set(set.map(q=>q.row[1])).size,10);
  assert.equal(new Set(set.map(q=>q.row[0])).size,10);
  for(const q of set){
    assert.equal(q.choices.filter(c=>c.isCorrect).length,1);
    assert.equal(q.choices.find(c=>c.isCorrect).text,q.row[2][q.row[3]]);
  }
  const answers=set.map(q=>q.choices.findIndex(c=>c.isCorrect));
  assert.equal(scoreSet(set,answers).points,10);
  delete answers[0]; answers[1]=(answers[1]+1)%4;
  assert.deepEqual(scoreSet(set,answers),{points:8,missed:set.slice(0,2)});
  assert.deepEqual(buildSet([]),[]);
});
test('browser policy blocks network calls and form submission',()=>{
  const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
  for(const directive of ["script-src 'self'","connect-src 'none'","form-action 'none'"]){
    assert.ok(html.includes(directive));
  }
});

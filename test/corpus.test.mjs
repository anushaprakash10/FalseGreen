import {test} from 'node:test';
import assert from 'node:assert/strict';
import {corpus} from '../corpus.mjs';
import {experiment} from '../engine.mjs';

test('Every distinct checkout mutant runs in isolation with an independently checked witness',()=>{
  const items=corpus();
  assert.equal(new Set(items.map(i=>i.id)).size,items.length);
  assert.equal(new Set(items.map(i=>i.from+'|'+i.to)).size,items.length);
  let detected=0;
  for (const item of items) {
    const r=experiment(item.source,item.tests,item,item.expected);
    assert.equal(r.baseline.status,0,item.id+' '+r.baseline.stderr);
    assert.equal(r.original.status,0,item.id+' '+r.original.stderr);
    assert.equal(r.mutated.status,1,item.id);
    if(r.survivor.status===1) {
      detected++;
      assert.match(r.survivor.stderr,/AssertionError/);
    } else assert.equal(r.verified,true,item.id);
  }
  console.log(items.length,'mutants,',detected,'already caught');
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {corpus} from '../corpus.mjs';
import {baseline} from '../nightly.mjs';

test('Every distinct checkout mutant runs in isolation with the existing suite',()=>{
  const items=corpus();
  assert.equal(new Set(items.map(i=>i.id)).size,items.length);
  assert.equal(new Set(items.map(i=>i.from+'|'+i.to)).size,items.length);
  let detected=0;
  for (const item of items) {
    assert.equal('expected' in item,false);
    detected+=baseline(item)[1];
  }
  assert.ok(detected>=2&&detected<items.length);
  console.log(items.length,'mutants,',detected,'already caught');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {experiment,verifyProposal} from '../engine.mjs';
const read = name => readFileSync(new URL('../sample/'+name,import.meta.url),'utf8');
const source = read('checkout.mjs');
// Minimal passing suite for the engine's survivor path. The full sample now catches delivery.
const tests = `import assert from 'node:assert/strict';
import {shipping,discount,refund} from './checkout.mjs';
assert.equal(shipping(2499),599);`;
const rules = JSON.parse(read('rules.json'));
for(const rule of rules) test(rule.id+' requires the exact boundary',()=>{
  const r=experiment(source, tests, rule,rule.expected);
  assert.deepEqual([r.baseline.status,r.survivor.status,r.original.status,r.mutated.status],[0,0,0,1]);
  assert.equal(r.verified,true);
  assert.equal(read('checkout.mjs'),source);
});
test('an already detected change cannot count twice',()=>{
  const rule=rules[0];
  assert.equal(experiment(source,tests+'\n'+rule.expected,rule,rule.expected).verified,false);
});
test('wrong, ineffective and invalid assertions do not qualify',()=>{
  for(const extra of ['assert.equal(shipping(5000),599);','assert.equal(shipping(6000),0);','assert(']){
    assert.equal(experiment(source,tests,rules[0],extra).verified,false);
  }
});
test('ambiguous or missing mutation anchors fail closed',()=>{
  for(const from of ['subtotal','not here']) assert.throws(()=>experiment(source,tests,{from,to:'0'}));
});
test('optional terminator accepted without permitting appended statements',()=>{
 const line='assert.equal(shipping(5000), 0)';
 assert.equal(verifyProposal(source,tests,rules[0],line).verified,true);
 assert.equal(verifyProposal(source,tests,rules[0],line+'; process.exit(0)').verified,false);
});

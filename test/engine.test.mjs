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
const rule={...rules[0],fn:'shipping'};
const line='assert.equal(shipping(5000), 0);';
test('an already detected change cannot count twice',()=>{
  assert.equal(experiment(source,tests+'\n'+line,rule,line).verified,false);
});
test('wrong, ineffective and invalid assertions do not qualify',()=>{
  for(const extra of ['assert.equal(shipping(5000),599);','assert.equal(shipping(6000),0);','assert(']){
    assert.equal(experiment(source,tests,rules[0],extra).verified,false);
  }
});
test('ambiguous or missing mutation anchors fail closed',()=>{
  for(const from of ['subtotal','not here']) assert.throws(()=>experiment(source,tests,{from,to:'0'}));
});
test('only typed JSON can become a test',()=>{
  const check=text=>verifyProposal(source,tests,rule,text);
  assert.ok(check('{"args":[5000],"value":0}').verified);
  for(const input of [line,'null','{"args":[-1],"value":0}','{"args":[5000],"value":0,"evil":1}','{"args":[{}],"value":0}']){
    assert.equal(check(input).reason,'invalid');
  }
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {corpus} from '../corpus.mjs';
import {schema} from '../repair.mjs';
import {run} from '../isolate.mjs';
import {review} from '../agents.mjs';
import {decision} from '../schedule.mjs';
import {proposals} from '../proposals.mjs';

test('extra cases come last and each precision family changes observable behavior',()=>{
  const items=corpus();
  const reserve=items.filter(i=>i.anchor!==undefined);
  assert.ok(items.length>1700);
  assert.equal(items.findIndex(i=>i.anchor!==undefined),items.length-reserve.length);
  for(const item of reserve){
    const {amount,currency}=schema(item,new Set()).properties;
    assert.ok(amount.enum.includes(item.anchor));
    const code=currency.enum[0];
    if(!['JPY','USD','KWD'].includes(code))continue;
    const check='import {displayUnits} from "./checkout.mjs";console.log(displayUnits('+item.anchor+',"'+code+'"));';
    const before=run(item.source,check);
    const after=run(item.source.replace(item.from,()=>item.to),check);
    assert.equal(before.status,0);
    assert.equal(after.status,0);
    assert.notEqual(before.stdout,after.stdout,item.id);
  }
});
test('no reviewer vote can rescue an unverified proposal or export an escalation',async()=>{
  const outcome=await review('contract','bad',false,'failed');
  assert.equal(outcome.escalated,true);
  const gate={eligible:true,revision:'same'};
  const row={id:'returns',verified:true,escalated:true,codes:[0,0,0,1],proposal:'{"args":[30],"value":true}',assertion:'assert.equal(refund(30), true);'};
  assert.equal(decision(row,gate,gate),'held');
  assert.equal(proposals([row],corpus()).size,0);
});

import {finish} from '../finish.mjs';
test('one assertion covering overlapping mutations is only counted once for review',()=>{
  const sonar={eligible:true,revision:'same'};
  const row={verified:true,escalated:false,assertion:'assert.equal(refund(30), true);'};
  const time=new Date().toISOString();
  const report=finish({start:time,sonar},[row,row],sonar,time);
  assert.equal(report.verified,2);
  assert.equal(report.reviewable,1);
});

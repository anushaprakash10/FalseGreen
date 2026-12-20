import {test} from 'node:test';
import assert from 'node:assert/strict';
import {discover} from '../loop.mjs';
import {retryGate,recoverModel} from '../outages.mjs';
import {safeReview} from '../nightly.mjs';
import {withSchema} from '../relay.mjs';
import {compileProposal} from '../literal.mjs';

test('a disconnected model stream rejects the request without crashing the worker',async()=>{
  const request=()=>new Response(new ReadableStream({start(controller){controller.error(Error('lost'));}}));
  await withSchema({},async port=>{
    await assert.rejects(async()=>await (await fetch('http://127.0.0.1:'+port+'/api/tags')).text());
  },request);
});
test('retries stop at success, original failure or third attempt',async()=>{
  for(const reasons of [['invalid','survivor',undefined],['original failed'],['survivor','survivor','survivor']]){
    const calls=[];
    const result=await discover({step:(_,fn)=>fn(),log:()=>{},repair:f=>calls.push(f),
      verify:n=>({verified:!reasons[n-1],reason:reasons[n-1]})});
    assert.equal(calls.length,reasons.length);
    assert.equal(result.verified,!reasons.at(-1));
  }
});
test('broken reviewer escalates without aborting verification',async()=>{
  const result=await safeReview(()=>JSON.parse('{'),'bad',()=>{});
  assert.ok(result.escalated);
});
test('a five-minute model outage recovers and the gate fails closed',async()=>{
  let ms=0;
  const wait=n=>{ms+=n;};
  assert.ok(await recoverModel(()=>{},wait,()=>({ok:ms>=300000,json:()=>({models:[{name:'qwen3:4b'}]})})));
  assert.ok(ms>=300000);
  const red={eligible:false,gate:'ERROR'};
  assert.deepEqual(await retryGate(()=>red,()=>{},wait),red);
  assert.equal((await retryGate(()=>{throw Error('offline');},()=>{},wait)).eligible,false);
});
test('unknown functions, newlines and nested arguments are rejected',()=>{
  for(const [fn,args] of [['toString',[]],['postal',['US','a\nb']],['refund',[[2]]]]){
    assert.throws(()=>compileProposal({fn},JSON.stringify({args,value:true})));
  }
});

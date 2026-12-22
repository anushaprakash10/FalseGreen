import {test} from 'node:test';
import assert from 'node:assert/strict';
import {checkMoney,parseAnswer} from '../guard.mjs';
import {resilientInspect,reviewerDecision} from '../agent-policy.mjs';
import {brief,summarize} from '../dashboard/summary.js';
import {failureKind} from '../nightly.mjs';

test('malformed strategy receives one short retry and a logged safe fallback',async()=>{
  const logs=[];
  const bad=()=>parseAnswer('null',['precision']);
  const note=(event,data)=>logs.push([event,data.id]);
  assert.match(await resilientInspect(bad,note,'x'),/boundary/);
  assert.deepEqual(logs,[['inspect-retry','x'],['inspect-fallback','x']]);
  assert.equal(await resilientInspect(short=>short?'valid':bad(),note,'y'),'valid');
  await assert.rejects(resilientInspect(()=>{throw new TypeError('offline')},note,'z'),TypeError);
  assert.equal(logs.length,3);
  assert.equal(failureKind({cause:{code:'ECONNRESET'}}),'Connection reset');
  assert.equal(failureKind(new TypeError('private')),'Type error');
});
test('a strategy requires a recognized action and bounded nonblank explanation',()=>{
  const parse=answer=>parseAnswer(JSON.stringify({action:'precision',answer}),['precision']);
  for(const v of [null,' ','x'.repeat(301)])assert.throws(()=>parse(v),SyntaxError);
  assert.equal(parse('  cents ').answer,'cents');
});
test('independent decimal contract guard handles signed amounts, zeroes and currency mismatches',()=>{
  const check=(digits,amount,value,code='BTN')=>checkMoney('displayUnits(amount,code) formats signed integer minor units as text with '+digits+' decimal places for BTN, retaining trailing zeros without grouping separators.',JSON.stringify({args:[amount,code],value}));
  assert.ok(check(2,10001,'100.01'));
  assert.ok(check(3,-1,'-0.001'));
  assert.ok(check(0,-101,'-101'));
  assert.ok(check(2,0,'0.00'));
  assert.ok(!check(2,10001,'100.00'));
  assert.ok(!check(2,1,'0.01','USD'));
  assert.ok(!check(2,1.1,'0.01'));
  assert.ok(!checkMoney('displayUnits(','{}'));
  assert.ok(checkMoney('shipping',''));
});
test('a consistent vote cannot override a conflict or failed contract check',()=>{
  const vote=(answer,action='consistent',ok=true)=>reviewerDecision({answer,action},ok).escalated;
  assert.ok(vote('incorrect amount'));
  assert.ok(vote('','consistent'));
  assert.ok(vote('looks good','conflict'));
  assert.ok(vote('looks good','consistent',false));
  assert.ok(!vote('10001 minor units gives 100.01'));
});
test('health metrics count only actual correction attempts within a case',()=>{
  const reject={event:'proof',id:'x',reason:'Rejected by original — human review required'};
  const events=[reject,{event:'proof',id:'y',verified:true},{event:'stage-error'},{event:'retry'},{event:'finished',failed:true}];
  assert.match(brief({},events),/No expected-value/);
  assert.deepEqual(summarize([...events,reject]),{corrections:1,recovered:0,errors:1,retries:1,failed:1,fallback:0});
});

test('money inspector rejects echoed code even with a valid action',()=>{
  const parse=answer=>parseAnswer(JSON.stringify({action:'format',answer}),['format'],['-1','0','-2']);
  assert.throws(()=>parse('return Math.abs(amount)'),SyntaxError);
  assert.equal(parse('-1').answer,'-1');
});

import {review} from '../agents.mjs';
import {matches} from '../dashboard/summary.js';
import {historyRows,renderHistory,historyText} from '../dashboard/history.js';
import {readFileSync} from 'node:fs';

test('reviewer predicts without seeing the proposed string and holds disagreement',async()=>{
  const rule='displayUnits(amount,code) formats signed integer minor units as text with 2 decimal places for BTN, retaining trailing zeros without grouping separators.';
  const check=answer=>review(rule,'private assertion',true,null,'{"args":[10001,"BTN"],"value":"100.01"}',async (name,instructions,prompt)=>{
    assert.equal(name,'Reviewer');
    assert.deepEqual(JSON.parse(prompt),{amount:'10001',decimalPlaces:2,currency:'BTN'});
    return {answer,action:'computed'};
  });
  assert.equal((await check('100.01')).escalated,false);
  assert.equal((await check('100.00')).escalated,true);
});
test('worker failures stay separate from rejected proposals',()=>{
  const failed={failed:true,verified:false};
  assert.ok(matches(failed,'failed'));
  assert.ok(!matches(failed,'no'));
  assert.ok(matches({verified:false},'no'));
  assert.ok(!matches({pending:true},'failed'));
});
test('both archived rows match the saved replay counts and render once',()=>{
  const element=()=>({children:[],appendChild(child){this.children.push(child)},replaceChildren(){this.children=[]}});
  const root=element();
  for(const [index,file] of ['replay','second-replay'].entries()){
    const data=JSON.parse(readFileSync('docs/'+file+'.json'));
    const {before,after}=data.comparison??data;
    assert.equal(historyRows[index].before,before);
    assert.equal(historyRows[index].after,after);
  }
  renderHistory(root,historyRows,{createElement:element});
  assert.equal(root.children.length,2);
  assert.equal(root.children[1].children.at(-1).textContent,'+24');
  assert.match(historyText(historyRows),/1 → 25 of 267/);
});

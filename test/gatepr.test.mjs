import test from 'node:test';
import assert from 'node:assert/strict';
import {checkPR} from '../gatepr.mjs';
import {explain} from '../dashboard/verdict.js';
const sha='a'.repeat(40);
const repo={full_name:'anushaprakash10/FalseGreen'};
const good={id:1,head_sha:sha,app:{id:12526},name:'SonarCloud Code Analysis',status:'completed',conclusion:'success'};
function mock(checks,changes={}){
  let calls=0;
  return async url=>{
    if(url.includes('/check-runs'))return Response.json({check_runs:checks});
    return Response.json({state:'open',draft:false,mergeable:true,mergeable_state:'clean',
      base:{ref:'main',repo,sha:'b'.repeat(40)},head:{sha,repo},...calls++?changes:{}});
  };
}
test('only a passing Sonar app check for the current mergeable head qualifies',async()=>{
  assert.equal((await checkPR(1,mock([good]))).eligible,true);
  for(const change of [{app:{id:1}},{status:'in_progress'},{conclusion:'failure'},{head_sha:'stale'}]){
    assert.equal((await checkPR(1,mock([{...good,...change}]))).eligible,false);
  }
  assert.equal((await checkPR(1,mock([good,{...good,id:2,conclusion:'failure'}]))).eligible,false);
  for(const change of [{mergeable:false},{draft:true},{head:{repo,sha:'f'.repeat(40)}}]){
    assert.equal((await checkPR(1,mock([good],change))).eligible,false);
  }
  await assert.rejects(checkPR(-1));
});
test('the UI distinguishes a caught bug from a rejected assertion',()=>{
  assert.equal(explain({verified:true,codes:[0,0,0,1]}).tone,'good');
  assert.equal(explain({verified:false,codes:[0,0]}).tone,'hold');
  assert.equal(explain({failed:true}).tone,'hold');
});

import {corpus} from '../corpus.mjs';
import {experiment} from '../engine.mjs';
import {buildPatch} from '../patch.mjs';
test('the sample now catches real rehearsal and overnight regressions without new assertions',()=>{
  for(const id of ['delivery','postal-AD-accept','returns','format-PLN-zero']){
    const item=corpus().find(r=>r.id===id);
    const result=experiment(item.source,item.tests,item);
    assert.equal(result.baseline.status,0);
    assert.equal(result.survivor.status,1);
    assert.match(result.survivor.stderr,/ERR_ASSERTION/);
  }
});
test('patch contains only reviewed shapes, never raw model code',()=>{
  const items=corpus();
  const item=items.find(i=>i.id==='promotion');
  const row={id:item.id,verified:true,escalated:false,proposal:'{"args":[10000],"value":1000}',assertion:'assert.equal(discount(10000), 1000);',codes:[0,0,0,1]};
  const patch=buildPatch([row,row],items);
  assert.equal(patch.split(row.assertion).length,2);
  assert.equal(buildPatch([{...row,assertion:'process.exit(1)'}],items),'');
  assert.equal(buildPatch([{...row,codes:[0,1,0,1]}],items),'');
});

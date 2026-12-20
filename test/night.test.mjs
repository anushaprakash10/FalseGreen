import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {batch} from '../batch.mjs';
import {finish} from '../finish.mjs';
import {report} from '../dashboard/report.js';
import {verifyProposal} from '../engine.mjs';
import {corpus} from '../corpus.mjs';

test('six-hour check excludes rehearsals, restarts and early exits',()=>{
  const sonar={eligible:true,gate:'OK',revision:'a'};
  const m={mode:'overnight',start:new Date(0).toISOString(),restarts:0,sonar};
  const rows=[{verified:true,assertion:'assert.equal(x, 1);'}];
  const done=(change={},ms=21600000)=>finish({...m,...change},rows,sonar,new Date(ms).toISOString());
  assert.equal(done().timeMet,true);
  assert.equal(done({},21599999).timeMet,false);
  assert.equal(done({restarts:1}).timeMet,false);
  assert.equal(done({mode:'rehearsal'}).timeMet,false);
  assert.match(report(done(),rows),/assert.equal/);
  assert.equal(finish(m,rows,{eligible:false},done().ended).reviewable,0);
});
test('resume skips completed cases and retries a transient error once',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'fg-batch-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const seen=[];
  const run=async item=>{
    seen.push(item.id);
    if(seen.length===2)throw Error('transient');
    return item;
  };
  const items=[{id:'first'},{id:'second'}];
  await batch(items,dir,run,()=>{},()=>seen.length>0);
  assert.deepEqual(await batch(items,dir,run,()=>{}),items);
  assert.deepEqual(seen,['first','second','second']);
});
test('postal assertions preserve spaces within quoted literals',()=>{
  const item=corpus().find(i=>i.id==='postal-AZ-reject');
  const check=line=>verifyProposal(item.source,item.tests,item,line).verified;
  assert.equal(check(item.expected.replaceAll('"',"'")),true);
  assert.equal(check(item.expected.replace(' AZ','AZ')),false);
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {discover} from '../loop.mjs';
import {prioritize} from '../schedule.mjs';

const ORIGINAL='Rejected by original — human review required';
const SECRET='4242';

// reasons[n] is the verifier outcome for attempt n+1; undefined means verified.
async function shift(reasons){
  const feedbacks=[];
  const attempts=[];
  let calls=0;
  const result=await discover({
    id:'case',
    step:(_,fn)=>fn(),
    log:(_,data)=>attempts.push(data.attempt),
    repair:feedback=>{
      feedbacks.push(feedback);
      calls++;
      return JSON.stringify({args:[calls],value:7});
    },
    verify:()=>{
      const reason=reasons[calls-1];
      if(reason instanceof Error)throw reason;
      const rejected=reason===ORIGINAL;
      return {verified:reason===undefined,reason,assertion:'assert.equal(fn('+calls+'), 7);',
        original:{status:rejected?1:0,stderr:rejected?'AssertionError [ERR_ASSERTION]: '+SECRET+' !== 7':''}};
    }
  });
  return {result,feedbacks,attempts,calls};
}

test('one correction after a rejection by the original, without the answer',async()=>{
  const {result,feedbacks,attempts,calls}=await shift([ORIGINAL,undefined]);
  assert.equal(calls,2);
  assert.equal(result.verified,true);
  assert.equal(result.attempts,2);
  assert.deepEqual(attempts,[1,2]);
  assert.equal(feedbacks[0],'');
  assert.match(feedbacks[1],/original/i);
  assert.ok(!feedbacks[1].includes(SECRET),'feedback must not reveal the original output');
});

test('a second rejection by the original stops',async()=>{
  const {result,calls}=await shift([ORIGINAL,ORIGINAL,undefined]);
  assert.equal(calls,2);
  assert.equal(result.verified,false);
  assert.equal(result.reason,ORIGINAL);
  assert.equal(result.attempts,2);
});

test('the correction stays within three attempts',async()=>{
  for(const reasons of [[ORIGINAL,'survivor','survivor',undefined],['invalid','survivor',ORIGINAL,undefined],['invalid',ORIGINAL,'invalid',undefined]]){
    const {result,calls}=await shift(reasons);
    assert.equal(calls,3,reasons.join(','));
    assert.equal(result.attempts,3);
    assert.equal(result.verified,false);
  }
  const {result,calls}=await shift(['invalid',ORIGINAL,undefined]);
  assert.equal(calls,3);
  assert.equal(result.verified,true);
});

test('other failures get no retry',async()=>{
  for(const reason of ['Rejected by original','rejected by original — human review required','Unexpected execution failure','original failed']){
    const {result,calls}=await shift([reason,undefined]);
    assert.equal(calls,1,reason);
    assert.equal(result.verified,false);
    assert.equal(result.reason,reason);
  }
  let repairs=0;
  await assert.rejects(discover({id:'case',step:(_,fn)=>fn(),log:()=>{},
    repair:()=>{repairs++;return '{"args":[1],"value":7}';},
    verify:()=>{throw Error('worker crashed');}}),/worker crashed/);
  assert.equal(repairs,1);
});

// Checkpointed steps shared across simulated processes, like state.mjs: a saved step is returned without running.
async function resumable(saved,crashAt,logs=[]){
  const feedbacks=[];
  const reasons=[ORIGINAL,'survivor',undefined];
  const result=await discover({
    id:'case',
    step:async(name,fn)=>{
      if(saved.has(name))return saved.get(name);
      const value=await fn();
      saved.set(name,value);
      return value;
    },
    log:(event,data)=>logs.push(event+'-'+data.attempt),
    repair:feedback=>{
      const n=feedback.split('\n').length; // one feedback line per earlier attempt
      if(n===crashAt)throw Error('killed');
      feedbacks.push(feedback);
      return JSON.stringify({args:[n],value:7});
    },
    verify:proposal=>{
      const reason=reasons[JSON.parse(proposal).args[0]-1];
      return {verified:reason===undefined,reason};
    }
  });
  return {result,logs,feedbacks};
}

test('reused proof steps are not logged again after a resume',async()=>{
  const reference=await resumable(new Map());
  assert.deepEqual(reference.logs,['proof-1','proof-2','proof-3']);

  const saved=new Map();
  const crashed=[];
  await assert.rejects(resumable(saved,2,crashed),/killed/);
  assert.deepEqual(crashed,['proof-1']);
  assert.deepEqual([...saved.keys()],['draft-1','proof-1']);

  const resumed=await resumable(saved);
  assert.deepEqual(resumed.logs,['proof-2','proof-3'],'only fresh proofs are logged');
  assert.match(resumed.feedbacks[0],/failed on the original/,'correction feedback is rebuilt from the saved proof');
  assert.deepEqual(resumed.feedbacks,reference.feedbacks.slice(1));
  assert.deepEqual(resumed.result,reference.result);

  const replayed=await resumable(saved);
  assert.deepEqual(replayed.logs,[],'a fully saved case logs nothing');
  assert.deepEqual(replayed.result,reference.result);
});

const sonar={issues:[{file:'sample/postal.mjs',rule:'example'}]};
const items=['m1:money','c1:checkout','m2:money','p1:postal','p2:postal','m3:money']
  .map(s=>{const [id,file]=s.split(':');return {id,file:'sample/'+file+'.mjs'};});
const ids=list=>list.map(item=>item.id);

test('default priority is unchanged without completed cases',()=>{
  const before=ids(items);
  assert.deepEqual(ids(prioritize(items,sonar)),['p1','p2','c1','m1','m2','m3']);
  assert.deepEqual(ids(prioritize(items,sonar,new Set())),['p1','p2','c1','m1','m2','m3']);
  assert.deepEqual(ids(items),before,'input order is not mutated');
});

test('Sonar findings first, then unseen cases ahead of completed ones',()=>{
  const ordered=ids(prioritize(items,sonar,new Set(['p1','m1','m2'])));
  assert.deepEqual(ordered,['p2','p1','c1','m3','m1','m2']);
  assert.equal(ordered.length,items.length);
});

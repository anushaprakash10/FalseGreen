import {readFileSync,mkdtempSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {workflow} from './workflow.mjs';
import {corpus} from './corpus.mjs';
import {run} from './isolate.mjs';
import {measure} from './impact.mjs';
import {reconcile} from './evidence-gate.mjs';

const base='145f07db418b76cb1e9cd28b055d55cee3b5031f';
const read=file=>readFileSync('runs/shift-145f07d/'+file,'utf8');
const manifest=JSON.parse(read('manifest.json'));
const results=JSON.parse(read('results.json'));
const events=read('events.jsonl').trim().split('\n').map(JSON.parse);
const files=['check','postal-check','money-check'];
const original=(name,revision=base)=>execFileSync('/usr/bin/git',['show',revision+':sample/'+name+'.mjs'],{encoding:'utf8'});
function replayItems(){
  const old=new Map();
  for(const name of files){
    const tests=original(name);
    const expanded=original(name,'176f0242642dc4b27da31ab786c2aa079bbf7c78');
    const current=readFileSync('sample/'+name+'.mjs','utf8');
    assert.ok(expanded.startsWith(tests),'Unexpected test change');
    assert.ok(current.startsWith(expanded),'First-shift assertions changed');
    old.set(current,{tests,expanded});
  }
  const byId=new Map(corpus().map(item=>[item.id,item]));
  return results.map(({id,file,from,to})=>{
    const item=byId.get(id);
    assert.deepEqual([item.file,item.from,item.to],[file,from,to]);
    assert.ok(old.has(item.tests));
    return {...item,...old.get(item.tests)};
  });
}
const dir=mkdtempSync('runs/replay-');
let timeline,impact;
const flow=await workflow(dir,{
  audit:async()=>{
    assert.equal(manifest.revision,base);
    timeline=reconcile(manifest,events);
    assert.deepEqual(results.map(r=>r.id),manifest.ids.slice(0,timeline.count));
    return timeline;
  },
  compare:async()=>{
    impact=measure(replayItems(),run);
    return impact;
  },
  confirm:async()=>{
    assert.equal(impact.before,results.filter(r=>r.detected).length);
    const proposed=results.filter(r=>r.verified&&r.escalated===false);
    assert.equal(proposed.length,manifest.reviewable);
    for(const r of proposed)assert.ok(impact.gained.includes(r.id),r.id);
    return {reviewable:proposed.length,additional:impact.gained.length};
  }
});
if(flow.status!=='succeeded')throw Error('Replay failed. Check '+dir+' and fetch the original commit if this is a shallow clone.');
console.log(JSON.stringify({base,...timeline,...impact,dir},null,2));

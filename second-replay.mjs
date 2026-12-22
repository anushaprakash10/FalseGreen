import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {corpus} from './corpus.mjs';
import {measure} from './impact.mjs';
import {run} from './isolate.mjs';
import {runFacts} from './dashboard/facts.js';

const revision='176f0242642dc4b27da31ab786c2aa079bbf7c78';
const read=name=>readFileSync('runs/shift-176f024/'+name,'utf8');
const manifest=JSON.parse(read('manifest.json'));
const events=read('events.jsonl').trim().split('\n').map(JSON.parse);
const facts=runFacts(events);
const finished=events.filter(e=>e.event==='finished');
const cases=events.filter(e=>e.event==='experiment');
const ids=finished.map(e=>e.id);
assert.equal(manifest.revision,revision);
assert.equal(manifest.restarts,0);
assert.equal(facts.restarts,0);
assert.ok(facts.spanMs>=21600000);
assert.equal(facts.completed,manifest.count);
assert.equal(finished.filter(e=>e.failed).length,manifest.failed);
assert.deepEqual(ids,manifest.ids.slice(0,manifest.count));
assert.deepEqual(cases.map(e=>e.id),ids);
const prior=new Set(JSON.parse(readFileSync('runs/shift-145f07d/results.json')).map(r=>r.id));
assert.ok(ids.every(id=>!prior.has(id)));

const baseline=name=>execFileSync('/usr/bin/git',['show',revision+':sample/'+name+'.mjs'],{encoding:'utf8'});
const tests=baseline('money-check');
const source=baseline('money');
const additions=read('proposals.patch').split('\n').filter(line=>line.startsWith('+assert.equal(')).map(line=>line.slice(1));
assert.equal(additions.length,manifest.reviewable);
const expanded=tests+additions.join('\n')+'\n';
assert.ok(readFileSync('sample/money-check.mjs','utf8').startsWith(expanded));
const byId=new Map(corpus().map(item=>[item.id,item]));
const items=cases.map(({id,file,from,to})=>{
  const item=byId.get(id);
  assert.equal(file,'sample/money.mjs');
  assert.deepEqual([item.file,item.from,item.to,item.source],[file,from,to,source]);
  return {id,file,from,to,source,tests,expanded};
});
// measure throws if even one baseline detection disappears.
const impact=measure(items,run);
for(const row of finished.filter(e=>e.verified))assert.ok(impact.gained.includes(row.id));
console.log(JSON.stringify({revision,count:items.length,command:'node second-replay.mjs',lost:[],...impact},null,2));

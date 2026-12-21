import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {measure} from '../impact.mjs';
import {reconcile} from '../evidence-gate.mjs';
import {tally} from '../dashboard/handoff.js';
import {report,appendix} from '../dashboard/report.js';
const read=name=>readFileSync('runs/shift-145f07d/'+name,'utf8');
const events=read('events.jsonl').trim().split('\n').map(JSON.parse);
const manifest=JSON.parse(read('manifest.json'));
const rows=JSON.parse(read('results.json'));

test('public proof has a single continuous timeline and rejects gaps in case ordering',()=>{
  const result=reconcile(manifest,events);
  assert.equal(result.count,799);
  assert.equal(result.spanMs,22510148);
  assert.equal(result.maxGapMs,31626);
  assert.throws(()=>reconcile(manifest,events.slice(0,-1)));
  assert.throws(()=>reconcile(manifest,events.filter(e=>e.id!=='returns')));
  assert.throws(()=>reconcile({...manifest,restarts:1},events));
});
test('comparison rejects crashes and lost detections',()=>{
  const item={source:'x',from:'x',to:'y',tests:'old',expanded:'new'};
  const ok={status:0},caught={status:1,stderr:'AssertionError [ERR_ASSERTION]'};
  assert.throws(()=>measure([item],()=>({status:1,stderr:'syntax error'})));
  assert.throws(()=>measure([item],(source,suite)=>source==='y'&&suite==='old'?caught:ok));
  assert.equal(measure([item],(source,suite)=>source==='y'&&suite==='new'?caught:ok).after,1);
});
test('report separates unproven attempts and reviewer holds and counts unique proposals',()=>{
  const t=tally(rows);
  assert.equal(t.unique,62);
  assert.equal(t.verified,96);
  assert.equal(t.reviewerHeld.length,34);
  assert.equal(t.rejectedCount,695);
  assert.equal(tally([...rows,...rows]).unique,62);
  assert.match(report(manifest,rows,events),/62 unique tests/);
  assert.doesNotMatch(report({...manifest,latest:{eligible:false}},rows,events),/62 unique tests ready/);
  assert.ok(appendix(rows).includes('postal("CA", "        ")'));
});

import {snapshot} from '../snapshot.mjs';
test('a fresh checkout can display the recorded run without local state',()=>{
  const data=snapshot('runs/shift-145f07d/no-current.json');
  assert.equal(data.manifest.archived,true);
  assert.equal(data.results.length,799);
  assert.equal(data.events.length,10550);
  assert.doesNotMatch(report({...manifest,revision:undefined},rows,events),/62 unique tests ready/);
});

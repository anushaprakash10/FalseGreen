import test from 'node:test';
import assert from 'node:assert/strict';
import {archive} from '../archive-brief.mjs';
import {morningPage} from '../brief.mjs';
import {ledger} from '../ledger.mjs';

test('both archived briefs reconcile with the original evidence and expose every case',()=>{
  const first=morningPage(archive(0)), second=morningPage(archive(1));
  assert.ok(first.includes('799 finished</b> = 96 verified + 695 rejected + 8 already caught + 0 worker errors'));
  assert.ok(second.includes('267 finished</b> = 23 verified + 239 rejected + 1 already caught + 4 worker errors'));
  assert.match(first,/62 unique tests/);
  assert.match(first,/34 held/);
  assert.match(first,/8 → 98/);
  assert.match(first,/638 · The expected/);
  assert.match(first,/refund\(30\)/);
  assert.match(second,/4 worker errors/);
  assert.match(second,/0 of 239/);
  assert.match(second,/23 unique tests/);
  assert.match(second,/1 → 25/);
  assert.equal(first.split('Exit codes ·').length-1,799);
  assert.equal(second.split('Exit codes ·').length-1,267);
  assert.doesNotMatch(second,/Day 30<\/summary>/);
});
test('milestones link to the first real line and retain a restart',()=>{
  const input=[{event:'open'},{event:'experiment',id:'a'},{event:'resume'},{event:'experiment',id:'a'}];
  const {lines,milestones}=ledger(input);
  assert.equal(lines.get('a'),2);
  assert.deepEqual(milestones.map(e=>e.line),[1,3]);
});
test('fresh snapshots have no archive claims and escape worker output',()=>{
  const data={manifest:{mode:'rehearsal',status:'partial',revision:'abc',patch:false},events:[],
    results:[{id:'<bad>',failed:true,rule:'<script>alert(1)</script>',proposal:'<img src=x>'}]};
  const page=morningPage(data);
  assert.doesNotMatch(page,/<script>|<img |Merged pull request|8 → 98|review patch/i);
  assert.match(page,/&lt;bad&gt;/);
  assert.match(page,/No patch ready/);
  assert.match(morningPage(data,true),/href="\/brief.css"/);
});

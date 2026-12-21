import assert from 'node:assert/strict';
import {runFacts} from './dashboard/facts.js';

export function reconcile(manifest,events){
  const times=events.map(e=>Date.parse(e.timestamp));
  assert.ok(times.every((t,i)=>Number.isFinite(t)&&(i===0||times[i-1]<=t)),'Invalid timeline');
  const ofType=name=>events.filter(event=>event.event===name);
  assert.equal(manifest.mode,'overnight');
  assert.equal(manifest.status,'complete');
  assert.equal(manifest.restarts,0);
  assert.equal(ofType('resume').length,0);
  assert.equal(ofType('open').length,1);
  assert.equal(ofType('complete').length,1);
  assert.equal(events[0].event,'open');
  assert.equal(events[0].revision,manifest.revision);
  assert.equal(events.at(-1).event,'complete');
  assert.equal(events.at(-1).count,manifest.count);

  const sequence=events.filter(e=>e.event==='experiment'||e.event==='finished');
  const ids=manifest.ids.slice(0,manifest.count);
  assert.equal(sequence.length,2*manifest.count);
  assert.equal(new Set(ids).size,manifest.count);
  for(const [index,id] of ids.entries()){
    const start=sequence[2*index],end=sequence[2*index+1];
    assert.deepEqual([start.event,start.id,end.event,end.id,end.failed],['experiment',id,'finished',id,false]);
  }
  const {spanMs,maxGapMs,completed}=runFacts(events);
  assert.ok(spanMs>=21600000,'Less than six hours of work');
  return {spanMs,maxGapMs,count:completed};
}

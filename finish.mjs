import {runFacts} from './dashboard/facts.js';
import {decision} from './schedule.mjs';
export function finish(manifest, results, latest, ended, events=[]) {
  const facts=runFacts(events);
  const durationMs=Date.parse(ended)-Date.parse(manifest.start);
  const failed=results.filter(r=>r.failed).length;
  return {...manifest,facts,latest,ended,status:'complete',durationMs,failed,count:results.length,
    verified:results.filter(r=>r.verified).length,
    reviewable:new Set(results.filter(r=>decision(r,manifest.sonar,latest)==='review').map(r=>r.assertion)).size,
    timeMet:manifest.mode==='overnight' && manifest.restarts===0 && durationMs>=21600000
      && facts.restarts===0 && facts.spanMs>=21600000 && facts.completed===results.length
      && results.some(r=>!r.failed&&!r.detected)};
}

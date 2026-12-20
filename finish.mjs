import {decision} from './schedule.mjs';
export function finish(manifest, results, latest, ended) {
  const durationMs=Date.parse(ended)-Date.parse(manifest.start);
  const failed=results.filter(r=>r.failed).length;
  return {...manifest,latest,ended,status:'complete',durationMs,failed,count:results.length,
    verified:results.filter(r=>r.verified).length,
    reviewable:results.filter(r=>decision(r,manifest.sonar,latest)==='review').length,
    timeMet:manifest.mode==='overnight' && manifest.restarts===0 && durationMs>=21600000 && results.some(r=>!r.failed&&!r.detected)};
}

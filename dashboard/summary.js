export function summarize(events) {
  const previous=new Map();
  let corrections=0,recovered=0;
  for(const e of events){
    if(e.event!=='proof')continue;
    if(previous.get(e.id)==='Rejected by original — human review required'){
      corrections++;
      if(e.verified)recovered++;
    }
    previous.set(e.id,e.reason);
  }
  const errors=events.filter(e=>e.event==='stage-error').length;
  const retries=events.filter(e=>e.event==='retry').length;
  const failed=events.filter(e=>e.event==='finished'&&e.failed).length;
  const fallback=events.filter(e=>e.event==='inspect-fallback').length;
  return {corrections,recovered,errors,retries,failed,fallback};
}

export function brief(manifest,events) {
  const {corrections,recovered,errors,retries,failed,fallback}=summarize(events);
  const model=manifest.model || 'Model not recorded';
  const digest=manifest.modelDigest?.slice(0,12);
  const lines=[digest?model+' · '+digest:model];
  lines.push(errors+' stage errors · '+retries+' case retries · '+failed+' failed cases');
  if(fallback)lines.push(fallback+' inspections used the fallback strategy.');
  if(corrections)lines.push(recovered+' of '+corrections+' expected-value corrections passed verification.');
  else lines.push('No expected-value corrections attempted.');
  return lines.join('\n');
}

export function matches(r,filter){
  if(filter==='all')return true;
  if(r.pending)return false;
  if(filter==='failed')return Boolean(r.failed);
  if(r.failed)return false;
  if(filter==='caught')return r.detected;
  if(filter==='escalated')return r.verified&&r.escalated;
  if(filter==='nominated')return r.verified&&r.escalated===false;
  return !r.detected&&r.verified===(filter==='yes');
}

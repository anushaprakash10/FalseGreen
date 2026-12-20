export function reasonText(reason){
  if(reason==='survivor')return 'The proposed test also passed on the altered code';
  if(reason==='invalid')return 'The proposal had missing or invalid arguments or an invalid result type';
  return reason??'Unexpected test outcome';
}

export function handoff(results,events) {
  const verified=results.filter(r=>r.verified);
  const failed=results.filter(r=>r.failed);
  const detected=results.filter(r=>r.detected);
  const held=results.filter(r=>!r.verified&&!r.detected&&!r.failed);
  const retries=events.filter(e=>e.event==='retry'||e.event==='resume');
  const lines=[
    '## Morning handoff',
    verified.length+' new tests verified on disposable copies · '+detected.length+' already covered · '+held.length+' withheld · '+failed.length+' worker errors',
    'No production code changed. A missed bug means the old tests passed even with a deliberate mistake. The new test must catch that mistake and pass on the original.',
    ...failed.concat(held).slice(0,5).map(r=>'- Inspect '+r.id+' — '+reasonText(r.reason)),
    failed.length+held.length>5?'See evidence.md for '+(failed.length+held.length-5)+' more cases.':'',
    ...retries.slice(0,5).map(e=>'- '+e.timestamp+' · '+e.event+' '+(e.id??'shift'))
  ];
  return lines.join('\n\n');
}

export function digest(results,events){
  const sites=new Map();
  for(const r of results){
    if(!r.file||!r.from)continue;
    const site=r.file+' · '+r.from;
    sites.set(site,(sites.get(site)??0)+1);
  }
  const best=results.find(r=>r.verified);
  const rejected=results.find(r=>!r.verified&&r.proposal);
  const common=[...sites].sort((a,b)=>b[1]-a[1])[0];
  return [
    best?'First catch — '+best.id+'\n\n    '+best.assertion:'No verified catch yet.',
    rejected?'Rejected — '+rejected.id+' · '+reasonText(rejected.reason)+'\n\n    '+(rejected.assertion??JSON.stringify(rejected.proposal)).slice(0,150):'',
    sites.size+' mutation sites'+(common?' · '+common[1]+' cases at '+common[0]:''),
    results.filter(r=>r.escalated).length+' escalated · '+events.filter(e=>e.event==='proof'&&e.attempt>1).length+' revised attempts'
  ].filter(Boolean).join('\n\n');
}

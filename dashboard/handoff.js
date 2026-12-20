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
    ...failed.concat(held).slice(0,5).map(r=>'- Inspect '+r.id+' — '+(r.reason??'Unexpected test outcome')),
    ...retries.slice(0,5).map(e=>'- '+e.timestamp+' · '+e.event+' '+(e.id??'shift'))
  ];
  return lines.join('\n\n');
}

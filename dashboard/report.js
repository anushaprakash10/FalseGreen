export function report(manifest, results) {
  const {reviewable, latest, sonar, timeMet}=manifest;
  const verifiedCount=results.filter(r=>r.verified).length;
  const failedCount=results.filter(r=>r.failed).length;
  const lines=['# FalseGreen · '+manifest.mode,manifest.start+' → '+(manifest.ended??'In progress'),
    'Commit '+manifest.revision+(manifest.dirty?' with local edits':''),
    'Main quality gate '+sonar.gate+' → '+(latest?.gate??'pending')+' · '+(reviewable??0)+' ready for human review',
    verifiedCount+' locally verified · '+failedCount+' worker failures · '+results.length+' experiments',
    'Six-hour duration check '+(timeMet?'met':'incomplete')+'. Inspect the UTC log for interruptions. Proposals have no separate cloud scan.',
    '## Evidence','Exit codes in order — original, mutant, original with test, mutant with test.'];
  for (const r of results) {
    lines.push('### '+r.id,r.rule,(r.codes??[]).join(' / '),
      r.verified?'    '+r.assertion:r.reason??'Withheld');
  }
  return lines.join('\n\n')+'\n';
}

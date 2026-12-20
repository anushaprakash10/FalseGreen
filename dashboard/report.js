import {runFacts,clockText} from './facts.js';
import {handoff} from './handoff.js';
export function report(manifest, results,events=[]) {
  const {reviewable, latest, sonar, timeMet}=manifest;


  const facts=runFacts(events);
  const lines=['# FalseGreen · '+manifest.mode,manifest.start+' → '+(manifest.ended??'In progress'),
    'Commit '+manifest.revision+(manifest.dirty?' with local edits':''),
    'Main quality gate '+sonar.gate+' → '+(latest?.gate??'pending')+' · '+(reviewable??0)+' ready for human review',
    handoff(results,events),
    'First experiment to last completion · '+clockText(facts.spanMs)+' · longest gap between logged events · '+clockText(facts.maxGapMs),
    'Distinct completions '+facts.completed+' · Retries '+facts.retries+' · Restarts '+facts.restarts,
    manifest.patch?'Next step — review proposals.patch, then open a pull request for a new SonarQube check.':'No patch published by this run.',
    'Six-hour duration check '+(timeMet?'met':'incomplete')+'. Inspect the UTC log for interruptions. Proposals have no separate cloud scan.',
    '## Evidence','Exit codes in order — original, mutant, original with test, mutant with test.'];
  for (const r of results) {
    lines.push('### '+r.id,r.rule,(r.codes??[]).join(' / '),
      r.verified?'    '+r.assertion:r.reason??'Withheld');
  }
  return lines.join('\n\n')+'\n';
}

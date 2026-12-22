import {brief} from './summary.js';
import {historyRows,historyText} from './history.js';
import {runFacts,clockText} from './facts.js';
import {handoff,digest,reasonText,plainText,codeBlock,tally,gateState} from './handoff.js';

function nextStep(m){
  if(!m.ended)return '';
  if(m.patch&&gateState(m).state==='ok')return 'Next step — review proposals.patch, then open a pull request so SonarQube checks those lines.';
  return 'No patch published by this run.';
}

export function report(manifest, results,events=[]) {
  const m=manifest??{};
  const facts=runFacts(Array.isArray(events)?events:[]);
  const lines=['# FalseGreen · '+plainText(m.mode??'run',40),
    plainText(m.start??'Start unknown',40)+' → '+plainText(m.ended??'In progress',40),
    'Commit '+plainText(m.revision??'unknown',64)+(m.dirty?' with local edits':''),
    handoff(results,events,m),
    '## Run health',
    ...brief(m,events).split('\n').map(line=>plainText(line)),
    '## Run',
    digest(results,events),
    'First experiment to last completion '+clockText(facts.spanMs)+' · longest gap between logged events '+clockText(facts.maxGapMs)+' · retries '+facts.retries+' · restarts '+facts.restarts,
    m.mode==='overnight'?'Six-hour duration check '+(m.timeMet?'met':'not met')+'. Inspect the UTC log for interruptions.':'',
    '## Historical replays',
    historyText(historyRows),
    'Each night used a different case set. These counts measure deliberate changes caught by the tests.',
    '## Limitations',
    'Each test pins the current behaviour of the sample code. Check it against the intended business policy. Reviewer nominations are advisory model output, and a person decides every line. Patch lines get no SonarQube scan until a pull request runs one. The worker never merges changes.',
    nextStep(m),
    'See [case evidence](evidence.md) in the run folder.'];
  return lines.filter(Boolean).join('\n\n')+'\n';
}

function outcome(r){
  if(r.pending)return 'In progress';
  if(r.failed)return 'Worker error';
  if(r.detected)return 'Already caught by existing tests';
  if(r.verified!==true)return 'Rejected before review — '+plainText(reasonText(r.reason),160);
  if(r.escalated===false)return 'Verified · nominated by the Reviewer';
  if(r.escalated===true)return 'Verified · held by the Reviewer';
  return 'Verified · no Reviewer verdict recorded';
}

function detail(r){
  const shown=plainText(r.assertion??r.proposal,300);
  if(r.verified===true)
    return codeBlock(shown,'Reviewer: '+(plainText(r.review,300)||'No rationale recorded'));
  return shown?codeBlock((r.detected?'':'Proposal: ')+shown):'';
}

export function appendix(results){
  const lines=['## Evidence',
    'Exit codes in order — original, mutant, original with test, mutant with test. Reviewer text is model output, shown as plain text.'];
  for (const r of tally(results).rows) {
    lines.push('### '+plainText(r.id??'Unnamed case',80),plainText(r.rule,300),
      Array.isArray(r.codes)&&r.codes.length?r.codes.join(' / '):'No exit codes recorded',
      outcome(r),detail(r));
  }
  return lines.filter(Boolean).join('\n\n')+'\n';
}

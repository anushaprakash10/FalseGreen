import { run } from './isolate.mjs';

export function experiment(source, tests, mutant, extra = '') {
  const {from,to}=mutant;
  if(!from || from===to || source.split(from).length !== 2) throw Error('Expected one unique mutation site');
  const changed = source.replace(from,()=>to);
  const expanded = tests+'\n'+extra+'\n';
  const baseline = run(source, tests);
  const survivor = run(changed, tests);
  const original = run(source, expanded);
  const mutated = run(changed, expanded);
  const location = 'check.mjs:'+(tests.split('\n').length+1);
  const verified = [baseline,survivor,original].every(r=>r.status===0)
    && mutated.status===1 && mutated.stderr.includes('AssertionError [ERR_ASSERTION]')
    && mutated.stderr.includes(location+':');
  return {baseline,survivor,original,mutated,verified};
}

// Only execute the trusted rule's assertion. Never evaluate arbitrary model text.
export function verifyProposal(source, tests, rule, proposal) {
  const normalize = text => text.trim().replace(/;$/, '').replaceAll("'", '"').split('"')
    .map((part,index)=>index%2?part:part.replaceAll(/[ \t]/g,'')).join('"');
  if (normalize(proposal) !== normalize(rule.expected)) {
    return {verified:false, reason:'Unexpected test, withheld'};
  }
  const result = experiment(source, tests, rule, rule.expected);
  return {...result, assertion:rule.expected};
}

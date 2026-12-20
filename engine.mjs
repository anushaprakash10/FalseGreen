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

import {compileProposal} from './literal.mjs';
export function verifyProposal(source,tests,item,proposal){
  let assertion;
  try {assertion=compileProposal(item,proposal);}
  catch {return {verified:false,reason:'invalid'};}
  const result=experiment(source,tests,item,assertion);
  let reason;
  if(result.original.status!==0)reason='Rejected by original — human review required';
  else if(result.mutated.status===0)reason='survivor';
  else if(!result.verified)reason='Unexpected execution failure';
  return {...result,assertion,reason};
}

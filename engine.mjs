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

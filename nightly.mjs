import {storage} from './state.mjs';
import {workflow} from './workflow.mjs';
import {inspect,review} from './agents.mjs';
import {repair} from './repair.mjs';
import {verifyProposal} from './engine.mjs';
import {run} from './isolate.mjs';
import {readFileSync} from 'node:fs';

function baseline({source,tests,from,to}) {
  if(source.split(from).length!==2) throw Error('Ambiguous mutation');
  const original=run(source,tests);
  const changed=run(source.replace(from,()=>to),tests);
  if(original.status!==0 || !(changed.status===0 || (changed.status===1 && changed.stderr.includes('ERR_ASSERTION')))) throw Error('Invalid baseline');
  return [0,changed.status];
}
export async function executeCase(dir,item,sonar,log) {
  const {id,rule,from,to,source,tests,file}=item;
  const {step}=storage(dir);
  const saved=name=>JSON.parse(readFileSync(dir+'/'+name+'.json','utf8'));
  const findings=sonar.issues.filter(i=>i.file===file).map(i=>i.rule);
  const base={id,rule,from,to,file,findings,verified:false};
  const stage=(name,fn)=>()=>step(name,async()=>{
    log('started',{id,stage:name});
    const value=await fn();
    log('done',{id,stage:name});
    return value;
  });
  const codes=await stage('baseline',()=>baseline(item))();
  if(codes[1]) return {...base,codes,detected:true,reason:'Already caught by existing tests'};
  const jobs={
    inspect:stage('inspect',()=>inspect(rule,findings)),
    repair:stage('repair',()=>repair(rule,saved('inspect'))),
    verify:stage('verify',()=>verifyProposal(source,tests,item,saved('repair'))),
    review:stage('review',()=>review(rule,saved('repair'),saved('verify').verified,saved('verify').reason))
  };
  const flow=await workflow(dir,jobs);
  if(flow.status!=='succeeded') throw Error('Omega failed');
  const result=saved('verify');
  const matrix=result.assertion?[result.baseline,result.survivor,result.original,result.mutated].map(r=>r.status):codes;
  return {...base,verified:result.verified,assertion:result.assertion,codes:matrix,
    reason:result.reason,review:saved('review')};
}

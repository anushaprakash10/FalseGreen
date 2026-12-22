import {discover} from './loop.mjs';
import {storage} from './state.mjs';
import {workflow} from './workflow.mjs';
import {inspect,review} from './agents.mjs';
import {repair} from './repair.mjs';
import {verifyProposal} from './engine.mjs';
import {run} from './isolate.mjs';
import {readFileSync} from 'node:fs';

export function baseline({source,tests,from,to}) {
  if(source.split(from).length!==2) throw Error('Ambiguous mutation');
  const original=run(source,tests);
  const changed=run(source.replace(from,()=>to),tests);
  if(original.status!==0 || !(changed.status===0 || (changed.status===1 && changed.stderr.includes('ERR_ASSERTION')))) throw Error('Invalid baseline');
  return [0,changed.status];
}
export function failureKind(error){
  if(error instanceof SyntaxError)return 'Malformed model response';
  if(error?.killed||error?.name==='TimeoutError')return 'Timeout';
  if(error?.code==='ECONNREFUSED'||error?.cause?.code==='ECONNREFUSED')return 'Connection refused';
  if(error?.name==='AbortError')return 'Request cancelled';
  if(error?.name==='ZodError')return 'Response schema mismatch';
  if(error?.cause?.code==='ECONNRESET')return 'Connection reset';
  if(error instanceof TypeError)return 'Type error';
  if(error instanceof RangeError)return 'Range error';
  return 'Worker error';
}
export async function safeReview(fn,id,log){
  try{return await fn();}
  catch(error){
    log('stage-error',{id,stage:'review',reason:failureKind(error)});
    return {escalated:true,review:'Reviewer unavailable. Inspect the saved proof manually.'};
  }
}
export async function executeCase(dir,item,sonar,log) {
  const {id,rule,from,to,source,tests,file}=item;
  const {step}=storage(dir);
  const saved=name=>JSON.parse(readFileSync(dir+'/'+name+'.json','utf8'));
  const findings=sonar.issues.filter(i=>i.file===file).map(i=>i.rule);
  const base={id,rule,from,to,file,findings,verified:false};
  const stage=(name,fn)=>()=>step(name,async()=>{
    log('started',{id,stage:name});
    const value=await Promise.resolve().then(fn).catch(error=>{
      log('stage-error',{id,stage:name,reason:failureKind(error)});
      throw Error('Stage failed: '+name);
    });
    log('done',{id,stage:name});
    return value;
  });
  const codes=await stage('baseline',()=>baseline(item))();
  if(codes[1]) return {...base,codes,detected:true,reason:'Already caught by existing tests'};
  const jobs={
    inspect:stage('inspect',()=>inspect(item,findings,log)),
    repair:stage('repair',()=>repair(item,saved('inspect'))),
    verify:stage('verify',()=>discover({
      id,step,log,
      repair:(feedback,used)=>feedback?repair(item,saved('inspect'),feedback,used):saved('repair'),
      verify:p=>verifyProposal(source,tests,item,p)
    })),
    review:stage('review',()=>safeReview(()=>review(rule,saved('verify').assertion,saved('verify').verified,saved('verify').reason,saved('verify').proposal),id,log))
  };
  const flow=await workflow(dir,jobs);
  if(flow.status!=='succeeded') throw Error('Omega failed');
  const result=saved('verify');
  const matrix=result.assertion?[result.baseline,result.survivor,result.original,result.mutated].map(r=>r.status):codes;
  return {...base,verified:result.verified,assertion:result.assertion,codes:matrix,
    reason:result.reason,proposal:result.proposal,attempts:result.attempts,...saved('review')};
}

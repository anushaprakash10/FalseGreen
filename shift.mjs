import {resolve} from 'node:path';
import {repair} from './repair.mjs';
import {report} from './handover.mjs';
import {run as evaluate} from './isolate.mjs';
import {storage} from './state.mjs';
import {workflow} from './workflow.mjs';
import {inspect,review} from './agents.mjs';
import {experiment} from './engine.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

process.env.TIRION_HOME=resolve('local');
const read=name=>readFileSync(name,'utf8');
const source=read('sample/checkout.mjs'), tests=read('sample/check.mjs');
const rules=JSON.parse(read('sample/rules.json'));
const key=createHash('sha256').update(JSON.stringify([source,tests,rules])).digest('hex').slice(0,12);
const folder='runs/'+key;
const selected=process.argv[2];
if(selected && !rules.some(r=>r.id===selected))throw Error('Choose delivery, promotion or returns');

const results=[];
for(const rule of rules) {
  if(selected && selected!==rule.id) continue;
  const dir=folder+'/'+rule.id;
  const {step,log}=storage(dir);
  const saved=name=>JSON.parse(read(dir+'/'+name+'.json'));
  const check=()=>step('verify',()=>{
    const proposal=saved('repair');
    if(proposal.replace(/\s/g,'')!==rule.expected.replace(/\s/g,'')) return {verified:false,reason:'Unexpected test, withheld'};
    const result=experiment(source,tests,rule,rule.expected);
    return {...result, assertion:rule.expected};
  });
  const jobs={
    baseline:()=>step('baseline',()=>{
      if(source.split(rule.from).length!==2) throw Error('Mutation anchor is ambiguous');
      const before=evaluate(source,tests);
      const after=evaluate(source.replace(rule.from,rule.to),tests);
      if(before.status!==0 || after.status!==0) throw Error('No passing baseline or no survivor');
      return {baseline:before.status,mutant:after.status};
    }),
    inspect:()=>step('inspect',()=>inspect(rule.rule)),
    repair:()=>step('repair',()=>repair(rule.rule,saved('inspect'))),
    verify:check,
    review:()=>step('review',()=>review(rule.rule,saved('repair'),saved('verify').verified))
  };
  console.log('Opening',dir);
  log('open',{id:rule.id});
  const run=await workflow(dir,jobs);
  if(run.status!=='succeeded') throw Error('Omega stopped: '+JSON.stringify(run.error??run.status));
  results.push({...saved('verify'),id:rule.id,review:saved('review')});
  console.log(rule.id,results.at(-1).verified);
}
const prefix=folder+'/'+(selected??'all');
writeFileSync(prefix+'.md',report(results));
writeFileSync(prefix+'.json',JSON.stringify(results,null,2));

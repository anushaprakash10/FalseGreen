import {checkPR} from './gatepr.mjs';
import {workflow} from './workflow.mjs';
import {storage} from './state.mjs';
import {mkdtempSync} from 'node:fs';
const number=Number(process.argv[2]);
if(!Number.isSafeInteger(number)||number<1)throw Error('Use npm run check-pr -- NUMBER');
storage('runs');
const dir=mkdtempSync('runs/pr-'+number+'-');
const {log}=storage(dir);
let decision;
const result=await workflow(dir,{gate:async()=>{
  log('checking',{number});
  decision=await checkPR(number);
  log('decision',decision);
  return decision;
}});
console.log(decision??{eligible:false,reason:'PR check unavailable'});
if(result.status!=='succeeded'||!decision?.eligible)process.exitCode=1;

import {tirionPath} from './paths.mjs';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {resolve} from 'node:path';
import {withSchema} from './relay.mjs';

function schema(fn){
  const types={refund:'boolean',postal:'boolean',displayUnits:'string'};
  const count=['postal','displayUnits'].includes(fn)?2:1;
  const type=['postal','minor'].includes(fn)?'string':'integer';
  const args={type:'array',minItems:count,maxItems:count,items:{type}};
  if(fn==='displayUnits'){
    delete args.items;
    args.prefixItems=[{type:'integer'},{type:'string'}];
  }
  return {type:'object',properties:{args,value:{type:types[fn]??'integer'}},required:['args','value'],additionalProperties:false};
}
export async function repair(item,suggestion,feedback=''){
  const prompt=`Design a new regression assertion for ${item.fn}. Return JSON only with args (array of function arguments) and value (expected literal for ORIGINAL). Choose inputs making mutant disagree. No code.
Contract: ${item.rule}
Original: ${item.source}
Mutation: replace ${item.from} with ${item.to}
Existing tests: ${item.tests}
Inspector strategy: ${suggestion}
${feedback} /no_think`;
  return withSchema(schema(item.fn),async port=>{
    const home=mkdtempSync(resolve('local/worker-'));
    try{
      mkdirSync(home+'/config');
      const config=readFileSync('local/config/user-settings.toml','utf8');
      writeFileSync(home+'/config/user-settings.toml',config.replace(':11434/',':'+port+'/'));
      const {stdout}=await promisify(execFile)(tirionPath(),[
        '--mode','ask','--deny-tool','*','--reasoning-effort','none','--prompt',prompt,
        '--format','result-json','--prompt-permission-mode','fail-on-ask'
      ],{timeout:180000,env:{...process.env,TIRION_HOME:home}});
      return JSON.parse(stdout).final_text.trim();
    }finally{rmSync(home,{recursive:true,force:true});}
  });
}

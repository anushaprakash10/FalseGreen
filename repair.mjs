import {tirionConfig} from './model.mjs';
import {tirionPath} from './paths.mjs';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdtempSync,mkdirSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {resolve} from 'node:path';
import {withSchema} from './relay.mjs';

import {named,normalize} from './named.mjs';
import {argumentsFor} from './focus-schema.mjs';

export function schema(item,used){
  const types={refund:'boolean',postal:'boolean',displayUnits:'string'};
  const specs=argumentsFor(item,used);
  const properties=Object.fromEntries(named(item.fn).map((name,i)=>[name,specs[i]]));
  properties.originalValue={type:types[item.fn]??'integer'};
  return {type:'object',properties,required:Object.keys(properties),additionalProperties:false};
}
export async function repair(item,suggestion,feedback='',used=new Set()){
  const format=schema(item,used);
  const prompt=`Create one new assertion for ${item.fn}. Output only JSON fields ${format.required.join(', ')}.
A BROKEN version replaced ${item.from} with ${item.to}. Choose input exposing that bug. Never use its output.
Inspector: ${suggestion}
${feedback}
Existing tests: ${item.tests}
CORRECT source: ${item.source}
Business contract: ${item.rule}
Choose arguments from ${JSON.stringify(format.properties)}. Calculate originalValue following only the CORRECT contract for your chosen arguments. /no_think`;
  return withSchema(format,async port=>{
    const home=mkdtempSync(resolve('local/worker-'));
    try{
      mkdirSync(home+'/config');
      const config=readFileSync('local/config/user-settings.toml','utf8');
      writeFileSync(home+'/config/user-settings.toml',tirionConfig(config,port));
      const {stdout}=await promisify(execFile)(tirionPath(),[
        '--mode','ask','--deny-tool','*','--reasoning-effort','none','--prompt',prompt,
        '--format','result-json','--prompt-permission-mode','fail-on-ask'
      ],{timeout:180000,env:{...process.env,TIRION_HOME:home}});
      return normalize(item.fn,JSON.parse(stdout).final_text);
    }finally{rmSync(home,{recursive:true,force:true});}
  });
}

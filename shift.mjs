import {localIdentity} from './model.mjs';
import {executeCase} from './nightly.mjs';
import {corpus} from './corpus.mjs';
import {selectCase} from './paths.mjs';
import {resolve} from 'node:path';
import {storage} from './state.mjs';
import {report} from './handover.mjs';
import {writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
process.env.TIRION_HOME=resolve('local');
const items=corpus().filter(i=>i.file==='sample/checkout.mjs');
const key=createHash('sha256').update(JSON.stringify([await localIdentity(),items])).digest('hex').slice(0,12);
const folder='runs/'+key;
const selected=selectCase(process.argv[2]);

const results=[];
for(const item of items){
  if(selected!=='all' && selected!==item.id)continue;
  const dir=folder+'/'+item.id;
  const result=await executeCase(dir,item,{issues:[]},storage(folder).log);
  console.log(item.id,result.reason??result.verified);
  results.push(result);
}
const prefix=folder+'/'+selected;
writeFileSync(prefix+'.md',report(results));
writeFileSync(prefix+'.json',JSON.stringify(results,null,2));

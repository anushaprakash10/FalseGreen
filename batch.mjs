import {recoverModel} from './outages.mjs';
import fs from 'node:fs';
import path from 'node:path';

export function save(file, value) {
  const tmp = file+'.tmp';
  fs.writeFileSync(tmp,JSON.stringify(value,null,2),{flush:true});
  fs.renameSync(tmp,file);
}

async function attempt(item,execute,log) {
  try {
    return await execute(item);
  } catch {
    log('retry',{id:item.id});
    try {
      return await execute(item);
    } catch {
      return {id:item.id,rule:item.rule,verified:false,reason:'Worker failed twice',failed:true};
    }
  }
}

export async function batch(items,dir,execute,log,stop=()=>false,recover=recoverModel) {
  const results=[];
  for (const item of items) {
    if (stop()) break;
    if(!/^[a-z0-9-]+$/i.test(item.id)) throw Error('Invalid experiment');
    const itemDir=path.join(dir,item.id);
    const resultPath=path.join(itemDir,'result.json');
    if (fs.existsSync(resultPath)) {
      results.push(JSON.parse(fs.readFileSync(resultPath,'utf8')));
      continue;
    }
    fs.mkdirSync(itemDir,{recursive:true});
    log('experiment',{id:item.id,rule:item.rule,file:item.file,from:item.from,to:item.to});
    let result=await attempt(item,execute,log);
    if(result.failed&&results.length>=2&&results.slice(-2).every(r=>r.failed)){
      log('recovery',{id:item.id});
      if(await recover(log))result=await attempt(item,execute,log);
      if(result.failed){
        log('paused',{id:item.id,reason:'Three consecutive failures'});
        break;
      }
    }
    save(resultPath,result);
    log('finished',{id:item.id,verified:result.verified,failed:Boolean(result.failed)});
    results.push(result);
  }
  return results;
}

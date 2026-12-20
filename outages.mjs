import {setTimeout as sleep} from 'node:timers/promises';
async function retry(read,log,wait,service){
  const delays=[0,2000,8000,30000,90000];
  if(service==='Ollama') delays.push(...Array(18).fill(60000));
  for(const delay of delays){
    if(delay){
      log('backoff',{service,delay});
      await wait(delay);
    }
    try{
      const status=await read();
      if(status)return status;
    }catch{log('unavailable',{service});}
  }
  return false;
}
export async function retryGate(read,log,wait=sleep){
  return await retry(read,log,wait,'SonarQube')||{eligible:false,gate:'UNAVAILABLE'};
}
export function recoverModel(log,wait=sleep,request=fetch){
  return retry(async()=>{
    const r=await request('http://127.0.0.1:11434/api/tags',{signal:AbortSignal.timeout(5000)});
    return r.ok&&(await r.json()).models.some(m=>m.name==='qwen3:4b');
  },log,wait,'Ollama');
}

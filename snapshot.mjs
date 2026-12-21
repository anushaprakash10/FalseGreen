import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';

const read = file=>JSON.parse(readFileSync(file,'utf8'));
export function snapshot(current='runs/current.json') {
  const archived=!existsSync(current);
  const folder=archived?'shift-145f07d':read(current).folder;
  if(!/^[a-z0-9-]+$/.test(folder)) throw Error('Invalid run');
  const dir=join('runs',folder);
  const manifest=read(join(dir,'manifest.json'));
  const eventsPath=join(dir,'events.jsonl');
  const lines=existsSync(eventsPath)?readFileSync(eventsPath,'utf8').split('\n'):[];
  const events=lines.slice(0,-1).filter(Boolean).map(line=>JSON.parse(line));
  if(archived)return {manifest:{...manifest,archived:true},events,results:read(join(dir,'results.json'))};
  const results=[];
  for (const id of manifest.ids) {
    if (!/^[a-z0-9-]+$/i.test(id)) throw Error('Bad experiment ID');
    const resultPath=join(dir,id,'result.json');
    if (existsSync(resultPath)) results.push(read(resultPath));
  }
  if(!manifest.ended) {
    try { process.kill(read('runs/worker.pid'),0); }
    catch {manifest.status='interrupted';}
  }
  const experiment=events.findLast(e=>e.event==='experiment');
  const active=experiment?.id;
  const pending=manifest.ids.filter(id=>id===active&&!results.some(r=>r.id===id));
  for(const result of [...results,...pending.map(id=>({...experiment,id,pending:true,interrupted:manifest.status==='interrupted'}))]){
    const file=join(dir,result.id,'repair.json');
    if(existsSync(file)){
      const draft=read(file);
      result.proposal??=(draft.proposal??draft).slice(0,500);
    }
    if(result.pending)results.push(result);
  }
  return {manifest,events,results};
}

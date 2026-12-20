import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';

const read = file=>JSON.parse(readFileSync(file,'utf8'));
export function snapshot() {
  const current='runs/current.json';
  if (!existsSync(current)) return {manifest:null,events:[],results:[]};
  const {folder}=read(current);
  if(!/^[a-z0-9-]+$/.test(folder)) throw Error('Invalid run');
  const dir=join('runs',folder);
  const manifest=read(join(dir,'manifest.json'));
  const eventsPath=join(dir,'events.jsonl');
  const lines=existsSync(eventsPath)?readFileSync(eventsPath,'utf8').split('\n'):[];
  const events=lines.slice(0,-1).filter(Boolean).map(line=>JSON.parse(line));
  const results=[];
  for (const id of manifest.ids) {
    if (!/^[a-z0-9-]+$/i.test(id)) throw Error('Bad experiment ID');
    const resultPath=join(dir,id,'result.json');
    if (existsSync(resultPath)) results.push(read(resultPath));
  }
  return {manifest,events,results};
}

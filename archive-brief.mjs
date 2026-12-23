import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {historyRows} from './dashboard/history.js';
import {tally} from './dashboard/handoff.js';
import {morningPage} from './brief.mjs';

// The second archive preserved the published evidence appendix instead of results.json.
function archivedCase(text,experiments){
  const [id,rule,exits,outcome,details='']=text.trim().split('\n\n');
  const experiment=experiments.get(id);
  if(!experiment || experiment.rule!==rule)throw Error('Unmatched experiment '+id);
  const [line,review]=details.split('\n    Reviewer: ');
  const verified=outcome==='Verified · nominated by the Reviewer';
  return {...experiment,verified,escalated:false,review,
    assertion:verified?line.trim():undefined,proposal:line.trim().replace(/^Proposal: /,''),
    codes:exits.includes('/')?exits.split(' / ').map(Number):[],
    failed:outcome==='Worker error',detected:outcome.startsWith('Already caught'),
    reason:outcome.replace('Rejected before review — ','')};
}
export function archive(index){
  const replay=historyRows[index];
  const folder='shift-'+replay.revision.slice(0,7);
  const read=name=>readFileSync('runs/'+folder+'/'+name,'utf8');
  const manifest=JSON.parse(read('manifest.json'));
  const raw=read('events.jsonl');
  const events=raw.trim().split('\n').map(line=>JSON.parse(line));
  const experiments=new Map(events.filter(e=>e.event==='experiment').map(e=>[e.id,e]));
  const results=index===0?JSON.parse(read('results.json')):
    read('evidence.md').split('\n### ').slice(1).map(text=>archivedCase(text,experiments));
  const t=tally(results);
  if(manifest.revision!==replay.revision || t.settled!==replay.count ||
    t.unique!==manifest.reviewable || t.verified!==manifest.verified ||
    t.failed.length!==manifest.failed || t.detected.length!==replay.before)
    throw Error('Archive mismatch '+folder+' '+[t.settled,t.unique,t.verified,t.failed.length,t.detected.length]);
  return {manifest,events,results,archive:{index,folder,replay,hash:createHash('sha256').update(raw).digest('hex')}};
}
if(import.meta.main){
  const dir='runs/brief-site';
  const pages=[archive(0),archive(1)].map(data=>morningPage(data));
  mkdirSync(dir,{recursive:true});
  writeFileSync(dir+'/index.html',pages[0]);
  writeFileSync(dir+'/second.html',pages[1]);
}

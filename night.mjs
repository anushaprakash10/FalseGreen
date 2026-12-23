import {morningPage} from './brief.mjs';
import {checkResume} from './model.mjs';
import {retryGate,recoverModel} from './outages.mjs';
import {buildPatch} from './patch.mjs';
import {readFileSync,unlinkSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {batch,save} from './batch.mjs';
import {preflight,git} from './checks.mjs';
import {storage} from './state.mjs';
import {prioritize} from './schedule.mjs';
import {executeCase} from './nightly.mjs';
import {quality} from './sonar.mjs';
import {finish} from './finish.mjs';
import {corpus} from './corpus.mjs';
import {report,appendix} from './dashboard/report.js';

process.env.TIRION_HOME=resolve('local');
const read=file=>JSON.parse(readFileSync(file,'utf8'));
const current='runs/current.json';
const lock='runs/worker.pid';
function acquire(){
  mkdirSync('runs',{recursive:true});
  try {writeFileSync(lock,String(process.pid),{flag:'wx'});}
  catch(error){
    if(error.code!=='EEXIST') throw error;
    try {process.kill(Number(read(lock)),0);}
    catch(e){
      if(e.code!=='ESRCH') throw e;
      unlinkSync(lock);
      return acquire();
    }
    throw Error('A worker is running');
  }
}
async function runBatch(dir,manifest,items,log) {
  const execute=item=>executeCase(dir+'/'+item.id,item,manifest.sonar,log);
  const results=await batch(items,dir,execute,log,()=>
    manifest.mode==='overnight' && Date.now()-Date.parse(manifest.start)>=22500000, logger=>recoverModel(logger,undefined,fetch,manifest));
  const ended=new Date().toISOString();
  const latest=await retryGate(()=>quality(manifest.revision),log);
  if(git('rev-parse','HEAD')!==manifest.revision || git('status','--porcelain')) latest.eligible=false;
  const events=readFileSync(dir+'/events.jsonl','utf8').trim().split('\n').map(line=>JSON.parse(line));
  const updated=finish(manifest,results,latest,ended,events);
  if(events.findLast(e=>['paused','finished'].includes(e.event))?.event==='paused'){
    updated.status='partial';
    updated.timeMet=false;
    updated.reviewable=0;
  }
  if(updated.reviewable){
    const patch=buildPatch(results,items);
    if(patch){
      writeFileSync(dir+'/proposals.patch',patch);
      updated.patch=true;
      log('patch',{count:updated.reviewable});
    }
  }
  writeFileSync(dir+'/evidence.md',appendix(results));
  writeFileSync(dir+'/morning.md',report(updated,results,events));
  save(dir+'/manifest.json',updated);
  log(updated.status,{count:results.length,gate:latest.gate,reviewable:updated.reviewable,timeMet:updated.timeMet});
  try {
    const records=readFileSync(dir+'/events.jsonl','utf8').trim().split('\n').map(line=>JSON.parse(line));
    writeFileSync(dir+'/morning.html',morningPage({manifest:updated,events:records,results}));
  } catch(error) {
    console.warn('HTML brief unavailable. See morning.md.',error.message);
  }
  console.log(dir+'/morning.md',updated.verified,'verified',updated.reviewable,'reviewable');
  if(updated.failed || !latest.eligible || (manifest.mode==='overnight'&&!updated.timeMet)) process.exitCode=1;
}
async function start(mode) {
  const resume=mode==='resume';
  const folder=resume?read(current).folder:mode+'-'+Date.now();
  if(!/^(rehearsal|overnight)-\d+$/.test(folder)) throw Error('Invalid mode');
  const dir='runs/'+folder;
  const file=dir+'/manifest.json';
  const check=await preflight(folder.startsWith('overnight'));
  const followUp=mode==='overnight' && process.argv[3]==='--unseen-first';
  const previous=followUp?read('runs/shift-145f07d/results.json'):[];
  const all=prioritize(corpus(),check.sonar,new Set(previous.map(row=>row.id)));
  const ids=all.map(i=>i.id).filter(id=>mode==='overnight'||['returns','delivery','promotion','refund-zero','rounding','early-discount','postal-AD-reject','postal-AU-accept','currency-AED','format-USD-negative','format-EUR-zero','format-JPY-single','format-USD-carry','format-JPY-grouping','format-KWD-zeros'].includes(id));
  const manifest=resume?read(file):{...check,ids,mode,followUp,start:new Date().toISOString(),status:'running',restarts:0};
  if(resume){
    checkResume(manifest,check);
    if(manifest.status==='complete'||manifest.revision!==check.revision||check.dirty||manifest.dirty) throw Error('Resume requires unfinished run on identical clean commit');
    manifest.restarts++;
    manifest.status='running';
    delete manifest.ended;
  }
  const {log}=storage(dir);
  save(file,manifest);
  save(current,{folder});
  log(resume?'resume':'open',{model:check.model,modelDigest:check.modelDigest,mode:manifest.mode,revision:check.revision,gate:check.sonar.gate,issues:check.sonar.issues.length});
  console.log(dir,manifest.ids.length,'experiments');
  const queue=manifest.ids.map(id=>all.find(item=>item.id===id));
  await runBatch(dir,manifest,queue,log);
}
const mode=process.argv[2];
if(mode==='preflight') console.log(await preflight());
else {
  acquire();
  try {await start(mode);} finally {unlinkSync(lock);}
}

import {execFileSync} from 'node:child_process';
import {tirionPath} from './paths.mjs';
import {quality} from './sonar.mjs';
export const git=(...args)=>execFileSync('/usr/bin/git',args,{encoding:'utf8'}).trim();
export async function preflight(strict=true) {
  const revision=git('rev-parse','HEAD');
  const dirty=Boolean(git('status','--porcelain'));
  if(strict && dirty) throw Error('Commit changes before overnight');
  tirionPath();
  const response=await fetch('http://127.0.0.1:11434/api/tags',{signal:AbortSignal.timeout(5000)});
  if(!response.ok || !(await response.json()).models.some(m=>m.name==='qwen3:4b')) throw Error('Start local Qwen3 4B');
  const sonar=await quality(revision);
  if(dirty) sonar.eligible=false;
  if(strict && !sonar.eligible) throw Error('Need matching green main analysis');
  return {revision,dirty,sonar};
}

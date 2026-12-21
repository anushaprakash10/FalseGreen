import {localIdentity} from './model.mjs';
import {execFileSync} from 'node:child_process';
import {tirionPath} from './paths.mjs';
import {quality} from './sonar.mjs';
export const git=(...args)=>execFileSync('/usr/bin/git',args,{encoding:'utf8'}).trim();
export async function preflight(strict=true) {
  const revision=git('rev-parse','HEAD');
  const dirty=Boolean(git('status','--porcelain'));
  if(strict && dirty) throw Error('Commit changes before overnight');
  tirionPath();
  const identity=await localIdentity();
  const sonar=await quality(revision);
  if(dirty) sonar.eligible=false;
  if(strict && !sonar.eligible) throw Error('Need matching green main analysis');
  return {...identity,revision,dirty,sonar};
}

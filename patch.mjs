import {proposals} from './proposals.mjs';
import {run} from './isolate.mjs';
import {readFileSync} from 'node:fs';

export function buildPatch(results,items){
  const files=proposals(results,items);
  const chunks=[];
  for(const [file,lines] of files){
    const original=readFileSync(file,'utf8');
    const sample=items.find(i=>i.tests===original);
    if(!sample||!original.endsWith('\n'))throw Error('Test file changed since verification');
    const added=lines.join('\n')+'\n';
    if(run(sample.source,original+added).status!==0)throw Error('Combined suite failed on original');
    const body=original.slice(0,-1).split('\n');
    const start=body.length-2;
    chunks.push('--- a/'+file,'+++ b/'+file,
      '@@ -'+start+',3 +'+start+','+(3+lines.length)+' @@',
      ...body.slice(-3).map(line=>' '+line),...lines.map(line=>'+'+line));
  }
  return chunks.length?chunks.join('\n')+'\n':'';
}

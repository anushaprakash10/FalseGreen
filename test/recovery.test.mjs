import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';

test('SIGKILL during second Omega task preserves first task across processes',t=>{
 const dir=mkdtempSync(join(tmpdir(),'fg-resume-'));
 t.after(()=>rmSync(dir,{recursive:true,force:true}));
 const code=`
 import {workflow} from './workflow.mjs';
 import {appendFileSync} from 'node:fs';
 const dir=process.argv[1];
 function record(s){appendFileSync(dir+'/trace',s);return s}
 const run=await workflow(dir,{
   alpha:()=>record('A'),
   beta:()=>{if(process.argv[2]==='kill') process.kill(process.pid,'SIGKILL');return record('B')}
 });
 if(run.status!=='succeeded')process.exitCode=1;`;
 const run=mode=>spawnSync(process.execPath,['--input-type=module','-e',code,dir,mode],{timeout:15000,encoding:'utf8'});
 assert.equal(run('kill').signal,'SIGKILL');
 assert.equal(readFileSync(dir+'/trace','utf8'),'A');
 const resumed=run('resume');
 assert.equal(resumed.status,0,resumed.stderr);
 assert.equal(readFileSync(dir+'/trace','utf8'),'AB');
});

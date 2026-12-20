import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {storage} from '../state.mjs';

test('reopen retains finished work and retries failed work only',async t=>{
 const dir=mkdtempSync(join(tmpdir(),'fg-test-'));
 t.after(()=>rmSync(dir,{recursive:true,force:true}));
 const a=storage(dir);
 let calls=0;
 await a.step('saved',()=>++calls);
 await assert.rejects(a.step('failed',()=>{ throw new Error('interrupted') }));
 const b=storage(dir);
 assert.equal(await b.step('saved',()=>++calls),1);
 assert.equal(await b.step('failed',()=>++calls),2);
 await assert.rejects(b.step('../bad',()=>0));
});

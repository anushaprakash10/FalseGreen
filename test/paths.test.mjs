import {test} from 'node:test';
import assert from 'node:assert/strict';
import {selectCase} from '../paths.mjs';
test('CLI only accepts documented sample labels',()=>{
  for(const name of ['delivery','promotion','returns'])assert.equal(selectCase(name),name);
  assert.equal(selectCase(undefined),'all');
  for(const invalid of ['../outside','/tmp/x','', 'delivery/../secret','__proto__','all'])assert.throws(()=>selectCase(invalid));
});

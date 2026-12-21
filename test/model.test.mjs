import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {selectModel,model,installedModel,tirionConfig,checkResume,localIdentity} from '../model.mjs';
import {withSchema} from '../relay.mjs';

const digest='a'.repeat(64);
const other=model==='qwen3:4b'?'qwen3:8b':'qwen3:4b';
const template=readFileSync('local/config/user-settings.toml','utf8');
test('allow only the two local tags',()=>{
  assert.equal(selectModel(),'qwen3:4b');
  assert.equal(selectModel(other),other);
  for(const value of ['',null,'qwen3','qwen3:8b-cloud'])assert.throws(()=>selectModel(value));
});
test('render only an unambiguous local Tirion template',()=>{
  const rendered=tirionConfig(template,12345);
  assert.ok(rendered.includes('base_model = "'+model+'"'));
  assert.ok(rendered.includes('http://127.0.0.1:12345/api'));
  for(const invalid of [template+template,template.replace('11434','1'),template.replace('4b','8b')]){
    assert.throws(()=>tirionConfig(invalid,12345));
  }
});
test('require the selected digest on readiness and restart',async()=>{
  const tags={models:[{name:other,digest},{name:model,digest}]};
  const saved=await localIdentity(()=>Response.json(tags));
  assert.deepEqual(saved,{model,modelDigest:digest});
  checkResume(saved,saved);
  for(const incorrect of [{},{...saved,model:other},{...saved,modelDigest:'b'.repeat(64)}]){
    assert.throws(()=>checkResume(incorrect,saved));
  }
  assert.throws(()=>installedModel({models:[tags.models[0]]}));
  assert.throws(()=>installedModel({models:[{name:model,digest:'abc'}]}));
  await assert.rejects(localIdentity(()=>new Response(null,{status:503})));
});
test('block Tirion model mismatch before forwarding',async()=>{
  await withSchema({},async port=>{
    const response=await fetch('http://127.0.0.1:'+port+'/api/chat',{method:'POST',body:JSON.stringify({model:other})});
    assert.equal(response.status,400);
  },()=>assert.fail());
});

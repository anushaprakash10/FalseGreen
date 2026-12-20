import test from 'node:test';
import assert from 'node:assert/strict';
import {quality} from '../sonar.mjs';
import {prioritize,decision} from '../schedule.mjs';

const mock=async(url,opts)=>{
  assert.equal(opts.redirect,'error');
  const path=new URL(url);
  assert.equal(path.origin,'https://sonarcloud.io');
  const data={
    '/api/project_analyses/search':{analyses:[{key:'A',revision:'current'}]},
    '/api/qualitygates/project_status':{projectStatus:{status:'OK'}},
    '/api/issues/search':{issues:[{component:'repo:sample/money.mjs',rule:'example',line:5}]}
  };
  if(path.pathname.includes('qualitygates'))assert.equal(path.searchParams.get('analysisId'),'A');
  return Response.json(data[path.pathname]);
};
test('cloud scan prioritizes affected files without approving new proposals',async()=>{
 const s=await quality('current',mock);
 assert.equal(s.eligible,true);
 assert.equal(prioritize([{file:'other'},{file:'sample/money.mjs'}],s)[0].file,'sample/money.mjs');
 assert.equal(decision({verified:true},s,s),'review');
 assert.equal(decision({verified:false},s,s),'held');
});
test('previous green analysis or missing results fail closed',async()=>{
 const stale=await quality('newer',mock);
 assert.equal(stale.eligible,false);
 assert.equal(decision({verified:true},stale,stale),'held');
 await assert.rejects(quality('x',async()=>Response.json({analyses:[]})));
 await assert.rejects(quality('x',async()=>new Response(null,{status:503})));
});

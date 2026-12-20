import {verifyProposal} from './engine.mjs';
const targets=new Map([
  ['sample/checkout.mjs','sample/check.mjs'],
  ['sample/postal.mjs','sample/postal-check.mjs'],
  ['sample/money.mjs','sample/money-check.mjs']
]);
export function proposals(results,items){
  const testMap=new Map();
  const byId=new Map(items.map(item=>[item.id,item]));
  for(const result of results){
    const item=byId.get(result.id);
    const file=targets.get(item?.file);
    if(!file||result.verified!==true||result.escalated!==false||
      JSON.stringify(result.codes)!=='[0,0,0,1]')continue;
    const proof=verifyProposal(item.source,item.tests,item,result.proposal);
    if(!proof.verified||proof.assertion!==result.assertion)continue;
    const lines=testMap.get(file)??[];
    if(!lines.includes(proof.assertion)&&!item.tests.includes(proof.assertion))lines.push(proof.assertion);
    if(lines.length)testMap.set(file,lines);
  }
  return testMap;
}

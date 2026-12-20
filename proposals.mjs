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
    if(!file||result.verified!==true||result.assertion!==item.expected||
      JSON.stringify(result.codes)!=='[0,0,0,1]')continue;
    const lines=testMap.get(file)??[];
    if(!lines.includes(item.expected)&&!item.tests.includes(item.expected))lines.push(item.expected);
    if(lines.length)testMap.set(file,lines);
  }
  return testMap;
}

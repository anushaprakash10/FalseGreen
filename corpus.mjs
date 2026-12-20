import {readFileSync} from 'node:fs';
import {postalRules} from './postal.mjs';
import {currencyRules} from './currency.mjs';
const read=name=>readFileSync('sample/'+name,'utf8');

export function corpus() {
  const fixtures=JSON.parse(read('examples.json'));
  const checkout=JSON.parse(read('rules.json'));
  const money=read('money.mjs');
  const codes=[...money.matchAll(/"([A-Z]{3})":/g)].map(match=>match[1]);
  const groups=[
    [checkout,'checkout.mjs','check.mjs'],
    [postalRules(fixtures),'postal.mjs','postal-check.mjs'],
    [currencyRules(codes),'money.mjs','money-check.mjs']
  ];
  return groups.flatMap(([rules,file,check])=>{
    const source=read(file),tests=read(check);
    return rules.map(rule=>({...rule,file:'sample/'+file,source,tests}));
  });
}

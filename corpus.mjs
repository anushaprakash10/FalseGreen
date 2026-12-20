import {currencies} from './sample/money.mjs';
import {readFileSync} from 'node:fs';
import {postalRules} from './postal.mjs';
import {currencyRules} from './currency.mjs';
const read=name=>readFileSync('sample/'+name,'utf8');

export function corpus() {
  const fixtures=JSON.parse(read('examples.json'));
  const checkout=JSON.parse(read('rules.json'));
  const groups=[
    [checkout,'checkout.mjs','check.mjs'],
    [postalRules(fixtures),'postal.mjs','postal-check.mjs'],
    [currencyRules(currencies),'money.mjs','money-check.mjs']
  ];
  return groups.flatMap(([rules,file,check])=>{
    const source=read(file),tests=read(check);
    return rules.map(rule=>({...rule,file:'sample/'+file,source,tests}));
  });
}

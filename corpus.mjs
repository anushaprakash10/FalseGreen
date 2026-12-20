import {formattingRules} from './formatting.mjs';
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
    [currencyRules(currencies),'money.mjs','money-check.mjs'],
    [formattingRules(currencies),'money.mjs','money-check.mjs']
  ];
  const suites=groups.map(([rules,file,check])=>{
    const source=read(file),tests=read(check);
    return rules.map(rule=>({...rule,fn:rule.rule.split("(")[0],file:'sample/'+file,source,tests}));
  });
  // Rotate contracts within the same Sonar priority for broader overnight coverage.
  const queue=[];
  for(let i=0;i<Math.max(...suites.map(s=>s.length));i++){
    for(const suite of suites)if(suite[i])queue.push(suite[i]);
  }
  return queue;
}

import {neighborhood} from './neighborhoods.mjs';

export function argumentsFor(item, used) {
  if (item.fn === 'minor' || item.fn === 'displayUnits') {
    const code=item.to.match(/"([A-Z]{3})"/)[1];
    const currency={type:'string',enum:[code]};
    if(item.fn==='minor')return [currency];
    const {anchor}=item;
    const domain=anchor===undefined?[-100,-1,0,1,100]:[anchor,anchor-1,anchor+1];
    const validValues = domain.filter(v => !used.has(v));
    return [{type:'integer',enum:validValues},currency];
  }
  if (item.fn === 'postal') {
    const country=item.to.match(/'([A-Z]{2})'/)[1];
    const choices=item.examples.filter(value=>!used.has(value));
    const postalCode=choices.length?{type:'string',enum:choices}:{type:'string'};
    return [{type:'string',enum:[country]},postalCode];
  }
  return [{type:'integer',enum:neighborhood(item,used)}];
}

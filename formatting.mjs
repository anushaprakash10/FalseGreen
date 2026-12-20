import {reserveVariants} from './reserve.mjs';
const variants=[
  ['negative',-125,'amount < 0','(Math.abs(amount)/10**minor(code)).toFixed(minor(code))'],
  ['zero',0,'amount === 0','""'],
  ['single',1,'amount === 1','(0).toFixed(minor(code))']
];
export function formattingRules(codes) {
  const from='return (amount/10**minor(code)).toFixed(minor(code));';
  const reserve=[];
  const core=codes.flatMap(code=>{
    const digits=new Intl.NumberFormat('en',{style:'currency',currency:code}).resolvedOptions().maximumFractionDigits;
    const build=([kind,anchor,condition,wrong],extra)=>{
      return {
        id:`format-${code}-${kind}`,
        from,
        ...(extra?{anchor}:{}),
        to:`if (code === "${code}" && ${condition}) return ${wrong};\n  ${from}`,
        rule:`displayUnits(amount,code) formats signed integer minor units as text with ${digits} decimal places for ${code}, retaining trailing zeros without grouping separators.`
      };
    };
    reserve.push(...reserveVariants(digits).map(v=>build(v,true)));
    return variants.map(v=>build(v,false));
  });
  return core.concat(reserve);
}

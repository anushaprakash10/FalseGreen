const variants=[
  ['negative',-125,'amount < 0','(Math.abs(amount)/10**minor(code)).toFixed(minor(code))'],
  ['zero',0,'amount === 0','""'],
  ['single',1,'amount === 1','(0).toFixed(minor(code))']
];
export function formattingRules(codes) {
  const from='return (amount/10**minor(code)).toFixed(minor(code));';
  return codes.flatMap(code=>{
    const digits=new Intl.NumberFormat('en',{style:'currency',currency:code}).resolvedOptions().maximumFractionDigits;
    return variants.map(([kind,,condition,wrong])=>{
      return {
        id:`format-${code}-${kind}`,
        from,
        to:`if (code === "${code}" && ${condition}) return ${wrong};\n  ${from}`,
        rule:`displayUnits(amount,code) formats signed integer minor units as text with ${digits} decimal places for ${code}, retaining trailing zeros.`
      };
    });
  });
}

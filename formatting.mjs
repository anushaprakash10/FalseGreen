// Use integer text for the oracle so it doesn't repeat displayUnits' float math.
function reference(amount,digits){
  const s=String(Math.abs(amount)).padStart(digits+1,'0');
  const sign=amount<0?'-':'';
  return sign+(digits?s.slice(0,-digits)+'.'+s.slice(-digits):s);
}
const variants=[
  ['negative',-125,'amount < 0','(Math.abs(amount)/10**minor(code)).toFixed(minor(code))'],
  ['zero',0,'amount === 0','""'],
  ['single',1,'amount === 1','(0).toFixed(minor(code))']
];
export function formattingRules(codes) {
  const from='return (amount/10**minor(code)).toFixed(minor(code));';
  return codes.flatMap(code=>{
    const digits=new Intl.NumberFormat('en',{style:'currency',currency:code}).resolvedOptions().maximumFractionDigits;
    return variants.map(([kind,amount,condition,wrong])=>{
      const call=`displayUnits(${amount}, "${code}")`;
      const value=JSON.stringify(reference(amount,digits));
      return {
        id:`format-${code}-${kind}`,
        from,
        to:`if (code === "${code}" && ${condition}) return ${wrong};\n  ${from}`,
        rule:`${call} must return the exact string ${value} for this ${code} amount.`,
        expected:`assert.equal(${call}, ${value});`
      };
    });
  });
}

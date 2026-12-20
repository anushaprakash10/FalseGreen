// Extra fault families for the fixed-point display contract, after the core queue.
export function reserveVariants(digits) {
  const scale=10**digits;
  const variants=[
    ['grouping',1000*scale,'amount >= '+1000*scale,
      '(amount/10**minor(code)).toLocaleString("en-US",{minimumFractionDigits:minor(code)})'],
    ['refund',-1,'amount === -1','(Math.abs(amount)/10**minor(code)).toFixed(minor(code))'],
    ['carry',99,'amount % 100 === 99','((amount+1)/10**minor(code)).toFixed(minor(code))'],
    ['divisor',-101,'amount < -100','(amount/10**(minor(code)+1)).toFixed(minor(code))'],
    ['scale',5000,'amount >= 5000','(amount*10/10**minor(code)).toFixed(minor(code))']
  ];
  if(digits>0)variants.push(
    ['zeros',10,'amount > 0 && amount % 10 === 0','String(amount/10**minor(code))'],
    ['truncate',10001,'amount > 10000','Math.floor(amount/10**minor(code)).toFixed(minor(code))']
  );
  return variants;
}

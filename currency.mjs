export function currencyRules(codes) {
  return codes.map(code => {
    const options = new Intl.NumberFormat('en', {style:'currency',currency:code}).resolvedOptions();
    const digits=options.maximumFractionDigits;
    return {
      id:'currency-'+code,
      rule:`minor(code) counts decimal places for ${code}. Find ${code} in the original groups table. Return its numeric group key, not a multiplier.`,
      from:'return precision[code];',
      to:`return code === "${code}" ? ${digits+1} : precision[code];`
    };
  });
}

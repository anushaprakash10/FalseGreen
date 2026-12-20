export function currencyRules(codes) {
  return codes.map(code => {
    const options = new Intl.NumberFormat('en', {style:'currency',currency:code}).resolvedOptions();
    const digits=options.maximumFractionDigits;
    return {
      id:'currency-'+code,
      rule:`minor(code) reads the precision group for ${code}.`,
      from:'return precision[code];',
      to:`return code === "${code}" ? ${digits+1} : precision[code];`
    };
  });
}

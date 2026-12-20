export function currencyRules(codes) {
  return codes.map(code => {
    const options = new Intl.NumberFormat('en', {style:'currency',currency:code}).resolvedOptions();
    const digits=options.maximumFractionDigits;
    return {
      id:'currency-'+code,
      rule:`minor("${code}") must return ${digits} minor unit digits for ${code}.`,
      from:`"${code}": ${digits}`,
      to:`"${code}": ${digits+1}`,
      expected:`assert.equal(minor("${code}"), ${digits});`
    };
  });
}

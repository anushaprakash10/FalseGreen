export function postalRules(fixtures) {
  return fixtures.flatMap(({locale,valid,invalid}) =>
    [true,false].map(accept => {
      const id = `postal-${locale}-${accept?'accept':'reject'}`;
      const from = 'return postalCode.default(code,destinations[country]);';
      const to = `return country === '${locale}' ? ${!accept} : postalCode.default(code,destinations[country]);`;
      const call = `postal("${locale}", ${JSON.stringify(accept?valid:invalid)})`;
      return {id,from,to,rule:`${call} must return ${accept} for this address.`,expected:`assert.equal(${call}, ${accept});`};
    }));
}

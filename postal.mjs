export function postalRules(fixtures) {
  return fixtures.flatMap(({locale,valid,invalid}) =>
    [true,false].map(accept => {
      const id = `postal-${locale}-${accept?'accept':'reject'}`;
      const from = 'return postalCode.default(code,destinations[country]);';
      const to = `return country === '${locale}' ? ${!accept} : postalCode.default(code,destinations[country]);`;
      return {id,from,to,rule:`postal(country,code) validates local postal format for ${locale}. Compare ${JSON.stringify([invalid,valid].sort())} preserving spaces.`};
    }));
}

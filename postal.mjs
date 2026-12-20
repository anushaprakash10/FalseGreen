export function postalRules(fixtures) {
  return fixtures.flatMap(({locale,valid,invalid}) =>
    [true,false].map(accept => {
      const id = `postal-${locale}-${accept?'accept':'reject'}`;
      const from = 'return postalCode.default(code,destinations[country]);';
      const to = `return country === '${locale}' ? ${!accept} : postalCode.default(code,destinations[country]);`;
      return {id,from,to,examples:ordered(invalid,valid),rule:`postal(country,code) validates local postal format for ${locale}. Compare ${JSON.stringify(ordered(invalid,valid))} preserving spaces.`};
    }));
}
export function ordered(invalid, valid) {
  return [invalid, valid].sort((a, b) => a.localeCompare(b, 'en'));
}

const fields={
  shipping:['subtotal'],discount:['subtotal'],refund:['days'],
  postal:['country','postalCode'],minor:['currency'],displayUnits:['amount','currency']
};
export function named(fn) {
  return fields[fn];
}

export function normalize(fn, text) {
  try {
    const parsed = JSON.parse(text);
    const keys = named(fn);
    if(Object.keys(parsed).length!==keys.length+1||!Object.hasOwn(parsed,'originalValue')||
      !keys.every(key=>Object.hasOwn(parsed,key)))return '';
    return JSON.stringify({args:keys.map(key=>parsed[key]),value:parsed.originalValue});
  } catch {
    return '';
  }
}

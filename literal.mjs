const integer=n=>Number.isSafeInteger(n)&&Math.abs(n)<=1e8;
const natural=n=>integer(n)&&n>=0;
const short=s=>typeof s==='string'&&/^[ -~]{1,64}$/.test(s);
const currency=s=>short(s)&&/^[A-Z]{3}$/.test(s);
const boolean=b=>typeof b==='boolean';
const contracts={
  shipping:[[natural],natural],discount:[[natural],natural],refund:[[natural],boolean],
  minor:[[currency],natural],displayUnits:[[integer,currency],short],
  postal:[[s=>short(s)&&/^[A-Z]{2}$/.test(s),short],boolean]
};
export function compileProposal({fn},text){
  if(typeof text!=='string'||text.length>512||!Object.hasOwn(contracts,fn))throw Error('Unknown proposal');
  const data=JSON.parse(text);
  const {args,value}=data;
  const [types,valid]=contracts[fn];
  if(Object.keys(data).length!==2||!Array.isArray(args)||args.length!==types.length||
    !types.every((check,i)=>check(args[i]))||!valid(value))throw Error('Invalid literals');
  return 'assert.equal('+fn+'('+args.map(a=>JSON.stringify(a)).join(', ')+'), '+JSON.stringify(value)+');';
}

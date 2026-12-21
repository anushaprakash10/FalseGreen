import {detected} from './detect.mjs';

export function measure(items, run) {
  const checked = new Set();
  const gained = [];
  let before=0,after=0;
  for(const {source,tests,expanded,file,id,from,to} of items){
    if(!checked.has(file)){
      if(run(source,tests).status!==0||run(source,expanded).status!==0)throw Error('Original failed '+file);
      checked.add(file);
    }
    if(!from||source.split(from).length!==2||from===to)throw Error('Invalid mutation '+id);
    const mutant=source.replace(from,()=>to);
    const old=detected(run(mutant,tests));
    const current=detected(run(mutant,expanded));
    if(old&&!current)throw Error('Lost detection '+id);
    before+=Number(old);
    after+=Number(current);
    if(!old&&current)gained.push(id);
  }
  return {before,after,gained};
}

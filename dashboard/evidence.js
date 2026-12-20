import {explain} from './verdict.js';
import {matrix} from './matrix.js';
import {timeline} from './timeline.js';
import {verdict,label} from './log.js';
function make(name,text='',cls=''){
  const e=document.createElement(name);
  e.className=cls;
  e.textContent=text;
  return e;
}
function proposed(result){
  const el=make('section');
  const title=make('div','','title');
  title.append(make('h2','Tirion proposal'));
  if(result.verified){
    const copy=make('button','Copy assertion');
    copy.onclick=async()=>{
      try {await navigator.clipboard.writeText(result.assertion);copy.textContent='Copied';}
      catch {copy.textContent='Select the text to copy';}
    };
    title.append(copy);
  }
  el.append(title,make('pre',result.assertion??result.proposal,'proposal'));
  return el;
}
export function evidence(container,r,events){
  const header=make('div','','title');
  header.append(make('h2',label(r.id)),make('code',verdict(r),r.verified?'pass':'tag'));
  const steps=make('div');
  timeline(steps,events,r.id);
  const {heading,body,tone}=explain(r);
  const panel=make('div','','explanation '+tone);
  panel.append(make('strong',heading),make('p',body));
  container.append(header,panel,steps);
  if(r.review)container.append(make('p','Reviewer · '+(r.escalated?'Escalated':'For review')+' · '+r.review));
  if(r.attempts)container.append(make('p','Tirion attempts · '+r.attempts));
  if(r.rule)container.append(make('p',r.rule));
  if(r.from){
    const pre=make('pre');
    pre.append(make('span','−  '+r.from,'minus'),make('span','+  '+r.to,'plus'));
    const detail=make('details');
    detail.append(make('summary','See the deliberate code change'),pre);
    container.append(detail);
  }
  if(r.codes)container.append(matrix(r.codes));
  if(r.assertion||r.proposal)container.append(proposed(r));
}

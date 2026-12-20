function element(tag,text,style=''){
  const el=document.createElement(tag);
  el.className=style;
  el.textContent=text;
  return el;
}
export function renderLog(container,events) {
  const rows=events.slice().reverse().map(event=>{
    const row=element('div','','log-row');
    const time=element('time',event.timestamp.slice(11,19));
    time.title=event.timestamp;
    row.append(time,element('strong',event.id??'Shift'),element('span',[event.stage,event.event,event.gate,event.reason].filter(Boolean).join(' · ')));
    return row;
  });
  container.replaceChildren(...rows);
}
export function label(id){
  const [type,code,kind]=id.split('-');
  if(type==='format')return code+' · '+({negative:'Refund sign',zero:'Zero balance',single:'Minor unit',grouping:'Grouping',refund:'Small refund',carry:'Carry',divisor:'Refund precision',scale:'Large amount',zeros:'Trailing zeros',truncate:'Truncation'})[kind];
  if(type==='currency')return code+' precision';
  if(type==='postal')return code+' postal · '+kind;
  return ({delivery:'Free shipping',returns:'Refund window',promotion:'Discount threshold'})[id]??id;
}
export function verdict(r){
  if(r.pending)return r.interrupted?'Interrupted':'In progress';
  if(r.detected)return 'Caught';
  if(r.failed)return 'Error';
  return r.verified?'Verified':'Withheld';
}
export function renderList(container,rows,selected,open) {
  const buttons=rows.map(r=>{
    const button=element('button','','case');
    button.setAttribute('aria-pressed',String(selected===r.id));
    button.append(element('strong',label(r.id)),element('span',verdict(r),r.verified?'ok':'tag'),
      element('small',r.file??''));
    button.onclick=()=>open(r);
    return button;
  });
  container.replaceChildren(...buttons);
}

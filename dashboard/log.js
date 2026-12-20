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
    row.append(time,element('strong',event.id??'Shift'),element('span',[event.stage,event.event,event.gate].filter(Boolean).join(' · ')));
    return row;
  });
  container.replaceChildren(...rows);
}
export function renderList(container,results,filter,open) {
  const filteredResults=results.filter(result=>filter==='all'|| result.verified===(filter==='yes'));
  const buttons=filteredResults.map(result=>{
    const label=result.failed?'Worker failed':result.detected?'Already caught':'Withheld';
    const button=element('button','','case');
    button.toggleAttribute('data-held',!result.verified);
    const desc=element('span','');
    desc.append(element('strong',result.id),element('small',result.rule));
    button.append(element('span',result.verified?'✓':'–','symbol'),desc,
      element('span',result.verified?'Verified':label,'tag'),element('span','→'));
    button.onclick=()=>open(result);
    return button;
  });
  container.replaceChildren(...buttons);
  return buttons.length;
}

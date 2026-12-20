export function timeline(container, events, id) {
  const stageNames = {
    baseline: 'Baseline',
    inspect: 'Inspector',
    repair: 'Tirion',
    verify: 'Verification',
    review: 'Reviewer'
  };

  const list=document.createElement('ol');
  for (const [stage,label] of Object.entries(stageNames)){
    const last=events.findLast(event=>event.id===id&&event.stage===stage);
    const item=document.createElement('li');
    item.className=last?.event==='done'?'done':last?'current':'pending';
    item.textContent=label;
    item.title=last?.timestamp??'No event';
    item.setAttribute('aria-label',label+' '+item.className);
    list.append(item);
  }
  container.replaceChildren(list);
}

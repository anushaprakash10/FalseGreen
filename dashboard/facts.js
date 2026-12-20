export function clockText(ms){
  const seconds=Math.floor(ms/1000);
  return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
export function runFacts(events){
  let first,last,previous,maxGapMs=0,retries=0,restarts=0;
  const finishedIds=new Set();
  for(const {id,event,timestamp} of events){
    const time=Date.parse(timestamp);
    if(!Number.isFinite(time))continue;
    maxGapMs=Math.max(maxGapMs,time-(previous??time));
    previous=time;
    if(event==='experiment')first??=time;
    if(event==='finished'){last=time;finishedIds.add(id);}
    if(event==='retry')retries++;
    if(event==='resume')restarts++;
  }
  return {spanMs:Math.max(0,(last??0)-(first??last??0)),retries,restarts,maxGapMs,completed:finishedIds.size};
}

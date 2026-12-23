// Tirion draft sess_33b4ad94e64adfdd, adapted to the JSONL schema.
const labels=new Map([
  ['open','Worker started'],['proof:false','First rejected draft'],
  ['proof:true','First verified test'],['stage-error','First stage error'],
  ['resume','Checkpoint restored'],['complete','Worker finished'],['partial','Worker stopped early']
]);
export function ledger(events){
  const lines=new Map(), milestones=[], remaining=new Map(labels);
  events.forEach(({event,id,timestamp,verified},i)=>{
    const line=i+1;
    if(event==='experiment'&&!lines.has(id))lines.set(id,line);
    const key=event==='proof'?'proof:'+verified:event;
    if(remaining.has(key)){
      milestones.push({label:remaining.get(key),line,timestamp,id});
      remaining.delete(key);
    }
  });
  return {lines,milestones};
}

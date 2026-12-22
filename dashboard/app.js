import {brief,matches} from './summary.js';
import {historyRows,renderHistory} from './history.js';
import {runFacts,clockText} from './facts.js';
import {renderChart} from './activity.js';
import {renderList,renderLog} from './log.js';
import {evidence} from './evidence.js';
import {report} from './report.js';
const el=id=>document.getElementById(id);
const set=(id,text)=>{el(id).textContent=text;};
let data,selected;
function route(){
  const tab=['#live','#evidence'].includes(location.hash)?location.hash:'#report';
  for(const link of document.querySelectorAll('nav a')){
    if(link.hash===tab)link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  set('headline',({'#report':'Shift report','#evidence':'Test evidence','#live':'Shift activity'})[tab]);
  el('live').hidden=tab!=='#live';
  el('report').hidden=tab!=='#report';
  document.querySelector('.grid').hidden=tab==='#live';
  globalThis.scrollTo(0,0);
}
function showCases(){
  const filter=el('filter').value;
  const rows=data.results.filter(r=>matches(r,filter));
  const current=rows.find(r=>r.id===selected)??rows.find(r=>r.verified)??rows.find(r=>!r.pending)??rows.at(-1);
  el('none').hidden=rows.length>0;
  renderList(el('list'),rows,current?.id,r=>{
    selected=r.id;
    showCases();
    if(matchMedia('(max-width:820px)').matches)el('proof').focus();
    else el('list').querySelector('[aria-pressed=true]').focus({preventScroll:true});
  });
  el('proof').replaceChildren();
  if(current)evidence(el('proof'),current,data.events);
}
function overview(m,results,events){
  const {start,ended,mode,status,revision,ids,reviewable,latest}=m;
  const last=events.at(-1);
  const observed=last?.timestamp??start;
  const stale=status==='running' && !ended && Date.now()-Date.parse(observed)>720000;
  const end=ended??(stale||status==='interrupted'?observed:new Date().toISOString());
  const verified=results.filter(r=>r.verified).length;
  const gate=latest??m.sonar;
  const elapsed=Math.floor((Date.parse(end)-Date.parse(start))/1000);
  set('status',(m.archived?'Archive · ':'')+mode+' · '+(stale?'no recent activity':status)+(m.restarts?' · resumed':'')+(m.failed?' · with errors':''));
  set('revision',revision.slice(0,7)+(m.dirty?' + edits':''));
  set('total',results.length+' / '+ids.length);
  set('verified',verified);
  const caught=results.filter(r=>r.detected).length;
  const failed=results.filter(r=>r.failed).length;
  const held=results.length-verified-caught-failed;
  set('health',brief(m,events));
  el('failures').hidden=!failed;
  set('failures','Inspect failed cases ('+failed+')');
  const flagged=results.filter(r=>r.verified&&r.escalated).length;
  set('held',held);
  const {restarts,maxGapMs,spanMs}=runFacts(events);
  set('timing','Recorded work '+clockText(spanMs)+' · Longest event gap '+clockText(maxGapMs)+' · Restarts '+restarts);
  set('brief',ended?verified+' proposed tests caught deliberate changes the original suite missed.'+(caught?' Already covered by existing tests — '+caught+'.':''):'Testing small changes on disposable copies of the checkout code.');
  set('handoff',[
    flagged?flagged+' verified cases flagged by the Reviewer.':'',
    held?held+' proposals withheld before review.':'',
    mode==='rehearsal'?'Practice run only.':'',
    'Gate at run time. Each patch needs a separate check.'
  ].filter(Boolean).join(' '));
  set('elapsed',[Math.floor(elapsed/3600),Math.floor(elapsed/60)%60,elapsed%60].map(n=>String(n).padStart(2,'0')).join(':'));
  set('when',new Date(start).toLocaleDateString('en',{day:'numeric',month:'short',year:'numeric'}));
  set('gate',gate.eligible?'Passed on main':gate.gate==='OK'?'Unconfirmed':gate.gate);
  el('gate').className=gate.eligible?'ok':'tag';
  let decision='Awaiting final scan. Proposals stay local.';
  if(ended)decision=gate.eligible?reviewable+' nominated for human review at handoff.':'Proposals held. Check the main revision and gate.';
  if(status==='interrupted')decision='Shift interrupted. All proposals held.';
  set('decision',decision);
  set('start',start.slice(11,19));
  set('end',end.slice(11,19)+' UTC');
  renderChart(el('chart'),events,Date.parse(start),Date.parse(end));
}
async function refresh(){
  try {
    const response=await fetch('/api/status',{signal:AbortSignal.timeout(4000)});
    if(!response.ok)throw Error('Unavailable');
    const next=await response.json();
    const changed=next.events.length!==data?.events.length || next.manifest?.start!==data?.manifest?.start || next.results.length!==data?.results.length;
    data=next;
    el('content').hidden=!data.manifest;
    el('empty').hidden=Boolean(data.manifest);
    if(!data.manifest)return set('status','Idle');
    overview(data.manifest,data.results.filter(r=>!r.pending),data.events);
    if(changed){
      showCases();
      renderLog(el('events'),data.events.slice(-200));
      set('logCount','Latest '+Math.min(200,data.events.length)+' of '+data.events.length+' events');
    }
  }catch{set('status','Disconnected · retrying');}
}
el('download').onclick=()=>{
  const url=URL.createObjectURL(new Blob([report(data.manifest,data.results.filter(r=>!r.pending),data.events)],{type:'text/markdown'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='falsegreen-'+data.manifest.mode+'.md';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};
renderHistory(el('history'),historyRows);
el('failures').onclick=()=>{
  el('filter').value='failed';
  location.hash='#evidence';
  showCases();
  el('filter').focus();
};
el('filter').onchange=showCases;
globalThis.addEventListener('hashchange',route);
route();
await refresh();
setInterval(refresh,5000);

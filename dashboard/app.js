import {renderChart} from './activity.js';
import {renderList,renderLog} from './log.js';
import {evidence} from './evidence.js';
import {report} from './report.js';
const el=id=>document.getElementById(id);
const set=(id,text)=>{el(id).textContent=text;};
let data;
function route(){
  const tab=['#live','#evidence'].includes(location.hash)?location.hash:'#report';
  for(const link of document.querySelectorAll('nav a')){
    if(link.hash===tab)link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  el('live').hidden=tab!=='#live';
  el('report').hidden=tab!=='#report';
  document.querySelector('.grid').hidden=tab==='#live';
  globalThis.scrollTo(0,0);
}
function showCases(){
  el('none').hidden=renderList(el('list'),data.results,el('filter').value,r=>{
    evidence(el('proof'),r);
    el('dialog').showModal();
  })>0;
}
function overview(m,results,events){
  const {start,ended,mode,status,revision,ids,reviewable,latest}=m;
  const last=events.at(-1);
  const observed=last?.timestamp??start;
  const stale=!ended && Date.now()-Date.parse(observed)>720000;
  const end=ended??(stale?observed:new Date().toISOString());
  const verified=results.filter(r=>r.verified).length;
  const gate=latest??m.sonar;
  const elapsed=Math.floor((Date.parse(end)-Date.parse(start))/1000);
  set('status',mode+' · '+(stale?'no recent activity':status)+(m.restarts?' · resumed':''));
  set('revision',revision.slice(0,7)+(m.dirty?' + edits':''));
  set('total',results.length+' / '+ids.length);
  set('verified',verified);
  set('held',results.length-verified);
  set('elapsed',[Math.floor(elapsed/3600),Math.floor(elapsed/60)%60,elapsed%60].map(n=>String(n).padStart(2,'0')).join(':'));
  set('when',mode+'   /   '+new Date(start).toLocaleDateString('en',{day:'numeric',month:'long',year:'numeric'}));
  set('headline',ended?verified+(verified===1?' test gap verified':' test gaps verified'):'Testing the tests');
  set('none',results.length || ended?'No matching results.':'Waiting for the first result · '+[last?.id,last?.stage].filter(Boolean).join(' / '));
  set('summary',ended?'Each verified assertion passes on original code and catches a mutation the existing suite missed.':'Omega is checking checkout rules. Tirion proposes a test for each mutation that slips through.');
  set('gate',gate.eligible?'Passed on main':gate.gate==='OK'?'Revision unconfirmed':gate.gate);
  el('gate').className=gate.eligible?'mint':'amber';
  set('decision',ended?(reviewable+' proposals ready for human review. No changes applied.'):'Awaiting final scan check. Proposals stay local.');
  set('start',start.slice(11,19));
  set('end',end.slice(11,19)+' UTC');
  set('latest',[last?.id,last?.stage,last?.event].filter(Boolean).join(' · '));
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
    overview(data.manifest,data.results,data.events);
    if(changed){
      showCases();
      renderLog(el('events'),data.events);
    }
  }catch{set('status','Disconnected · retrying');}
}
el('download').onclick=()=>{
  const url=URL.createObjectURL(new Blob([report(data.manifest,data.results)],{type:'text/markdown'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='falsegreen-'+data.manifest.mode+'.md';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};
el('filter').onchange=showCases;
globalThis.addEventListener('hashchange',route);
route();
await refresh();
setInterval(refresh,5000);

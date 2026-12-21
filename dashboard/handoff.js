const ORIGINAL='Rejected by original — human review required';
const PROVEN='0,0,0,1';
const HOLD_LIMIT=5;

export function reasonText(reason){
  if(reason==='survivor')return 'The proposed test also passed on the altered code';
  if(reason==='invalid')return 'The proposal had missing or invalid arguments or an invalid result type';
  if(reason===ORIGINAL)return 'The expected value failed on the original code';
  return reason??'No reason recorded';
}

// Model and log text becomes one printable line, so it cannot add Markdown structure.
// Runs of ordinary spaces are kept: an assertion such as postal("CA", "        ") must stay exact.
export function plainText(value,max=200){
  const text=Array.from(String(value??''),c=>{
    const n=c.codePointAt(0);
    return n<32||(n>=127&&n<160)||n===0x2028||n===0x2029?' ':c;
  }).join('').trim();
  return text.length>max?text.slice(0,max-1)+'…':text;
}

export function codeBlock(...lines){
  return lines.filter(Boolean).map(line=>'    '+line).join('\n');
}

const proven=r=>typeof r.assertion==='string'&&Array.isArray(r.codes)&&r.codes.join(',')===PROVEN;

function verifiedBucket(t,r){
  if(!proven(r))return t.incomplete;
  if(r.escalated===false)return t.nominated;
  if(r.escalated===true)return t.reviewerHeld;
  return t.unreviewed;
}

function bucket(t,r){
  if(r.pending)return t.pending;
  if(r.failed)return t.failed;
  if(r.detected)return t.detected;
  if(r.verified===true)return verifiedBucket(t,r);
  const key=reasonText(r.reason);
  if(!t.rejected.has(key))t.rejected.set(key,[]);
  return t.rejected.get(key);
}

// One row per case id: a later row (for example after a resume) replaces an earlier one.
// Rows without an id are kept, since they cannot be matched, and counted separately.
export function tally(results){
  const list=(Array.isArray(results)?results:[]).filter(r=>r&&typeof r==='object');
  const byId=new Map();
  const anonymous=[];
  for(const r of list){
    if(typeof r.id==='string')byId.set(r.id,r);
    else anonymous.push(r);
  }
  const rows=[...byId.values(),...anonymous];
  const t={rows,missing:anonymous.length,duplicates:list.length-rows.length,
    pending:[],failed:[],detected:[],nominated:[],reviewerHeld:[],unreviewed:[],incomplete:[],rejected:new Map()};
  for(const r of rows)bucket(t,r).push(r);
  t.verified=t.nominated.length+t.reviewerHeld.length+t.unreviewed.length+t.incomplete.length;
  t.unique=new Set(t.nominated.map(r=>r.assertion)).size;
  t.rejectedCount=[...t.rejected.values()].reduce((sum,group)=>sum+group.length,0);
  t.settled=rows.length-t.pending.length;
  return t;
}

const held=text=>({state:'held',text});

export function gateState(manifest){
  const m=manifest??{};
  const first=m.sonar??{};
  const last=m.latest;
  if(!m.ended)return {state:'pending',text:'Final quality gate check pending. Proposals stay local.'};
  if(m.status==='partial'||m.status==='interrupted')return held('The shift stopped early ('+m.status+'). All proposals held.');
  if(!last)return held('No final quality gate result recorded. All proposals held.');
  if(first.matched===false)return held('The starting analysis was for a different commit. All proposals held.');
  if(first.eligible!==true||last.eligible!==true)
    return held('Quality gate '+(first.gate??'unknown')+' → '+(last.gate??'unknown')+', or the commit or worktree changed. All proposals held.');
  if(!m.revision||first.revision!==m.revision||last.revision!==m.revision)
    return held('Matching commit evidence is missing. All proposals held.');
  if(m.dirty||first.gate!=='OK'||last.gate!=='OK')return held('Clean passing base required. All proposals held.');
  return {state:'ok',text:'Main quality gate '+(first.gate??'OK')+' at start → '+(last.gate??'OK')+' at end, same commit.'};
}

function headline(t,gate,manifest){
  const from=' · from '+t.verified+' verified '+(t.verified===1?'case':'cases');
  const tests=n=>n+' unique '+(n===1?'test':'tests');
  if(gate.state==='pending')return '**0 ready yet · '+tests(t.unique)+' nominated so far**'+from;
  if(gate.state==='held')return '**0 ready · '+tests(t.unique)+' nominated, held by the gate**'+from;
  if(!t.unique)return '**No tests ready for human review**'+from;
  if(!manifest?.patch)return '**'+tests(t.unique)+' nominated, but no patch file was written**'+from;
  return '**'+tests(t.unique)+' ready for human review in proposals.patch**'+from;
}

function notes(t,gate,manifest){
  const ready=gate.state==='ok'?t.unique:0;
  const out=[];
  if(t.nominated.length>t.unique)out.push((t.nominated.length-t.unique)+' nominated cases repeat an assertion already counted. Each test is counted once.');
  if(typeof manifest?.reviewable==='number'&&manifest.reviewable!==ready)
    out.push('The manifest records '+manifest.reviewable+' ready, while a recount from the results gives '+ready+'. Check before relying on either.');
  return out;
}

const item=(n,text,indent='')=>n?indent+'- '+n+' '+text:'';

function breakdown(t,manifest){
  const queued=Array.isArray(manifest?.ids)?manifest.ids.length:undefined;
  const reach=queued===undefined?'':' of '+queued+' queued · '+Math.max(0,queued-t.rows.length)+' not reached';
  const unavailable=t.reviewerHeld.filter(r=>/^Reviewer unavailable/.test(r.review??'')).length;
  const lines=[
    item(t.verified||'0','verified by the four-run proof'),
    item(t.nominated.length,'nominated by the Reviewer ('+t.unique+' unique)','  '),
    item(t.reviewerHeld.length,'held by the Reviewer'+(unavailable?' ('+unavailable+' because it was unavailable)':''),'  '),
    item(t.unreviewed.length,'with no Reviewer verdict recorded','  '),
    item(t.incomplete.length,'with an incomplete proof record','  '),
    item(t.rejectedCount||'0','rejected automatically before review'),
    ...[...t.rejected].sort((a,b)=>b[1].length-a[1].length).map(([reason,rows])=>item(rows.length,'— '+plainText(reason,120),'  ')),
    item(t.detected.length||'0','already caught by existing tests'),
    item(t.failed.length||'0','worker errors'),
    item(t.pending.length,'still in progress'),
    item(t.duplicates,'duplicate result rows ignored (latest kept)'),
    item(t.missing,'result rows without a case id (counted, not deduplicated)')
  ];
  return ['Outcome of '+t.settled+' finished cases'+reach,lines.filter(Boolean).join('\n')];
}

function incidents(events){
  const list=Array.isArray(events)?events:[];
  const count=name=>list.filter(e=>e?.event===name).length;
  const kinds=new Map();
  for(const e of list.filter(x=>x?.event==='stage-error')){
    const key=plainText(e.reason??'unknown',60);
    kinds.set(key,(kinds.get(key)??0)+1);
  }
  const errors=count('stage-error');
  const parts=[
    errors?errors+' stage errors ('+[...kinds].map(([k,n])=>k+' '+n).join(', ')+')':'',
    count('retry')?count('retry')+' retries':'',
    count('recovery')?count('recovery')+' model recoveries':'',
    count('paused')?count('paused')+' pauses':'',
    count('resume')?count('resume')+' resumes':''
  ].filter(Boolean);
  return parts.length?'Logged incidents · '+parts.join(' · '):'No stage errors, retries, recoveries, pauses or resumes logged.';
}

function holds(t){
  const rows=t.reviewerHeld.concat(t.unreviewed);
  if(!rows.length)return [];
  const shown=rows.slice(0,HOLD_LIMIT).flatMap(r=>[
    '**'+plainText(r.id,80)+'** · '+(r.escalated===true?'held by the Reviewer':'no Reviewer verdict'),
    codeBlock(plainText(r.assertion,300),'Reviewer: '+(plainText(r.review,300)||'No rationale recorded'))
  ]);
  return ['### Verified but not nominated — check by hand',...shown,
    rows.length>HOLD_LIMIT?'+'+(rows.length-HOLD_LIMIT)+' more in evidence.md.':''];
}

export function handoff(results,events=[],manifest){
  const t=tally(results);
  const gate=gateState(manifest);
  return [
    '## Morning handoff',
    headline(t,gate,manifest),
    gate.text,
    ...notes(t,gate,manifest),
    ...breakdown(t,manifest),
    incidents(events),
    'No production code changed. A verified test passed on the original code and failed only on its deliberate change.',
    ...holds(t)
  ].filter(Boolean).join('\n\n');
}

export function digest(results,events=[]){
  const {rows}=tally(results);
  const sites=new Map();
  for(const r of rows){
    if(!r.file||!r.from)continue;
    const site=plainText(r.file,80)+' · '+plainText(r.from,100);
    sites.set(site,(sites.get(site)??0)+1);
  }
  const best=rows.find(r=>r.verified===true&&typeof r.assertion==='string');
  const common=[...sites].sort((a,b)=>b[1]-a[1])[0];
  const revised=(Array.isArray(events)?events:[]).filter(e=>e?.event==='proof'&&e.attempt>1).length;
  return [
    best?'First catch — '+plainText(best.id,80)+'\n\n'+codeBlock(plainText(best.assertion,300)):'No verified catch yet.',
    sites.size+' mutation sites'+(common?' · '+common[1]+' cases at '+common[0]:''),
    revised+' revised Tirion attempts after feedback'
  ].join('\n\n');
}

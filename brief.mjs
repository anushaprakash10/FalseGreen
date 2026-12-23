import {readFileSync} from 'node:fs';
import {tally,gateState} from './dashboard/handoff.js';
import {summarize} from './dashboard/summary.js';
import {clockText,runFacts} from './dashboard/facts.js';
import {ledger} from './ledger.mjs';

const css=readFileSync(new URL('./dashboard/brief.css',import.meta.url),'utf8');
const sky=readFileSync(new URL('./dashboard/horizon.svg',import.meta.url),'utf8');
const repo='https://github.com/anushaprakash10/FalseGreen';
const tree=repo+'/blob/main/';
const stamp=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',second:'2-digit'});
const when=s=>Number.isFinite(Date.parse(s))?stamp.format(new Date(s)):'Time unknown';
const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");

// Based on Tirion sess_67e256c77445802a. Never release held proposals.
function decision(t,gate,m){
  if(gate.state!=='ok'||!m.patch||!t.unique)return 'No patch ready. Check the run status before acting.';
  return `Inspect the queue · ${t.unique} unique tests${t.failed.length?' · investigate '+t.failed.length+' failed cases':''}`;
}
function navigation(a){
  if(!a)return '<a href="#queue">Case evidence ↓</a>';
  return ['21 Dec · 4B','22 Dec · 8B'].map((label,i)=>
    `<a href="${i?'second':'index'}.html" ${a.index===i?'aria-current="page"':''}>${label}</a>`).join('');
}
function evidence(r,base,lines){
  const line=lines.get(r.id);
  const codes=Array.isArray(r.codes)?r.codes.join(' / '):'';
  return `<details><summary>${esc(r.id)}</summary><p>${esc(r.rule)}</p>
  <pre>− ${esc(r.from)}
+ ${esc(r.to)}</pre>
  <code>${esc(r.assertion??r.proposal)}</code>
  <p>Exit codes · ${esc(codes||'No proof recorded')}</p>
  ${r.review?'<p>Omega Reviewer (model opinion) · '+esc(r.review)+'</p>':''}
  ${line?'<a href="'+base+'events.jsonl#L'+line+'">Log line '+line+' ↗</a>':''}</details>`;
}
function queue(t,base,lines){
  const groups=[['Nominated by Omega',t.nominated],['Held by Reviewer',t.reviewerHeld],
    ['Worker errors',t.failed],['Incomplete proof',t.incomplete],['Without a verdict',t.unreviewed],
    ...t.rejected,['Already caught',t.detected]];
  return groups.filter(([,rows])=>rows.length).map(([label,rows])=>
    `<details><summary>${rows.length} · ${esc(label)}</summary>${rows.map(r=>evidence(r,base,lines)).join('')}</details>`).join('');
}
function challenge(a,base){
  if(a?.index!==0)return '';
  return `<section><small>THE FIRST CATCH · REFUNDS</small><h2>Which day exposes the mistake?</h2>
  <p>The shop accepts returns through day 30. Change <code>days &lt;= 30</code> to <code>days &lt; 30</code>. Pick a day to see Tirion’s two recorded attempts.</p>
  <details><summary>Day 31</summary>Both copies refused the refund. The first test passed twice and missed the change.</details>
  <details><summary>Day 30</summary>Only the altered copy refused. <code>assert.equal(refund(30), true)</code> caught it on the second try.</details>
  <a href="${base}review/refund.md">Read both proof events ↗</a></section>`;
}
function followup(a){
  if(!a)return '';
  const {before,after,count}=a.replay;
  return `<section><small>AFTER THE SHIFT · SEPARATE REPLAY</small><div class="number">${before} → ${after}</div>
  <p>The tests caught ${after-before} more of the same ${count} deliberate changes after adding the patch. Each night tested a different set. These counts measure seeded changes in a sample shop.</p>
  <a href="${tree}docs/${a.index?'second-':''}replay.json">Replay data ↗</a> · <a href="${repo}/pull/${a.index?6:3}">Merged pull request ↗</a>
  <p><small>SHA-256 · events.jsonl</small><br><code>${esc(a.hash)}</code></p></section>`;
}
function priority(t){
  if(t.failed.length)return 'Investigate '+t.failed.map(r=>esc(r.id)).join(', ')+'. These cases have no reliable verdict.';
  const row=t.reviewerHeld[0];
  if(row)return 'Start with '+esc(row.id)+'. It passed verification, but Omega held it. Compare the input in the assertion with the Reviewer’s explanation.';
  return 'Check the proposed expectations against the business rules before applying the patch.';
}
export function morningPage({manifest:m,events,results,archive:a},externalCss=false){
  const t=tally(results),gate=gateState(m),stats=summarize(events);
  const {lines,milestones}=ledger(events);
  const base=a?tree+'runs/'+encodeURIComponent(a.folder)+'/':'';
  const count=m.ids?.length??t.settled;
  const model=m.model??a?.replay.model??'Model unknown';
  const time=clockText(m.durationMs??runFacts(events).spanMs);
  const timeline=milestones.map(e=>`<li><a href="${base}events.jsonl#L${e.line}"><time>${when(e.timestamp)}</time></a> · ${e.label} ${esc(e.id)}</li>`).join('');
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>While you slept · FalseGreen · ${when(m.ended)}</title>${externalCss===true?'<link rel="stylesheet" href="/brief.css">':'<style>'+css+'</style>'}
  <header><b>FalseGreen / Morning brief</b><nav>${navigation(a)}</nav></header>
  <main><div class="hero"><div class="tag">${esc(m.mode)} · ${when(m.ended)} IST</div>
  ${sky}<h1>While you slept</h1><p>${t.settled} of ${count} cases finished in ${time}</p>
  <a href="#queue">${decision(t,gate,m)} ↓</a></div>
  <p><small>${a?'Generated later from archived results and logs':'Run snapshot'} · ${esc(model)} · ${esc(m.revision?.slice(0,7))} · ${esc(m.status)}</small></p>
  <div class="row"><a href="${base}morning.md">Original report ↗</a><a href="${base}events.jsonl">Event log ↗</a>
  ${m.patch?'<a href="'+base+'proposals.patch">Review patch ↗</a>':''}<a href="${base}manifest.json">Manifest ↗</a></div>
  <p class="balance"><b>${t.settled} finished</b> = ${t.verified} verified + ${t.rejectedCount} rejected + ${t.detected.length} already caught + ${t.failed.length} worker errors</p>
  <section class="grid"><div><h2>${t.verified} verified</h2>
  <p>Within this group · ${t.nominated.length} nominated by Omega · ${t.reviewerHeld.length} held for a second look.</p>
  <p>SonarQube · ${esc(gate.text)} The proof requires a test to pass on the original and catch the altered copy.</p></div>
  <div><h2>${t.rejectedCount} rejected</h2><p>${t.failed.length} worker errors · ${stats.retries} case retries · ${runFacts(events).restarts} restarts · ${Math.max(0,count-t.settled)} unfinished.</p>
  <p>${[...t.rejected.entries()].map(([reason,rows])=>rows.length+' · '+esc(reason)).join('<br>')}</p>
  ${stats.corrections?'<p>'+stats.recovered+' of '+stats.corrections+' expected-value corrections worked. Check the rule before retrying.</p>':''}</div></section>
  <aside><b>First thing this morning</b><br>${priority(t)}</aside>
  ${challenge(a,base)}
  <section id="queue"><h2>What needs a second look?</h2>
  <p>Open a group, then a case. Tirion proposed the tests. Omega’s Reviewer nominated or held them. Check the rule against the assertion. Reviewer explanations can be wrong.</p>
  <aside>Read the exit codes in pairs. <b>0 / 0</b> means both versions passed before the test. <b>0 / 1</b> means only the altered copy failed afterwards.</aside>
  ${queue(t,base,lines)}</section>
  <section><h2>Through the night</h2><small>IST · Select a timestamp for the original log</small><ol>${timeline}</ol></section>
  ${followup(a)}
  <footer><a href="${repo}">Source &amp; instructions ↗</a>${a?'<a href="https://youtu.be/Vr6n4_a1IMA">Watch the demo ↗</a>':''}<a href="${base}evidence.md">Case evidence ↗</a></footer></main></html>`;
}

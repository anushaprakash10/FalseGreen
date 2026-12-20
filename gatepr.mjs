const repo='anushaprakash10/FalseGreen';
const root='https://api.github.com/repos/'+repo;
export async function checkPR(number,request=fetch) {
  if(!Number.isSafeInteger(number)||number<1)throw Error('Expected a pull request number');
  async function get(path){
    const response=await request(root+path,{redirect:'error',signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error('GitHub API error '+response.status);
    return response.json();
  }
  const path='/pulls/'+number;
  const pull=await get(path);
  const sha=pull.head.sha;
  const hold=reason=>({sha,eligible:false,reason});
  if(!valid(pull))return hold('Expected an open same-repository PR to main');
  const {check_runs:runs}=await get('/commits/'+sha+'/check-runs?app_id=12526&per_page=100');
  const check=runs.filter(r=>r.head_sha===sha && r.app?.id===12526 && r.name==='SonarCloud Code Analysis')
    .sort((a,b)=>b.id-a.id)[0];
  if(check?.status!=='completed'||check.conclusion!=='success')return hold('Missing, pending or failed SonarQube check');
  const latest=await get(path);
  if(!valid(latest)||latest.head.sha!==sha||latest.base.sha!==pull.base.sha)return hold('PR changed during verification');
  if(latest.mergeable!==true||latest.mergeable_state!=='clean')return hold('GitHub has not confirmed a clean merge');
  return {sha,eligible:true,reason:'SonarQube passed for this revision. Human review required.'};
}
function valid(pull){
  return pull.state==='open'&&!pull.draft&&pull.base.ref==='main'&&pull.base.repo?.full_name===repo
    &&pull.head.repo?.full_name===repo&&/^[0-9a-f]{40}$/.test(pull.head.sha);
}

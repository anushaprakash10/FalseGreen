const key = 'anushaprakash10_FalseGreen';
export async function quality(revision, request = fetch) {
  async function get(endpoint) {
    const response = await request('https://sonarcloud.io/api/'+endpoint, {
      redirect:'error', signal:AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error('SonarQube HTTP '+response.status);
    return response.json();
  }
  const analysisData = await get('project_analyses/search?project='+key+'&ps=1');
  const latestAnalysis = analysisData.analyses?.[0];
  if (!latestAnalysis?.key || !latestAnalysis.revision) throw new Error('No analysis for main');
  const {projectStatus} = await get('qualitygates/project_status?analysisId='+encodeURIComponent(latestAnalysis.key));
  const issues = await get('issues/search?resolved=false&ps=100&componentKeys='+key);
  const issueList = issues.issues.map(issue => ({
    file: issue.component.split(':').at(-1), line:issue.line, rule:issue.rule
  }));
  const matched = latestAnalysis.revision === revision;
  return {revision:latestAnalysis.revision,analysis:latestAnalysis.key,gate:projectStatus.status,
    issues:issueList,matched,eligible:matched && projectStatus.status==='OK',checked:new Date().toISOString()};
}

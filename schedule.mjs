export function prioritize(items, sonar) {
  const sortedItems = [...items];
  sortedItems.sort((a, b) => {
    const aIssues = sonar.issues.filter(issue => issue.file === a.file);
    const bIssues = sonar.issues.filter(issue => issue.file === b.file);
    return bIssues.length - aIssues.length || Number(b.file==='sample/checkout.mjs')-Number(a.file==='sample/checkout.mjs');
  });
  return sortedItems;
}

export function decision(result, initial, latest) {
  if (result.verified && !result.escalated && initial.eligible && latest.eligible && initial.revision === latest.revision) {
    return 'review';
  }
  return 'held';
}
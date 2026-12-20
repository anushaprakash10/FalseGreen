export function prioritize(items, sonar) {
  const sortedItems = [...items];
  sortedItems.sort((a, b) => {
    const aIssues = sonar.issues.filter(issue => issue.file === a.file);
    const bIssues = sonar.issues.filter(issue => issue.file === b.file);
    return bIssues.length - aIssues.length;
  });
  return sortedItems;
}

export function decision(result, initial, latest) {
  if (result.verified && initial.eligible && latest.eligible && initial.revision === latest.revision) {
    return 'review';
  }
  return 'held';
}
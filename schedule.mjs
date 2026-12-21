export function correction(proposal) {
  return `The expected value failed on the original. Recalculate for the same input from the contract. Previous rejected proposal: ${proposal}`;
}

export function prioritize(items, sonar, completedIds = new Set()) {
  return [...items].sort((a, b) => {
    const aIssues = sonar.issues.filter(issue => issue.file === a.file);
    const bIssues = sonar.issues.filter(issue => issue.file === b.file);
    const aCount = aIssues.length;
    const bCount = bIssues.length;

    return bCount-aCount || Number(completedIds.has(a.id))-Number(completedIds.has(b.id))
      || Number(b.file==='sample/checkout.mjs')-Number(a.file==='sample/checkout.mjs');
  });
}

export function decision(result, initial, latest) {
  if (result.verified && !result.escalated && initial.eligible && latest.eligible && initial.revision === latest.revision) {
    return 'review';
  }
  return 'held';
}
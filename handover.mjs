export function report(results) {
  const countVerified = results.filter(r => r.verified).length;
  const countRejected = results.filter(r => !r.verified && !r.detected).length;
  const countManualReview = results.length;
  let reportText = `# FalseGreen morning report

## Summary
- Verified locally: ${countVerified}
- Rejected results: ${countRejected}
- Manual review needed: ${countManualReview}

## Detailed results
`;

  results.forEach(result => {
    if (result.detected) { reportText += result.id+" already covered.\n"; } else if (result.verified) {
      reportText += `**✅ Verified**
- ID: ${result.id}
- Original and changed code both passed the baseline. Only the changed code failed the new assertion.
- Assertion: ${result.assertion}
`;
    } else {
      reportText += `**❌ Rejected**
- ID: ${result.id}
- Reason: ${result.reason || 'No reason provided'}
`;
    }
  });

  reportText += `
## Action items
- Review the test-only suggestions against the original checkout rules.
- SonarQube Cloud gate pending. No merges or source edits made.
`;

  return reportText;
}

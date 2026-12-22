// Historical replays on different case sets. See docs/second-shift.md.
export const historyRows=[
  {
    "model": "qwen3:4b",
    "revision": "145f07db418b76cb1e9cd28b055d55cee3b5031f",
    "count": 799,
    "before": 8,
    "after": 98
  },
  {
    "model": "qwen3:8b",
    "revision": "176f0242642dc4b27da31ab786c2aa079bbf7c78",
    "count": 267,
    "before": 1,
    "after": 25
  }
];

export function renderHistory(root, rows, page=document) {
  root.replaceChildren();
  rows.forEach(row => {
    const replayRow = page.createElement('div');
    replayRow.className = 'replay-row';

    const modelStrong = page.createElement('strong');
    modelStrong.textContent = row.model;

    const revisionSpan = page.createElement('code');
    revisionSpan.textContent = row.revision.slice(0, 7);

    const beforeAfterSpan = page.createElement('span');
    beforeAfterSpan.textContent = `${row.before} → ${row.after} of ${row.count}`;

    const gainSpan = page.createElement('b');
    gainSpan.textContent = `+${row.after-row.before}`;

    replayRow.appendChild(modelStrong);
    replayRow.appendChild(revisionSpan);
    replayRow.appendChild(beforeAfterSpan);
    replayRow.appendChild(gainSpan);

    root.appendChild(replayRow);
  });
}

export function historyText(rows) {
  return rows.map(row => {
    return `* ${row.model} | ${row.revision.slice(0, 7)} | ${row.before} → ${row.after} of ${row.count} | +${row.after-row.before}`;
  }).join('\n');
}

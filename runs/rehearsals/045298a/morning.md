# FalseGreen · rehearsal

2026-12-20T19:51:12.464Z → 2026-12-20T19:56:37.345Z

Commit 045298a9e3ff06658088d6b526bbf1121795fa3f

Main analysis is for a different commit. Export held.

Main quality gate OK → OK · 0 ready for human review

## Morning handoff

5 new tests verified on disposable copies · 2 already covered · 5 withheld · 0 worker errors

No production code changed. A missed bug means the old tests passed even with a deliberate mistake. The new test must catch that mistake and pass on the original.

- Inspect refund-zero — Rejected by original — human review required

- Inspect early-discount — Rejected by original — human review required

- Inspect currency-AED — Rejected by original — human review required

- Inspect format-EUR-zero — The proposal had missing or invalid arguments or an invalid result type

- Inspect format-USD-negative — Rejected by original — human review required



First catch — promotion

    assert.equal(discount(10000), 1000);

Rejected — refund-zero · Rejected by original — human review required

    assert.equal(refund(0), false);

7 mutation sites · 3 cases at sample/money.mjs · return (amount/10**minor(code)).toFixed(minor(code));

9 escalated · 6 revised attempts

0 cases remaining

First experiment to last completion · 00:05:24 · longest gap between logged events · 00:00:22

Distinct completions 12 · Retries 0 · Restarts 0

No patch published by this run.

Six-hour duration check incomplete. Inspect the UTC log for interruptions. Proposals have no separate cloud scan.

See [case evidence](evidence.md) in the run folder.

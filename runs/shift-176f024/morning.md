# FalseGreen · overnight

2026-12-21T17:55:21.857Z → 2026-12-22T00:11:03.359Z

Commit 176f0242642dc4b27da31ab786c2aa079bbf7c78

## Morning handoff

**23 unique tests ready for human review in proposals.patch** · from 23 verified cases

Main quality gate OK at start → OK at end, same commit.

Outcome of 267 finished cases of 1808 queued · 1541 not reached

- 23 verified by the four-run proof
  - 23 nominated by the Reviewer (23 unique)
- 239 rejected automatically before review
  - 239 — The expected value failed on the original code
- 1 already caught by existing tests
- 4 worker errors

Logged incidents · 10 stage errors (Worker error 10) · 6 retries

No production code changed. A verified test passed on the original code and failed only on its deliberate change.

## Run

First catch — format-BIF-grouping

    assert.equal(displayUnits(1000, "BIF"), "1000");

1 mutation sites · 263 cases at sample/money.mjs · return (amount/10**minor(code)).toFixed(minor(code));

248 revised Tirion attempts after feedback

First experiment to last completion 06:15:41 · longest gap between logged events 00:01:36 · retries 6 · restarts 0

Six-hour duration check met. Inspect the UTC log for interruptions.

## Limitations

Each test pins the current behaviour of the sample code. Check it against the intended business policy. Reviewer nominations are advisory model output, and a person decides every line. Patch lines get no SonarQube scan until a pull request runs one. The worker never merges changes.

Next step — review proposals.patch, then open a pull request so SonarQube checks those lines.

See [case evidence](evidence.md) in the run folder.

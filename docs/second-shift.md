# Second shift plan

The first shift is the submission evidence. [Replay checkpoint extract](replay.json) contains the saved Omega audit, comparison and confirmation results for the 799 cases. [PR 3 decision](pr-3.jsonl) records the later pre-merge check. [GitHub PR 3](https://github.com/anushaprakash10/FalseGreen/pull/3) brought the 62 tests to main.

## Original plan for the second shift

- Give priority to files with open SonarQube issues. Within the same issue count, prefer the 1,009 cases absent from the first completed set. Keep every case in the queue and preserve the order on resume.
- Count previously unseen cases completed. Compare detection on those same cases before and after any new patch. Count distinct additional assertions and report how many proposals passed only after a correction. The first shift already changed the suite, so comparing raw totals between nights would be misleading.
- Historical policy (since removed). For a rejected expected value, let Tirion correct it once within the existing three-attempt budget. Never feed it the observed output. Keep the original, mutation, reviewer and quality checks.
- Report no gain if nothing new passes. A second run cannot replace the first run’s log, extend its duration or turn repeated experiments into new cases.

After preflight on a clean, analyzed main checkout with no active shift, use `npm run overnight -- --unseen-first`. The published first-shift results supply the completed IDs. A new timestamped directory stores the new evidence. The dashboard follows the new run. The archive stays intact. Standard overnight and rehearsal commands retain their usual order.

All previously unseen cases in this archive are formatting variants. The 159 direct precision cases were already visited. Test the revised precision wording separately. A passing proof may still be held if the Reviewer cannot independently infer the precision from the contract.

## Second shift results

At `176f024`, the local 8B worker ran from 2026-12-21 17:55:21 UTC to 2026-12-22 00:11:03 UTC. The first and last main scans matched the revision and passed. The event span was 6h 15m 41s with zero restarts and a longest gap of 96.2 seconds. Of 1,808 queued cases, 267 finished and 1,541 were not reached. All 267 were outside the first shift and exercised money formatting.

| Outcome | Cases |
|---|---:|
| Passed the four checks and nominated | 23 |
| Failed on the original | 239 |
| Existing suite caught the change | 1 |
| Inspector failed twice | 4 |

The four failures were BIF refund, CUP scale, CVE refund and EUR refund. Ten Inspector errors and six case retries left four unresolved. The historical logs lack sufficient detail to identify the underlying exception. The time requirement was met, but the worker treats failed cases as a nonzero exit.

The [post-run replay](second-replay.json) compares the same 267 mutations using the original tests from `176f024` and the 23 added assertions. Detections increased from 1 to 25 without losing any prior detection. The BTN assertion for 10001 minor units expects 100.01 and catches both scaling and truncation changes. Multiple cases exercise the same code. These are seeded defects, and this sample does not establish that 8B is better than 4B.

No expected-value correction succeeded in 239 attempts. Future runs stop immediately on an original-code rejection. Four tests did succeed after choosing different inputs against surviving mutations, so those retries remain. The dashboard separates worker errors from rejected assertions and shows replay counts for each historical baseline.

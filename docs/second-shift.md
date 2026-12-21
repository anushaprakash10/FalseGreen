# Second shift plan

The first shift is the submission evidence. [Replay checkpoint extract](replay.json) contains the saved Omega audit, comparison and confirmation results for the 799 cases. [PR 3 decision](pr-3.jsonl) records the later pre-merge check. [GitHub PR 3](https://github.com/anushaprakash10/FalseGreen/pull/3) brought the 62 tests to main.

## What would justify a second shift?

- Give priority to files with open SonarQube issues. Within the same issue count, prefer the 1,009 cases absent from the first completed set. Keep every case in the queue and preserve the order on resume.
- Count previously unseen cases completed. Compare detection on those same cases before and after any new patch. Count distinct additional assertions and report how many proposals passed only after a correction. The first shift already changed the suite, so comparing raw totals between nights would be misleading.
- For a rejected expected value, let Tirion correct it once within the existing three-attempt budget. Never feed it the observed output. Keep the original, mutation, reviewer and quality checks.
- Report no gain if nothing new passes. A second run cannot replace the first run’s log, extend its duration or turn repeated experiments into new cases.

After preflight on a clean, analyzed main checkout with no active shift, use `npm run overnight -- --unseen-first`. The published first-shift results supply the completed IDs. A new timestamped directory stores the new evidence. The dashboard follows the new run. The archive stays intact. Standard overnight and rehearsal commands retain their usual order.

All previously unseen cases in this archive are formatting variants. The 159 direct precision cases were already visited. Test the revised precision wording separately. A passing proof may still be held if the Reviewer cannot independently infer the precision from the contract.

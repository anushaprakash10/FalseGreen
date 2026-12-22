# Building FalseGreen

20 December 2026 · Night Shift

Tirion CLI generated the checkout module, the isolated Node runner, the first mutation matrix, the Omega workflow and agent wrappers, state storage, repair worker and report drafts. We used ask mode and reviewed the proposed code before writing it to disk. The local Qwen3 4B model struggled with unattended file editing. For some development tasks a local adapter constrained the output format. Some incomplete drafts were recovered and corrected before integration.

Codex supplied task specifications, integrated the modules, corrected generated code, ran regressions and checked cleanup. Claude Code with local Qwen3 reviewed false positives. That early local review used no hosted inference. Later Claude Desktop reviews used the existing subscription.

## What the checks caught

- The initial discount calculation applied the threshold to the discount instead of the purchase amount. Sample tests cover the amount above the threshold.
- The first runner draft used fixed paths. The integrated runner creates a fresh directory per invocation and removes it in a finally block.
- The first matrix draft failed to distinguish the four inputs. All three boundary cases now require exit codes 0, 0, 0, 1 in order, with the final error attributed to the new assertion.
- Tirion omitted the optional semicolon on a valid delivery check. The first run withheld it. Replaying the saved proposal under the corrected validator caught the mutation. An extra statement is still rejected.
- Checkpoint recovery uses Omega's runner plus per-task JSON. A process killed before saving an in-flight result may retry that task. The app has no automatic remote side effects.

## Tirion sessions, files and commits

Session ids come from local Tirion transcripts, which stay private. Git confirms only which commit first recorded each id in these notes, and which code files that commit changed. Every listed commit also contains Codex corrections and integration, so a row does not mean Tirion wrote the whole file. The last column is our mapping from the drafted task to the most likely file; git cannot separate it further.

| Tirion session | Drafted | Recorded in | Most likely file(s) |
| --- | --- | --- | --- |
| sess_7d582bcfbc2966c2 | Omega workflow draft | 76b4dd1 | workflow.mjs |
| No id recorded in the original notes | First checkout sample, runner, mutation matrix, agent wrappers, state, repair worker, report | 8daf775 to 17e6dc7 | engine, isolate, workflow, state, agents, nightly, repair, night, schedule, sonar, dashboard/* |
| sess_d220e0423a4f6295 | Explicit postal ordering after a SonarQube finding | f8b1f17 | postal.mjs |
| 7c5fec79485042a4 | Literal parser | 527ddab | literal.mjs |
| 45d99b0936d1b869 | Retry loop | 527ddab | loop.mjs |
| b49b7a4d803b740e | Schema adapter | 527ddab | relay.mjs |
| 0cf98ab80879253c | Report digest | 527ddab | dashboard/handoff.js |
| 094d6d8998c57a3f | Outage handling | 527ddab | outages.mjs |
| dd263849d0752ff6 | Agent handoffs | 527ddab | nightly.mjs (can't be separated from other edits) |
| 3adc098a2d446e07, 780870f1ffa96e9c, 5a946f9c14c4f44c | Narrower inputs, no repeated guesses | 045298a | focus-schema.mjs, neighborhoods.mjs, named.mjs, repair.mjs |
| c8bdb7a6c713bc6c, 41cd6769a0489d40 | Reviewer adjudication and prompt order | 8ed4005 | agents.mjs |
| 065fb38e07860720 | Extra money-format faults | 8ed4005 | reserve.mjs, formatting.mjs |
| c8f0f205988f840e, b3fcff3594c3e4c1, 20c3f0dae343eb87 | Comparison, timeline checks, assertion classifier | 8e8e29c | replay.mjs, impact.mjs, evidence-gate.mjs, detect.mjs |
| Overnight worker (runtime, not a dev session) | 62 sample assertions | d0ac261 | sample/check.mjs, sample/postal-check.mjs, sample/money-check.mjs |

Not from Tirion: `dashboard/handoff.js` and `dashboard/report.js` as rewritten in 8e8e29c (Claude Desktop, reviewed by Codex), most tests and most documentation (Codex).

## References

[Omega workflow recovery](https://github.com/future-agi/omega/tree/main/examples/cookbook/39-crash-safe-workflow) · [Local provider](https://github.com/future-agi/omega/blob/main/docs/public-docs/integrations/models/ollama.md) · [Tirion CLI automation](https://www.tirioncode.com/docs/automation/)

## Integration audit

- The [Night Shift starter](https://www.wemakedevs.org/hackathons/nightshift) describes a Node project with the three Future AGI libraries. FalseGreen uses Omega Core directly. SDK and Memory are installed. Durable state is stored in files. The operator launches the shift manually and the worker owns the unattended loop. No cron daemon or hosted model is required.
- The unmodified main gate failed on [17e6dc7](https://github.com/anushaprakash10/FalseGreen/commit/17e6dc7) for duplicated currency data. [723dbd6](https://github.com/anushaprakash10/FalseGreen/commit/723dbd6) grouped the data. Sonar then flagged sort ordering. [2edd582](https://github.com/anushaprakash10/FalseGreen/commit/2edd582) specified the comparator and passed. These are separate from the tests generated by the agents.
- Tirion drafted the evidence explanations, handoff, PR gate and test bundling logic. Codex checked the API response shape, corrected draft assumptions, replayed the two assertions and integrated the changes. Claude Code running local Qwen suggested explaining intended failures next to the evidence. The verifier and process exit codes determine the result independently of the model's prose.
- The dashboard shows the selected run's historical revision. Later commits and checks do not rewrite evidence. The public rehearsal log contains only workflow events. Per-step transcripts stay local.

### Agent discovery revision

The commit introducing loop.mjs used local Tirion ask sessions on Qwen3 4B. Literal parser 7c5fec79485042a4, retry loop 45d99b0936d1b869, adapter b49b7a4d803b740e, digest 0cf98ab80879253c, outage handling 094d6d8998c57a3f and handoffs dd263849d0752ff6 were design and code drafts. Codex substantially corrected validation, retry conditions, schema forwarding, workflow integration, tests and documentation. Claude Desktop challenged the stored answers and reviewed the changes. The [recovery trace](../runs/recovery/events.jsonl) and [process log](../runs/recovery/process.log) predate this revision. The interruption was during review and earlier completed stages were preserved.
The postal comparator follow-up came from Tirion sess_d220e0423a4f6295 after the PR scan flagged implicit sorting.

The 12-case rehearsal at f8b1f17 finished with two already detected, ten withheld, no new verified tests and zero worker failures. Repeated guesses prompted three further Tirion drafts (3adc098a2d446e07, 780870f1ffa96e9c, 5a946f9c14c4f44c). Codex corrected how the arguments are extracted and normalized, wired in the model schema and added regressions. Numeric comparison candidates now include adjacent integers. Currency and country are bound to the changed branch. Surviving numeric and postal inputs are excluded on retry. The model must still infer the original return value.

### Overnight readiness

Tirion sessions c8bdb7a6c713bc6c and 065fb38e07860720 drafted reviewer adjudication and additional money-format faults. Codex connected the Omega helper, corrected scaling, conditions and input bounds, and checked the new cases. A separate local replay of the 045298a proposals nominated all five verified assertions for human review and held all five failed suggestions. The earlier rehearsal evidence is unchanged.

Claude Desktop requested a contradiction control. The first reviewer missed it, so Tirion session 41cd6769a0489d40 and Codex revised the prompt and response order. Final review sees the contract and assertion without the execution verdict. It correctly escalated two synthetic contradictions and accepted the compatible control. Failed proofs are held deterministically before any model vote. We also added three reserve cases to rehearsal, tests for mutation observability and deduplication of reviewable assertions.

### After the overnight run

The generated tests in d0ac261 are the unchanged 62 Tirion assertions exported by the Omega workflow at 145f07d. The new comparison uses Omega to audit the timeline, replay both suites and check the nominated targets. Tirion sessions c8f0f205988f840e, b3fcff3594c3e4c1 and 20c3f0dae343eb87 drafted the comparison, timeline checks and assertion classifier. Codex corrected substantial draft errors including single-case counting, treating ISO dates as numbers and rejecting equal timestamps, integrated the workflow and wrote regression checks. Claude Desktop edited dashboard/handoff.js and dashboard/report.js. Codex reviewed those changes and tightened handling of missing gate evidence. The revised reports are separate from the originals.

The archive includes the UTC log and manifest, original report and appendix, test patch, and selected outcome fields. The second report uses those outcome fields. Private model transcripts and checkpoints are excluded. The two base gate snapshots refer to one analysis. The generated tests require a separate PR scan.

## Follow-up review

Tirion session sess_3bab12d0f373b3d4 drafted correction feedback and queue priority. Codex fixed the reversed ordering and unstable tie handling, replaced a placeholder currency explanation, and connected the policy to the shift and retry loop. Claude Desktop drafted the session table, recovery instructions and test/second.test.mjs. Codex checked the instructions, added process checks and compared archived evidence to the local originals. The new policy does not describe the earlier run.

Claude Desktop also identified and corrected duplicate proof logging on checkpoint reuse and added a regression for interrupted retries. A crash before a checkpoint is saved can still cause unfinished work to be retried.

Tirion session `sess_4f0bbc31355a9ca6` drafted the local model selector, template renderer, installed digest lookup and resume comparison with local 4B. Codex tightened template and checkpoint validation, wired the module into both workers and added regression checks. Claude Desktop reviewed the paired comparison and recommended opt-in 8B and restart safeguards.

### Second-night follow-up

Local Tirion with Qwen3 4B drafted the contract guard (`sess_ca0a89c464410b98`), health summary (`sess_9959406f08968894`), Inspector retry and review policy (`sess_3dfe3223ab087761`) and replay display (`sess_6ce6f2a3976c1cfa`). The overnight Tirion worker supplied the 23 assertions. Codex corrected parsing, decimal placement, event counts, reviewer vetoes and rendering, integrated the changes, and added regression tests. Claude Desktop reviewed the changes independently.

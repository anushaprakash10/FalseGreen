# FalseGreen

What happens if free shipping starts one cent too late? FalseGreen tests the tests. It runs small boundary changes against a checkout sample in disposable directories, asks for one new assertion, then compares outcomes on clean copies.

**[While you slept · Open the interactive morning brief](https://anushaprakash10.github.io/FalseGreen/)** · [Watch the 2-minute demo](https://youtu.be/Vr6n4_a1IMA)

Start with the refund question, then open the cases Omega held. Look for the Australian postcode the Reviewer misread. Switch to 22 December for the four errors and the correction attempts that went nowhere.

### How the brief is made

The two public pages were generated after the shifts from their archived logs, manifests and results (the second shift uses its evidence appendix). The original Markdown reports are preserved. Later replay and merge outcomes are marked separately. Use a full checkout and Node 24 to run `node archive-brief.mjs`, then open `runs/brief-site/index.html`. No models, account or new overnight run required.

Future completed batches write a standalone `morning.html` alongside `morning.md` and the case evidence. Open it in the same folder so the relative links work. The local dashboard also offers the current brief and both archived nights. New runs stay local. The HTML contains test inputs, assertions and model explanations, so review it before sharing. Only the archived pages include subsequent outcomes and the first night's recorded refund exercise.

Tirion drafted the milestone and decision helpers (sessions `sess_33b4ad94e64adfdd` and `sess_67e256c77445802a`). Codex corrected event matching, completed escaping, and built the report UI, archive adapter, tests and integration. Claude Opus suggested the decision queue, failure breakdown and two-night view.

[Second overnight report](runs/shift-176f024/morning.md) · [UTC log](runs/shift-176f024/events.jsonl) · [Replay results](docs/second-replay.json)

On the second night, 23 new assertions caught 24 extra seeded changes across 267 money-formatting cases. Four cases ended in Inspector errors. Run `node second-replay.mjs` in a full clone to compare 1 detection before with 25 after. Many checks repeat boundary inputs across currencies. Each night covered different cases.

In future runs the Omega Inspector chooses a money input from the allowed domain. After two malformed responses, it records a fallback and supplies a general strategy. Service failures still surface. For verified money-formatting proposals, the Reviewer checks decimal placement against the written rule using integer digits. It also asks the model to predict the formatted text without seeing the candidate output. Disagreements require manual review. A small local 8B probe held two of three correct assertions. A hold means the model could not confirm the output. Historical decisions remain unchanged.

## The last day for a refund

A customer asks for a refund on day 30. Changing `<=` to `<` quietly denies it. The checkout tests stayed green. Tirion first tried day 31, which both implementations rejected. Omega sent that outcome back. Tirion tried day 30, and only the altered copy failed. See the [actual attempts](runs/shift-145f07d/review/refund.md).

**From 8 to 98 detections across the same 799 deliberate changes.** The separate replay measures what the 62 proposed assertions add. The original six-hour run ended before that comparison. Many cases exercise the same money formatter. These figures describe this corpus, not production bugs or general coverage.

| Work on 21 December 2026 (IST) | Evidence |
| --- | --- |
| 01:47 to 08:02 · 6h 15m 10s · no restart | [Original UTC log](runs/shift-145f07d/events.jsonl) · [Manifest](runs/shift-145f07d/manifest.json) |
| 799 completed · 1,009 unstarted at cutoff | [Original report](runs/shift-145f07d/morning.md) · [Original appendix](runs/shift-145f07d/evidence.md) |
| 96 verified · 34 held by Reviewer · 62 nominated | [Updated report](runs/shift-145f07d/review/morning.md) · [Review rationales](runs/shift-145f07d/review/evidence.md) · [Patch](runs/shift-145f07d/proposals.patch) |

[Saved Omega replay](docs/replay.json) · [PR 3 check](docs/pr-3.jsonl) · [Recovery drill](docs/recovery.md) · [Second shift results](docs/second-shift.md)

### Reproduce the comparison

Use Node 24 in a full Git clone with commits `145f07d` and `176f024` available. After `npm ci`, run `npm run dashboard` to browse the archived results on a fresh checkout. Run `npm run replay` to have Omega check case order and duration, compare both suites on disposable copies and verify the nominated tests' targets. This path needs no model or API key. It executes the trusted checkout sample. Allow several minutes. A new local run takes priority over the archive.

The patch tests this store’s explicit display snapshot, including zero decimal places for ALL, COP and HUF. Check that policy before using it elsewhere. The overnight run generated no successful direct precision fixes. It verified only two of 436 fractional currency formatting cases. Of the 695 automatic rejections, 638 failed on the original. The updated report was regenerated from the original outcomes after the shift. The original evidence has been preserved.

## Scope

This is an early Night Shift build. The bundled JS sample uses integer cents. Standard shipping is 599 below 5000 and free from 5000. A 10% discount starts at 10000 and rounds down. Refunds include day 30. Shipping, discount and refund inputs must be nonnegative safe integers. The display formatter also handles signed refunds. These explicit contracts form a focused benchmark. They do not measure overall test coverage. Run only on trusted inputs. A temporary directory isolates file changes but is not a security sandbox.

| Implementation | Existing suite | With proposed assertion |
| --- | --- | --- |
| Original | Pass | Pass |
| Mutant | Pass | Fail at the new assertion |

We count only this pattern. A surviving mutant is a lead for test review, not a confirmed production bug. No automatic merges.

## Development

Built during Night Shift (first commit 20 December 2026 IST) with Tirion CLI on local Qwen3 4B via Ollama. Roles, plainly:

- **Tirion** drafted the first modules (checkout sample, runner, mutation matrix, Omega workflow, agent wrappers, state, repair worker) and later drafts of the parser, retry loop, adapter, reviewer and replay. At runtime it is the only component that proposes tests. Every one of the 62 merged sample assertions ([d0ac261](https://github.com/anushaprakash10/FalseGreen/commit/d0ac261)) was exported unchanged from the patch built from Tirion’s structured proposals.
- **Codex** wrote task specifications, integrated and substantially corrected Tirion drafts, and wrote most regression tests and documentation.
- **Claude Desktop (Opus)** reviewed design and evidence and wrote `dashboard/handoff.js` and `dashboard/report.js` in [8e8e29c](https://github.com/anushaprakash10/FalseGreen/commit/8e8e29c) directly, not through Tirion. **Claude Code** with local Qwen gave an early review.
- **Future AGI Omega** runs the agent workflow (Inspector, Reviewer, checkpointed steps). No hosted inference key is needed.

The [session → files → commits table](docs/development.md#tirion-sessions-files-and-commits) shows what git can confirm. The integration claim covers changes the agents generate: Tirion proposes, the verifier executes, a pull request must pass the SonarCloud check, and a person merges. It does not claim that every line of FalseGreen itself came from Tirion.

## Run locally

Use Node 24, npm, Tirion CLI and Ollama with qwen3:4b installed. From a clean checkout run the following in two terminals.

```sh
OLLAMA_NO_CLOUD=1 OLLAMA_NUM_PARALLEL=1 ollama serve
```

```sh
npm ci --ignore-scripts
npm test
npm start -- promotion
```

The bundled local profile points Tirion to 127.0.0.1. No provider key is required. The Inspector suggests a boundary, Tirion proposes a test, and the Reviewer evaluates the recorded result. The verifier accepts only typed literal arguments and an expected literal for one of six known functions. It reconstructs the assertion and checks actual behavior without an answer key. The report and evidence live under runs/ and stay local. Use one worker per checkout.

## Recovery

**No model needed.** `node --test test/recovery.test.mjs` starts a separate Node process, sends it `SIGKILL` during the second Omega step, starts it again and asserts the first step ran exactly once.

**Full pull-the-plug rehearsal.** Use a dedicated, idle checkout: a separate clone or worktree at a commit SonarQube Cloud has analysed (for example main), with no `runs/worker.pid`, never the checkout running a qualifying shift. You also need Ollama with qwen3:4b, Tirion and network access to SonarCloud. Then run three commands from the root of that checkout.

```sh
npm run rehearse
```

In a second terminal in the same checkout, wait until a later case is in `repair` (dashboard, or `tail -f` on the printed folder's `events.jsonl`), then:

```sh
pid=$(cat runs/worker.pid) && test "$pid" -gt 1 &&
  ps -p "$pid" -o command= | grep -Eq 'node night[.]mjs rehearsal$' &&
  test "$(lsof -a -p "$pid" -d cwd -Fn | sed -n 's/^n//p')" = "$(pwd -P)" &&
  kill -9 "$pid"
```

```sh
npm run resume
```

`runs/worker.pid` can be stale. The command checks the worker command and checkout before signaling it. What to check afterwards:
- The run's `events.jsonl` has one `resume` event, and `manifest.json` shows `restarts: 1`.
- No finished case starts again.
- In the interrupted case's own `events.jsonl`, completed steps show `reuse` or are skipped, and only the interrupted step restarts.

`kill -9` stops only the worker. Its Tirion child can keep running until it exits, but its answer is lost because the adapter died with the worker. A temporary `local/worker-*` folder may be left behind. Resume refuses a changed or dirty commit. The tracked [recovery trace](runs/recovery/events.jsonl) comes from earlier code at 527ddab, where the process was killed during review. In the demo's rehearsal on c162a30, a monitor script sent the `kill -9`, not a person. See the [monitor and checkpoint excerpt](docs/recovery.md).

## Evidence and limitations

- **Six-hour run:** [runs/shift-145f07d](runs/shift-145f07d/) is the 21 December run at 145f07d. It ran 6h 15m 10s with no restart, 0 retries and a longest event gap of 31.6 s. The gate was OK on the same commit at start and end. The log, manifest, original report, original appendix and patch match the originals byte for byte. `results.json` holds selected outcome fields, and `review/` is regenerated from them.
- **Generation limits:** of 791 cases that reached Tirion, 96 verified and 638 proposals failed on the original code. By family, 0 of 159 direct precision cases and 2 of 436 fractional formatting cases verified. The Reviewer held 34 verified tests, and some of its written reasons misread the assertion.
- **Measured on this corpus only:** the 8 → 98 replay counts 799 controlled mutations of one sample app, not production bugs or general coverage.
- **What tests pin:** each test pins the sample's current behaviour, including its CLDR currency precision.
- **Not proven here:** the separate rehearsals, the recovery trace and the pull-request checks under `runs/pr-*` (local) are not part of the six-hour log. Sponsor feedback and submission links are outside this repository.

## Overnight operator guide

### Choose a local model

Omega and the headless Tirion worker share one setting. The default is `qwen3:4b`. With `qwen3:8b` installed locally, run these in the same shell on a clean, scanned main commit.

```sh
export FALSEGREEN_MODEL=qwen3:8b
npm run preflight
npm run rehearse
```

For an interrupted rehearsal use `FALSEGREEN_MODEL=qwen3:8b npm run resume`. The manifest pins the tag and Ollama digest. A different model, a changed digest or an older checkpoint without this identity requires a fresh run. Use `unset FALSEGREEN_MODEL` to restore 4B for future runs. There is no cloud fallback.

On 9ae4abe, two paired 15-case comparisons yielded three nominated tests per 8B run versus one per 4B run. Both caught one of the three previously unseen formatting cases. The larger model took 17–19 minutes versus 10–12 minutes locally. These small samples do not establish which model catches more defects per night.

Use Node 24, the bundled local Tirion profile and a running local Ollama server with the selected model. Use a clean checkout of the scanned commit. No cloud LLM or Sonar token is needed. The following commands assume macOS.

```sh
npm run dashboard
```

Open http://127.0.0.1:4173 in your browser. Leave this read-only server open. In a second terminal in the project root, run these commands individually.

```sh
npm run preflight
npm run rehearse
```

Preflight checks Git, the Tirion executable, the local model and the public [SonarQube Cloud analysis](https://sonarcloud.io/project/overview?id=anushaprakash10_FalseGreen). Rehearsal now runs 15 cases (12 core and 3 reserve) across checkout, postal validation, precision and formatting. The first 740 cases include 648 generated currency variants, so compare mutation sites as well as counts. Inspect the evidence and worker failures before starting a fresh shift. Local edits are allowed in rehearsal only, and keep results on hold.

For a recovery demonstration, follow [Recovery](#recovery) in a dedicated checkout. Resume reads runs/current.json, and starting a fresh shift changes that pointer. Do not interrupt the qualifying run.

Plug in the Mac, keep its lid open and internet available, disable scheduled restarts for the run if applicable, and allow at least seven hours. Start once from a clean, passing revision.

```sh
npm run overnight
```

This uses caffeinate -i for the worker lifetime. Leave the worker, model and checkout alone. No replies or manual restarts. The queue stops taking new work after 6h15 or when exhausted, whichever comes first. A case in progress can finish. There is no idle padding. Performance varies. An early finish or resumed run cannot establish six uninterrupted hours. Check for sleep or long gaps yourself even when the duration check passes.

### What to inspect in the morning

- runs/overnight-*/events.jsonl records UTC handoffs, attempts and results. manifest.json records the commit, queue, timestamps, restarts and gate snapshots. Inspect these before publishing evidence. Keep model transcripts, checkpoints and machine paths private.
- morning.md and the dashboard summarize evidence. Open an experiment for the mutation and four process exit codes. A failed worker, a pre-existing detection or an unexpected suggestion never earns verification. After three consecutive worker failures the worker checks Ollama with backoff, retries if available and pauses with a partial report on persistent failure. Detailed outcomes live in evidence.md.
- The scheduler prioritizes files with more unresolved findings from the first 100 returned by SonarQube. Inspector receives matching rule IDs. Tirion drafts the assertion. The deterministic verifier runs only allowlisted assertions. Omega Inspector and Reviewer run via runAgent inside workflow tools. Reviewer escalation vetoes patch export. Tirion sees the source, mutation, current tests and strategy. A temporary loopback adapter requests typed JSON from Ollama. Only validated literals are compiled. Within three attempts, invalid proposals and surviving mutations can be revised. A proposal rejected by the original goes directly to human review. The second shift recorded zero successful expected-value corrections in 239 attempts. The final decision requires local verification and matching green main analyses at both ends. A missing final analysis holds all proposals. Unpublished tests have no independent cloud gate. Review before applying.
- The dashboard is local and read-only. Export saves a Markdown copy in your browser downloads. To stop the server press Ctrl+C. Never commit the entire runs directory.

### Benchmark

The suite includes three checkout boundaries, two postal-validation changes per supported destination and currency precision changes checked against Node Intl. The purpose is to examine explicit contracts. It does not discover arbitrary application rules. Postal examples adapt [validator.js test vectors](https://github.com/validatorjs/validator.js/blob/9ff342479591ca5a43cb30000195bcf55c1bbed9/test/validators.test.js) under the [MIT license](sample/VALIDATOR-LICENSE.txt). Where needed an invalid example was constructed by appending an exclamation mark.

The overnight queue rotates among contracts with equal Sonar priority. It also tests whether refunds lose a minus sign, zero amounts disappear or one minor unit rounds to zero for each supported currency. These formatting witnesses insert the decimal separator using integer text independently of the sample's floating-point formatting. The queue is finite. The report denominator is available work, and the duration target may end a shift with unprocessed cases.

## From a surviving bug to a tested change

A green result for the original and a missed bug on the altered copy exposes a gap. A proposed test succeeds only if the original still passes and the deliberate bug is caught at that exact assertion. A skipped test was never executed. Local verification and SonarQube approval are separate decisions.

1. Omega prioritizes files with SonarQube findings. Its Inspector suggests inputs. Only the headless Tirion worker drafts test changes. The verifier accepts the precise contract assertion and runs it against both copies. No model output is evaluated directly.
2. After a matching green final main check, the worker deduplicates verified tests, checks the combined suite on the original and writes a local `proposals.patch` in the shift folder when there are eligible changes. The patch may touch only the three sample test files. A human reviews it, runs `git apply --check` on the matching revision and applies it on a separate branch. Run `npm test` before opening a pull request.
3. GitHub protects main, including administrators. It requires an up-to-date pull request and the SonarCloud Code Analysis check from app 12526. No automatic merges. On this repository, run `npm run check-pr -- NUMBER` with the real PR number. Omega checks the current head, app identity and merge status again, saving its dated decision under runs/. A pending, missing or outdated check holds the proposal. A later push requires another check.

[Build notes](docs/development.md) · [Short rehearsal evidence](docs/rehearsal.jsonl) · [SonarQube](https://sonarcloud.io/project/overview?id=anushaprakash10_FalseGreen)

The short rehearsal on 2edd582 ran for 4 minutes 36 seconds, with a retry. It produced two verified suggestions and one withheld suggestion. The new sample tests for free shipping at 5000 cents and postal code AD100 came from that run. The precision proposal returned a string instead of the required number and was withheld. On subsequent runs the two accepted cases should read as already covered. This rehearsal cannot substitute for the six-hour log.

### Reading the time evidence

Recorded work starts at the first experiment and ends at the last finished one. The report shows the largest gap between consecutive events, distinct completions, retries and restarts. Startup and report generation cannot extend the measured work span. The six-hour indicator also checks the run type, completion count and restarts. A long model call can leave a gap. Inspect the actual UTC events and check for sleep or manual intervention before making an unattended claim. No heartbeat or idle wait adds work to the queue.

### Mixed rehearsals

Both runs used the same 12 cases on a feature branch. Neither counts toward the six hours. The [first log](runs/rehearsals/f8b1f17/events.jsonl) records zero verified tests. With named inputs and narrower choices, the [second log](runs/rehearsals/045298a/events.jsonl) records five verified, two already covered and five withheld in 5m25s. Both finished without worker errors. [Morning report](runs/rehearsals/045298a/morning.md) · [Case evidence](runs/rehearsals/045298a/evidence.md)

In the second run Tirion first chose day 31, which passed on both versions. After feedback it chose day 30. That assertion passed on the original and failed on the mutation. The Andorra case also verified on attempt two. Reviewer escalated four of the five verified tests, clearing only the JPY proposal. Export was held because the revision differed from main. Six revised attempts are separate from worker retries. The queue may finish in under six hours on a fast machine. Measure actual processing time before relying on it.

### Overnight queue

The 740 core cases are followed by 1,068 extra formatting mutations covering grouping, sign, carry, divisor, scale, trailing zeros and truncation. These are generated variants at the same formatting site, not additional source locations. With 1,808 cases the queue would need to average under 12 seconds per case to finish before six hours. The last rehearsal averaged 27 seconds including already-caught cases. Only actual UTC activity counts. There are no delay loops to extend the run.

Reviewable counts deduplicate identical assertions. The Reviewer checks compatibility with the business contract after all four execution checks. Conflicts, uncertainty, missing explanations and failed proofs are held. A compatible result can enter a local patch only after a matching green base analysis, fresh verification and combined suite check. Any eventual change needs a human and its own PR gate.

On a plugged-in Mac, use `caffeinate -is node night.mjs overnight` on a clean matching main. Locking the screen is fine. Leave the lid open, stay signed in and avoid sleep, restarts or changes to the checkout during the run.

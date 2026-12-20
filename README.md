# FalseGreen

What happens if free shipping starts one cent too late? FalseGreen tests the tests. It runs small boundary changes against a checkout sample in disposable directories, asks for one new assertion, then compares outcomes on clean copies.

## Scope

This is an early Night Shift build. The bundled JS sample uses integer cents. Standard shipping is 599 below 5000 and free from 5000. A 10% discount starts at 10000 and rounds down. Refunds include day 30. Inputs must be nonnegative safe integers. The three explicit boundary mutations are a focused benchmark, not a representative coverage score. Run only on trusted inputs. A temporary directory isolates file changes but is not a security sandbox.

| Implementation | Existing suite | With proposed assertion |
| --- | --- | --- |
| Original | Pass | Pass |
| Mutant | Pass | Fail at the new assertion |

We count only this pattern. A surviving mutant is a lead for test review, not a confirmed production bug. No automatic merges.

## Development

Built during Night Shift with Tirion CLI and local Qwen3 4B via Ollama. Codex provided specifications, integration, review and regression tests. Claude Code used the same local model for a separate review. Runtime agent orchestration uses Future AGI Omega. No hosted inference key is needed.

## Run locally

Use Node 24, npm, Tirion CLI and Ollama with qwen3:4b installed. From a clean checkout run the following in two terminals.

```sh
OLLAMA_NO_CLOUD=1 OLLAMA_NUM_PARALLEL=1 ollama serve
```

```sh
npm ci --ignore-scripts
npm test
npm start -- delivery
```

The bundled local profile points Tirion to 127.0.0.1. No provider key is required. The Inspector suggests a boundary, Tirion proposes a test, and the Reviewer evaluates the recorded result. A deterministic allowlist based on the published rules limits the tests we execute. This protects the sample from arbitrary model output but limits the prototype to known boundaries. The report and evidence live under runs/ and stay local. Use one worker per checkout.

## Recovery

Run the same command after interrupting the process during a later stage. Compare the UTC events.jsonl and checkpoint.json in the printed experiment directory. A completed step keeps its saved result. An interrupted model call may restart. The recovery regression starts a separate Node process, kills it during the second Omega step and asserts that the first step was performed exactly once. No production repository writes or automatic pull requests.

## Event evidence

This is a development build. The short local regression tests do not establish the required six unattended hours. SonarQube Cloud, the passing main quality gate, public run evidence, recorded demo and sponsor feedback must be verified separately before submission.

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

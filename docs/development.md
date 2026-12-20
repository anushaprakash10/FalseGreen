# Building FalseGreen

20 December 2026 · Night Shift

Tirion CLI generated the checkout module, the isolated Node runner, the first mutation matrix, the Omega workflow and agent wrappers, state storage, repair worker and report drafts. We used ask mode and reviewed the proposed code before writing it to disk. The local Qwen3 4B model struggled with unattended file editing. For some development tasks a local adapter constrained the output format. Some incomplete drafts were recovered and corrected before integration.

Codex supplied task specifications, integrated the modules, corrected generated code, ran regressions and checked cleanup. Claude Code with local Qwen3 reviewed false positives. No separate Anthropic inference was used.

## What the checks caught

- The initial discount calculation applied the threshold to the discount instead of the purchase amount. Sample tests cover the amount above the threshold.
- The first runner draft used fixed paths. The integrated runner creates a fresh directory per invocation and removes it in a finally block.
- The first matrix draft failed to distinguish the four inputs. All three boundary cases now require exit codes 0, 0, 0, 1 in order, with the final error attributed to the new assertion.
- Tirion omitted the optional semicolon on a valid delivery check. The first run withheld it. Replaying the saved proposal under the corrected validator caught the mutation. An extra statement is still rejected.
- Checkpoint recovery uses Omega's runner plus per-task JSON. A process killed before saving an in-flight result may retry that task. The app has no automatic remote side effects.

## References

[Omega workflow recovery](https://github.com/future-agi/omega/tree/main/examples/cookbook/39-crash-safe-workflow) · [Local provider](https://github.com/future-agi/omega/blob/main/docs/public-docs/integrations/models/ollama.md) · [Tirion CLI automation](https://www.tirioncode.com/docs/automation/)

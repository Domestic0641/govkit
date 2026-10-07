<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: continue-operate

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Reusable OPERATE determination is available as context. Route: `continue-operate`.

## What this action requests

- **Facts shown to the agent:** `git.branch`
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).


Every action fact is delivered to the agent. Command observations precede selection and remain separate.

## Rules

- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame) — reference link delivered without its body.
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop) — reference link delivered without its body.
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) — reference link delivered without its body.

## Instruction preview — formatted Markdown

The following is the full CLI instruction output assembled by the same formatter the command uses: Command result (mode/frame and recording status), Selected action, then Agent instructions with requested facts and rules. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently updates the result section with its actual append outcome. Links are rebased for this review file.

## Command result

- **Working mode:** OPERATE
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.continue-operate

## Agent instructions

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If the request would change capability behavior, its contract or protected meaning, or the intended mode is unclear or needs to change, stop affected work and resolve and directly submit the complete authorized determination.

Otherwise ensure the requested operation and scope have explicit user direction or approval. Use sufficient approval already given; ask only if the scope or permission is missing or unclear. Then continue performing the accepted-purpose operation under the applicable project procedures and safeguards.

If required mode, target, entry or permission is missing, ask an exact Governance clarification and pause dependent work. Use the marker and single-use rules in the establishment procedure; do not retrieve merely for submission syntax. Explicit CLI preparation remains available for missing facts or recovery.


Referenced rules:
- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval)

## Facts

### Git branch (`git.branch`)

Branch:

```
change/example-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/continue-operate.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/continue-operate.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: continue-operate

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Reusable OPERATE determination is available as context. Route: `continue-operate`.

## What this action requests

- **Facts shown to the agent:** None requested by this action.
- **Additional action facts used without printing:** None requested by this action.
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).


Internal facts, if requested, are explicit action observations omitted from visible output. They are not the pre-selection routing observations. Current governance action declarations request no internal facts.

## Rules

- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame) — reference link delivered without its body.
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop) — reference link delivered without its body.
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) — reference link delivered without its body.

## Instruction preview — formatted Markdown

The following is the full CLI instruction output assembled by the same formatter the command uses: mode/frame summary, action instructions, requested visible facts and pre-append recording status. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently adds its actual append result. Links are rebased for this review file.

- **Working mode:** OPERATE

Action: governance.continue-operate

OPERATE uses established capabilities for their accepted purposes, including related questions, diagnostics and inspection.

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If the request would change capability behavior, its contract or protected meaning, or the intended mode is unclear or needs to change, stop affected work and run `./osgk governance.confirm-frame establish`.

Otherwise ensure the requested operation and scope have explicit user direction or approval. Use sufficient approval already given; ask only if the scope or permission is missing or unclear. Then continue performing the accepted-purpose operation under the applicable project procedures and safeguards.


Referenced rules:
- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval)

History context: available. Recording: unknown; SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/continue-operate.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/continue-operate.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: continue-direct

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Reusable DIRECT determination is available as context. Route: `continue-direct`.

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

- **Working mode:** DIRECT

Action: governance.continue-direct

DIRECT changes capabilities or protected meaning through actions explicitly directed or approved by the user, outside governed workflows. Related questions and inspection remain DIRECT.

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If the intended mode is unclear or another mode is needed, stop affected work and run `./osgk governance.confirm-frame establish`.

Otherwise ensure the actual action scope has explicit user direction or approval. Use sufficient approval already given; ask only if it is missing or unclear. For added scope with new protected implications, follow [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) before acting. A scope change alone does not require changing the recorded mode.

Continue the approved work under the applicable placement, overlap, security, publication and artifact-owner safeguards. Stored mode grants no permission.


Referenced rules:
- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)

History context: available. Recording: unknown; SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/continue-direct.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/continue-direct.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

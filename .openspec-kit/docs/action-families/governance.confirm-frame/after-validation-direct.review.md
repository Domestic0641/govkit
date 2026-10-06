<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: after-validation-direct

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Submitted DIRECT determination passed current checks. Route: `validated-direct`.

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

Source-derived action instructions follow. This is not a live result: current mode/target/authority summaries, visible fact values and native recording outcomes are added by the command/adapter at invocation time. Any placement value below is explicitly a sample. Links are rebased for this review file; instruction text is otherwise rendered by the same action renderer.

Action: governance.after-validation-direct

The DIRECT determination is semantically validated. Session-history recording is reported separately. Ensure the actual action scope has explicit user direction or approval. If that approval is already clear, continue the approved work without asking again. Otherwise confirm the missing scope or permission with the user first. Apply [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) for any newly introduced protected implications, and preserve placement, overlap, security, publication and artifact-owner safeguards.


Referenced rules:
- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/after-validation-direct.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/after-validation-direct.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: after-validation-read-only

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Submitted READ-ONLY determination passed current checks. Route: `validated-read-only`.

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

- **Working mode:** READ-ONLY

Action: governance.after-validation-read-only

The READ-ONLY determination is semantically validated. Session-history recording is reported separately. Continue the standalone answer or inspection without mutation or operational effects, including discussion of protected meaning or named targets. Reuse this understanding if the user later authorizes a workflow. Questions within already authorized work retain that work's active mode.


Referenced rules:
- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval)

History context: SAMPLE: no usable prior history.. Recording: unknown; SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/after-validation-read-only.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/after-validation-read-only.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

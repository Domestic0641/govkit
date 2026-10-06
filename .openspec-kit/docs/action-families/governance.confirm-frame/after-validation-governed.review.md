<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: after-validation-governed

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Submitted GOVERNED determination passed current checks. Route: `validated-governed`.

## What this action requests

- **Facts shown to the agent:** None requested by this action.
- **Additional action facts used without printing:** None requested by this action.
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).
- **Parameter `placement`:** actual placement result.

Internal facts, if requested, are explicit action observations omitted from visible output. They are not the pre-selection routing observations. Current governance action declarations request no internal facts.

## Rules

- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame) — reference link delivered without its body.
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop) — reference link delivered without its body.
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) — reference link delivered without its body.

## Instruction preview — formatted Markdown

Source-derived action instructions follow. This is not a live result: current mode/target/authority summaries, visible fact values and native recording outcomes are added by the command/adapter at invocation time. Any placement value below is explicitly a sample. Links are rebased for this review file; instruction text is otherwise rendered by the same action renderer.

Action: governance.after-validation-governed

The GOVERNED determination is semantically validated. Session-history recording is reported separately. Apply the user's current limits and permission before continuing.

- For initial work or a new target/entry, read the selected entry skill and follow its admission checks.
- For the same continuing work, continue with the actual current workflow. Do not restart `authorizedEntry` just because it is still recorded.
- If that position is unclear, use workflow records, predecessor results and current user direction to resolve it. Stop affected work if it cannot be resolved safely.

The receiving workflow owns readiness, action scope, placement, approval, records and handoffs. Its permitted progress does not require a frame change.

Placement information: SAMPLE: matched; current and required branch change/example-change. This is not a current placement check..
The receiving workflow must qualify the checkout before lifecycle mutation. Follow its applicable placement or handoff procedure; the frame does not waive that gate.


Referenced rules:
- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval)

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/after-validation-governed.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/after-validation-governed.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: after-validation-governed

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Submitted GOVERNED determination passed current checks. Route: `validated-governed`.

## What this action requests

- **Facts shown to the agent:** None requested by this action.
- **Additional action facts used without printing:** None requested by this action.
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).
- **Parameter `placement`:** actual placement result. The procedure token `{{placement}}` is replaced with this command-produced string before delivery; it is not a fact ID or an agent judgment field. Missing/undeclared parameters refuse loading/rendering.

Internal facts, if requested, are explicit action observations omitted from visible output. They are not the pre-selection routing observations. Current governance action declarations request no internal facts.

## Rules

- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame) — reference link delivered without its body.
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop) — reference link delivered without its body.
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval) — reference link delivered without its body.

## Instruction preview — formatted Markdown

The following is the full CLI instruction output assembled by the same formatter the command uses: mode/frame summary, action instructions, requested visible facts and pre-append recording status. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently adds its actual append result. Links are rebased for this review file.

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized workflow:** osgk-change-execute
Authority evidence: SAMPLE owner direction: execute example-change; illustrative only, not actual authorization.
Selected entry skill: .agents/skills/osgk-change-execute/SKILL.md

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

History context: SAMPLE: no usable prior history.. Recording: unknown; SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/after-validation-governed.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/after-validation-governed.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

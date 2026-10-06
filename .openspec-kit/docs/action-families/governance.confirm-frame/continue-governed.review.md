<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: continue-governed

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Reusable GOVERNED determination is available as context. Route: `continue-governed`.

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

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized workflow:** osgk-change-execute
Authority evidence: SAMPLE owner direction: execute example-change; illustrative only, not actual authorization.
Selected entry skill: resolve through the current workflow

Action: governance.continue-governed

GOVERNED covers authorized work on this target, including its planning, discussion, inspection, review and related operations.

Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` to resolve the change.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.


Referenced rules:
- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval)

History context: available. Recording: unknown; SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/continue-governed.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/continue-governed.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

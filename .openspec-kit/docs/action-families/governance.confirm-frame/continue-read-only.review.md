<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: continue-read-only

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Reusable READ-ONLY determination is available as context. Route: `continue-read-only`.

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

Action: governance.continue-read-only

READ-ONLY answers standalone questions or inspects information without mutation or operational effects. It includes discussion of protected meaning or named targets before the user authorizes work on them.

Read the user's latest message in context and obey stops and limits immediately. If the intended mode is unclear, or the user now directs governed work or another activity requiring effects, run `./osgk governance.confirm-frame establish` before that work. Reuse relevant understanding from the discussion. Questions during already authorized GOVERNED, OPERATE or DIRECT work retain that active mode.

Otherwise continue the answer or inspection using permitted retrieval. A different standalone topic needs no mode change.


Referenced rules:
- [determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame)
- [continue or stop](../../../standards/workflow-rules.md#continue-or-stop)
- [working mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval)

History context: available. Recording: unknown; SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/continue-read-only.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/continue-read-only.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

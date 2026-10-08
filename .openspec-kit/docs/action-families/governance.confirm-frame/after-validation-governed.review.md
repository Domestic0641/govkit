<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: after-validation-governed

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Submitted GOVERNED determination passed current checks. Route: `validated-governed`.

## What this action requests

- **Facts shown to the agent:** None requested by this action.
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).


Every action fact is delivered to the agent. Command observations precede selection and remain separate.

## Rules

- [working state obligations common](../../../standards/governed-routing.md#working-state-obligations-common) — reference link delivered without its body.
- [continue governed](../../../standards/governed-routing.md#continue-governed) — reference link delivered without its body.

## Instruction preview — formatted Markdown

The following is the full CLI instruction output assembled by the same formatter the command uses: Command result (mode/frame and recording status), Selected action, then Agent instructions with requested facts and rules. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently updates the result section with its actual append outcome. Links are rebased for this review file.

## Command result

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized entry:** osgk-change-execute
Determination semantically validated; session recording is separate.
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.after-validation-governed

## Agent instructions

### After validation — GOVERNED

Use the validated GOVERNED state in Command result. Apply the
[common obligations](../../../../AGENTS.md#working-state-obligations-common) and
[GOVERNED obligations](../../../../AGENTS.md#continue-governed).
Validation grants neither effect permission nor native persistence.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/after-validation-governed.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/after-validation-governed.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

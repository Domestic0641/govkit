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

- [working state obligations common](../../../standards/governed-routing.md#working-state-obligations-common) — section body included in instructions.
- [continue governed](../../../standards/governed-routing.md#continue-governed) — section body included in instructions.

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


### Working-state obligations common

Apply these obligations only for the current established or successfully validated
working mode. Their presence does not establish a state, complete assessment or
supply permission. Follow the owner's current stops, restrictions and limits.

Apply only the matching mode subsection. A mode or validated frame describes the
work; it does not authorize effects. Preserve applicable shared workflow rules,
authentic owner scope and the receiving workflow or capability's own safeguards.

### Continue GOVERNED

Generated entry location: [AGENTS.md — GOVERNED obligations](../../../../AGENTS.md#continue-governed).

For initial work or a genuinely new target or authorized entry, read the selected
entry skill and follow its independent admission checks.

For the same continuing governed work, resume the actual current workflow rather
than restarting authorizedEntry. The recorded entry is not workflow progress.

If the current workflow position is unclear, use workflow records, predecessor
results and current owner direction. Stop affected work if it cannot be resolved
safely. The receiving workflow owns scope, permission, readiness, placement,
evidence, checkpoint, handoff and stopping requirements.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/after-validation-governed.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/after-validation-governed.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

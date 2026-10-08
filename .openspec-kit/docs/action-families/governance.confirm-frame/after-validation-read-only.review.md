<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: after-validation-read-only

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Submitted READ-ONLY determination passed current checks. Route: `validated-read-only`.

## What this action requests

- **Facts shown to the agent:** None requested by this action.
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).


Every action fact is delivered to the agent. Command observations precede selection and remain separate.

## Rules

- [working state obligations common](../../../standards/governed-routing.md#working-state-obligations-common) — section body included in instructions.
- [continue read only](../../../standards/governed-routing.md#continue-read-only) — section body included in instructions.

## Instruction preview — formatted Markdown

The following is the full CLI instruction output assembled by the same formatter the command uses: Command result (mode/frame and recording status), Selected action, then Agent instructions with requested facts and rules. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently updates the result section with its actual append outcome. Links are rebased for this review file.

## Command result

- **Working mode:** READ-ONLY
Determination semantically validated; session recording is separate.
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.after-validation-read-only

## Agent instructions

### After validation — READ-ONLY

Use the validated READ-ONLY state in Command result. Apply the
[common obligations](../../../../AGENTS.md#working-state-obligations-common) and
[READ-ONLY obligations](../../../../AGENTS.md#continue-read-only).
Validation grants neither effect permission nor native persistence.


### Working-state obligations common

Apply these obligations only for the current established or successfully validated
working mode. Their presence does not establish a state, complete assessment or
supply permission. Follow the owner's current stops, restrictions and limits.

Apply only the matching mode subsection. A mode or validated frame describes the
work; it does not authorize effects. Preserve applicable shared workflow rules,
authentic owner scope and the receiving workflow or capability's own safeguards.

### Continue READ-ONLY

Generated entry location: [AGENTS.md — READ-ONLY obligations](../../../../AGENTS.md#continue-read-only).

Continue the standalone answer or inspection without mutation or operational
effects. If the request instead belongs to GOVERNED, OPERATE or DIRECT work,
modify the working state before acting.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/after-validation-read-only.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/after-validation-read-only.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

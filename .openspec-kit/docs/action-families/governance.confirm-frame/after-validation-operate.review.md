<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: after-validation-operate

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Submitted OPERATE determination passed current checks. Route: `validated-operate`.

## What this action requests

- **Facts shown to the agent:** None requested by this action.
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).


Every action fact is delivered to the agent. Command observations precede selection and remain separate.

## Rules



## Instruction preview — formatted Markdown

The following is the full CLI instruction output assembled by the same formatter the command uses: Command result (mode/frame and recording status), Selected action, then Agent instructions with requested facts and rules. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently updates the result section with its actual append outcome. Links are rebased for this review file.

## Command result

- **Working mode:** OPERATE
Determination semantically validated; session recording is separate.
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.after-validation-operate

## Agent instructions

Ensure the requested accepted-purpose operation and its scope have explicit user direction or approval. If that approval is already clear, continue performing the operation without asking again. Otherwise confirm the missing scope or permission with the user first. Follow the applicable project procedures and safeguards.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/after-validation-operate.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/after-validation-operate.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

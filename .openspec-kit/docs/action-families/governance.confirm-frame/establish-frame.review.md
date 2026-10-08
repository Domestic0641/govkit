<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: establish-frame

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- No reusable current determination; establish fresh. Route: `fresh`.

## What this action requests

- **Facts shown to the agent:** `git.branch`
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).


Every action fact is delivered to the agent. Command observations precede selection and remain separate.

## Rules

- [frame decision rules](../../../standards/governed-routing.md#frame-decision-rules) — reference link delivered without its body.

## Instruction preview — formatted Markdown

The following is the full CLI instruction output assembled by the same formatter the command uses: Command result (mode/frame and recording status), Selected action, then Agent instructions with requested facts and rules. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently updates the result section with its actual append outcome. Links are rebased for this review file.

## Command result

- **Working mode:** not established
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.establish-frame

## Agent instructions

### Establish Working State

Use this procedure when there is **no established working state**.

Establishment requires authentic owner direction sufficient for the determination. Obtain any missing owner decision before submitting or relying on it. Do not perform work that depends on unresolved confirmation; narrow inspection needed to resolve it may continue.

1. Apply the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules) to the latest owner direction and conversation context. Obey stops, reduced scope and withdrawn permission immediately. Determine the working mode and, for GOVERNED, target, authorized entry and provenance.

2. If DIRECT is proposed for project-changing work, recommend GOVERNED, explain the implications of proceeding outside governed planning, review and acceptance, and obtain the owner's informed bounded DIRECT choice unless already clearly supplied.

3. If there is not enough clarity or information to determine the working mode or GOVERNED frame, use any applicable escalation:

   - **Owner clarification:** ask the specific missing decision or approval. End the response with exactly:

     `Governance clarification: <specific question>?`

     Approval authorizes only the proposed step. Rejection grants none. If the answer remains unclear, ask a new explicit question.

   - **Target evidence:** retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish relevant candidates.

     Treat the result as evidence only. If archive conflict or detailed source coverage materially affects the determination, inspect the structured `--json` result. If ambiguity remains, ask the owner.

4. Submit the complete authorized state through `./osgk governance.confirm-frame establish`, supplying `--mode` and, for GOVERNED, `--target`, `--entry` and `--provenance` as described in the [canonical Submission section](../../../../AGENTS.md#submission). Supply `--roadmap` only where applicable. The command constructs and validates the strict semantic state.

5. Follow the selected post-validation instructions. On failure, follow the reported recovery outcome and do not blindly retry.

### Facts

#### Git branch (`git.branch`)

Branch:

```
change/example-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/establish-frame.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/establish-frame.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

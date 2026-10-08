<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: continue-governed

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Reusable GOVERNED determination is available as context. Route: `continue-governed`.

## What this action requests

- **Facts shown to the agent:** `git.branch`
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).


Every action fact is delivered to the agent. Command observations precede selection and remain separate.

## Rules

- [frame decision rules](../../../standards/governed-routing.md#frame-decision-rules) — reference link delivered without its body.
- [working state obligations common](../../../standards/governed-routing.md#working-state-obligations-common) — reference link delivered without its body.
- [continue governed](../../../standards/governed-routing.md#continue-governed) — reference link delivered without its body.

## Instruction preview — formatted Markdown

The following is the full CLI instruction output assembled by the same formatter the command uses: Command result (mode/frame and recording status), Selected action, then Agent instructions with requested facts and rules. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently updates the result section with its actual append outcome. Links are rebased for this review file.

## Command result

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized entry:** osgk-change-execute
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.continue-governed

## Agent instructions

### Continue or Modify Working State

Use this procedure when a working state is already established.

Any modification requires authentic owner direction sufficient for the modified determination. Obtain any missing owner decision before submitting or relying on it. Do not perform work that depends on unresolved confirmation; narrow inspection needed to resolve it may continue.

1. Apply the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules) to the latest owner direction, conversation context and current working state. Obey stops, reduced scope and withdrawn permission immediately.

2. Determine whether the established state remains applicable. Questions, feedback and inspection do not themselves change it.

3. If a modification is proposed, check its approval before submission:

   - **No separate mode/target switch approval is required in either case:**
     1. The current working mode is READ-ONLY.
     2. The current and proposed working modes are GOVERNED, the GOVERNED target remains unchanged, and clear owner direction authorizes only a change to another compatible `authorizedEntry`.

     These exceptions waive only the separate switch approval. They do not supply destination authority, receiving-workflow admission or action permission. Identifying an entry yourself does not supply owner authority. The additional DIRECT safeguard below still applies.

   - **Otherwise, changed working mode and/or GOVERNED target:** explain the exact proposed change from the current state and obtain explicit owner approval for that destination before submission. Reuse approval already clearly supplied for that exact change; do not ask again merely for formality. Merely naming a destination, or approving a different destination, is not sufficient.

     If your assessment proposes a different mode or target from the owner's requested destination, explain the difference and ask for approval of your alternative. Announcing your interpretation is not approval. Do not substitute another mode or target and submit it without that approval.

   - **Additional DIRECT safeguard:** when the proposed change enters DIRECT for project-changing work, recommend GOVERNED and explain why governed planning, review and acceptance are preferable. Explain that DIRECT proceeds outside governed planning, review and acceptance, and obtain the owner's informed bounded approval for DIRECT and its scope before submission. Reuse a clearly supplied informed choice; one explicit answer may approve both the exact switch and the bounded DIRECT choice.

4. If there is not enough clarity or information to determine the modified working mode or GOVERNED frame, use any applicable escalation:

   - **Owner clarification:** ask the specific missing decision or approval and end with the exact `Governance clarification:` marker.

   - **Target evidence:** retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish relevant candidates.

     Treat the result as evidence only. Use `--json` when archive conflict or detailed source coverage materially affects the determination. Ask the owner if ambiguity remains.

5. If a modified state is complete and authorized, submit it through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../AGENTS.md#submission). Follow the returned post-validation action. Do not continue under the previous state’s instructions.

6. If no modification is required, apply the [common working-state obligations](../../../../AGENTS.md#working-state-obligations-common) and the matching mode obligations referenced with this action.


Referenced rules:
- [continue governed](../../../../AGENTS.md#continue-governed)

### Facts

#### Git branch (`git.branch`)

Branch:

```
change/example-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/continue-governed.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/continue-or-modify-frame.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

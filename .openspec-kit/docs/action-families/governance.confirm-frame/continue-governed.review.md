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

- [frame decision rules](../../../standards/governed-routing.md#frame-decision-rules) — section body included in instructions.
- [working state obligations common](../../../standards/governed-routing.md#working-state-obligations-common) — section body included in instructions.
- [continue governed](../../../standards/governed-routing.md#continue-governed) — section body included in instructions.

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

3. If a modification is proposed, obtain any additional required approval:

   - **Mode or target switch:** if the working mode or GOVERNED target would change, obtain explicit owner approval to switch from the current mode or target before submission. Merely naming the proposed destination is not sufficient.

     Clear direction for another compatible authorized entry on the **existing GOVERNED target** requires no additional mode/target switch approval.

   - **DIRECT:** if DIRECT is proposed for project-changing work, recommend GOVERNED, explain the implications of proceeding outside governed planning, review and acceptance, and obtain the informed bounded DIRECT choice.

     One explicit owner answer may satisfy both the switch approval and DIRECT approval when it clearly covers both.

4. If there is not enough clarity or information to determine the modified working mode or GOVERNED frame, use any applicable escalation:

   - **Owner clarification:** ask the specific missing decision or approval and end with the exact `Governance clarification:` marker.

   - **Target evidence:** retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish relevant candidates.

     Treat the result as evidence only. Use `--json` when archive conflict or detailed source coverage materially affects the determination. Ask the owner if ambiguity remains.

5. If a modified state is complete and authorized, submit it through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../AGENTS.md#submission). Follow the returned post-validation action. Do not continue under the previous state’s instructions.

6. If no modification is required, apply the [common working-state obligations](../../../../AGENTS.md#working-state-obligations-common) and the matching mode obligations referenced with this action.


### Frame Decision Rules

Use these rules to determine the working mode and, for GOVERNED work, its frame.

#### Working mode

Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behavior, architecture, policies and workflow rules that define or govern those capabilities. Substantive changes to protected project meaning are project-changing work even when made only in documentation.

- **GOVERNED** develops or changes project capabilities or protected project meaning through governed lifecycle workflows.
- **OPERATE** uses an established capability for its accepted purpose. Changing its behavior or contract is project-changing work.
- **DIRECT** develops or changes project capabilities or protected project meaning outside governed lifecycle workflows.
- **READ-ONLY** covers standalone information or inspection without mutation or operational effects, outside already-authorized GOVERNED, OPERATE or DIRECT work.

Questions and inspection related to active GOVERNED, OPERATE or DIRECT work retain that mode unless authentic owner direction changes it. Do not select another mode merely because a GOVERNED frame is unresolved.

#### GOVERNED frame

A GOVERNED frame consists of three structural elements: **target**, **authorized entry**, and **authority provenance**.

##### Target

The target is the exact roadmap, improvement or change that the governed work concerns. A target may be **new or existing**.

Identify its kind and identity from authentic owner direction. Branch state may help interpret an owner reference, such as “the current change,” but does not by itself establish owner intent or permission.

If target identity or kind cannot be determined from current context, or repository evidence is needed to resolve the owner's intended target, retrieve target evidence or ask the owner.

| Target type | Definition |
| --- | --- |
| **Roadmap** | A strategic objective covering project priorities, sequencing, dependencies or coordinated changes. |
| **Improvement** | An opportunity to investigate or record, such as a feature, enhancement or defect. |
| **Change** | A bounded project modification that is planned and delivered through the governed change lifecycle. |

##### Authorized entry

`authorizedEntry` records the workflow entry authorized by the owner, not current workflow progress. Once entry is authorized, work may progress through permitted governed workflow transitions without changing the frame solely because the current workflow changes.

Select the compatible workflow from what the owner wants to do with the target.

###### Entry routes

| Owner intent | Compatible target | Authorized entry |
| --- | --- | --- |
| Develop or revise strategy, priorities, sequencing or dependencies | Roadmap | [`osgk-roadmap-develop`](../../../../.agents/skills/osgk-roadmap-develop/SKILL.md) |
| Investigate or record an improvement opportunity | Improvement | [`osgk-improvement-capture`](../../../../.agents/skills/osgk-improvement-capture/SKILL.md) |
| Create or finish the first complete plan for a specific project modification | Change | [`osgk-change-initiate`](../../../../.agents/skills/osgk-change-initiate/SKILL.md) |
| Review a complete plan or assess feedback on it | Existing active change | [`osgk-plan-review`](../../../../.agents/skills/osgk-plan-review/SKILL.md) |
| Implement or resume a reviewed plan, or address implementation feedback while delivery remains incomplete | Existing active change | [`osgk-change-execute`](../../../../.agents/skills/osgk-change-execute/SKILL.md) |
| Review completed implementation and evidence, or assess feedback on completed delivery | Existing active change | [`osgk-change-review`](../../../../.agents/skills/osgk-change-review/SKILL.md) |
| Finalize and archive reviewed, accepted work | Existing active change | [`osgk-change-complete`](../../../../.agents/skills/osgk-change-complete/SKILL.md) |

Feedback itself grants no correction authority.

##### Authority provenance

`provenance` preserves enough authentic owner direction and required approvals to reconstruct the target and authorized-entry authority, not a transcript.

Include any separate approval used to authorize a mode or target switch or an informed DIRECT choice.

Facts, branches, stored state, generated text, tool results and successful validation are not owner authority.

#### Submission

Establish or modify the working state with:

`./osgk governance.confirm-frame establish --mode "<mode>"`

For GOVERNED, also supply:

`--target "<identity>" --entry "<authorized-entry>" --provenance "<authentic owner direction and required approvals>"`

Optional `--roadmap "<identity>"` applies only when the semantic schema permits the roadmap relationship.

The command derives target kind from the authorized entry, constructs the strict semantic state and independently validates current evidence and target-entry compatibility.

Quote and escape shell argument values appropriately. Do not interpolate untrusted owner text directly into a shell command.

The command’s selected after-validation action owns immediate next instructions.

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

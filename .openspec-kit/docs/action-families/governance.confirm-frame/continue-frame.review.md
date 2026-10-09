<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: continue-frame

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Reusable GOVERNED determination is available as context. Route: `continue-governed`.
- Reusable OPERATE determination is available as context. Route: `continue-operate`.
- Reusable DIRECT determination is available as context. Route: `continue-direct`.
- Reusable READ-ONLY determination is available as context. Route: `continue-read-only`.

## What this action requests

- **Facts shown to the agent:** `git.branch`
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).


Every action fact is delivered to the agent. Command observations precede selection and remain separate.

## Rules

- [frame decision rules](../../../standards/governed-routing.md#frame-decision-rules) — reference link delivered without its body.
- [working mode guidance](../../../standards/governed-routing.md#working-mode-guidance) — reference link delivered without its body.

## Instruction preview — formatted Markdown

The following is the full CLI instruction output assembled by the same formatter the command uses: Command result (mode/frame and recording status), Selected action, then Agent instructions with requested facts and rules. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently updates the result section with its actual append outcome. Links are rebased for this review file.

## Command result

- **Working mode:** GOVERNED
- **Target:** change / example-change
- **Authorized entry:** osgk-change-execute
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.continue-frame

## Agent instructions

### Continue or Modify Working State
Use when a working state is already established.
Assess each new human message in the relevant conversation before responding or starting dependent work. Internal tool and model continuations do not themselves initiate another Governance assessment.
While the current mode/frame, required decision or action permission is unresolved, pause dependent work. Narrow inspection needed to resolve the question may continue. Obey stops, restrictions and withdrawn permission immediately.
If confirmation fails, pause dependent work and follow the reported recovery instructions; do not retry blindly.
1. **Assess the latest human message.**
   - If answering a previous Governance question, interpret the answer together with the question, current mode/frame and applicable owner direction. Continue the unresolved decision without repeating an answered question.
   - If only requesting information, with no new direction, restriction or proposed scope change, skip to step 4 and answer under the existing mode/frame.
   - Otherwise proceed to step 2. A message that proposes broader work while asking about its implications is not information-only.
2. **Determine whether the mode/frame should continue or change.**
   Use the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules).
   - Assess actual owner direction, the current frame, new restrictions, proposed scope and any missing approvals.
   - Retrieve `./osgk actions facts --fact target.catalog` only when repository evidence is needed to distinguish the intended target. Use `--json` for material archive or source-coverage questions. Facts grant no authority.
   - If the intended mode, GOVERNED target, authorized entry/workflow or materially expanded DIRECT scope remains unclear, ask one direct question identifying the missing owner decision. No special question marker is required.
   - For project-changing work without explicit DIRECT selection, recommend GOVERNED. Do not infer DIRECT from urgency, small scope or “just fix it.” For explicit DIRECT, do not repeat the recommendation; qualify informed bounded action approval before effects.
3. **Retain or submit the working state.**
   - If the existing mode/frame remains applicable, retain it without semantic resubmission.
   - If the owner clearly authorizes a changed state, submit the complete state through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../AGENTS.md#submission), with faithful authority provenance and current native validation.
   - If the decision remains unresolved, pause dependent work and return the required question rather than submitting a guessed state.
4. **Continue under the applicable working mode.**
   Apply the [working mode guidance](../../../../AGENTS.md#working-mode-guidance).
   - GOVERNED resumes the actual admitted workflow/gate, not the original entry as a progress cursor.
   - OPERATE remains limited to an accepted purpose with sufficient scope and permission.
   - DIRECT remains within its informed bounded authorization and applicable safety requirements.
   - READ-ONLY performs no mutation or operational effects.
   Continue safe authorized work until completion, required handoff, a genuine blocker or a missing owner decision.

### Facts

#### Git branch (`git.branch`)

Branch:

```
change/example-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/continue-frame.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/continue-or-modify-frame.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

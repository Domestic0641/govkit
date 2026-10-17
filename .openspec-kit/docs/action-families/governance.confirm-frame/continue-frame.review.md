<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: continue-frame

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- Reusable GOVERNED determination is available as context. Route: `continue-governed`.
- Reusable OPERATE determination is available as context. Route: `continue-operate`.
- Reusable DIRECT determination is available as context. Route: `continue-direct`.
- Reusable READ-ONLY determination is available as context. Route: `continue-read-only`.

## What this action requests

- **Facts shown to the agent:** `git.branch`, `git.branch-target`, `worktree.identity`
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).


Every action fact is delivered to the agent. Command observations precede selection and remain separate.

## Rules

- [frame decision rules](../../../templates/agents-block.md#frame-decision-rules) — reference link delivered without its body.
- [working mode guidance](../../../templates/agents-block.md#working-mode-guidance) — reference link delivered without its body.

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

Use when a working state is already established. Apply the current instructions supplied by the qualified integration directly. Manual diagnostics and recovery after missing, failed or uncertain delivery remain available; they are not the routine healthy path.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Assess the latest owner response.**
   - If answering a previous Governance question, interpret the answer together with the question, current mode/frame and applicable owner direction. Do not repeat a decision already supplied.
   - If the owner asks a question about the current work or requests different formatting, without new direction, restriction or proposed scope change, retain the qualified frame, skip to step 4 and answer. Do not switch to READ-ONLY merely to explain ongoing governed work.
   - For feedback, factual inputs, directions, approvals, waivers or restrictions, proceed to step 2. A question that also requests broader work is not information-only.

2. **Determine whether the owner intends to continue or change the mode/frame.**
   Use the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules).
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - Assess actual owner direction, new restrictions, proposed scope and any missing approvals.
   - Decide separately whether the owner changed frame authority or gave permission for a workflow action. The workflow handles its approvals, waivers, restrictions and gates. A permitted automatic handoff retains the originating authorized entry, while the receiving workflow independently checks its admission and effects.
   - If the intended mode, GOVERNED target, authorized entry/workflow or materially expanded DIRECT scope is unclear or only implied, ask a direct question identifying the missing decision before beginning dependent work.

3. **Retain or submit the working state.**
   If this procedure determines that the qualified current working mode and any governed frame should remain unchanged, continue the authorized work without invoking the confirmation CLI to retrieve confirmation or resubmit that state. Proceed to step 4 under that unchanged state. For a genuine establishment or change, submit the complete, authorized modified state through `./osgk governance.confirm-frame establish` from the root at the Canonical worktree (`worktree.identity`) path, even when other work happens in a worktree, using the [canonical submission arguments](../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance. The command checks the state against current evidence. Do not submit a guessed state while a necessary decision remains unresolved. An approval, restriction or reaffirmation within the same target and entry is not a reason to resubmit or rewrite provenance.

   When recovery requires a new determination, use the owner’s still-applicable authority, not a later question or formatting request, to establish provenance. If the same recovery command fails again without new evidence, use the existing diagnostic procedure or report the blocker rather than repeating the command.

4. **Start or continue work under the new or existing mode/frame.**
   Apply the [working mode guidance](../../../../AGENTS.md#working-mode-guidance) for the selected mode. Before starting the work, obtain any missing approval for the specific actions and satisfy the selected workflow’s entry requirements.

### Facts

#### Git branch (`git.branch`)

Branch:

```
change/example-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

#### Branch target (`git.branch-target`)

No branch target

Source: named openspec/changes/<name>/.openspec.yaml path checks for the current change branch · freshness: `every-confirmation`

Use: Evidence only; it does not select the target.

#### Canonical worktree (`worktree.identity`)

Path:

```
/SAMPLE/worktree
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

## Editable sources

- [Action YAML](../../../config/agent-actions/governance/continue-frame.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/continue-or-modify-frame.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

<!-- Generated from current command/action sources; edit sources and regenerate, not this view. -->
# Action: establish-frame

[Overview](README.md) · [Command](command.review.md) · [Journey](agent-journey.review.md)

## When delivered

- No reusable current determination; establish fresh. Route: `fresh`.

## What this action requests

- **Facts shown to the agent:** `git.branch`, `git.branch-target`, `worktree.identity`
- **Command observations:** separate; see [command observations](command.review.md#command-observations--before-action-selection).


Every action fact is delivered to the agent. Command observations precede selection and remain separate.

## Rules

- [frame decision rules](../../../templates/agents-block.md#frame-decision-rules) — reference link delivered without its body.

## Instruction preview — formatted Markdown

The following is the full CLI instruction output assembled by the same formatter the command uses: Command result (mode/frame and recording status), Selected action, then Agent instructions with requested facts and rules. All state/fact/placement values are illustrative samples; no collectors or native append run. Pi subsequently updates the result section with its actual append outcome. Links are rebased for this review file.

## Command result

- **Working mode:** not established
History recorded: unknown. SAMPLE: native append pending; actual result supplied by the Pi adapter.

## Selected action

governance.establish-frame

## Agent instructions

### Establish Working State

Use when no working state is established.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Determine the intended working mode/frame.**
   Use the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules).
   - For standalone questions or information requests outside active authorized work, select READ-ONLY.
   - If the owner is answering a previous Governance question, interpret the answer together with that question and applicable current context. Do not repeat a decision the owner has already supplied.
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - If the intended work mode, GOVERNED target or authorized entry/workflow is unclear or only implied, ask a direct question identifying the missing decision and return control without beginning dependent work.

2. **Submit the complete, authorized state.**
   Use `./osgk governance.confirm-frame establish` from the root at the Canonical worktree (`worktree.identity`) path, even when other work happens in a worktree, with the [canonical submission arguments](../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance.
   Follow the returned instructions.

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

- [Action YAML](../../../config/agent-actions/governance/establish-frame.yaml): requested facts, rules and parameter declarations.
- [Procedure Markdown](../../../config/agent-actions/governance/procedures/establish-frame.md): instructions.

Edit sources, then regenerate. Routing code changes only when intentionally changing selection.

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
Use when no working state is established.
Complete the necessary mode/frame assessment before responding or starting dependent work. Interpret the latest human message in its conversational context, including any answer to a previous Governance question.
While required confirmation or permission is unresolved, pause dependent work. Narrow inspection needed to resolve the question may continue. Obey stops, restrictions and withdrawn permission immediately.
If confirmation fails, pause dependent work and follow the reported recovery instructions; do not retry blindly.
1. **Determine the intended working mode/frame.**
   Use the [Frame Decision Rules](../../../../AGENTS.md#frame-decision-rules).
   - For a standalone question or information request outside active authorized work, select READ-ONLY.
   - If the owner is answering a previous Governance question, interpret the answer together with that question and applicable current context. Do not repeat a decision the owner has already supplied.
   - Retrieve `./osgk actions facts --fact target.catalog` only when repository evidence is needed to identify or distinguish candidate targets. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - If the intended mode, GOVERNED target or authorized entry/workflow remains unclear or implied, ask one direct question identifying the missing decision. No special question marker is required. Return control without beginning dependent work.
2. **Submit the complete authorized state.**
   Use `./osgk governance.confirm-frame establish` with the [canonical submission arguments](../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance.
   Apply the returned post-validation instructions and the applicable [working mode guidance](../../../../AGENTS.md#working-mode-guidance). Semantic validation does not itself grant permission for effects.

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

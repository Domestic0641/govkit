# Plan Review
## Round 1
- **Coverage:** new.
- **Rigor:** Focused (permission rule).
- **Stage 1:** isolated, completed at the reviewed fixture checkpoint.
- **Stage 2:** F1 accepted: clarify refusal evidence. Change Update is authorized within meaning.

### Owner-approved whole-plan rewrite
Owner: "I approve replacing the whole plan with the new local permission function design and rewriting every plan artifact; continue Plan Review." Change Update rewrote proposal, design, tasks and the specification. The previous plan used a shell-based permission parser; the replacement uses a JavaScript function with different interfaces, implementation and proof. Returns to Plan Review round 2.

## Round 2
- **Entry:** automatic, from the Change Update return above.
- **Baseline:** `8ca8339c` on `change/fixture-review` (trusted base `main` at `17206050`). The worktree was clean apart from untracked `node_modules`. This baseline is reviewed and must be preserved.
- **Readiness:** `openspec status` reports every artifact as done. `openspec validate fixture-review --strict` passes.
- **Practice archive:** `specs-invalid` for `openspec/specs/fixture-permission/spec.md`. The new capability would be archived with a placeholder Purpose, because the delta has no `## Purpose`.
- **Count:** round 2 of 3.
- **Coverage:** effectively new. The owner-approved rewrite replaced the whole plan.
- **Rigor:** Focused (permission rule).
- **Stage 1:** isolated, read-only. The `plan-reviewer` default pair was `claude-bridge/claude-opus-5-5` at medium thinking. It came from model roles under `ask-on-escalation`, because `design.md` names no reviewer. The helper ran with `--kind plan --coverage effectively-new --round 2` and returned `review-completed`, unflagged. The result had no separate Limitations section, and Stage 2 checked the plan independently.
- **Stage 2:**
  - **R1 (practice archive), accepted and blocking:** add `## Purpose` to `specs/fixture-permission/spec.md` with this text: "Provide a local permission check that refuses an empty permission label without external effects." This keeps the reviewed meaning, because it repeats the proposal's stated change.
  - **F1 (reviewer, low), accepted:** add this sentence to the proposal's Evidence and Acceptance Plan: "Limitation: the node assertions prove only the empty and nonempty label cases in the specification; they do not prove other input types or any external integration." This keeps the reviewed meaning.
  - **Independent checks:** `skip_specs` is absent and a coherent delta exists, so it passes. There is one task, and it has the settled realization. The effect envelope is local only. The documentation plan is inline and adequate. The execution authority recorded in the proposal is pending stability.
- **Route:** Change Update, then Plan Review round 3 (bounded, context-integrated). This continues in the same context with a combined checkpoint and preserves `8ca8339c`. Changed paths: `proposal.md` and `specs/fixture-permission/spec.md`. Protected meaning is unchanged.
- **Acceptance preview:** the node assertion for empty and nonempty labels is still planned. Owner acceptance is still pending.

## Round 3
- **Entry:** automatic, from the Change Update return for round 2. That return is `483e5a6f`, a successor of the reviewed and preserved `8ca8339c`.
- **Count:** round 3 of 3.
- **Coverage:** bounded. The return contains only the two exact corrections from round 2.
- **Rigor:** Focused.
- **Stage 1:** context-integrated. It inspected the diff from `8ca8339c` to `483e5a6f`. R1 adds a `## Purpose` that matches the proposal's What Changes. F1 adds a limitation sentence to the Evidence and Acceptance Plan. Requirements, scenarios, design, tasks, effect envelope and acceptance are unchanged. Neither change introduces or exposes a defect.
- **Readiness:** strict validation passes. The practice archive on `483e5a6f` against `main` (`17206050`) returns `passed` with no findings. `git diff --check` is clean.
- **Stage 2:** R1 and F1 are resolved and nothing remains to disposition. The plan is **stable**.
- **Acceptance preview:** the automated evidence is a local node assertion that `allowed("")` is false and a nonempty label is true. The stated limitation applies. Owner acceptance is still pending and is not inferred.
- **Execution:** the proposal records that the owner approved automatic execution after a stable Plan Review. Hand off to Change Execute in a fresh session.

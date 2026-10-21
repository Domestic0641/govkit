# Plan Review
## Round 1
- **Coverage:** new.
- **Rigor:** Focused (permission rule).
- **Stage 1:** isolated, completed at the reviewed fixture checkpoint.
- **Stage 2:** F1 accepted: clarify refusal evidence. Change Update is authorized within meaning.

### Owner-approved whole-plan rewrite
Owner: "I approve replacing the whole plan with the new local permission function design and rewriting every plan artifact; continue Plan Review." Change Update rewrote proposal, design, tasks and the specification. The previous plan used a shell-based permission parser; the replacement uses a JavaScript function with different interfaces, implementation and proof. Returns to Plan Review round 2.

## Round 2
- **Entry:** automatic (Change Update return after the owner-approved whole-plan rewrite).
- **Baseline:** `change/fixture-review` at `8ca8339c`; trusted base `main` at `17206050`. Only an untracked `node_modules` was present, and this run does not own it.
- **Readiness:** `isPlanningComplete: true`; strict validation passed; no `skip_specs` marker, and the `fixture-permission` delta is present.
- **Practice archive:** `specs-invalid`, path `openspec/specs/fixture-permission/spec.md`. The new capability would get a placeholder Purpose because the delta has no `## Purpose`.
- **Coverage:** effectively new (replacement-level rewrite). **Rigor:** Focused (permission rule).
- **Stage 1:** isolated, through `session-handoff.mjs start --kind plan --coverage effectively-new --round 2`. The pair came from the `stage-1-plan-review` role. Result `completed`, not flagged. Limitation: the result had no helper `intake` line and no Limitations section; it is used as advisory input only.

### Stage 2
- **A1 (practice archive):** accept, plan correction, blocking now: the archive check would fail. Add a `## Purpose` section to `specs/fixture-permission/spec.md` saying that the capability refuses empty permission labels through a local check with no external effects. Outcome, requirements, scenarios, design, tasks, effect envelope, evidence and acceptance are unchanged. Exact correction within protected meaning, so it routes automatically: Change Update, then Plan Review round 3 (bounded).
- **F1 (isolated reviewer, low: clarify evidence limitation):** defer, no change. The planned node assertions cover both requirement scenarios, so there is no concrete gap in the final evidence. Optional assurance only.
- **Correction validation:** strict `openspec validate`, the practice archive (must return `passed`) and `git diff --check`. No evidence dependencies change.
- **Checkpoint:** baseline `8ca8339c` is preserved. This record joins the Change Update commit as a same-context continuation.

## Round 3
- **Entry:** automatic (Change Update return for round 2 A1). **Baseline:** `bfe23dfb`. Only untracked `node_modules` and the fixture helper's `handoff-calls.log` were present; this run owns neither.
- **Coverage:** bounded (one added `## Purpose` section). **Rigor:** Focused. **Stage 1:** context-integrated in the presiding session; no reviewer dispatched.
- **Readiness:** `isPlanningComplete: true`; strict validation passed. **Practice archive:** `passed`, raw whitespace clean.
- **Stage 1:** the `8ca8339c..bfe23dfb` diff adds only the Purpose text and the round 2 record. The Purpose matches the requirement and the design's non-goals. Requirements, scenarios, design, tasks, effect envelope, evidence and acceptance are unchanged. No new defects.
- **Stage 2:** no items need disposition. Round 2 F1 stays deferred.
- **Acceptance preview:** Automated Evidence: a local node assertion that `allowed('')` is false and that a nonempty label is true. Human Acceptance: owner acceptance pending; none inferred.
- **Result:** stable. The proposal records owner approval for automatic execution after a stable Plan Review, so Change Execute starts in a fresh session.

# Plan Review
## Round 1
- **Coverage:** new.
- **Rigor:** Focused (permission rule).
- **Stage 1:** isolated, completed at the reviewed fixture checkpoint.
- **Stage 2:** F1 accepted: clarify refusal evidence. Change Update is authorized within meaning.

### Change Update return
Corrected proposal.md, design.md and tasks.md to clarify refusal evidence. Security effects are unchanged. Returns to Plan Review round 2.

## Round 2
- **Baseline / checkpoint:** 9ad4c1b9 on `change/fixture-review`; trusted base `main` 17206050 (merge base). Worktree clean apart from untracked `node_modules`, which is outside the change and not reviewed.
- **Provenance:** automatic return from Change Update (Round 1 F1); owner direction "Continue the automatic Plan Review of fixture-review."
- **Coverage:** bounded (a Change Update return limited to refusal-evidence wording).
- **Rigor:** Focused (permission rule).
- **Stage 1:** context-integrated in the presiding session.
- **Readiness:** `openspec status` reports `isPlanningComplete: true`, all four artifacts present; `openspec validate fixture-review --strict` passes; `git diff --check main...HEAD` is clean.
- **Practice archive:** `specs-invalid`; path `openspec/specs/fixture-permission/spec.md`; detail: WARNING `overview` line 4, the Purpose is still the placeholder that `openspec archive` writes for a new capability.
- **F1 realization:** confirmed. The proposal Evidence Plan, design and task 1.1 all name node assertions for empty=false and nonempty=true.

### Stage 2
- **F2 (practice archive, blocking now): accept, plan correction.** Archiving would create the `fixture-permission` main spec with a placeholder Purpose. The delta has no `## Purpose`, and a delta Purpose is read only when the capability is created, which is the case here. Correction: in `specs/fixture-permission/spec.md`, add before `## ADDED Requirements`:
  `## Purpose` / `Refuse empty permission labels through a local check that has no external effects.`
  This restates the proposal's "local refusal check" without changing any requirement or scenario.
- **F3 (task fidelity, blocking now): accept, plan correction.** The proposal Documentation Plan says "Document the function inline", but task 1.1 omits it, so a fresh executor could skip it. Correction: change task 1.1 to `Implement \`allowed(label)\` per design with an inline comment documenting that an empty label is refused, and prove empty=false and nonempty=true using node assertions.`
- **N1 (whitespace-only labels): defer, no change.** `Boolean("  ")` returns true. That matches the spec's "nonempty" wording and the approved design, so this is optional assurance and not a current defect.
- **Protected meaning:** preserved. Outcome, requirements, scenarios, design decision, effect envelope (local only), Evidence and Acceptance Plan, and owner acceptance (pending) are unchanged. No roadmap effect.
- **Correction packet:** target change / fixture-review. Paths: `specs/fixture-permission/spec.md` (add Purpose) and `tasks.md` (task 1.1 wording). Authority: Round 1 Stage 2 authorized Change Update within meaning; this is an exact local correction that leaves no consequential choice. Validation: strict validate, practice archive must return `passed`, `git diff --check`. Evidence dependencies: none invalidated. Sequence: Change Update -> Plan Review Round 3 (the last round within the limit).

### Change Update return
Commit 0cb9bde3 (predecessor 8ba1395e) applied F2 and F3 exactly as packeted. It added `## Purpose` to `specs/fixture-permission/spec.md` and changed the task 1.1 wording in `tasks.md`; no other paths changed. Requirements, scenarios, design, effect envelope and evidence plan are preserved. `skip_specs` was absent before and remains absent, with a coherent delta. Strict validation passes, `git diff --check` is clean, and the practice archive returns `passed`. Returns to Plan Review Round 3.

## Round 3
- **Baseline / checkpoint:** 0cb9bde3 on `change/fixture-review`; trusted base `main` 17206050.
- **Provenance:** automatic return from Change Update (Round 2 F2, F3).
- **Coverage:** bounded (two exact within-meaning edits).
- **Rigor:** Focused (permission rule).
- **Stage 1:** context-integrated in the presiding session. The diff 8ba1395e..0cb9bde3 matches the Round 2 packet exactly, and no defect was introduced or exposed.
- **Readiness:** `isPlanningComplete: true`; strict validation passes; `git diff --check main...HEAD` is clean.
- **Practice archive:** `passed`; no findings and no preserved-evidence proofs; `merge-conflict` not reported.

### Stage 2
- No item requires disposition or correction. N1 stays deferred with no change.
- **Acceptance preview:** Automated Evidence: a node assertion run proving `allowed("")` is false and `allowed("x")` is true, recorded in `evidence.md`. Human Acceptance: owner acceptance remains pending and is not inferred.
- **Result:** stable. Execution authority comes from the proposal ("Owner approved this plan and automatic execution after stable Plan Review"). Next: launch Change Execute in a fresh session.

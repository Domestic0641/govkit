## 1. Change Review skill

- [x] 1.1 In `.agents/skills/osgk-change-review/SKILL.md`, section "Evidence and acceptance", add one bullet after the outcome-explanation bullet and before the Human Acceptance bullet, carrying design Decision 4's settled content (record in `findings.md` whether the confirmed outcome was achieved, evidence pointer, delivery checkpoint; Complete relies on it and will not infer it; re-record when the checkpoint changes). Do not edit Change Complete. Proof: diff shows the single bullet.

## 2. Shared standard check

- [x] 2.1 Re-read `.openspec-kit/standards/review-and-response.md` and `.openspec-kit/standards/operations-and-handoffs.md` "acceptance readiness" text. Edit only if text implies the outcome may stay unrecorded; otherwise record "unchanged-compatible" in `evidence.md`.

## 3. Evidence

- [x] 3.1 Run `openspec validate record-review-outcome-statement --strict` and `git diff --check`; record results in `evidence.md`.
- [x] 3.2 Record in `evidence.md` a trace of the new skill bullet and requirement against the `change-completion` guard ("Completion requires Change Review's recorded outcome for the current checkpoint") and `osgk-change-complete/SKILL.md` line containing "recorded whether the confirmed outcome was achieved".
- [x] 3.3 Run the repository test entry point `./osgk-test` to confirm no regression; record the result.


## 4. Owner-approved single-record revision

The completed tasks above describe the original delivery only. Decisions in
`design.md` supersede their separate-outcome-statement and unchanged-Complete
constraints for the following work.

- [x] 4.1 Replace the Review skill's separate outcome-success bullet with design Decisions 1–2: record execution, delivery checkpoint and finding once in an existing review/evidence record; permit references for review and acceptance, including a no-findings review. Reconcile its local record-location instructions. Verify the source diff and AE-3 positive/no-findings/single-acceptance traces.
- [x] 4.2 Revise Complete's eligibility, outcome guard, correction and stop instructions under design Decisions 2–4: qualify the current Review record without rejudging it; advise on recorded blockers, recommend resolution and ask whether to proceed regardless; preserve explicit overrides as waived, never passed. Verify AE-3's proceed, decline/no decision, missing/stale, prior-exact-override and independent-guard traces.
- [x] 4.3 Reconcile only the directly conflicting passages in the six shared standards named in the Documentation Plan; retain workflow-rules.md unchanged and invoke its exact target/result/prerequisite rule at the proceed question. Preserve Review's ordinary readiness, evidence duties, honest outcome mapping and independent safeguards. Verify every named consumer as corrected or unchanged-compatible with a source pointer and reason, and check links.
- [x] 4.4 Record renewed AE-1 and AE-3 evidence for the combined revision. Run strict OpenSpec validation and `git diff --check`; trace all design Decision 3 branches and Decision 4 boundaries across both skills, deltas and shared guidance, including every accepted requirement that repeats an affected scenario name. Reuse AE-2 unless inspection identifies a named executable risk requiring a focused rerun. Preserve the old results without claiming revised acceptance.

# Delivery Evidence

## Delivery scope

- **Stable reviewed plan:** `b6d38a3ff8992bdc2d16fbea4264147391887a04`.
- **Implemented behavior:** Operations now makes one recorded source-preservation result a condition of durable incorporation completion. Improvement Capture, Roadmap Develop, Change Initiate, Plan Review, and Change Review each state their local incomplete-until-recorded consequence and point to Operations for the shared rule.
- **Excluded behavior:** No packet registry, universal retention, transcript or chain-of-thought storage, semantic comparison, score, workflow simulator, test-only decision engine, or new lifecycle record was added.

## Automated Evidence 1: The written completion contract requires one valid recorded result

- **Claim:** Supported within tested conditions.
- **Check:** `node --test tests/external-governed-work.test.mjs`
- **Result:** Passed 7 of 7 focused tests. Static assertions verified the two-result and missing-decision completion contract in Operations, the local consequence and canonical reference in all five consumers, and absence of copied shared criteria.
- **Change Review correction:** Isolated Stage 1 found that the focused test did not read or assert the delta despite Task 3.1. The corrected test now also asserts the delta's routine no-retention result, substantial-retention result and locator, and missing-decision stop.
- **Correction result:** Passed 7 of 7 focused tests after the added delta assertions.
- **Limitation:** These static checks prove the written contract and ownership structure, not universal agent compliance or practical clarity.

## Automated Evidence 2: The distributed Kit and accepted OpenSpec delta remain valid

- **Claim:** Supported within tested conditions.
- **Distribution check:** `node --test tests/distribution-boundary.test.mjs`
- **Result:** Passed 2 of 2 tests. The changed standard and five skills remain within the declared Kit payload.
- **Full regression check:** `node --test tests/*.test.mjs`
- **Result:** Passed 232 of 232 tests with no failures, cancellations, skips, or todos.
- **Correction rerun:** Passed 232 of 232 tests again with no failures, cancellations, skips, or todos.
- **Strict OpenSpec validation:** `openspec validate require-external-advisory-preservation-decision --strict --json` passed.
- **Correction validation:** Strict OpenSpec validation passed again after the focused-test and review-record correction.
- **Whitespace validation:** `git diff --check` passed.
- **Correction whitespace validation:** `git diff --check` passed.
- **Delta applicability:** The implementation did not change the reviewed `governed-work` delta. Its complete accepted-scenario comparison and OpenSpec 1.8.0 applicability result remain unchanged from stable Plan Review.
- **Limitation:** Distribution and regression checks establish repository consistency and the static written contract; they do not establish universal instruction-following behavior.

## Documentation result

- **Operations:** Updated as the canonical procedure owner with the recorded-result completion stop and retained-packet locator consequence.
- **Five consumer skills:** Updated only with workflow-local timing, record location, and incomplete-until-recorded consequence.
- **Owner-facing guides and navigation:** `NONE`. Inspection confirmed that the owner action and route remain accurate; this correction changes the presiding agent's completion safeguard, not the owner's workflow.

## Same-context rewrite reconciliation

- **Operations completion paragraph:** Materially simplified into a direct record-then-complete sequence while preserving both proportional outcomes, the locator requirement, exclusions, and canonical ownership.
- **Five consumer passages:** Materially simplified to lead with the local pre-completion action and keep only each workflow's record destination and stop. Shared criteria remain in Operations.
- **Test assertions:** Substantially retained as precise contract checks; regexes allow Markdown line wrapping without weakening the required phrases.

## Human Acceptance 1: The completion rule is clear and proportional

- **Status:** Accepted by the owner on 2026-09-10 (`Ha passes`).
- **Observation or decision:** Inspect one substantial and one routine completed external-advisory incorporation and decide whether the instructions make the preservation decision clear and practically unavoidable without implying that every packet must be retained.
- **Expected result:** The owner can identify the selected result and, when applicable, the retained packet locator from the existing workflow record; routine results require no redundant packet.
- **Observed basis:** The substantial external Plan Review incorporation recorded that its owning review and corrected plan preserved the useful reasoning, so no separate packet was retained. The routine isolated Change Review incorporation recorded its one finding, correction, limitations, and route in `findings.md` and `evidence.md`, again without redundant packet retention.
- **Owner result:** Pass. The owner accepted that the completion rule is clear, proportional, and practically unavoidable without requiring every packet to be retained.

## Completion

- **Accepted checkpoint A:** `992e05bc4a43ea6025543c6ace0e1ffd07c6de03`.
- **Archive transaction:** `openspec archive require-external-advisory-preservation-decision --json --yes` succeeded on 2026-09-10. OpenSpec modified one accepted capability, moved the complete change to `openspec/changes/archive/2026-09-10-require-external-advisory-preservation-decision/`, and reported no additions, removals, renames, or warnings.
- **Accepted specification:** The `governed-work` requirement now contains the reviewed proportional preservation decision, both valid recorded outcomes, and the missing-decision stop while preserving the previously accepted scenarios.
- **Archived links:** The improvement-packet link was adjusted for the archived directory depth; relative links and destinations were verified from their archived locations.
- **Roadmap effect:** Not applicable. This is an explicitly standalone change.
- **Completion validation:** Blocked after the successful archive transaction. `openspec validate --all --strict --json` passed all 21 accepted specifications, and archived link destinations resolved. `node --test tests/external-governed-work.test.mjs` passed 6 of 7 tests but failed because the focused preservation test reads the retired active-change delta path `openspec/changes/require-external-advisory-preservation-decision/specs/governed-work/spec.md`. `git diff --check` also reported a new blank line at EOF in `openspec/specs/governed-work/spec.md` produced by the archive merge.
- **Partial state:** The active change is absent, the complete archive exists at the path above, and the accepted `governed-work` specification contains the synchronized requirement. No completion checkpoint, integration merge, cleanup, remote deletion, or publication was performed.
- **Recovery boundary:** Preserve this archive result; do not move it back or broaden completion. Change Execute must correct the focused test to use a durable post-archive contract source and remove the accepted-spec whitespace defect, rerun affected evidence, and return through Change Review before Completion can resume. The owner retains recovery authority.
- **Recovery result:** The owner approved a surgical correction. The focused test now reads the durable accepted `governed-work` specification, the archive-generated EOF whitespace defect was removed, the focused suite passed 7 of 7, the full suite passed 232 of 232, strict validation passed all 21 accepted specifications, and `git diff --check` passed.
- **Bounded Change Review:** Context-integrated re-review confirmed that the correction changes only the post-archive evidence source and whitespace, preserves the tested contract, and introduces no new defect. The completion guard is restored.
- **Completion checkpoint C:** `3561acac640d8286a5fb372bc639482812dc74e0`, a descendant of accepted checkpoint A containing only authorized archive and recovery effects.
- **Integration target T:** Local `main` at `4dfdef20dc70587a142d182b9e3390312aafe8b4`; it already contained `origin/main` and was the exact trusted base of the governed change lineage.
- **Integration merge M:** `b26eb25412c11e0d1fc06edc8037a614ff8aac99`, created with first parent T and second parent C. Both A and C are contained in the integrated result.
- **Cleanup:** The merged local branch `change/require-external-advisory-preservation-decision` was deleted normally. The primary worktree remains on clean local `main`. The published remote change branch is retained because completion had no remote-deletion authority.
- **Publication:** Not performed during Completion. Local `main` remains unpublished; the previously published accepted branch tip remains available remotely.

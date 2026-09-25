# Delivery tasks

The exact accepted design and documentation scope are in [design.md](design.md), [support/documentation-plan.md](support/documentation-plan.md), and the six delta specs. Section drafts for tasks 1.1, 1.2, 2.1, and 3.1 are in [support/canonical-drafts.md](support/canonical-drafts.md): use the Planning, Review & Response, Operations, and exact-state handoff sections respectively. Preserve the stated meaning and exclusions; mechanical wording and placement may change. A material conflict returns to planning. Prove delivery by direct owner/consumer comparison and the focused tests named in tasks 6–8. [support/advisory-issue-76.md](support/advisory-issue-76.md) preserves full source reasoning but is not a substitute for these local instructions.

## 1. Reconcile canonical semantic-closure rules

- [ ] 1.1 Update Planning's complete-plan readiness rule and `governed-work` accepted requirement so affected-owner reconciliation runs in both directions: delta → accepted owner and material behavior → relevant accepted owner. Preserve current planning-object, evidence-label, archive-applicability, and delivery-task rules.
- [ ] 1.2 Update Review & Response and `governed-review` so a material correction follows changed protected meaning through the smallest materially affected authoritative set before stability, without creating a dependency graph, checklist artifact, or new lifecycle stage.
- [ ] 1.3 Update Change Review behavior so a disproved shared assumption keeps its broad claim invalid until materially affected obligations receive suitable replacement proof, preserving unaffected evidence.

## 2. Converge checkpoint and correction-batch behavior

- [ ] 2.1 Revise Operations' reliance/checkpoint sections and `governed-review` to distinguish semantic reliance, publication amendment-unsafety, same-context procedural continuation, and durable exact-state handoff.
- [ ] 2.2 Implement the PR #73 checkpoint-disposition decision at the point of automatic Plan/Change Review Git effects, retaining the manual record-only `review:` exception and fail-closed unresolved state.
- [ ] 2.3 Update Plan Review → Change Update composition so an already-authorized same-context correction can carry the Review-owned record into one correction checkpoint without an intervening permanent record-only commit; keep each workflow restricted to its owned paths.
- [ ] 2.4 Apply the equivalent bounded composition to Change Review → Change Execute.
- [ ] 2.5 Preserve mutation → substantive review as an exact committed-target boundary and preserve published/reviewed/evidence-dependent/accepted/durable-transfer identities.
- [ ] 2.6 Update owner guidance in `governed-git-lineage.md` with the resulting simple history model and examples of legitimate retained successors.

## 3. Make exact-state continuation usable

- [ ] 3.1 Reconcile Operations and accepted `governed-work` handoff behavior around same-session, shared-local, and remote/cross-environment access routes.
- [ ] 3.2 Ensure remote handoffs under applicable authority publish and independently verify the exact checkpoint before returning a runnable continuation; missing authority or unverifiable transfer returns a blocker instead.
- [ ] 3.3 Preserve all existing non-force, ancestry, unintended-history, repository-identity, occupancy, and incoming-fetch guards.

## 4. Close the completed-glob Change Update dead end

- [ ] 4.1 Keep upstream `openspec-update-change` as the owner of existing-artifact revision and add one OSGK-owned qualified missing-glob-child bridge only when the exact correction requires it and upstream cannot express it.
- [ ] 4.2 Resolve current schema/artifact instructions; validate concrete child path, glob containment, change-root containment, absence, collision, dependencies, and correction authority before writing.
- [ ] 4.3 Reconcile all affected existing planning artifacts, invoke archive applicability for the new delta, strict-validate, and return automatically to Plan Review.
- [ ] 4.4 Update the OpenSpec integration documentation only to explain this bounded composition; do not fork the generated workflow or create general artifact reopening.

## 5. Keep lifecycle consumers thin

- [ ] 5.1 Update `osgk-change-initiate` only with the local complete-plan affected-owner consequence and existing shared links.
- [ ] 5.2 Update `osgk-plan-review` only with the local semantic-closure and checkpoint-disposition consequences.
- [ ] 5.3 Update `osgk-change-update` with correction-packet consumption, same-lineage correction batching, and the bounded completed-glob bridge.
- [ ] 5.4 Update `osgk-change-review` only with the shared-assumption replacement-proof and checkpoint-disposition consequences.
- [ ] 5.5 Update another lifecycle skill only when direct source comparison proves a necessary local consequence; do not propagate full shared procedures.

## 6. Protect the corrected behavior with existing test families

- [ ] 6.1 Extend `tests/governed-git-lineage.test.mjs` with substantive-review freeze, publication freeze, same-context Review→correction convergence, durable handoff, exact remote accessibility, later reviewed successor, manual `review:` exception, and ambiguous-state refusal cases.
- [ ] 6.2 Extend `tests/first-plan-readiness.test.mjs` with the missing-affected-owner false-pass regression while preserving current section/label/task/delta cases.
- [ ] 6.3 Extend `tests/plan-obligation-contracts.test.mjs` with post-correction authoritative-relationship closure, direct contradiction, and disproved-shared-assumption replacement-proof cases.
- [ ] 6.4 Place completed-glob bridge cases in the existing nearest OpenSpec feature/integration test family identified by current test guidance; prefer extending `tests/openspec-feature-policy.test.mjs` when its current purpose remains faithful rather than creating a new suite.
- [ ] 6.5 Run `tests/documentation-target-review.test.mjs` for changed owner/consumer relationships and `tests/distribution-boundary.test.mjs` for source/distribution parity where their current documented purpose applies.

## 7. Validate platform-sensitive behavior proportionately

- [ ] **7.1 Linux:** run the repository-shaped Git/checkpoint fixture and complete affected focused suites; this is the primary deterministic Git proof.
- [ ] **7.2 Windows:** exercise only platform-sensitive completed-glob path handling and one exact remote fetch/handoff case if implementation uses platform path/process mechanics; do not duplicate the full Linux semantic matrix.
- [ ] **7.3 Native/Codex:** exercise one natural Plan Review correction journey and one natural Change Review remediation journey showing checkpoint disposition in actual agent behavior.
- [ ] **7.4 Paseo:** from an already-established canonical workspace, exercise the same lifecycle correction/checkpoint behavior without reopening provisioning/admission architecture. Verify actual session placement only through existing rules.
- [ ] **7.5 External advisory:** exercise one natural externally reviewed plan target if available: exact published review target remains immutable; returned correction converges into the minimum necessary successor; the corrected target is separately frozen when re-reviewed.

## 8. Reconcile evidence, documentation, and complete validation

- [ ] 8.1 Record before/after checkpoint histories for representative cases and explain why each retained durable commit is necessary.
- [ ] 8.2 Record affected-owner and replacement-proof results, including evidence reused unchanged.
- [ ] 8.3 Update canonical owner documentation and thin consumers; verify links and no semantic duplication.
- [ ] 8.4 Run direct archive-applicability comparison for every changed delta, strict OpenSpec validation, applicable focused tests, `git diff --check`, source/distribution checks, and the complete supported suite only when current project guidance requires it for these shared surfaces.
- [ ] 8.5 Preserve limitations: deterministic fixtures do not prove universal agent compliance; natural lifecycle observations remain part of acceptance evidence.

---

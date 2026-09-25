# Delivery tasks

The accepted outcome and current documentation ownership are in [the design](design.md#documentation-plan), [the Evidence and Acceptance Plan](proposal.md#evidence-and-acceptance-plan), and the schema-reported delta specs. Section drafts for tasks 1.1, 1.2, 2.1, and 3.1 are in [support/canonical-drafts.md](support/canonical-drafts.md): use the Planning, Review & Response, Operations, and exact-state handoff sections respectively. Preserve their meaning and exclusions; mechanical wording and placement may change. A material conflict returns to planning. Tasks 6–8 use direct owner/consumer inspection and focused mechanical checks for their actual claims. [support/advisory-issue-76.md](support/advisory-issue-76.md) preserves source reasoning but is not a substitute for the current plan.

## 1. Reconcile canonical semantic-closure rules

- [x] 1.1 Update Planning's complete-plan readiness rule and `governed-work` accepted requirement so affected-owner reconciliation runs in both directions: delta → accepted owner and material behavior → relevant accepted owner. Preserve current planning-object, evidence-label, archive-applicability, and delivery-task rules.
- [x] 1.2 Update Review & Response and `governed-review` so a material correction follows changed protected meaning through the smallest materially affected authoritative set before stability, without creating a dependency graph, checklist artifact, or new lifecycle stage.
- [x] 1.3 Update Change Review behavior so a disproved shared assumption keeps its broad claim invalid until materially affected obligations receive suitable replacement proof, preserving unaffected evidence.

## 2. Converge checkpoint and correction-batch behavior

- [x] 2.1 Revise Operations' reliance/checkpoint sections and `governed-review` to distinguish semantic reliance, publication amendment-unsafety, same-context procedural continuation, and durable exact-state handoff.
- [x] 2.2 Implement the PR #73 checkpoint-disposition decision at the point of automatic Plan/Change Review Git effects, retaining the manual record-only `review:` exception and fail-closed unresolved state.
- [x] 2.3 Update Plan Review → Change Update composition so an already-authorized same-context correction identifies incoming Review-owned record paths, content provenance, destination plan paths, overlap, and combined checkpoint scope. Admit only those identified record changes under Operations; retain refusal for unrelated, conflicting, or ambiguously owned dirt, and keep Update's plan-write authority separate.
- [x] 2.4 Apply the equivalent bounded composition to Change Review → Change Execute. Implement the [change-execution delta](specs/change-execution/spec.md) in `.agents/skills/osgk-change-execute/SKILL.md` as a thin consumer: include only the exact incoming Review-owned record content qualified by Operations in a same-context remediation checkpoint, never edit Review dispositions, and preserve the initial delivery and durable-transfer paths.
- [x] 2.5 Preserve mutation → substantive review as an exact committed-target boundary and preserve published/reviewed/evidence-dependent/accepted/durable-transfer identities.
- [x] 2.6 Update owner guidance in `governed-git-lineage.md` with the resulting simple history model and examples of legitimate retained successors.

## 3. Make exact-state continuation usable

- [x] 3.1 Reconcile Operations and accepted `governed-work` handoff behavior around same-session, shared-local, and remote/cross-environment access routes.
- [x] 3.2 Ensure remote handoffs under applicable authority publish and independently verify the exact checkpoint before returning a runnable continuation; missing authority or unverifiable transfer returns a blocker instead.
- [x] 3.3 Preserve all existing non-force, ancestry, unintended-history, repository-identity, occupancy, and incoming-fetch guards.

## 4. Close the completed-glob Change Update dead end

- [x] 4.1 Keep upstream `openspec-update-change` as the owner of existing-artifact revision and add one OSGK-owned qualified missing-glob-child bridge only when the exact correction requires it and upstream cannot express it.
- [x] 4.2 Resolve current schema/artifact instructions; validate concrete child path, glob containment, change-root containment, absence, collision, dependencies, and correction authority before writing.
- [x] 4.3 Reconcile all affected existing planning artifacts, invoke archive applicability for the new delta, strict-validate, and return automatically to Plan Review.
- [x] 4.4 Update the OpenSpec integration documentation only to explain this bounded composition; do not fork the generated workflow or create general artifact reopening.

## 5. Keep lifecycle consumers thin

- [x] 5.1 Update `osgk-change-initiate` only with the local complete-plan affected-owner consequence and existing shared links.
- [x] 5.2 Update `osgk-plan-review` only with the local semantic-closure and checkpoint-disposition consequences.
- [x] 5.3 Update `osgk-change-update` with correction-packet consumption and same-lineage batching. At entry, admit only the exact authorized Review-owned record dirt identified by the packet after Operations establishes safe same-context continuation; continue refusing unrelated, conflicting, or ambiguous dirt and preserve placement, overlap, checkpoint, and authority checks. Reconcile its existing-path write rule with only the schema-qualified completed-glob child exception of task 4; do not permit general file creation.
- [x] 5.4 Update `osgk-change-review` only with the shared-assumption replacement-proof and checkpoint-disposition consequences.
- [x] 5.5 Keep any other lifecycle skill thin; direct source comparison must prove its necessary local consequence before editing it. The Execute consumer in task 2.4 is explicit, not conditional.

## 6. Protect the corrected behavior with existing test families

- [x] 6.1 Record a minimal disposable ordinary-Git observation of the selected predecessor/successor mechanics, including a refused unsafe amendment, and directly inspect Operations' same-context and durable-transfer instructions. Run the existing `tests/external-advisory-publication.test.mjs` only for non-force remote transfer and failed verification. Do not claim these checks prove an agent's route choice.
- [x] 6.2 Directly compare the changed Initiation, Update, Execute, governed-review, Plan Review, and Change Review requirements against the accepted authoritative set. Use the omitted-owner, conflicting-checkpoint, and disproved-shared-assumption examples in [plan-review.md](plan-review.md) to test the semantic conclusions by inspection. Record changed and preserved scenarios, evidence, and limitations; do not use prose-presence or hardcoded disposition tests as proof of judgment.
- [x] 6.3 For the completed-glob bridge, inspect installed OpenSpec schema/instructions and the concrete child path. Use bounded temporary projects in `tests/openspec-feature-policy.test.mjs` only for runtime facts it can observe. Check positive membership and refusal for collision, path escape, a new top-level artifact, missing instructions, and no-spec-impact work. Keep agent authority qualification as separate semantic inspection.
- [x] 6.4 Run `tests/documentation-target-review.test.mjs` for stable links/locators and `tests/distribution-boundary.test.mjs` for structure. Inspect documentation quality and semantic ownership directly. Add a persistent test only for a named recurring risk with a faithful executable boundary.
- [x] 6.5 Update `docs/testing.md` only if a group's purpose, protected risk, apparatus, trigger, or limitation changes. Update `scripts/test-inventory.mjs` only if executable membership changes. If materially new proof apparatus remains, record the Proof Method Gate in the proposal before building it.

## 7. Validate platform-sensitive behavior proportionately

- [x] **7.1 Linux:** run the bounded ordinary-Git checkpoint observation, affected existing focused suites, direct source comparisons, and exact-path/refusal checks. Preserve each method's limitation.
- [x] **7.2 Windows:** exercise only platform-sensitive completed-glob path handling and one exact remote fetch/handoff case if implementation uses platform path/process mechanics; do not duplicate the full Linux semantic matrix.
- [x] **7.3 Native/Codex:** record any authorized, available pre-delivery correction journey separately from instruction inspection. Prepare exact observation steps for the first natural Plan Review correction and Change Review remediation after delivery; leave unavailable behavior observations pending for acceptance.
- [x] **7.4 Paseo:** verify actual session placement in an existing qualified workspace for any available authorized correction. Prepare the same later natural observation without re-provisioning or redesigning admission.
- [x] **7.5 External advisory:** preserve the current Issue #78 correction history as applicable evidence, with its actual limits. Prepare the next natural externally reviewed target observation if available; do not require another external reviewer, live publication, or another project's transition for delivery completion.

## 8. Reconcile evidence, documentation, and complete validation

- [x] 8.1 Record before/after checkpoint histories for representative cases and explain why each retained durable commit is necessary.
- [x] 8.2 Record affected-owner and replacement-proof results, including evidence reused unchanged.
- [x] 8.3 Update canonical owner documentation and thin consumers; verify links and no semantic duplication.
- [x] 8.4 Run direct archive-applicability comparison for every changed delta, strict OpenSpec validation, applicable focused tests, `git diff --check`, and source/distribution checks. Run the complete suite only for a named affected shared risk or invalidated prior assumption under current test guidance.
- [x] 8.5 Preserve limitations: deterministic fixtures do not prove universal agent compliance; natural lifecycle observations remain part of acceptance evidence.

---

## 9. Make external review Executive Summaries scan-first

- [ ] 9.1 Update Review & Response with one external summary rule, using the [external summary draft](support/canonical-drafts.md#draft-external-review-executive-summary): overall conclusion first, concise point-form material findings covering finding, meaning, importance, remedy, and practical risks. Preserve full packet detail, no-findings behavior, authority boundaries, and Issue return composition.
- [ ] 9.2 Link Plan Review and Change Review skills to that shared rule without copying it. Check the complete `MODIFIED` external-review requirements against their accepted owners and keep all accepted scenarios while adding scan-first scenarios.
- [ ] 9.3 Inspect canonical ownership, both lifecycle links, and actual owner-facing wording. Run applicable documentation and distribution checks only for structural claims. Record the next natural external review as the owner-visible usability observation; do not create a prose-scoring test.

---

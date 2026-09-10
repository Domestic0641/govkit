## 1. Establish the publication-policy contract

- [x] 1.1 Replace the canonical Operations policy values and semantics with `manual | balanced | always`, keep pull-request collaboration independent, require explicit legacy migration, and preserve exact-ref, non-force, verification, ambiguity, and recovery safeguards.
- [x] 1.2 Define remote-aware comparison-base reliability and the completion order for local integration, initial default-branch publication, remote verification, eligible topic-branch deletion, one evidence-only completion-record successor, final default-tip publication and verification, and retained partial-failure state.
- [x] 1.3 Define the inspected historical-cleanup procedure for clean merged local containers, separately authorized contained remote refs, stale administrative records, and every retain-without-force condition.

## 2. Reconcile lifecycle and harness consumers

- [x] 2.1 Update Change Initiate to explain the three practical choices including automatic eligible remote-topic deletion under `balanced` and `always`, recommend `balanced`, record change-scoped or standing selection, and stop for explicit migration when it encounters a legacy value.
- [x] 2.2 Update Change Execute and Change Review to apply the selected checkpoint cadence and require a current published comparison base before treating a Paseo-style remote view or review as bounded.
- [x] 2.3 Update Change Complete to apply `balanced` and `always` completion publication and verified remote-topic cleanup only after successful local integration and cleanup, create one evidence-only successor for the observed remote result, publish and verify that final default tip, while `manual` retains per-action authority and all failure paths preserve exact recovery state.
- [x] 2.4 Update harness workspace guidance only with the remote-base trigger and consequence, leaving Git mechanics with Operations.

## 3. Update owner, installation, and migration guidance

- [x] 3.1 Rewrite the governed Git owner guide around `manual`, `balanced`, and `always`; explain independent pull requests, completion effects, stale Paseo comparisons, partial failures, and safe historical cleanup.
- [x] 3.2 Update installation, upgrade, source-repository, and distributed guidance or templates that enumerate publication policies, preserving one canonical project-owned declaration and requiring explicit migration of live legacy selections.
- [x] 3.3 Inspect the distribution manifest and generated mirrors, update every directly affected distributable source, and leave both predecessor archive directories unchanged.
- [x] 3.4 Prepare the exact repository-migration choice—including automatic eligible remote-topic deletion under `balanced` and `always`—and observed fixture result for later Human Acceptance without selecting a live policy, pushing, deleting, or recording acceptance during execution.

## 4. Add proportionate regression evidence

- [x] 4.1 Extend the smallest existing bounded Git fixture owner to prove `manual`, `balanced`, and `always` checkpoint cadence, exact non-force updates, predecessor and resulting-tip verification, and ambiguity or divergence refusal.
- [x] 4.2 Add one disposable-remote two-change case proving that `balanced` and `always` publish the completed default base, delete only an eligible integrated remote topic branch, publish one evidence-only completion-record successor, and leave the second branch's remote-base diff containing only its own work.
- [x] 4.3 Prove that `manual` reports a verified current base as current, leaves remote state unchanged without exact authority, permits a separately authorized exact update, and reports only an actually insufficient or unknown comparison relationship as unable to establish a bounded change.
- [x] 4.4 Add focused legacy-value migration and historical-cleanup cases covering clean merged eligibility, separate remote authority and containment, stale-record dry run, and preservation of dirty, occupied, unmerged, divergent, missing, or ambiguous state.
- [x] 4.5 Update `docs/testing.md` only if the chosen test family's purpose, risk, shared apparatus, trigger, limitation, or reconsideration condition changes, and keep file and tier membership only in `scripts/test-inventory.mjs`.

## 5. Validate and prepare review evidence

- [x] 5.1 Run strict OpenSpec validation and compare each delta operation with its complete accepted requirement and scenario inventory.
- [x] 5.2 Run focused publication, workspace, documentation-link, and distribution checks, then run broader tests only for a named affected shared boundary and record any evidence reuse or limitation.
- [x] 5.3 Run `git diff --check`, verify that no implementation step mutated a live remote or cleaned current repository containers, and record the delivered paths, commands, observable results, limitations, and Human Acceptance material in `evidence.md`.

## 6. Correct GitHub rule and automatic-cleanup composition

- [ ] 6.1 Add a bounded read-only GitHub policy resolver for the qualified repository and default branch that combines repository merge-strategy and `delete_branch_on_merge` settings, active rules-for-branch and allowed merge methods, and classic branch protection when applicable; stop on unavailable, contradictory, incompatible, or identity-ambiguous results.
- [ ] 6.2 Revise Operations and Change Complete so a required PR governs the complete integration route, no direct default or evidence-successor push bypasses that rule, and post-merge facts use the durable GitHub PR/merge record plus independently verified refs.
- [ ] 6.3 Inspect automatic head-branch deletion before merge, block while the topic ref is still needed for recovery, verify actual post-merge absence or retention, avoid duplicate deletion, and retain protected or unverifiable refs without force.
- [ ] 6.4 Document the GitHub settings owners should configure or may leave optional, including required-PR discovery, compatible merge methods, automatic deletion, permissions, and conservative fallback behavior.
- [ ] 6.5 Add fixture cases for repository and organization rulesets, classic protection, no PR requirement, repository-level or rule-level merge-commit incompatibility, unavailable or ambiguous discovery, auto-deletion enabled and disabled, deletion prevented by a rule, already absent refs, remaining eligible refs, and retained recovery dependencies.
- [ ] 6.6 Reconcile prior evidence and Human Acceptance material, run focused and affected suites plus strict validation and archive-applicability comparison, and return the remediated delivery to the originating Change Review.

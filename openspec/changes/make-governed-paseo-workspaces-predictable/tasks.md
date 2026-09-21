## 1. Validate current contracts and predecessor evidence

- [ ] 1.1 Trace every current admission CLI/library caller and result type.
- [ ] 1.2 Classify each old admission function as delete, relocate as generic helper, or independently retained.
- [ ] 1.3 Verify current Paseo public workspace create/list/rename and checkout-branch semantics against supported installed versions/source.
- [ ] 1.4 Verify current updater/install and improvement-intake temporary Git lifecycles.
- [ ] 1.5 Reconcile the predecessor evidence and record only still-applicable observations.
- [ ] 1.6 Preserve the four adopted improvement packets as bounded evidence and honor each disposition's superseded mechanisms and limitations.

## 2. Build the minimal cross-platform Paseo provisioning boundary

- [ ] 2.1 Implement launcher resolution for validated `PASEO_CLI` then PATH.
- [ ] 2.2 Support native Windows `.cmd` and Linux executable invocation.
- [ ] 2.3 Implement public workspace inventory parsing needed for exact target reconciliation.
- [ ] 2.4 Implement existing-branch workspace create with explicit title and deterministic worktree slug.
- [ ] 2.5 Return one small structured provisioning result rather than an admission decision.
- [ ] 2.6 Render one exact platform-appropriate manual command with launcher, repository, branch, checkpoint, slug, title, JSON request, expected postconditions, and execution eligibility.

## 3. Make provisioning idempotent

- [ ] 3.1 Precheck registered Git worktrees for the canonical branch.
- [ ] 3.2 Reuse an exact already-provisioned workspace/worktree.
- [ ] 3.3 Refuse an unexpected already-checked-out canonical branch rather than invoking a suffix-creating path.
- [ ] 3.4 Attempt create exactly once.
- [ ] 3.5 Reconcile an ambiguous create result read-only for a bounded 120 seconds.
- [ ] 3.6 Recognize delayed success.
- [ ] 3.7 Return unresolved without retry when postcondition cannot be proved.
- [ ] 3.8 Permit the manual command as the first create attempt only when automation made no call and a fresh precheck remains duplicate-safe.
- [ ] 3.9 After an unresolved automatic attempt, keep the manual command ineligible until later read-only facts clear the ambiguity and still prove absence.
- [ ] 3.10 Reconcile one owner-run manual attempt read-only and never retry an ambiguous result.

## 4. Implement canonical workspace naming

- [ ] 4.1 Identify the primary checkout from Git facts.
- [ ] 4.2 Identify its exact active Paseo local-checkout workspace when unique.
- [ ] 4.3 Ensure its user-visible title is `default`.
- [ ] 4.4 Keep actual default Git branch unchanged.
- [ ] 4.5 Ensure governed worktree workspace title is exact `change/<name>`.
- [ ] 4.6 Detect duplicate primary workspace records without blindly renaming them all.
- [ ] 4.7 Classify a uniquely canonical or uniquely active/useful primary record and redundant inactive safely releasable records without touching the primary checkout.

## 5. Replace admission with generic Git placement

- [ ] 5.1 Remove governance/preflight dependency on old applicability probe.
- [ ] 5.2 Remove daemon/provider/model/version/capability admission.
- [ ] 5.3 Preserve Local/default protected-mutation refusal.
- [ ] 5.4 Preserve wrong/ambiguous worktree refusal.
- [ ] 5.5 Make ordinary authorized dirt neutral to placement.
- [ ] 5.6 Preserve lifecycle-specific cleanliness/checkpoint rules separately.
- [ ] 5.7 Preserve root canonicalization and bootstrap/context ordering.
- [ ] 5.8 Delete old admission executable/library once caller tracing proves them unnecessary.
- [ ] 5.9 Replace the accepted Plan Review and Change Review admission-bearing lineage requirements while preserving every unrelated accepted scenario.

## 6. Compose provisioning into lifecycle entry

- [ ] 6.1 Change Initiate creates only canonical branch ref in Local.
- [ ] 6.2 Initiate provisions exact branch through Paseo and returns manual provider-start handoff.
- [ ] 6.3 Initiate returns the exact manual provisioning fallback when automatic invocation is unavailable or unresolved.
- [ ] 6.4 Fresh destination session verifies Git placement then scaffolds.
- [ ] 6.5 Update can reuse/provision an established canonical branch when its workspace is genuinely absent.
- [ ] 6.6 Execute/Review/Complete never automatically launch replacement agents.
- [ ] 6.7 Preserve immutable checkpoint and publication behavior.

## 7. Implement producer-owned terminal reconciliation

- [ ] 7.1 Define shared conservative local Git cleanup predicates without a registry/database.
- [ ] 7.2 Reconcile exact merged improvement intake.
- [ ] 7.3 Reconcile exact merged `osgk/upgrade-*` state.
- [ ] 7.4 Reconcile exact merged `osgk/install-*` state.
- [ ] 7.5 Preserve open, unique, divergent, dirty, occupied, ambiguous, dependency-bearing and recovery-bearing state.
- [ ] 7.6 Add one explicit bounded maintenance entry point if no existing operation is sufficient.
- [ ] 7.7 Make cleanup failure nonblocking for unrelated work.
- [ ] 7.8 Keep all remote deletion separately qualified.
- [ ] 7.9 Accept exact commit containment or an exact verified merged-PR record for terminal integration, and never infer merge from a merely closed pull request.

## 8. Update completion and later workspace archive behavior

- [ ] 8.1 Keep completed Paseo workspace/worktree visible by default.
- [ ] 8.2 Ensure OSGK does not archive it automatically.
- [ ] 8.3 Verify later Paseo archive owns its local worktree lifecycle.
- [ ] 8.4 Reconcile only remaining eligible Git residue afterward.
- [ ] 8.5 Preserve supported retained-history/restoration behavior without building OSGK restoration machinery.

## 9. Update canonical documentation and distribution

- [ ] 9.1 Rewrite harness-workspaces as the thin provisioning/opening owner.
- [ ] 9.2 Update Operations for generic Git placement and cleanup.
- [ ] 9.3 Update governed Git lineage guide.
- [ ] 9.4 Update OpenSpec integration guide.
- [ ] 9.5 Remove admission prerequisite from Governance and managed AGENTS template/block.
- [ ] 9.6 Update affected lifecycle skills.
- [ ] 9.7 Update Improvement Capture and updater guidance.
- [ ] 9.8 Reconcile distribution manifest/projections and remove obsolete admission payloads.

## 10. Focused automated verification

- [ ] 10.1 Unit-test Windows/Linux launcher resolution.
- [ ] 10.2 Test exact checkout-branch command construction and JSON parsing.
- [ ] 10.3 Test existing/reuse/conflict/timeout/delayed-success/unresolved paths.
- [ ] 10.4 Test no automatic second create call.
- [ ] 10.5 Test exact Windows/Linux manual command rendering, eligibility, one-shot execution, postcondition verification, ambiguous-result refusal, and exact incompatibility when no supported command can be constructed.
- [ ] 10.6 Test default and change workspace titles independently from branches.
- [ ] 10.7 Test generic placement negative/positive cases.
- [ ] 10.8 Test root canonicalization and bootstrap ordering.
- [ ] 10.9 Test improvement/updater/install cleanup and expected-tip races.
- [ ] 10.10 Test one valid squash/rebase merged-PR cleanup case and closed-unmerged refusal for each shared proof path.
- [ ] 10.11 Confirm no ordinary tests still depend on admission result types.

## 11. Run real supported host/provider journeys

- [ ] 11.1 Windows + Codex.
- [ ] 11.2 Windows + Pi.
- [ ] 11.3 Linux + Codex.
- [ ] 11.4 Linux + Pi.
- [ ] 11.5 Verify mobile Paseo visibility/opening of `default` and `change/<name>`.
- [ ] 11.6 Record limitations precisely; do not promote one host observation into universal proof.
- [ ] 11.7 Exercise the manual fallback on at least one supported Windows journey and one supported Linux journey without provider orchestration or Git repair.

## 12. Perform bounded historical migration only after the new behavior passes

- [ ] 12.1 Inventory known OSGK-owned historical change/improvement/updater/install residue.
- [ ] 12.2 Include predecessor `change/make-paseo-placement-advisory-and-manual` as a candidate after its needed evidence is durably preserved.
- [ ] 12.3 Preserve one safe canonical primary workspace record, normalize it to `default`, and archive only redundant inactive safely releasable records through Paseo's public lifecycle.
- [ ] 12.4 Retain simultaneously useful ambiguous primary records for one owner selection and treat rename/archive failure as nonblocking presentation debt.
- [ ] 12.5 Preserve unique/divergent/dirty/occupied/recovery state.
- [ ] 12.6 Remove only exactly qualified local residue.
- [ ] 12.7 Apply separate remote authority before any remote branch deletion.
- [ ] 12.8 Verify the Paseo branch/workspace picker is materially cleaner after migration.

## 13. Final coherence and proof

- [ ] 13.1 Search for every remaining mandatory Paseo admission reference.
- [ ] 13.2 Search for old admission result tokens and dead callers.
- [ ] 13.3 Apply direct delta archive applicability to every changed accepted requirement.
- [ ] 13.4 Run strict OpenSpec validation.
- [ ] 13.5 Run focused project tests and `git diff --check`.
- [ ] 13.6 Verify distribution/install payload.
- [ ] 13.7 Confirm no registry, daemon, hidden state, automatic provider orchestration, blind retry, or generic Git garbage collector was added.
- [ ] 13.8 Prepare but do not claim Human Acceptance 1–2.

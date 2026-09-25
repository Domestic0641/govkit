## 1. Validate current contracts and predecessor evidence

- [x] 1.1 Trace every current admission CLI/library caller and result type.
- [x] 1.2 Classify each old admission function as delete, relocate as generic helper, or independently retained.
- [x] 1.3 Verify current Paseo public workspace create/list/rename and checkout-branch semantics against supported installed versions/source.
- [x] 1.4 Verify current updater/install and improvement-intake temporary Git lifecycles.
- [x] 1.5 Reconcile the predecessor evidence and record only still-applicable observations.
- [x] 1.6 Preserve the four adopted improvement packets as bounded evidence and honor each disposition's superseded mechanisms and limitations.

## 2. Build the minimal cross-platform Paseo provisioning boundary

- [x] 2.1 Implement launcher resolution for validated `PASEO_CLI` then PATH.
- [x] 2.2 Support native Windows `.cmd` and Linux executable invocation.
- [x] 2.3 Implement public workspace inventory parsing needed for exact target reconciliation.
- [x] 2.4 Implement existing-branch workspace create with explicit title and deterministic worktree slug.
- [x] 2.5 Return one small structured provisioning result rather than an admission decision.
- [x] 2.6 Render one exact platform-appropriate manual command with launcher, repository, branch, checkpoint, slug, title, JSON request, expected postconditions, and execution eligibility.

## 3. Make provisioning idempotent

- [x] 3.1 Precheck registered Git worktrees for the canonical branch.
- [x] 3.2 Reuse an exact already-provisioned workspace/worktree.
- [x] 3.3 Refuse an unexpected already-checked-out canonical branch rather than invoking a suffix-creating path.
- [x] 3.4 Attempt create exactly once.
- [x] 3.5 Reconcile an ambiguous create result read-only for a bounded 120 seconds.
- [x] 3.6 Recognize delayed success.
- [x] 3.7 Return unresolved without retry when postcondition cannot be proved.
- [x] 3.8 Permit the manual command as the first create attempt only when automation made no call and a fresh precheck remains duplicate-safe.
- [x] 3.9 After an unresolved automatic attempt, keep the manual command ineligible until later read-only facts clear the ambiguity and still prove absence.
- [x] 3.10 Reconcile one owner-run manual attempt read-only and never retry an ambiguous result.

## 4. Implement canonical workspace naming

- [x] 4.1 Identify the primary checkout from Git facts.
- [x] 4.2 Identify its exact active Paseo local-checkout workspace when unique.
- [x] 4.3 Ensure its user-visible title is `default`.
- [x] 4.4 Keep actual default Git branch unchanged.
- [x] 4.5 Ensure governed worktree workspace title is exact `change/<name>`.
- [x] 4.6 Detect duplicate primary workspace records without blindly renaming them all.
- [x] 4.7 Classify a uniquely canonical or uniquely active/useful primary record and redundant inactive safely releasable records without touching the primary checkout.

## 5. Replace admission with generic Git placement

- [x] 5.1 Remove governance/preflight dependency on old applicability probe.
- [x] 5.2 Remove daemon/provider/model/version/capability admission.
- [x] 5.3 Preserve Local/default protected-mutation refusal.
- [x] 5.4 Preserve wrong/ambiguous worktree refusal.
- [x] 5.5 Make ordinary authorized dirt neutral to placement.
- [x] 5.6 Preserve lifecycle-specific cleanliness/checkpoint rules separately.
- [x] 5.7 Preserve root canonicalization and bootstrap/context ordering.
- [x] 5.8 Delete old admission executable/library once caller tracing proves them unnecessary.
- [x] 5.9 Replace the accepted Plan Review and Change Review admission-bearing lineage requirements while preserving every unrelated accepted scenario.

## 6. Compose provisioning into lifecycle entry

- [x] 6.1 Change Initiate creates only canonical branch ref in Local.
- [x] 6.2 Initiate provisions exact branch through Paseo and returns manual provider-start handoff.
- [x] 6.3 Initiate returns the exact manual provisioning fallback when automatic invocation is unavailable or unresolved.
- [x] 6.4 Fresh destination session verifies Git placement then scaffolds.
- [x] 6.5 Update can reuse/provision an established canonical branch when its workspace is genuinely absent.
- [x] 6.6 Execute/Review/Complete never automatically launch replacement agents.
- [x] 6.7 Preserve immutable checkpoint and publication behavior.

## 7. Implement producer-owned terminal reconciliation

- [x] 7.1 Define shared conservative local Git cleanup predicates without a registry/database.
- [x] 7.2 Reconcile exact merged improvement intake.
- [x] 7.3 Reconcile exact merged `osgk/upgrade-*` state.
- [x] 7.4 Reconcile exact merged `osgk/install-*` state.
- [x] 7.5 Preserve open, unique, divergent, dirty, occupied, ambiguous, dependency-bearing and recovery-bearing state.
- [x] 7.6 Add one explicit bounded maintenance entry point if no existing operation is sufficient.
- [x] 7.7 Make cleanup failure nonblocking for unrelated work.
- [x] 7.8 Keep all remote deletion separately qualified.
- [x] 7.9 Accept exact commit containment or an exact verified merged-PR record for terminal integration, and never infer merge from a merely closed pull request.

## 8. Update completion and later workspace archive behavior

- [x] 8.1 Keep completed Paseo workspace/worktree visible by default.
- [x] 8.2 Ensure OSGK does not archive it automatically.
- [x] 8.3 Verify later Paseo archive owns its local worktree lifecycle.
- [x] 8.4 Reconcile only remaining eligible Git residue afterward.
- [x] 8.5 Preserve supported retained-history/restoration behavior without building OSGK restoration machinery.

## 9. Update canonical documentation and distribution

- [x] 9.1 Rewrite harness-workspaces as the thin provisioning/opening owner.
- [x] 9.2 Update Operations for generic Git placement and cleanup.
- [x] 9.3 Update governed Git lineage guide.
- [x] 9.4 Update OpenSpec integration guide.
- [x] 9.5 Remove admission prerequisite from Governance and managed AGENTS template/block.
- [x] 9.6 Update affected lifecycle skills.
- [x] 9.7 Update Improvement Capture and updater guidance.
- [x] 9.8 Reconcile distribution manifest/projections and remove obsolete admission payloads.

## 10. Focused automated verification

- [x] 10.1 Unit-test Windows/Linux launcher resolution.
- [x] 10.2 Test exact checkout-branch command construction and JSON parsing.
- [x] 10.3 Test existing/reuse/conflict/timeout/delayed-success/unresolved paths.
- [x] 10.4 Test no automatic second create call.
- [x] 10.5 Test exact Windows/Linux manual command rendering, eligibility, one-shot execution, postcondition verification, ambiguous-result refusal, and exact incompatibility when no supported command can be constructed.
- [x] 10.6 Test default and change workspace titles independently from branches.
- [x] 10.7 Test generic placement negative/positive cases.
- [x] 10.8 Test root canonicalization and bootstrap ordering.
- [x] 10.9 Test improvement/updater/install cleanup and expected-tip races.
- [x] 10.10 Test one valid squash/rebase merged-PR cleanup case and closed-unmerged refusal for each shared proof path.
- [x] 10.11 Confirm no ordinary tests still depend on admission result types.

## 11. Run real supported host/provider journeys

- [x] 11.1 Windows + Codex.
  - Codex CLI 0.151.0 ran through Paseo 0.8.0 in the exact clean canonical Windows worktree at `b61da0576fafa336ada402ef1db8c0449b0283cd`; live process ancestry, session environment, public Paseo inventory, and Git facts agreed on the installed-session placement.
- [x] 11.2 Windows + Pi.
  - Installed Windows Pi 0.84.4 observed the exact governed workspace, branch, title, and pinned checkpoint; the corrected successor also passed harmless native CMD execution with Paseo CLI 0.8.0.
- [x] 11.3 Linux + Codex.
- [x] 11.4 Linux + Pi.
  - Pi 0.84.4 ran through Paseo 0.8.0 in the exact clean canonical worktree at `938f1f372604fb64ee631908bf60ca50442d1c9c`; the returned read-only observation and an independent presiding recheck agreed on placement, inventory, and versions, with historical startup actions explicitly unproved.
- [x] 11.5 Verify mobile Paseo visibility/opening of `default` and `change/<name>`.
  - The owner opened this exact Linux change workspace into Codex through the iOS Paseo app, then confirmed that the manually pre-existing `default` workspace was visible and opened successfully.
- [x] 11.6 Record limitations precisely; do not promote one host observation into universal proof.
- [x] 11.7 Exercise the manual fallback on at least one supported Windows journey and one supported Linux journey without provider orchestration or Git repair.
  - The Windows Pi half is complete through one separately authorized native Node-to-CMD create and corrected harmless command execution. The owner-authorized Linux command created `wks_0aa04567e96c07a3`; independent read-only reconciliation confirmed the exact unsuffixed canonical workspace, branch, clean checkpoint, and absence of duplicate creation, Git repair, or provider orchestration.

## 12. Perform bounded historical migration only after the new behavior passes

- [x] 12.1 Inventory known OSGK-owned historical change/improvement/updater/install residue.
- [x] 12.2 Include predecessor `change/make-paseo-placement-advisory-and-manual` as a candidate after its needed evidence is durably preserved.
- [x] 12.3 Preserve one safe canonical primary workspace record, normalize it to `default`, and archive only redundant inactive safely releasable records through Paseo's public lifecycle.
- [x] 12.4 Retain simultaneously useful ambiguous primary records for one owner selection and treat rename/archive failure as nonblocking presentation debt.
- [x] 12.5 Preserve unique/divergent/dirty/occupied/recovery state.
- [x] 12.6 Remove only exactly qualified local residue.
- [x] 12.7 Apply separate remote authority before any remote branch deletion.
- [x] 12.8 Verify the Paseo branch/workspace picker is materially cleaner after migration.
  - The owner reported `Pass` for the post-migration picker in the iOS Paseo app; this is a bounded owner-visible assessment, not a universal client claim.

## 13. Final coherence and proof

- [x] 13.1 Search for every remaining mandatory Paseo admission reference.
- [x] 13.2 Search for old admission result tokens and dead callers.
- [x] 13.3 Apply direct delta archive applicability to every changed accepted requirement.
- [x] 13.4 Run strict OpenSpec validation.
- [x] 13.5 Run focused project tests and `git diff --check`.
- [x] 13.6 Verify distribution/install payload.
- [x] 13.7 Confirm no registry, daemon, hidden state, automatic provider orchestration, blind retry, or generic Git garbage collector was added.
- [x] 13.8 Preserve Post-completion Verification 1–2 without claiming their result or making them completion prerequisites.

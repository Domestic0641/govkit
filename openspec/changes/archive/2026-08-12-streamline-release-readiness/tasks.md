## 1. Establish the release-check baseline

- [x] 1.0 Complete and archive `stabilize-release-architecture`, rebase this delta against its accepted release-readiness specification, and repeat direct scenario-by-scenario archive-applicability comparison before implementation.
- [x] 1.1 Record current per-phase and end-to-end timings, duplicate test-file execution, fixed-delay floors, command output volume, and retained limitations on the execution checkpoint.
- [x] 1.2 Define one ordered unique release-check inventory covering exact OpenSpec version, strict accepted specs, strict active changes, every required Node test file once, and diff integrity; add a test proving uniqueness and coverage.

## 2. Remove deterministic interaction delay

- [x] 2.1 Replace the fixed-sleep PTY interaction in root-command upgrade and failure tests with output-triggered prompt detection, immediate response, bounded timeout, and captured failure diagnostics.
- [x] 2.2 Add focused success, early-prompt, missing-prompt timeout, process-exit, and cleanup coverage without weakening interactive approval or recovery-ledger proof.

## 3. Implement the single release command

- [x] 3.1 Add project-owned root `osgk-release` with one mandatory explicit tag, strict tag/ref/source validation, concise phase/timing output, and raw actionable failure diagnostics.
- [x] 3.2 Implement nonduplicative check execution and local candidate preparation/verification, including tag object, commit/tree, clean full-clone qualification, canonical absence, cleanup, and no-authority stop.
- [x] 3.3 Implement fail-closed repeat invocation that treats state as mechanical eligibility only, displays exact publication facts, obtains immediate confirmation, and uses contained argv-based Git with `--no-follow-tags`, hooks disabled, exact endpoint validation, and canonical-ref comparison.
- [x] 3.4 Add disposable tests for invalid or inferred tags, dirty/incomplete source, phase failure, local/canonical conflicts, missing authority, `push.followTags=true`, an extra reachable tag, pre-push hook suppression, exact authorized publication, post-push verification failure, immutable-tag preservation, and cleanup.

## 4. Replace the manual procedure

- [x] 4.1 Rewrite `docs/release-readiness.md` around `./osgk-release <explicit-tag>`, its phase/timing output, evidence, retained review/publication/acceptance gates, failure stops, and superseding-release recovery; remove the pasted multi-command workflow.
- [x] 4.2 Verify `AGENTS.md` -> `docs/README.md` -> release readiness routes maintainers to the command, while distributable documentation contains no release-creation command or procedure.
- [x] 4.3 Run the required documentation fresh-reader check and apply only within-plan editorial corrections.

## 5. Validate and prepare the later release

- [x] 5.1 Run strict accepted-spec and all-change validation, direct delta archive-applicability comparison, focused release-command and documentation tests, the unique complete suite, and `git diff --check`.
- [x] 5.2 Compare corrected timings with the recorded baseline, explain remaining cost by phase, and prove reduced delay comes from deduplication/event-driven coordination rather than omitted coverage.
- [x] 5.3 Exercise one-command preparation for an explicit later unpublished annotated tag in an owned local release environment and record Automated Evidence 1–3 with exact refs, commit/tree, results, limitations, cleanup, and absence of canonical effects.
- [x] 5.4 Preserve Human Acceptance 1 for one-command usability, Human Acceptance 2 for exact later tag publication, Automated Evidence 4 for fresh canonical verification, and Human Acceptance 3 before completion.

## 6. Correct disproportionate suite latency

- [x] 6.1 Measure per-file runtime and map every existing test file and named release risk to fast, integration, or final real-journey proof.
- [x] 6.2 Add explicit default and integration test entry points; keep the default suite below 30 seconds on the reference environment and prevent tier overlap.
- [x] 6.3 Separate repeated heavyweight setup journeys into the integration tier while preserving isolated mutation/recovery targets and every named failure mode.
- [x] 6.4 Update the release command and documentation to run the fast tier once, integration once, and one final real candidate journey; add tests for tier coverage and uniqueness.
- [x] 6.5 Record before/after timings, run both tiers, strict OpenSpec validation, and `git diff --check`; preserve the disposable preparation rerun plus later publication and Human Acceptance gates for bounded Change Review.

## 7. Automate release-version selection

- [x] 7.1 Discover and validate the latest unambiguous canonical stable semantic-version tag, default to the next minor version, and support mutually exclusive `--patch`, `--minor`, and `--major` policies without positional tag input.
- [x] 7.2 Display the canonical base, bump policy, and exact calculated candidate before mutation; preserve identical-invocation resume, exact publication confirmation, immutable-tag, and fail-closed authority behavior.
- [x] 7.3 Add focused coverage for default, patch, minor, major, malformed/ambiguous canonical state, conflicting candidates, invalid arguments, and repeat invocation.
- [x] 7.4 Update project release guidance and evidence for automatic selection, then run only the focused validation needed for this correction unless the owner authorizes broader tests.

## 8. Remove duplicate heavyweight journeys

- [x] 8.1 Audit heavyweight files without running the suite and identify duplicate full-repository install, upgrade/current, worktree, and recovery coverage between toolkit-sync and the public bootstrap coordinator.
- [x] 8.2 Remove the four duplicate toolkit-sync journeys while retaining unique migration, containment, unsafe-state, drift, callback, generated-shape, and partial-failure proof.
- [x] 8.3 Run only the reduced toolkit-sync file and record its result and timing; do not run the full integration or repository suite without further owner direction.

## 9. Remove the remaining bootstrap stall

- [x] 9.1 Remove repeated real create/install/upgrade/current, worktree, and injected-failure bootstrap journeys that duplicate engine-level boundaries and Human Acceptance.
- [x] 9.2 Retain compact engine lifecycle and worktree cases plus unique fault-injection coverage; retain bootstrap qualification, disclosure, checkpoint, and argument-refusal cases.
- [x] 9.3 Time only the two changed focused files and preserve the owner's prohibition on a broad suite rerun.

## 10. Make preparation read-only

- [x] 10.1 Change default release preparation to qualify and report the intended tag, commit, tree, endpoint, checks, and cleanup without creating a local tag.
- [x] 10.2 Keep annotated tag creation confined to the publication-ready boundary and preserve exact confirmation and immutable recovery.
- [x] 10.3 Update focused tests, guidance, and evidence; run only focused release and documentation checks.

## 11. Complete one-command interaction

- [x] 11.1 Display exact patch, minor, and major candidate versions before asking the operator to select one, with minor as the default.
- [x] 11.2 Keep the verified tag disposable until the same invocation's exact publication prompt; decline leaves local and canonical state unchanged.
- [x] 11.3 Update focused tests, guidance, evidence, and review for the final one-command interaction.

## 12. Simplify final publication confirmation

- [x] 12.1 Replace phrase retyping with `Publish now? [yes/no]:`; accept only normalized `yes` and treat every other response as a safe decline.
- [x] 12.2 Update focused proof, guidance, evidence, and bounded review without running broad suites.

## 13. Correct the published setup selector defect

- [x] 13.1 Replace stale `v0.3.0` supported selectors with corrective release `v0.4.1` across the root README, Kit README, Getting Started, and Toolkit Setup.
- [x] 13.2 Make the root release command fail before expensive qualification when any source-facing setup document does not name the selected candidate.
- [x] 13.3 Replace stale hard-coded test expectations and run focused selector and documentation proof only.

## 14. Remove release-version stamping from setup documentation

- [x] 14.1 Replace all fixed release tags in source-facing setup entry points with one command that resolves the highest stable annotated tag automatically.
- [x] 14.2 Keep release preflight independent of the selected patch, minor, or major version while rejecting missing automatic-selection behavior and fixed release tags.
- [x] 14.3 Prove the documented selector ignores lightweight and prerelease tags, selects the highest stable annotated tag, and requires no documentation edit for a new release.

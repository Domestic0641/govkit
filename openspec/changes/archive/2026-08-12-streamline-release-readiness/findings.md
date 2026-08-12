# Change Review findings: streamline release readiness

## Preflight

- **Entry provenance:** automatic from Change Execute checkpoint `662e69a`,
  tree `2ef8fc2`, with reviewed-plan base `02dfcb3`.
- **Coverage:** `new`; first delivery with no earlier delivery-review baseline.
- **Rigor:** Focused. The implementation coordinates irreversible tag
  publication, while all publication tests remain confined to disposable
  repositories.
- **Stage 1:** isolated read-only reviewer. Producer Codex `gpt-5.6-sol` low;
  selected/requested reviewer `gpt-5.6-sol` medium. Actual reviewer model and
  reasoning were not exposed; no fallback or follow-up occurred.
- **Scope:** all nine delivered paths, two additive requirements/eight
  scenarios, exact identity/authority/ref effects, failure and recovery,
  documentation, tests, evidence, and archive applicability.

## Review Finding 1: Publication can differ from disclosed identity

- **Severity/claim:** high. `publishCandidate` used a previously captured tag
  object across the confirmation boundary and pushed the live tag ref. A
  disposable reproduction retagged during confirmation; the remote received a
  different object from the one disclosed, and the mismatch was detected only
  after the irreversible effect without immutable-publication diagnostics.
- **Stage 2 assessment:** verified. This violates exact revalidation,
  publication authority, and partial-success recovery.
- **Disposition:** accept; local correction. Reinspect after confirmation,
  require every disclosed fact unchanged, push the verified object ID to the
  exact tag ref, and classify every post-attempt remote state.
- **Roadmap effect:** none; standalone delivery correction preserves the plan.

## Review Finding 2: Nonzero push can hide an immutable remote effect

- **Severity/claim:** high. A transport can return nonzero after the receiver
  accepts the ref. Current control flow throws before rereading the remote and
  could falsely report that no canonical effect occurred.
- **Stage 2 assessment:** verified from control flow; a live network ambiguity
  was not induced.
- **Disposition:** accept; local correction. Query the exact canonical ref
  after every push attempt and classify no effect, exact publication, or
  unexpected effect with immutable partial-success diagnostics.
- **Roadmap effect:** none.

## Review Finding 3: Preparation does not qualify the tagged candidate clone

- **Severity/claim:** high. Checks run in the working checkout before tag
  creation; only post-publication verification uses a fresh clone. The
  accepted prepublication candidate requirement and task 3.2 require a normal
  full clone detached at the unpublished tag with identity/setup proof.
- **Stage 2 assessment:** verified structural omission. Existing evidence
  proves the working commit, not the tag-selected clone journey.
- **Disposition:** accept; local correction. After tagging, clone locally with
  normal full-clone semantics, detach at the tag, verify object/commit/tree,
  complete history and cleanliness, run the full release checks, and prove
  cleanup before stopping for review.
- **Roadmap effect:** none.

## Review Finding 4: Negative-path and cleanup proof is overstated

- **Severity/claim:** medium. Focused tests lack shallow/partial source cases,
  and timeout coverage does not observe process-group termination although
  tasks/evidence claim incomplete-source and cleanup proof.
- **Stage 2 assessment:** verified evidence-completion defect.
- **Disposition:** accept; local correction. Add shallow/promisor refusals and
  observable process-group cleanup; update evidence to actual results.
- **Roadmap effect:** none.

## Stage 2 route

All four findings preserve the reviewed plan, are confined to the approved
implementation/test/evidence paths, add no permission or external effect, and
leave no consequential choice. The original owner invocation supplied exact
execution authority for these requirements. Route one consolidated correction
to Change Execute, then return automatically for bounded Change Review.

## Consolidated remediation return

- **Review Finding 1:** corrected. Publication reinspects source, tag object,
  commit/tree, endpoint, and canonical absence immediately after confirmation,
  refuses any drift, and pushes the verified object ID rather than a live ref.
- **Review Finding 2:** corrected. Every push attempt is followed by canonical
  ref reconciliation. Nonzero/exact publication and unqueryable outcomes carry
  immutable-effect diagnostics; no-effect failure remains distinct.
- **Review Finding 3:** corrected. Preparation creates the candidate in a
  disposable `--no-local` normal full clone, detaches and verifies identity,
  history and cleanliness, runs the unique complete check inventory there,
  transfers the exact verified tag object only after success, and cleans up.
- **Review Finding 4:** corrected. Focused tests now cover shallow and promisor
  refusal and require observed process-group exit after prompt timeout.
- **Changed paths:** `scripts/release.mjs`, `tests/release-command.test.mjs`,
  `tests/pty-interaction.mjs`, `docs/release-readiness.md`, this findings record,
  and `evidence.md`. Protected plan meaning and roadmap state remain unchanged.
- **Return:** automatic bounded Change Review.

## Bounded Change Review result

- Review Findings 1–4 are verified corrected by focused tests and direct code,
  documentation, and evidence inspection. No new release-owned defect is
  identified.
- Archive applicability remains exact: the two additive requirements preserve
  the accepted release-readiness scenarios. Strict accepted-spec and
  all-change validation pass; focused release/documentation/distribution tests
  and `git diff --check` pass.
- Acceptance readiness is not yet stable because dependent concurrent commits
  `6981e4f` and `5efa8f2` make the required complete-suite phase fail 2 of 115
  unrelated improvement-organization cases. Since the release command is
  correctly fail-closed, a final one-command candidate cannot prepare on the
  current repository state.
- **Disposition:** concrete inseparable evidence-dependency blocker. Preserve
  the release correction and return control without changing the concurrent
  change. Resume bounded Change Review after its owner restores the complete
  suite, repeating only the full-suite and one-command preparation evidence.

## Human-invoked tiered-suite review

### Preflight

- **Entry:** owner request, `change review`; context-integrated Stage 1.
- **Target:** tiered-suite delivery `aaa7ccd`, tree `53b753d`, with later
  unrelated improvement-only commit `d80122b` excluded from delivery scope.
- **Coverage:** bounded. Review covers the owner-directed test-tier correction,
  its plan update, two entry points, shared inventory, release composition,
  documentation, timing, and dependent evidence.
- **Validation:** OpenSpec 1.8.0 preflight healthy; Apply reports 21/21 tasks;
  strict accepted-spec and all-change validation pass; delta Show reports the
  intended two additive requirements and ten scenarios; `git diff --check`
  passes. Recorded runs are fast 88/88 in 21.71 seconds and integration 27/27
  in 193.45 seconds.

### Review Finding 5: Fast tier contradicts its clone-exclusion contract

- **Severity/claim:** medium. The fast tier includes
  `tests/release-command.test.mjs`, whose eight cases create repeated working
  and bare repositories and clones. The default still meets its measured
  30-second target, but the delta and design categorically say it excludes
  repeated clone journeys.
- **Evidence:** `scripts/test-inventory.mjs` places `release-command` in
  `FAST_TEST_FILES`; its fixture helper creates a Git repository and bare
  remote per case, while preparation tests add normal full clones.
- **Stage 2 assessment:** verified. The latency objective succeeds, but the
  delivered tier boundary and documented claim are inaccurate.
- **Disposition:** accept; local correction. Either move the clone-heavy
  release-command file to integration and re-prove the fast threshold, or
  narrow the plan/spec wording to exclude repeated heavyweight setup journeys
  rather than every clone. Preserve complete release coverage and the 30-second
  target.
- **Roadmap effect:** none.

### Review Finding 6: Tier completeness is not repository-derived

- **Severity/claim:** high. Inventory validation proves only that two manually
  maintained arrays are nonempty and disjoint. A new `tests/*.test.mjs` file
  omitted from both arrays would not fail validation, so the claimed mapping
  of every test file and complete release coverage can silently drift.
- **Evidence:** `validateTestInventory()` never reads or receives the actual
  test-file set; `release-command.test.mjs` compares only the release phases
  with those same arrays.
- **Stage 2 assessment:** verified. This invalidates the durable completeness
  safeguard while leaving current 15-file coverage factually complete.
- **Disposition:** accept; local correction. Add a repository-derived
  inventory check that compares sorted `tests/*.test.mjs` paths with the union
  of both tiers and rejects missing, extra, or overlapping paths. Keep runtime
  production code simple; the filesystem completeness assertion may remain in
  the focused test.
- **Roadmap effect:** none.

### Stage 2 route

Both findings preserve the approved tier architecture and release-safety
meaning, affect only `scripts/test-inventory.mjs`,
`tests/release-command.test.mjs`, and directly dependent documentation/evidence,
and add no external effect. Review has no implementation authority. Recommend
one bounded Change Execute correction, then automatic bounded Change Review;
repeat the fast timing, focused inventory checks, and only evidence invalidated
by the selected tier-boundary correction.

### Consolidated tier-completeness remediation return

- **Review Finding 5:** corrected. The clone-heavy release-command test file
  now belongs to integration; the fast tier passes 80/80 in 18.78 seconds.
- **Review Finding 6:** corrected. The focused inventory test reads the actual
  repository `tests/*.test.mjs` set and requires exact equality with the
  disjoint tier union and release schedule.
- **Changed paths:** `scripts/test-inventory.mjs`,
  `tests/release-command.test.mjs`, this findings record, and `evidence.md`.
  Protected plan meaning and roadmap state remain unchanged.
- **Evidence:** focused release tests pass 8/8 in 3.09 seconds; default tests
  pass 80/80 in 18.78 seconds. The owner stopped the integration rerun before
  completion, so bounded review must not claim a new complete integration
  result.
- **Return:** automatic bounded Change Review, limited to the corrected tier
  boundary, repository-derived completeness assertion, and available evidence.

### Bounded tier-completeness review result

- Review Findings 5–6 are verified corrected by direct inspection and the
  completed focused/default evidence. The 15 repository test files are mapped
  exactly once; clone-heavy release cases are integration-only; release
  composition remains fast then integration with no omission or overlap.
- The corrected default feedback loop is stable at 80/80 in 18.78 seconds.
  The separately executed release-command file passes 8/8 in 3.09 seconds.
- Owner direction stopped the integration rerun, so review preserves rather
  than replaces the earlier integration evidence. This limitation does not
  reopen either corrected defect, but a later release checkpoint must still
  run the integration tier and disposable candidate journey before any
  publication decision.
- No new defect, plan change, roadmap effect, publication authority, or
  canonical effect is identified. Human Acceptance 1 is ready; publication
  and final acceptance gates remain pending.

## Human Acceptance usability correction

- **Finding 7:** manual version selection is unnecessary operator friction.
- **Disposition:** accepted plan correction. Discover the latest canonical
  stable semantic version, default to the next minor version, allow mutually
  exclusive patch/minor/major overrides, and disclose the exact candidate
  before mutation.
- **Authority:** owner approved the proposed automatic-minor-default policy.
- **Route:** Change Update to bounded Plan Review; if stable, Change Execute
  returns to this Change Review. No release or publication authority is added.

### Bounded Plan Review result for Finding 7

- **Coverage/rigor:** automatic bounded Verification, context-integrated. The
  reviewed surface is the seven corrected plan/record paths at `b10718e`.
- **Result:** stable. Canonical version discovery, deterministic semantic
  arithmetic, a minor default, mutually exclusive overrides, pre-mutation
  disclosure, and unsafe-state refusal form one coherent contract. They remove
  manual lookup without treating repository state as release authority.
- **Preserved controls:** exact candidate validation, independent Change
  Review, separate publication authority and immediate confirmation, contained
  tag-only push, immutable recovery, canonical verification, and Human
  Acceptance remain intact.
- **Plan completeness:** OpenSpec strict validation passes; the delta remains
  behavior-changing and archive-applicable. Tasks 7.1–7.4 accurately represent
  the remaining implementation, focused proof, documentation, and evidence.
- **Evidence preview:** prior positional-interface usability is invalidated;
  tier timing and publication safety remain preserved. Execution must run
  focused version-selection/release tests only unless the owner later
  authorizes broader suites.
- **Route:** resume Change Execute under the owner-approved sequence, then
  return automatically to bounded Change Review. No tag or publication effect
  is authorized.

### Finding 7 remediation return

- Automatic canonical version discovery and minor-default calculation are
  implemented in `osgk-release` and `scripts/release.mjs`; project guidance and
  focused release coverage reflect the new interface.
- Focused version selection passes 1/1. The broader focused file is 8/9 only
  because its repository-derived inventory check detected a concurrent
  untracked test outside this correction; all eight other release cases pass.
- Changed execution paths are `osgk-release`, `scripts/release.mjs`,
  `tests/release-command.test.mjs`, `docs/release-readiness.md`, tasks, evidence,
  and this record. No roadmap, publication, or canonical state changed.
- Return to bounded Change Review with the concurrent inventory dependency
  explicit; do not run broader suites without new owner direction.

### Bounded Change Review result for Finding 7

- Finding 7 is verified corrected by direct implementation, CLI, guidance, and
  focused-evidence inspection. Default, patch, minor, and major arithmetic is
  deterministic; the canonical base, policy, and candidate are disclosed
  before mutation; missing/malformed version state fails closed.
- Existing exact-tag internals continue to protect candidate identity and keep
  publication authority, immediate confirmation, contained push, immutable
  recovery, and canonical verification separate from version calculation.
- No new release-owned defect is identified. Strict selected-change validation
  and diff integrity pass; focused version selection passes 1/1.
- Human Acceptance cannot yet run successfully on the current shared tree:
  concurrent uncommitted work introduced
  `tests/fresh-reader-conditional.test.mjs` without a tier assignment, and the
  repository-derived completeness safeguard correctly fails. The concurrent
  owner must classify that test before release preparation resumes.
- No tag, remote ref, publication, roadmap, or acceptance effect occurred.

### Finding 7 external-journey correction

- The owner-supplied preparation transcript verified that automatic selection
  entered release checks, then failed only because two project documentation
  assertions retained the superseded positional-tag syntax.
- `tests/toolkit-documentation.test.mjs` now checks `./osgk-release`, the next
  minor default, and patch/minor/major overrides. Focused proof passes 4/4.
- The failed preparation created no canonical effect. A fresh preparation run
  is still required for Human Acceptance 1. The concurrent inventory dependency
  is resolved by assigning its deterministic fresh-reader test to the fast
  tier; focused repository-derived inventory proof passes 1/1.

## Review Finding 8: Heavyweight integration proof is duplicated

- **Severity/claim:** high usability cost. Toolkit-sync repeated four complete
  repository journeys already covered through the public bootstrap coordinator,
  keeping release preparation above three minutes without a distinct safety
  boundary.
- **Disposition:** corrected under exact owner direction. Duplicate direct
  install, worktree install, multi-stage v2 upgrade/current, and already-current
  engine journeys are removed; their public coordinator coverage remains.
- **Preserved proof:** unique v1 migration, canonical planning, containment,
  unsafe state, drift, callbacks, generated-shape mismatch, and after-write
  partial failure remain in toolkit-sync.
- **Evidence:** reduced toolkit-sync passes 6/6 in 3.51 seconds. No broad suite
  was run and no external effect occurred.

### Bounded Change Review result for Finding 8

- Finding 8 is verified corrected. Direct comparison confirms each removed
  full-repository boundary remains exercised by `osgk-bootstrap`; the retained
  toolkit-sync cases cover distinct engine contracts and injected failures.
- Focused toolkit-sync proof passes 6/6 in 3.51 seconds. Strict selected-change
  validation and diff integrity pass. No new delivery defect is identified.
- Complete integration timing is intentionally unclaimed because the owner
  prohibited another broad run. Human Acceptance 1 may retry the real release
  command; its observed timing will provide the relevant end-to-end result.

## Review Finding 9: Bootstrap remains the dominant integration stall

- **Severity/claim:** high usability failure. After Finding 8, the real release
  attempt still stopped visibly at integration because bootstrap repeated full
  public create/install/upgrade/current, worktree, and recovery journeys.
- **Disposition:** corrected under immediate owner direction. Repeated public
  setup journeys are removed; compact engine fixtures retain install, upgrade,
  current, worktree, migration, and fault-injection boundaries. Bootstrap keeps
  only its distinct qualification, disclosure, checkpoint, and CLI contracts.
- **Evidence:** bootstrap passes 9/9 in 4.77 seconds; toolkit-sync passes 8/8 in
  6.94 seconds. No broad suite was run. No tag or canonical effect occurred.
- **Review result:** direct coverage comparison finds no omitted named boundary.
  The final real release attempt remains the single public-command composition
  proof and Human Acceptance observation.

## Review Finding 10: Preparation creates the tag too early

- **Severity/claim:** high usability defect. Read-only review was represented
  by a local annotated tag, so ordinary later release-bound commits produced a
  confusing conflict with the still-unpublished version name.
- **Disposition:** accepted under owner direction. Default preparation becomes
  read-only; explicit `--publish` owns tag creation after stable review and
  exact approval.
- **Bounded Plan Review:** stable. The correction removes hidden state while
  preserving candidate identity, repeated qualification, exact confirmation,
  contained push, immutable recovery, and canonical verification. No roadmap
  or publication authority is added.
- **Route:** Change Execute then bounded Change Review; focused checks only.

### Finding 10 remediation and bounded review

- Corrected. Default preparation is read-only, while explicit `--publish`
  creates the annotated tag only after repeated qualification.
- Focused preparation passes 1/1 and documentation passes 4/4. Direct review
  confirms publication can no longer be inferred from local tag state and all
  exact confirmation, contained-push, reconciliation, and immutable-recovery
  controls remain.
- No new defect or external effect is identified. Human Acceptance 1 must be
  repeated after intentionally removing the old unpublished local candidate.

## Review Finding 11: The corrected flow still requires two commands

- **Severity/claim:** high usability defect. Separating qualification and
  `--publish` still exposed lifecycle mechanics instead of providing the one
  command requested by the owner.
- **Disposition:** corrected under exact owner direction. One invocation shows
  concrete patch/minor/major versions, asks for the selection, qualifies the
  exact disposable tag, then asks whether to publish it.
- **Evidence/review:** focused one-command cases pass 3/3 and documentation
  cases pass 4/4. Decline preserves a stale local candidate and has no canonical
  effect; exact confirmation replaces it only after disclosure and publishes
  one verified tag in a disposable remote. Direct review finds exact identity,
  confirmation, contained push, reconciliation, and immutable recovery intact.
- **Result:** stable for Human Acceptance. The prior two-command interface and
  manual local-tag cleanup instruction are superseded.

## Review Finding 12: Exact phrase retyping is unnecessary friction

- **Severity/claim:** medium usability defect. Requiring `publish <tag>` after
  already displaying every immutable publication fact adds typing friction
  without improving the verified identity boundary.
- **Disposition:** corrected under owner direction. The final prompt is strict
  yes/no; only normalized `yes` proceeds and every other response safely
  declines.
- **Review focus:** preserve complete disclosure, confirmation immediacy,
  no-effect decline, exact ref containment, and post-attempt reconciliation.

### Bounded Change Review result for Finding 12

- Verified corrected. Focused interaction passes 3/3 and documentation passes
  4/4; strict selected-change validation and diff integrity pass.
- Only `yes` proceeds. Decline preserves the stale local candidate and remote
  absence; confirmation replaces it only after disclosure and publishes one
  exact tag. Identity drift, hooks, follow-tags, reconciliation, and immutable
  failure handling remain intact.
- No new defect or external effect is identified. Human Acceptance may resume
  with the single interactive command.

## Canonical publication result

- The owner selected minor and answered `yes` after complete disclosure.
  Canonical `v0.4.0` now exists immutably at tag object
  `2a4b91e5ffe0901b72b454bda272233d5811af6f`, commit
  `aff16e647c0a0c5af7165a9cd8add653d253a820`, and tree
  `9b3532530f2c0bb4423f89cb4210f31b0a820e2c`.
- Fresh canonical verification passed all phases. Human Acceptance 3 is the
  only remaining acceptance decision before Change Complete eligibility.

## Review Finding 13: v0.4.0 installs v0.3.0

- **Severity/claim:** critical release defect. The immutable `v0.4.0` payload's
  source-facing installation documents still selected `v0.3.0`, and the
  documentation test explicitly required that stale value. A successful fresh
  installation therefore proved the old release, not `v0.4.0`.
- **Disposition:** verified and corrected under owner direction. Published
  `v0.4.0` remains immutable and fails Human Acceptance 3. Source-facing
  selectors now target corrective patch `v0.4.1`.
- **Preventive control:** release entry validates the candidate tag is present
  in root README, Kit README, Getting Started, and Toolkit Setup before running
  qualification. Focused mismatch and documentation tests pass.
- **Route/result:** bounded correction is stable with no roadmap effect. A new
  one-command patch publication and fresh canonical installation are required;
  no authority moves or deletes `v0.4.0`.

### Bounded Change Review result for Finding 13

- Verified corrected. All four source-facing setup documents select `v0.4.1`;
  the release entry rejects a candidate whose exact supported-selector wording
  is stale before starting expensive qualification.
- Focused selector, documentation, distribution-boundary, strict change
  validation, and diff-integrity checks pass. The broad suite was intentionally
  not repeated because the correction is bounded and the owner directed that
  the slow tests stop.
- `v0.4.0` remains immutable and defective. The retained next gate is a patch
  publication followed by a fresh `v0.4.1` installation for Human Acceptance.

## Review Finding 14: Fixed selector stamping breaks advertised version choices

- **Severity/claim:** high release usability defect. The first Finding 13
  correction embedded `v0.4.1`; selecting the command's advertised minor
  `v0.5.0` therefore failed before qualification. The release UI and selector
  guard contradicted one another.
- **Disposition:** corrected under owner direction. Setup documentation now
  resolves the highest stable annotated tag automatically and contains no
  concrete release tag. Release preflight verifies that stable automatic
  contract rather than comparing documentation with the selected candidate.
- **Evidence/review:** focused behavior passes 2/2 and proves the resolver
  chooses `v0.5.0` over stable `v0.4.0`, annotated prerelease `v2.0.0-rc.1`,
  and lightweight `v9.0.0`. Documentation passes 4/4, distribution boundary
  passes 2/2, and strict change validation and diff integrity pass.
- **Result:** stable. Patch, minor, and major choices no longer require source
  edits or a release-preparation commit. The owner's selected next candidate
  remains minor `v0.5.0`; publication and fresh-install acceptance are retained.

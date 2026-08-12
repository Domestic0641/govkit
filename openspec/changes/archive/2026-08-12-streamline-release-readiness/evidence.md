# Delivery evidence: streamline release readiness

## Execution boundary

- Immutable reviewed-plan base: `02dfcb3`.
- Predecessor `stabilize-release-architecture` was accepted and archived at
  `80384b3`; its release-readiness requirements are present in the accepted
  specification.
- OpenSpec 1.8.0 Show reports two additive requirements and eight scenarios.
  Direct comparison preserves every applicable accepted release identity,
  local-candidate, independent-review, publication-authority, immutable-tag,
  canonical-verification, source-qualification, and setup scenario.
- No roadmap applies. No real canonical tag, push, publication, deployment,
  acceptance, or accepted-spec mutation is in this execution scope.

## Automated Evidence 1: Unique checks remove measured friction — passed

- Baseline observations at `02dfcb3`: OpenSpec version 0.39 s/6 bytes, strict
  accepted specs 0.71 s/30,738 bytes, and strict active changes 0.56 s/488
  bytes. The documented sequence scheduled `osgk-bootstrap` and
  `toolkit-sync` once in a focused command and again through `tests/*.test.mjs`;
  four documentation files were likewise repeated. Two PTY cases each imposed
  a fixed 15-second pre-response plus 5-second post-response wait, a 40-second
  deterministic floor across those cases before real work.
- Corrected inventory: `scripts/release.mjs` contains one ordered list of 15
  test files. `tests/release-command.test.mjs` proves exact coverage and
  uniqueness. Successful validation JSON is captured by the coordinator and
  summarized; raw output is emitted only on failure.
- Corrected event evidence: `tests/pty-interaction.mjs` responds when the
  observable prompt appears and uses a bounded process-group timeout with
  captured output. Focused prompt success, missing prompt, early exit, and
  cleanup checks pass in about 90 ms, removing the fixed 40-second floor.
- Remaining cost is real OpenSpec validation, source qualification, and the
  project tests themselves. Timings remain machine-specific; removal claims
  concern scheduled duplication and deterministic waits, not an absolute
  runtime promise.

## Automated Evidence 2: One command prepares and resumes safely — passed

- Focused command: `node --test tests/release-command.test.mjs`.
- Seven cases pass for inventory, mandatory explicit tag, local preparation,
  dirty/local/canonical/failing states, authority/confirmation, contained
  publication, post-push failure, and event-driven interaction.
- Disposable preparation creates only an annotated local `v1.2.3`, records its
  tag object/commit/tree, reports the independent-review gate, and leaves the
  bare canonical fixture without a tag.
- Real one-command exercise: in owned local environment
  `/tmp/osgk-release-execute-UFINuX`, `./osgk-release v0.4.0` passed OpenSpec
  version (364 ms), accepted specs (568 ms), active changes (531 ms), the
  complete 114-case project suite (207,193 ms), and diff integrity (6 ms).
  It prepared annotated local tag object
  `5991564e23a96bcb384a02bbfe652df47a4e0ce7` at commit
  `73fd56dcacfd76365ca528c690de16ca68c663cb`, tree
  `267ed671d3b74f2e7cf10f09fbc2ad349d045cf3`, and stopped at independent
  review/exact publication authority. The disposable canonical bare remote
  contained no tag and received no publication effect.
- The repeat path requires the exact immediate response `publish <tag>`; a
  generic `approve` is refused. The root command provides no option that treats
  repository state as review or owner authority.
- Limitation: source preparation at the final working commit is exercised in a
  disposable owned clone so this execution does not create a real release tag.

## Automated Evidence 3: Contained publication changes one ref — passed

- In a disposable bare remote, the fixture enables `push.followTags=true`,
  creates another reachable annotated tag, and installs a failing pre-push
  hook. Exact confirmation publishes only `refs/tags/v2.0.0`.
- Before/after canonical comparison reports that one ref; the extra tag remains
  local and the hook marker is absent. The command uses argv-based Git with a
  neutral global/system configuration, `core.hooksPath=/dev/null`,
  `--no-follow-tags`, one exact endpoint, and one exact refspec.
- A separate fixture forces post-push verification mismatch. Evidence reports
  `published: true` and the immutable tag, and the canonical fixture retains
  `v3.0.0`; no deletion or movement occurs.
- Hosted permissions and real-network behavior are intentionally unproved.

## Documentation fresh-reader check — passed with editorial corrections

- Profile: `fresh-reader`; producer requested Codex `gpt-5.6-sol` at the
  current session setting; selected/requested reader `gpt-5.6-terra` low,
  read-only, fresh context.
- Actual model/reasoning were not exposed to the reader; no fallback was used.
- Restricted packet: `AGENTS.md`, `docs/README.md`,
  `docs/release-readiness.md`, change design, and delta specification.
- The reader found the one-command preparation journey, separate exact
  publication authority, immediate `publish <tag>` boundary, immutable
  post-push recovery, and two-hop documentation route understandable.
- Applied editorial dispositions: define the canonical endpoint; clarify the
  local-candidate repeat path and safe local replacement boundary; name the
  complete fresh-clone release/setup checks. No protected meaning changed.

## Validation summary

- Exact OpenSpec compatibility preflight: healthy 1.8.0.
- Strict selected-change validation: passed.
- Strict accepted-spec and all-change validation: passed before final
  checkpoint validation.
- Focused release, distribution, and release-documentation cases: passed.
- `git diff --check`: passed.
- The complete 114-case project suite passed in 208,794 ms after correcting its stale
  release-route assertion and two malformed line-break expressions in the
  project-owned documentation test.

## Human Acceptance 1: One-command preparation is usable — passed

Final result and observation are recorded under Final v0.5.0 release
acceptance.

## Human Acceptance 2: Exact later publication is approved — passed

Final authority and exact immutable identity are recorded under Final v0.5.0
release acceptance.

## Automated Evidence 4: Canonical verification succeeds — passed

The fresh canonical-clone and installation result is recorded under Final
v0.5.0 release acceptance.

## Human Acceptance 3: Canonical release is satisfactory — passed

The owner's explicit verdict is recorded under Final v0.5.0 release
acceptance.

## Published v0.4.0 release evidence

- **Human Acceptance 1:** accepted by use. The owner completed the final
  one-command interaction after directing its version-choice, latency, stale
  candidate, and yes/no confirmation corrections.
- **Human Acceptance 2:** approved through the final `yes` response after the
  command disclosed tag `v0.4.0`, tag object
  `2a4b91e5ffe0901b72b454bda272233d5811af6f`, commit
  `aff16e647c0a0c5af7165a9cd8add653d253a820`, tree
  `9b3532530f2c0bb4423f89cb4210f31b0a820e2c`, canonical endpoint, stale local
  replacement, contained push, and immutable consequence.
- **Automated Evidence 4:** passed. Post-push fresh canonical verification ran
  OpenSpec version (379 ms), accepted specifications (619 ms), active changes
  (634 ms), fast tests (18,534 ms), integration tests (20,327 ms), and diff
  integrity (7 ms). The command reported canonical verification passed for the
  exact commit/tree above.
- Independent readback confirms canonical `refs/tags/v0.4.0` resolves to the
  recorded tag object and peels to the recorded commit; the commit tree matches.
- **Human Acceptance 3:** pending explicit owner verdict. Concurrent edits made
  after publication are outside the immutable `v0.4.0` tree.

## Change Review Stage 1 — corrections required

- Automatic first-delivery review used `new` coverage and one isolated
  read-only Stage 1 reviewer. Producer was verified as Codex `gpt-5.6-sol`
  low; selected/requested reviewer was `gpt-5.6-sol` medium. Actual reviewer
  configuration was not exposed.
- Review Findings 1–4 are accepted in `findings.md`: post-confirmation identity
  drift, ambiguous push outcome, missing tagged-clone preparation proof, and
  overstated incomplete-source/cleanup evidence.
- Acceptance readiness is blocked pending the authorized consolidated local
  correction and bounded Change Review return.

## Change Review remediation evidence

- Focused command after remediation:
  `node --test tests/release-command.test.mjs tests/toolkit-documentation.test.mjs tests/distribution-boundary.test.mjs`.
  Fourteen cases pass, including post-confirmation retag refusal, exact
  object-ID push, nonzero-result reconciliation after an accepted disposable
  push, tagged-clone preparation, shallow/promisor rejection, immutable
  post-push failure, and observed timeout process-group exit.
- Strict accepted-spec and all-change validation pass. `git diff --check`
  passes.
- The complete project suite passes: 115/115 cases in 210,856 ms.
- Review Findings 1–4 are implemented without a real canonical effect. The
  earlier one-command timing remains evidence for the unchanged unique full
  inventory; final complete-suite timing is repeated for bounded review.

### Concurrent-overlap limitation

- After working checkpoint `5824e85`, concurrent commits `6981e4f` and
  `5efa8f2` became dependent commits and moved
  `improvements/features/evaluated-writing-quality/` into the archive without
  updating `tests/improvement-organization.test.mjs`.
- A fresh repository-wide diagnostic on the new `HEAD` is 113/115: only
  “active improvement packets use the reviewed two-class migration” and
  “migration-affected repository-relative Markdown targets resolve” fail for
  that absent old path. This change does not own those files or claims.
- The last full suite at the release working checkpoint passed 115/115. The
  remaining release-owned timeout stabilization changes only the bounded wait
  from 30 ms to 1,000 ms so heavily parallel runs observe the child output
  before termination; it retains event-triggered immediate response and a
  bounded missing-prompt timeout.
- Release-focused, documentation, strict OpenSpec, and diff-integrity evidence
  remain separable. The dependent commits prevent amendment, so Operations
  requires one consolidated successor for this final correction/evidence.

## Bounded Change Review — blocked by concurrent evidence dependency

- Working delivery: `5824e85`; consolidated successor: `30e1a42`.
- Focused release, release-documentation, and distribution checks pass 14/14.
  Strict accepted specs and all changes pass. `git diff --check` passes.
- Review Findings 1–4 are corrected and no new release-owned defect remains.
- Human Acceptance is not presented because the current complete-suite phase
  is red from the two precisely attributed concurrent improvement tests. A
  real current-HEAD `./osgk-release <tag>` must and does stop before local tag
  transfer on that failure.
- Required resume evidence after the concurrent owner restores coherence:
  rerun 115/115 (or the then-current unique inventory), execute one disposable
  one-command tagged-clone preparation, confirm exact local tag identity and
  cleanup, and verify no canonical effect. All other proof is preserved.

## Owner-directed suite tiering

- Baseline: the monolithic 115-case suite took 214,623 ms on the reference
  environment. Its cost was dominated by real clone/install/upgrade/worktree/
  recovery journeys in `openspec-archive-transaction`, `osgk-bootstrap`, and
  `toolkit-sync`.
- Fast default: `./osgk-test` runs 12 deterministic contract,
  documentation, policy, preflight, release-coordinator, and repository tests.
  It passed 88/88 in 21.71 seconds, a 90% wall-clock reduction and below the
  30-second reference target.
- Heavy integration: `./osgk-test --integration` runs the three real
  archive/bootstrap/sync files. It passed 27/27 in 193.45 seconds. This cost is
  now explicit and is not paid for ordinary repository feedback.
- `scripts/test-inventory.mjs` is the single tier map. Its validator and the
  release-command inventory test prove both tiers are nonempty, disjoint, and
  compose all 15 test files exactly once. `osgk-release` runs fast then
  integration inside the disposable candidate clone before tag transfer.
- Named coverage remains: OpenSpec transaction/rollback in archive integration;
  full source qualification/install/upgrade/worktree/recovery in bootstrap;
  toolkit mutation/containment/checkpoint behavior in sync; all remaining
  deterministic contracts and release safety in the fast tier.
- No heavyweight test was deleted or weakened. The implementation does not yet
  share mutable target fixtures because isolation is part of their recovery
  proof; further reduction of the 193-second release-only tier requires a
  separately evidenced fixture refactor, not omission.

## Tiered-suite Change Review — corrections required

- Human-invoked context-integrated review verified the 21.71-second fast result,
  193.45-second integration result, current 15-file partition, OpenSpec
  validity, documentation route, and nonduplicative release composition.
- Review Finding 5 records that clone-heavy release-command fixtures remain in
  the fast tier despite categorical clone-exclusion wording.
- Review Finding 6 records that completeness is checked against the tier arrays
  rather than the repository's actual `tests/*.test.mjs` set.
- Human Acceptance remains pending. The correction route is one bounded Change
  Execute invocation followed by automatic bounded Change Review.

## Tier-completeness remediation

- Review Finding 5 is corrected by moving
  `tests/release-command.test.mjs`, whose fixtures repeatedly create and clone
  repositories, from the fast tier to integration. No test was removed, and
  the release workflow still composes both tiers exactly once.
- Review Finding 6 is corrected by deriving the repository test set from
  `tests/*.test.mjs` in the focused inventory case and requiring exact sorted
  equality with the two-tier union, in addition to the existing overlap and
  release-composition checks.
- Focused release tests pass 8/8 in 3.09 seconds. The corrected default suite
  passes 80/80 in 18.78 seconds, improving on 21.71 seconds and remaining below
  the 30-second reference target.
- The integration rerun was stopped on explicit owner direction before its
  final TAP summary. No integration result is claimed from that interrupted
  run; the earlier 27/27 result remains historical evidence for the unchanged
  heavyweight files, while the moved release file is covered by the focused
  8/8 result above.

## Automatic version-selection correction — planned

- Owner approved canonical latest-version discovery, a next-minor default, and
  explicit `--patch`, `--minor`, and `--major` overrides.
- Existing positional-tag usability evidence is invalidated. Implementation
  must re-prove deterministic calculation, visible pre-mutation disclosure,
  unsafe-state refusal, resume behavior, and the focused release cases.
- No tag, publication, or canonical effect is authorized by this plan update.

## Heavyweight-journey minimization

- Static audit identified `tests/toolkit-sync.test.mjs` as the dominant
  integration bottleneck: its ten top-level cases contained repeated complete
  install, worktree, multi-release upgrade, and already-current repositories
  that duplicate the public coordinator journeys in `osgk-bootstrap`.
- Removed those four duplicate engine-level journeys. Public bootstrap coverage
  still owns install, upgrade/already-current, optional-worktree, and recovery
  boundaries. Toolkit-sync retains six unique contract, migration, containment,
  unsafe-state, drift, callback, generated-shape, and partial-failure cases.
- The reduced toolkit-sync file passes 6/6 in 3.51 seconds. The earlier complete
  integration tier was 193.45 seconds and was observed still executing
  toolkit-sync after the preceding files completed; no full-tier rerun was made
  under the owner's instruction to avoid broad suites.
- No production behavior, publication authority, tag, or canonical state
  changed.

### Bootstrap stall removal

- The real remaining bottleneck was `osgk-bootstrap`, not toolkit-sync alone.
  One case performed create, install, upgrade, already-current, unsupported,
  and two cancellation journeys; two more spawned full public-command worktree
  and injected after-write installations. These repeated full OpenSpec setup.
- Removed those repeated public-command journeys. Bootstrap retains nine unique
  source-qualification, containment, disclosure, checkpoint/recovery-contract,
  and CLI-refusal cases and passes 9/9 in 4.77 seconds.
- Added compact engine fixtures for install -> upgrade -> already-current and
  optional worktree behavior. Together with unique migration and fault
  injection, toolkit-sync passes 8/8 in 6.94 seconds.
- Node runs the integration files concurrently, so the prior greater-than-three-
  minute integration phase is expected to be bounded by the slowest reduced
  file at about seven seconds on this environment, not the sum of file times.
  No complete tier was run; the next real release attempt is the end-to-end
  observation.

## Read-only preparation correction

- Default `./osgk-release [bump]` now qualifies the exact candidate in a
  disposable clone, reports tag/commit/tree/endpoint and cleanup, and creates
  no local or canonical tag. `--publish` is the only publication mode; it
  repeats qualification, creates the annotated local tag, discloses the exact
  contained push, and retains immediate confirmation and reconciliation.
- Focused read-only preparation passes 1/1 in 249 ms and proves the source has
  no tag afterward. Focused documentation passes 4/4 in 86 ms. No broad suite
  was run and no external effect occurred.
- The preexisting stale local `v0.4.0` is not removed automatically. It remains
  an explicit local cleanup decision and cannot trigger publication.

## Final one-command interaction

- `./osgk-release` now discovers the canonical base and displays all three
  concrete choices before prompting: from `v0.3.0`, patch is `v0.3.1`, minor is
  `v0.4.0`, and major is `v1.0.0`. Minor is the prompt default; an optional bump
  flag only preselects that answer.
- The selected annotated tag is constructed inside the disposable qualification
  clone. The same invocation shows its exact object, commit/tree, endpoint,
  stale-local replacement if applicable, and contained push before asking for
  `publish <tag>`. Decline cleans the clone and changes nothing; confirmation
  transfers and publishes exactly the verified tag.
- Focused one-command proof passes 3/3 in 788 ms: concrete version choices,
  decline with a stale local candidate and no effects, and exact confirmation
  replacing that stale local candidate while publishing one disposable remote
  tag. Documentation proof passes 4/4 after final wording correction.
- The earlier explicit `--publish` interface and manual stale-tag cleanup are
  superseded. No real canonical effect occurred.

## Yes/no publication confirmation

- The final prompt now reads `Publish now? [yes/no]:`. Only normalized `yes`
  proceeds after the complete tag-object, commit/tree, endpoint, local
  replacement, and contained-push disclosure. Every other response declines
  without transferring the disposable tag.
- Focused publication interaction passes 3/3 in 1.11 seconds, including safe
  decline with a stale local candidate, confirmed one-tag publication, identity
  drift refusal, hook suppression, and `--no-follow-tags` containment.
  Documentation passes 4/4 in 82 ms; strict OpenSpec validation and diff
  integrity pass. No broad suite or real canonical publication was run.

## v0.4.0 supported-selector defect and correction

- External installation evidence revealed that immutable `v0.4.0` still told
  users to check out `v0.3.0`. Direct inspection confirmed the stale selector
  in root README, Kit README, Getting Started, and Toolkit Setup. The focused
  documentation test also hard-coded `v0.3.0`, so it enforced rather than
  detected the defect.
- **Human Acceptance 3 for v0.4.0:** failed. The tag remains immutable and is
  not moved or deleted. Corrective publication target is patch release
  `v0.4.1`.
- All four source-facing documents now name `v0.4.1`. The root release command
  validates that every one names the selected candidate before expensive tests
  or publication disclosure; mismatch reports
  `supported-release-selector-mismatch` with exact missing paths.
- Focused selector invariant passes 1/1 in 86 ms. Focused documentation passes
  4/4 in 90 ms. No broad suite or canonical publication was run.

### Automatic-selector correction

- The first correction still embedded `v0.4.1`, so choosing the advertised
  minor release `v0.5.0` failed immediately with
  `supported-release-selector-mismatch`. That proved version stamping itself,
  rather than only the stale value, was the remaining defect.
- The four source-facing setup entry points now contain no concrete release
  tag. Getting Started resolves the highest stable SemVer annotated tag from
  the canonical full clone and checks out that exact result.
- Release preflight now verifies the automatic-selection contract and rejects
  a concrete release tag, independent of whether patch, minor, or major was
  selected. It does not edit documentation or create a version-preparation
  commit.
- Focused automatic-selection cases pass 2/2 in 159 ms, including exclusion of
  a higher lightweight tag and an annotated prerelease. Documentation passes
  4/4 in 87 ms; distribution boundary passes 2/2 in 184 ms; strict change
  validation and diff integrity pass. No broad suite or publication was run.

## Final v0.5.0 release acceptance

- **Human Acceptance 1: One-command preparation is usable — passed.** The
  owner selected minor from the displayed concrete choices and completed the
  single interactive release journey without manual tag entry.
- **Human Acceptance 2: Exact later publication is approved — passed.** The
  owner answered `yes` after the command's exact publication disclosure.
  Canonical annotated tag `v0.5.0` is tag object
  `a2dc19eb0426998b1b298b39d57b9ded644a56b0`, which peels to commit
  `37e9a8071fcc63dc34c478cf13bd8de9f6dd96fc` and tree
  `38ce1a781528ad66a8c11a00bb28637fbe4a9cfa`.
- **Automated Evidence 4: Canonical verification succeeds — passed.** A fresh
  normal canonical clone automatically resolved `v0.5.0`, detached at commit
  `37e9a80`, reported Node 22.22.2 and OpenSpec 1.8.0, then completed the real
  create-and-install journey. The installed target received verified
  checkpoint `2d7ceeea151e398792eed7f6af7d0e4fc2c0dc18` from the exact recorded
  source commit/tree.
- **Human Acceptance 3: Canonical release is satisfactory — passed.** The
  owner supplied the complete fresh-install transcript and explicitly judged
  it `pass` on 2026-08-12.
- Limitation: the transcript proves the new-project installation path; the
  retained focused and integration evidence covers the unchanged existing-
  project, upgrade, refusal, recovery, and release-containment boundaries.

## Completion result

- OpenSpec 1.8.0 archived the accepted change transactionally as
  `2026-08-12-streamline-release-readiness` on 2026-08-12.
- The transaction added two reviewed requirements to the accepted
  `release-readiness` specification, removed the active working copy, and
  reported no warnings. No roadmap or archive-link mutation applied.
- Strict selected-change validation passed immediately before archive. Strict
  accepted-spec and all-change validation passed after archive; archive-path
  inspection and diff integrity passed.

### Automatic version-selection execution

- `./osgk-release` now accepts no positional tag, defaults to the minor policy,
  and accepts one optional `--patch`, `--minor`, or `--major` flag. The release
  coordinator reads the exact canonical endpoint, rejects missing/malformed
  version state, calculates semantic-version arithmetic, and displays the
  canonical base, policy, and candidate before source inspection or mutation.
- Focused version-selection proof passes 1/1 in 1.20 seconds, covering default
  `v0.3.0` -> `v0.4.0`, patch, major, missing canonical version, malformed
  canonical version, invalid arithmetic input, and exact disclosure.
- The complete release test file produced 8 passing release cases and one
  inventory failure because unrelated concurrent work added the untracked
  `tests/fresh-reader-conditional.test.mjs` without assigning it to a tier.
  That dependency is outside this correction and was not edited or absorbed.
- No repository-wide or integration suite was run. No tag or canonical effect
  occurred.
- A maintainer's real `./osgk-release` preparation reached the fast suite and
  exposed two stale documentation assertions that still required positional
  `<explicit-tag>` syntax. Both assertions were corrected to require the
  automatic command, minor default, and supported bump overrides. The focused
  documentation file then passed 4/4 in 373 ms.
- Concurrent change `0ba54af` committed its deterministic fresh-reader
  contract test without a tier entry. It is now assigned to the fast tier;
  the repository-derived inventory assertion passes 1/1 in 351 ms.

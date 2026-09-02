# Plan Review: install-or-upgrade-without-checkout

## Review frame

- **Entry:** Automatic handoff from Change Initiate.
- **Immutable run base:** `06bf419d9c509f8e5455892d96c295d5d4800f19`.
- **Reviewed plan:** `21707c2a58e8064c232ae272f905dea72ddc7401`.
- **Roadmap correction:** `bd37e92` reconciles operation-level read
  containment before this plan correction.
- **Coverage and rigor:** New plan; Adversarial premise review.
- **Reviewer selection:** Owner Direction selected `gpt-5.6-sol`, reasoning
  `medium`; the isolated harness requested that pair. Actual runtime identity
  was unavailable from an independent source.

## Stage 1 and Stage 2

The isolated read-only reviewer returned five blocking findings and found no
simpler complete alternative. A temporary full clone violates the confirmed
burden reduction, a source archive loses accepted Git identities, and a new
release artifact adds publication scope. The minimal Git route with an early
feasibility stop remains the preferred boundary.

1. **Review Finding 1 — accepted.** The initial deltas left accepted full-clone,
   no-fetch, and full-clone-remedy requirements unchanged. Change Update adds
   complete modified requirements for installation source admission, bootstrap
   coordination, and upgrade assessment while preserving unaffected scenarios.
2. **Review Finding 2 — accepted.** The initial Documentation Plan named a
   nonexistent distributable Toolkit Setup page. Correction restores root
   `docs/toolkit-setup.md` as the detailed guide and keeps
   `.openspec-kit/docs/getting-started.md` as concise installed orientation.
3. **Review Finding 3 — accepted.** The initial proof plan used generic labels.
   Correction defines and reuses four numbered Automated Evidence claims and
   three numbered Human Acceptance claims with methods, expected outcomes,
   timing, authority, and limitations.
4. **Review Finding 4 — accepted after owner decision.** The owner selected the
   smaller operation-level boundary: users authenticate independently through
   GitHub CLI, while acquisition exposes only allowlisted read operations and
   treats no broader account permission as write authority or publication
   approval. Roadmap Develop preserved this at `bd37e92`.
5. **Review Finding 5 — accepted.** Correction limits the old launcher to
   structural discovery of its containing Git root; only the verified incoming
   installer may classify recognized, current, damaged, or unsupported state.

## Correction route and acceptance preview

- The original plan commit has dependent unrelated work, so it cannot be
  amended. Change Update creates one linked consolidated successor and returns
  it automatically to Plan Review.
- Automated Evidence 1–4 and Human Acceptance 1–3 remain outstanding. Earlier
  Item 1 and installer evidence applies only to unchanged claims under its
  recorded conditions.
- Private downloads, credential changes, native-platform observations outside
  current fixtures, publication, and non-disposable installation require
  separate authority where applicable.
- Review and correction grant no implementation, authentication, download,
  installation, publication, push, deployment, acceptance, completion, or
  archive authority.

## Bounded recheck

- **Entry:** Automatic return from Change Update at consolidated successor
  `bfe16ec`.
- **Coverage and rigor:** Bounded Focused recheck in the presiding context; no
  second isolated reviewer was dispatched.
- **Result:** Stable. All five accepted findings are corrected without changing
  the confirmed outcome or adding a release artifact, publication channel, old
  launcher authority, or credential-permission requirement.
- **Archive applicability:** OpenSpec 1.8.0 reports 16 deltas. Direct comparison
  confirms that all five modified requirements retain their complete accepted
  scenario sets and explicitly replace the conflicting source assumptions.
- **Validation:** Structured Status reports planning complete; strict OpenSpec
  validation and `git diff --check` pass. Documentation paths and the seven
  stable proof labels agree across proposal, design, tasks, and specifications.
- **Acceptance preview:** Automated Evidence 1–4 and Human Acceptance 1–3 are
  coherent and outstanding. Plan stability supplies no implementation or
  acceptance authority.

## Owner-directed proportionality correction

- **Source:** During Change Review, the owner accepted the verification finding
  that exhaustive wrapper-level replay had displaced the smallest complete
  result and explicitly approved consolidation under the active
  `proportional-test-evidence-architecture` improvement.
- **Before:** Automated Evidence 3 required every installer terminal result to
  be replayed through the new source-free wrapper, and Automated Evidence 4
  implied broad affected-suite reruns without a named invalidated assumption.
- **After:** The plan retains one complete external install journey, one
  installed upgrade followed by `already-current`, and focused acquisition and
  adapter checks. Existing engine tests own unchanged classification,
  cancellation, interruption, post-write failure, checkpoint, and recovery
  contracts. Broader suites require a named changed shared, integration,
  platform, release, or test-infrastructure boundary.
- **Preserved meaning:** Product behavior, immutable release and target
  binding, predecessor closure, diagnostics, cleanup, supported platforms,
  specifications, roadmap outcome, and all Human Acceptance gates are
  unchanged. No safety or release proof is waived.
- **Route:** Change Update revises only existing planning and review records,
  then returns automatically to bounded Plan Review. If stable, Change Execute
  may consolidate the retained test family under the same owner direction and
  return to the originating Change Review.

## Publication verification correction

- **Source:** During the first live `v1.8.0` publication observation, the owner
  identified that the release command ran the complete readiness suite both
  before and after the immutable tag push, then approved immediate correction
  and execution.
- **Before:** Candidate qualification and post-push canonical verification both
  installed dependencies and ran OpenSpec validation, fast tests, integration
  tests, and release-delta integrity against the same exact commit and tree.
- **After:** Candidate qualification retains the complete readiness suite once
  before publication. Post-push verification retains a fresh authenticated
  canonical clone and proves the authorized tag object, peeled commit, tree,
  complete history, clean checkout, and sole expected canonical ref effect,
  without repeating behavioral checks against identical bytes.
- **Preserved meaning:** The immutable publication contract, pre-push release
  gate, canonical fresh-clone proof, authentication, exact owner confirmation,
  partial-success handling, and all source-free installation and upgrade
  behavior remain unchanged. No delta specification or roadmap meaning changes.
- **Route:** Change Update revises the existing plan and records, returns to
  bounded Plan Review, then owner-authorized Change Execute may update the
  release implementation, focused tests, documentation where needed, and
  evidence before returning to the originating Change Review.

## Publication verification Plan Review disposition

- **Coverage and rigor:** Bounded, context-integrated Verification. One release
  proof-selection decision changed; the implementation surface and every direct
  effect are known, reversible before the next publication, and directly
  inspectable.
- **Stage 1:** The accepted release-readiness contract requires the published
  annotated tag to resolve from a fresh canonical clone to the qualified commit
  and tree. It does not require a second behavioral run. The pre-push detached
  candidate and post-push canonical clone are bound to identical tree bytes, so
  repeating dependency installation and all tests adds cost without unique
  protection. Identity-only canonical verification is the cheaper faithful
  method.
- **Stage 2:** Stable. The corrected proposal, design, and Task 4.6 preserve the
  complete pre-push readiness gate, exact publication authority, sole-ref
  comparison, fresh authenticated clone, exact tag/commit/tree proof, clean and
  complete checkout checks, and immutable partial-success handling. Delta
  specifications are unchanged, so the prior 16-delta archive-applicability
  result remains valid.
- **Acceptance preview:** This correction neither satisfies nor changes Human
  Acceptance 1–3. The completed `v1.8.0` run is a live observation of the
  redundant execution; future publication behavior must be proved through
  focused release-command evidence without performing another real push.
- **Route:** Existing owner direction authorizes Change Execute immediately for
  Task 4.6, followed by bounded Change Review.

## Automatic integration-gate correction

- **Source:** During the owner-authorized `v1.8.1` qualification attempt, the
  automatic four-file integration tier again took roughly three minutes. The
  owner approved removing all four files from automatic release qualification,
  retaining them for affected-change and deliberate integration runs, and
  defining a focused release-critical profile.
- **Before:** Every publication candidate ran OpenSpec and accepted-
  specification checks, runtime-dependency verification, the fast tier, all
  four integration files, and release-delta integrity regardless of which risk
  boundary changed.
- **After:** Every publication candidate retains OpenSpec and accepted-
  specification checks, runtime-dependency verification, the fast tier, and
  release-delta integrity. It does not schedule
  `openspec-archive-transaction`, `osgk-bootstrap`, `release-command`, or
  `toolkit-sync` automatically. Those files remain intact and retain their
  affected-change and deliberate-run triggers.
- **Preserved meaning:** Publication still qualifies the exact detached
  candidate before push and verifies the immutable canonical identity after
  push. Existing integration claims, test ownership, Human Acceptance, product
  behavior, specifications, security boundaries, and roadmap meaning remain
  unchanged. Historical integration evidence is not converted into evidence
  for later changed assumptions.
- **Route:** Change Update corrects the existing plan and records, then returns
  automatically to bounded Plan Review. If stable, the existing owner direction
  authorizes Change Execute to narrow release scheduling, update focused
  release-command evidence and maintainer documentation, and return to the
  originating Change Review.

## Published raw-download correction

- **Source:** Live HA1 against `v1.8.1` stopped before mutation because the
  POSIX bootstrap's `raw+json` helper download transformed a source sequence
  and failed exact Git-blob binding. The owner authorized correction and
  preparation for review.
- **Before:** POSIX outer and inner downloads requested
  `application/vnd.github.raw+json`, assuming GitHub CLI would preserve every
  response byte. Existing structural tests asserted the header and rejection
  path but did not exercise a transformation-sensitive successful download.
- **After:** POSIX downloads use `application/vnd.github.raw`; PowerShell keeps
  explicit Contents API base64 decoding. Both verify the downloaded Git blob.
  Focused evidence must include content containing `\\u001b` or an equivalent
  transformation-sensitive sequence, and the canonical POSIX command must use
  the same byte-preserving route.
- **Preserved meaning:** Exact immutable content binding is strengthened, not
  bypassed. Stable selection, authentication, target classification, approval,
  cleanup, Windows behavior, specifications, roadmap meaning, and Human
  Acceptance criteria remain unchanged. The failed `v1.8.1` observation stays
  contradicted and only a later reviewed release may restart HA1.
- **Route:** Change Update revises the existing plan and records, returns to
  bounded Plan Review, then the owner's correction direction authorizes Change
  Execute remediation and automatic return to the originating Change Review.
  Publication remains separately authorized.

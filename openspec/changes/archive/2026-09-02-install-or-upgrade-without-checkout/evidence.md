# Execution evidence

## Automated Evidence 1: bounded Git acquisition preserves release truth

- **Stage 1 disposition:** Supported within tested conditions; correction must
  add predecessor-ref movement proof before acceptance readiness.
- **Result:** Passed in the canonical-shaped local fixture on Linux.
- **Method:** `tests/private-release-acquisition.test.mjs` creates a disposable
  private bare remote with annotated incoming `v1.1.0`, supported predecessor
  `v1.0.0`, release evidence naming the predecessor commit, and an unrelated
  orphan branch. Acquisition advertises tags, freezes the highest stable
  annotated tag, fetches that exact ref, reads predecessor evidence from the
  frozen commit, and fetches an advertised predecessor ref only when its object
  is not already present in the incoming closure.
- **Expected and observed closure:** the resulting repository is non-shallow,
  non-promisor, detached and clean; exact tag object, commit, tree, release
  evidence, and predecessor commit are available offline; only approved tag
  refs exist; `git fsck --unreachable --no-reflogs` is empty; the unrelated
  orphan commit is absent. Forced post-advertisement tag drift stops with
  `release-identity-drift`.
- **Stop criterion:** missing/ambiguous tags or predecessor refs, shallow or
  promisor state, extra refs, unreachable objects, dirty materialization, or
  identity drift stops before source handoff. The feasibility gate passed, so
  no artifact fallback, full-history terminal route, or publication surface
  was introduced.
- **Limitations:** the fixture proves local Git protocol and closure behavior,
  not production GitHub private access, account permissions, or every server
  packing strategy.

## Automated Evidence 2: acquisition is contained and secret-safe

- **Stage 1 disposition:** Contradicted for the delivered checkpoint. Immutable
  outer-bootstrap binding, target leasing, outer diagnostic containment, and
  their drift/refusal tests require correction.
- **Result:** The narrower adapter allowlist, inner diagnostic redaction, and
  conservative cleanup checks passed in deterministic Linux tests.
- The distributable adapter composes the accepted Item 1 GitHub CLI identity,
  secure-storage, account, endpoint-fingerprint, transient credential responder,
  drift, and redaction implementation from
  `openspec/changes/archive/2026-09-02-make-release-authentication-reliable/evidence.md`.
  That delegated evidence remains valid because the implementation moved into
  the distributable library without behavior change and its complete tests pass.
- The acquisition adapter exposes only `identify`, tag advertisement, allowlisted
  stable-tag fetch, and cleanup; it exposes no remote write or publication
  operation. Branch and arbitrary refspecs are rejected.
- Ambient Git configuration, credentials, askpass variables, prompts, lazy
  fetch, replacement objects, attributes, pagers, and editors are excluded.
  Source qualification rejects callback configuration, submodules, alternates,
  grafts, partial/promisor sources, and unapproved refs or unreachable objects.
- Sentinel secret, URL, stderr, stack, and unrelated error data do not survive
  public diagnostic allowlisting. Fetch interruption removes the unchanged
  owned temporary root and leaves the target absent. Descendant drift retains
  and reports only the escaped `file:` path.

## Automated Evidence 3: public handoffs remain incoming-owned

- **Stage 1 disposition:** Inconclusive for the new composed entry points.
  Accepted direct-source suites preserve unchanged installer claims, but the
  missing source-free terminal journeys require correction.
- **Result:** One composed clean-install path passed in a disposable Git
  repository on Linux.
- The new source-free test acquires and qualifies a bounded tagged source, then
  completes clean-project installation through `runBootstrap`; only the
  incoming installer assesses, discloses, receives one injected exact approval,
  applies, and verifies the checkpoint.
- `./osgk-test --integration` passed 50 of 50 checks. Existing unchanged tests
  cover create-and-install, install, recognized-current upgrade,
  `already-current`, cancellation/noninteractive refusal, unsupported and
  callback states, source/target drift, post-write failure ledgers, validation,
  checkpoint verification, worktrees, and v1/v2 predecessor recognition.
- Acquisition failure and interruption stop before target inspection or write.
  Cleanup is performed after the incoming result and never rolls back or
  rewrites installer-owned target evidence.

## Automated Evidence 4: supported platforms and existing contracts remain compatible

- **Stage 1 disposition:** Supported within tested conditions, with native
  Windows and macOS behavior still explicitly unproved.
- **Result:** Passed with platform limitations.
- Linux-native: POSIX launcher syntax check, Node acquisition and installed
  launcher execution, temporary filesystem behavior, source-free installation,
  focused suites, and all integration tests.
- Windows-emulated: PowerShell adapter structure, stable-version ordering,
  immutable `gh api` file acquisition, SHA-256 display, exact target forwarding,
  non-streaming execution, and conservative cleanup were inspected and tested
  as text. No `pwsh` or native Windows environment was available, so quoting,
  ACL, filesystem, interruption, and live GitHub CLI behavior remain Human
  Acceptance limitations.
- `npm install --ignore-scripts --no-package-lock --no-audit --no-fund`
  restored the declared Pi test dependency without changing tracked files.
  `./osgk-test` then passed 189 of 189 fast checks. The first run's sole failure
  was the absent local `pi-web-access` dependency and did not exercise this
  change; it passed after the declared dependency installation.
- `./osgk-test --integration` passed 50 of 50 checks. Earlier Item 1 evidence
  is reused only for the unchanged GitHub CLI identity and credential boundary.

## Documentation writing evaluation

- **Passages and audience:** `docs/getting-started.md` for new/existing users,
  `docs/toolkit-setup.md` for troubleshooting operators, and
  `.openspec-kit/docs/getting-started.md` for installed users.
- **In-context result:** Commands proceed from prerequisites to external
  platform entry, installed upgrade, and stops. Getting Started owns copyable
  commands; Toolkit Setup owns detailed authentication, acquisition,
  installer, failure, and cleanup explanation; installed guidance stays
  project-neutral and links to the canonical source guide. Link, command,
  neighborhood, progressive-disclosure, audience, and three-lens checks pass.
- **Fresh Reader:** Documentation-owned `fresh-reader`, requested
  `gpt-5.6-terra` reasoning `low`, read only the three guides. Actual runtime
  identity was unavailable independently. It understood both platform starts,
  repository-bound upgrade, frozen public identity, acquisition versus incoming
  installer authority, and every stop/retained-path action. Its suggestion to
  disclose model identity was rejected as inapplicable: setup invokes no model;
  the required OpenSpec runtime is separately verified by the contained canary.
- **Rerun:** Not required because no material documentation correction followed
  the reader result.

## Validation

- Focused acquisition, release, distribution, and documentation tests pass.
- `./osgk-test` passes 189 of 189 after declared dependency installation.
- `./osgk-test --integration` passes 50 of 50.
- Strict OpenSpec validation, four-capability archive applicability, distribution
  boundary inspection, link/structure checks, and `git diff --check` are recorded
  at the delivery checkpoint after final task-ledger mutation.

## Change Review Stage 1

- **Mode and source:** Automatic first-delivery review; effectively new
  whole-target coverage; one-shot isolated read-only reviewer selected by the
  current owner Direction as `gpt-5.6-sol`, reasoning `medium`.
- **Runtime truth:** The harness received the selected pair. Actual model and
  reasoning identity were not independently observable.
- **Independent checks:** Strict validation and `git diff --check` passed;
  focused acquisition, distribution, and documentation tests passed 14 of 14.
  A broader integration rerun exceeded the isolated review window and was not
  treated as independent confirmation of the execution-owned 50-of-50 result.
- **Result:** Review Findings 1–5 in `findings.md` are accepted. Automated
  Evidence 1 and 4 remain supported only within their recorded conditions,
  Evidence 2 is contradicted, and Evidence 3 is inconclusive until the bounded
  correction batch returns.
- **Archive applicability:** Direct comparison of all 16 delta operations with
  accepted specifications passed. The five modified requirements preserve
  their accepted scenario sets and explicitly replace obsolete full-checkout
  assumptions. Applicability does not imply delivery correctness.

## Bounded correction evidence

- **Automated Evidence 1:** Supported within tested conditions. The fixture now
  makes the supported predecessor non-ancestral so its annotated ref must be
  fetched, verifies its frozen tag object and peeled commit, and proves moved
  predecessor-ref refusal. Selected-release drift and unrelated-history
  exclusion continue to pass.
- **Automated Evidence 2:** Supported within tested conditions after correction.
  Git blob verification binds external launcher bytes to the peeled release
  commit; the same tag object, commit, and tree are passed into acquisition.
  Existing-root and absent-parent lease drift, drift during fetch,
  authentication-before-target ordering, mixed/mismatched content, raw-output
  containment, allowlisting, redaction, and conservative cleanup pass.
- **Automated Evidence 3:** Supported within tested conditions after correction.
  One bounded-source composition now exercises create-and-install, install,
  upgrade, `already-current`, unsupported, cancellation, safe cleanup, and
  cleanup uncertainty through source-free coordination. The unchanged incoming
  installer integration suite supplies post-write failure, checkpoint, replay,
  and recovery proof at the same handoff boundary.
- **Automated Evidence 4:** Supported within tested conditions. `./osgk-test`
  passes 195 of 195 and `./osgk-test --integration` passes 50 of 50 after the
  correction. POSIX syntax and Node module checks pass. PowerShell remains
  structurally tested without `pwsh`; native Windows and macOS remain Human
  Acceptance limitations.
- **Validation:** OpenSpec 1.8.0 strict validation, direct archive-applicability
  comparison for all 16 deltas, focused documentation/release/distribution
  checks, and `git diff --check` pass at the correction checkpoint.

## Human Acceptance 1: external bootstrap removes checkout burden

- **Status:** Ready for explicit Human Acceptance; not yet accepted.
- **Evidence:** Linux disposable fixtures cover absent create-and-install and
  clean install through the source-free coordinator. The documented POSIX and
  PowerShell starts expose the frozen account, tag object, commit, tree,
  launcher blob and SHA-256 before execution.
- **Requested observation and expected result:** Starting outside a Kit
  checkout, confirm that the account, immutable release, exact target, approval
  effect, result, and failure route are understandable without preparing or
  retaining source. A live private download requires separate read authority.
- **Safe alternative:** Accept the fixture and text-emulated platform evidence
  with the recorded live-access and native-platform limitations, or defer and
  authorize exact disposable observations later.

## Human Acceptance 2: installed upgrade is repository-bound

- **Status:** Ready for explicit Human Acceptance; not yet accepted.
- **Evidence:** Disposable Linux composition covers recognized upgrade and
  `already-current`; structural tests prove that the installed launcher accepts
  only the Git root containing its installed path and delegates semantic state
  to the incoming release.
- **Requested observation and expected result:** Confirm that invoking
  `node .openspec-kit/bin/osgk-upgrade.mjs` needs no target choice, that only
  the incoming installer offers mutation, and that `already-current` writes
  nothing and asks for no approval.
- **Safe alternative:** Accept the deterministic disposable observation with
  its no-live-private-download limitation, or defer for an authorized installed
  repository observation.

## Human Acceptance 3: refusal and cleanup remain actionable

- **Status:** Ready for explicit Human Acceptance; not yet accepted.
- **Evidence:** Sentinel-bearing authentication/content failure, selected and
  predecessor identity drift, target drift, unsupported state, cancellation,
  incoming post-write failure ledgers, safe cleanup, and retained cleanup
  uncertainty have deterministic coverage.
- **Requested observation and expected result:** Confirm that each refusal says
  what stopped, exposes no secret or raw private output, distinguishes target
  recovery from acquisition cleanup, and makes a retained `file:` path an
  inspect-before-removal decision.
- **Safe alternative:** Accept the deterministic failure samples with the
  PowerShell/native-platform limitation, or defer for separately authorized
  representative live observations.

## Limitations

No live private download, credential mutation, non-disposable installation,
publication, push, or deployment occurred. Linux fixture evidence does not
prove native macOS or Windows behavior. Human Acceptance and explicit final
acceptance remain pending and are not execution claims.

## Proportionality correction disposition

- **Owner decision:** Consolidate retained tests according to the active
  `proportional-test-evidence-architecture` improvement.
- **Invalidated retention claim:** The corrected delivery proved multiple
  unchanged installer terminal outcomes through one source-free composition,
  but that does not justify retaining exhaustive wrapper-level replay. The
  earlier 195/195 and 50/50 results remain historical evidence for their exact
  checkpoint; they do not require the same breadth after every local change.
- **Required retained protection:** focused immutable-release, predecessor,
  target-lease, allowlist, diagnostic, adapter-binding, and cleanup checks; one
  complete external install journey; and one installed upgrade followed by
  `already-current`.
- **Reused protection:** existing incoming-installer tests remain authoritative
  for unchanged unsupported-state, cancellation, interruption, post-write
  failure, checkpoint, replay, and recovery behavior.
- **Execution trigger and retirement:** focused checks run for their owning
  component. The composed journeys run for public handoff, acquisition,
  installer-contract, or release-boundary changes. Wrapper cases should be
  narrowed or retired when a cheaper deterministic contract supplies the same
  protection; broader suites run only when a named shared assumption becomes
  stale.
- **Plan Review:** Bounded context-integrated Verification found the correction
  stable. Strict OpenSpec validation passes; delta files are unchanged from the
  reviewed behavior plan, so the previously verified 16-delta archive-
  applicability result remains valid. The reopened Task 4.3 accurately marks
  the required implementation consolidation; Human Acceptance remains closed
  until that task returns through Change Execute and Change Review.
- **Execution result:** The wrapper composition was narrowed from seven terminal
  branches to the three observations needed for the two retained journeys:
  clean install, upgrade, and post-upgrade `already-current`. Four duplicate
  branches and one unused fixture import were removed; no new test, helper, or
  harness was introduced.
- **Focused validation:**
  `node --test --test-name-pattern='verified bounded source composes' tests/osgk-bootstrap.test.mjs`
  passed 1 of 1 in about 88 seconds. This intentionally expensive composed
  check remains in the integration family and runs only for the triggers named
  above. No broader suite was rerun because production code, shared components,
  integration contracts, release contracts, and test infrastructure were
  unchanged by the consolidation.
- **Bounded Change Review:** Supported within tested conditions. Review found
  the remaining integration plus the focused installed-root test to be the
  cheapest faithful protection of the two new handoffs. The removed branches
  are covered by unchanged engine/acquisition families; no product claim or
  acceptance observation was weakened.

## Publication verification correction evidence

- **Live observation:** The owner-authorized `v1.8.0` publication ran the full
  readiness sequence before the push and began the same sequence again from
  the post-push canonical clone. The tag was already immutably published at
  tag object `dc33fd96db055e534835423ad581590ce02f38fa`, commit
  `31e04270b54cd4b4196dc033d7d0379dd530485e`, and tree
  `bfbc151a01eedefdbc538b7468fe48a4e7ce70fc`; this correction does not alter
  that release.
- **Implementation:** `publishCandidate` no longer calls `runChecks` after the
  fresh canonical clone. It still compares canonical refs, clones through the
  qualified authentication route, checks out the published tag, and verifies
  the exact annotated tag object, commit, tree, non-shallow history, and clean
  status before reporting canonical success.
- **Focused result:** Three publication tests passed, including exact
  confirmation/effect containment, single readiness execution plus canonical
  identity verification, and ambiguous push reconciliation. The focused
  release-documentation test passed.
- **Execution boundary:** No real publication or broad readiness suite was run
  for this correction. Those actions would add no unique proof: the fixture
  exercises the changed control flow, while the unchanged pre-push suite and
  post-push identity checks retain their existing evidence and contracts.
- **Bounded Change Review:** Supported within tested conditions. All 23 focused
  release-command tests passed after explicit fresh-clone annotated-tag
  comparison was added; all four release-documentation tests, test inventory,
  strict OpenSpec validation, and `git diff --check` passed. Human Acceptance
  remains pending and this correction does not claim acceptance.

## Automatic integration-gate correction evidence

- **Live observation:** The owner-authorized `v1.8.1` qualification reached the
  automatic integration phase after OpenSpec, accepted-specification, runtime-
  dependency, and fast checks passed. The integration runner scheduled
  `openspec-archive-transaction`, `osgk-bootstrap`, `release-command`, and
  `toolkit-sync`; the same tier took about 205 seconds in the preceding
  `v1.8.0` publication.
- **Family evidence:** The proportional-test improvement measures bootstrap at
  about 84 seconds, Toolkit Sync at about 26 seconds, and archive transaction
  at about 5 seconds, with stateful Git repositories, worktrees, subprocesses,
  and cleanup as their principal costs. It retains those protections but gives
  them affected-change or intentional-integration triggers.
- **Invalidated claim:** The prior plan's requirement to run the complete
  readiness suite before every push is superseded. Prior passing integration
  results remain historical evidence for their unchanged code bases; they no
  longer justify automatic scheduling on every publication.
- **Preserved evidence:** No integration test is deleted or reclassified.
  Focused checks, affected-family runs, deliberate `./osgk-test --integration`,
  and the post-push canonical tag/commit/tree/history/cleanliness proof remain
  available under their existing purposes. Human Acceptance remains pending.
- **Bounded Plan Review:** Supported within inspected conditions. The change is
  reversible, affects only release scheduling and its maintainer explanation,
  and changes no delta specification. The fast tier already contains focused
  private-acquisition protection; exact release-command scheduling behavior
  will be proved at execution without invoking a broad suite or real
  publication. Task 4.6 remains the sole reopened delivery task.
- **Execution:** Removed the `integration tests` phase from `RELEASE_CHECKS`
  without changing `INTEGRATION_TEST_FILES` or `./osgk-test --integration`.
  The release-profile scheduling test passed in about 90 ms and proved that
  only the fast tier is automatic while the complete repository inventory
  remains disjoint and exhaustive. The focused release-documentation check
  passed in about 83 ms.
- **Validation boundary:** No integration family ran. The implementation did
  not change archive, bootstrap, installation, upgrade, recovery, or their test
  infrastructure; only release scheduling and its direct explanation changed.
  Strict OpenSpec, inventory, and diff validation remain execution checks.
- **Bounded Change Review:** Supported within tested conditions. Review
  rechecked the exact scheduler and inventory, the focused scheduling and
  documentation results, strict OpenSpec validation, test inventory, and
  `git diff --check`. The four integration files remain unchanged and callable;
  prior evidence remains limited to its recorded code basis and assumptions.

## Human Acceptance 1 live failure: `v1.8.1`

- **Source and authority:** Owner-authorized Linux observation using the
  documented external bootstrap against absent disposable target
  `/tmp/osgk-ha-v181.OuloeaHe/absent-project`.
- **Frozen identity:** Stable tag `v1.8.1`, tag object
  `59ce0e4c81fe225199e8d39ccd3507acbb4baa25`, commit
  `54d562a3b04fbfb6b504488d883c9847f4d33a79`, and tree
  `cbc0403107c36eea584f75869b97a74f6fa74b63` matched the canonical
  publication. The outer launcher matched its Contents API blob.
- **Observed result:** The launcher stopped with
  `bootstrap-content-binding-failed` before displaying the internal frozen-
  identity disclosure, creating the target, or requesting approval. No
  retained cleanup path was reported.
- **Diagnosis:** Four of five internal helper downloads matched their expected
  blob. `.openspec-kit/bin/osgk.mjs` expected
  `0ea53cd77a46a587e5669b1ad89dec3694575fdc`; the `raw+json` response hashed to
  `b0608aef1461c15400ecd9a9ef929fc8592c1c4d`. A direct diff showed only the
  transformation of source text `\\u001b` to `\\^[`. Repeating the request with
  `Accept: application/vnd.github.raw` produced the exact expected blob.
- **Disposition:** Contradicted. HA1 is not accepted, HA2 must not proceed on
  Dagster, and `v1.8.1` must not be represented as a working source-free
  bootstrap release. The immutable tag remains untouched; a corrected reviewed
  successor release is required.
- **Bounded Plan Review:** The corrected plan preserves all accepted behavior
  and exact blob verification while replacing only the byte retrieval method
  disproved by HA. The direct `raw` response reproduced the expected blob;
  base64 decoding was rejected for POSIX as a more elaborate route with no
  additional protection. Specifications and roadmap meaning remain unchanged.
- **Correction execution:** `osgk-bootstrap` and the canonical Linux/macOS
  command use `Accept: application/vnd.github.raw`; the PowerShell base64 route
  is unchanged. Three focused adapter tests passed: structural containment,
  mismatch refusal, and transformation-sensitive successful binding. The new
  fixture completed in about 91 ms and required literal `\\u001b` content to
  retain its expected Git blob. The focused release-documentation check also
  passed. No live target, private publication, or Dagster repository changed.
- **Bounded Change Review:** Supported within tested conditions. Direct source
  inspection confirmed the old header is absent from active product and
  canonical documentation, the new success fixture rejects any request not
  carrying the exact raw header, and the unchanged refusal fixture still stops
  mismatched content. Strict OpenSpec validation, test inventory, focused
  documentation checks, and `git diff --check` passed. HA1 remains contradicted
  for `v1.8.1` and must restart only after a separately authorized successor
  publication.

## Human Acceptance 1 live success: `v1.8.2`

- **Source and authority:** Owner-authorized Linux observation from outside a
  Kit checkout against absent disposable target
  `/tmp/osgk-ha-v181.s1oyzUZD/absent-project`.
- **Frozen identity:** Stable tag `v1.8.2`, tag object
  `d22fe1b87e519f0c00960ba6941b1d63bb1475d8`, commit
  `daa3818140cf1ec2d84bc5eef94b1cec4c269aac`, tree
  `f7305b0718ff2cd98588690c103d16b48e7659a2`, account
  `github.com/Domestic0641`, and launcher SHA-256
  `b5492c8b7d52bfd74f7c553f9d1ad5744d9ee193c932dda059f152fdd8e6da98`
  were disclosed before target mutation.
- **Observed result:** The route separately disclosed and received approval for
  creation of the absent Git project and installation of 79 Kit-managed paths.
  It created initialization checkpoint
  `a38e543401bb3bdeb01cf85501ee804d8edc59d4` and verified installation
  checkpoint `413eba8d615c650856825efe46d3f2f6f02c558d`.
- **Independent result check:** The target worktree is clean, its installation
  state names the exact published commit and tree, the installed repository-
  bound launcher exists, the disclosed creation staging path is absent, and
  acquisition reported `cleanup: removed`.
- **Limitation:** The copied outer command still requested `raw+json`; its blob
  bound because the outer launcher contained no transformation-sensitive
  sequence. The published launcher's corrected internal helper requests used
  `raw` and succeeded across the exact boundary that failed in `v1.8.1`.
  Focused automated evidence separately protects transformation-sensitive raw
  retrieval. Future live observations should use the corrected canonical
  `raw` command.
- **Disposition:** Supported within observed Linux/private-access conditions;
  ready for the owner's eventual explicit acceptance. This observation does
  not establish native macOS or Windows behavior and does not accept HA2, HA3,
  or the complete change.

## Human Acceptance 2 live `already-current`: `v1.8.2`

- **Source and authority:** Owner-authorized invocation of the installed
  repository-bound launcher from the disposable HA1 target.
- **Observed result:** The launcher bound
  `/tmp/osgk-ha-v181.s1oyzUZD/absent-project` without a target argument, froze
  exact published `v1.8.2`, selected `already-current`, requested no approval,
  and reported `cleanup: removed`.
- **Write check:** HEAD remained
  `413eba8d615c650856825efe46d3f2f6f02c558d` before and after, and the final
  `git status --short` output was empty.
- **Disposition:** Supported within observed Linux/private-access conditions
  for target binding and `already-current`. HA2 still requires the planned
  recognized-upgrade observation before eventual explicit acceptance.

## Human Acceptance 2 live recognized upgrade: Dagster

- **Source and authority:** Owner-authorized external bootstrap of clean
  `/home/ubuntu/Dev/dagster-etl`, a recognized v2 installation that did not
  contain the repository-bound upgrade launcher.
- **Starting state:** The owner captured clean predecessor
  `5dd90188e55f07405e78d9ffa327efcd7e4b8400`. Its intervening history from the
  earlier inspection was independently reconciled as ordinary project commits;
  both the installer plan and final installation state bind this exact parent.
- **Observed result:** The external launcher used the corrected canonical raw
  download, froze exact `v1.8.2`, selected `upgrade`, disclosed 78 managed
  paths, requested one approval, preserved product-owned paths, and created
  verified checkpoint `e410defe0b471d88615711a59e464263eeb3fe55` with the
  captured predecessor as its sole parent.
- **Independent result check:** Dagster is clean, its installed state names
  exact source commit `daa3818140cf1ec2d84bc5eef94b1cec4c269aac` and tree
  `f7305b0718ff2cd98588690c103d16b48e7659a2`, the repository-bound launcher is
  present, and acquisition reported `cleanup: removed`.
- **Disposition:** Supported within observed Linux/private-access conditions.
  Together with the disposable `already-current` result, HA2 has complete live
  observations and is ready for eventual explicit owner acceptance.

## Human Acceptance 2 live installed-launcher confirmation: Dagster

- **Source and authority:** Owner-authorized invocation of the installed
  repository-bound launcher from `/home/ubuntu/Dev/dagster-etl` after the
  successful recognized upgrade to `v1.8.2`.
- **Observed result:** Without a target argument, the launcher bound the
  Dagster repository, froze exact published tag `v1.8.2`, commit
  `daa3818140cf1ec2d84bc5eef94b1cec4c269aac`, and tree
  `f7305b0718ff2cd98588690c103d16b48e7659a2`; selected
  `already-current`; requested no approval; and reported `cleanup: removed`.
- **Write check:** HEAD remained
  `e410defe0b471d88615711a59e464263eeb3fe55` before and after, and the final
  `git status --short` output was empty.
- **Disposition:** Supported within observed Linux/private-access conditions.
  This directly confirms the planned Dagster baseline: the launcher is
  repository-bound and the current-release path is noninteractive and
  write-free. HA2 is ready for explicit owner acceptance.

## README hierarchy correction decision

- **Owner feedback:** Root orientation should explain what the Kit is, where to
  understand it, prerequisites, and installation options. Installed
  orientation should focus on upgrading the repository that already contains
  the Kit. The full external bootstrap block is not a satisfactory simple
  installation interface.
- **Selected correction:** Reorganize the two existing READMEs without
  duplicating the complete platform commands. Root Getting Started continues
  to own the exact byte-bound bootstrap ceremony; Toolkit Setup continues to
  own detailed trust and recovery explanation.
- **Rejected alternative:** Compressing the same ceremony into a pinned seed
  block was rejected because it remained materially long. Streaming a remote
  script or omitting independent blob binding would weaken accepted behavior.
  A package, GitHub CLI extension, or other true one-command distribution
  mechanism remains separate future scope.
- **Proof impact:** Documentation structure, link, audience, and focused text
  assertions must be rerun. Existing runtime, acquisition, release,
  integration, private-access, and HA observations remain valid because their
  code basis and claims do not change.
- **Bounded Plan Review:** Stable. The correction follows the documentation
  standard's progressive-disclosure path: root README as human front door,
  focused guides as procedure and reference owners, and installed README as
  the local operational entry point. The least elaborate faithful proof is
  direct inspection, in-context writing evaluation, focused documentation and
  distribution assertions, link checks, strict OpenSpec validation, and
  `git diff --check`. No broader runtime or integration rerun is justified.
- **Execution:** Root `README.md` now progresses from purpose through operating
  model, prerequisites, three setup options, canonical guides, and source
  maintenance. Installed `.openspec-kit/README.md` now leads with the
  repository-bound upgrade command, explains upgrade versus
  `already-current`, retains the five owner actions, and delegates fresh setup
  to the canonical repository guide. Root Getting Started and every bootstrap
  implementation remain unchanged.
- **In-context writing evaluation:** Both documents name their audience's
  practical result first, retain prerequisites and approval before action, and
  keep complete procedures with their existing owners. One focused existing
  test family now asserts the new hierarchy; no new test file or family was
  added.
- **Fresh Reader:** A read-only isolated reader found all three intended tasks
  supported: prospective setup orientation, installed-project upgrade and
  owner use, and source-maintainer routing. It identified one dense existing
  Improvement Capture passage in the installed README; execution accepted the
  finding and replaced it with the same capture-versus-submission decision in
  ordinary language. No other comprehension failure was found. Linked target
  content was outside the reader packet, so repository checks retain ownership
  of link accuracy.
- **Bounded Change Review:** Supported. The final documents satisfy the stable
  hierarchy and retain the exact upgrade command, automatic release selector,
  prerequisites, approval boundary, canonical detailed links, and maintenance
  routing. The affected three-file test command passed 29 of 29 checks in about
  5.5 seconds. Strict OpenSpec validation, inventory validation, and
  `git diff --check` passed. Broader runtime and integration evidence was reused
  because neither its code basis nor any supporting assumption changed.

## Owner acceptance

The owner directed “complete” after the final bounded Change Review. This is
explicit acceptance of Human Acceptance 1–3 and the complete change, including
the recorded distinction between disposable fixtures and authorized live
private Linux observations and the limitation that native macOS and Windows
behavior was not observed live. The owner previously completed the absent
create-and-install, Dagster recognized-upgrade, and Dagster installed-launcher
`already-current` journeys and reviewed the representative refusal, failure,
and cleanup evidence. Human Acceptance tasks 6.1–6.4 are therefore terminal
and accepted. This acceptance grants completion and archive authority only; it
does not grant publication, push, installation, upgrade, or successor-execution
authority.

## Completion

- **Owner authority:** “complete” after stable bounded Change Review, recorded
  as explicit acceptance of Human Acceptance 1–3 and the native-platform
  limitation.
- **OpenSpec archive:** Exact OpenSpec 1.8.0 archived the change once as
  `2026-09-02-install-or-upgrade-without-checkout`, adding 11 requirements and
  modifying 5 across `private-release-acquisition`, `release-readiness`,
  `toolkit-installation`, and `toolkit-upgrade`; it reported no removal, rename,
  or warning.
- **Roadmap effect:** Item 2 is Done. With Item 1 already Done, the authenticated
  private-release lifecycle objective is realized; its roadmap, support brief,
  and final review record are archived together under
  `roadmaps/archive/2026-09-02-authenticated-private-release-lifecycle/`.
- **Link result:** The active change had only a same-directory planning link,
  which remains valid after archive. Roadmap and adopted-improvement links were
  rewritten only where their archived relative destinations changed.
- **Excluded effects:** Completion performed no successor initiation, release,
  tag, push, publication, installation, upgrade, deployment, or external
  mutation.

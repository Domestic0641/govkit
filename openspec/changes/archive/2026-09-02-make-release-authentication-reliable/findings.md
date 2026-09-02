# Change Review findings

## Review entry

- **Provenance:** Automatic Change Execute handoff.
- **Review baseline:** Stable reviewed plan at `645787d`.
- **Delivery checkpoint:** `a0ab7f5`.
- **Coverage:** `new`; this is the first delivery review for the target.
- **Rigor and mode:** Deep isolated Stage 1 because credential containment,
  account identity, immutable publication, and recovery interact.
- **Reviewer selection:** Owner selected `gpt-5.6-sol`, reasoning `medium`, in
  the review continuation. The same pair was requested from the Codex harness;
  actual runtime identity was not independently exposed.
- **Overlap:** Current `HEAD` contains unrelated dependent work and the
  worktree contains unrelated improvement edits. They do not change the
  delivery paths or evidence dependencies. Because neither `a0ab7f5` nor the
  review-record checkpoint could be amended safely, the owner explicitly
  directed checkpointing the validated correction as a new commit. Only the
  six owned correction and review-record paths enter that checkpoint.

## Review Finding 1: Raw credential persistence and drift cleanup

- **Source:** Isolated Stage 1 against `a0ab7f5`.
- **Severity:** High.
- **Concern:** `scripts/release-auth.mjs` writes the raw password to a temporary
  JSON file, and `publishCandidate` can bypass cleanup of a newly revalidated
  context when drift throws.
- **Consequence:** Plaintext credential state can survive a normal failure and
  contradicts the reviewed sealed-memory and no-persistence boundary.
- **Stage 2 assessment:** `accept`; blocking now; implementation correction;
  no roadmap change and no protected-plan change.
- **Required correction:** Replace plaintext file state with bounded in-memory
  IPC and protect every created context with cleanup on success and failure.
- **Status:** Resolved in the consolidated correction. Credentials now remain
  in the parent process and cross only a mode-restricted local IPC channel;
  revalidation cleanup is protected by `finally` and is idempotent.

## Review Finding 2: Reported account identity is not authenticated

- **Source:** Isolated Stage 1 against `a0ab7f5`.
- **Severity:** High.
- **Concern:** SSH reports the transport user, environment tokens trust
  `GITHUB_ACTOR` and any HTTPS host, and helpers report the credential username;
  none reliably establishes the authenticated actor promised to the operator.
- **Consequence:** Wrong-actor and multiple-account publication risks remain.
- **Stage 2 assessment:** `accept`; blocking now; implementation correction;
  no roadmap change and no protected-plan change.
- **Required correction:** Add host-specific authenticated actor checks for
  every supported route and reject any route that cannot establish one.
- **Status:** Resolved in the consolidated correction. SSH parses the actor
  established by a contained authentication probe; GitHub CLI and environment
  tokens query the authenticated GitHub user; helper credentials use the same
  actor lookup. Unsupported hosts and ambiguous accounts fail closed.

## Review Finding 3: Credential responder is not repository scoped

- **Source:** Isolated Stage 1 against `a0ab7f5`.
- **Severity:** High.
- **Concern:** Git is not configured with `credential.useHttpPath=true`, and
  the responder accepts a request with no repository path.
- **Consequence:** A same-host request can receive the credential outside the
  selected repository boundary.
- **Stage 2 assessment:** `accept`; blocking now; implementation correction;
  no roadmap change and no protected-plan change.
- **Required correction:** Require a normalized exact path, enable HTTP-path
  credential matching, and cover missing, mismatched, and redirect-oriented
  requests.
- **Status:** Resolved in the consolidated correction. Network Git enables
  `credential.useHttpPath=true`, and the responder requires the exact
  normalized repository path before returning a credential.

## Review Finding 4: Routine qualification discloses the private endpoint

- **Source:** Isolated Stage 1 against `a0ab7f5`.
- **Severity:** Medium.
- **Concern:** `qualifyCandidate` prints `state.remoteUrl` outside immediate
  publication approval.
- **Consequence:** Routine output and captured logs can retain a private
  repository locator contrary to the reviewed disclosure boundary.
- **Stage 2 assessment:** `accept`; blocking now; implementation correction;
  no roadmap change and no protected-plan change.
- **Required correction:** Print only the sanitized host and endpoint
  fingerprint during qualification; retain the exact endpoint only in Git
  input and immediate publication disclosure.
- **Status:** Resolved in the consolidated correction. Qualification reports
  only the sanitized host and endpoint fingerprint; the exact endpoint remains
  confined to Git input and immediate publication disclosure.

## Review Finding 5: Authentication evidence is overstated

- **Source:** Isolated Stage 1 against `a0ab7f5`.
- **Severity:** High.
- **Concern:** The evidence claims production discovery, identity, route reuse,
  failure, and cleanup coverage that the focused tests do not exercise; local
  filesystem remotes bypass HTTPS and SSH authentication.
- **Consequence:** Passing inventories do not establish the central
  authentication outcome, and affected task checkmarks are premature.
- **Stage 2 assessment:** `accept`; blocking now; implementation and evidence
  correction; no roadmap change and no protected-plan change.
- **Required correction:** Add focused real-boundary deterministic tests,
  correct task status until proof exists, and classify the current evidence as
  contradicted or inconclusive where appropriate.
- **Status:** Resolved in the consolidated correction. Focused tests now cross
  real Git configuration and credential-protocol boundaries and exercise
  authenticated-actor derivation, exact path scoping, secret-free output, and
  cleanup on drift. Evidence below is replacement evidence and retains the
  live-service and cross-platform limitations.

## Stage 2 result

The initial delivery was not acceptance ready. The five accepted findings
formed one within-plan correction batch and returned through Change Execute
under the existing execution authority. Context-integrated re-review of the
consolidated correction resolves all five findings within repository test
conditions. Delta applicability, omission of `skip_specs`, tag-only non-force
push structure, post-attempt comparison, immutable-effect reporting,
documentation placement, and roadmap routing remain preserved. Human
Acceptance remains pending.

## Owner correction after delivery

The owner narrowed the supported result after checkpoint `ebbedcc`: HTTPS with
GitHub CLI is now the only approved release-authentication path, and an
attended invocation must offer a confirmed web login with secure persistence
when no usable account exists. SSH, generic-helper, and direct-token delivery
claims are superseded. All five review findings above remain historically
resolved for the delivery they reviewed, but that delivery is no longer
acceptance-ready against the corrected plan. Change Update returns the revised
plan to Plan Review before implementation resumes.

## Corrected Plan Review result

- **Entry:** Automatic return from Change Update after stable Roadmap Review.
- **Plan checkpoint:** `5b5ce58` on corrected-plan predecessor `5acc584`.
- **Roadmap checkpoint:** Stable correction `5cd1db3`.
- **Coverage and mode:** `bounded`, Focused, context-integrated Stage 1. The
  owner resolved HTTPS, GitHub CLI, attended login, persistence, and secure
  storage; no isolated reviewer or Fresh Reader was needed to repeat those
  choices.
- **Roadmap alignment:** Item 1 now matches the plan. GitHub CLI remains an
  Item 1 tool; Item 2 retains its independent transport decision.
- **Secure-storage proof:** The design uses `gh auth status --active --hostname
  <host> --json hosts` without `--show-token` and requires one successful
  active operating-system credential-store source. File and environment
  sources are rejected as persisted-login proof, and cleanup is bound to the
  newly created login.
- **Archive applicability:** OpenSpec 1.8.0 reports one complete `MODIFIED`
  `release-readiness` requirement. Direct comparison preserves all seven
  accepted scenarios and replaces only change-added multi-route scenarios.
- **Feature policy:** Accepted behavior changes, the delta remains required,
  and `skip_specs` remains absent.
- **Evidence and acceptance preview:** The three Automated Evidence labels and
  two Human Acceptance labels remain feasible. Existing multi-route evidence
  is historical; implementation must replace it with HTTPS-only, login,
  secure-persistence, saved-login reuse, failure, and concise-documentation
  proof.
- **Validation:** Structured Status reports all four artifacts complete;
  Apply reports 17 of 17 tasks remaining; strict validation passes. Scoped
  `git diff --check` passes. Repository-wide `git diff --check` is temporarily
  affected only by unrelated concurrent accepted-spec/archive work.
- **Documentation evaluation:** The corrected planning artifacts state the
  user journey, persistence effect, security boundary, proof, and next action
  in a logical order. No unresolved comprehension risk warrants a Fresh Reader
  before the planned maintainer-guide rewrite.
- **Result:** The corrected plan is stable and Apply-ready. Review grants no
  login, private access, publication, acceptance, completion, or archive
  authority.

## Corrected delivery

- **Baseline:** Stable corrected plan `d41bef5`.
- **Scope:** HTTPS-only release endpoints, GitHub CLI-only authentication,
  confirmed attended web login, operating-system-credential-store persistence,
  saved-login reuse, contained Git credentials, and concise maintainer guidance.
- **Verification:** Focused tests pass 25 of 25; integration tests pass 47 of
  47; strict OpenSpec validation passes. The fast inventory passes 165 of 167,
  with two unrelated infrastructure/content failures recorded in `evidence.md`.
- **Documentation review:** Fresh Reader found no remaining comprehension
  failure after the multiple-account stop was made explicit.
- **External effects:** None. No live login, private access, account mutation,
  or publication was authorized or performed.
- **Remaining acceptance:** Human Acceptance must observe first login with
  secure persistence and a second invocation that reuses the saved login.

## HA Finding 1: Installed GitHub CLI misreported as missing

- **Source:** Human Acceptance 1 on Ubuntu with GitHub CLI 2.45.0.
- **Severity:** Medium.
- **Concern:** This CLI does not support the structured `auth status` flags,
  but the release command reported that GitHub CLI was not installed.
- **Consequence:** The operator received false and non-actionable recovery
  guidance and could not reach the attended login prompt.
- **Disposition:** Accepted as a bounded implementation, documentation, and
  test correction within the stable plan. Capability-based detection preserves
  the approved secure-storage proof boundary.
- **Status:** Corrected. Focused tests pass 26 of 26, and the local HA command
  reports the intended unsupported-version guidance. Human Acceptance 1
  remains pending on an upgraded GitHub CLI.

## HA Finding 1 bounded review

- **Coverage:** Bounded, context-integrated review of the six correction
  surfaces and dependent authentication proof.
- **Assessment:** The correction preserves the reviewed secure-storage design.
  It distinguishes process-spawn failure from the observed unsupported-flag
  result, keeps raw GitHub CLI stderr out of diagnostics, and gives an exact
  capability check instead of asserting an unverified minimum version.
- **Documentation:** The prerequisite and recovery text are concise, occur
  before login instructions, and identify the next safe action.
- **Result:** Stable within tested conditions; no new finding, plan change, or
  roadmap change. HA 1 may resume after GitHub CLI is upgraded.

## HA Finding 2: Secure-store-only policy mismatched the trusted VPS

- **Source:** Human Acceptance after the GitHub CLI upgrade.
- **Severity:** High for usability; explicit owner security decision.
- **Observation:** GitHub CLI used its standard `hosts.yml` fallback on a
  trusted single-user VPS. The file is owned by UID 1001 with mode `600`, and
  the owner confirmed that comparable VPS secrets use the same boundary.
- **Disposition:** Accepted roadmap-and-plan correction. Permit the operating
  system credential store or GitHub CLI's exact current-user-owned protected
  file; reject all group/other permission bits, arbitrary files, and environment
  token sources.
- **Delivery:** Corrected storage validation, documentation, fixtures, and
  evidence pass 27 of 27 focused tests. Live authentication qualification
  accepts `Domestic0641` without exposing the token.
- **Status:** Resolved within observed VPS conditions. Human Acceptance later
  passed through the successful `v1.7.0` release journey.

### HA Finding 2 bounded review result

- **Coverage:** Bounded context-integrated review of protected-file admission,
  documentation, focused fixtures, live qualification, and affected evidence.
- **Assessment:** The implementation resolves both the reported token-source
  path and GitHub CLI's active config path, requires effective-user ownership,
  rejects every group or other permission bit, and does not disclose the path
  or token. Keyring behavior and all publication controls are unchanged.
- **Result:** Stable within tested and observed VPS conditions. No new finding,
  plan change, or roadmap change. Human Acceptance later completed through the
  successful `v1.7.0` publication and canonical verification.

## Final Human Acceptance

- **Owner decision:** `accept` after the successful `v1.7.0` publication and
  fresh canonical verification.
- **Accepted result:** Protected saved-login reuse, correct account and HTTPS
  route, complete qualification, exact tag-only publication, post-attempt ref
  comparison, and canonical verification all passed.
- **Limitation:** The release command's first-login prompt was covered by
  deterministic tests but not manually observed; the owner established the
  login outside the release command and explicitly accepted this limitation.
- **Readiness:** All blocking findings are resolved and reviewed. The delivery
  is acceptance-complete and eligible for Change Complete.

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

# Plan review

## Preflight

- **Entry:** Automatic handoff from Change Initiate.
- **Target:** `make-release-authentication-reliable` at working commit
  `df9bac78656c5f650c5c1e66fcbca212d973153b`.
- **Immutable run base:**
  `59381a0e2bb6b6e6fa20d6f75ccf51b484a44d42`.
- **Review baseline:** No prior independently reviewed plan exists for this
  target. The stable reviewed roadmap and accepted `release-readiness`
  specification are contextual baselines.
- **Coverage:** `new`. This is the first complete plan for the item.
- **Rigor:** Deep challenge. Credential handling, callback containment,
  multiple authentication mechanisms, irreversible release effects, and
  failure recovery interact; several credible implementation approaches need
  challenge even though the plan itself is locally reversible.
- **Mode:** Isolated Stage 1, required for automatic new Deep Plan Review.
- **Reviewer selection:** Owner Direction selected `gpt-5.6-sol`, reasoning
  `medium`.
- **Requested reviewer:** `gpt-5.6-sol`, reasoning `medium`.
- **Actual reviewer:** Unavailable; the harness exposed no independent model
  or reasoning identity.
- **Changed paths:** The schema-reported proposal, design, tasks, and
  `release-readiness` delta; `.openspec.yaml`; and the roadmap's mechanical
  Item 1 activation and next-action update.
- **Invalidated claims:** The current stripped Git environment is sufficient
  for private authentication, and ordinary credential failure reliably occurs
  before an immutable publication effect.
- **Preserved claims:** One credential-free canonical endpoint, callback
  containment, disposable candidate preparation, independent stable review,
  exact tag-only authority and confirmation, post-attempt effect comparison,
  immutable-tag recovery, and final Human Acceptance.
- **Evidence dependencies:** The roadmap Item 1 boundary, accepted
  `release-readiness` requirement and scenarios, current release command and
  tests, maintainer documentation, and primary Git/GitHub CLI authentication
  contracts.
- **Limitations:** Planning review performed no private authentication,
  credential-helper execution, cross-platform SSH observation, tag push, or
  fresh private clone.

## Review Finding 1: Credential-helper containment is undefined

- **Source:** Isolated Stage 1 at `df9bac7`.
- **Severity:** High.
- **Concern:** The plan carries an ambient helper's exact invocation into
  contained Git without defining admissible syntax, configuration origin,
  executable and argument validation, include handling, or allowed helper
  operations.
- **Evidence:** Git credential helpers may be arbitrary shell snippets, and
  Git sends helpers `get`, `store`, and `erase`. Clearing other helper entries
  does not make one ambient callback controlled.
- **Consequence:** The proposed route could execute uncontrolled shell behavior
  or mutate a credential store, contradicting callback containment and the
  no-persistent-state boundary.
- **Stage 2 assessment:** `accept`; blocking now; `plan correction`. The defect
  affects a named supported route and would make the plan unsafe to apply.
- **Protected meaning:** Preserve support for compatible existing Git helpers,
  early route qualification, one sealed invocation context, and no ambient
  callback inheritance. Clarify the safe mechanism rather than remove the
  roadmap-required route.
- **Correction:** Inspect only direct system/user helper keys with includes
  disabled; reject shell snippets, unresolved or ambiguous executables, and
  unsafe argument forms; invoke one admitted helper directly and only for
  bounded `get`; seal the returned credential in memory; supply all network
  Git operations through one fixed project-owned transient responder that
  ignores `store` and `erase`; add hostile helper/include/argument/mutation
  fixtures and secret-safe failure behavior.
- **Alternative:** Reconstructing the ambient helper in every Git subprocess
  is rejected. One-time discovery plus a fixed responder is simpler to bound
  and preserves route consistency.
- **Authority and route:** This correction preserves the confirmed outcome,
  roadmap item, permissions, external effects, and risk boundary. Existing
  planning authority covers the affected plan paths. Route through Change
  Update and return automatically to Plan Review.
- **Status:** Accepted for correction.

## Review Finding 2: Endpoint evidence task is contradictory

- **Source:** Isolated Stage 1 at `df9bac7`.
- **Severity:** Medium.
- **Concern:** Task 5.2 forbids a private endpoint from reaching argv even
  though Git requires the credential-free endpoint and exact publication
  approval must identify it.
- **Evidence:** The requirement and design intentionally use the exact endpoint
  for authenticated operations and publication disclosure. The roadmap
  separately prohibits retaining private URLs in evidence.
- **Consequence:** The task cannot pass literally and conflates a credential-
  bearing URL with the credential-free canonical endpoint.
- **Stage 2 assessment:** `accept`; blocking now; `plan correction`. An
  impossible evidence obligation would force implementation to violate either
  the task or exact approval behavior.
- **Protected meaning:** Preserve exact transient endpoint use for Git and
  immediate owner approval, while keeping credentials and private repository
  locators out of durable evidence.
- **Correction:** Distinguish raw credentials and credential-bearing URLs,
  transient exact credential-free endpoint use, transient exact publication
  disclosure, and the sanitized host plus stable endpoint fingerprint allowed
  in diagnostics and durable evidence. Correct the task and matching design,
  requirement, and evidence language.
- **Authority and route:** This is a coherent clarification within the approved
  plan paths and effects. Route through the same Change Update and automatic
  Plan Review return.
- **Status:** Accepted for correction.

## Correction packet

- **Target:** `make-release-authentication-reliable`.
- **Changed protected meaning:** No outcome or roadmap strategy changes. The
  helper route gains an explicit admission and one-time-use containment
  contract; endpoint handling gains an explicit transient-versus-durable
  disclosure contract.
- **Preserved protected meaning:** All roadmap outcomes, route support, account
  and protocol selection, secret safety, callback containment, exact
  publication authority, recovery, documentation ownership, and acceptance
  obligations remain unchanged.
- **Affected paths:** `proposal.md`, `design.md`, `tasks.md`,
  `specs/release-readiness/spec.md`, and this `plan-review.md`.
- **Validation:** Structured Status, strict OpenSpec validation, direct delta
  applicability comparison, focused review of all corrected references, and
  `git diff --check`.
- **Evidence dependencies:** Git helper execution semantics, accepted release
  scenarios, roadmap credential/callback boundaries, release subprocess
  construction, and exact endpoint disclosure requirements.
- **Authorized sequence:** Change Update applies both findings as one
  consolidated correction, amends the unpublished `initiate:` commit when
  safe, and returns automatically to Plan Review Preflight.

## Correction return and bounded recheck

- **Entry:** Automatic Change Update return.
- **Coverage:** `bounded`. Only the two accepted findings changed; every
  affected proposal, requirement, design, task, security, failure, evidence,
  and acceptance surface is identified. The roadmap and confirmed outcome are
  unchanged.
- **Rigor and mode:** Focused, context-integrated Stage 1. The correction has a
  material security boundary, but its exact scope and alternatives were
  established by the initial Deep review. No second isolated reviewer was
  dispatched.
- **Review Finding 1 resolution:** The corrected requirement, design, and
  tasks limit ambient-helper discovery to direct system/user keys with
  includes disabled; reject shell, unsafe, unresolved, ambiguous, and
  multiple forms; invoke one admitted helper directly for `get`; and use one
  fixed project responder that ignores `store` and `erase` for network Git.
  Hostile configuration, argument, output, and mutation fixtures are planned.
  The roadmap-required compatible-helper route and callback boundary are both
  preserved. **Resolved.**
- **Review Finding 2 resolution:** The corrected plan separates raw
  credentials and credential-bearing URLs, the exact credential-free endpoint
  used transiently for Git and immediate publication approval, and the
  sanitized host plus stable endpoint fingerprint retained in diagnostics and
  durable evidence. Task 5.2 is feasible and exact remote approval remains
  observable. **Resolved.**
- **New findings:** None. The bounded correction does not introduce a new
  outcome, dependency, permission, external effect, roadmap consequence, or
  proof mechanism.

## Validation and acceptance preview

- Structured OpenSpec Status reports all schema artifacts `done` and
  `isPlanningComplete: true`.
- Exact OpenSpec 1.8.0 strict change validation passes.
- Delta applicability passes: the modified requirement retains every seven
  accepted scenario and adds five authentication-specific scenarios. The
  change correctly omits `skip_specs`.
- `git diff --check` passes.
- **Automated Evidence 1:** Feasible and proportional. Deterministic fixtures
  cover route selection, direct-helper admission, fixed-responder operation,
  ambiguity, and callback containment without live credentials.
- **Automated Evidence 2:** Feasible and proportional. Sentinel secrets and
  private locators cover early failure, redaction, endpoint disclosure, and
  effect classification.
- **Automated Evidence 3:** Feasible and proportional. Focused tests precede
  affected repository and integration inventories; no new scored experiment
  or proof infrastructure is planned.
- **Human Acceptance 1:** Correctly starts at `./osgk-release`, observes the
  selected non-secret identity and unchanged exact publication confirmation,
  and prohibits a tag push without separate authority.
- **Human Acceptance 2:** Covers the distinct missing, expired, mismatched,
  headless, and multiple-account failures and requires secret-safe early stop.
- **Limitations:** Plan review did not perform real private authentication,
  cross-platform helper/SSH execution, tag publication, or fresh private
  cloning. Those remain execution evidence and separately authorized real-use
  observations.

## Result

The corrected plan is coherent, Apply-ready, aligned with Roadmap Item 1, and
stable under Plan Review. Review grants no implementation, authentication,
publication, acceptance, completion, archive, push, or deployment authority.

## Owner correction after delivery

- **Source:** Owner feedback after delivery checkpoint `ebbedcc`.
- **Problem:** The delivered four-route design is broader than the owner's real
  release practice, and its maintainer guide is harder to follow than needed.
- **Confirmed changed meaning:** Release authentication supports only a
  credential-free HTTPS canonical endpoint and GitHub CLI. When no usable
  account exists, an attended `./osgk-release` invocation explains the effect,
  obtains confirmation, starts GitHub CLI's HTTPS web login, verifies the
  authenticated actor, and permits persistence only in the operating system
  credential store. Plaintext fallback, unattended login, automatic account
  switching, and automatic scope expansion are rejected. The maintainer guide
  is rewritten as a short ordered procedure.
- **Confirmed preserved meaning:** Early authentication, exact actor and
  endpoint identity, secret redaction, contained network Git, repository-path
  scoping, immediate revalidation, read-versus-write limits, exact publication
  authority, tag-only effects, post-attempt comparison, immutable recovery,
  independent review, and Human Acceptance remain required.
- **Removed meaning:** SSH, generic Git-helper, and direct environment-token
  release routes; the prohibition on every attended login and every credential
  persistence effect.
- **Authority:** The owner selected GitHub CLI as the approved tool, directed
  the release command to perform login and save the token for future runs, and
  approved the recommended secure-storage-only boundary.
- **Affected paths:** Existing `proposal.md`, `design.md`, `tasks.md`,
  `specs/release-readiness/spec.md`, `plan-review.md`, `findings.md`, and
  `evidence.md`. Runtime code, tests, and `docs/release-readiness.md` are later
  Change Execute surfaces, not Change Update writes.
- **Consequences:** The implementation and prior multi-route evidence no
  longer match the corrected plan. Secure login introduces an attended
  user-approved external authentication and persistence effect; unsafe fallback
  cleanup may remove only the login created by the current failed attempt.
- **Validation and evidence dependencies:** Strict OpenSpec validation, delta
  archive applicability, focused GitHub CLI login/storage/account fixtures,
  secret and endpoint sentinels, affected fast and integration inventories,
  concise-documentation checks, first-run login Human Acceptance, and
  second-run saved-login Human Acceptance.
- **Authorized sequence:** Change Update -> Plan Review -> Change Execute ->
  originating Change Review. No login, private access, publication, or other
  operational effect is authorized by this planning correction.
- **Feature policy:** The prior plan changed accepted release behavior and the
  corrected plan still changes accepted release behavior. `skip_specs` remains
  absent and the `release-readiness` delta remains required.
- **Change Update archive-applicability result:** OpenSpec 1.8.0 reports one
  `MODIFIED` requirement. Direct comparison confirms that all seven accepted
  release scenarios remain represented with their version selection,
  validation failure, authority, tag-only publication, canonical verification,
  immutable recovery, and confirmation meaning intact. The corrected delta
  replaces only change-added multi-route authentication scenarios with HTTPS,
  GitHub CLI login, secure persistence, unsupported-route, and failure
  scenarios. Plan Review must repeat this comparison independently.

## Bounded Plan Review finding: Secure-storage proof was underspecified

- **Source:** Context-integrated Stage 1 against update checkpoint `903a4ff`,
  checked against the current official GitHub CLI manual and source.
- **Severity:** High.
- **Concern:** GitHub CLI can write the token to plaintext before warning about
  fallback. The plan required secure-storage verification and cleanup but did
  not identify a stable non-secret signal for either decision.
- **Evidence:** `gh auth status --active --hostname <host> --json hosts`
  reports the active entry's state, login, host, protocol, and `tokenSource`
  without requiring `--show-token`. GitHub CLI maps plaintext `oauth_token`
  storage to the config-file path; environment sources remain distinguishable.
- **Consequence:** Parsing prose alone could accept plaintext storage or remove
  the wrong account.
- **Stage 2 assessment:** `accept`; blocking now; bounded plan correction; no
  roadmap or owner-choice change.
- **Correction:** Require the structured auth-status query, accept only one
  successful active entry whose `tokenSource` identifies the operating system
  credential store, reject file and environment sources as persisted-login
  proof, and bind unsafe-login cleanup to that new login name.
- **Authority and route:** This implements the already approved secure-storage-
  only boundary without changing its effects. Change Update corrects
  `design.md` and `tasks.md`, then returns to this Plan Review.
- **Status:** Applied for bounded recheck.

## Bounded Plan Review finding: Corrected plan conflicts with the roadmap

- **Source:** Context-integrated roadmap-alignment recheck against the active
  authenticated private release lifecycle roadmap.
- **Severity:** High.
- **Concern:** Roadmap Item 1 requires compatible SSH and Git credential-helper
  routes and prohibits credential persistence. The corrected plan supports
  HTTPS with GitHub CLI only and permits an attended login to persist in the
  operating system credential store.
- **Consequence:** The corrected change cannot claim roadmap alignment or
  advance the active item while those protected boundaries disagree.
- **Stage 2 assessment:** `accept`; blocking now; `roadmap-layer effect`.
- **Recommended end state:** Update Item 1 to require credential-free HTTPS,
  GitHub CLI as the single authentication tool, an explicitly confirmed
  attended web login when needed, secure credential-store persistence for
  reuse, and rejection of plaintext fallback, unattended login, automatic
  account switching, and automatic scope expansion. Preserve the item's
  sequence, dependency on authentication/redaction for Item 2, exact
  publication authority, containment, and immutable recovery.
- **Required owner decision:** `update now` routes Roadmap Develop -> Change
  Update -> Plan Review -> Change Execute -> Change Review. `defer/skip` makes
  this a standalone change, removes claims of current roadmap fit, and grants
  no Item 1 lifecycle effect.
- **Owner decision:** `update now`.
- **Roadmap Develop result:** Item 1 now requires credential-free HTTPS,
  GitHub CLI, confirmed attended login, operating-system credential-store
  persistence, and plaintext-fallback rejection. The shared boundary preserves
  only non-secret host/account identity, containment, failure, and redaction so
  Item 2 retains its independent transport decision. Roadmap Review is stable
  at checkpoint `5cd1db3`.
- **Status:** Roadmap conflict resolved; returned to Plan Review for independent
  alignment and applicability recheck.

## Trusted single-user VPS storage correction

- **Source:** Human Acceptance observed the upgraded GitHub CLI account stored
  in `/home/ubuntu/.config/gh/hosts.yml`; the owner confirmed that this is a
  trusted single-user VPS whose other secrets use the same file boundary.
- **Owner decision:** Accept the operating system credential store or GitHub
  CLI's exact current-user-owned `hosts.yml` with no group or other permission
  bits. Continue rejecting environment tokens, arbitrary token files, and
  permission-exposed files.
- **Roadmap:** Item 1 was corrected at `e85422a`; Item 2 remains unchanged.
- **Plan effect:** Proposal, delta requirement, design, tasks, evidence, and
  Human Acceptance now use the protected-storage boundary. Six affected tasks
  are reopened for delivery and proof.
- **Security consequence:** Root, same-user processes, and unencrypted backups
  remain able to read a file-backed token; that is explicit and consistent
  with the owner's existing VPS secret boundary. No broader plaintext-token
  route is approved.
- **Route:** Automatic bounded Plan Review, then Change Execute and return to
  the originating Change Review under the owner's approved sequence.

### Trusted single-user VPS bounded Plan Review result

- **Coverage and rigor:** Bounded, Verification, context-integrated Stage 1.
- **Outcome preservation:** The plan still provides one reusable GitHub CLI
  login over HTTPS. It now works with the owner's actual VPS secret boundary
  without enabling environment tokens or generic credential files.
- **File admission:** Delivery must resolve GitHub CLI's active `hosts.yml`,
  follow filesystem metadata to the stored file, require current effective-user
  ownership, and reject every group or other permission bit. The token and
  token-source path remain excluded from diagnostics and evidence.
- **Roadmap alignment:** Corrected Item 1 at `e85422a` matches the plan. Item 2,
  sequence, permissions, publication authority, and immutable recovery remain
  unchanged.
- **Archive applicability:** The complete `MODIFIED` `release-readiness`
  requirement remains present with all accepted release scenarios and the
  corrected protected-storage scenarios. `skip_specs` remains absent.
- **Evidence preview:** Focused ownership/mode fixtures and the observed VPS
  metadata are sufficient for this correction. HA must confirm reuse and stop
  at publication approval; no tag push is authorized.
- **Result:** Stable and Apply-ready with six tasks open. The owner's approved
  sequence supplies execution authority for this exact correction.

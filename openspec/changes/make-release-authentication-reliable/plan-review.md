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

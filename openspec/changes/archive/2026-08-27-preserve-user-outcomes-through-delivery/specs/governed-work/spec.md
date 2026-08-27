## MODIFIED Requirements

### Requirement: Protected plan meaning governs material correction
The kit SHALL protect every settled consequential element of an approved plan,
including outcome, audience, requirements, behavior, architecture, ownership,
interfaces, state and data flow, tools, packages, mechanisms, dependencies,
sequence, security, permissions, privacy, migration, failure, recovery,
rollback, operations, documentation ownership, evidence, acceptance,
constraints, non-goals, assumptions, rationale, and rejected alternatives.

Every governed change SHALL preserve its owner-confirmed intended outcome
through delivery. Every material partial, negative, stopped, `not applicable`,
inconclusive, or other terminal result SHALL be mapped to what it means for
that outcome before acceptance or completion. A result that does not satisfy
the confirmed outcome SHALL leave it unresolved.

When a change materially affects a user or operator workflow or promises setup,
automation, migration, recovery, simplification, reduced burden, or another
material interaction outcome, protected planning meaning SHALL make the burden
boundary explicit enough to protect the promise. Proportionate content MAY
include the starting state, observable user result, material primary
interaction, reproducible work owned by the system, irreducible user actions,
and burden the promised outcome must not silently reintroduce; these ideas
SHALL NOT become a mandatory six-field artifact for every trivial change.
Irreducible actions MAY include approval, attended authentication, an
unavailable secret, or a consequential institutional decision; observable,
derivable, or restorable state SHALL NOT become a user input merely because
manual transcription is possible.

Completion of a
task, diagnostic arm, apparatus result, evidence obligation, negative result,
`not applicable` result, inconclusive result, or technical stop SHALL NOT by
itself satisfy that outcome. Discovering additional necessary work SHALL NOT
complete the change.

Initiation SHALL make every reasonable effort to identify the requirements and
prerequisites necessary for the confirmed outcome and include authorized work
in the plan. An objective that requires multiple sequenced changes SHALL return
to Roadmap Develop for that sequencing decision. During execution, missing
work already required by the approved plan SHALL remain unfinished delivery
work. A discovery that may change the plan, scope, or authority SHALL follow
Governance's existing Plan Review Stage 2, Change Update, and re-review route.
Safety, recovery, reversibility, authority, incompatibility, and relevance
SHALL retain their existing owners and stops. Recording a discovery, stopping,
or obtaining a waiver SHALL NOT establish that the confirmed outcome was
achieved.

When user or operator workflow or burden is material, including setup,
automation, migration, recovery, simplification, reduced burden, or another
material interaction outcome, the plan and evidence SHALL require a
proportional early check starting where the real user or operator starts before
tests of individual parts can stand as complete proof of that value. The check
MAY use a minimal read-only end-to-end path. An unexpected missing requirement,
a request that transfers reproducible work
to the user, a returned workaround, a burden-shifting safeguard, or acceptance
that bypasses a material confirmed primary interaction SHALL be treated as
evidence that the design may not preserve the confirmed outcome and reconciled
through the existing route.

These requirements SHALL extend the existing protected-planning,
minimum-sufficiency, evidence, review, acceptance, and completion owners. They
SHALL NOT create a lifecycle phase, universal outcome artifact or database,
parallel task or status system, mandatory terminal-result vocabulary,
mandatory live acceptance for all changes, adaptive experiment authority, or
experiment framework. Existing security, permission, privacy, recovery,
refusal, and experiment-integrity requirements remain controlling.

A correction SHALL be material when it changes a settled decision and can
materially affect one or more of those consequences. A low-level choice
deliberately left open SHALL remain phase-owned discretion when credible
alternatives are materially equivalent.

The governing workflow SHALL classify the input as no change, a within-plan
correction, a material plan change, a strategic change, or an independent
outcome. Only a within-plan correction with no new material consequence and
complete current authority MAY mutate directly. A material plan change SHALL
receive complete impact reconciliation and coherent Change Update before
delivery aligns with it. A strategic change or independent outcome SHALL route
to its existing owner.

#### Scenario: Path handling already required by the plan is corrected
- **WHEN** Direction fixes path handling already required by the approved plan
  and adds no material consequence
- **THEN** the qualified phase may apply the smallest within-plan correction
  when its current scope, authority, overlap, and safety checks pass

#### Scenario: Approved mechanism is replaced
- **WHEN** Direction replaces a settled custom mechanism with a package while
  retaining the same high-level outcome
- **THEN** the agent treats the replacement as a possible material plan change
  and reconciles dependency ownership, permissions, compatibility, failure,
  recovery, evidence, acceptance, and every other affected surface before
  mutation

#### Scenario: Implementation choice was deliberately open
- **WHEN** a plan deliberately leaves a low-level choice open and credible
  alternatives are materially equivalent
- **THEN** the qualified phase may choose among them without manufacturing a
  material plan update

#### Scenario: Correction changes roadmap strategy
- **WHEN** reconciliation changes the roadmap objective, sequence, item
  boundary, dependency, or planned proof
- **THEN** the correction routes to `roadmap-develop` and does not mutate the
  change plan under ordinary Change Update authority

#### Scenario: Correction creates another outcome
- **WHEN** reconciliation shows that the requested result has standalone value
  and its own risk, proof, or safe-delivery boundary
- **THEN** the result routes to a separate change rather than expanding the
  current change

#### Scenario: Owner confirms an automation outcome invariant
- **WHEN** a change materially promises automation from a known starting state
- **THEN** the owner confirms the observable result, material primary
  interaction, system-owned reproducible work, irreducible user actions, and
  burden that must not return before that meaning becomes authoritative

#### Scenario: Non-workflow change preserves its confirmed outcome
- **WHEN** a governed diagnostic, research, policy, documentation, or safety
  change reaches a partial, negative, or stopped result
- **THEN** the lifecycle maps that result to the confirmed intended outcome and
  leaves the outcome unresolved unless the result actually satisfies it

#### Scenario: Trivial change remains proportional
- **WHEN** a governed change has no material workflow or burden boundary
- **THEN** it preserves and maps its confirmed outcome without manufacturing a
  six-field artifact or user-workflow check

#### Scenario: Subordinate stop does not satisfy the parent outcome
- **WHEN** a diagnostic arm stops before producing the parent outcome and
  records an honest technical result
- **THEN** the lifecycle maps that result to the confirmed parent outcome and
  keeps the outcome unfinished unless the result itself satisfies the
  confirmed invariant

#### Scenario: Approved necessary work remains unfinished
- **WHEN** execution discovers missing work already required by the approved
  plan and current scope and authority permit it
- **THEN** the work remains unfinished delivery work until Execute completes it

#### Scenario: Discovery may require the plan to change
- **WHEN** execution discovers necessary work that may change the accepted
  plan, scope, or authority
- **THEN** execution preserves the discovery and uses the existing Plan Review
  Stage 2 route before any correction or resumed delivery

#### Scenario: Exact waiver preserves the unresolved outcome
- **WHEN** the owner exactly waives an unresolved repository prerequisite under
  the existing override contract
- **THEN** the workflow records the waiver, risk, limitation, and unresolved
  parent-outcome meaning without inventing passing evidence

#### Scenario: Real workflow exposes transferred work
- **WHEN** the planned workflow check asks the user to transcribe state that the
  system can observe, derive, or restore
- **THEN** the workflow treats the request as evidence that the design may not
  preserve the confirmed outcome and does not classify it automatically as an
  irreducible user action

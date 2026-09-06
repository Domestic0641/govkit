## ADDED Requirements

### Requirement: Presiding review can consume owner-operated external Stage 1 work

Roadmap Develop Review, Plan Review, and Change Review SHALL apply the shared
external-advisory handoff procedure when the owner elects to have an external owner-operated agent
perform eligible substantive Stage 1 work against an exact externally
inspectable checkpoint. This route SHALL reuse the existing frozen and
contained read-only reviewer architecture where applicable and SHALL NOT
create a parallel review lifecycle, a second Stage 2, or a new authority
source.

On return, Preflight SHALL verify the packet's workflow, target, repository,
checkpoint, scope, evidence, limitations, and current applicability. A human
entry that consumes prior external Stage 1 work SHALL remain presided in the
current context: the presiding governed agent SHALL perform the required applicability and local-gap
determinations and SHALL NOT internally redispatch or repeat the packet's
unchanged substantive inspection. The review record SHALL identify the
external source and limitations truthfully and SHALL NOT describe the result
as an internally isolated OSGK reviewer run.

The presiding review SHALL retain Preflight, coverage and rigor
classification, current applicability, material local or runtime evidence,
Stage 2 assessment and disposition, records, correction routing, acceptance
responsibilities, checkpointing, and all governed effects. It SHALL reopen a
packet conclusion only under the shared concrete-reason rule and only to the
affected extent.

#### Scenario: Owner returns external Stage 1 work
- **WHEN** the owner supplies an applicable External Governed Work Packet for Roadmap Develop Review, Plan Review, or Change Review and directs the presiding governed workflow to continue
- **THEN** Preflight validates its applicability, the presiding governed agent fills material local gaps, and Stage 2 consumes the substantive result without repeating unchanged Stage 1 work

#### Scenario: Packet does not match the reviewed checkpoint
- **WHEN** the returned packet inspected a checkpoint that does not contain the qualified review target
- **THEN** Preflight rejects formal reliance on that result and reopens only the review work affected by the mismatch

#### Scenario: Stage 2 authority remains local
- **WHEN** the external result contains findings and owner discussion
- **THEN** the presiding workflow retains current impact assessment, disposition, authority, routing, record, and acceptance responsibilities

#### Scenario: External Stage 1 begins before the presiding session
- **WHEN** the owner starts eligible Plan Review or Change Review Stage 1 directly with an external agent
- **THEN** the later presiding review applies the same Preflight, local-gap, truthful-attribution, and Stage 2 composition as for governed-agent-first external work

## MODIFIED Requirements

### Requirement: Eligible human-triggered review always runs without implied mutation authority

An owner SHALL be able to trigger review of a lifecycle-eligible roadmap,
complete plan, or completed delivery whether or not a mutation caused entry.
The owning wrapper SHALL run the applicable rigor, two stages, records, and
convergence rules and MAY produce review-owned findings, recommendations,
dispositions, and checkpoints.

Review SHALL retain exactly two entry provenances: automatic entry from a
completed governed mutation and human entry from eligible owner input. An
internally isolated reviewer SHALL be a Stage 1 mode selected after eligible
automatic entry, not another entry point. Owner-operated external Stage 1 work
SHALL be prior work supplied through human entry, not another lifecycle entry
or authority source. Stage 1 substance MAY therefore come from the presiding
governed agent, one qualified internally isolated reviewer, or applicable
owner-operated external prior work, subject to the entry and mode rules below.

Preflight SHALL record `human` provenance. Supplied Feedback or Direction SHALL
enter Stage 2 directly under its original source. Stage 1 SHALL inspect the
complete necessary target in the presiding context without calling the result
independent, unless the owner supplies applicable owner-operated external Stage
1 work under the shared external-advisory procedure or that same invocation
explicitly requests isolated, fresh, or sub-agent review. Applicable external
Stage 1 SHALL enter as prior work: the presiding context SHALL check
applicability and local gaps without redispatching or repeating its unchanged
semantic review. An explicit isolation request SHALL authorize exactly one
isolated read-only Stage 1. Neither exception SHALL authorize roadmap, plan,
implementation, acceptance, or completion mutation. Stage 1 SHALL NOT own or
disposition supplied human input.

Absent separate exact mutation authority, Stage 2 SHALL stop for owner approval
before routing a correction. Lifecycle-ineligible targets SHALL return to their
current owner rather than create competing review state.

#### Scenario: Owner requests review without a preceding mutation
- **WHEN** the owner requests review of an eligible stable roadmap, complete plan, or completed delivery
- **THEN** the owning wrapper performs context-integrated review and records findings and recommendations even though no automatic mutation handoff occurred

#### Scenario: Owner supplies applicable external Stage 1 work
- **WHEN** a human review entry includes applicable owner-operated external Stage 1 work for the exact target and checkpoint
- **THEN** the presiding context checks applicability and local gaps and passes the prior work to Stage 2 without internal redispatch or repeated unchanged semantic review

#### Scenario: External advice is not a third review entry
- **WHEN** an owner supplies applicable external Stage 1 work
- **THEN** Review records human-entry provenance and treats the packet as prior Stage 1 work rather than a separate lifecycle entry

#### Scenario: Manual review recommends a correction
- **WHEN** human-triggered review identifies a warranted correction and the request supplied no mutation authority
- **THEN** Stage 2 records impact and recommendation and stops for exact owner approval before mutation

#### Scenario: Review request also authorizes an exact bounded correction
- **WHEN** the owner's Direction separately and clearly authorizes the exact correction and qualification finds no new material effect or choice
- **THEN** Stage 2 may route that correction under the qualified lifecycle workflow without treating review authority as mutation authority

#### Scenario: Human requests review at the wrong lifecycle position
- **WHEN** the target is incomplete planning, unfinished execution, or another lifecycle-ineligible state
- **THEN** Governance returns the request to the current lifecycle owner instead of manufacturing a review target

#### Scenario: Human explicitly requests isolated review
- **WHEN** the same eligible human invocation requests isolated, fresh, or sub-agent review without supplying applicable external Stage 1 work
- **THEN** one isolated read-only Stage 1 may run without gaining mutation authority

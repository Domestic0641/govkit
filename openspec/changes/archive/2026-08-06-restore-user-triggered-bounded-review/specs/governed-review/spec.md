## MODIFIED Requirements

### Requirement: Eligible human-triggered review always runs without implied mutation authority

An owner SHALL be able to trigger review of a lifecycle-eligible roadmap,
complete plan, or completed delivery whether or not a mutation caused entry.
The owning wrapper SHALL run the applicable rigor, two stages, records, and
convergence rules and MAY produce review-owned findings, recommendations,
dispositions, and checkpoints.

Preflight SHALL record `human` provenance. Supplied Feedback or Direction SHALL
enter Stage 2 directly under its original source. Stage 1 SHALL inspect the
complete necessary target in the presiding context without calling the result
independent, unless that same invocation explicitly requests isolated, fresh,
or sub-agent review. That exception SHALL authorize exactly one isolated
read-only Stage 1 and no roadmap, plan, implementation, acceptance, or
completion mutation. Stage 1 SHALL NOT own or disposition supplied human input.

Absent separate exact mutation authority, Stage 2 SHALL stop for owner approval
before routing a correction. Lifecycle-ineligible targets SHALL return to their
current owner rather than create competing review state.

#### Scenario: Owner requests review without a preceding mutation
- **WHEN** the owner requests review of an eligible stable roadmap, complete plan, or completed delivery
- **THEN** the owning wrapper performs context-integrated review and records findings and recommendations even though no automatic mutation handoff occurred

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
- **WHEN** the same eligible human invocation requests isolated, fresh, or sub-agent review
- **THEN** one isolated read-only Stage 1 may run without gaining mutation authority

### Requirement: Preflight establishes the review baseline, mode, rigor, and packet

Before Stage 1, the owning review workflow SHALL run **Preflight — scope the
review**. Preflight SHALL record the exact target and checkpoint; entry
provenance as `automatic` or `human`; its target-specific **review baseline**
and consequential claims covered by prior isolated review; changed and
preserved coverage; bounded or isolated Stage 1 selection; rigor; semantic
profile when isolated; exact packet; limitations; and any unresolved
uncertainty.

Automatic entry SHALL require the exact frozen handoff from a completed
Roadmap Develop Authoring, Change Initiate, Change Update, or Change Execute
mutation. Human entry SHALL include eligible Feedback, Direction, comments, or
direct review invocation. Repository state, target freshness, prior commits,
review-record writes, or mutation earlier in the conversation SHALL NOT convert
human entry into automatic entry. Missing or conflicting provenance SHALL stop
for Governance requalification without dispatching an isolated reviewer.

For automatic entry, the mutation workflow SHALL return facts rather than
select review mode: its run base and working commit, exact changed paths and
direct effects, affected claims, evidence and assumptions, limitations, and
unresolved uncertainty. Preflight alone SHALL compare those facts with the
review baseline and record one proportional classification. That classification
SHALL state the evidence for scope, risk, complexity, uncertainty,
reversibility, invalidated claims, credible alternatives, and direct
provability; classify coverage as `new`, `bounded`, `effectively new`, or `unbounded`;
and select Verification, Focused, Deep, or Adversarial rigor. File count,
capability count, document length, or first-result identity SHALL NOT substitute
for this factor assessment. Stage 1 mode selection SHALL consume the recorded
classification rather than independently reclassifying the target.

Every human entry SHALL use bounded Stage 1 in the presiding context and SHALL
NOT dispatch an isolated reviewer, even when the target is a first roadmap,
first complete plan, first completed delivery, or would otherwise be
effectively new, unless that same invocation explicitly requests an isolated,
fresh, or sub-agent review. Such an explicit mode request SHALL direct isolated
read-only Stage 1 and SHALL authorize no mutation. Preflight SHALL record the
request as isolation authority and still establish the complete inspection
scope, limitations, and proportional rigor required for the target. Bounded
human entry SHALL NOT be represented as independent or reduced automatically
to a narrow review.

For automatic Roadmap or Plan Review, a `new` or `effectively new` roadmap or
complete plan SHALL use context-integrated Stage 1 when the recorded
classification selects Verification because the result is simple, low risk,
low complexity, reversible, low uncertainty, and directly provable. It SHALL
use one isolated read-only Stage 1 only when `new`/`effectively new` coverage
combines with recorded Focused, Deep, or Adversarial rigor. A later automatic
Roadmap or Plan Review SHALL use context-integrated Stage 1 unless the recorded
classification establishes effectively-new coverage and rigor above
Verification.

Automatic Change Review SHALL use one isolated read-only Stage 1 when the
recorded coverage is `new` or `effectively new` and SHALL use
context-integrated Stage 1 for a reliably `bounded` execution correction or
revision. `Unbounded` coverage SHALL stop for requalification. Roadmap, plan,
and delivery SHALL be distinct targets. Missing, stale,
conflicting, or untrusted baseline or packet facts SHALL fail closed to
requalification or, only for qualified automatic entry, isolated Stage 1.

The packet for an isolated Stage 1 SHALL contain current normative artifacts,
the diff from the prior baseline when one exists, an invalidated/preserved
claim map, material risks, and an evidence index. It SHALL exclude
conversations, superseded support records, full history, unrelated deltas, and
repeated validation output unless a reviewed claim depends on them. The
workflow SHALL validate the one-shot packet before dispatch.

One governed run SHALL dispatch at most one isolated Stage 1 for the same
target and review baseline. A finding SHALL NOT start another reviewer. Any
internal isolated-review key needed to enforce that invariant SHALL exist only
in the operational record contract and SHALL NOT be exposed as a user-facing
budget concept.

The standard SHALL define `review target`, `review baseline`, and `protected
meaning` before Stage 2 relies on them. Protected meaning SHALL mean the
settled consequential intent and constraints preserved by current approval and
recovered from the authoritative roadmap, stable complete plan, accepted
specifications, and recorded owner decisions or accepted dispositions. An
unaccepted finding or recommendation SHALL remain advisory, and delivery
evidence SHALL NOT silently redefine intent.

#### Scenario: Simple first planning result reaches review automatically
- **WHEN** a new roadmap or first complete plan enters automatically, Preflight records `new` coverage, and the proportional classification selects Verification
- **THEN** Preflight records automatic provenance, baseline, bounded mode, rigor, packet, and limitations and dispatches no reviewer

#### Scenario: Higher-rigor first planning result reaches review automatically
- **WHEN** a roadmap or complete plan enters automatically with `new` or `effectively new` coverage and the proportional classification selects Focused challenge, Deep challenge, or Adversarial premise review
- **THEN** Preflight records automatic provenance, mode, rigor, profile, packet, and limitations and starts one isolated read-only Stage 1

#### Scenario: Delivery reaches review automatically
- **WHEN** delivery enters Change Review automatically from Change Execute and Preflight records `new` or `effectively new` coverage
- **THEN** Preflight starts one isolated read-only Stage 1

#### Scenario: Bounded delivery correction reaches review automatically
- **WHEN** a correction or revision enters Change Review automatically and Preflight records `bounded` coverage
- **THEN** Preflight keeps Stage 1 context-integrated and dispatches no reviewer

#### Scenario: Human entry targets a first result
- **WHEN** eligible Feedback, Direction, comment, or direct invocation enters review for a first roadmap, first complete plan, or first completed delivery
- **THEN** Preflight records human provenance and selects bounded Stage 1 in the presiding context without dispatching a reviewer

#### Scenario: Human entry targets an effectively new result
- **WHEN** human entry concerns a target whose scope would be effectively new under automatic entry
- **THEN** Preflight keeps Stage 1 bounded, expands the inspection scope and rigor as required, and does not call the result independent

#### Scenario: Human invocation explicitly requests isolated review
- **WHEN** eligible human entry explicitly instructs the workflow to perform an isolated, fresh, or sub-agent review
- **THEN** Preflight records that instruction, dispatches one isolated read-only Stage 1, and preserves review-only authority

#### Scenario: Reliable bounded planning correction returns automatically
- **WHEN** an automatic roadmap or plan mutation return identifies every changed surface and Preflight verifies the dependent context and evidence remain reliably bounded
- **THEN** Preflight selects bounded Stage 1 and dispatches no reviewer

#### Scenario: Later automatic planning target is effectively new
- **WHEN** automatic Roadmap or Plan Review follows replacement-level reframing, interacting changes, or cumulative impact that cannot reuse prior coverage and proportional rigor exceeds Verification
- **THEN** Preflight records why prior coverage is not reusable and selects isolated Stage 1

#### Scenario: Entry provenance is unreliable
- **WHEN** the visible qualified route does not establish whether review entry is automatic or human
- **THEN** Preflight stops for Governance requalification and dispatches no isolated reviewer

#### Scenario: Reviewer finding warrants broad correction
- **WHEN** a Stage 1 finding leads to a correction that may make the target effectively new
- **THEN** the finding returns to Stage 2 and cannot itself launch a review context

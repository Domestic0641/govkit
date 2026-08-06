## MODIFIED Requirements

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
review baseline and classify the result as `bounded`, `effectively new`, or
`unbounded`. `bounded` SHALL use Stage 1 in the presiding context over changed
and dependent scope; `effectively new` SHALL use isolated Stage 1; and
`unbounded` SHALL stop for Governance requalification.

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

For automatic entry, the first review of a roadmap, complete plan, or completed
delivery SHALL use one isolated read-only Stage 1. A later automatically
entered target SHALL use isolated Stage 1 only when replacement-level
reframing, extensive interacting modifications, or cumulative changes whose
effects cannot be bounded reliably make it effectively new. Otherwise it SHALL
use bounded Stage 1 over every changed surface and directly dependent context.
Roadmap, plan, and delivery SHALL be distinct targets. Missing, stale,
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

#### Scenario: First result reaches review automatically
- **WHEN** a new roadmap, first complete plan, or first completed delivery enters review through an automatic mutation handoff
- **THEN** Preflight records automatic provenance, baseline, mode, rigor, profile, packet, and limitations and starts one isolated read-only Stage 1

#### Scenario: Human entry targets a first result
- **WHEN** eligible Feedback, Direction, comment, or direct invocation enters review for a first roadmap, first complete plan, or first completed delivery
- **THEN** Preflight records human provenance and selects bounded Stage 1 in the presiding context without dispatching a reviewer

#### Scenario: Human entry targets an effectively new result
- **WHEN** human entry concerns a target whose scope would be effectively new under automatic entry
- **THEN** Preflight keeps Stage 1 bounded, expands the inspection scope and rigor as required, and does not call the result independent

#### Scenario: Human invocation explicitly requests isolated review
- **WHEN** eligible human entry explicitly instructs the workflow to perform an isolated, fresh, or sub-agent review
- **THEN** Preflight records that instruction, dispatches one isolated read-only Stage 1, and preserves review-only authority

#### Scenario: Reliable bounded correction returns automatically
- **WHEN** an automatic mutation return identifies every changed surface and Preflight verifies the dependent context and evidence remain reliably bounded
- **THEN** Preflight selects bounded Stage 1 and dispatches no reviewer

#### Scenario: Later automatic target is effectively new
- **WHEN** automatic entry follows replacement-level reframing, interacting changes, or cumulative impact that cannot be bounded against the prior baseline
- **THEN** Preflight records why prior coverage is not reusable and selects isolated Stage 1

#### Scenario: Entry provenance is unreliable
- **WHEN** the visible qualified route does not establish whether review entry is automatic or human
- **THEN** Preflight stops for Governance requalification and dispatches no isolated reviewer

#### Scenario: Reviewer finding warrants broad correction
- **WHEN** a Stage 1 finding leads to a correction that may make the target effectively new
- **THEN** the finding returns to Stage 2 and cannot itself launch a review context

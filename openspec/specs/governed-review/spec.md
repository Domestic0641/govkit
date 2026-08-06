# governed-review Specification

## Purpose
TBD - created by archiving change unify-governed-review. Update Purpose after archive.
## Requirements
### Requirement: Every governed result mutation enters review automatically

Every governed result mutation SHALL enter its owning review process
automatically after Roadmap Develop, Change Initiate, Change Update, or Change Execute completes it
before the roadmap, complete plan, or completed delivery is represented as
stable. Roadmap Develop SHALL own roadmap review internally, Plan Review SHALL
own complete-plan review, and Change Review SHALL own completed-delivery
review.

Review-owned record writes and working-commit amendments SHALL NOT trigger review unless they
change evidence supporting a reviewed claim. Repository state alone SHALL NOT
activate a review workflow.

Automatic mutation return and eligible human Feedback, Direction, comments,
or review requests SHALL be the two explicit entry paths. The owning Roadmap
Develop Review, Plan Review, or Change Review SHALL state its human-input entry
in its eligibility or opening contract and send the input directly to Stage 2
under its original source and qualified authority.

#### Scenario: New roadmap is written
- **WHEN** Roadmap Develop checkpoints an owner-approved new roadmap
- **THEN** Roadmap Develop automatically reviews that roadmap before representing it as stable

#### Scenario: First complete plan is frozen
- **WHEN** Change Initiate checkpoints the first complete Apply-ready plan
- **THEN** it automatically hands the result to Plan Review before execution readiness

#### Scenario: Complete plan is updated
- **WHEN** Change Update checkpoints an authorized complete-plan correction
- **THEN** it automatically hands the factual changed-surface and evidence packet to Plan Review Preflight

#### Scenario: Delivery mutation completes
- **WHEN** Change Execute checkpoints first delivery or a later correction
- **THEN** it automatically hands the factual changed-surface and evidence packet to Change Review Preflight

#### Scenario: Review record changes
- **WHEN** a review workflow writes only its record or checkpoint without changing reviewed evidence
- **THEN** the write does not recursively trigger another review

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

#### Scenario: First result reaches review
- **WHEN** a new roadmap, first complete plan, or first completed delivery enters review
- **THEN** Preflight records its baseline, mode, rigor, profile, packet, and limitations and starts one isolated read-only Stage 1

#### Scenario: Reliable bounded correction returns
- **WHEN** a mutation's factual return identifies every changed surface and Preflight verifies the dependent context and evidence remain reliably bounded
- **THEN** Preflight selects bounded Stage 1 and dispatches no reviewer

#### Scenario: Later target is effectively new
- **WHEN** replacement-level reframing, interacting changes, or cumulative impact cannot be bounded against the prior baseline
- **THEN** Preflight records why prior coverage is not reusable and selects isolated Stage 1

### Requirement: Isolated review roles use one harness-extensible profile interface

Every applicable workflow SHALL select a stable semantic profile from one
declarative configuration surface when it runs isolated lifecycle Stage 1 or
when a separate documentation workflow launches a fresh reader, rather than embed a harness-specific
model or reasoning selector. The common profile contract SHALL define role,
purpose, minimum
capability, isolation and context-inheritance rule, role-scoped write and mutation
boundary, packet boundary, escalation conditions, fallback, and the requested-
versus-actual configuration record.

The initial configuration SHALL define `stage-1-reviewer` and the neutral
`fresh-reader` mapping. The latter SHALL NOT make documentation fresh reading a
lifecycle review stage. Harness mappings SHALL be additive so a future Pi Agent or
other harness mapping can resolve the same semantic profiles without changing
review mode, rigor, workflow authority, packets, or disposition behavior. This
change SHALL provide and claim support only for a Codex mapping.
The `stage-1-reviewer` permission identifier SHALL remain exactly `read-only`
across configuration, validation, and consumers. Its meaning forbids reviewed-
result, review-record, disposition, route, and checkpoint writes.

When a host cannot honor a requested model or reasoning selector, the workflow
SHALL choose the best suitable available isolated agent that meets the role's
minimum capability when possible, SHALL NOT misrepresent the effective
configuration, and SHALL record the requested and actual settings when known,
fallback, limitation, and any material effect on confidence. Profile selection
SHALL NOT grant mutation authority.

#### Scenario: Independent review launches in Codex
- **WHEN** a fresh roadmap, plan, or delivery review requires an isolated context
- **THEN** the owning workflow selects `stage-1-reviewer` and resolves its model and reasoning through the Codex mapping

#### Scenario: Profile permission is validated
- **WHEN** configuration and review consumers are checked
- **THEN** they use the exact `read-only` identifier and preserve its advisory boundary

#### Scenario: Separate fresh-reader work launches in Codex
- **WHEN** documentation work requires a context-isolated fresh-reader observation
- **THEN** the owning documentation or execution workflow selects `fresh-reader` through the same configuration interface while retaining the documentation-owned task, packet, timing, and disposition outside lifecycle review

#### Scenario: Requested selector is unavailable
- **WHEN** the host cannot provide the mapped model or reasoning setting
- **THEN** the workflow uses the best suitable isolated fallback, records requested and actual configuration when known, and discloses the limitation

#### Scenario: Another harness is configured later
- **WHEN** a maintainer adds a valid Pi Agent or other harness mapping for both semantic profiles
- **THEN** workflows can use that mapping without changing their review, authority, packet, or disposition contracts

#### Scenario: Harness has no mapping
- **WHEN** a workflow requires an isolated profile in a harness with no valid mapping
- **THEN** it uses the explicit fallback or manual fresh-task route and does not claim native support for that harness

### Requirement: Roadmap and Plan Review rigor is proportional in every mode

Every Roadmap and Plan Review SHALL record a rigor assessment based on scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and the potential
value of credible alternative approaches. It SHALL select Verification,
Focused challenge, Deep challenge, or Adversarial premise review without using
file count, task count, or context independence alone as the determinant.

Deep challenge and Adversarial premise review SHALL compose
`openspec-explore` as a read-only Stage 1 probe
of premises, counterexamples, alternatives, and trade-offs. That composition
SHALL NOT create artifacts, implement work, auto-capture ideas, receive the
authoring conversation or private reasoning, disposition findings, or mutate
the plan.

#### Scenario: Bounded correction has low residual risk
- **WHEN** a later plan correction is narrow, reversible, directly provable, and has no credible alternative with material value
- **THEN** bounded Plan Review may select Verification and records why that rigor is sufficient

#### Scenario: First plan has several credible approaches
- **WHEN** a first plan has material alternative approaches or premise uncertainty
- **THEN** Plan Review selects deep or adversarial rigor independently of the mandatory isolated mode

#### Scenario: Higher-intensity review explores alternatives
- **WHEN** Roadmap or Plan Review selects Deep challenge or Adversarial premise review
- **THEN** it uses read-only OpenSpec Explore and receives only evidence and alternatives back into Stage 1

### Requirement: Roadmap, Plan, and Change Review use symmetric two-stage finding handling

Roadmap Develop review mode, Plan Review, and Change Review SHALL each use two
explicit stages after Preflight. **Stage 1 — inspect and challenge** SHALL
inspect the scoped target and primary evidence; verify the claimed mutation or
result actually occurred; inspect completeness, correctness, omissions,
inaccuracies, unintended effects, unfinished work, unnecessary complexity,
redundancy, clarity, maintainability, compliance with project and kit
instructions, standards, and documentation, fidelity to underlying human
intent without over-literal or over-broad substitution, and governance
integrity including authority, scope, evidence, checkpoint, dependency, route,
and acceptance gaps; challenge assumptions, alternatives, risks, and affected
claims; and return only material findings and
limitations with a stable label, source, claim, evidence, confidence or
limitation, smallest remedy, and affected surface. Plan Review SHALL obtain
agent findings through its proportional review process. Change Review SHALL
explicitly compose upstream `openspec-verify-change`. Only an isolated Stage 1
SHALL run outside the presiding context.

Preflight SHALL preserve eligible human Feedback and qualified Direction and
send it directly to **Stage 2 — assess, decide, and route**. Stage 2 SHALL
preserve source and SHALL NOT collapse Feedback into Direction. For every human
or Stage 1 item it SHALL state the concern or alternative; verify the claim;
identify what the response would change and every requirement, behavior,
dependency, proof, or risk affected directly; recover relevant approved
decisions, evidence, rationale, assumptions, constraints, and rejected paths;
inspect current delivery evidence when relevant; classify `no change`, `local
correction`, `plan correction`, `strategic correction`, or `separate outcome`;
record `accept`, `reject`, `defer`, or `pending owner decision`; form one
governing response; determine available authority and any owner decision; and
produce the exact affected-surface set and lifecycle route.

For every accepted response that could change complete-plan or roadmap
meaning, Stage 2 SHALL also classify roadmap impact as `no roadmap change`,
`current-item roadmap update`, or `strategic roadmap change` and include that
result, its evidence, authority, exact roadmap paths, and route in the
governing recommendation.

`no change` SHALL record the reason and perform no mutation. `local
correction` SHALL route the exact same-owner mutation. `plan correction` SHALL
route Change Update and Plan Review. `strategic correction` SHALL route
Roadmap Develop. `separate outcome` SHALL route a distinct change or roadmap
item rather than expanding the reviewed target.

`no roadmap change` SHALL require no canonical roadmap edit. An explicitly
authorized `current-item roadmap update` MAY travel through Change Update only
when the correction packet names the existing roadmap path and proves that the
objective, outcome, sequence, dependencies, boundaries, status, and later
items remain unchanged; Plan Review SHALL verify the roadmap and plan together.
A `strategic roadmap change` identified by Plan or Change Review for the active
change SHALL route through Roadmap Develop, Change Update, Plan Review, Change
Execute, and Change Review in that order. Because a material roadmap-and-plan
correction necessarily changes the execution surface, the route SHALL NOT
bypass Change Execute. If execution authority is unavailable, it SHALL stop
before Change Execute.

Change Boundaries SHALL own only whether a proposed correction remains within
the current change, requires roadmap work, or has become a separate outcome.
Review Preflight SHALL own review-scope classification and Stage 1 selection.
Operations SHALL contain the detailed Git checkpoint procedure.

Stage 1 SHALL inspect existing evidence and identify gaps. Stage 2 SHALL decide
each gap's consequence, owner, invalidation, and route. Whole-plan review SHALL
assess every planned Automated Evidence and Human Acceptance label; bounded
review SHALL assess only affected labels. Plan Review SHALL explain later proof
and owner obligations without marking either passed. Change Review SHALL verify
actual results and present remaining Human Acceptance only after stable Stage
2.

Impact assessment and recommendation SHALL inform authority qualification but
SHALL NOT themselves grant authority. Stage 2 SHALL route a stable result,
bounded correction, exact owner decision, missing authority, or lifecycle
requalification only after this method is complete.

#### Scenario: Human and agent findings concern the same defect
- **WHEN** Stage 2 receives human Feedback and a Stage 1 finding about the same surface
- **THEN** the wrapper preserves both sources and may record one evidence-backed disposition without treating either source as mutation authority

#### Scenario: Verify Change reports an implementation defect
- **WHEN** Change Review Stage 1 receives an upstream verification finding
- **THEN** it preserves that agent source and Stage 2 dispositions it with any human or review-workflow input

#### Scenario: Qualified human Direction is supplied
- **WHEN** Stage 2 receives Direction that exactly authorizes one correction
- **THEN** Stage 2 still verifies scope, protected meaning, consequences, and safety before routing mutation

#### Scenario: Finding is rejected after impact assessment
- **WHEN** verified evidence shows a received finding is incorrect, already satisfied, or would harm protected meaning
- **THEN** Stage 2 records `reject`, the evidence and recommendation, and no mutation

#### Scenario: Finding requires a material plan change
- **WHEN** impact assessment shows that the proposed correction changes a settled consequential plan element
- **THEN** Stage 2 records the complete affected-surface set and routes Change Update only after the exact authority is qualified

#### Scenario: Review has no material item
- **WHEN** Stage 1 returns no material finding and no supplied human item requires disposition or correction
- **THEN** the review owner skips the Stage 2 item loop, records any supplied nonblocking input, completes scoped validation and applicable evidence or acceptance-readiness checks, and returns the stable result

### Requirement: Bounded corrections may use existing presiding-workflow authority

A review finding SHALL remain advisory and SHALL NOT itself grant authority.
Stage 2 MAY automatically route a warranted bounded correction through Change
Update or Change Execute only when the correction preserves protected meaning,
falls within exact scope, paths, permissions, external and destructive
effects, risk, and acceptance consequences already qualified for the
presiding workflow, leaves no consequential human choice, and will return for
review.

If those conditions do not hold, the wrapper SHALL stop for the exact missing
authority, human decision, strategic route, or independent outcome. Isolated
Stage 1 SHALL remain read-only. Stage 2 MAY write only review
records and checkpoint them through the operations standard while remaining
read-only for reviewed meaning and delivery. A mutation workflow SHALL check
its own work and return facts, while Preflight selects Stage 1 and Stage 2
decides whether the corrected target is stable.

#### Scenario: Review finds a bounded accuracy defect
- **WHEN** Stage 2 verifies an error whose exact correction preserves the authorized plan and remains within presiding-workflow authority
- **THEN** it routes the owning mutation workflow automatically and sends the returned factual packet through Preflight before deciding stability

#### Scenario: Review proposes a materially different approach
- **WHEN** a correction would change protected intent, architecture, risk, external effect, or another consequential decision outside existing authority
- **THEN** Stage 2 stops with an impact assessment, recommendation, and exact authority or human decision required

#### Scenario: Agent finding suggests a fix
- **WHEN** the review workflow records a suggested remedy
- **THEN** Stage 2 treats the remedy as advice and relies only on separately qualified authority before routing mutation

### Requirement: Mutation returns provide facts for Preflight and convergence

The owning mutation workflow SHALL return the governed-workflow-run base and
current unpublished working commit after a reviewed plan or delivery is mutated, including the
changed surfaces, directly affected context, invalidated and preserved review
claims, affected evidence and assumptions, limitations, and unresolved
uncertainty. It SHALL NOT select review mode.

Preflight SHALL verify those facts against Git, durable records, and the
review baseline and classify the return as bounded, effectively new, or
unbounded before selecting Stage 1.
It SHALL review every changed surface and repeat earlier proof only when the
change alters evidence or assumptions that proof relied on. Merely recording
an already-decided disposition SHALL NOT reopen the reviewed claim.
It SHALL complete Stage 1 before mutation, disposition all findings into one
consolidated correction batch, and the presiding review owner SHALL perform the
bounded recheck without a reviewer. It MAY permit one further batch only for a defect newly introduced or
newly exposed by the first batch. Another blocking cycle SHALL stop for one
exact owner decision, authority gap, requalification, or new-session review.

#### Scenario: Preflight classifies a bounded return
- **WHEN** Update or Execute returns complete facts whose effects remain reliably bounded against the review baseline
- **THEN** Preflight records `bounded` before limiting Stage 1 to changed and directly affected context

#### Scenario: Mutation cannot bound its consequences
- **WHEN** the return records unresolved or unbounded impact
- **THEN** the review owner refuses a bounded pass and routes requalification

#### Scenario: Bounded recheck finds another defect
- **WHEN** the first bounded recheck finds a defect newly introduced or exposed by the consolidated batch
- **THEN** Stage 2 may route one follow-up batch and SHALL stop if another blocking cycle remains

### Requirement: One governed workflow run finalizes one durable commit

One lifecycle mutation owner SHALL own each roadmap, plan, or delivery
**governed workflow run**. A run begins with an owner invocation or automatic
handoff, includes the mutation, required review, and same-owner authorized
corrections, and ends at a stable result, qualified stop, or cross-owner
handoff. The run SHALL finalize one durable commit containing its initial
mutation, review records, consolidated correction batch, bounded recheck, and
any permitted newly introduced-defect follow-up.

The operations-and-handoffs standard SHALL exclusively own reusable staging,
working-commit, amendment-safety, publication/dependency, validation, and
finalization mechanics. Each lifecycle workflow SHALL supply only its exact
path set, evidence dependencies, prefix, message, handoff, and stop conditions.
Missing required operational evidence SHALL fail closed.

A cross-owner mutation handoff or qualified stop SHALL finalize the current
run. The next mutation owner or a later qualified response SHALL open a linked
successor run from the finalized commit and SHALL NOT reopen or amend the
predecessor. The presiding main-agent context MAY bounded-review a linked
successor covered by the same reliable review baseline without dispatching an isolated
reviewer.

#### Scenario: Isolated Stage 1 returns findings
- **WHEN** isolated Stage 1 returns one labeled advisory packet
- **THEN** that invocation ends and Stage 2 dispositions and routes the result

#### Scenario: Review record changes during an active run
- **WHEN** the unpublished working commit is scope-clean and remains dependency-free `HEAD`
- **THEN** Stage 2 follows Operations to amend the review record into that commit rather than creating a record-only commit

#### Scenario: Working commit cannot be amended safely
- **WHEN** the working commit is published, is not `HEAD`, has a dependent commit, contains unrelated paths, or has an unreliable base
- **THEN** the workflow stops with the exact boundary and does not rewrite history

#### Scenario: Correction crosses lifecycle owners
- **WHEN** Change Review routes a roadmap or plan correction before delivery resumes
- **THEN** it finalizes the current delivery run and links separate roadmap, plan, and successor-delivery run commits in dependency order

#### Scenario: Owner responds after a finalized stop
- **WHEN** a qualified owner response permits work after a run finalized at a stop
- **THEN** the applicable mutation owner opens a linked successor run without amending the stopped commit

### Requirement: Plan and Change Review have lifecycle-specific acceptance responsibilities

Plan Review SHALL assess the planned Automated Evidence and Human Acceptance
obligations for completeness, proportionality, feasibility, stable labels,
claims, expected results, timing, and coverage of material risk. Before it
returns a stable plan, it SHALL summarize those later obligations for the
owner and invite feedback or a request for more detail. It SHALL NOT record a
pre-delivery response as acceptance or satisfy an acceptance gate.

For a whole delivery, Change Review Stage 1 SHALL independently verify the
actual results for every Automated Evidence label; for a bounded delivery it
SHALL verify only affected labels. It SHALL send any proof gap through Stage 2. After
Stage 2 is stable, Change Review SHALL determine acceptance readiness, present
every remaining Human Acceptance label with relevant evidence, expected
result, and safe alternatives, and accept a combined owner response or guide
the owner item by item. It SHALL NOT infer acceptance.

#### Scenario: Plan Review reaches an acceptance preview
- **WHEN** the plan otherwise passes review
- **THEN** Plan Review summarizes what execution must prove automatically and what the owner will later observe or decide and invites questions or feedback

#### Scenario: Owner questions a planned acceptance gate
- **WHEN** the owner provides feedback on the Plan Review acceptance preview
- **THEN** the input enters Stage 2 directly and any material plan correction returns through Change Update and Plan Review

#### Scenario: Delivery review reaches acceptance readiness
- **WHEN** Change Review Stage 1 has verified Automated Evidence and Stage 2 has no blocking item
- **THEN** Change Review presents and resolves only the remaining Human Acceptance obligations

#### Scenario: Pre-delivery owner agreement is available
- **WHEN** the owner agrees during Plan Review that the proposed acceptance gates are appropriate
- **THEN** Plan Review records feedback or plan readiness but does not record any Human Acceptance result

### Requirement: Stops re-enter authority qualification before mutation

A later owner response SHALL re-enter Stage 2 assessment or Governance authority
qualification after a review workflow stops for authority, correction, or owner judgment
qualification before mutation. Exact approval or decision SHALL re-enter
authority qualification; changed Direction, decline, or deferral SHALL
re-enter assessment; unresolved input SHALL remain stopped.

#### Scenario: Owner approves the recommended correction
- **WHEN** the owner supplies exact approval after a review stop
- **THEN** Governance rechecks target, scope, authority, and effects before the mutation workflow acts

#### Scenario: Owner changes direction
- **WHEN** the owner responds with a materially changed result
- **THEN** the input returns to assessment and lifecycle routing rather than jumping directly to mutation

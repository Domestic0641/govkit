## ADDED Requirements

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

#### Scenario: New roadmap is written
- **WHEN** Roadmap Develop checkpoints an owner-approved new roadmap
- **THEN** Roadmap Develop automatically reviews that roadmap before representing it as stable

#### Scenario: First complete plan is frozen
- **WHEN** Change Initiate checkpoints the first complete Apply-ready plan
- **THEN** it automatically hands the result to Plan Review before execution readiness

#### Scenario: Complete plan is updated
- **WHEN** Change Update checkpoints an authorized complete-plan correction
- **THEN** it automatically hands the result to Plan Review with its correction identity

#### Scenario: Delivery mutation completes
- **WHEN** Change Execute checkpoints first delivery or a later correction
- **THEN** it automatically hands the result to Change Review with its impact identity

#### Scenario: Review record changes
- **WHEN** a review workflow writes only its record or checkpoint without changing reviewed evidence
- **THEN** the write does not recursively trigger another review

### Requirement: Eligible human-triggered review always runs without implied mutation authority

An owner SHALL be able to manually trigger review of a lifecycle-eligible roadmap,
complete plan, or completed delivery whether or not a mutation caused the
entry. The owning Roadmap Develop, Plan Review, or Change Review wrapper SHALL
run the request through its applicable mode, rigor, two stages, records, and
convergence rules and MAY generate review-owned findings, recommendations,
dispositions, and checkpoints.

The review request by itself SHALL authorize no roadmap, planning,
implementation, acceptance, or completion mutation. Unless the same Direction
separately authorizes an exact correction or the presiding workflow already
has qualified authority, Stage 2 SHALL stop for human approval before routing
any recommended correction. Lifecycle-ineligible targets SHALL return to their
current owner rather than create competing review state.

#### Scenario: Owner requests review without a preceding mutation
- **WHEN** the owner requests review of an eligible stable roadmap, complete plan, or completed delivery
- **THEN** the owning wrapper performs review and records findings and recommendations even though no automatic mutation handoff occurred

#### Scenario: Manual review recommends a correction
- **WHEN** a manually triggered review identifies a warranted correction and the request supplied no mutation authority
- **THEN** Stage 2 records impact and recommendation and stops for exact owner approval before mutation

#### Scenario: Review request also authorizes an exact bounded correction
- **WHEN** the owner's Direction separately and clearly authorizes the exact correction and qualification finds no new material effect or choice
- **THEN** Stage 2 may route the mutation under that authority and requires review of the returned result

#### Scenario: Human requests review at the wrong lifecycle position
- **WHEN** the target is not an eligible roadmap, complete pre-execution plan, or completed delivery
- **THEN** Governance returns it to the current lifecycle owner without suppressing the request or creating a competing review workflow

### Requirement: Shared-context pre-flight selects isolated or bounded Stage 1

A review workflow SHALL remain in the source mutation workflow's shared context
window. Before Stage 1 it SHALL reconstruct a review-scope packet and decide
whether Stage 1 is isolated or bounded. A new roadmap, first complete plan,
first completed delivery, or later review version that invalidates a relied-upon
independent judgment SHALL use one context-isolated read-only Stage 1. A later
mutation MAY use bounded shared-context Stage 1 only when its scope packet
reliably identifies the changed surfaces, directly affected context,
implemented findings or tasks, invalidated and preserved claims, and limits.
Missing, stale, conflicting, or untrusted packet facts SHALL fail closed to
requalification or isolated Stage 1 rather than silently select bounded review.

A **review version** is a roadmap, plan, or delivery state whose consequential
meaning may rely on one independent judgment. Any change to protected meaning
that invalidates a relied-upon claim creates a new review version; enumerated
examples are guidance, not an exhaustive boundary. File count, wording,
formatting, and record placement alone SHALL NOT create a new review version.
The workflow SHALL record a fresh-budget key containing top-level session,
lifecycle owner, target, and review version; roadmap, plan, and delivery SHALL
be distinct targets. A finding SHALL NOT directly start another review context.

The isolated Stage 1 invocation SHALL be terminal after returning its labeled
advisory packet. It SHALL be read-only, SHALL NOT write review records or
checkpoints, and SHALL NOT be resumed or followed up. Shared-main-context Stage
2 SHALL assess and disposition every supplied item or finding, own review
records and checkpoint writes, route corrections, and perform bounded rechecks.

#### Scenario: First result reaches review
- **WHEN** a new roadmap, first complete plan, or first completed delivery enters review
- **THEN** shared-context pre-flight starts one isolated read-only Stage 1 and retains Stage 2 and record ownership in the presiding main context

#### Scenario: Reliable bounded correction returns
- **WHEN** a mutation returns exact changed and directly affected surfaces that preserve protected meaning and remain reliably bounded
- **THEN** shared-context pre-flight selects bounded Stage 1 and dispatches no reviewer

#### Scenario: Correction creates a new review version
- **WHEN** an authorized mutation changes protected meaning enough to invalidate a relied-upon independent judgment
- **THEN** the next review pre-flight classifies that state as a new review version and selects isolated Stage 1

#### Scenario: Reviewer finding warrants broad correction
- **WHEN** a review-workflow finding leads to a correction that may substantively recreate the result
- **THEN** the finding returns to Stage 2 and cannot itself launch a review context

### Requirement: Isolated review roles use one harness-extensible profile interface

Every applicable workflow SHALL select a stable semantic profile from one
declarative configuration surface when it enters fresh lifecycle review or
launches a documentation fresh reader rather than embed a harness-specific
model or reasoning selector. The common profile contract SHALL define role,
purpose, minimum
capability, isolation and context-inheritance rule, role-scoped write and mutation
boundary, packet boundary, escalation conditions, fallback, and the requested-
versus-actual configuration record.

The initial configuration SHALL define `stage-1-reviewer` and
`fresh-reader`. Harness mappings SHALL be additive so a future Pi Agent or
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

#### Scenario: Fresh reader launches in Codex
- **WHEN** documentation work requires a context-isolated fresh-reader observation
- **THEN** the owning workflow selects `fresh-reader` through the same configuration interface while retaining the documentation-owned reader task and packet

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

#### Scenario: Fresh plan has several credible approaches
- **WHEN** a first plan has material alternative approaches or premise uncertainty
- **THEN** fresh Plan Review selects deep or adversarial rigor independently of the mandatory fresh mode

#### Scenario: Higher-intensity review explores alternatives
- **WHEN** Roadmap or Plan Review selects Deep challenge or Adversarial premise review
- **THEN** it uses read-only OpenSpec Explore and receives only evidence and alternatives back into Stage 1

### Requirement: Roadmap, Plan, and Change Review use symmetric two-stage finding handling

Roadmap Develop review mode, Plan Review, and Change Review SHALL each use two
explicit stages after shared-context pre-flight. Stage 1
SHALL receive human review input and review-workflow findings, preserve a stable
label, source, claim, evidence, confidence or limitation, suggested remedy,
and affected surface, and SHALL NOT collapse Feedback into Direction. Plan
Review SHALL obtain agent findings through its proportional review process.
Change Review SHALL compose upstream `openspec-verify-change`. When pre-flight
selects fresh review, only Stage 1 SHALL run in the isolated read-only context.

Stage 2 SHALL perform the shared impact assessment before disposition. For
every item it SHALL state the concern or alternative; verify the claim;
identify affected approved decisions; recover relevant evidence, rationale,
assumptions, constraints, and rejected paths; inspect current delivery evidence
when relevant; trace the changed and directly affected requirements, behavior,
architecture, implementation, documentation, dependencies, operations,
security, migration, failure, recovery, rollback, validation, evidence,
acceptance, roadmap, overlap, and risk surfaces; classify no change, bounded
correction, material plan change, strategic change, or independent outcome;
record `accept`, `reject`, `defer`, or `pending owner decision`; form one
governing recommendation; determine available authority and any owner
decision; and produce the exact affected-surface set and lifecycle route.

Impact assessment and recommendation SHALL inform authority qualification but
SHALL NOT themselves grant authority. Stage 2 SHALL route a stable result,
bounded correction, exact owner decision, missing authority, or lifecycle
requalification only after this method is complete.

#### Scenario: Human and agent findings concern the same defect
- **WHEN** Stage 1 receives human Feedback and an agent finding about the same surface
- **THEN** the wrapper preserves both sources and may record one evidence-backed disposition without treating either source as mutation authority

#### Scenario: Verify Change reports an implementation defect
- **WHEN** Change Review Stage 1 receives an upstream verification finding
- **THEN** it preserves that agent source and Stage 2 dispositions it with any human or review-workflow input

#### Scenario: Qualified human Direction is supplied
- **WHEN** Stage 1 receives Direction that exactly authorizes one correction
- **THEN** Stage 2 still verifies scope, protected meaning, consequences, and safety before routing mutation

#### Scenario: Finding is rejected after impact assessment
- **WHEN** verified evidence shows a received finding is incorrect, already satisfied, or would harm protected meaning
- **THEN** Stage 2 records `reject`, the evidence and recommendation, and no mutation

#### Scenario: Finding requires a material plan change
- **WHEN** impact assessment shows that the proposed correction changes a settled consequential plan element
- **THEN** Stage 2 records the complete affected-surface set and routes Change Update only after the exact authority is qualified

#### Scenario: Stage 1 produces no actionable finding
- **WHEN** Stage 1 returns no item requiring disposition or correction
- **THEN** shared-context Stage 2 records any supplied nonblocking items, completes scoped validation and applicable evidence or acceptance checks, and returns the stable result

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
Stage 1 SHALL remain read-only. Shared-context Stage 2 MAY write only review
records and checkpoint them through the operations standard while remaining
read-only for reviewed meaning and delivery. Mutation workflows SHALL NOT
certify their own corrections.

#### Scenario: Review finds a bounded accuracy defect
- **WHEN** Stage 2 verifies an error whose exact correction preserves the authorized plan and remains within presiding-workflow authority
- **THEN** it routes the owning mutation workflow automatically and reviews the returned correction identity

#### Scenario: Review proposes a materially different approach
- **WHEN** a correction would change protected intent, architecture, risk, external effect, or another consequential decision outside existing authority
- **THEN** Stage 2 stops with an impact assessment, recommendation, and exact authority or human decision required

#### Scenario: Agent finding suggests a fix
- **WHEN** the review workflow records a suggested remedy
- **THEN** Stage 2 treats the remedy as advice and relies only on separately qualified authority before routing mutation

### Requirement: Mutation returns identify impact and convergence

The owning mutation workflow SHALL return the governed-workflow-run base and
current unpublished working commit after a reviewed plan or delivery is mutated, including the
changed surfaces, directly affected context, invalidated and preserved review
claims, limitations, unresolved uncertainty, and one justified identity:
`bounded run continuation`, `new review version requires isolated Stage 1`, or
`unbounded - requalification required`.

The review owner SHALL verify that identity against Git and durable records.
It SHALL complete Stage 1 before mutation, disposition all findings into one
  consolidated correction batch, and the presiding main-agent context SHALL
  perform the bounded recheck without a reviewer. It MAY permit one further batch only for a defect newly introduced or
newly exposed by the first batch. Another blocking cycle SHALL stop for one
exact owner decision, authority gap, requalification, or new-session review.

#### Scenario: Mutation claims a bounded continuation
- **WHEN** Update or Execute returns `bounded run continuation`
- **THEN** the review owner verifies the boundary before limiting review to changed and directly affected context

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
successor for the same reliable review version without dispatching an isolated
reviewer.

#### Scenario: Isolated Stage 1 returns findings
- **WHEN** isolated Stage 1 returns one labeled advisory packet
- **THEN** that invocation ends and shared-context Stage 2 dispositions and routes the result

#### Scenario: Review record changes during an active run
- **WHEN** the unpublished working commit is scope-clean and remains dependency-free `HEAD`
- **THEN** shared-context Stage 2 follows Operations to amend the review record into that commit rather than creating a record-only commit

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

Change Review Stage 1 SHALL independently verify the actual results for every
Automated Evidence label and SHALL send any proof gap through Stage 2. After
Stage 2 is stable, Change Review SHALL determine acceptance readiness, present
every remaining Human Acceptance label with relevant evidence, expected
result, and safe alternatives, and accept a combined owner response or guide
the owner item by item. It SHALL NOT infer acceptance.

#### Scenario: Plan Review reaches an acceptance preview
- **WHEN** the plan otherwise passes review
- **THEN** Plan Review summarizes what execution must prove automatically and what the owner will later observe or decide and invites questions or feedback

#### Scenario: Owner questions a planned acceptance gate
- **WHEN** the owner provides feedback on the Plan Review acceptance preview
- **THEN** the input re-enters Stage 1 and Stage 2 and any material plan correction returns through Change Update and Plan Review

#### Scenario: Delivery review reaches acceptance readiness
- **WHEN** Change Review Stage 1 has verified Automated Evidence and Stage 2 has no blocking item
- **THEN** Change Review presents and resolves only the remaining Human Acceptance obligations

#### Scenario: Pre-delivery owner agreement is available
- **WHEN** the owner agrees during Plan Review that the proposed acceptance gates are appropriate
- **THEN** Plan Review records feedback or plan readiness but does not record any Human Acceptance result

### Requirement: Stops re-enter authority qualification before mutation

A later owner response SHALL re-enter shared assessment or Governance authority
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

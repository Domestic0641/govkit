# governed-review Specification

## Purpose
Define the shared review, protected-planning confirmation, reviewer isolation, finding disposition and checkpoint contracts used by OSGK's roadmap, plan and change lifecycles, including supported external advisory and Pi review routes.

## Requirements

### Requirement: Every governed result mutation enters review automatically
Every governed result mutation SHALL enter its owning review process
automatically after Roadmap Develop, Change Initiate, Change Update, or Change
Execute completes it before the roadmap, complete plan, or completed delivery
is represented as stable. Roadmap Develop SHALL own roadmap review internally,
Plan Review SHALL own complete-plan review, and Change Review SHALL own
completed-delivery review.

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

### Requirement: Preflight establishes the review baseline, mode, rigor, and packet
Before Stage 1, the owning review workflow SHALL run **Preflight — scope the
review**. Preflight SHALL record the exact target and checkpoint; entry
provenance as `automatic` or `human`; its target-specific **review baseline**
and consequential claims covered by prior isolated review; changed and
preserved coverage; context-integrated or isolated Stage 1 selection; rigor;
semantic profile when isolated; exact packet; limitations; and any unresolved
uncertainty.

#### Scenario: Complete delivery reaches Change Review

- **WHEN** a complete or effectively new delivery reaches Change Review
- **THEN** preflight freezes the reviewer packet and routes Stage 1 to one
  isolated reviewer under the shared isolated-review rules

#### Scenario: Simple verification plan reaches Plan Review

- **WHEN** a complete plan qualifies for context-integrated verification under
  the accepted Plan Review rigor rules
- **THEN** preflight records `new` coverage and runs Stage 1 in the
  presiding context

#### Scenario: Correction is exactly bounded

- **WHEN** a reviewed result returns with an exact correction scope and a
  reliable retained baseline
- **THEN** Stage 1 rechecks only that scope in the presiding workflow context
  and does not dispatch an isolated reviewer

#### Scenario: Owner requests independence for a bounded review

- **WHEN** the owner asks the active bounded-review session to use an
  independent reviewer
- **THEN** the workflow does not dispatch one and explains that the owner can
  open a fresh session and invoke the eligible review workflow there

#### Scenario: Owner invokes review in a fresh session

- **WHEN** the owner opens a fresh session and invokes an eligible review for
  an existing bounded correction
- **THEN** that session qualifies coverage separately and performs
  context-integrated Stage 1 in its own presiding context without dispatch

#### Scenario: Bounded coverage is unreliable

- **WHEN** the correction scope or retained prior baseline cannot be established
  reliably
- **THEN** the workflow stops or requalifies the pass as `new` or `effectively
  new` rather than
  using isolated review as a bounded-review escape hatch

#### Scenario: Simple first planning result reaches review automatically

- **WHEN** a first Roadmap or Plan result is automatically handed off and the
  accepted rigor rule classifies it as verification-dominant
- **THEN** Stage 1 runs context-integrated with `new` coverage recorded

#### Scenario: Higher-rigor first planning result reaches review automatically

- **WHEN** a first Roadmap or Plan result is automatically handed off and its
  rigor requires independent judgment
- **THEN** Stage 1 uses one isolated reviewer

#### Scenario: Delivery reaches review automatically

- **WHEN** Change Execute automatically hands off a complete first delivery
- **THEN** Change Review uses one isolated Stage 1 reviewer

#### Scenario: Bounded delivery correction reaches review automatically

- **WHEN** a reliable bounded delivery correction returns automatically
- **THEN** Stage 1 remains context-integrated and rechecks only the correction

#### Scenario: Human entry targets a first result

- **WHEN** a human directly invokes review for an existing first result
- **THEN** coverage remains `new` while Stage 1 runs in that presiding context

#### Scenario: Human entry targets an effectively new result

- **WHEN** a human directly invokes review for an existing effectively new
  result
- **THEN** coverage remains `effectively new` while Stage 1 runs in that
  presiding context; unreliable provenance stops

#### Scenario: Human invocation explicitly requests isolated review

- **WHEN** a human asks the active bounded-review session to isolate Stage 1
- **THEN** it refuses internal dispatch and explains the manual fresh-session
  route

#### Scenario: Reliable bounded planning correction returns automatically

- **WHEN** a reliable bounded Roadmap or Plan correction returns automatically
- **THEN** Stage 1 runs in the presiding context against the retained baseline

#### Scenario: Later automatic planning target is effectively new

- **WHEN** an automatic Roadmap or Plan target is no longer bounded to the
  retained baseline
- **THEN** it is classified complete/effectively new and proportional
  complete-pass routing applies

#### Scenario: Entry provenance is unreliable

- **WHEN** preflight cannot establish whether entry is automatic, human, new,
  or bounded
- **THEN** it stops before Stage 1 rather than guessing a dispatch mode

#### Scenario: Reviewer finding warrants broad correction

- **WHEN** a Stage 1 finding would require correction beyond the frozen bounded
  scope
- **THEN** Stage 2 routes requalification or Change Update rather than silently
  broadening the bounded recheck

#### Scenario: First result reaches review

- **WHEN** a complete first result reaches an eligible review workflow
- **THEN** preflight records `new` coverage and applies that workflow's
  proportional complete-pass rule

#### Scenario: Reliable bounded correction returns

- **WHEN** an exact correction returns against a reliable accepted baseline
- **THEN** the recheck is context-integrated and limited to that scope

#### Scenario: Later target is effectively new

- **WHEN** a later target cannot honestly reuse the prior bounded baseline
- **THEN** preflight classifies it effectively new and applies complete-pass
  routing

### Requirement: Roadmap and Plan Review rigor is proportional in every mode
Every Roadmap and Plan Review SHALL record a rigor assessment based on scope,
risk, complexity, uncertainty, reversibility, invalidated claims, and the
potential value of credible alternative approaches. It SHALL select
Verification, Focused challenge, Deep challenge, or Adversarial premise review
without using file count, task count, or context independence alone as the
determinant.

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
result actually occurred; challenge assumptions, alternatives, risks, and
affected claims; and return only material findings and limitations with a
stable label, source, claim, evidence, confidence or limitation, smallest
remedy, and affected surface.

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

#### Scenario: Named finding is fixed but an affected owner conflicts
- **WHEN** the direct finding is fixed while another live authoritative owner retains the superseded rule
- **THEN** Stage 2 keeps the result unstable and routes the complete affected correction

### Requirement: Bounded corrections may use existing presiding-workflow authority
A review finding SHALL remain advisory and SHALL NOT itself grant authority.
Stage 2 MAY automatically route a warranted bounded correction through Change
Update or Change Execute only when the correction preserves protected meaning,
falls within exact scope, paths, permissions, external and destructive
effects, risk, and acceptance consequences already qualified for the presiding
workflow, leaves no consequential human choice, and will return for review.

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
current unpublished working commit after a reviewed plan or delivery is
mutated, including the changed surfaces, directly affected context,
invalidated and preserved review claims, affected evidence and assumptions,
limitations, and unresolved uncertainty. It SHALL NOT select review mode.

#### Scenario: Preflight classifies a bounded return
- **WHEN** Update or Execute returns complete facts whose effects remain reliably bounded against the review baseline
- **THEN** Preflight records `bounded` before limiting Stage 1 to changed and directly affected context

#### Scenario: Mutation cannot bound its consequences
- **WHEN** the return records unresolved or unbounded impact
- **THEN** the review owner refuses a bounded pass and routes requalification

#### Scenario: Bounded recheck finds another defect
- **WHEN** the first bounded recheck finds a defect newly introduced or exposed by the consolidated batch
- **THEN** Stage 2 may route one follow-up batch and SHALL stop if another blocking cycle remains

#### Scenario: Correction return has unresolved authority
- **WHEN** a correction changes protected meaning and leaves an affected accepted owner unresolved
- **THEN** the return names the owner and Preflight cannot treat the correction as stable

### Requirement: One governed workflow run finalizes one durable commit
One lifecycle mutation owner SHALL own each roadmap, plan, or delivery
**governed workflow run**. A run begins with an owner invocation or automatic
handoff, includes the mutation, required review, and same-owner authorized
corrections, and ends at a stable result, qualified stop, or cross-owner
handoff.

#### Scenario: Isolated Stage 1 returns findings
- **WHEN** isolated Stage 1 returns one labeled advisory packet
- **THEN** that invocation ends and Stage 2 dispositions and routes the result

#### Scenario: Review record changes during an active run
- **WHEN** the working commit is scope-clean, dependency-free `HEAD`, no substantive review or other meaningful reliance has used its identity, and conservative fresh evidence establishes that it is not currently reachable from the declared publishing refs
- **THEN** Stage 2 follows Operations to amend the review record into that commit rather than creating a record-only commit

#### Scenario: Change Review enters automatically from Change Execute
- **WHEN** Change Review has not yet fixed the working identity as its substantive baseline or result and adds records during automatic review of a safe `execute:` working commit
- **THEN** it amends those records into that commit, preserves the `execute:` prefix and message, and does not create a separate `review:` commit

#### Scenario: Provisional hash was mentioned during the run
- **WHEN** commentary or an automatic packet merely narrates the current working hash before substantive review uses it and no other reliance, dependent commit, or publishing ref exists
- **THEN** the narration does not justify a successor and the workflow applies the remaining amendment-safety predicates to the provisional working commit

#### Scenario: Substantive review relies on the checkpoint
- **WHEN** Plan Review or Change Review uses a checkpoint identity as its substantive baseline or result
- **THEN** the workflow preserves that identity and places the current coherent authorized correction batch in one linked successor

#### Scenario: Published predecessor is detected before amendment
- **WHEN** a fresh publication check finds that the working commit is an ancestor of a declared publishing ref
- **THEN** the workflow preserves that commit, refuses amendment, and routes only separately qualified coherent work through the applicable successor or stop boundary

#### Scenario: Publication status cannot be established
- **WHEN** the selected publishing destination has differing fetch and push endpoints, multiple plausible remotes, restricted ref coverage, a failed refresh, or another unavailable, ambiguous, or stale fact
- **THEN** the workflow fails closed without amendment and reports the exact missing evidence and safe successor or stop boundary

#### Scenario: Another process publishes after the fresh check
- **WHEN** another process publishes after the distinct pre-amendment publication-evidence action
- **THEN** the workflow makes no post-amendment recheck or race-closure claim and reports this concurrency interval as a limitation

#### Scenario: Reader locates the complete checkpoint procedure
- **WHEN** a reader follows the Operations checkpoint mechanics
- **THEN** the complete numbered ordinary-Git procedure appears in its own section and its pre-amendment action links to the sibling publication-evidence detail

#### Scenario: Former publication is no longer visible
- **WHEN** a commit was previously published but the observed publishing ref moved or was deleted before the current check
- **THEN** the workflow reports only the bounded current-ref result and limitation and does not claim that Git proved the commit was never published

#### Scenario: Working commit cannot be amended safely
- **WHEN** the working commit is relied upon, published, is not `HEAD`, has an actual dependent commit, contains unrelated paths, has an unreliable base, or lacks reliable current publication evidence
- **THEN** the workflow preserves the identity, does not rewrite history, and applies the existing qualified successor or fail-closed boundary according to the reason amendment is unavailable

#### Scenario: Qualified work follows an unsafe finalized commit
- **WHEN** a coherent same-owner correction batch is independently qualified after the predecessor run stops
- **THEN** it opens one linked successor for that batch and amends that successor only while it remains provisional and safe

#### Scenario: A relied-upon successor receives a later authorized correction
- **WHEN** a linked correction successor has itself become a substantive review result, publication or reference dependency, accepted result, handoff, downstream dependency, or other meaningful reliance boundary and a later coherent correction batch is independently authorized
- **THEN** the workflow preserves that successor and places the later batch in the next explicitly linked successor rather than amending the relied-upon identity or stopping solely because a predecessor already had a successor

#### Scenario: Correction crosses lifecycle owners
- **WHEN** Change Review routes a roadmap or plan correction before delivery resumes
- **THEN** it finalizes the current delivery run and links separate roadmap, plan, and successor-delivery run commits in dependency order

#### Scenario: Owner responds after a finalized stop
- **WHEN** a qualified owner response permits work after a run finalized at a stop
- **THEN** the applicable mutation owner opens a linked successor run without amending the stopped commit

#### Scenario: Manual record-only review is invoked
- **WHEN** no mutation/review run is active and an owner invokes a review that changes only its review record
- **THEN** the workflow may create one `review:` commit under the manual record-only exception

#### Scenario: User enables fast-forward-only pull
- **WHEN** a user applies the documented fast-forward-only Git configuration and local and remote histories diverge
- **THEN** editor synchronization stops instead of creating an automatic merge, while the governed workflow still performs its own publication checks

#### Scenario: Same-context correction converges
- **WHEN** Stage 2 authorizes correction in the same governed context and no one requires the record-only SHA
- **THEN** the Review record and mutation converge in one correction checkpoint before substantive re-review

### Requirement: Plan and Change Review have lifecycle-specific acceptance responsibilities
Plan Review SHALL assess the planned Automated Evidence and Human Acceptance
obligations for completeness, proportionality, feasibility, stable labels,
claims, expected results, timing, and coverage of material risk. Before it
returns a stable plan, it SHALL summarize those later obligations for the
owner and invite feedback or a request for more detail. It SHALL NOT record a
pre-delivery response as acceptance or satisfy an acceptance gate.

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

### Requirement: Review findings do not promote themselves into active scope

Stage 2 SHALL explicitly disposition a useful nonblocking opportunity as
rejected, deferred, or eligible for a separately authorized later preservation
route. A finding SHALL NOT by itself create implementation scope, active-roadmap
scope, a new change, or an external action. Existing complete-pass,
consolidated-return, bounded-recheck, and follow-up-cycle behavior remains
unchanged.

#### Scenario: Review identifies a useful later idea
- **WHEN** a valid opportunity is unnecessary for the current target and does not block its claims
- **THEN** Stage 2 records a nonblocking disposition and the opportunity changes no active scope unless an owner authorizes a classified active improvement packet or its later roadmap/change adoption

### Requirement: Protected planning meaning requires one canonical pre-write confirmation
The planning standard SHALL own one canonical confirmation contract used by
the workflows that establish or change protected roadmap or plan meaning. The
contract SHALL define required decision content and confirmation semantics,
but SHALL NOT prescribe fixed headings, field order, artifact-template
correspondence, one presentation structure, or one standard length.

#### Scenario: Simple initiation is explained concisely
- **WHEN** a directly supported, low-complexity change has few material consequences and no credible unresolved alternative
- **THEN** Change Initiate presents a short natural explanation containing every applicable decision detail and the brief authorization footer without padding it to a fixed template

#### Scenario: Complex initiation receives sufficient detail
- **WHEN** a proposed change contains consequential design choices, uncertainty, dependencies, or several credible alternatives
- **THEN** Change Initiate explains those matters at the depth needed for informed agreement without being constrained to fixed headings, order, or length

#### Scenario: Change initiation would establish protected meaning
- **WHEN** Change Initiate has completed read-only outcome and roadmap qualification but has not run mutation admission, created a change scaffold, or written a planning artifact
- **THEN** it presents the adaptive change-framing explanation and requested-sequence footer and stops for owner confirmation unless exact prior Direction already covers the complete meaning and sequence; after confirmation it runs the required admission immediately before its admitted mutation

#### Scenario: Roadmap authoring emphasizes strategy
- **WHEN** Roadmap Develop is ready to establish or revise protected strategy
- **THEN** its adaptive explanation makes the objective, sequencing rationale, dependencies, boundaries, and next usable states understandable before the first protected write

#### Scenario: Roadmap authoring would establish protected strategy
- **WHEN** Roadmap Develop is ready to write new or corrected protected roadmap meaning
- **THEN** it presents the same adaptive canonical explanation at the strategy boundary before the first roadmap or support-surface write

#### Scenario: Review proposes a protected-meaning correction
- **WHEN** Review Stage 2 determines that a finding warrants a correction that changes protected meaning
- **THEN** review presents the practical recommendation, concrete before-and-after meaning, affected and preserved surfaces, material consequences and uncertainty, exact owner decision, and correction-and-review route before requesting confirmation or routing any mutation lacking exact prior authority

#### Scenario: Complete impact inventory lacks a governing explanation
- **WHEN** a preview lists every affected requirement and file but does not explain the practical recommendation or owner decision
- **THEN** the inventory is supporting detail and cannot by itself satisfy the confirmation requirement

#### Scenario: Owner corrects the preview
- **WHEN** the owner says that a preview misstates the desired outcome, changed meaning, stable boundary, consequence, or route
- **THEN** the workflow revises the explanation and seeks confirmation of the corrected meaning before any protected write

#### Scenario: Update inherits complete correction authority
- **WHEN** Change Update receives an exact correction packet containing the complete confirmed meaning and Update-to-Plan-Review sequence
- **THEN** Update performs its admission checks and correction without presenting a redundant confirmation

#### Scenario: Update detects incomplete inherited authority
- **WHEN** Change Update's admission check finds that the inherited packet does not cover the complete meaning or Update/Review sequence
- **THEN** Update stops without mutation or briefing and returns the defect to the presiding Review Stage 2 or Governance requalification

#### Scenario: Direct Governance route designates Update as presenter
- **WHEN** an exact qualified Governance route requires owner confirmation and explicitly assigns its presentation to Change Update
- **THEN** Update presents the adaptive explanation and stops for confirmation before mutation

#### Scenario: Broad feedback has consequential interpretations
- **WHEN** addressing owner feedback requires the agent to choose new protected behavior, ownership, authority, architecture, or lifecycle meaning
- **THEN** the presiding review presents the adaptive decision explanation and stops before Change Update until the owner approves or revises it

#### Scenario: Owner approves an exact correction sequence
- **WHEN** the owner confirms the proposed protected meaning and explicitly authorizes named later workflow steps
- **THEN** the workflow records and reuses only that exact meaning and sequence without requesting redundant approval while no new material choice appears

#### Scenario: Administrative controls remain distinct
- **WHEN** a protected-meaning confirmation is followed by a canonical state declaration or later final footer
- **THEN** each control retains its own purpose and the confirmation remains a natural decision explanation rather than adopting the administrative control's rigid structure

#### Scenario: Pre-approval sequence is not represented as authorized
- **WHEN** the workflow presents a confirmation because the proposed lifecycle sequence has not yet received exact approval
- **THEN** the metadata footer labels it `Requested sequence` and does not imply authority that the confirmation is seeking

### Requirement: Approved improvement captures receive one local checkpoint
The shared Operations checkpoint framework SHALL own local checkpoint
selection, exact-path staging, validation, commit creation, and stop handling
for both governed workflow runs and approved non-lifecycle local writes.
Improvement Capture SHALL be a thin consumer of that framework and SHALL NOT
define or invoke a parallel checkpoint procedure.

#### Scenario: New improvement packet is checkpointed
- **WHEN** the disclosed local commit effect was approved and the new packet passes post-write fidelity and proportionate validation
- **THEN** Improvement Capture commits only its exact packet paths in one local `improvement:` checkpoint and reports no remote or lifecycle effect

#### Scenario: Approved enhancement preserves prior history
- **WHEN** the owner approves an enhancement to an already checkpointed packet and the enhanced result passes fidelity and validation
- **THEN** Improvement Capture creates a new `improvement:` commit and does not amend the earlier packet checkpoint

#### Scenario: Improvement packet cannot be checkpointed safely
- **WHEN** fidelity remains mismatched, validation fails, Git or commit identity is unavailable, the commit fails, or packet state cannot be separated safely from overlapping work
- **THEN** Improvement Capture reports the exact uncommitted state and stops without creating a checkpoint or performing any later effect

#### Scenario: Commit effect was not approved
- **WHEN** the owner approved packet content but the confirmation did not disclose the local commit effect and proposed message
- **THEN** Improvement Capture stops before committing and requests exact approval for that additional local effect

#### Scenario: Unrelated dirt is separable
- **WHEN** an approved packet is ready for checkpoint and unrelated working-tree changes do not affect its files, validation, or evidence
- **THEN** Improvement Capture stages and commits only the exact packet paths and leaves the unrelated changes unstaged

#### Scenario: Governance Kit packet has no remote authorization
- **WHEN** a verified Governance Kit packet has a local `improvement:` checkpoint but its previewed push-and-draft-pull-request sequence has not been separately authorized
- **THEN** the workflow presents that exact remote preview, performs no branch or remote mutation, and reports `Approval required` rather than `Complete`

### Requirement: Presiding review can consume owner-operated external Stage 1 work
Roadmap Develop Review, Plan Review, and Change Review SHALL apply the
External Advisory standard and Review & Response's external Stage 1
composition when the owner elects to have an external advisory agent perform
eligible substantive Stage 1 work against an exact externally inspectable
checkpoint.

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
- **WHEN** the owner starts eligible Plan Review or Change Review Stage 1 directly with an external advisory agent
- **THEN** the later presiding review applies the same Preflight, local-gap, truthful-attribution, and Stage 2 composition as for governed-agent-first external work

#### Scenario: External finding includes realization detail
- **WHEN** an external Stage 1 reviewer can support a material finding and a proportionate correction or remediation shape from inspectable evidence
- **THEN** the finding identifies affected and preserved surfaces, evidence consequences, and remaining host checks without claiming Stage 2 or mutation authority

#### Scenario: Stage 2 accepts finding realization
- **WHEN** Stage 2 accepts an external finding and its supported correction or remediation realization
- **THEN** the downstream workflow consumes that realization as prior work together with explicit Stage 2 divergences rather than redesigning it silently

#### Scenario: External reviewer supplies a usable correction
- **WHEN** inspectable evidence supports both a material finding and concrete correction detail
- **THEN** Stage 1 supplies the conditional mutation prescription before Stage 2

#### Scenario: Owner summary reflects the full result
- **WHEN** external Plan Review or Change Review Stage 1 returns a substantial result
- **THEN** `# Executive Summary` appears immediately before the complete packet and faithfully summarizes every material finding, likely fix, preserved work, and important uncertainty

#### Scenario: Stage 2 narrows one prescription
- **WHEN** Stage 2 accepts a finding but narrows one proposed correction
- **THEN** the record states that divergence and downstream work preserves unaffected accepted realization

#### Scenario: Summary and packet agree
- **WHEN** a material finding appears in the complete external Plan or Change Review packet
- **THEN** its practical meaning appears in the preceding Executive Summary without changing disposition or evidence

#### Scenario: Roadmap Review keeps its return contract
- **WHEN** external Roadmap Review returns Stage 1 work
- **THEN** it follows its existing review composition without inheriting the Plan/Change-specific mandatory Executive Summary envelope

### Requirement: Shared review applies Documentation by lifecycle target
When documentation is material to a Stage 1 target, the shared Review &
Response method SHALL apply documentation questions appropriate to that target
without creating a separate review lens or stage.

#### Scenario: Planning decision and planning artifact differ
- **WHEN** a Documentation Plan is substantively correct but the planning artifacts that contain it are materially opaque to the owner
- **THEN** review records an actual planning-artifact defect separately from the prospective documentation-governance result

#### Scenario: Delivered result conforms to a flawed plan
- **WHEN** delivery conforms to the approved Documentation Plan but the actual procedure materially violates an applicable Documentation requirement
- **THEN** review records the normative documentation defect and Stage 2 determines whether it exposes a plan defect or an implementation-only defect

#### Scenario: Documentation change does not mandate Fresh Reader
- **WHEN** documentation is material to lifecycle review
- **THEN** review inspects the applicable decision, baseline, and actual artifacts without dispatching Fresh Reader solely because documentation is affected

### Requirement: Shared review checks that proposed work still serves its approved purpose
When relevant, shared review SHALL check whether the work still serves the
objective that caused it to exist, whether optional support has become
mandatory without reviewed need, whether separately scheduled support is being
treated as its own outcome without owner approval, whether a series of
corrections would materially change the approved plan, and whether a credible
simpler complete approach was considered.

#### Scenario: Advisory mechanism becomes authoritative
- **WHEN** a useful report, diagnostic, or helper is proposed as a mandatory lifecycle dependency based only on technical usefulness
- **THEN** review exposes the role change and requires concrete present necessity plus the applicable owner decision

#### Scenario: Repeated corrections change the approved plan
- **WHEN** individually reasonable corrections together create a material new burden or architecture that the objective and approved plan did not justify
- **THEN** review sends the combined change to the existing lifecycle owner for reconsideration

### Requirement: Isolated Stage 1 retains one bounded owner-selected profile without web
Every isolated lifecycle Stage 1 SHALL use the canonical `stage-1-reviewer` semantic profile defining purpose, minimum capability, isolation, context, read-only permission, frozen packet boundary, the local-or-external route, fallback and truthful configuration records. A local reviewer SHALL expose only permitted repository-read tools, SHALL require no web access, and SHALL NOT inherit arbitrary project extensions.

#### Scenario: The bridge and Paseo integration exceptions stay bounded
- **WHEN** a local reviewer explicitly loads the verified Claude bridge
- **THEN** extension discovery SHALL remain disabled; only the documented Claude bridge MAY be named in the profile, and Paseo's own session-integration extension MAY be appended by Paseo. The read-only tool set SHALL be enforced by configuration and the repository post-check. These trusted-code exceptions SHALL NOT be represented as an operating-system sandbox.

#### Scenario: Context-integrated review asks no configuration question
- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** no producer lookup, reviewer question or isolated dispatch occurs

#### Scenario: A runtime-available reviewer is outside a historical model list
- **WHEN** the owner selects an exact local reviewer model reported by the `pi-reviewer` provider, including a model absent from an older OSGK model-name list
- **THEN** OSGK validates runtime availability and the existing reasoning/isolation contract without imposing a separate model-name allowlist
- **AND** unavailable or unhonorable exact choices stop without substitution, while selection, requested and actual runtime facts remain distinct

#### Scenario: A controlling plan selects one pair
- **WHEN** automatic isolation is eligible and the controlling plan records a still-supported `local` choice with a pair, or an `external` choice
- **THEN** review uses that choice without reconfirmation and records its plan/checkpoint provenance

#### Scenario: No applicable pair exists
- **WHEN** neither controlling plan nor applicable Direction supplies the local-or-external choice and, for local, an exact pair
- **THEN** review asks the owner and dispatches nothing until the decision exists

#### Scenario: Current Direction supplies or conflicts with a choice
- **WHEN** current Direction supplies a choice
- **THEN** it applies only when the plan has none; a conflict with the controlling plan or a frozen evidence condition routes correction before dispatch

#### Scenario: A choice is ambiguous unsupported or unhonorable
- **WHEN** the selected pair is no longer supported or cannot be requested faithfully
- **THEN** dispatch stops with the exact gap and no guessed or silently substituted configuration

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values including xhigh, or earlier thread transitions are available
- **THEN** none selects or raises/caps reviewer settings; unknown producer state does not block an otherwise qualified owner choice

#### Scenario: The same plan governs repeated reviews
- **WHEN** the plan's explicit choice remains controlling and no invalidating condition applies
- **THEN** an eligible later review may reuse it without another confirmation

#### Scenario: A qualified sanctioned mechanism exists
- **WHEN** the owner chooses a local reviewer and the `pi-reviewer` profile verifies
- **THEN** it creates exactly one fresh contained read-only reviewer and returns one labeled advisory before the session ends

#### Scenario: A different agent executable is available
- **WHEN** the operating agent could launch another CLI or unregistered adapter
- **THEN** it does not use that route as automatic isolation

#### Scenario: Requested and actual runtime differ or actual is unavailable
- **WHEN** independent runtime evidence differs from the request or is absent
- **THEN** the record keeps selected/requested/actual distinct and applies mismatch refusal or truthful unavailable reporting

#### Scenario: Child output deadline cancellation or cleanup fails
- **WHEN** setup or review times out, the result is unlocated, empty or oversized, identity mismatches or the session cannot be ended
- **THEN** no partial review is admitted, cleanup is reported and the external-reviewer route applies

#### Scenario: A collected result has only format problems
- **WHEN** reviewer text is collected but lacks markers or a limitations section
- **THEN** it is returned with its validation problems and the presiding agent records a usable or unusable decision; only an unusable decision applies the external-reviewer route

#### Scenario: Overall deadline expires
- **WHEN** a `start` or `review-poll` call runs at or after 60 minutes from the review's start and the reviewer has not finished
- **THEN** that call ends the session, runs the post-check and reports `review-timeout` with the elapsed time; no partial result is admitted

#### Scenario: A project has a web extension
- **WHEN** Stage 1 begins in a host with independently selected web tools
- **THEN** the `pi-reviewer` profile disables extension discovery and MCP, loads only its verified Claude bridge exception, and exposes only permitted repository-read tools

#### Scenario: Material external evidence is missing
- **WHEN** the reviewer cannot establish a decision-relevant external fact from its frozen packet and permitted evidence
- **THEN** it reports the limitation for presiding review handling and invents neither research results nor a future research worker

#### Scenario: Fresh Reader was historically used
- **WHEN** a writing workflow or historical record mentions Fresh Reader
- **THEN** historical evidence remains intact but active writing uses same-context rewrite and launches no Fresh Reader child

#### Scenario: Another harness gains support
- **WHEN** a new contained local reviewer profile is qualified on another platform
- **THEN** it adds one authoritative profile definition and reuses the local-or-external choice, packet, evidence and fallback contracts; absent complete mapping blocks dispatch

### Requirement: Review record writes and repository state trigger no review
Review-owned record writes and working-commit amendments SHALL NOT trigger
review unless they change evidence supporting a reviewed claim. Repository
state alone SHALL NOT activate a review workflow.

#### Scenario: Review record changes
- **WHEN** a review workflow writes only its record or checkpoint without changing reviewed evidence
- **THEN** the write does not recursively trigger another review

### Requirement: Review has two explicit entry paths with human input sent to Stage 2
Automatic mutation return and eligible human Feedback, Direction, comments, or
review requests SHALL be the two explicit entry paths. The owning Roadmap
Develop Review, Plan Review, or Change Review SHALL state its human-input
entry in its eligibility or opening contract and send the input directly to
Stage 2 under its original source and qualified authority.

#### Scenario: Complete plan is updated
- **WHEN** Change Update checkpoints an authorized complete-plan correction
- **THEN** it automatically hands the factual changed-surface and evidence packet to Plan Review Preflight

#### Scenario: Human input concerns a lifecycle target
- **WHEN** eligible human Feedback, Direction, comments, or a review request concerns a roadmap, complete plan, or completed delivery
- **THEN** the owning review workflow's stated human-input entry sends it directly to Stage 2 under its original source and qualified authority

### Requirement: Review begins automatically or through human input and Stage 1 sources add no entry
Review SHALL begin in exactly one of two ways: automatically after completed
governed work, or through eligible human input. Stage 1 analysis MAY be
performed in the presiding context, by one qualified internally isolated
reviewer after automatic entry, or by an owner-operated external agent whose
work the owner supplies through human entry. The internal and external sources
of Stage 1 analysis SHALL NOT create additional review entry points or
authority.

#### Scenario: External advice is not a third review entry
- **WHEN** an owner supplies applicable external Stage 1 work
- **THEN** Review records human-entry provenance and treats the packet as prior Stage 1 work rather than a separate lifecycle entry

### Requirement: The presiding agent retains review authority and records human provenance
The presiding governed agent SHALL retain Preflight, Stage 2, records,
correction routing, acceptance, checkpointing, and lifecycle authority.
Preflight SHALL record `human` provenance. Supplied Feedback or Direction
SHALL enter Stage 2 directly under its original source.

#### Scenario: Owner requests review without a preceding mutation
- **WHEN** the owner requests review of an eligible stable roadmap, complete plan, or completed delivery
- **THEN** the owning wrapper performs context-integrated review and records findings and recommendations even though no automatic mutation handoff occurred

### Requirement: Owner-requested review uses one isolated Stage 1
When the owner asks for Plan or Change Review, Stage 1 SHALL be one isolated read-only reviewer for the current target and checkpoint, dispatched from the session where the owner asked, unless the owner supplies applicable external Stage 1 work or asks for an in-context review. The request SHALL NOT need the words isolated, fresh or sub-agent. Roadmap Review SHALL return its manual or External Advisory packet as before.

#### Scenario: Owner requests review without a preceding mutation
- **WHEN** the owner requests review of an eligible stable plan or completed delivery with no automatic handoff
- **THEN** the owning wrapper dispatches one isolated Stage 1 and records findings and recommendations

#### Scenario: Human explicitly requests isolated review
- **WHEN** the owner's request says isolated, fresh or sub-agent
- **THEN** one isolated read-only Stage 1 runs without gaining mutation authority

#### Scenario: Owner asks for review in the planning session
- **WHEN** the owner asks the change's planner to review the plan
- **THEN** that session dispatches one isolated read-only Stage 1 and presides over Stage 2

#### Scenario: Owner asks for an in-context review
- **WHEN** the owner asks for review and says to keep it in this session
- **THEN** Stage 1 runs context-integrated and dispatches no reviewer

#### Scenario: Owner supplies external Stage 1 work
- **WHEN** a review request includes applicable owner-operated external Stage 1 work for the exact target and checkpoint
- **THEN** the presiding context checks applicability and local gaps and dispatches no reviewer

### Requirement: External Stage 1 is prior work and explicit isolation runs once without mutation authority
Applicable external Stage 1 SHALL enter as prior work: the presiding context
SHALL check applicability and local gaps without redispatching or repeating
its unchanged semantic review. An explicit isolation request SHALL authorize
exactly one isolated read-only Stage 1. Neither exception SHALL authorize
roadmap, plan, implementation, acceptance, or completion mutation. Stage 1
SHALL NOT own or disposition supplied human input.

#### Scenario: Owner supplies applicable external Stage 1 work
- **WHEN** a human review entry includes applicable owner-operated external Stage 1 work for the exact target and checkpoint
- **THEN** the presiding context checks applicability and local gaps and passes the prior work to Stage 2 without internal redispatch or repeated unchanged semantic review

#### Scenario: Human explicitly requests isolated review
- **WHEN** the same eligible human invocation requests isolated, fresh, or sub-agent review without supplying applicable external Stage 1 work
- **THEN** one isolated read-only Stage 1 may run without gaining mutation authority

### Requirement: Unauthorized corrections stop and ineligible targets return to their owner
Absent separate exact mutation authority, Stage 2 SHALL stop for owner
approval before routing a correction. Lifecycle-ineligible targets SHALL
return to their current owner rather than create competing review state.

#### Scenario: Manual review recommends a correction
- **WHEN** human-triggered review identifies a warranted correction and the request supplied no mutation authority
- **THEN** Stage 2 records impact and recommendation and stops for exact owner approval before mutation

#### Scenario: Human requests review at the wrong lifecycle position
- **WHEN** the target is incomplete planning, unfinished execution, or another lifecycle-ineligible state
- **THEN** Governance returns the request to the current lifecycle owner instead of manufacturing a review target

### Requirement: Automatic review entry requires an exact frozen mutation handoff
Automatic entry SHALL require the exact frozen handoff from a completed
Roadmap Develop Authoring, Change Initiate, Change Update, or Change Execute
mutation. Human entry SHALL include eligible Feedback, Direction, comments, or
direct review invocation.

#### Scenario: Simple first planning result reaches review automatically
- **WHEN** a first Roadmap or Plan result is automatically handed off and the
  accepted rigor rule classifies it as verification-dominant
- **THEN** Stage 1 runs context-integrated with `new` coverage recorded

#### Scenario: Human entry targets a first result
- **WHEN** a human directly invokes review for an existing first result
- **THEN** coverage remains `new` while Stage 1 runs in that presiding context

### Requirement: Repository state never converts human entry and unreliable provenance stops
Repository state, target freshness, prior commits, review-record writes, or
mutation earlier in the conversation SHALL NOT convert human entry into
automatic entry. Missing or conflicting provenance SHALL stop for Governance
requalification without dispatching an isolated reviewer.

#### Scenario: Entry provenance is unreliable
- **WHEN** preflight cannot establish whether entry is automatic, human, new,
  or bounded
- **THEN** it stops before Stage 1 rather than guessing a dispatch mode

### Requirement: Mutation workflows return facts and Preflight alone classifies the return
For automatic entry, the mutation workflow SHALL return facts rather than
select review mode: its run base and working commit, exact changed paths and
direct effects, affected claims, evidence and assumptions, limitations, and
unresolved uncertainty. Preflight alone SHALL compare those facts with the
review baseline and record one proportional classification.

#### Scenario: Reliable bounded correction returns
- **WHEN** an exact correction returns against a reliable accepted baseline
- **THEN** the recheck is context-integrated and limited to that scope

#### Scenario: Bounded coverage is unreliable
- **WHEN** the correction scope or retained prior baseline cannot be established
  reliably
- **THEN** the workflow stops or requalifies the pass as `new` or `effectively
  new` rather than
  using isolated review as a bounded-review escape hatch

### Requirement: The Preflight classification records factor evidence coverage and rigor
The Preflight classification SHALL state the evidence for scope, risk,
complexity, uncertainty, reversibility, invalidated claims, credible
alternatives, and direct provability; classify coverage as `new`, `bounded`,
`effectively new`, or `unbounded`; and select Verification, Focused, Deep, or
Adversarial rigor.

#### Scenario: First result reaches review
- **WHEN** a complete first result reaches an eligible review workflow
- **THEN** preflight records `new` coverage and applies that workflow's
  proportional complete-pass rule

#### Scenario: Later target is effectively new
- **WHEN** a later target cannot honestly reuse the prior bounded baseline
- **THEN** preflight classifies it effectively new and applies complete-pass
  routing

### Requirement: Size metrics never substitute for classification and Stage 1 consumes it
File count, capability count, document length, or first-result identity SHALL NOT substitute for Preflight’s scope, risk, complexity, uncertainty, reversibility, invalidated-claim, alternative and direct-provability assessment. Stage 1 mode selection SHALL consume the recorded classification rather than independently reclassifying the target.

#### Scenario: Preflight factor assessment and Stage 1 selection remain separate
- **WHEN** Preflight classifies a returned plan and selects Stage 1
- **THEN** file/capability counts, document length and first-result identity do not replace the factor assessment, and Stage 1 consumes the recorded classification without independently reclassifying

### Requirement: Human entry keeps complete scope and dispatches from the current session
Preflight for human entry SHALL still establish the complete inspection scope, limitations and proportional rigor. An owner-requested isolated Stage 1 SHALL run from the current session; the agent SHALL NOT tell the owner to open a fresh session to obtain isolation. Human entry SHALL NOT be reduced automatically to a narrow review, and an isolated Stage 1 SHALL grant no mutation authority.

#### Scenario: Human entry targets a first result
- **WHEN** the owner asks for review of an existing first result
- **THEN** coverage remains `new` and the current session dispatches the isolated Stage 1

#### Scenario: Human entry targets an effectively new result
- **WHEN** the owner asks for review of an existing effectively new result
- **THEN** coverage remains `effectively new`, the current session dispatches the isolated Stage 1, and unreliable provenance stops

#### Scenario: Human invocation explicitly requests isolated review
- **WHEN** the owner asks the active session to isolate Stage 1
- **THEN** that session dispatches one isolated reviewer and does not send the owner to a fresh session

### Requirement: Fresh-context review requires a manually opened session
If the owner wants a fresh context, the workflow SHALL instruct the owner to
open a fresh session manually and invoke the eligible review workflow there,
unless the owner asks the agent to start that session, in which case the agent
MAY launch it through the session-handoff helper as a lifecycle launch; the
fresh session becomes the presiding context and SHALL NOT redispatch Stage
1.

#### Scenario: Owner requests independence for a bounded review
- **WHEN** the owner asks the active bounded-review session to use an
  independent reviewer
- **THEN** the workflow does not dispatch one and explains that the owner can
  open a fresh session and invoke the eligible review workflow there

#### Scenario: Owner invokes review in a fresh session
- **WHEN** the owner opens a fresh session and invokes an eligible review for
  an existing bounded correction
- **THEN** that session qualifies coverage separately and performs
  context-integrated Stage 1 in its own presiding context without dispatch

#### Scenario: Owner asks the agent to start the review session
- **WHEN** the owner asks the agent to start a new session for the review
- **THEN** the agent launches one lifecycle session through the helper, and that session presides over the review rather than acting as an isolated Stage 1

### Requirement: Automatic Roadmap and Plan Review isolate only a first result above Verification
Automatic Roadmap or Plan Review SHALL use one isolated read-only Stage 1 only for `new` coverage with recorded Focused, Deep or Adversarial rigor. Every automatic correction return SHALL be reviewed context-integrated. An `effectively new` return SHALL use isolated Stage 1 only with the owner's yes; the Stage 2 yes that approved the effectively new correction SHALL count, so no second question is asked.

#### Scenario: Simple first planning result reaches review automatically
- **WHEN** a first Roadmap or Plan result is automatically handed off and the accepted rigor rule classifies it as verification-dominant
- **THEN** Stage 1 runs context-integrated with `new` coverage recorded

#### Scenario: Higher-rigor first planning result reaches review automatically
- **WHEN** a first complete plan is handed off automatically and its rigor is above Verification
- **THEN** Stage 1 uses one isolated reviewer

#### Scenario: Correction returns automatically
- **WHEN** Change Update returns a correction to Plan Review automatically
- **THEN** Stage 1 runs in the presiding context and dispatches no reviewer

#### Scenario: Correction was approved as effectively new
- **WHEN** Change Update returns a correction the owner approved in Stage 2 as effectively new
- **THEN** Preflight records `effectively new`, cites that approval and dispatches one isolated reviewer without asking again

#### Scenario: Agent judges a return effectively new
- **WHEN** Preflight judges an automatic return `effectively new`
- **THEN** for a return the owner did not already approve as effectively new, it states why and asks the owner, and dispatches an isolated reviewer only after yes

### Requirement: Later automatic planning review stays presided unless effectively new above Verification
A later automatic Roadmap or Plan Review SHALL use context-integrated Stage 1
unless the recorded classification establishes effectively-new coverage and
rigor above Verification.

#### Scenario: Reliable bounded planning correction returns automatically
- **WHEN** a reliable bounded Roadmap or Plan correction returns automatically
- **THEN** Stage 1 runs in the presiding context against the retained baseline

#### Scenario: Later automatic planning target is effectively new
- **WHEN** an automatic Roadmap or Plan target is no longer bounded to the
  retained baseline
- **THEN** it is classified complete/effectively new and proportional
  complete-pass routing applies

### Requirement: Automatic Change Review isolates only the first delivery
Automatic Change Review SHALL use one isolated read-only Stage 1 for the first complete delivery of a change and SHALL review every later bounded round context-integrated. An `effectively new` later delivery SHALL use isolated Stage 1 only after the owner's yes to an explicit question naming that coverage and what the correction replaces. `Unbounded` coverage SHALL stop for requalification, and missing or untrusted baseline facts SHALL fail closed.

#### Scenario: Delivery reaches review automatically
- **WHEN** Change Execute automatically hands off a complete first delivery
- **THEN** Change Review uses one isolated Stage 1 reviewer

#### Scenario: Bounded delivery correction reaches review automatically
- **WHEN** a bounded delivery correction returns automatically
- **THEN** Stage 1 stays context-integrated and rechecks the changed surfaces and their direct effects

#### Scenario: Bounded coverage is unreliable
- **WHEN** the correction scope or retained prior baseline cannot be established reliably
- **THEN** the workflow stops for requalification rather than dispatching an isolated reviewer

### Requirement: Producer configuration resolves only after automatic isolation is selected
Only after automatic Preflight selects isolated Stage 1 SHALL the presiding
workflow resolve its current harness, model, and reasoning for reviewer
selection. Because automatic entry is immediate continuation from the
completed mutation in the same presiding workflow, that current configuration
SHALL be treated operationally as the Producer of the immediately preceding
mutation handoff. Preflight SHALL resolve it immediately before applying the
shared profile mapping and freezing the packet.

#### Scenario: Automatic isolation is selected
- **WHEN** automatic Preflight selects isolated Stage 1
- **THEN** the presiding workflow resolves its current harness, model, and reasoning as the Producer of the preceding mutation handoff immediately before applying the profile mapping and freezing the packet

### Requirement: Unusable producer configuration asks one owner question
Context-integrated Stage 1 SHALL NOT perform the Producer lookup for reviewer selection. An owner-requested isolated Stage 1 SHALL select its reviewer from model roles like an automatic one. Missing, unsupported, or internally ambiguous configuration SHALL stop dispatch and require one owner decision: the exact supported model and reasoning row to use, recorded as owner-provided, selected-only, and non-actual.

#### Scenario: Producer configuration is unusable
- **WHEN** current configuration is missing, unsupported, or internally ambiguous for automatic dispatch
- **THEN** dispatch stops for one owner-selected supported model and reasoning row, recorded as owner-provided, selected-only, and non-actual

### Requirement: Earlier configuration transitions stay diagnostic
An earlier configuration transition in the same thread MAY be retained as
diagnostic evidence but SHALL NOT replace an unambiguous current value or
create a mixed-producer row.

#### Scenario: Earlier configuration transition exists
- **WHEN** an earlier configuration transition exists in the same thread
- **THEN** it remains diagnostic evidence and does not replace an unambiguous current value or create a mixed-producer row

### Requirement: Isolated review packets contain only current claim-relevant material
The packet for an isolated Stage 1 SHALL be the Stage 1 contract, the helper-built review identity (review kind, change, branch, checkpoint and, for Change Review, the review baseline) and any owner feedback to assess. The reviewer SHALL read the normative artifacts, the diff from the baseline and the evidence from the named checkpoint itself. The packet SHALL NOT carry presiding-agent summaries, claim maps, risk lists, evidence indexes, conversations or validation output.

#### Scenario: Complete delivery reaches Change Review
- **WHEN** a complete or effectively new delivery reaches Change Review
- **THEN** preflight routes Stage 1 to one isolated reviewer with the contract and review identity, and the reviewer reads the delivery from the named checkpoint

### Requirement: Bounded correction packets establish scope and reusable evidence
For a bounded correction the workflow SHALL also establish the exact
correction scope, retained accepted findings, and evidence that remains
reusable.

#### Scenario: Correction is exactly bounded
- **WHEN** a reviewed result returns with an exact correction scope and a
  reliable retained baseline
- **THEN** Stage 1 rechecks only that scope in the presiding workflow context
  and does not dispatch an isolated reviewer

#### Scenario: Reliable bounded correction returns
- **WHEN** an exact correction returns against a reliable accepted baseline
- **THEN** the recheck is context-integrated and limited to that scope

### Requirement: One run dispatches at most one isolated Stage 1 per baseline
One governed run SHALL dispatch at most one isolated Stage 1 for the same
target and review baseline. A finding SHALL NOT start another reviewer. Any
internal isolated-review key needed to enforce that invariant SHALL exist only
in the operational record contract and SHALL NOT be exposed as a user-facing
budget concept.

#### Scenario: Reviewer finding warrants broad correction
- **WHEN** a Stage 1 finding would require correction beyond the frozen bounded
  scope
- **THEN** Stage 2 routes requalification or Change Update rather than silently
  broadening the bounded recheck

### Requirement: Review terms are defined before Stage 2 relies on them
The standard SHALL define `review target`, `review baseline`, and `protected
meaning` before Stage 2 relies on them. Protected meaning SHALL mean the
settled consequential intent and constraints preserved by current approval and
recovered from the authoritative roadmap, stable complete plan, accepted
specifications, and recorded owner decisions or accepted dispositions. An
unaccepted finding or recommendation SHALL remain advisory, and delivery
evidence SHALL NOT silently redefine intent.

#### Scenario: Reviewer finding warrants broad correction
- **WHEN** a Stage 1 finding would require correction beyond the frozen bounded
  scope
- **THEN** Stage 2 routes requalification or Change Update rather than silently
  broadening the bounded recheck

### Requirement: Deep and Adversarial review compose read-only Explore without effects
Deep challenge and Adversarial premise review SHALL compose `openspec-explore`
as a read-only Stage 1 probe of premises, counterexamples, alternatives, and
trade-offs. That composition SHALL NOT create artifacts, implement work,
auto-capture ideas, receive the authoring conversation or private reasoning,
disposition findings, or mutate the plan.

#### Scenario: Higher-intensity review explores alternatives
- **WHEN** Roadmap or Plan Review selects Deep challenge or Adversarial premise review
- **THEN** it uses read-only OpenSpec Explore and receives only evidence and alternatives back into Stage 1

### Requirement: Stage 1 inspects completeness compliance intent fidelity and governance integrity
Stage 1 SHALL also inspect completeness, correctness, omissions, inaccuracies,
unintended effects, unfinished work, unnecessary complexity, redundancy,
clarity, maintainability, compliance with project and kit instructions,
standards, and documentation, fidelity to underlying human intent without
over-literal or over-broad substitution, and governance integrity including
authority, scope, evidence, checkpoint, dependency, route, and acceptance
gaps.

#### Scenario: Verify Change reports an implementation defect
- **WHEN** Change Review Stage 1 receives an upstream verification finding
- **THEN** it preserves that agent source and Stage 2 dispositions it with any human or review-workflow input

#### Scenario: Finding requires a material plan change
- **WHEN** impact assessment shows that the proposed correction changes a settled consequential plan element
- **THEN** Stage 2 records the complete affected-surface set and routes Change Update only after the exact authority is qualified

### Requirement: Plan and Change Review obtain findings through their composed processes
Plan Review SHALL obtain agent findings through its proportional review
process. Change Review SHALL explicitly compose upstream
`openspec-verify-change`. Only an isolated Stage 1 SHALL run outside the
presiding context.

#### Scenario: Verify Change reports an implementation defect
- **WHEN** Change Review Stage 1 receives an upstream verification finding
- **THEN** it preserves that agent source and Stage 2 dispositions it with any human or review-workflow input

### Requirement: Human input goes directly to Stage 2 with its source preserved
Preflight SHALL preserve eligible human Feedback and qualified Direction and
send it directly to **Stage 2 — assess, decide, and route**. Stage 2 SHALL
preserve source and SHALL NOT collapse Feedback into Direction.

#### Scenario: Qualified human Direction is supplied
- **WHEN** Stage 2 receives Direction that exactly authorizes one correction
- **THEN** Stage 2 still verifies scope, protected meaning, consequences, and safety before routing mutation

#### Scenario: Human and agent findings concern the same defect
- **WHEN** Stage 2 receives human Feedback and a Stage 1 finding about the same surface
- **THEN** the wrapper preserves both sources and may record one evidence-backed disposition without treating either source as mutation authority

### Requirement: Stage 2 verifies each item and recovers its decision context
For every human or Stage 1 item Stage 2 SHALL state the concern or
alternative; verify the claim; identify what the response would change and
every requirement, behavior, dependency, proof, or risk affected directly;
recover relevant approved decisions, evidence, rationale, assumptions,
constraints, and rejected paths; inspect current delivery evidence when
relevant.

#### Scenario: Finding is rejected after impact assessment
- **WHEN** verified evidence shows a received finding is incorrect, already satisfied, or would harm protected meaning
- **THEN** Stage 2 records `reject`, the evidence and recommendation, and no mutation

#### Scenario: Qualified human Direction is supplied
- **WHEN** Stage 2 receives Direction that exactly authorizes one correction
- **THEN** Stage 2 still verifies scope, protected meaning, consequences, and safety before routing mutation

### Requirement: Stage 2 classifies records and routes each item
For every human or Stage 1 item Stage 2 SHALL also classify `no change`,
`local correction`, `plan correction`, `strategic correction`, or `separate
outcome`; record `accept`, `reject`, `defer`, or `pending owner decision`;
form one governing response; determine available authority and any owner
decision; and produce the exact affected-surface set and lifecycle route.

#### Scenario: Finding is rejected after impact assessment
- **WHEN** verified evidence shows a received finding is incorrect, already satisfied, or would harm protected meaning
- **THEN** Stage 2 records `reject`, the evidence and recommendation, and no mutation

#### Scenario: Finding requires a material plan change
- **WHEN** impact assessment shows that the proposed correction changes a settled consequential plan element
- **THEN** Stage 2 records the complete affected-surface set and routes Change Update only after the exact authority is qualified

### Requirement: Stage 2 classifies roadmap impact for accepted meaning changes
For every accepted response that could change complete-plan or roadmap
meaning, Stage 2 SHALL also classify roadmap impact as `no roadmap change`,
`current-item roadmap update`, or `strategic roadmap change` and include that
result, its evidence, authority, exact roadmap paths, and route in the
governing recommendation.

#### Scenario: Accepted response may change roadmap meaning
- **WHEN** Stage 2 accepts a response that could change complete-plan or roadmap meaning
- **THEN** it classifies roadmap impact and includes that result, its evidence, authority, exact roadmap paths, and route in the governing recommendation

### Requirement: Each response class routes to its owner
`no change` SHALL record the reason and perform no mutation. `local
correction` SHALL route the exact same-owner mutation. `plan correction` SHALL
route Change Update and Plan Review. `strategic correction` SHALL route
Roadmap Develop. `separate outcome` SHALL route a distinct change or roadmap
item rather than expanding the reviewed target.

#### Scenario: Finding is rejected after impact assessment
- **WHEN** verified evidence shows a received finding is incorrect, already satisfied, or would harm protected meaning
- **THEN** Stage 2 records `reject`, the evidence and recommendation, and no mutation

#### Scenario: Finding requires a material plan change
- **WHEN** impact assessment shows that the proposed correction changes a settled consequential plan element
- **THEN** Stage 2 records the complete affected-surface set and routes Change Update only after the exact authority is qualified

### Requirement: Roadmap impact classes use separately qualified Roadmap Develop
`no roadmap change` SHALL require no canonical roadmap edit. Any `current-item
roadmap update` or `strategic roadmap change` SHALL use separately qualified
Roadmap Develop, not a bundled change-lineage write.

#### Scenario: Roadmap impact is classified
- **WHEN** Stage 2 classifies roadmap impact
- **THEN** `no roadmap change` requires no canonical roadmap edit and any roadmap update uses separately qualified Roadmap Develop rather than a bundled change-lineage write

### Requirement: Only material plan or delivery corrections use the change correction route
Only an actual material protected-plan/delivery correction SHALL require
Change Update, Plan Review, authorized Change Execute and Change Review.
Strategy-only revision SHALL not require those change corrections or
automatically reclassify an initiated change; genuine authority and delivery
stops remain.

#### Scenario: Finding requires a material plan change
- **WHEN** impact assessment shows that the proposed correction changes a settled consequential plan element
- **THEN** Stage 2 records the complete affected-surface set and routes Change Update only after the exact authority is qualified

### Requirement: Classification scope and checkpoint procedure each have one owner
Change Boundaries SHALL own only whether a proposed correction remains within
the current change, requires roadmap work, or has become a separate outcome.
Review Preflight SHALL own review-scope classification and Stage 1 selection.
Operations SHALL contain the detailed Git checkpoint procedure.

#### Scenario: Review has no material item
- **WHEN** Stage 1 returns no material finding and no supplied human item requires disposition or correction
- **THEN** the review owner skips the Stage 2 item loop, records any supplied nonblocking input, completes scoped validation and applicable evidence or acceptance-readiness checks, and returns the stable result

### Requirement: Evidence gaps and acceptance labels are handled by lifecycle
Stage 1 SHALL inspect existing evidence and identify gaps. Stage 2 SHALL
decide each gap's consequence, owner, invalidation, and route. Whole-plan
review SHALL assess every planned Automated Evidence and Human Acceptance
label; bounded review SHALL assess only affected labels. Plan Review SHALL
explain later proof and owner obligations without marking either passed.
Change Review SHALL verify actual results and present remaining Human
Acceptance only after stable Stage 2.

#### Scenario: Review has no material item
- **WHEN** Stage 1 returns no material finding and no supplied human item requires disposition or correction
- **THEN** the review owner skips the Stage 2 item loop, records any supplied nonblocking input, completes scoped validation and applicable evidence or acceptance-readiness checks, and returns the stable result

#### Scenario: Verify Change reports an implementation defect
- **WHEN** Change Review Stage 1 receives an upstream verification finding
- **THEN** it preserves that agent source and Stage 2 dispositions it with any human or review-workflow input

### Requirement: Impact assessment informs authority and routing follows the complete method
Impact assessment and recommendation SHALL inform authority qualification but SHALL NOT themselves grant authority. Stage 2 SHALL route a stable result, bounded correction, exact owner decision, missing authority, or lifecycle requalification only after the shared Stage 2 impact-assessment method is complete.

#### Scenario: Finding is rejected after impact assessment
- **WHEN** verified evidence shows a received finding is incorrect, already satisfied, or would harm protected meaning
- **THEN** Stage 2 records `reject`, the evidence and recommendation, and no mutation

### Requirement: Material corrections trace protected meaning through affected owners
For a material accepted correction, Stage 2 SHALL trace changed protected
meaning through the smallest materially affected authoritative owner set,
including accepted scenarios, roadmap constraints, canonical documentation,
evidence and acceptance claims, and prior conclusions. Unresolved
authoritative contradiction SHALL prevent stable return.

#### Scenario: Named finding is fixed but an affected owner conflicts
- **WHEN** the direct finding is fixed while another live authoritative owner retains the superseded rule
- **THEN** Stage 2 keeps the result unstable and routes the complete affected correction

### Requirement: Unqualified corrections stop and Stage 2 writes only review records
If a bounded correction lacks qualified protected meaning, scope, paths, permissions, effects, risk, acceptance consequences, settled human choice or review return, the wrapper SHALL stop for the exact missing authority, human decision, strategic route, or independent outcome. Isolated Stage 1 SHALL remain read-only. Stage 2 MAY write only review records and checkpoint them through the operations standard while remaining read-only for reviewed meaning and delivery.

#### Scenario: Review proposes a materially different approach
- **WHEN** a correction would change protected intent, architecture, risk, external effect, or another consequential decision outside existing authority
- **THEN** Stage 2 stops with an impact assessment, recommendation, and exact authority or human decision required

### Requirement: Mutation workflows check their own work while review decides stability
A mutation workflow SHALL check its own work and return facts, while Preflight
selects Stage 1 and Stage 2 decides whether the corrected target is stable.

#### Scenario: Review finds a bounded accuracy defect
- **WHEN** Stage 2 verifies an error whose exact correction preserves the authorized plan and remains within presiding-workflow authority
- **THEN** it routes the owning mutation workflow automatically and sends the returned factual packet through Preflight before deciding stability

#### Scenario: Agent finding suggests a fix
- **WHEN** the review workflow records a suggested remedy
- **THEN** Stage 2 treats the remedy as advice and relies only on separately qualified authority before routing mutation

### Requirement: Preflight verifies returned facts and classifies the return
Preflight SHALL verify the returned mutation facts against Git, durable records, and the review baseline and classify the return as bounded, effectively new, or unbounded before selecting Stage 1. It SHALL review every changed surface and repeat earlier proof only when the change alters evidence or assumptions that proof relied on. Merely recording an already-decided disposition SHALL NOT reopen the reviewed claim.

#### Scenario: Preflight classifies a bounded return
- **WHEN** Update or Execute returns complete facts whose effects remain reliably bounded against the review baseline
- **THEN** Preflight records `bounded` before limiting Stage 1 to changed and directly affected context

#### Scenario: Mutation cannot bound its consequences
- **WHEN** the return records unresolved or unbounded impact
- **THEN** the review owner refuses a bounded pass and routes requalification

### Requirement: Bounded corrections converge in at most two batches
The review owner SHALL complete Stage 1 before mutation, disposition all findings into one consolidated batch, and perform the bounded recheck without a reviewer. It MAY permit one further batch only for a defect introduced or exposed by the first. The count SHALL run across baselines and sessions until a reset. At the limit Stage 2 SHALL route no correction and stop for requalification, an authority gap, or an owner decision packet unless the record holds the owner's decision to continue.

#### Scenario: Bounded recheck finds another defect
- **WHEN** the first bounded recheck finds a defect newly introduced or exposed by the consolidated batch
- **THEN** Stage 2 may route one follow-up batch and SHALL stop if another blocking cycle remains

#### Scenario: Limit reached
- **WHEN** Stage 2 in round 3 finds another blocking item
- **THEN** it routes no correction and returns an owner decision packet naming what is blocking, the corrections tried, the options and a recommendation

#### Scenario: New session does not reset the count
- **WHEN** a review continues without the owner in a different session or against a new baseline
- **THEN** it reads the earlier round sections and continues the same count

### Requirement: Correction returns identify the reconciled affected authority
The mutation factual return SHALL identify the reconciled affected-authority
set and any unresolved authoritative conflict introduced by the correction.

#### Scenario: Correction return has unresolved authority
- **WHEN** a correction changes protected meaning and leaves an affected accepted owner unresolved
- **THEN** the return names the owner and Preflight cannot treat the correction as stable

### Requirement: A run finalizes one durable commit before reliance
Before substantive review or another meaningful dependency relies on a
checkpoint identity, the run SHALL finalize one durable commit containing its
initial mutation, review records, consolidated correction batch, bounded
recheck, and any permitted newly introduced-defect follow-up when every
amendment-safety predicate passes.

#### Scenario: Review record changes during an active run
- **WHEN** the working commit is scope-clean, dependency-free `HEAD`, no substantive review or other meaningful reliance has used its identity, and conservative fresh evidence establishes that it is not currently reachable from the declared publishing refs
- **THEN** Stage 2 follows Operations to amend the review record into that commit rather than creating a record-only commit

#### Scenario: Change Review enters automatically from Change Execute
- **WHEN** Change Review has not yet fixed the working identity as its substantive baseline or result and adds records during automatic review of a safe `execute:` working commit
- **THEN** it amends those records into that commit, preserves the `execute:` prefix and message, and does not create a separate `review:` commit

### Requirement: Relied-upon checkpoints are immutable and later work uses linked successors
Once substantive review uses the identity as its baseline or result, or another meaningful reliance boundary is crossed, that checkpoint SHALL remain immutable regardless of its publication or Git dependency state. Qualified later work SHALL use coherent linked successor batches under the canonical Operations checkpoint procedure.

#### Scenario: Substantive review relies on the checkpoint
- **WHEN** Plan Review or Change Review uses a checkpoint identity as its substantive baseline or result
- **THEN** the workflow preserves that identity and places the current coherent authorized correction batch in one linked successor

### Requirement: Operations owns one checkpoint decision table
The operations-and-handoffs standard SHALL exclusively own one instructional
checkpoint decision table, placed before the numbered commit procedure so it
visibly selects the action that procedure performs, covering staging,
working-commit creation, reliance, safe amendment, conservative current-ref
publication/dependency checks, validation, finalization, and the manual
record-only review exception.

#### Scenario: Reader locates the complete checkpoint procedure
- **WHEN** a reader follows the Operations checkpoint mechanics
- **THEN** the complete numbered ordinary-Git procedure appears in its own section and its pre-amendment action links to the sibling publication-evidence detail

### Requirement: Reliance is decided first and workflows supply only thin checkpoint inputs
The workflow SHALL decide meaningful reliance before evaluating whether the
remaining amendment-safety predicates permit amendment. Each lifecycle
workflow SHALL supply only its exact path set, evidence dependencies, prefix,
message, handoff, stop conditions, and thin reference to that table. Missing
required operational evidence SHALL fail closed.

#### Scenario: Provisional hash was mentioned during the run
- **WHEN** commentary or an automatic packet merely narrates the current working hash before substantive review uses it and no other reliance, dependent commit, or publishing ref exists
- **THEN** the narration does not justify a successor and the workflow applies the remaining amendment-safety predicates to the provisional working commit

### Requirement: Unrelied working commits absorb same-run records and corrections
When the current working commit is unpublished `HEAD`, no actual dependent
commit names it as parent, all dirt is run-owned, no substantive review,
evidence, acceptance, identity-bearing durable handoff, downstream work,
publication, or other meaningful reliance has used its identity, and the
remaining amendment-safety checks pass, every automatic review record and
same-run correction SHALL amend that commit while preserving its mutation
prefix and message.

#### Scenario: Review record changes during an active run
- **WHEN** the working commit is scope-clean, dependency-free `HEAD`, no substantive review or other meaningful reliance has used its identity, and conservative fresh evidence establishes that it is not currently reachable from the declared publishing refs
- **THEN** Stage 2 follows Operations to amend the review record into that commit rather than creating a record-only commit

#### Scenario: Change Review enters automatically from Change Execute
- **WHEN** Change Review has not yet fixed the working identity as its substantive baseline or result and adds records during automatic review of a safe `execute:` working commit
- **THEN** it amends those records into that commit, preserves the `execute:` prefix and message, and does not create a separate `review:` commit

### Requirement: Handoff narration does not create reliance and final identity is reported last
Crossing between mutation and automatic review, creating the commit on the
default branch, or merely narrating its provisional hash before substantive
review SHALL NOT by itself make the commit depended upon, final, relied upon,
or unsafe to amend. The final commit identity SHALL be reported only after the
last amendment and stable return.

#### Scenario: Provisional hash was mentioned during the run
- **WHEN** commentary or an automatic packet merely narrates the current working hash before substantive review uses it and no other reliance, dependent commit, or publishing ref exists
- **THEN** the narration does not justify a successor and the workflow applies the remaining amendment-safety predicates to the provisional working commit

### Requirement: Amendment captures its predecessor and resolves one publishing remote
Immediately before amendment, the workflow SHALL capture the predecessor
commit and intended tree and resolve one publishing remote using the branch's
`pushRemote`, then `remote.pushDefault`, then the branch's configured remote.

#### Scenario: Published predecessor is detected before amendment
- **WHEN** a fresh publication check finds that the working commit is an ancestor of a declared publishing ref
- **THEN** the workflow preserves that commit, refuses amendment, and routes only separately qualified coherent work through the applicable successor or stop boundary

### Requirement: Unconfigured remotes may be local-only while ambiguous topology is unsafe
A repository with no configured remote MAY establish local-only current
status. More than one plausible publishing destination, differing fetch and
push endpoints, multiple URLs, a restricted or excluding fetch refspec, or
absence of a full remote-head mapping SHALL be ambiguous and unsafe to amend.

#### Scenario: Publication status cannot be established
- **WHEN** the selected publishing destination has differing fetch and push endpoints, multiple plausible remotes, restricted ref coverage, a failed refresh, or another unavailable, ambiguous, or stale fact
- **THEN** the workflow fails closed without amendment and reports the exact missing evidence and safe successor or stop boundary

### Requirement: A fresh remote refresh checks predecessor containment before amendment
For the one supported common remote topology, the workflow SHALL perform one
fresh refresh of the selected named remote immediately before amendment and
determine whether the predecessor is an ancestor of any mapped remote-tracking
branch. Positive containment, failed refresh, unavailable or ambiguous
configuration, or evidence that is no longer current SHALL make amendment
unsafe.

#### Scenario: Published predecessor is detected before amendment
- **WHEN** a fresh publication check finds that the working commit is an ancestor of a declared publishing ref
- **THEN** the workflow preserves that commit, refuses amendment, and routes only separately qualified coherent work through the applicable successor or stop boundary

#### Scenario: Publication status cannot be established
- **WHEN** the selected publishing destination has differing fetch and push endpoints, multiple plausible remotes, restricted ref coverage, a failed refresh, or another unavailable, ambiguous, or stale fact
- **THEN** the workflow fails closed without amendment and reports the exact missing evidence and safe successor or stop boundary

### Requirement: Publication absence is bounded and recorded
Absence establishes only that the predecessor is not currently reachable from
the declared freshly observed publishing refs; it SHALL NOT be reported as
proof that the commit was never published historically or sent to an
undeclared destination. The workflow SHALL record the command class, selected
remote identity without unsafe raw values, observed ref relationship, result,
and limitation.

#### Scenario: Former publication is no longer visible
- **WHEN** a commit was previously published but the observed publishing ref moved or was deleted before the current check
- **THEN** the workflow reports only the bounded current-ref result and limitation and does not claim that Git proved the commit was never published

### Requirement: Publication evidence never overrides reliance and its check precedes final verification
Publication evidence SHALL NOT override a reliance boundary already
established before the publication check. The fresh publication-evidence check
SHALL be a distinct numbered procedure action immediately before final safety
verification and amendment.

#### Scenario: Published predecessor is detected before amendment
- **WHEN** a fresh publication check finds that the working commit is an ancestor of a declared publishing ref
- **THEN** the workflow preserves that commit, refuses amendment, and routes only separately qualified coherent work through the applicable successor or stop boundary

### Requirement: The numbered checkpoint procedure has its own section
The complete numbered ordinary-Git procedure SHALL be its own section, sibling
to the detailed publication-evidence section, and SHALL link to that detail
from the pre-amendment action.

#### Scenario: Reader locates the complete checkpoint procedure
- **WHEN** a reader follows the Operations checkpoint mechanics
- **THEN** the complete numbered ordinary-Git procedure appears in its own section and its pre-amendment action links to the sibling publication-evidence detail

### Requirement: No post-amendment recheck is claimed and the concurrency limit is stated
The workflow SHALL NOT perform a second publication recheck after amendment or
claim to close the interval in which another process may publish. It SHALL
state that concurrency limitation. Fast-forward-only pull guidance may stop
rather than merge when later synchronization discovers divergence, but it does
not replace the pre-amendment check.

#### Scenario: Another process publishes after the fresh check
- **WHEN** another process publishes after the distinct pre-amendment publication-evidence action
- **THEN** the workflow makes no post-amendment recheck or race-closure claim and reports this concurrency interval as a limitation

#### Scenario: User enables fast-forward-only pull
- **WHEN** a user applies the documented fast-forward-only Git configuration and local and remote histories diverge
- **THEN** editor synchronization stops instead of creating an automatic merge, while the governed workflow still performs its own publication checks

### Requirement: Meaningful reliance finalizes the current checkpoint
A substantive review baseline or result, identity-bearing durable handoff,
qualified stop requiring exact recovery, publication, evidence/reference
dependency, acceptance, downstream use, actual dependent commit, or other
meaningful reliance SHALL finalize and preserve the current checkpoint.

#### Scenario: Substantive review relies on the checkpoint
- **WHEN** Plan Review or Change Review uses a checkpoint identity as its substantive baseline or result
- **THEN** the workflow preserves that identity and places the current coherent authorized correction batch in one linked successor

### Requirement: Correction batches use explicitly linked provisional successors
The current separately authorized coherent correction or acceptance-record
batch SHALL use one explicitly linked successor on the same governed lineage.
Every correction in that batch SHALL amend the successor while it remains
provisional and every amendment-safety predicate passes.

#### Scenario: Qualified work follows an unsafe finalized commit
- **WHEN** a coherent same-owner correction batch is independently qualified after the predecessor run stops
- **THEN** it opens one linked successor for that batch and amends that successor only while it remains provisional and safe

### Requirement: Relied-upon successors are preserved and later batches use the next successor
If that successor later becomes meaningfully relied upon, the workflow SHALL
preserve it. A later independently authorized coherent batch MAY use the next
explicitly linked successor; no lineage-wide one-successor quota applies.

#### Scenario: A relied-upon successor receives a later authorized correction
- **WHEN** a linked correction successor has itself become a substantive review result, publication or reference dependency, accepted result, handoff, downstream dependency, or other meaningful reliance boundary and a later coherent correction batch is independently authorized
- **THEN** the workflow preserves that successor and places the later batch in the next explicitly linked successor rather than amending the relied-upon identity or stopping solely because a predecessor already had a successor

### Requirement: Successors grant no authority and unsafe state fails closed
Successor mechanics SHALL NOT grant correction, review, or lifecycle authority
and SHALL NOT create one commit per finding or record. When no meaningful
reliance establishes qualified continuation but base, tree, ownership,
validation, publication evidence, or another ordinary safety predicate is
unreliable, the workflow SHALL preserve state and fail closed under the
existing stop or qualification rule rather than treating another successor as
automatic permission.

#### Scenario: Working commit cannot be amended safely
- **WHEN** the working commit is relied upon, published, is not `HEAD`, has an actual dependent commit, contains unrelated paths, has an unreliable base, or lacks reliable current publication evidence
- **THEN** the workflow preserves the identity, does not rewrite history, and applies the existing qualified successor or fail-closed boundary according to the reason amendment is unavailable

### Requirement: Manual record-only review may create a review commit
A separate `review:` commit SHALL be permitted only for a manual record-only
review outside an active mutation and review run.

#### Scenario: Manual record-only review is invoked
- **WHEN** no mutation/review run is active and an owner invokes a review that changes only its review record
- **THEN** the workflow may create one `review:` commit under the manual record-only exception

### Requirement: Fast-forward-only guidance stays an Operations note without automation
The canonical Operations mechanics MAY note fast-forward-only pull behavior as
a user-controlled defense so editor synchronization stops on divergence
instead of automatically merging it. Any Operations note SHALL state that the
Kit does not change Git configuration, branch protection, remotes, or
publication state automatically and that fast-forward-only pull does not
replace amendment-safety checks.

#### Scenario: User enables fast-forward-only pull
- **WHEN** a user applies the documented fast-forward-only Git configuration and local and remote histories diverge
- **THEN** editor synchronization stops instead of creating an automatic merge, while the governed workflow still performs its own publication checks

### Requirement: Amendment safety stays out of onboarding guidance
Internal amendment safety SHALL NOT be added to installation/onboarding
guidance or the Kit README.

#### Scenario: Onboarding guidance is maintained
- **WHEN** installation or onboarding guidance or the Kit README is maintained
- **THEN** it omits internal amendment-safety mechanics

### Requirement: The checkpoint release strengthens instructions only
The governed-run checkpoint release SHALL strengthen instructions, user
guidance, and representative regression checks only. The governed-run
checkpoint release SHALL NOT add a post-amendment publication recheck,
automatic publication-race recovery, a checkpoint helper, Git wrapper, hook,
controller, hidden state, default kit-managed worktree, or claim that
structural or disposable-remote tests certify historical non-publication or
universal agent or concurrent-process behavior.

#### Scenario: Another process publishes after the fresh check
- **WHEN** another process publishes after the distinct pre-amendment publication-evidence action
- **THEN** the workflow makes no post-amendment recheck or race-closure claim and reports this concurrency interval as a limitation

### Requirement: The decision table names the package-source dependency example
The table SHALL identify an immutable package-source commit whose package
manifest depends on its hash as a concrete genuine-dependency example:
preserve that source and use one coherent successor for package evidence and
review, rather than amend the source or create one successor per record.

#### Scenario: Package-source commit is consulted
- **WHEN** an agent consults the checkpoint decision table about a package-source commit whose manifest depends on its hash
- **THEN** the table identifies that commit as a genuine dependency to preserve, with one coherent successor for package evidence and review

### Requirement: Cross-owner handoffs and same-context corrections converge safely
A procedural cross-owner mutation handoff alone SHALL NOT freeze an
intermediate identity. An authorized same-context Review record and correction
MAY converge in one destination-mutation checkpoint while each workflow edits
only its own paths. A durable transfer SHALL preserve the exact intermediate
checkpoint; mutation returning to substantive review SHALL commit the
corrected target.

#### Scenario: Same-context correction converges
- **WHEN** Stage 2 authorizes correction in the same governed context and no one requires the record-only SHA
- **THEN** the Review record and mutation converge in one correction checkpoint before substantive re-review

#### Scenario: Correction crosses lifecycle owners
- **WHEN** Change Review routes a roadmap or plan correction before delivery resumes
- **THEN** it finalizes the current delivery run and links separate roadmap, plan, and successor-delivery run commits in dependency order

### Requirement: Automatic review creates no standalone review commit and reviewed checkpoints stay immutable
Automatic Review SHALL NOT create a standalone review-prefixed commit; the
manual record-only exception remains. Published and substantively reviewed
checkpoints remain immutable.

#### Scenario: Change Review enters automatically from Change Execute
- **WHEN** Change Review has not yet fixed the working identity as its substantive baseline or result and adds records during automatic review of a safe `execute:` working commit
- **THEN** it amends those records into that commit, preserves the `execute:` prefix and message, and does not create a separate `review:` commit

#### Scenario: Manual record-only review is invoked
- **WHEN** no mutation/review run is active and an owner invokes a review that changes only its review record
- **THEN** the workflow may create one `review:` commit under the manual record-only exception

### Requirement: Change Review verifies Automated Evidence results
For a whole delivery, Change Review Stage 1 SHALL independently verify the
actual results for every Automated Evidence label; for a bounded delivery it
SHALL verify only affected labels. It SHALL send any proof gap through Stage
2.

#### Scenario: Delivery review reaches acceptance readiness
- **WHEN** Change Review Stage 1 has verified Automated Evidence and Stage 2 has no blocking item
- **THEN** Change Review presents and resolves only the remaining Human Acceptance obligations

### Requirement: Change Review resolves remaining Human Acceptance after stable Stage 2
After Stage 2 is stable, Change Review SHALL determine acceptance readiness,
present every remaining Human Acceptance label with relevant evidence,
expected result, and safe alternatives, and accept a combined owner response
or guide the owner item by item. It SHALL NOT infer acceptance.

#### Scenario: Delivery review reaches acceptance readiness
- **WHEN** Change Review Stage 1 has verified Automated Evidence and Stage 2 has no blocking item
- **THEN** Change Review presents and resolves only the remaining Human Acceptance obligations

### Requirement: The decision owner presents an adaptive conversational explanation
The workflow that owns the user's decision SHALL present the proposed meaning
as a natural, conversational explanation adapted to the user's inferred
intent, familiarity, expectations, and the decision's complexity, novelty,
uncertainty, risk, and consequence. It SHALL use the clearest suitable
structure for the case, including prose, sections, lists, comparisons, or a
combination.

#### Scenario: Simple initiation is explained concisely
- **WHEN** a directly supported, low-complexity change has few material consequences and no credible unresolved alternative
- **THEN** Change Initiate presents a short natural explanation containing every applicable decision detail and the brief authorization footer without padding it to a fixed template

#### Scenario: Complex initiation receives sufficient detail
- **WHEN** a proposed change contains consequential design choices, uncertainty, dependencies, or several credible alternatives
- **THEN** Change Initiate explains those matters at the depth needed for informed agreement without being constrained to fixed headings, order, or length

### Requirement: The explanation conveys the recommendation evidence and protected meaning
The explanation SHALL contain enough applicable detail for the owner to understand and confidently confirm or correct:
- the practical recommendation, intended outcome, and why it is proposed;
- direct evidence, assumptions, recommendations, unresolved points, credible
  alternatives, and limitations when they materially affect the decision;
- the protected meaning that changes and the meaning, boundaries, and
  non-goals that remain unchanged;

#### Scenario: Complex initiation receives sufficient detail
- **WHEN** a proposed change contains consequential design choices, uncertainty, dependencies, or several credible alternatives
- **THEN** Change Initiate explains those matters at the depth needed for informed agreement without being constrained to fixed headings, order, or length

#### Scenario: Review proposes a protected-meaning correction
- **WHEN** Review Stage 2 determines that a finding warrants a correction that changes protected meaning
- **THEN** review presents the practical recommendation, concrete before-and-after meaning, affected and preserved surfaces, material consequences and uncertainty, exact owner decision, and correction-and-review route before requesting confirmation or routing any mutation lacking exact prior authority

### Requirement: The explanation conveys the objective consequences and exact decision
The explanation SHALL also contain enough applicable detail for the owner to understand and confidently confirm or correct:
- the governing roadmap objective and item or legitimate standalone owner
  objective;
- affected artifacts and direct dependency, risk, documentation, evidence,
  acceptance, roadmap, and other material consequences; and
- the exact owner decision, planning effects, mutation surfaces, excluded
  authority, and proposed lifecycle sequence.

#### Scenario: Complex initiation receives sufficient detail
- **WHEN** a proposed change contains consequential design choices, uncertainty, dependencies, or several credible alternatives
- **THEN** Change Initiate explains those matters at the depth needed for informed agreement without being constrained to fixed headings, order, or length

#### Scenario: Roadmap authoring emphasizes strategy
- **WHEN** Roadmap Develop is ready to establish or revise protected strategy
- **THEN** its adaptive explanation makes the objective, sequencing rationale, dependencies, boundaries, and next usable states understandable before the first protected write

### Requirement: A metadata footer summarizes scope and labels the requested sequence
The explanation SHALL end with a brief, consistently ordered metadata footer
that identifies scope, authority, intended mutation surfaces, excluded
authority, and sequence. Before approval the sequence SHALL be labeled
`Requested sequence`; `Authorized sequence` SHALL be used only when exact
earlier Direction already supplies that authority or in the preserved
post-confirmation record.

#### Scenario: Pre-approval sequence is not represented as authorized
- **WHEN** the workflow presents a confirmation because the proposed lifecycle sequence has not yet received exact approval
- **THEN** the metadata footer labels it `Requested sequence` and does not imply authority that the confirmation is seeking

### Requirement: The footer supplements and never replaces the decision explanation
The footer SHALL supplement rather than replace the decision explanation.
Material paths, consequences, uncertainty, or exclusions SHALL remain in the
conversational explanation when moving them to the footer would make the
decision harder to understand. A complete impact inventory without the
governing recommendation and requested owner decision SHALL NOT be sufficient.

#### Scenario: Complete impact inventory lacks a governing explanation
- **WHEN** a preview lists every affected requirement and file but does not explain the practical recommendation or owner decision
- **THEN** the inventory is supporting detail and cannot by itself satisfy the confirmation requirement

### Requirement: Protected planning writes stop for owner confirmation and approval is bounded
Before the first roadmap/support write, change scaffold or planning-artifact
write, or complete-plan correction, the workflow SHALL stop for owner
confirmation or revision unless an earlier exact Direction already confirms
the complete applicable meaning and sequence. Approval authorizes only the
stated planning writes and SHALL NOT authorize implementation, external
effects, acceptance, or a later unnamed phase.

#### Scenario: Change initiation would establish protected meaning
- **WHEN** Change Initiate has completed read-only outcome and roadmap qualification but has not run mutation admission, created a change scaffold, or written a planning artifact
- **THEN** it presents the adaptive change-framing explanation and requested-sequence footer and stops for owner confirmation unless exact prior Direction already covers the complete meaning and sequence; after confirmation it runs the required admission immediately before its admitted mutation

#### Scenario: Roadmap authoring would establish protected strategy
- **WHEN** Roadmap Develop is ready to write new or corrected protected roadmap meaning
- **THEN** it presents the same adaptive canonical explanation at the strategy boundary before the first roadmap or support-surface write

#### Scenario: Owner corrects the preview
- **WHEN** the owner says that a preview misstates the desired outcome, changed meaning, stable boundary, consequence, or route
- **THEN** the workflow revises the explanation and seeks confirmation of the corrected meaning before any protected write

### Requirement: Confirmation is preserved in existing records and consumed by lifecycle workflows
The workflow SHALL preserve the exact explanation, confirmation source, and
authorized sequence in its existing lifecycle-appropriate record and frozen
scope packet; it SHALL NOT create a separate confirmation artifact. Roadmap
Develop, Change Initiate, and Change Update SHALL each consume and link to
this canonical planning-standard rule while stating only its phase-specific
timing and consequence.

#### Scenario: Owner approves an exact correction sequence
- **WHEN** the owner confirms the proposed protected meaning and explicitly authorizes named later workflow steps
- **THEN** the workflow records and reuses only that exact meaning and sequence without requesting redundant approval while no new material choice appears

### Requirement: Review presents meaning-changing corrections before routing Update
When Feedback, a broad correction request, or an agent interpretation could
change protected meaning, the presiding Review Stage 2 SHALL prepare and
present the adaptive explanation before routing Change Update. It SHALL
preview each intended correction concretely, including what changes, which
surfaces and consequences it affects, what protected meaning remains stable,
and the exact owner decision and route.

#### Scenario: Review proposes a protected-meaning correction
- **WHEN** Review Stage 2 determines that a finding warrants a correction that changes protected meaning
- **THEN** review presents the practical recommendation, concrete before-and-after meaning, affected and preserved surfaces, material consequences and uncertainty, exact owner decision, and correction-and-review route before requesting confirmation or routing any mutation lacking exact prior authority

#### Scenario: Broad feedback has consequential interpretations
- **WHEN** addressing owner feedback requires the agent to choose new protected behavior, ownership, authority, architecture, or lifecycle meaning
- **THEN** the presiding review presents the adaptive decision explanation and stops before Change Update until the owner approves or revises it

### Requirement: The governing explanation precedes impact detail and Update consumes inherited confirmation
The governing explanation SHALL precede and remain distinct from its
supporting impact detail, authorization summary, state declaration, and
footer. Change Update SHALL normally consume that exact authorized correction
and inherited confirmation without briefing the owner again.

#### Scenario: Update inherits complete correction authority
- **WHEN** Change Update receives an exact correction packet containing the complete confirmed meaning and Update-to-Plan-Review sequence
- **THEN** Update performs its admission checks and correction without presenting a redundant confirmation

### Requirement: Update fails incomplete review packets and presents only when designated
An incomplete review-origin correction packet SHALL fail Update admission and
return to its presiding Review Stage 2 or Governance requalification without
an Update-owned briefing. Update SHALL present the adaptive explanation only
when an exact direct Governance route designates Update as the confirmation
presenter. Feedback or general direction such as “address these comments”
SHALL NOT by itself approve the interpreted result.

#### Scenario: Update detects incomplete inherited authority
- **WHEN** Change Update's admission check finds that the inherited packet does not cover the complete meaning or Update/Review sequence
- **THEN** Update stops without mutation or briefing and returns the defect to the presiding Review Stage 2 or Governance requalification

#### Scenario: Direct Governance route designates Update as presenter
- **WHEN** an exact qualified Governance route requires owner confirmation and explicitly assigns its presentation to Change Update
- **THEN** Update presents the adaptive explanation and stops for confirmation before mutation

#### Scenario: Broad feedback has consequential interpretations
- **WHEN** addressing owner feedback requires the agent to choose new protected behavior, ownership, authority, architecture, or lifecycle meaning
- **THEN** the presiding review presents the adaptive decision explanation and stops before Change Update until the owner approves or revises it

### Requirement: Frame-reporting controls stay separate from the explanation
The canonical governance state declaration and final lifecycle footer SHALL
remain separate frame-reporting controls. Their fixed operational structure
SHALL NOT dictate the structure of the protected-meaning explanation, and
their presence SHALL NOT justify omitting material confirmation content.
Lifecycle consumers SHALL state only local timing, emphasis, and return route
and SHALL link to this complete shared method.

#### Scenario: Administrative controls remain distinct
- **WHEN** a protected-meaning confirmation is followed by a canonical state declaration or later final footer
- **THEN** each control retains its own purpose and the confirmation remains a natural decision explanation rather than adopting the administrative control's rigid structure

### Requirement: Capture discloses its commit before approval
Before asking the owner to approve a new or enhanced packet, Improvement
Capture SHALL disclose that the local effects include one commit and SHALL
name the proposed `improvement: <short description>` message.

#### Scenario: Commit effect was not approved
- **WHEN** the owner approved packet content but the confirmation did not disclose the local commit effect and proposed message
- **THEN** Improvement Capture stops before committing and requests exact approval for that additional local effect

### Requirement: Capture commits only verified exact packet paths
After Improvement Capture authors the packet and verifies that its paths, file set, material content, boundaries, and effects match the settled owner-approved result, Improvement Capture SHALL stage only those exact packet paths, inspect the staged names and diff, run proportionate validation, and create the disclosed local `improvement:` commit before reporting the capture as durable. Separable unrelated dirt SHALL remain unstaged.

#### Scenario: New improvement packet is checkpointed
- **WHEN** the disclosed local commit effect was approved and the new packet passes post-write fidelity and proportionate validation
- **THEN** Improvement Capture commits only its exact packet paths in one local `improvement:` checkpoint and reports no remote or lifecycle effect

#### Scenario: Unrelated dirt is separable
- **WHEN** an approved packet is ready for checkpoint and unrelated working-tree changes do not affect its files, validation, or evidence
- **THEN** Improvement Capture stages and commits only the exact packet paths and leaves the unrelated changes unstaged

### Requirement: Unsafe capture checkpoints stop with the exact uncommitted state
Failed validation, an unavailable Git repository or identity, a failed commit,
inseparable overlap, or an unresolved fidelity mismatch SHALL stop with the
exact uncommitted state and SHALL NOT produce a checkpoint.

#### Scenario: Improvement packet cannot be checkpointed safely
- **WHEN** fidelity remains mismatched, validation fails, Git or commit identity is unavailable, the commit fails, or packet state cannot be separated safely from overlapping work
- **THEN** Improvement Capture reports the exact uncommitted state and stops without creating a checkpoint or performing any later effect

### Requirement: Capture enhancements create new commits within advisory boundaries
Each later owner-approved enhancement SHALL create a new `improvement:` commit
and SHALL NOT amend the earlier packet checkpoint merely to reduce commit
count. The checkpoint SHALL preserve advisory and non-promotion boundaries.
Its authority SHALL NOT create a branch, push, submit a draft pull request,
merge, adopt the proposal, activate roadmap or change scope, implement work,
or perform another external effect.

#### Scenario: Approved enhancement preserves prior history
- **WHEN** the owner approves an enhancement to an already checkpointed packet and the enhanced result passes fidelity and validation
- **THEN** Improvement Capture creates a new `improvement:` commit and does not amend the earlier packet checkpoint

### Requirement: Kit packet checkpoints continue to the draft-PR publication decision
After a Governance Kit packet checkpoint succeeds, Improvement Capture SHALL
continue to the existing draft-pull-request gate, prepare the exact remote
preview, and request its publication decision. Until that decision is made,
the workflow SHALL report `Approval required` rather than `Complete`. The
exact preview and authorization remain separate from the local checkpoint and
MAY reference it.

#### Scenario: Governance Kit packet has no remote authorization
- **WHEN** a verified Governance Kit packet has a local `improvement:` checkpoint but its previewed push-and-draft-pull-request sequence has not been separately authorized
- **THEN** the workflow presents that exact remote preview, performs no branch or remote mutation, and reports `Approval required` rather than `Complete`

### Requirement: The external Stage 1 route adds no parallel lifecycle and Preflight verifies returns
The external Stage 1 route SHALL reuse the existing frozen and contained
read-only reviewer architecture where applicable and SHALL NOT create a
parallel review lifecycle, a second Stage 2, or a new authority source. On
return, Preflight SHALL verify the packet's workflow, target, repository,
checkpoint, scope, evidence, limitations, and current applicability.

#### Scenario: Packet does not match the reviewed checkpoint
- **WHEN** the returned packet inspected a checkpoint that does not contain the qualified review target
- **THEN** Preflight rejects formal reliance on that result and reopens only the review work affected by the mismatch

#### Scenario: Stage 2 authority remains local
- **WHEN** the external result contains findings and owner discussion
- **THEN** the presiding workflow retains current impact assessment, disposition, authority, routing, record, and acceptance responsibilities

### Requirement: External human entry stays presided and truthfully attributed
A human entry that consumes prior external Stage 1 work SHALL remain presided
in the current context: the presiding governed agent SHALL perform the
required applicability and local-gap determinations and SHALL NOT internally
redispatch or repeat the packet's unchanged substantive inspection. The review
record SHALL identify the external source and limitations truthfully and SHALL
NOT describe the result as an internally isolated OSGK reviewer run.

#### Scenario: Owner returns external Stage 1 work
- **WHEN** the owner supplies an applicable External Governed Work Packet for Roadmap Develop Review, Plan Review, or Change Review and directs the presiding governed workflow to continue
- **THEN** Preflight validates its applicability, the presiding governed agent fills material local gaps, and Stage 2 consumes the substantive result without repeating unchanged Stage 1 work

#### Scenario: External Stage 1 begins before the presiding session
- **WHEN** the owner starts eligible Plan Review or Change Review Stage 1 directly with an external advisory agent
- **THEN** the later presiding review applies the same Preflight, local-gap, truthful-attribution, and Stage 2 composition as for governed-agent-first external work

### Requirement: The presiding review retains all local responsibilities
The presiding review SHALL retain Preflight, coverage and rigor
classification, current applicability, material local or runtime evidence,
Stage 2 assessment and disposition, records, correction routing, acceptance
responsibilities, checkpointing, and all governed effects. It SHALL reopen a
packet conclusion only under the shared concrete-reason rule and only to the
affected extent.

#### Scenario: Stage 2 authority remains local
- **WHEN** the external result contains findings and owner discussion
- **THEN** the presiding workflow retains current impact assessment, disposition, authority, routing, record, and acceptance responsibilities

### Requirement: External findings may carry advisory realization
An external Stage 1 finding MAY include proportionate correction or
remediation realization, affected and preserved artifact or implementation
surfaces, evidence invalidated and preserved, and consequential
host-validation dependencies. That detail SHALL remain advisory. The presiding
review SHALL retain all Stage 2 disposition, authority, routing, record,
stability, and acceptance responsibilities.

#### Scenario: External finding includes realization detail
- **WHEN** an external Stage 1 reviewer can support a material finding and a proportionate correction or remediation shape from inspectable evidence
- **THEN** the finding identifies affected and preserved surfaces, evidence consequences, and remaining host checks without claiming Stage 2 or mutation authority

### Requirement: Stage 2 assesses realization which survives unless narrowed
Stage 2 SHALL assess supplied realization with its finding. Realization
accepted by Stage 2 SHALL remain part of the accepted result unless Stage 2
explicitly rejects, narrows, or supersedes it. Any material divergence and its
evidence consequences SHALL be recorded for the downstream correction or
remediation workflow. Stage 2 SHALL assess finding and realization together,
and accepted realization SHALL survive downstream unless Stage 2 explicitly
rejects, narrows, or supersedes it.

#### Scenario: Stage 2 accepts finding realization
- **WHEN** Stage 2 accepts an external finding and its supported correction or remediation realization
- **THEN** the downstream workflow consumes that realization as prior work together with explicit Stage 2 divergences rather than redesigning it silently

#### Scenario: Stage 2 narrows one prescription
- **WHEN** Stage 2 accepts a finding but narrows one proposed correction
- **THEN** the record states that divergence and downstream work preserves unaffected accepted realization

### Requirement: External Stage 1 normally extends findings into prospective realization
External Stage 1 SHALL normally extend a supported material finding into
proportionate prospective correction or remediation when inspectable evidence
permits useful detail. It SHALL identify affected and preserved surfaces,
proposed replacement meaning or mutations, evidence consequences, and exact
host checks; it SHALL stop only at genuinely unavailable facts.

#### Scenario: External reviewer supplies a usable correction
- **WHEN** inspectable evidence supports both a material finding and concrete correction detail
- **THEN** Stage 1 supplies the conditional mutation prescription before Stage 2

### Requirement: External Plan and Change Review responses lead with a faithful Executive Summary
For external Plan Review and Change Review Stage 1, the returned response
SHALL present `# Executive Summary` immediately before the complete `#
External Governed Work Packet`. The summary SHALL faithfully convey the same
material findings and practical implications and SHALL NOT be a packet field,
second finding set, review stage, Stage 2 disposition, durable canonical
record, or authority grant. The packet SHALL NOT duplicate the owner
briefing.

#### Scenario: Owner summary reflects the full result
- **WHEN** external Plan Review or Change Review Stage 1 returns a substantial result
- **THEN** `# Executive Summary` appears immediately before the complete packet and faithfully summarizes every material finding, likely fix, preserved work, and important uncertainty

#### Scenario: Summary and packet agree
- **WHEN** a material finding appears in the complete external Plan or Change Review packet
- **THEN** its practical meaning appears in the preceding Executive Summary without changing disposition or evidence

### Requirement: Other workflows gain no mandatory Executive Summary preface
The Executive Summary presentation rule SHALL NOT add a mandatory preface for
Change Initiate, Roadmap Develop authoring, Improvement Capture, or Roadmap
Review.

#### Scenario: Roadmap Review keeps its return contract
- **WHEN** external Roadmap Review returns Stage 1 work
- **THEN** it follows its existing review composition without inheriting the Plan/Change-specific mandatory Executive Summary envelope

### Requirement: Review skills expose a stable substantive Stage 1 section
Review skills SHALL expose a stable substantive `Stage 1 — inspect and
challenge` section separate from local Preflight and reviewer setup. The
external advisor SHALL perform only that substantive Stage 1 and triggered
read-only methods. Stage 2 SHALL preserve the actual accepted or narrowed
correction, document draft, task and evidence effects, and explicit divergence
before routing downstream.

#### Scenario: External Stage 1 begins before the presiding session
- **WHEN** the owner starts eligible Plan Review or Change Review Stage 1 directly with an external advisory agent
- **THEN** the later presiding review applies the same Preflight, local-gap, truthful-attribution, and Stage 2 composition as for governed-agent-first external work

#### Scenario: Stage 2 narrows one prescription
- **WHEN** Stage 2 accepts a finding but narrows one proposed correction
- **THEN** the record states that divergence and downstream work preserves unaffected accepted realization

### Requirement: Planning-target review assesses prospective documentation decisions
For a planning target, review SHALL separately assess the prospective
documentation responsibility and proposed result—including durable need,
audience and task, canonical owner and location, consumers and justified local
content, structure and relationships, navigation, followability, actions,
tasks, and proof—and the actual planning artifacts that already exist.

#### Scenario: Planning decision and planning artifact differ
- **WHEN** a Documentation Plan is substantively correct but the planning artifacts that contain it are materially opaque to the owner
- **THEN** review records an actual planning-artifact defect separately from the prospective documentation-governance result

### Requirement: Planning-target review assesses actual planning artifacts separately
Planning-target review SHALL apply applicable Documentation requirements to the actual planning artifacts that already exist, and Planning's owner-readable contract where they carry protected planning meaning. Neither the prospective documentation assessment nor the actual-artifact assessment SHALL be treated as proof of the other.

#### Scenario: Planning decision and planning artifact differ
- **WHEN** a Documentation Plan is substantively correct but the planning artifacts that contain it are materially opaque to the owner
- **THEN** review records an actual planning-artifact defect separately from the prospective documentation-governance result

### Requirement: Delivered-target review establishes the approved documentation baseline
For a delivered target, review SHALL first establish the approved
documentation baseline from the Documentation Plan, tasks, proof obligations,
accepted requirements, and reviewed corrections, and verify that every action
and owner-consumer relationship was delivered.

#### Scenario: Delivered result conforms to a flawed plan
- **WHEN** delivery conforms to the approved Documentation Plan but the actual procedure materially violates an applicable Documentation requirement
- **THEN** review records the normative documentation defect and Stage 2 determines whether it exposes a plan defect or an implementation-only defect

### Requirement: Delivered-target review inspects actual documentation surfaces
Delivered-target review SHALL then independently inspect the smallest complete
actual documentation surface set against all applicable Documentation
requirements. Task completion, resolved links, a named owner, Fresh Reader
evidence, or conformity with a flawed plan SHALL NOT substitute for normative
surface assessment.

#### Scenario: Delivered result conforms to a flawed plan
- **WHEN** delivery conforms to the approved Documentation Plan but the actual procedure materially violates an applicable Documentation requirement
- **THEN** review records the normative documentation defect and Stage 2 determines whether it exposes a plan defect or an implementation-only defect

### Requirement: Lifecycle review assesses actual results without producer or Fresh Reader substitution
Lifecycle review SHALL assess the actual result. It SHALL NOT rerun producer
evaluation as the producer, claim hidden producer process, dispatch Fresh
Reader merely because documentation is affected, treat Fresh Reader as the
lifecycle reviewer, or infer Human Acceptance. Stage 2 SHALL use the existing
classification and routes for implementation, plan, or strategic defects.

#### Scenario: Documentation change does not mandate Fresh Reader
- **WHEN** documentation is material to lifecycle review
- **THEN** review inspects the applicable decision, baseline, and actual artifacts without dispatching Fresh Reader solely because documentation is affected

#### Scenario: Delivered result conforms to a flawed plan
- **WHEN** delivery conforms to the approved Documentation Plan but the actual procedure materially violates an applicable Documentation requirement
- **THEN** review records the normative documentation defect and Stage 2 determines whether it exposes a plan defect or an implementation-only defect

### Requirement: Purpose findings use Change Boundaries and existing response classes
Shared review SHALL use Change Boundaries as the canonical rule and route
findings through existing response classes without creating scope or
authority.

#### Scenario: Advisory mechanism becomes authoritative
- **WHEN** a useful report, diagnostic, or helper is proposed as a mandatory lifecycle dependency based only on technical usefulness
- **THEN** review exposes the role change and requires concrete present necessity plus the applicable owner decision

#### Scenario: Repeated corrections change the approved plan
- **WHEN** individually reasonable corrections together create a material new burden or architecture that the objective and approved plan did not justify
- **THEN** review sends the combined change to the existing lifecycle owner for reconsideration

### Requirement: Missing external evidence is disclosed without a research worker
Missing external evidence SHALL be disclosed and routed through an eligible
manual/external advisory route. No generic worker framework or research-worker
capability is supplied.

#### Scenario: Material external evidence is missing
- **WHEN** the reviewer cannot establish a decision-relevant external fact from its frozen packet and permitted evidence
- **THEN** it reports the limitation for presiding review handling and invents neither research results nor a future research worker

### Requirement: Only the owner selects reviewer configuration by precedence
Only the owner SHALL select the reviewer route and a local reviewer's pair, directly or through model roles and `launch-approval`. After Preflight selects isolation, precedence SHALL be the controlling plan, then current owner Direction, then the role covering the review kind's Stage 1 key under the `launch-approval` setting, which under `always-ask` still asks, then one exact owner question. No agent recommendation, producer lookup or provider default SHALL select a reviewer.

#### Scenario: A controlling plan selects one pair
- **WHEN** automatic isolation is eligible and the controlling plan records a still-supported `local` choice with a pair, or an `external` choice
- **THEN** review uses that choice without reconfirmation and records its plan/checkpoint provenance

#### Scenario: No applicable pair exists
- **WHEN** neither controlling plan, applicable Direction nor a setting that permits launch without a question supplies the route and, for local, an exact pair
- **THEN** review asks the owner and dispatches nothing until the decision exists

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values including xhigh, or earlier thread transitions are available
- **THEN** none selects or raises/caps reviewer settings; unknown producer state does not block an otherwise qualified owner choice

### Requirement: Plan reviewer choices are validated and scoped to their plan
A plan choice SHALL be validated before stability and again before dispatch;
its authority SHALL be scoped to the controlling plan/checkpoint and never
inherited from a superseded, archived, unrelated or earlier review. A
still-valid choice MAY govern repeated eligible reviews unless its lifetime,
support, replacement Direction or decision-critical comparability invalidates
it.

#### Scenario: The same plan governs repeated reviews
- **WHEN** the plan's explicit choice remains controlling and no invalidating condition applies
- **THEN** an eligible later review may reuse it without another confirmation

#### Scenario: A controlling plan selects one pair
- **WHEN** automatic isolation is eligible and the controlling plan records a still-supported `local` choice with a pair, or an `external` choice
- **THEN** review uses that choice without reconfirmation and records its plan/checkpoint provenance

### Requirement: Conflicting Direction routes correction and presided review asks nothing
Current Direction conflicting with a controlling-plan choice SHALL route plan
correction rather than silently override it. Context-integrated/human Stage 1
SHALL ask no reviewer question.

#### Scenario: Current Direction supplies or conflicts with a choice
- **WHEN** current Direction supplies a choice
- **THEN** it applies only when the plan has none; a conflict with the controlling plan or a frozen evidence condition routes correction before dispatch

#### Scenario: Context-integrated review asks no configuration question
- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** no producer lookup, reviewer question or isolated dispatch occurs

### Requirement: Reviewer records distinguish selection from actual configuration
Records SHALL distinguish owner selection source and controlling
plan/checkpoint, selected, requested and independently observed actual
model/reasoning. Unknown actual values SHALL remain unknown. Unsupported,
ambiguous, mismatched or unhonorable choices SHALL stop without substitution and follow the external-reviewer route.
Producer configuration and historical thread transitions MAY remain diagnostic
but SHALL have no selection effect.

#### Scenario: Requested and actual runtime differ or actual is unavailable
- **WHEN** independent runtime evidence differs from the request or is absent
- **THEN** the record keeps selected/requested/actual distinct and applies mismatch refusal or truthful unavailable reporting

#### Scenario: A choice is ambiguous unsupported or unhonorable
- **WHEN** the selected pair is no longer supported or cannot be requested faithfully
- **THEN** dispatch stops with the exact gap and no guessed or silently substituted configuration

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values including xhigh, or earlier thread transitions are available
- **THEN** none selects or raises/caps reviewer settings; unknown producer state does not block an otherwise qualified owner choice

### Requirement: Automatic isolation uses one sanctioned contained mechanism
Automatic isolation SHALL use exactly one sanctioned validated mechanism, the contained `pi-reviewer` Paseo session, with one fresh context without inherited session, fixed cwd/task, only frozen packet and validated configuration, repository-read containment, one labeled advisory result, bounded timeout, session end, cleanup and output validation.

#### Scenario: A qualified sanctioned mechanism exists
- **WHEN** the owner chooses a local reviewer and the `pi-reviewer` profile verifies
- **THEN** it creates exactly one fresh contained read-only reviewer and returns one labeled advisory before the session ends

### Requirement: Isolation failures admit no partial result and selection grants no authority
Failure of required permission, packet, runtime truth, output collection, session
end or cleanup, a stalled reviewer, or expiry of the overall limit SHALL admit no partial result and route to the external reviewer.
A collected result with only format problems is not an output failure; it
follows the presiding usability decision.
Selection SHALL grant no mutation authority.

#### Scenario: Child output deadline cancellation or cleanup fails
- **WHEN** setup or review times out, the result is unlocated, empty or oversized, identity mismatches or the session cannot be ended
- **THEN** no partial review is admitted, cleanup is reported and the external-reviewer route applies

#### Scenario: A collected result has only format problems
- **WHEN** reviewer text is collected but lacks markers or a limitations section
- **THEN** it is returned with its validation problems and the presiding agent records a usable or unusable decision; only an unusable decision applies the external-reviewer route

#### Scenario: Overall deadline expires
- **WHEN** a `start` or `review-poll` call runs at or after 60 minutes from the review's start and the reviewer has not finished
- **THEN** that call ends the session, runs the post-check and reports `review-timeout` with the elapsed time; no partial result is admitted

#### Scenario: Reviewer stalls
- **WHEN** during a `review-poll` call the reviewer's log has not grown for 5 minutes, or the session has failed
- **THEN** the helper ends the session, runs the post-check and reports `review-stalled` with the elapsed time; no partial result is admitted

### Requirement: Future harnesses extend the one interface and Fresh Reader stays absent
Future platform support SHALL add a contained local reviewer profile under this
one authoritative interface, not another profile configuration. Fresh Reader
dispatch SHALL remain absent; historical observations SHALL remain immutable
evidence and writing SHALL use same-context rewrite.

#### Scenario: Another harness gains support
- **WHEN** a new contained local reviewer profile is qualified on another platform
- **THEN** it adds one authoritative profile definition and reuses the local-or-external choice, packet, evidence and fallback contracts; absent complete mapping blocks dispatch

#### Scenario: Fresh Reader was historically used
- **WHEN** a writing workflow or historical record mentions Fresh Reader
- **THEN** historical evidence remains intact but active writing uses same-context rewrite and launches no Fresh Reader child

### Requirement: Ordinary Pi behavior is qualified separately and newer versions keep safeguards
Ordinary main-agent confirmation/action/session behavior SHALL remain
qualified separately from isolated review. Stable Pi versions at or above the
declared minimum MAY be admitted without an exact-baseline equality check,
while the bundled-source, native-context and `pi-reviewer` containment
safeguards remain required.

#### Scenario: Paseo hosts ordinary project loading
- **WHEN** an authorized supported fresh or resumed Paseo session loads project resources
- **THEN** it uses the same intended bundled source without a provider wrapper and resume creates no persistent review path

### Requirement: Missing Pi interfaces fail explicitly without weaker fallbacks
Missing or incompatible SDK interfaces SHALL fail the relevant operation
explicitly; greater version numbers SHALL NOT authorize a fallback provider or
weaker containment.

#### Scenario: Pi interface is missing or version is newer
- **WHEN** a required Pi SDK interface is missing or incompatible, or a greater Pi version is installed
- **THEN** the relevant operation fails explicitly for the missing interface and no fallback provider or weaker containment is authorized

### Requirement: Paseo stays outside the review authority chain
Paseo hosting, visualization or a `pi-reviewer` session SHALL remain outside
the authority chain; a reviewer result is advisory input to the presiding agent.

#### Scenario: Paseo hosts ordinary project loading
- **WHEN** an authorized supported fresh or resumed Paseo session loads project resources
- **THEN** it uses the same intended bundled source without a provider wrapper and resume creates no persistent review path

#### Scenario: Visualization is unavailable
- **WHEN** lifecycle metadata cannot populate Paseo's session visualization
- **THEN** that limitation alone does not weaken isolation or block an otherwise verified local reviewer dispatch

### Requirement: Isolated Stage 1 asks local or external and the workflow chooses the local mechanism
Review Preflight SHALL decide isolation under the existing coverage and rigor rules without asking the owner. When it selects isolation and no plan, Direction or question-free setting answers, review SHALL ask one question offering a local or an external reviewer, stating local as the default only when the review role supplies a pair. Local SHALL use the contained `pi-reviewer` session; external SHALL use the External Advisory handoff. The owner SHALL NOT choose the local mechanism.

#### Scenario: The question recommends a local pair
- **WHEN** review asks the local-or-external question
- **THEN** it states the review role's default-tier pair when one is usable, otherwise recommends one pair with a short reason based on the review's cognitive demand, and lists other available pairs

#### Scenario: Owner chooses a local reviewer
- **WHEN** Preflight selects isolated Stage 1, no plan or Direction answer applies, and the owner chooses a local reviewer with a model and reasoning pair
- **THEN** one contained `pi-reviewer` session in the change workspace receives only the frozen packet with that pair, and its single labeled result returns to the presiding agent

#### Scenario: Owner chooses an external reviewer
- **WHEN** the owner chooses an external reviewer
- **THEN** review prepares the External Advisory handoff and starts no session

#### Scenario: Preflight selects context-integrated review
- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** no local-or-external question is asked and no reviewer starts

### Requirement: The local reviewer runs on one contained Paseo profile
The local isolated reviewer SHALL use the per-host `pi-reviewer` profile with the documented read-only flags, one verified Claude bridge entry, Paseo tools disabled and no `env` override. Before dispatch OSGK SHALL verify the profile command, Pi binary and bridge entry against the documented snippet. This is configured read-only access backed by the repository post-check, not a proven sandbox. OSGK SHALL NOT edit Paseo configuration.

#### Scenario: Records label the contained session
- **WHEN** a `pi-reviewer` review is recorded
- **THEN** the isolation is labeled `paseo-session: contained (pi-reviewer)`, the profile matches the snippet in `isolated-agent-profiles.md` (flags `--no-extensions --extension <verified-absolute-bridge-entry> --no-skills --no-prompt-templates --no-context-files --no-mcp --no-themes --tools read,grep,find,ls`), and only isolated Plan and Change Review Stage 1 use it

#### Scenario: Profile allows Paseo tools or sets env
- **WHEN** `pi-reviewer` lacks `paseoTools.enabled: false` or sets `env`
- **THEN** nothing is dispatched, the exact difference is reported, and the external-reviewer route applies

#### Scenario: Profile is missing or differs
- **WHEN** `pi-reviewer` is absent or its command differs from the documented flags
- **THEN** nothing is dispatched through Paseo, the exact difference is reported, and the external-reviewer route applies

#### Scenario: The Claude bridge and Paseo integration are allowed
- **WHEN** the profile disables extension discovery and explicitly names only the documented Claude bridge entry, and Paseo appends its own session-integration extension
- **THEN** both may load, the configured tools remain exactly `read`, `grep`, `find`, `ls`, and no project instructions are loaded

#### Scenario: The profile names another extension
- **WHEN** the profile names any extension other than the documented bridge entry, or the bridge entry is missing
- **THEN** no review is dispatched, the exact gap is reported and the external-reviewer route applies without silently changing the profile

#### Scenario: Reviewer attempts a write
- **WHEN** a `pi-reviewer` session is asked to change a file
- **THEN** it has no write, edit or shell tool and the repository is unchanged

### Requirement: The local reviewer runs one bounded session
The single supported session-handoff helper SHALL start exactly one new `pi-reviewer` session in the change workspace, deliver only the frozen packet, wait for its result within a 60-minute overall limit, collect one labeled advisory result for the presiding agent, and end the session. It SHALL never send the packet to, resume or import a session it did not start for this review.

#### Scenario: Local reviewer always starts fresh
- **WHEN** the local reviewer route dispatches
- **THEN** it creates a new session and never reuses one it did not start for this review

### Requirement: Every isolated reviewer follows the Stage 1 contract
Every isolated Stage 1 packet, local or external, SHALL begin with the complete shared Stage 1 contract from `review-and-response.md` (*Stage 1 — inspect and challenge*, including the documentation questions for its target). For the local route the helper SHALL insert it, so the presiding agent cannot omit or replace it.

#### Scenario: Contract section is unavailable
- **WHEN** the helper cannot read the Stage 1 contract section
- **THEN** no session starts and the external-reviewer handoff applies

### Requirement: The isolated review packet is the contract and the review identity
The helper SHALL compose the isolated Stage 1 packet as the full contract, then a review identity block built from structured fields (review kind, change, branch, checkpoint and, for Change Review, baseline), then any owner feedback to assess, verbatim. The identity block SHALL state the validated result shape. The packet SHALL add no other instructions or return formats.

#### Scenario: Read-only reviewer receives the delivery diff
- **WHEN** an isolated review with a baseline is started
- **THEN** the helper writes `git diff --stat` and the full `git diff <baseline>..<checkpoint>` of the reviewed worktree to one private file outside the worktree, names its path in the identity block so the reviewer can read it without affecting the post-check, and deletes it when the review ends

#### Scenario: Review diff cannot be written
- **WHEN** writing the baseline diff fails
- **THEN** the helper refuses before any Paseo command and starts nothing

#### Scenario: Presiding agent adds instructions
- **WHEN** a review request carries free text other than owner feedback to assess
- **THEN** the helper refuses before any Paseo command and starts nothing

#### Scenario: Reviewer is told the validated shape
- **WHEN** the helper composes a local or external isolated packet
- **THEN** the identity block names the result markers and the expected Limitations section, so every shape rule the helper validates appears in the packet

#### Scenario: Reviewer omits limitations
- **WHEN** the collected result has findings but no limitations section
- **THEN** the result is returned with a validation report naming the missing section, and the presiding agent's usability decision governs whether it is admitted or the external-reviewer handoff applies

### Requirement: A repository post-check guards the local reviewer
After collection the presiding agent SHALL verify that the reviewed worktree's HEAD, its own branch ref, index, working tree including untracked and ignored files, its own worktree entry and shared Git configuration are unchanged from the frozen baseline, apart from paths on a fixed versioned harness-residue allowlist. Any compared change SHALL make the result inadmissible.

#### Scenario: Parallel work elsewhere during a review
- **WHEN** another session commits on another branch or worktree while the reviewer runs
- **THEN** the post-check does not compare other branches, other worktrees or the shared stash, still completes, and admits the result; that exclusion is a stated limitation alongside the read-only tool profile

#### Scenario: Local reviewer changes the repository
- **WHEN** the post-collection check finds any difference outside the harness-residue allowlist
- **THEN** the result is not admitted, the change is reported to the owner, and the external-reviewer route applies

### Requirement: An unavailable local reviewer routes to the external reviewer
When the local reviewer is unavailable, fails a profile, pair, start (after any allowed correction), wait or collection step, returns no or oversized text, or fails the post-check or cleanup, review SHALL admit no partial result, SHALL NOT substitute a model or an uncontained session, and SHALL prepare the External Advisory handoff. A result with only format defects SHALL go to the usability decision instead.

#### Scenario: External fallback needs publication
- **WHEN** the local reviewer is unavailable and the review checkpoint is not already remotely reachable
- **THEN** review asks the owner before the one publication External Advisory allows, and without an answer stops with the frozen packet and the reason

#### Scenario: Native Codex has no local reviewer
- **WHEN** isolated review runs under native Codex
- **THEN** the local reviewer is unavailable and the external-reviewer route applies

#### Scenario: Local reviewer is unavailable
- **WHEN** any local reviewer precondition or safety step fails
- **THEN** no partial result is admitted and the external-reviewer handoff is returned with the exact reason

#### Scenario: Format defect with a clean post-check
- **WHEN** the collected text has only format problems and the post-check and cleanup succeed
- **THEN** the helper returns the text and validation report, and the presiding agent's usability decision governs fallback

### Requirement: A returned review result names its intake
A returned local review result SHALL carry a fixed helper-written intake line naming it advisory Stage 1 input for the review, change and checkpoint, and directing Stage 2 assessment of each finding before any edit. For a flagged result the line SHALL first direct the usability decision. Refused results SHALL NOT carry it.

#### Scenario: Result returns with a finding
- **WHEN** the local reviewer returns a completed result with findings
- **THEN** the presiding agent assesses and records each finding in Stage 2 before editing anything

#### Scenario: Flagged result names the usability step
- **WHEN** the returned result's validation report lists a problem
- **THEN** its intake line directs the presiding agent to record the usable or unusable decision before Stage 2

### Requirement: Review and launch start from one derived command
A local review or lifecycle launch SHALL start with one helper command from the change's worktree. The helper SHALL derive repository, branch, change and checkpoint (HEAD); the caller supplies only the review kind or entry, an owner-named pair or confirming owner words, an approved escalation, the approval for a launch, the baseline for Change Review, and owner feedback. The review identity SHALL also name the change files as `openspec/changes/<change>/` at the checkpoint.

#### Scenario: Presiding agent dispatches a review
- **WHEN** Plan Review or Change Review dispatches the local reviewer
- **THEN** it runs the documented command without reading the helper source or writing a request file

### Requirement: A collected local review result is validated, not rejected for its format
When reviewer text follows the located packet, the helper SHALL return it with a validation report of markers found, a section-shaped limitations heading or label found (singular, numbered or bold variants such as `Limitation 1:`), size and limit, and specific problems. Without markers the text SHALL be the output after the packet. Format problems SHALL be warnings. An unlocated packet, no text or oversized text SHALL refuse with distinct reasons.

#### Scenario: A numbered limitations heading passes
- **WHEN** the marked result contains findings and headings such as `**Limitation 1: …**`
- **THEN** the validation report finds the limitations section and lists no problem

#### Scenario: A result lacks a limitations section
- **WHEN** the marked result has findings but no limitations section
- **THEN** the helper returns the text with a validation report naming the missing limitations section, and carries the frozen external-reviewer handoff for use if the presiding agent records the result as unusable

#### Scenario: A result lacks markers
- **WHEN** the reviewer produced text after the packet but no complete marked block
- **THEN** the helper returns that text with a validation report naming the missing markers

#### Scenario: No reviewer text or oversized text
- **WHEN** the packet cannot be located in the log, no reviewer text follows it, or the text exceeds the size limit
- **THEN** no result is returned, the reason names the exact condition, and the external-reviewer handoff applies

### Requirement: The presiding agent decides whether a flagged result is usable
For a returned result whose validation lists a problem, the presiding agent SHALL read the text and record one decision before Stage 2 relies on it: *usable*, admitting it with the problems recorded as limitations, or *unusable*, with the reason, followed by the external-reviewer fallback. The decision SHALL NOT trigger a retry, follow-up or model substitution.

#### Scenario: Flagged result is substantive
- **WHEN** a flagged result contains a substantive review of the named checkpoint
- **THEN** the presiding agent records it as usable, records the validation problems as limitations, and enters Stage 2 with it

#### Scenario: Flagged result is not a review
- **WHEN** a flagged result is empty of findings and limitations, off-target or otherwise not a Stage 1 review
- **THEN** the presiding agent records it as unusable with the reason and returns the external-reviewer handoff the flagged result already carries, and no other local session starts

### Requirement: The review role makes local the stated default
When no controlling plan entry or applicable Direction answers and the role covering the review kind's Stage 1 key (`stage-1-plan-review` or `stage-1-change-review`) has a usable default tier, review SHALL state a local review with that pair, role, tier and reason. Under `always-ask` it SHALL offer external as the alternative and wait for a yes; under `ask-on-escalation` it SHALL dispatch; under `always-external` it SHALL use the External Advisory handoff.

#### Scenario: Always-ask reviewer launch
- **WHEN** Preflight selects isolated Stage 1, no plan or Direction answer applies, the review role is usable and the setting is `always-ask`
- **THEN** review states the local pair, offers external, and dispatches only after the owner's yes

### Requirement: Reviewer escalation needs owner approval
A review-role tier above default for isolated review SHALL need owner approval under every setting. The agent MAY recommend it from its situational judgment of the review.

#### Scenario: Agent recommends reviewer escalation
- **WHEN** the agent judges that a review warrants a review-role tier above default
- **THEN** it names the reason and the tier's options and dispatches the escalated pair only after owner approval

### Requirement: Review launches share the lifecycle launch safeguards
Pre-launch validation, the 200-character helper-built title, bounded correction after a confirmed rejection, reconciliation before retry and the observed-pair check SHALL apply to the review start as they do to lifecycle launches.

#### Scenario: Uncertain review start is reconciled
- **WHEN** the review start times out and reconciliation finds the one session carrying this attempt's marker
- **THEN** the helper adopts that session, starts no second reviewer, and continues under the same review time limits

### Requirement: Correction coverage follows extent
A correction SHALL be `bounded` unless it replaces the result or its framing; size, the number of edited requirements and protected-meaning changes approved by the owner SHALL NOT make it `effectively new`. The agent MAY only propose `effectively new`, with its reason; it SHALL take effect only after the owner's yes, which also approves the isolated review that follows.

#### Scenario: Small meaning correction returns
- **WHEN** Change Update returns an owner-approved correction that changed one requirement and its direct effects are known
- **THEN** Preflight records `bounded` coverage and Stage 1 stays in the presiding context

#### Scenario: Several requirements are aligned with an approved decision
- **WHEN** a correction edits several requirements only to match behaviour the plan already decided
- **THEN** Preflight records `bounded` and does not propose `effectively new`

#### Scenario: Bounded correction later found to replace the plan's framing
- **WHEN** Stage 2 routed a correction as bounded, the presiding session made it, and the next Preflight finds it replaced the plan's framing
- **THEN** Preflight records that the expected coverage was wrong and stops for the owner before Stage 1, and does not raise coverage on its own

### Requirement: Each review round is recorded
Each Plan and Change Review round SHALL add one section to its record (`plan-review.md` or `findings.md`) before Stage 1, naming the round number, reviewed checkpoint and baseline, provenance, coverage, rigor and Stage 1 mode, and after Stage 2 the dispositions and route. Round 1 SHALL be the first round of a count and each later round in that count SHALL follow one correction. A reset SHALL NOT remove or renumber earlier sections.

#### Scenario: Next round reads the record
- **WHEN** a later round begins
- **THEN** its Preflight reads the earlier round sections and records its own section

#### Scenario: Earlier rounds remain after a reset
- **WHEN** a new count starts after rounds 1–3
- **THEN** the record keeps the earlier rounds 1–3 sections and adds the new count's round 1 section after them

### Requirement: The review helper starts a reviewer only for isolated coverage
The review helper SHALL refuse to start any isolated reviewer, local or external, unless the request states coverage `new` or `effectively-new`. A missing, `bounded` or `unbounded` coverage SHALL be refused with `review-coverage-not-isolated` before any other review check or option error, and no session SHALL start. A guard refusal SHALL carry no reviewer packet and no external-reviewer fallback, and SHALL state the value received, the accepted values and the recovery step.

#### Scenario: Bounded correction asks for a reviewer
- **WHEN** the helper is asked to start a review with coverage `bounded`
- **THEN** it refuses with `review-coverage-not-isolated` and starts no session

#### Scenario: Coverage is missing
- **WHEN** the helper is asked to start a review without a coverage value
- **THEN** it refuses with `review-coverage-not-isolated` and starts no session

#### Scenario: External reviewer requested for a bounded round
- **WHEN** the helper is asked for the external reviewer route with coverage `bounded`
- **THEN** it refuses with `review-coverage-not-isolated`, returns no reviewer packet and no external-reviewer flag, and does not return the external fallback

#### Scenario: Refusal tells the agent how to recover
- **WHEN** the helper refuses a review for coverage or round
- **THEN** the result names the value received, the accepted values and the next step, and an unknown coverage value gets this refusal rather than a usage error

#### Scenario: Unsupported coverage with another malformed option
- **WHEN** `start --kind plan` is given `--coverage revision` together with an unknown option or an option missing its value, and no owner request
- **THEN** it refuses with `review-coverage-not-isolated` and its recovery step, not a usage error, and starts no session

### Requirement: The review helper enforces the review round limit
The review helper SHALL require a positive round number and refuse a missing or malformed one with `review-round-missing`. It SHALL refuse a round above 3 with `review-round-limit` unless the request names an owner decision. A refusal SHALL start no session.

#### Scenario: Round past the limit without an owner decision
- **WHEN** the helper is asked to start a review for round 4 with coverage `new` and no owner decision
- **THEN** it refuses with `review-round-limit` and starts no session

#### Scenario: Owner approved another round
- **WHEN** the helper is asked to start a review for round 4 with coverage `effectively-new` and an owner-decision reference
- **THEN** the round and coverage checks pass and the ordinary review checks follow

### Requirement: Summary and packet share one finding set and the return grants no authority
Summary and packet SHALL derive from one finding set. Returning them SHALL
NOT grant Stage 2 disposition or correction authority.

#### Scenario: Summary and packet agree
- **WHEN** a material finding appears in the complete external Plan or Change Review packet
- **THEN** its practical meaning appears in the preceding Executive Summary without changing disposition or evidence

#### Scenario: Stage 2 authority remains local
- **WHEN** the external result contains findings and owner discussion
- **THEN** the presiding workflow retains current impact assessment, disposition, authority, routing, record, and acceptance responsibilities

### Requirement: An owner request after control returns starts a new count
After review returns control to the owner, owner direction on the review SHALL start a new count at round 1 in each review record of the change, headed with that direction and where it was recorded. Owner direction is a review request, feedback, approving or rejecting a correction, answering an owner decision packet or accepting a result. Only rounds the agent enters without owner direction SHALL count toward the limit; a routine status message or unrelated approval SHALL NOT reset it.

#### Scenario: Owner request after a stable return
- **WHEN** rounds 1–3 are recorded, review returned control to the owner, and the owner then asks for another review
- **THEN** the next round is recorded as round 1 of a new count headed with the owner's request, and no round-limit warning or stop applies

#### Scenario: Owner feedback after a limit stop
- **WHEN** review stopped at round 3 with an owner decision packet and the owner replies with feedback for review to assess
- **THEN** the next round is round 1 of a new count headed with the owner's feedback, not round 4

#### Scenario: Owner approves a correction in Plan Review
- **WHEN** `findings.md` holds rounds 1–3, Change Review routed a finding to Plan Review, and the owner approved the correction there, recorded in `plan-review.md`
- **THEN** the next Change Review round is round 1 of a new count headed with the owner's decision, and no round-limit warning or stop applies

#### Scenario: Owner answers a decision packet
- **WHEN** review stopped with an owner decision packet and the owner chooses an option other than only continuing past the limit
- **THEN** the next round is round 1 of a new count headed with the owner's decision

#### Scenario: Owner lets the agent keep correcting
- **WHEN** review stopped at round 3 and the owner's only decision is that the agent may continue its own corrections past the limit
- **THEN** the next round is round 4 of the same count under the owner's recorded decision

### Requirement: Effectively new coverage needs an explicit owner question
The agent SHALL propose `effectively new` only as an explicit owner question that names that coverage and what the correction replaces and, in Plan Review, the fresh planner that makes the Change Update. A yes to corrections, findings or other decisions that does not answer that question SHALL NOT approve `effectively new`.

#### Scenario: General owner yes
- **WHEN** the owner answers "Yeah" to a message presenting corrections that did not ask about `effectively new` coverage
- **THEN** the agent records approval of the corrections only, and the next round stays `bounded`

#### Scenario: Explicit question approved
- **WHEN** Stage 2 asks whether a correction that replaces the plan's framing is effectively new, with a fresh planner, and the owner says yes
- **THEN** the agent records `effectively new` and cites that yes as the owner decision

### Requirement: Review-helper refusals never change coverage
A review-helper refusal, limitation or usage text, or an owner yes that did not answer an explicit `effectively new` question, SHALL NOT change recorded or proposed coverage. Coverage SHALL be recorded only as `new`, `bounded`, `effectively new` or `unbounded`. A bounded round SHALL be reviewed in the presiding session without a helper call.

#### Scenario: Helper refuses a bounded round
- **WHEN** the review helper refuses to start a reviewer for a bounded round
- **THEN** the agent keeps `bounded`, runs Stage 1 in the presiding session, and neither records nor proposes `effectively new` because of the refusal

#### Scenario: Unrecognised coverage word
- **WHEN** an agent considers recording a correction round as `revision`
- **THEN** it records `bounded` instead

### Requirement: The review helper names malformed options
When an option is unknown or has no value, and no coverage refusal applies, the helper SHALL refuse with `unknown-option` or `option-missing-value`, naming the option, with a recovery step, the usage text in its own field and the selected implementation. An option name SHALL NOT be read as another option's value. The usage text SHALL say a bounded round is reviewed in the presiding session.

#### Scenario: Unknown option on a valid review request
- **WHEN** `start --kind plan --coverage new --round 1` also carries `--reason x`
- **THEN** the helper refuses with `unknown-option` naming `--reason`, with a recovery step, the usage text and implementation `paseo-review`, and starts no session

#### Scenario: Option followed by another option
- **WHEN** a request contains `--round --owner-decision x`
- **THEN** the helper refuses with `option-missing-value` naming `--round`

### Requirement: Session-handoff start instructions state its time limit
Instructions that tell an agent to run `session-handoff.mjs start` SHALL state
that it blocks until it finishes (a review waits up to 600 seconds), and that
it needs a Bash time limit of at least 660 seconds. Instructions for a review
start SHALL also state that a `pending` result is followed by running the
returned `review-poll` command, under the same 660-second limit, until a final
result, and that polling is not a retry.

#### Scenario: Agent dispatches a review or handoff
- **WHEN** an agent follows the review dispatch or a lifecycle handoff instruction
- **THEN** the instruction gives the 660-second minimum time limit

#### Scenario: Review start returns pending
- **WHEN** an agent following review dispatch instructions receives `pending`
- **THEN** the instruction tells it to run the returned `review-poll` command with a Bash time limit of at least 660 seconds until a final result, and not to start another reviewer

### Requirement: A running local review is polled until it ends
`start` SHALL wait up to 600 seconds for the reviewer. When the reviewer is still running then, `start` SHALL leave it running and return `pending`, and each `review-poll` call SHALL wait up to a further 600 seconds. A poll SHALL leave the reviewer running only while it is on track: the session is running and its log has grown within the last 5 minutes. Polling a session the helper started for this review SHALL send it nothing and is not a retry.

#### Scenario: Reviewer finishes within the first wait
- **WHEN** the reviewer finishes within 600 seconds of `start`
- **THEN** `start` collects, ends the session, runs the post-check and returns the result as before, with no poll needed

#### Scenario: Reviewer is still working when the first wait ends
- **WHEN** the reviewer is still running when `start`'s 600-second wait ends
- **THEN** `start` leaves the session running and returns `pending` with the session id, the elapsed time and the exact `review-poll` command; it runs no cleanup or post-check yet

#### Scenario: Poll finds the reviewer on track
- **WHEN** a `review-poll` call's wait ends while the session is running and its log has grown within the last 5 minutes
- **THEN** the call returns `pending` again with the session id, elapsed time and log size, and sends nothing to the session

#### Scenario: Poll finds the result
- **WHEN** the reviewer finishes during a `review-poll` call
- **THEN** the call collects the result exactly as `start` does, ends the session, runs the post-check against the snapshot taken before the review, and returns the result

#### Scenario: Pending replies stay short
- **WHEN** `start` or `review-poll` returns `pending`
- **THEN** the reply contains no reviewer log text and no fallback packet

#### Scenario: Poll names a session the helper did not start
- **WHEN** `review-poll` names a session for which the helper holds no private review state written by its own `start`
- **THEN** it refuses with `review-session-unknown` and makes no Paseo call

#### Scenario: No stall before the first wait ends
- **WHEN** the reviewer's log does not grow during `start`'s 600-second wait
- **THEN** `start` does not end it for lack of progress; it returns `pending` if the reviewer is still running

#### Scenario: Session id is malformed
- **WHEN** `review-poll --session` contains characters other than letters, digits and hyphens
- **THEN** it refuses with `review-session-invalid` and reads no file and makes no Paseo call

#### Scenario: A poll call is interrupted
- **WHEN** a `review-poll` call is killed before it returns
- **THEN** the next `review-poll` for that session continues from the saved review state, with the same start time and overall limit

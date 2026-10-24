# Plan Review Specification
## Purpose

Define direct independent review of one complete Apply-ready OpenSpec plan
before execution without creating another lifecycle phase.

## Requirements

### Requirement: Direct owner-requested plan review always runs for an eligible target
`plan-review` SHALL review one named, complete, Apply-ready OpenSpec change
plan before execution. An eligible direct owner request SHALL always run and
SHALL use the same mode, proportional-rigor, two-stage, authority, correction,
and convergence contract as an automatic entry. It SHALL NOT create competing
phase state or bypass required Preflight.

#### Scenario: Owner requests review of an eligible complete plan
- **WHEN** the owner invokes Plan Review for a complete Apply-ready change whose execution has not begun
- **THEN** the skill freezes the checkpoint and runs the applicable proportional review

#### Scenario: Plan already has a bounded review baseline
- **WHEN** the owner directly requests review of a reliably bounded corrected plan
- **THEN** Plan Review may continue the bounded governed workflow run but still recalibrates rigor

#### Scenario: Plan is incomplete
- **WHEN** the named change lacks a required complete planning artifact
- **THEN** Plan Review returns the target to Change Initiate and creates no review state

#### Scenario: Execution has begun
- **WHEN** the named change is executing or executed
- **THEN** Plan Review returns a direct request to Change Execute or Change Review as applicable, while accepting plan-changing input from the active lifecycle owner into Stage 2

### Requirement: Plan review uses the pre-execution feedback record
Stage 2 SHALL write `plan-review.md` with each governed workflow run, review
baseline, Stage 1 selection, rigor assessment, run base and working commit,
scope-packet manifest, review profile, harness, requested and actual
configuration when known, overrides, fallback and limitations, supplied human
inputs, Stage 1 agent findings, Stage 2 dispositions, authority results,
correction identities, evidence, verdict, and status.

#### Scenario: Existing human feedback is recorded
- **WHEN** Plan Review receives or resumes after pre-execution human input
- **THEN** it preserves the input, source, disposition, decision, revision, and related agent findings in one record

#### Scenario: Manual independent review is pending
- **WHEN** mandatory fresh isolation must be carried to a fresh task
- **THEN** Plan Review records the frozen packet identity and pending status before output returns

### Requirement: Direct review returns findings without recursive review
Plan Review SHALL disposition all human and Stage 1 items in Stage 2. It SHALL
route only an authorized warranted correction to Change Update after
completing Stage 1 and consolidating all dispositions into one batch. An
effectively new plan is classified by the next Preflight.

#### Scenario: Review is ready
- **WHEN** Stage 1 returns no material finding and no supplied human item requires disposition or correction
- **THEN** Plan Review skips the Stage 2 item loop, records supplied nonblocking input, completes scoped validation and the applicable acceptance preview, and returns the stable plan without invoking Update

#### Scenario: Optional advice remains informational
- **WHEN** review returns optional advice whose non-pursuit does not block the plan
- **THEN** Plan Review records the disposition and returns the stable plan

#### Scenario: Review dispositions an actionable finding
- **WHEN** Plan Review verifies a warranted correction
- **THEN** it records the disposition and routes only a qualified Change Update

#### Scenario: Update return is effectively new
- **WHEN** Preflight cannot bound the returned facts reliably against the current plan baseline
- **THEN** the next Preflight selects isolated Stage 1 from the contained frozen packet

### Requirement: Governing workflows share the method without invoking the direct entry point
Change Initiate SHALL hand its first complete frozen plan automatically to
Plan Review and SHALL NOT review or disposition it internally. Preflight SHALL
record `new` coverage, calibrate proportional rigor, keep Verification-tier
Stage 1 context-integrated, and select isolated read-only Stage 1 only for
Focused, Deep, or Adversarial rigor.

#### Scenario: Initiation completes its first plan
- **WHEN** Change Initiate checkpoints a complete Apply-ready plan
- **THEN** it automatically hands off to Plan Review, which selects context-integrated Verification or isolated higher-rigor Stage 1 from the recorded Preflight result

#### Scenario: Roadmap mutation completes
- **WHEN** Roadmap Develop checkpoints an authorized roadmap mutation
- **THEN** it uses its internal Review procedure without invoking Plan Review

### Requirement: Plan Review owns every complete-plan mutation gate
Plan Review SHALL automatically receive the first complete plan from Change
Initiate and every later complete-plan mutation from Change Update. Presiding
Preflight SHALL independently apply and record the canonical complete-plan
readiness result before substantive assessment, rigor selection,
isolated-reviewer configuration, packet freeze, or dispatch.

#### Scenario: Modified requirement contains duplicate scenario meaning
- **WHEN** delta reconciliation finds repeated scenario names whose blocks differ
- **THEN** Plan Review blocks stability until the plan identifies the reviewed occurrence to retain and any runtime-required temporary multiplicity has one exact normalization and final-inventory proof

#### Scenario: Successive plan corrections remain one commit
- **WHEN** Plan Review routes authorized corrections before substantive review or another meaningful reliance fixes the working identity and every amendment-safety predicate passes
- **THEN** every Update return and review record in the current coherent batch amends the same working commit

#### Scenario: Published plan checkpoint cannot be amended
- **WHEN** a correction follows substantive review, publication, dependency, or another meaningful reliance on the plan checkpoint
- **THEN** Plan Review preserves that checkpoint and routes the current coherent authorized correction batch through one explicitly linked successor

#### Scenario: A reviewed successor needs a later correction
- **WHEN** a plan-correction successor has itself become a substantive Plan Review baseline or result and a later correction batch is independently authorized
- **THEN** Plan Review preserves that relied-upon successor, routes the later batch through the next linked successor, and repeats only checks invalidated by that later batch

#### Scenario: First-plan boundary is incomplete
- **WHEN** a first plan has a missing, duplicate, misplaced, unreadable, or
  shorthand-labeled required planning object, an unreconciled delta operation,
  a materially composite task checkbox, or later lifecycle work such as
  requesting, inferring, or recording Human Acceptance in `tasks.md`
- **THEN** Plan Review blocks substantive review and isolated dispatch and
  returns the incomplete plan to Change Initiate

#### Scenario: Complete-plan boundary fails after initiation
- **WHEN** a later complete plan fails the same reconciliation
- **THEN** Plan Review records the defect and routes the exact correction
  through Change Update before selecting or dispatching Stage 1

#### Scenario: Preflight fails before reviewer selection
- **WHEN** the presiding complete-plan reconciliation finds an eligibility defect
- **THEN** Plan Review records the failed observation, dispatches no isolated reviewer, and returns the exact defect to the applicable planning owner for correction and repeated Preflight

#### Scenario: Isolated reviewer exposes a missed eligibility defect
- **WHEN** an isolated reviewer finds a complete-plan boundary defect that presiding Preflight should have detected
- **THEN** Plan Review preserves the evidence and incomplete-coverage limitation, routes the authorized correction through the applicable planning owner, and does not require an owner decision solely to resume Preflight

Plan Review SHALL use the self-contained change meaning and preserved origin trace without recurring roadmap qualification. Stage 2 SHALL assess genuine plan effects through its existing decision and correction procedure, and route separately requested strategy corrections to Roadmap Develop without forcing standalone reclassification or unnecessary delivery correction.

When the reviewed plan contains changed delta specifications, Stage 1 SHALL
independently invoke Operations' canonical archive-applicability protocol and
block plan stability on any defect. Plan Review SHALL link that shared
procedure rather than copy it into the skill.

#### Scenario: Simple first complete plan arrives
- **WHEN** Change Initiate automatically hands off a reconciled first complete Apply-ready plan, Preflight records `new` coverage, and proportional factors select Verification
- **THEN** Plan Review Preflight selects bounded Stage 1 and dispatches no reviewer

#### Scenario: Higher-rigor first complete plan arrives
- **WHEN** Change Initiate or Change Update automatically hands off a reconciled plan with `new` or `effectively new` coverage and proportional factors select Focused, Deep, or Adversarial rigor
- **THEN** Plan Review Preflight selects isolated read-only Stage 1 and records proportional rigor

#### Scenario: Bounded Update returns
- **WHEN** Change Update returns a complete factual scope packet and Preflight classifies it as bounded against the plan baseline
- **THEN** Plan Review assesses changed and directly affected context with proportional rigor

#### Scenario: Update makes the plan effectively new
- **WHEN** Change Update returns replacement-level, extensively interacting, or cumulative changes relative to the plan baseline
- **THEN** Plan Review calibrates rigor and selects bounded Verification or isolated higher-rigor Stage 1

#### Scenario: Plan becomes stable
- **WHEN** both stages leave no blocking finding, required correction, stale claim, or owner decision
- **THEN** Plan Review records the stable plan checkpoint and returns control without editing the plan or authorizing execution

#### Scenario: Delta validation and archive applicability disagree
- **WHEN** strict validation passes but a changed `MODIFIED` requirement would omit a current accepted scenario during archive
- **THEN** the Operations protocol exposes the mismatch and Plan Review records a blocking plan defect and routes the exact delta correction before declaring the plan stable

#### Scenario: First complete plan arrives
- **WHEN** Change Initiate checkpoints a reconciled first complete Apply-ready plan
- **THEN** Plan Review Preflight verifies the producer boundary before selecting
  context-integrated or isolated Stage 1 from the recorded proportional rigor

#### Scenario: Changed meaning leaves another accepted owner unresolved
- **WHEN** a bounded correction fixes the named finding but an affected accepted owner still conflicts
- **THEN** Plan Review withholds stability and routes the complete affected correction

### Requirement: Every Plan Review records proportional rigor
Plan Review SHALL calibrate every isolated and bounded review from scope,
risk, complexity, uncertainty, reversibility, invalidated claims, and credible
alternative value. It SHALL record Verification, Focused challenge, Deep
challenge, or Adversarial premise review and the reasons the selected depth is
sufficient.

#### Scenario: Small bounded correction is directly provable
- **WHEN** the changed and affected surfaces are narrow, reversible, and have direct proof
- **THEN** Plan Review may select Verification even though review remains mandatory

#### Scenario: Plan is high risk and alternative-rich
- **WHEN** failure is hard to reverse and several credible approaches could improve the result
- **THEN** Plan Review selects Adversarial premise review and composes read-only Explore

#### Scenario: Plan length is high but risk is low
- **WHEN** a plan has many files or tasks but little uncertainty or consequential alternative value
- **THEN** Plan Review does not select rigor from size alone

#### Scenario: Deep challenge selects a stronger reasoning setting
- **WHEN** Plan Review selects Deep challenge and asks the local-or-external question
- **THEN** its recommended local pair uses high reasoning, only the owner's selection is requested, and requested and actual settings are recorded when known

#### Scenario: Host substitutes the requested review model
- **WHEN** the local reviewer cannot provide the owner-selected pair
- **THEN** Plan Review substitutes no model, keeps its declared rigor, and follows the external-reviewer route under `governed-review`, recording the reason

### Requirement: Plan Review owns correction disposition
Stage 1 SHALL inspect the scoped plan and primary evidence; challenge
assumptions, alternatives, risks, and affected claims; and return only
material workflow findings and limitations with stable labels. Human Feedback
or qualified Direction about an eligible complete plan SHALL enter Stage 2
directly with its source and authority class preserved.

#### Scenario: AI finding identifies a plan inaccuracy
- **WHEN** Stage 2 verifies a bounded inaccuracy already covered by qualified planning authority
- **THEN** Plan Review routes Change Update automatically and sends its factual return through Preflight before reviewing the correction

#### Scenario: Human feedback suggests a different architecture
- **WHEN** the suggested correction changes protected meaning or leaves a consequential choice
- **THEN** Plan Review records impact and recommendation and stops for exact owner authority or judgment

#### Scenario: No correction is warranted
- **WHEN** evidence shows a finding is already satisfied, mistaken, optional, declined, or deferred without blocking stability
- **THEN** Plan Review records the disposition and preserves the stable plan

#### Scenario: Manual review has no correction authority
- **WHEN** an owner-requested Plan Review identifies a warranted correction and the request did not separately authorize mutation
- **THEN** Plan Review records the impact assessment and recommendation and stops for exact owner approval before Change Update

#### Scenario: Owner comments on a complete plan
- **WHEN** eligible human Feedback or qualified Direction concerns a complete pre-execution plan
- **THEN** Plan Review preserves it for Stage 2 directly while Stage 1 independently inspects the scoped plan

#### Scenario: Correction packet omits an affected owner
- **WHEN** the proposed correction changes meaning that an accepted scenario depends on but the packet has no reconciliation for it
- **THEN** Stage 2 keeps the packet incomplete before mutation

### Requirement: Plan Review previews planned evidence and acceptance gates
Before assessing the contents of a whole-plan candidate or declaring it
stable, Plan Review SHALL verify from the schema-reported artifacts that the
plan contains exactly one Documentation Plan in its canonical planning
location and exactly one Evidence and Acceptance Plan in the proposal.

#### Scenario: Documentation Plan is absent
- **WHEN** every schema-reported artifact exists but the canonical Documentation Plan is absent
- **THEN** Plan Review records a blocking completeness defect and does not declare stability

#### Scenario: Evidence and Acceptance Plan is absent
- **WHEN** a proposal has no Evidence and Acceptance Plan
- **THEN** Plan Review rejects the plan rather than producing an acceptance preview from unlabelled prose

#### Scenario: Required stable label class is empty
- **WHEN** later proof or owner satisfaction is required but no full stable label exists for that obligation class
- **THEN** Plan Review records the missing class as a blocking completeness defect

#### Scenario: Explicit inapplicability is reviewed
- **WHEN** accepted policy permits an obligation to be inapplicable and the plan records the basis and remaining proof
- **THEN** Plan Review assesses the explicit rationale instead of requiring a ceremonial placeholder

#### Scenario: Evidence and acceptance plan is ready
- **WHEN** every planned evidence and acceptance label is coherent, proportional, feasible, and sufficient
- **THEN** Plan Review summarizes the automatic proof and later owner obligations and invites feedback before returning the stable plan

#### Scenario: Owner requests more acceptance detail
- **WHEN** the owner asks how a planned Human Acceptance gate will work
- **THEN** Plan Review explains its claim, requested observation or decision, expected result, timing, and safe alternatives without treating the question as acceptance

#### Scenario: Owner proposes a different acceptance gate
- **WHEN** feedback would materially add, remove, or change an acceptance claim
- **THEN** Plan Review performs impact assessment and routes an authorized Change Update before reviewing the corrected plan

#### Scenario: Owner agrees with the preview
- **WHEN** the owner confirms that the planned acceptance approach is understandable and appropriate
- **THEN** Plan Review may record that feedback but records no acceptance result

### Requirement: Human Plan Review entry uses one isolated Stage 1
Plan Review SHALL treat eligible Feedback, Direction, comments, and direct owner invocation as human entry. A direct owner request for Plan Review SHALL dispatch one isolated read-only Stage 1 from the current session under the shared owner-requested review rule, unless the owner supplies applicable external Stage 1 work or asks for an in-context review. Feedback and comments alone SHALL NOT dispatch a reviewer.

#### Scenario: Owner invokes Plan Review directly
- **WHEN** the owner invokes Plan Review for an existing complete plan without applicable external Stage 1 work
- **THEN** the current session dispatches one isolated Stage 1 and separately records the applicable coverage

#### Scenario: Owner supplies external Plan Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact complete-plan checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

#### Scenario: Owner requests independence in the active session
- **WHEN** the owner asks the active Plan Review session to dispatch an independent reviewer
- **THEN** that session dispatches one isolated reviewer and does not send the owner to a fresh session

#### Scenario: Owner opens a fresh Plan Review session
- **WHEN** the owner opens a fresh session and invokes Plan Review without applicable external prior work
- **THEN** that session dispatches one isolated Stage 1 and records coverage separately

#### Scenario: Owner directly requests first-plan review
- **WHEN** the owner directly invokes Plan Review for an existing first plan
- **THEN** coverage is recorded as `new` and the current session dispatches one isolated Stage 1 or consumes applicable external prior work

#### Scenario: Human input concerns an effectively new plan
- **WHEN** direct human input asks to review an existing effectively new plan
- **THEN** the active session records `effectively new` coverage, dispatches one isolated Stage 1, and stops if target facts cannot be established

#### Scenario: Initiation hands off the first plan automatically
- **WHEN** Change Initiate automatically hands a complete first plan to Plan Review
- **THEN** the proportional automatic complete-pass routing rules apply

#### Scenario: Owner explicitly requests fresh plan review
- **WHEN** the owner asks the active Plan Review session for fresh independent review without supplying external prior work
- **THEN** it dispatches one isolated Stage 1 from that session

### Requirement: Plan Review independently challenges minimum sufficiency and simpler alternatives
Plan Review SHALL independently verify that the proposed change outcome is the
minimum sufficient contribution to its roadmap objective/item or legitimate
standalone owner objective and that the complete plan is the minimum
sufficient means of delivering that outcome. It SHALL test every material
requirement, design choice, task group, safeguard, documentation action, proof
method, and acceptance obligation for necessary contribution, dependency
closure, safe delivery, and truthful proof.

#### Scenario: A simpler complete approach exists
- **WHEN** a credible approach delivers the same settled outcome with less complexity or risk and preserves required closure and proof
- **THEN** Plan Review records the alternative as a material finding and routes any accepted plan correction through Change Update

#### Scenario: Universal outcome check applies without workflow burden
- **WHEN** a diagnostic, research, policy, documentation, or safety plan has no material workflow or burden promise
- **THEN** Plan Review still challenges partial and terminal result mapping but does not require a six-field burden statement or user-workflow check

#### Scenario: Smaller would be incomplete
- **WHEN** removing planned work would weaken required behavior, safety, dependency closure, documentation, or truthful proof
- **THEN** Plan Review retains that work and does not equate minimum sufficiency with a smaller task or file count

#### Scenario: Candidate outcome exceeds its governing objective
- **WHEN** the plan delivers an independently deferrable result beyond its roadmap item or legitimate standalone objective
- **THEN** Plan Review records the scope defect and routes it according to its plan or roadmap consequence before stability

#### Scenario: Plan transfers observable state to the user
- **WHEN** a simplification plan asks the user to provide state the system can observe, derive, or restore without explaining why it is irreducible
- **THEN** Plan Review records possible outcome contradiction and challenges a bounded system-owned alternative before declaring the plan sufficient

#### Scenario: Component proof omits the real entry path
- **WHEN** a plan claims reduced operational burden from component fixtures but schedules no proportional early observation from the confirmed primary interaction
- **THEN** Plan Review routes correction of the proof plan before stability

#### Scenario: Alternatives avoid the material choice
- **WHEN** a plan's alleged alternatives avoid the real architecture, state, proof, or roadmap-boundary decision
- **THEN** Plan Review records a material finding and routes correction through the existing Plan Review response path

#### Scenario: Later-item work was absorbed after expansion
- **WHEN** material scope expansion adds work assigned to another roadmap item without a repeated comparison and consequence assessment
- **THEN** Plan Review returns that work to its existing owner or routes the consequential roadmap decision

#### Scenario: Retained complexity has a concrete current basis
- **WHEN** a material plan element is traceable to the current outcome, a necessary safeguard, delivery, compatibility, migration, recovery, documentation, or truthful proof
- **THEN** Plan Review preserves it and does not treat fewer files, tasks, tests, or components as sufficient by itself

#### Scenario: Stage 2 accepts a material plan change
- **WHEN** Stage 2 accepts feedback or a correction that materially changes protected plan meaning
- **THEN** it reapplies and emits the affected minimum-sufficiency comparison before authorizing Change Update

### Requirement: Feedback-derived Plan Review returns a protected-meaning summary before execution

When a plan correction originated in owner feedback and changes protected
meaning, stable Plan Review SHALL summarize the confirmed correction, final
requirements/design/tasks, preserved meaning, roadmap effect, evidence and
acceptance impact, and remaining execution consequences. It SHALL stop before
Change Execute unless the owner previously authorized the exact corrected
meaning and execution sequence. Plan stability SHALL NOT itself supply
execution authority.

#### Scenario: Corrected plan is stable but execution was not authorized
- **WHEN** Plan Review finds a feedback-derived protected-meaning correction stable and the owner's confirmation authorized planning only
- **THEN** it returns the corrected-plan summary and requests explicit execution approval without invoking Change Execute

#### Scenario: Exact correction and execution sequence were approved
- **WHEN** the owner previously confirmed the final protected meaning and authorized execution after a stable Plan Review with no new material choice
- **THEN** Plan Review may hand off under that exact sequence without another redundant confirmation

### Requirement: Plan Review challenges evidence and experiment decision value
Plan Review SHALL verify that material planned claims identify evidence
capable of changing the stated decision, preserve exploratory and confirmatory
limits, address applicable counterevidence and credible alternatives, and stop
at a proportional evidence boundary. When a plan selects an experiment, review
SHALL challenge the recorded practical value, cheaper faithful evidence, total
expected effort, escalation signal, and stop condition.

#### Scenario: Planned evidence cannot change the decision
- **WHEN** a plan proposes research, a prototype, or an experiment whose plausible results do not affect action or material risk
- **THEN** Plan Review records a plan defect and routes correction rather than accepting activity as evidence value

#### Scenario: Cheaper faithful evidence is omitted
- **WHEN** a lower-cost authorized method can resolve the material planning decision before the proposed experiment
- **THEN** Plan Review challenges the experiment selection and requires the plan to stop or stage evidence proportionately

#### Scenario: Plan distinguishes delivery proof from outcome evidence
- **WHEN** implementation correctness can be proved before the intended value is observable
- **THEN** Plan Review confirms that the plan labels the two claims separately and does not make later acceptance depend on an unobservable assertion

#### Scenario: External evidence is presented as local proof
- **WHEN** a plan relies on an external source to claim current project behavior, compatibility, feasibility, compliance, or outcome effect without an applicability bridge or local evidence
- **THEN** Plan Review records the proof gap and requires proportionate local validation or an explicit unresolved limitation

#### Scenario: Proposed measure has no stable source or meaning
- **WHEN** a planned measure lacks a defined unit, observation boundary, candidate authoritative source, or decision-relevant interpretation
- **THEN** Plan Review blocks experiment selection until the measure can distinguish the practical outcomes honestly

#### Scenario: Favorable intermediate state precedes terminal failure
- **WHEN** a cited prerequisite was provisionally favorable but its canonical evidence history later records terminal failure
- **THEN** Plan Review blocks the favorable summary until it truthfully preserves that terminal disposition

#### Scenario: Archive waiver did not create a pass
- **WHEN** an owner waiver permitted archival while explicitly preserving failure or unresolved acceptance
- **THEN** Plan Review records the waiver and limitation without treating archive as proof of success

#### Scenario: Supplement and current authority remain bounded
- **WHEN** a directly linked supplement establishes narrower facts or current owner authority permits use despite historical failure
- **THEN** Plan Review preserves the supplement within its scope, records current authority separately, and leaves the historical terminal disposition unchanged

#### Scenario: Evidence history cannot be reconstructed safely
- **WHEN** direct records conflict or required ownership, chronology, or links are unavailable
- **THEN** Plan Review stops with an explicit limitation or blocker instead of selecting a favorable record or searching unrelated history

### Requirement: Plan Review challenges experiment readiness without adding ceremony
Plan Review SHALL verify that an experiment still justifies its total effort
and that its plan checks every applicable part of the real scored route that
can affect the claim, safety, or interpretation. A missing or inapplicable
part needs a claim-specific explanation when the reason is not obvious.

#### Scenario: A simplified check is presented as full qualification
- **WHEN** a planned canary skips a part of the scored route that can affect the experiment's claim or an important failure
- **THEN** Plan Review records a blocking defect or requires the claim to be narrowed to what the canary actually checks

#### Scenario: A repair would rewrite a scored run
- **WHEN** a plan permits repair, replacement, recalculation, or continuation inside a generation after scored observations begin
- **THEN** Plan Review requires that generation to remain unchanged and moves any allowed repair into a new, requalified generation

#### Scenario: A recovery envelope is open-ended
- **WHEN** an envelope lacks a finite successor limit, permits result-driven changes, omits cumulative cost or safety limits, or can change an approved decision
- **THEN** Plan Review blocks the envelope from granting successor authority

#### Scenario: Recovery uses another name
- **WHEN** a correction, rerun, replacement, continuation, redrive, or successor can repeat decision-bearing work after failure
- **THEN** Plan Review applies the complete finite-recovery checks regardless of whether the plan calls it a retry

#### Scenario: No recovery is authorized
- **WHEN** a named failure is terminal and the plan permits no repair, repetition, continuation, or successor
- **THEN** Plan Review verifies the terminal stop without requiring recovery machinery

#### Scenario: Manual rule sits outside the scorer
- **WHEN** the terminal assessment plans to apply a decision rule not implemented and checked in the actual scorer and admission path
- **THEN** Plan Review records a blocking plan defect rather than accepting manual review as score authority

#### Scenario: Actual runtime identity is an unnecessary hard gate
- **WHEN** a plan requires independently observed actual runtime identity but the claim does not depend on it and the harness cannot expose it
- **THEN** Plan Review requires the plan to record the limitation instead of creating an infeasible prerequisite

#### Scenario: Permission is mistaken for runtime proof
- **WHEN** a plan treats approval or waiver as proof of a runtime-dependent fact that has not been independently observed
- **THEN** Plan Review requires an authorized observation or a changed claim or method and does not accept authority alone as proof

#### Scenario: Proposed trace is disproportionate
- **WHEN** a direct measure and small checked comparison protect the claim but the plan adds a general telemetry platform or raw transcript retention
- **THEN** Plan Review requires the simpler complete evidence path

### Requirement: Plan Review assesses owner comprehension
Plan Review SHALL assess whether the intended owner can understand the
complete plan's practical outcome, important boundaries, authority, material
risks, acceptance approach, and next decision. It SHALL ground a readability
finding in an observable comprehension failure or a violated shared writing
rule.

#### Scenario: Owner cannot identify the plan's practical meaning
- **WHEN** the plan is formally complete but its intended owner cannot identify the proposed result, a consequential boundary, their decision, or what later acceptance will establish because the artifacts rely on unexplained abstraction
- **THEN** Plan Review records a material readability finding and routes the exact warranted correction through Change Update

#### Scenario: Finding is only stylistic preference
- **WHEN** a reviewer prefers different wording but identifies no comprehension failure, violated writing rule, or risk to the owner's decision
- **THEN** Plan Review does not block the plan or require a correction for that preference

#### Scenario: Existing review context is sufficient
- **WHEN** the presiding review can assess owner readability from the stable plan, owner feedback, and existing writing evidence
- **THEN** Plan Review completes the proportional check without dispatching an isolated reviewer solely for readability

### Requirement: Stage 2 classifies findings by current value
Before a review finding enters current plan scope, Stage 2 SHALL classify its
parent-relative value as `blocking now`, `separate valuable outcome`,
`optional assurance`, or `reject`.

#### Scenario: Reviewer proposes a useful generalized validator
- **WHEN** a validator could be useful but the current outcome and risks do not require it
- **THEN** Stage 2 classifies it as a separate valuable outcome, optional assurance, or reject rather than adding it as a stability blocker

#### Scenario: Missing permission proof blocks the current plan
- **WHEN** the plan cannot establish permission required for its intended current effect
- **THEN** Stage 2 classifies the finding as blocking now and records the concrete permission consequence

### Requirement: Plan Review challenges proof-system overbuild
When a plan proposes material proof machinery, Plan Review SHALL compare it
with a credible simpler complete way to answer the current decision.
Additional validators, scorers, proof venues, registries, generalized
harnesses, or other assurance machinery SHALL become plan-stability
requirements only when omitting them would leave a concrete current claim,
safety, permission, correctness, recovery, or terminal-evidence consequence
unresolved.

#### Scenario: Simpler faithful proof answers the current decision
- **WHEN** a smaller faithful check can resolve the current decision and the proposed generalized proof machinery protects no additional current required claim or risk
- **THEN** Plan Review does not make that generalized machinery a stability requirement merely because it would provide additional assurance

### Requirement: Plan Review can consume external substantive plan review
Under the External Advisory route, Plan Review SHALL allow the selected
external advisory agent to inspect the exact plan checkpoint and perform
eligible read-only Stage 1 work, including owner-objective and roadmap
alignment, completeness, architecture, a credible simpler complete
alternative, evidence and testing proportionality, outcome preservation,
documentation and usability, findings, and limitations.

#### Scenario: External agent reviews a complete plan
- **WHEN** the owner returns an applicable packet containing substantive Plan Review Stage 1 work against the qualified plan checkpoint
- **THEN** Plan Review checks current and local gaps and proceeds through presiding Stage 2 without materially repeating the external semantic review

#### Scenario: Owner begins Plan Review externally
- **WHEN** the owner starts directly with an external advisory agent against an exact inspectable complete-plan checkpoint
- **THEN** the returned packet may supply eligible Stage 1 work without a prior governed-agent-created review session or handoff

#### Scenario: External finding supplies correction realization
- **WHEN** an external Plan Review finding is material and inspectable evidence supports a correction shape
- **THEN** the finding supplies affected plan meaning, proportionate correction realization, preserved content, evidence consequences, and remaining local checks while Stage 2 retains disposition and authority

#### Scenario: Accepted plan finding carries correction detail
- **WHEN** Stage 2 accepts an external finding with supported prospective correction
- **THEN** Change Update receives the affected and preserved plan meaning, replacement shape, evidence consequences, and remaining checks without inventing the correction anew

#### Scenario: External Plan Review is owner-readable
- **WHEN** external Plan Review Stage 1 completes
- **THEN** its response presents a faithful Executive Summary first and the complete correction-ready External Governed Work Packet second

#### Scenario: External Plan Review summary is scan-first
- **WHEN** external Plan Review Stage 1 returns one or more material findings
- **THEN** the Executive Summary presents the overall conclusion first and one concise point-form block per material finding covering its meaning, importance, likely correction, and practical risks before the complete correction-ready packet

### Requirement: Plan Review assesses proposed documentation and actual planning artifacts
Plan Review SHALL apply the shared planning-target documentation method to the
complete Documentation Plan and its relationship to the proposed change. It
SHALL block plan stability for any material documentation-responsibility or
proposed-result defect and route correction through Change Update.

#### Scenario: Material consumer is omitted
- **WHEN** a plan materially changes reusable knowledge but omits one directly affected consumer
- **THEN** Plan Review rejects the Documentation Plan as incomplete and routes Change Update

#### Scenario: Proposed documentation shape hides prerequisites
- **WHEN** a plan names the right documents but proposes a structure that hides prerequisites, duplicates the canonical procedure, or makes the procedure materially difficult to follow
- **THEN** Plan Review records a prospective documentation-design defect before delivery

#### Scenario: Correct plan is embedded in opaque artifacts
- **WHEN** the Documentation Plan is substantively correct but its planning artifacts are materially opaque to the owner
- **THEN** Plan Review records an actual planning-artifact readability or documentation defect separately from documentation-governance correctness

### Requirement: Plan Review checks that the plan still serves its objective
Alongside its accepted minimum-sufficiency assessment, Plan Review SHALL check
whether supporting work has lost the requirements of the objective that caused
it to exist, separately scheduled support is being treated as its own outcome
without current value and owner approval, optional support is becoming
mandatory without reviewed need, or a series of corrections would materially
change the approved plan.

#### Scenario: Separate work claims independence by existence
- **WHEN** supporting work is planned as a separate change but provides no useful outcome on its own and the owner has not approved one
- **THEN** Plan Review requires it to remain tied to the original objective or asks the owner to decide whether it should become a separate outcome

### Requirement: Plan Review rewrites consequential owner-facing results
Before presenting a substantial plan assessment, correction recommendation,
protected-meaning briefing, or handoff, the presiding Plan Review agent SHALL
invoke the same-context rewrite over its material explanation. The rewrite
SHALL preserve findings, dispositions, authority, correction routes, evidence,
uncertainty, and stops and SHALL NOT become Stage 1, Stage 2, or proof that the
plan is stable.

#### Scenario: Review presents a consequential correction
- **WHEN** Stage 2 has prepared a substantial owner-facing correction recommendation
- **THEN** the presiding agent rewrites the explanation before presentation while preserving the canonical review structures

### Requirement: Plan Review preserves the governed lineage and relied-upon baseline
Presiding Plan Review SHALL retain mutation in the exact plan checkpoint's
canonical branch and unique registered worktree.

#### Scenario: Review begins on the bound branch
- **WHEN** Preflight receives a complete first plan on its governed branch
- **THEN** Plan Review records that exact tip as the review baseline and keeps every presiding review and correction return on the same branch and registered worktree

#### Scenario: Automatic isolated Stage 1 is selected
- **WHEN** Preflight selects internal isolated Stage 1 and the sanctioned harness mechanism can consume the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable local branch, worktree, or Paseo workspace

#### Scenario: Review checkpoint is unavailable remotely
- **WHEN** genuinely cross-machine or owner-operated external Stage 1 requires remote access but the exact checkpoint or packet cannot be published and verified under applicable authority
- **THEN** Plan Review stops that external route with the publication or access blocker and does not create a reviewer checkout as a fallback

#### Scenario: One finding causes a successor correction
- **WHEN** Stage 2 routes a correction that invalidates only named checks
- **THEN** the original reviewed checkpoint remains inspectable, Change Update creates one linked successor on the same branch, and bounded recheck repeats only those named checks

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction

#### Scenario: Corrected target enters substantive re-review
- **WHEN** Update has committed the corrected plan
- **THEN** Plan Review freezes that exact identity and preserves any later terminal record as a successor

### Requirement: Plan Review challenges proposed and retained tests and verification proportionality
Plan Review SHALL verify that the shared rule's proportional guidance
threshold was applied and, when guidance is required but absent, SHALL require
its planned creation or reuse before stability. Plan Review SHALL
independently assess whether proposed tests and supporting apparatus match the
importance of the accepted behavior and its credible regression risk and use
the cheapest faithful method.

#### Scenario: A proposed test exceeds the risk it protects
- **WHEN** a plan proposes verification whose construction or recurring burden is not justified by the importance of the accepted behavior and credible regression risk
- **THEN** Plan Review requires a cheaper faithful method or a corrected justification before stability

#### Scenario: Broad verification has a named affected boundary
- **WHEN** a plan identifies a changed shared assumption or boundary that narrower evidence cannot cover
- **THEN** Plan Review may accept the broader check with its trigger and protected claim recorded

#### Scenario: Broad verification repeats unchanged evidence
- **WHEN** a plan proposes a broad rerun without an invalidated assumption or named affected shared risk
- **THEN** Plan Review requires reuse of the applicable evidence or a corrected justification before stability

#### Scenario: Retention relies on sunk cost or test existence
- **WHEN** a materially expensive family is justified only because it already exists, was costly to build, increases coverage, or appears rigorous
- **THEN** Plan Review rejects that justification as insufficient

#### Scenario: Fast apparatus has substantial lifecycle burden
- **WHEN** a fixture, harness, or canary repository runs quickly but is costly to author, synchronize, diagnose, clean up, or maintain
- **THEN** Plan Review treats it as materially expensive and requires the complete family account

#### Scenario: Prose presence is offered as compliance evidence
- **WHEN** a plan proposes searching ordinary guidance for prescribed wording as proof that a writing or governance rule was followed
- **THEN** Plan Review rejects the evidence method unless the exact text is a stable machine-consumed interface

#### Scenario: A new family bypasses current project guidance

- **WHEN** a plan proposes a new family without showing why documented existing families cannot faithfully cover the risk
- **THEN** Plan Review requires reuse of an existing family or a proportionate new-family justification and guidance update before stability

### Requirement: Plan Review assesses self-contained change meaning
Plan Review SHALL assess a complete plan against its confirmed intended
outcome, origin evidence, accepted requirements, genuine prerequisites and
current applicable owner authority. It SHALL NOT require recurring roadmap
reads, copied roadmap phase coherence or roadmap edits as review
prerequisites.

#### Scenario: Detailed plan remains coherent
- **WHEN** the reviewed plan refines its owning outcome and genuine obligations
- **THEN** review assesses change artifacts without matching current roadmap wording or status

#### Scenario: Strategy reconciliation deferred
- **WHEN** a strategy correction is pending but the complete plan is otherwise valid and authorized
- **THEN** review may stabilize that plan without changing origin or inventing standalone divergence

#### Scenario: Protected outcome changed
- **WHEN** the proposed plan changes material approved meaning
- **THEN** review requires the exact existing confirmation/correction route before stability

### Requirement: Owner-requested plan review authorizes only review-owned effects
The request authorizes review-owned findings, recommendations, records, and
governed-workflow-run checkpointing only; it SHALL NOT by itself authorize
Change Update or execution.

#### Scenario: Owner requests review of an eligible complete plan
- **WHEN** the owner invokes Plan Review for a complete Apply-ready change whose execution has not begun
- **THEN** the skill freezes the checkpoint and runs the applicable proportional review

### Requirement: Plan human input enters Stage 2 while Stage 1 challenges independently
Eligible human Feedback or qualified Direction concerning the complete plan
SHALL enter Stage 2 directly after Preflight preserves its source and
authority class. Stage 1 SHALL inspect and challenge the plan independently
and MAY add material findings.

#### Scenario: Human input concerns the complete plan
- **WHEN** eligible human Feedback or qualified Direction concerns the complete plan
- **THEN** it enters Stage 2 directly after Preflight preserves its source and authority class, while Stage 1 independently inspects and challenges the plan

### Requirement: Ineligible plan targets return to their owning workflow
Incomplete, executing, and executed targets SHALL return to their owning
lifecycle workflow.

#### Scenario: Plan is incomplete
- **WHEN** the named change lacks a required complete planning artifact
- **THEN** Plan Review returns the target to Change Initiate and creates no review state

#### Scenario: Execution has begun
- **WHEN** the named change is executing or executed
- **THEN** Plan Review returns a direct request to Change Execute or Change Review as applicable, while accepting plan-changing input from the active lifecycle owner into Stage 2

### Requirement: Plan review records preserve history and only Stage 2 writes
Plan Review SHALL preserve prior feedback, decisions, and revision history.
Explore and isolated Stage 1 SHALL NOT write repository files. Stage 2 SHALL
write only its review record, MAY amend that record into the scope-clean
unpublished working commit through the operations standard, and SHALL NOT
mutate planning or delivery.

#### Scenario: Existing human feedback is recorded
- **WHEN** Plan Review receives or resumes after pre-execution human input
- **THEN** it preserves the input, source, disposition, decision, revision, and related agent findings in one record

#### Scenario: Manual independent review is pending
- **WHEN** mandatory fresh isolation must be carried to a fresh task
- **THEN** Plan Review records the frozen packet identity and pending status before output returns

### Requirement: Plan corrections are limited to two cycles without recursive review
Plan Review SHALL review the returned plan through bounded Stage 1 and Stage 2
and SHALL allow at most two correction cycles per blocker, counted in
`plan-review.md`. A finding SHALL NOT launch another review context, and Change
Update SHALL NOT certify the correction. A blocker that returns after its
second correction SHALL stop with an exact packet for owner judgment or
requalification.

#### Scenario: Review dispositions an actionable finding
- **WHEN** Plan Review verifies a warranted correction
- **THEN** it records the disposition and routes only a qualified Change Update

#### Scenario: Update return is effectively new
- **WHEN** Preflight cannot bound the returned facts reliably against the current plan baseline
- **THEN** the next Preflight selects isolated Stage 1 from the contained frozen packet

#### Scenario: Automatic bounded return
- **WHEN** an automatic Update return is classified `bounded`
- **THEN** Stage 1 stays context-integrated and no reviewer is dispatched

### Requirement: Roadmap Develop applies the review architecture internally
Roadmap Develop SHALL apply the shared review architecture internally at its
own strategic boundary and SHALL NOT invoke the owner-facing Plan Review entry
point.

#### Scenario: Roadmap mutation completes
- **WHEN** Roadmap Develop checkpoints an authorized roadmap mutation
- **THEN** it uses its internal Review procedure without invoking Plan Review

### Requirement: Failed plan readiness blocks stability and returns to the planning owner
A failed result SHALL block stability and isolated dispatch; an incomplete
first plan SHALL return to Change Initiate, while a defect introduced by a
later Change Update SHALL return through Change Update.

#### Scenario: First-plan boundary is incomplete
- **WHEN** a first plan has a missing, duplicate, misplaced, unreadable, or
  shorthand-labeled required planning object, an unreconciled delta operation,
  a materially composite task checkbox, or later lifecycle work such as
  requesting, inferring, or recording Human Acceptance in `tasks.md`
- **THEN** Plan Review blocks substantive review and isolated dispatch and
  returns the incomplete plan to Change Initiate

#### Scenario: Complete-plan boundary fails after initiation
- **WHEN** a later complete plan fails the same reconciliation
- **THEN** Plan Review records the defect and routes the exact correction
  through Change Update before selecting or dispatching Stage 1

#### Scenario: Preflight fails before reviewer selection
- **WHEN** the presiding complete-plan reconciliation finds an eligibility defect
- **THEN** Plan Review records the failed observation, dispatches no isolated reviewer, and returns the exact defect to the applicable planning owner for correction and repeated Preflight

### Requirement: Missed eligibility defects from isolated review are preserved and rerouted
If an isolated reviewer nevertheless returns a missed eligibility defect, Plan
Review SHALL preserve the defect evidence and the fact that substantive Stage
1 coverage did not begin. It SHALL route an already authorized correction
through the current planning owner and repeat Preflight without presenting the
internal correction as an owner decision. A first-plan producer defect SHALL
return to Change Initiate; a defect introduced by a later Change Update SHALL
return through Change Update.

#### Scenario: Isolated reviewer exposes a missed eligibility defect
- **WHEN** an isolated reviewer finds a complete-plan boundary defect that presiding Preflight should have detected
- **THEN** Plan Review preserves the evidence and incomplete-coverage limitation, routes the authorized correction through the applicable planning owner, and does not require an owner decision solely to resume Preflight

Plan Review SHALL use the self-contained change meaning and preserved origin trace without recurring roadmap qualification. Stage 2 SHALL assess genuine plan effects through its existing decision and correction procedure, and route separately requested strategy corrections to Roadmap Develop without forcing standalone reclassification or unnecessary delivery correction.

When the reviewed plan contains changed delta specifications, Stage 1 SHALL
independently invoke Operations' canonical archive-applicability protocol and
block plan stability on any defect. Plan Review SHALL link that shared
procedure rather than copy it into the skill.

### Requirement: Plan Review establishes its baseline and returns only defined results
After readiness reconciliation, Plan Review SHALL establish the plan-specific
review baseline, calibrate proportional rigor, select isolated or bounded
Stage 1, complete both review stages, and return only a stable plan, exact
correction route, owner decision, or requalification.

#### Scenario: Plan becomes stable
- **WHEN** both stages leave no blocking finding, required correction, stale claim, or owner decision
- **THEN** Plan Review records the stable plan checkpoint and returns control without editing the plan or authorizing execution

#### Scenario: Bounded Update returns
- **WHEN** Change Update returns a complete factual scope packet and Preflight classifies it as bounded against the plan baseline
- **THEN** Plan Review assesses changed and directly affected context with proportional rigor

### Requirement: Human plan input is an explicit Plan Review entry
Eligible human Feedback, Direction, comments, or a review request concerning a
complete plan SHALL be an explicit Plan Review entry and SHALL enter Stage 2
directly after Preflight preserves its source and authority.

#### Scenario: Human input concerns a complete plan
- **WHEN** eligible human Feedback, Direction, comments, or a review request concerns a complete plan
- **THEN** it is an explicit Plan Review entry that enters Stage 2 directly after Preflight preserves its source and authority

### Requirement: Automatic plan coverage selects bounded or isolated Stage 1 by rigor
For automatic entry, a plan with `new` coverage SHALL remain bounded when proportional rigor is Verification and MAY use one context-isolated read-only Stage 1 only when rigor is Focused, Deep, or Adversarial. A later plan SHALL use isolated Stage 1 only with the owner's yes that it is `effectively new`; the Stage 2 yes approving an effectively new correction SHALL count.

#### Scenario: Simple first complete plan arrives
- **WHEN** Change Initiate automatically hands off a reconciled first complete Apply-ready plan, Preflight records `new` coverage, and proportional factors select Verification
- **THEN** Plan Review Preflight selects bounded Stage 1 and dispatches no reviewer

#### Scenario: Higher-rigor first complete plan arrives
- **WHEN** Change Initiate automatically hands off a reconciled first plan with `new` coverage and proportional factors select Focused, Deep, or Adversarial rigor
- **THEN** Plan Review Preflight selects isolated read-only Stage 1 and records proportional rigor

#### Scenario: Update makes the plan effectively new
- **WHEN** Preflight judges a Change Update return replacement-level relative to the plan baseline
- **THEN** it dispatches an isolated reviewer citing the owner's Stage 2 yes for that correction, or else states why and asks the owner first; without a yes Stage 1 stays bounded

### Requirement: Plan Stage 2 owns dispositions and later corrections use bounded Stage 1
Stage 2 SHALL own dispositions and `plan-review.md`. A reliable later
correction SHALL use bounded Stage 1. Human entry SHALL follow the explicit
human-entry rule and exception.

#### Scenario: Bounded Update returns
- **WHEN** Change Update returns a complete factual scope packet and Preflight classifies it as bounded against the plan baseline
- **THEN** Plan Review assesses changed and directly affected context with proportional rigor

### Requirement: Plan Review stays read-only with at most one terminal isolated Stage 1
Plan Review SHALL keep planning and implementation read-only and SHALL allow
at most one isolated Stage 1 for the same target and review baseline in one
governed run. The isolated Stage 1 invocation SHALL be terminal after it
returns one labeled advisory packet and SHALL NOT be resumed or followed up.
The presiding main-agent context SHALL perform every bounded Plan Review
without dispatching a reviewer.

#### Scenario: Simple first complete plan arrives
- **WHEN** Change Initiate automatically hands off a reconciled first complete Apply-ready plan, Preflight records `new` coverage, and proportional factors select Verification
- **THEN** Plan Review Preflight selects bounded Stage 1 and dispatches no reviewer

#### Scenario: Higher-rigor first complete plan arrives
- **WHEN** Change Initiate or Change Update automatically hands off a reconciled plan with `new` or `effectively new` coverage and proportional factors select Focused, Deep, or Adversarial rigor
- **THEN** Plan Review Preflight selects isolated read-only Stage 1 and records proportional rigor

### Requirement: Plan corrections share one unpublished working commit until reliance
Before substantive review or another meaningful dependency fixes a checkpoint
as its baseline or result, the initial complete-plan mutation, Plan Review
record, every successive Change Update correction, bounded recheck, and
permitted follow-up for the same plan SHALL share one governed run and one
unpublished working commit when every amendment-safety predicate passes. Plan
Review SHALL NOT finalize an intermediate commit merely to route an authorized
correction to Change Update.

#### Scenario: Successive plan corrections remain one commit
- **WHEN** Plan Review routes authorized corrections before substantive review or another meaningful reliance fixes the working identity and every amendment-safety predicate passes
- **THEN** every Update return and review record in the current coherent batch amends the same working commit

### Requirement: Relied-upon plan checkpoints are preserved and corrections use one linked successor
Mere narration of a provisional hash SHALL NOT by itself create reliance. Once
substantive review uses the identity as its baseline or result, or another
meaningful reliance boundary is crossed, the workflows SHALL preserve that
checkpoint regardless of whether it remains unpublished, dependency-free
`HEAD`. The current coherent authorized correction batch SHALL use one
explicitly linked successor.

#### Scenario: Published plan checkpoint cannot be amended
- **WHEN** a correction follows substantive review, publication, dependency, or another meaningful reliance on the plan checkpoint
- **THEN** Plan Review preserves that checkpoint and routes the current coherent authorized correction batch through one explicitly linked successor

### Requirement: Plan correction successors stay provisional only while safe and grant no authority
The linked plan correction successor MAY be amended while it remains
provisional and every amendment-safety predicate passes. If the successor
later becomes meaningfully relied upon, the workflows SHALL preserve it; a
later independently authorized coherent batch MAY use the next linked
successor. Successor mechanics SHALL NOT grant correction or lifecycle
authority, create one commit per finding, or turn an unresolved non-reliance
safety failure into automatic permission for another commit.

#### Scenario: A reviewed successor needs a later correction
- **WHEN** a plan-correction successor has itself become a substantive Plan Review baseline or result and a later correction batch is independently authorized
- **THEN** Plan Review preserves that relied-upon successor, routes the later batch through the next linked successor, and repeats only checks invalidated by that later batch

### Requirement: Plan Review records execution permission separately from stability
Plan Review SHALL record execution permission and same-session continuation
policy separately and SHALL NOT infer either from plan stability. When the
plan is stable and its recorded protected-meaning confirmation includes
execution, Plan Review SHALL launch Change Execute in a fresh session without
another owner question.

#### Scenario: Plan becomes stable under confirmed execution authority
- **WHEN** both stages leave no blocking finding, required correction, stale claim, or owner decision, and the recorded confirmation includes execution
- **THEN** Plan Review records the stable plan checkpoint and launches Change Execute without editing the plan or asking the owner

#### Scenario: Plan becomes stable
- **WHEN** the plan is stable and the recorded confirmation withheld execution or a recorded dependency is unmet
- **THEN** Plan Review records the stable checkpoint and returns control without starting execution

### Requirement: Repeated scenario names are compared and kept exactly once
When reconciliation finds repeated scenario names, it SHALL compare those
blocks and require the final accepted result to retain the reviewed occurrence
of each repeated scenario exactly once.

#### Scenario: Modified requirement contains duplicate scenario meaning
- **WHEN** delta reconciliation finds repeated scenario names whose blocks differ
- **THEN** Plan Review blocks stability until the plan identifies the reviewed occurrence to retain and any runtime-required temporary multiplicity has one exact normalization and final-inventory proof

### Requirement: Unresolved repeated scenario names are rejected except for planned runtime-required normalization
Plan Review SHALL reject unresolved repeated names even when strict schema
validation passes, except when the current OpenSpec runtime demonstrably
requires temporary pre-archive multiplicity and the stable plan contains one
exact Completion-owned post-synchronization normalization with direct
final-inventory proof.

#### Scenario: Modified requirement contains duplicate scenario meaning
- **WHEN** delta reconciliation finds repeated scenario names whose blocks differ
- **THEN** Plan Review blocks stability until the plan identifies the reviewed occurrence to retain and any runtime-required temporary multiplicity has one exact normalization and final-inventory proof

### Requirement: Corrected-plan stability requires affected-owner closure and committed returns
Corrected-plan stability SHALL require closure across materially affected
authoritative owners, not only edited-file coherence. Same-context
Review-to-Update continuation alone SHALL NOT demand an intermediate durable
commit; Update-to-Review SHALL commit the corrected target.

#### Scenario: Changed meaning leaves another accepted owner unresolved
- **WHEN** a bounded correction fixes the named finding but an affected accepted owner still conflicts
- **THEN** Plan Review withholds stability and routes the complete affected correction

#### Scenario: Successive plan corrections remain one commit
- **WHEN** Plan Review routes authorized corrections before substantive review or another meaningful reliance fixes the working identity and every amendment-safety predicate passes
- **THEN** every Update return and review record in the current coherent batch amends the same working commit

### Requirement: Deep and Adversarial plan review compose read-only Explore
Deep challenge and Adversarial premise review SHALL compose read-only
`openspec-explore` to examine premises and alternative approaches. Explore
SHALL receive the frozen review packet without the authoring conversation,
create no artifact, perform no implementation or auto-capture, and return only
advisory evidence and options to Stage 1.

#### Scenario: Plan is high risk and alternative-rich
- **WHEN** failure is hard to reverse and several credible approaches could improve the result
- **THEN** Plan Review selects Adversarial premise review and composes read-only Explore

### Requirement: Isolated plan review maps rigor to requested reasoning
When Stage 1 is isolated, rigor SHALL inform the agent's reviewer-escalation judgment and recommended reasoning. It SHALL remain distinct from model availability and context independence. Rigor SHALL NOT select a pair or a tier; Deep challenge and Adversarial premise review SHOULD lead the agent to recommend reviewer escalation or high reasoning, and any escalation needs owner approval.

#### Scenario: Deep challenge selects a stronger reasoning setting
- **WHEN** Plan Review selects Deep challenge and the reviewer pair is not already fixed by the plan or Direction
- **THEN** the agent recommends escalation or a high-reasoning pair, only the owner's approval or selection is dispatched, and requested and actual settings are recorded when known

### Requirement: Bounded plan Stage 1 dispatches no profile and fallbacks are recorded
Bounded Stage 1 SHALL NOT dispatch a profile. An unavailable local reviewer
SHALL follow the external-reviewer route without weakening the declared review
tier.

#### Scenario: Host substitutes the requested review model
- **WHEN** the local reviewer cannot provide the owner-selected pair
- **THEN** Plan Review substitutes no model, keeps its declared rigor, and follows the external-reviewer route under `governed-review`, recording the reason

### Requirement: Plan Stage 2 records the disposition and affected-surface set
Stage 2 SHALL apply the complete shared impact-assessment method, record the
governing response and disposition, produce the exact affected-surface set,
and determine authority and lifecycle route.

#### Scenario: No correction is warranted
- **WHEN** evidence shows a finding is already satisfied, mistaken, optional, declined, or deferred without blocking stability
- **THEN** Plan Review records the disposition and preserves the stable plan

### Requirement: Plan Review routes a bounded Update only with existing authority
Plan Review MAY route a Change Update automatically when the correction
preserves the plan's confirmed protected meaning, including its effect
envelope, and no consequential owner choice remains; the confirmed plan SHALL
be that authority. Otherwise it SHALL stop for authority, human judgment, or
requalification. Findings SHALL NOT grant authority and Plan Review SHALL NOT
mutate planning artifacts.

#### Scenario: AI finding identifies a plan inaccuracy
- **WHEN** Stage 2 verifies a bounded inaccuracy that preserves protected meaning
- **THEN** Plan Review routes Change Update automatically and sends its factual return through Preflight before reviewing the correction

#### Scenario: A setup step is missing
- **WHEN** an escalation shows a remote host lacked a dependency that the envelope's environment setup covers but no task prepared
- **THEN** Plan Review routes Change Update to add the readiness task without asking the owner

#### Scenario: Human feedback suggests a different architecture
- **WHEN** the suggested correction changes protected meaning or leaves a consequential choice
- **THEN** Plan Review records impact and recommendation and stops for exact owner authority or judgment

#### Scenario: The fix needs a larger envelope
- **WHEN** the correction needs a host, effect kind, target or limit the confirmed envelope does not include
- **THEN** Plan Review proposes the envelope change to the owner as a protected-meaning change before Change Update

#### Scenario: Manual review has no correction authority
- **WHEN** an owner-requested Plan Review identifies a warranted correction and the request did not separately authorize mutation
- **THEN** Plan Review records the impact assessment and recommendation and stops for exact owner approval before Change Update

### Requirement: Plan correction packets state complete affected-owner consequences
The exact correction packet SHALL state changed and preserved protected
meaning, the smallest materially affected owner set and each owner’s
correction or no-change result, invalidated and preserved proof, direct
contradictions, and minimum-sufficiency consequences.

#### Scenario: Correction packet omits an affected owner
- **WHEN** the proposed correction changes meaning that an accepted scenario depends on but the packet has no reconciliation for it
- **THEN** Stage 2 keeps the packet incomplete before mutation

### Requirement: Plan Review verifies required evidence obligations exist
Plan Review SHALL verify the full stable Automated Evidence and Human
Acceptance obligations required by accepted evidence policy, including
explicit policy-compliant inapplicability. It SHALL NOT satisfy an assessment
by iterating over an absent object or empty required set. An incomplete
first-plan candidate SHALL return to Change Initiate; a later complete-plan
defect SHALL route through Change Update.

#### Scenario: Documentation Plan is absent
- **WHEN** every schema-reported artifact exists but the canonical Documentation Plan is absent
- **THEN** Plan Review records a blocking completeness defect and does not declare stability

#### Scenario: Evidence and Acceptance Plan is absent
- **WHEN** a proposal has no Evidence and Acceptance Plan
- **THEN** Plan Review rejects the plan rather than producing an acceptance preview from unlabelled prose

#### Scenario: Required stable label class is empty
- **WHEN** later proof or owner satisfaction is required but no full stable label exists for that obligation class
- **THEN** Plan Review records the missing class as a blocking completeness defect

#### Scenario: Explicit inapplicability is reviewed
- **WHEN** accepted policy permits an obligation to be inapplicable and the plan records the basis and remaining proof
- **THEN** Plan Review assesses the explicit rationale instead of requiring a ceremonial placeholder

### Requirement: Plan Review assesses planned evidence labels as planned proof
For a whole-plan review, Plan Review SHALL assess every planned Automated
Evidence and Human Acceptance label for a clear claim, proportional and
feasible method, expected result, timing, stable identity, relationship to
material risk, and coverage without duplication. For bounded review it SHALL
assess only affected labels. It SHALL treat those entries as planned proof,
not observed results.

#### Scenario: Explicit inapplicability is reviewed
- **WHEN** accepted policy permits an obligation to be inapplicable and the plan records the basis and remaining proof
- **THEN** Plan Review assesses the explicit rationale instead of requiring a ceremonial placeholder

### Requirement: Stable plans include a concise acceptance preview
Before returning a stable plan, Plan Review SHALL give the owner a concise
acceptance preview that distinguishes what execution must prove automatically
from what the owner will later observe or decide, explains why each human gate
remains necessary, and invites feedback or a request for more detail. Feedback
on the preview SHALL enter Stage 2 directly.

#### Scenario: Evidence and acceptance plan is ready
- **WHEN** every planned evidence and acceptance label is coherent, proportional, feasible, and sufficient
- **THEN** Plan Review summarizes the automatic proof and later owner obligations and invites feedback before returning the stable plan

#### Scenario: Owner requests more acceptance detail
- **WHEN** the owner asks how a planned Human Acceptance gate will work
- **THEN** Plan Review explains its claim, requested observation or decision, expected result, timing, and safe alternatives without treating the question as acceptance

#### Scenario: Owner agrees with the preview
- **WHEN** the owner confirms that the planned acceptance approach is understandable and appropriate
- **THEN** Plan Review may record that feedback but records no acceptance result

### Requirement: Preview feedback re-review stays independent and acceptance is never recorded early
When the input requires another review pass, Stage 1 SHALL independently
inspect only the affected plan and evidence and SHALL NOT receive the supplied
human input. Plan Review SHALL NOT perform, infer, waive, or record Human
Acceptance before delivery.

#### Scenario: Owner proposes a different acceptance gate
- **WHEN** feedback would materially add, remove, or change an acceptance claim
- **THEN** Plan Review performs impact assessment and routes an authorized Change Update before reviewing the corrected plan

#### Scenario: Owner agrees with the preview
- **WHEN** the owner confirms that the planned acceptance approach is understandable and appropriate
- **THEN** Plan Review may record that feedback but records no acceptance result

### Requirement: Human plan entry dispatches from the presiding session unless external work is supplied
For human entry, the presiding session SHALL dispatch the owner-requested isolated Stage 1 itself, or run Stage 1 in context when the owner asks, unless the owner supplies applicable owner-operated external Stage 1 work. In every case the presiding context SHALL retain Preflight, local-gap inspection, stability, Stage 2 and records, and SHALL consume external work without redispatch or repeated unchanged semantic review.

#### Scenario: Owner invokes Plan Review directly
- **WHEN** the owner invokes Plan Review for an existing complete plan without applicable external Stage 1 work
- **THEN** the presiding session dispatches one isolated Stage 1 and separately records the applicable coverage

#### Scenario: Owner supplies external Plan Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact complete-plan checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

### Requirement: Human plan review still calibrates rigor and records external sources
Plan Review SHALL still calibrate proportional rigor, inspect the complete
necessary scope, preserve supplied human input for Stage 2, and record the
external source and limitations truthfully.

#### Scenario: Owner directly requests first-plan review
- **WHEN** the owner directly invokes Plan Review for an existing first plan
- **THEN** coverage is recorded as `new` and Stage 1 is context-integrated or consumes applicable external prior work under the shared rule

#### Scenario: Human input concerns an effectively new plan
- **WHEN** direct human input asks to review an existing effectively new plan
- **THEN** the active session records `effectively new` coverage, applies the human-entry composition rule, and stops if target facts cannot be established

### Requirement: Fresh-context plan review requires a manually opened fresh session
If the owner wants fresh-context review without supplying external prior work,
the workflow MUST explain that the owner can open a fresh session and invoke
Plan Review there. The new session performs context-integrated Stage 1 itself
and MUST NOT internally redispatch the review.

#### Scenario: Owner requests independence in the active session
- **WHEN** the owner asks the directly invoked Plan Review session to dispatch an independent reviewer
- **THEN** the workflow does not dispatch one and provides the fresh-session instruction

#### Scenario: Owner opens a fresh Plan Review session
- **WHEN** the owner manually opens a fresh session and invokes Plan Review without applicable external prior work
- **THEN** that session performs context-integrated Stage 1 itself without isolated dispatch and records coverage separately

#### Scenario: Owner explicitly requests fresh plan review
- **WHEN** the owner asks the active Plan Review session for fresh independent review without supplying external prior work
- **THEN** it does not dispatch and directs the owner to invoke Plan Review in a manually opened fresh session

### Requirement: Only automatic Initiate or Update handoff may select isolated plan Stage 1
Only automatic entry from a frozen Change Initiate or Change Update mutation
handoff MAY select isolated Stage 1 under the shared Preflight criteria, and
automatic Verification-tier review SHALL remain context-integrated.

#### Scenario: Initiation hands off the first plan automatically
- **WHEN** Change Initiate automatically hands a complete first plan to Plan Review
- **THEN** the proportional automatic complete-pass routing rules apply

### Requirement: Plan Review challenges outcome authority and result mapping
For every governed change, Plan Review SHALL challenge whether the confirmed
intended outcome remains authoritative across the plan, whether each material
partial or terminal result maps honestly to it, and whether the plan includes
the requirements and prerequisites necessary to achieve it. If the objective
requires multiple sequenced changes, Plan Review SHALL require the sequencing
question to return to Roadmap Develop.

#### Scenario: Universal outcome check applies without workflow burden
- **WHEN** a diagnostic, research, policy, documentation, or safety plan has no material workflow or burden promise
- **THEN** Plan Review still challenges partial and terminal result mapping but does not require a six-field burden statement or user-workflow check

#### Scenario: Candidate outcome exceeds its governing objective
- **WHEN** the plan delivers an independently deferrable result beyond its roadmap item or legitimate standalone objective
- **THEN** Plan Review records the scope defect and routes it according to its plan or roadmap consequence before stability

### Requirement: Material workflow burden needs an early real-entry check
When user workflow or burden is material, Plan Review SHALL also challenge
whether reproducible work has moved to the user and whether a proportional
early check starting where the real user or operator starts precedes any claim
that tests of individual parts establish the promised workflow or burden
result.

#### Scenario: Plan transfers observable state to the user
- **WHEN** a simplification plan asks the user to provide state the system can observe, derive, or restore without explaining why it is irreducible
- **THEN** Plan Review records possible outcome contradiction and challenges a bounded system-owned alternative before declaring the plan sufficient

#### Scenario: Component proof omits the real entry path
- **WHEN** a plan claims reduced operational burden from component fixtures but schedules no proportional early observation from the confirmed primary interaction
- **THEN** Plan Review routes correction of the proof plan before stability

### Requirement: Plan Review compares credible simpler approaches
The review SHALL identify credible simpler outcomes or approaches and compare
their behavior, dependencies, risk, reversibility, documentation, proof, and
roadmap consequences. It SHALL challenge a credible bounded system-owned
alternative before accepting a choice between manual user work and broad
automation.

#### Scenario: A simpler complete approach exists
- **WHEN** a credible approach delivers the same settled outcome with less complexity or risk and preserves required closure and proof
- **THEN** Plan Review records the alternative as a material finding and routes any accepted plan correction through Change Update

#### Scenario: Plan transfers observable state to the user
- **WHEN** a simplification plan asks the user to provide state the system can observe, derive, or restore without explaining why it is irreducible
- **THEN** Plan Review records possible outcome contradiction and challenges a bounded system-owned alternative before declaring the plan sufficient

#### Scenario: Alternatives avoid the material choice
- **WHEN** a plan's alleged alternatives avoid the real architecture, state, proof, or roadmap-boundary decision
- **THEN** Plan Review records a material finding and routes correction through the existing Plan Review response path

### Requirement: Plan Review never removes work needed for correctness or proof
Plan Review SHALL NOT recommend removal merely to reduce file or task count,
and it SHALL retain work needed for correctness, security, permissions,
recovery, compatibility, documentation, and evidence.

#### Scenario: Smaller would be incomplete
- **WHEN** removing planned work would weaken required behavior, safety, dependency closure, documentation, or truthful proof
- **THEN** Plan Review retains that work and does not equate minimum sufficiency with a smaller task or file count

### Requirement: Minimality claims require a real comparison
Review SHALL inspect the producer's comparison and evidence rather than repeat
the producer step as a substitute. A bare conclusion that a plan is already
minimal, alternatives that are all obviously incomplete, or comparison only
with an obviously larger service, database, framework, registry, or platform
SHALL NOT establish minimum sufficiency.

#### Scenario: Alternatives avoid the material choice
- **WHEN** a plan's alleged alternatives avoid the real architecture, state, proof, or roadmap-boundary decision
- **THEN** Plan Review records a material finding and routes correction through the existing Plan Review response path

### Requirement: Absorbed work and retained complexity need current justification
Review SHALL reject later-item or independently optional work absorbed without
the required comparison and consequence assessment. Every retained material
addition beyond a credible minimum-complete baseline SHALL have a concrete
current justification in the outcome, safeguards, delivery, compatibility,
migration, recovery, documentation, or truthful proof.

#### Scenario: Later-item work was absorbed after expansion
- **WHEN** material scope expansion adds work assigned to another roadmap item without a repeated comparison and consequence assessment
- **THEN** Plan Review returns that work to its existing owner or routes the consequential roadmap decision

#### Scenario: Retained complexity has a concrete current basis
- **WHEN** a material plan element is traceable to the current outcome, a necessary safeguard, delivery, compatibility, migration, recovery, documentation, or truthful proof
- **THEN** Plan Review preserves it and does not treat fewer files, tasks, tests, or components as sufficient by itself

### Requirement: Material plan changes reapply the minimum-sufficiency comparison
When Stage 2 accepts feedback or a correction that materially changes
protected plan meaning, it SHALL reapply the affected objective/outcome or
outcome/plan comparison before authorizing correction. Its disposition SHALL
emit the resulting baseline, material difference, removed or routed work, and
justification for retained complexity. It MAY omit categories with no material
result.

#### Scenario: Stage 2 accepts a material plan change
- **WHEN** Stage 2 accepts feedback or a correction that materially changes protected plan meaning
- **THEN** it reapplies and emits the affected minimum-sufficiency comparison before authorizing Change Update

### Requirement: Only material changes trigger the comparison and bare assertions never satisfy it
Immaterial wording repair or restoration of already-reviewed meaning does not
trigger reapplication. A bare assertion that the corrected plan remains
minimal SHALL NOT satisfy a triggered comparison.

#### Scenario: Stage 2 accepts a material plan change
- **WHEN** Stage 2 accepts feedback or a correction that materially changes protected plan meaning
- **THEN** it reapplies and emits the affected minimum-sufficiency comparison before authorizing Change Update

### Requirement: Decision-critical plan measures have clear decision meaning
For every decision-critical measure, review SHALL also challenge its decision
meaning, unit, observation boundary, candidate authoritative source and
derivation, ambiguity handling, and whether its plausible results can
distinguish actions or material risks. Apparatus details MAY remain readiness
prerequisites, but the measure's useful decision meaning SHALL be clear before
selection.

#### Scenario: Proposed measure has no stable source or meaning
- **WHEN** a planned measure lacks a defined unit, observation boundary, candidate authoritative source, or decision-relevant interpretation
- **THEN** Plan Review blocks experiment selection until the measure can distinguish the practical outcomes honestly

### Requirement: External plan evidence is challenged for fit and local proof
For material external evidence, Plan Review SHALL challenge actual source
inspection, claim fit, provenance and freshness, warranted independence and
counterevidence, applicability, retained influence on alternatives, and
whether local claims have proportionate project proof or an honest unresolved
limit.

#### Scenario: External evidence is presented as local proof
- **WHEN** a plan relies on an external source to claim current project behavior, compatibility, feasibility, compliance, or outcome effect without an applicability bridge or local evidence
- **THEN** Plan Review records the proof gap and requires proportionate local validation or an explicit unresolved limitation

### Requirement: Plan Review starts from cited prerequisite evidence records
Before accepting a plan summary that relies on earlier governed-work evidence,
Plan Review SHALL start from the cited prerequisite change and its canonical
`evidence.md`. It SHALL inspect directly linked `findings.md`, review records,
completion and archive entries, and explicitly linked supplements that can
change the cited claim.

#### Scenario: Favorable intermediate state precedes terminal failure
- **WHEN** a cited prerequisite was provisionally favorable but its canonical evidence history later records terminal failure
- **THEN** Plan Review blocks the favorable summary until it truthfully preserves that terminal disposition

#### Scenario: Supplement and current authority remain bounded
- **WHEN** a directly linked supplement establishes narrower facts or current owner authority permits use despite historical failure
- **THEN** Plan Review preserves the supplement within its scope, records current authority separately, and leaves the historical terminal disposition unchanged

### Requirement: Historical terminal dispositions are preserved and evidence gaps stop
Plan Review SHALL preserve the authoritative terminal disposition unless an
authorized owning record explicitly changes it, preserve bounded supplements
only within their stated scope, and record current owner authority separately
from historical evidence. It SHALL stop with an explicit limitation or blocker
when links, ownership, chronology, or source precedence are missing or
conflicting.

#### Scenario: Supplement and current authority remain bounded
- **WHEN** a directly linked supplement establishes narrower facts or current owner authority permits use despite historical failure
- **THEN** Plan Review preserves the supplement within its scope, records current authority separately, and leaves the historical terminal disposition unchanged

#### Scenario: Evidence history cannot be reconstructed safely
- **WHEN** direct records conflict or required ownership, chronology, or links are unavailable
- **THEN** Plan Review stops with an explicit limitation or blocker instead of selecting a favorable record or searching unrelated history

### Requirement: Favorable intermediate evidence is never promoted to a pass
Plan Review SHALL NOT promote a favorable intermediate state, archive event,
waiver, or narrower supplement into a pass or broader conclusion, and SHALL
NOT require repository-wide historical search without a concrete contradiction
that can affect the claim.

#### Scenario: Favorable intermediate state precedes terminal failure
- **WHEN** a cited prerequisite was provisionally favorable but its canonical evidence history later records terminal failure
- **THEN** Plan Review blocks the favorable summary until it truthfully preserves that terminal disposition

#### Scenario: Archive waiver did not create a pass
- **WHEN** an owner waiver permitted archival while explicitly preserving failure or unresolved acceptance
- **THEN** Plan Review records the waiver and limitation without treating archive as proof of success

### Requirement: Plan Review challenges experiment integrity and executable coverage
Review SHALL challenge privacy, containment, useful diagnostics, assignment
recording, terminal states, summary admission, immutable failed runs, evidence
claims, and any suggestion that a simplified test proves a larger route. It
SHALL verify that pre-build prerequisites are feasible and that every planned
response field, terminal criterion, measurement derivation, comparison rule,
and summary-admission rule is covered by the actual executable path and
applicable independent known answers.

#### Scenario: A simplified check is presented as full qualification
- **WHEN** a planned canary skips a part of the scored route that can affect the experiment's claim or an important failure
- **THEN** Plan Review records a blocking defect or requires the claim to be narrowed to what the canary actually checks

#### Scenario: Manual rule sits outside the scorer
- **WHEN** the terminal assessment plans to apply a decision rule not implemented and checked in the actual scorer and admission path
- **THEN** Plan Review records a blocking plan defect rather than accepting manual review as score authority

### Requirement: Runtime and provenance claims are challenged against what they support
Review SHALL challenge requested, selected, and observed runtime-setting
claims according to the claim they support. It SHALL verify that privacy-safe
provenance can support each decision-critical derived value and dependent
claim, and require the comparison to stop when it cannot.

#### Scenario: Actual runtime identity is an unnecessary hard gate
- **WHEN** a plan requires independently observed actual runtime identity but the claim does not depend on it and the harness cannot expose it
- **THEN** Plan Review requires the plan to record the limitation instead of creating an infeasible prerequisite

#### Scenario: Permission is mistaken for runtime proof
- **WHEN** a plan treats approval or waiver as proof of a runtime-dependent fact that has not been independently observed
- **THEN** Plan Review requires an authorized observation or a changed claim or method and does not accept authority alone as proof

### Requirement: Finite recovery plans are challenged in full and may authorize no recovery
Plan Review SHALL check recovery terms for runs that touch real systems, cost
money or take a long time against the shared recovery standard, and SHALL block
terms that are over-restrictive or lack a finite retry allowance or a stop for
when correction stops working. For an experiment, Plan Review SHALL find every
path that can try again after failure or invalidity, regardless of its label,
and each SHALL be prohibited or satisfy the experiment recovery rule. A plan may
authorize no recovery.

#### Scenario: Recovery uses another name
- **WHEN** a correction, rerun, replacement, continuation, redrive, or successor can repeat decision-bearing work after failure
- **THEN** Plan Review applies the complete finite-recovery checks regardless of whether the plan calls it a retry

#### Scenario: Recovery terms have no finite limit or stop
- **WHEN** recovery terms lack a finite retry allowance or a stop for when correction stops working
- **THEN** Plan Review blocks stability and requires terms under the shared recovery standard

#### Scenario: Experiment recovery terms are challenged in full
- **WHEN** an experiment plan has a path that can repair, correct, rerun, repeat, replace, continue, redrive, or create a successor after failure or invalidity
- **THEN** Plan Review challenges its maximum successors, successor identity, repeated checks, cumulative limits, unchanged decisions and invariants, result-chasing barrier, authority end, and stop rules

#### Scenario: A recovery envelope is open-ended
- **WHEN** an envelope lacks a finite successor limit, permits result-driven changes, omits cumulative cost or safety limits, or can change an approved decision
- **THEN** Plan Review blocks the envelope from granting successor authority

#### Scenario: No recovery is authorized
- **WHEN** a named failure is terminal and the plan permits no repair, repetition, continuation, or successor
- **THEN** Plan Review verifies the terminal stop without requiring recovery machinery

#### Scenario: Recovery terms are over-restrictive
- **WHEN** recovery terms lock down setup the run does not test, so that fixing an ordinary setup slip would need new approval, or allow no retry without a named risk
- **THEN** Plan Review blocks stability and requires terms under the shared recovery standard

### Requirement: Plan Review assesses operational effect and rejects unnecessary trace work
Review SHALL assess operational effect rather than rely on keyword matching,
and SHALL reject unnecessary platform, transcript, schema, parser, or test
work that does not protect the claim or an important risk.

#### Scenario: Proposed trace is disproportionate
- **WHEN** a direct measure and small checked comparison protect the claim but the plan adds a general telemetry platform or raw transcript retention
- **THEN** Plan Review requires the simpler complete evidence path

### Requirement: Readability corrections route through Update without style findings or new phases
Plan Review SHALL route a warranted planning correction through Change Update.
It SHALL NOT treat personal style preference, a readability score, a
banned-word list, or the mere presence of technical language as a defect. The
owner-comprehension check SHALL use the existing proportional review and
writing-evaluation routes and SHALL NOT create another review phase or
mandatory isolated reviewer.

#### Scenario: Finding is only stylistic preference
- **WHEN** a reviewer prefers different wording but identifies no comprehension failure, violated writing rule, or risk to the owner's decision
- **THEN** Plan Review does not block the plan or require a correction for that preference

#### Scenario: Existing review context is sufficient
- **WHEN** the presiding review can assess owner readability from the stable plan, owner feedback, and existing writing evidence
- **THEN** Plan Review completes the proportional check without dispatching an isolated reviewer solely for readability

#### Scenario: Owner cannot identify the plan's practical meaning
- **WHEN** the plan is formally complete but its intended owner cannot identify the proposed result, a consequential boundary, their decision, or what later acceptance will establish because the artifacts rely on unexplained abstraction
- **THEN** Plan Review records a material readability finding and routes the exact warranted correction through Change Update

### Requirement: Finding value is expressed through existing disposition fields
Stage 2 SHALL express the finding’s parent-relative value assessment through its existing disposition and response-class fields rather than creating another recorded taxonomy: a blocker uses `accept` and the applicable correction class; separate value uses `defer` and `separate outcome`; optional assurance uses `defer` with `no change`; and rejection uses `reject` and `no change`.

#### Scenario: Reviewer proposes a useful generalized validator
- **WHEN** a validator could be useful but the current outcome and risks do not require it
- **THEN** Stage 2 classifies it as a separate valuable outcome, optional assurance, or reject rather than adding it as a stability blocker

#### Scenario: Missing permission proof blocks the current plan
- **WHEN** the plan cannot establish permission required for its intended current effect
- **THEN** Stage 2 classifies the finding as blocking now and records the concrete permission consequence

### Requirement: Blocking-now findings record their concrete consequence
A `blocking now` assessment SHALL record the concrete current claim, safety,
permission, correctness, or recovery consequence that makes deferral
unacceptable. Technical usefulness alone SHALL NOT make a finding a current
prerequisite.

#### Scenario: Missing permission proof blocks the current plan
- **WHEN** the plan cannot establish permission required for its intended current effect
- **THEN** Stage 2 classifies the finding as blocking now and records the concrete permission consequence

#### Scenario: Reviewer proposes a useful generalized validator
- **WHEN** a validator could be useful but the current outcome and risks do not require it
- **THEN** Stage 2 classifies it as a separate valuable outcome, optional assurance, or reject rather than adding it as a stability blocker

### Requirement: Usefulness alone never makes proof machinery a prerequisite
Technical usefulness or additional rigor alone SHALL NOT make the machinery a
current prerequisite.

#### Scenario: Simpler faithful proof answers the current decision
- **WHEN** a smaller faithful check can resolve the current decision and the proposed generalized proof machinery protects no additional current required claim or risk
- **THEN** Plan Review does not make that generalized machinery a stability requirement merely because it would provide additional assurance

### Requirement: The Plan Review skill states external eligibility while the presiding agent retains governed duties
The Plan Review skill SHALL state this local eligibility and its retained
responsibilities, then link to the shared standard without copying it. the
presiding governed agent SHALL retain current Preflight applicability, local
evidence unavailable externally, Stage 2 disposition and routing, review
records, checkpointing, and plan-stability decisions. It SHALL NOT repeat an
applicable external Stage 1 merely to reproduce the same findings.

#### Scenario: External agent reviews a complete plan
- **WHEN** the owner returns an applicable packet containing substantive Plan Review Stage 1 work against the qualified plan checkpoint
- **THEN** Plan Review checks current and local gaps and proceeds through presiding Stage 2 without materially repeating the external semantic review

#### Scenario: Owner begins Plan Review externally
- **WHEN** the owner starts directly with an external advisory agent against an exact inspectable complete-plan checkpoint
- **THEN** the returned packet may supply eligible Stage 1 work without a prior governed-agent-created review session or handoff

### Requirement: Supported external plan findings are correction-ready
Supported material external findings SHALL be correction-ready when
proportionate to the defect and inspectable evidence. They SHALL identify the
defect, reason, and affected correction surface. They SHALL NOT require
irrelevant categories or claim Stage 2 authority.

#### Scenario: External finding supplies correction realization
- **WHEN** an external Plan Review finding is material and inspectable evidence supports a correction shape
- **THEN** the finding supplies affected plan meaning, proportionate correction realization, preserved content, evidence consequences, and remaining local checks while Stage 2 retains disposition and authority

### Requirement: External plan findings identify affected artifacts preserved content and route
As applicable to the finding, supported material external findings SHALL also
identify affected planning artifacts, requirements, scenarios, or tasks;
intended correction meaning or useful replacement shape; valid content to
preserve; host-local facts still requiring verification; invalidated or
preserved evidence; and the likely correction route.

#### Scenario: External finding supplies correction realization
- **WHEN** an external Plan Review finding is material and inspectable evidence supports a correction shape
- **THEN** the finding supplies affected plan meaning, proportionate correction realization, preserved content, evidence consequences, and remaining local checks while Stage 2 retains disposition and authority

#### Scenario: Accepted plan finding carries correction detail
- **WHEN** Stage 2 accepts an external finding with supported prospective correction
- **THEN** Change Update receives the affected and preserved plan meaning, replacement shape, evidence consequences, and remaining checks without inventing the correction anew

### Requirement: External Plan Review precomputes correction meaning when evidence supports it
When inspectable evidence supports it, external Plan Review SHALL precompute
correction meaning for affected proposal, design, requirement, scenario, task,
evidence, and documentation surfaces, naming valid content to preserve and
exact local checks. Stage 2 retains disposition, and accepted correction
realization SHALL be prior work for Change Update unless explicitly changed.

#### Scenario: Accepted plan finding carries correction detail
- **WHEN** Stage 2 accepts an external finding with supported prospective correction
- **THEN** Change Update receives the affected and preserved plan meaning, replacement shape, evidence consequences, and remaining checks without inventing the correction anew

### Requirement: External Plan Review responses lead with a scan-first Executive Summary
An external Plan Review Stage 1 response SHALL present a plain-language,
scan-first `# Executive Summary` before its complete correction-ready `#
External Governed Work Packet`. It SHALL begin with the overall assessment and
then summarize each material finding in concise point form, including the
finding, what it means, why it matters, likely correction, and risks or
practical implications.

#### Scenario: External Plan Review is owner-readable
- **WHEN** external Plan Review Stage 1 completes
- **THEN** its response presents a faithful Executive Summary first and the complete correction-ready External Governed Work Packet second

#### Scenario: External Plan Review summary is scan-first
- **WHEN** external Plan Review Stage 1 returns one or more material findings
- **THEN** the Executive Summary presents the overall conclusion first and one concise point-form block per material finding covering its meaning, importance, likely correction, and practical risks before the complete correction-ready packet

### Requirement: The external plan Executive Summary identifies next steps without Stage 2 authority
The Executive Summary SHALL identify valid plan content, material uncertainty
and local checks, and the next governed step succinctly without duplicating
the detailed packet or claiming Stage 2 authority.

#### Scenario: External Plan Review summary is scan-first
- **WHEN** external Plan Review Stage 1 returns one or more material findings
- **THEN** the Executive Summary presents the overall conclusion first and one concise point-form block per material finding covering its meaning, importance, likely correction, and practical risks before the complete correction-ready packet

### Requirement: Plan Review checks advisory realization at execution fidelity
Plan Review SHALL inspect whether accepted advisory or review realization
survives at execution fidelity. It SHALL block vague advisory-derived tasks,
inaccessible or remote-only realization, missing substantial-draft locators,
lost Stage 2 task edits, omitted proof obligations, and execution that
requires consequential redesign. Finding-label coverage alone SHALL NOT
establish realization fidelity.

#### Scenario: Accepted plan finding carries correction detail
- **WHEN** Stage 2 accepts an external finding with supported prospective correction
- **THEN** Change Update receives the affected and preserved plan meaning, replacement shape, evidence consequences, and remaining checks without inventing the correction anew

### Requirement: Plan Review challenges each Documentation Plan decision
Plan Review SHALL challenge material scope coverage and reasoned `NONE`
results, durable need, audience and purpose, canonical ownership and location,
all directly affected consumers, justified local content, proposed
organization and relationships, material
split/combine/move/link/synchronization decisions, followability, navigation,
delivery tasks, and proof.

#### Scenario: Material consumer is omitted
- **WHEN** a plan materially changes reusable knowledge but omits one directly affected consumer
- **THEN** Plan Review rejects the Documentation Plan as incomplete and routes Change Update

#### Scenario: Proposed documentation shape hides prerequisites
- **WHEN** a plan names the right documents but proposes a structure that hides prerequisites, duplicates the canonical procedure, or makes the procedure materially difficult to follow
- **THEN** Plan Review records a prospective documentation-design defect before delivery

### Requirement: Plan Review inspects actual planning artifacts against the writing contracts
Plan Review SHALL separately inspect the actual schema-reported proposal,
design, specification deltas, task ledger, authorized support records, and
other planning artifacts in the target packet. It SHALL apply Planning's
owner-readable contract and applicable Documentation requirements to their
actual writing, organization, terminology, relationships, links, and useful
separation of owner decision from implementation detail.

#### Scenario: Correct plan is embedded in opaque artifacts
- **WHEN** the Documentation Plan is substantively correct but its planning artifacts are materially opaque to the owner
- **THEN** Plan Review records an actual planning-artifact readability or documentation defect separately from documentation-governance correctness

### Requirement: Documentation Plan correctness and artifact readability are assessed separately
Plan Review SHALL NOT treat a correct Documentation Plan as proof that these
actual artifacts are readable, or readable artifacts as proof that the
Documentation Plan is correct.

#### Scenario: Correct plan is embedded in opaque artifacts
- **WHEN** the Documentation Plan is substantively correct but its planning artifacts are materially opaque to the owner
- **THEN** Plan Review records an actual planning-artifact readability or documentation defect separately from documentation-governance correctness

### Requirement: Objective-drift corrections use existing routes
Review SHALL invoke the shared Change Boundaries rule and SHALL route
corrections through existing response owners rather than creating a new
approval or review stage.

#### Scenario: Separate work claims independence by existence
- **WHEN** supporting work is planned as a separate change but provides no useful outcome on its own and the owner has not approved one
- **THEN** Plan Review requires it to remain tied to the original objective or asks the owner to decide whether it should become a separate outcome

### Requirement: Paseo-bound plan review sessions transfer through the shared route and stop
A qualified Paseo-bound source session outside that workspace SHALL first use
the shared governed-work transfer route and SHALL NOT create or adopt a
generic Git worktree merely to satisfy mutation placement. When eligible, it
SHALL provision or reuse the exact Paseo workspace, return the workspace
action and complete receiving-agent continuation together, and stop.

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction

### Requirement: Plan review destination placement is verified and native operation needs no Paseo
The destination session, started by the owner or by an approved `governed-work` launch, then verifies generic Git placement, process cwd, same-branch ambiguity, active operations, actual startup cwd and canonical `PASEO_AGENT_CWD` before review-record mutation. For native non-Paseo operation it SHALL preserve ordinary generic placement without requiring Paseo installation, daemon, provider, model, version, inventory, workspace, agent identifier, or startup-cwd evidence.

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction

### Requirement: Plan review baselines stay immutable and corrections use linked successors
The Plan Review baseline and result SHALL become immutable reliance
boundaries. Corrections SHALL stay on the same branch through Change Update,
use a linked successor, and repeat only invalidated review checks.

#### Scenario: One finding causes a successor correction
- **WHEN** Stage 2 routes a correction that invalidates only named checks
- **THEN** the original reviewed checkpoint remains inspectable, Change Update creates one linked successor on the same branch, and bounded recheck repeats only those named checks

### Requirement: Plan Review creates no reviewer branch or replacement agent
Plan Review SHALL NOT create a reviewer branch or durable reviewer workspace, duplicate the canonical workspace, automatically attach an occupied foreign checkout, launch a provider or replacement agent except through an owner-approved session-handoff launch or the local `pi-reviewer` route defined by `governed-review`, or accept command-specific cwd as session placement.

#### Scenario: Automatic isolated Stage 1 is selected
- **WHEN** Preflight selects internal isolated Stage 1 and the sanctioned harness mechanism can consume the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable local branch, worktree, or Paseo workspace

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction

#### Scenario: Owner approves launching the Plan Review destination
- **WHEN** a Paseo-bound Plan Review transfer or the stable-plan handoff to Change Execute is a covered handoff and the owner has approved the launch
- **THEN** the session-handoff helper starts one new session in the exact canonical workspace with the complete packet, Plan Review performs no write on the launched session's behalf, and the launched session performs the same placement checks before any mutation

### Requirement: Isolated and external plan reviewers inspect exact checkpoints without local checkouts
An internal isolated Stage 1 reviewer SHALL consume the exact frozen contained
packet through the sanctioned harness mechanism without creating a durable
reviewer checkout. A genuinely cross-machine or owner-operated external
reviewer SHALL inspect the exact verified published checkpoint when that route
requires remote access.

#### Scenario: Automatic isolated Stage 1 is selected
- **WHEN** Preflight selects internal isolated Stage 1 and the sanctioned harness mechanism can consume the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable local branch, worktree, or Paseo workspace

#### Scenario: Review checkpoint is unavailable remotely
- **WHEN** genuinely cross-machine or owner-operated external Stage 1 requires remote access but the exact checkpoint or packet cannot be published and verified under applicable authority
- **THEN** Plan Review stops that external route with the publication or access blocker and does not create a reviewer checkout as a fallback

### Requirement: Reviewed plan baselines stay immutable and corrected targets are committed before re-review
The substantively reviewed baseline SHALL remain immutable. Same-context
correction routing alone SHALL NOT require a durable handoff; external
transfer SHALL verify an exact accessible checkpoint. The corrected target
SHALL be committed before substantive re-review; a terminal record successor
MAY remain necessary.

#### Scenario: Corrected target enters substantive re-review
- **WHEN** Update has committed the corrected plan
- **THEN** Plan Review freezes that exact identity and preserves any later terminal record as a successor

#### Scenario: One finding causes a successor correction
- **WHEN** Stage 2 routes a correction that invalidates only named checks
- **THEN** the original reviewed checkpoint remains inspectable, Change Update creates one linked successor on the same branch, and bounded recheck repeats only those named checks

### Requirement: Plan Review applies existing test-family guidance
When current project test-family guidance exists, Plan Review SHALL verify
that the plan consulted it and the executable inventory, challenge whether an
existing family faithfully covers the risk, reject redundant tests justified
only by family membership, and require a planned guidance update when family
meaning changes.

#### Scenario: A new family bypasses current project guidance
- **WHEN** a plan proposes a new family without showing why documented existing families cannot faithfully cover the risk
- **THEN** Plan Review requires reuse of an existing family or a proportionate new-family justification and guidance update before stability

### Requirement: Expensive test families and apparatus need a complete account
Plan Review SHALL assess each materially expensive retained family and each
proposed promotion of decision apparatus against the accepted claim, credible
recurring risk, distinct value, cheapest faithful level, combined
construction, setup, execution, diagnosis, cleanup, and maintenance burden,
execution trigger, and reconsideration condition. Fixture trees and temporary
or canary repositories SHALL be justified by a named repository-level behavior
and bounded contents and lifecycle.

#### Scenario: Retention relies on sunk cost or test existence
- **WHEN** a materially expensive family is justified only because it already exists, was costly to build, increases coverage, or appears rigorous
- **THEN** Plan Review rejects that justification as insufficient

#### Scenario: Fast apparatus has substantial lifecycle burden
- **WHEN** a fixture, harness, or canary repository runs quickly but is costly to author, synchronize, diagnose, clean up, or maintain
- **THEN** Plan Review treats it as materially expensive and requires the complete family account

### Requirement: Exact-text assertions prove only machine-consumed contracts
Plan Review SHALL accept exact-text assertions as tests only for stable
machine-consumed contracts and SHALL NOT accept ordinary prose presence as
proof of writing quality, procedural compliance, judgment, or a governed
event.

#### Scenario: Prose presence is offered as compliance evidence
- **WHEN** a plan proposes searching ordinary guidance for prescribed wording as proof that a writing or governance rule was followed
- **THEN** Plan Review rejects the evidence method unless the exact text is a stable machine-consumed interface

### Requirement: Broad verification needs a named risk and unaffected evidence is reused
Plan Review SHALL require broad verification only when a named changed
assumption, shared component, integration or release boundary, migration risk,
test-infrastructure surface, or comparable risk makes narrower evidence
insufficient, and SHALL accept reuse of unaffected evidence when its basis,
assumptions, and claims remain applicable.

#### Scenario: Broad verification has a named affected boundary
- **WHEN** a plan identifies a changed shared assumption or boundary that narrower evidence cannot cover
- **THEN** Plan Review may accept the broader check with its trigger and protected claim recorded

#### Scenario: Broad verification repeats unchanged evidence
- **WHEN** a plan proposes a broad rerun without an invalidated assumption or named affected shared risk
- **THEN** Plan Review requires reuse of the applicable evidence or a corrected justification before stability

#### Scenario: A proposed test exceeds the risk it protects
- **WHEN** a plan proposes verification whose construction or recurring burden is not justified by the importance of the accepted behavior and credible regression risk
- **THEN** Plan Review requires a cheaper faithful method or a corrected justification before stability

### Requirement: Plan meaning changes use existing routes and strategy stays separate
Later strategy revisions or deferred strategy work SHALL not automatically
reclassify the change as standalone. A material change in protected plan
meaning SHALL receive existing owner decision, Change Update and re-review; an
independent outcome SHALL route separately. Requested strategy corrections
SHALL use separately qualified Roadmap Develop and SHALL NOT force Change
Update/Execute merely to reconcile planning snapshots.

#### Scenario: Strategy reconciliation deferred
- **WHEN** a strategy correction is pending but the complete plan is otherwise valid and authorized
- **THEN** review may stabilize that plan without changing origin or inventing standalone divergence

#### Scenario: Protected outcome changed
- **WHEN** the proposed plan changes material approved meaning
- **THEN** review requires the exact existing confirmation/correction route before stability

### Requirement: Plan Review rehearses the archive on every round
In every Preflight round, Plan Review SHALL rehearse archive against the qualified default ref using Completion's full-tree whitespace policy. Unresolved whitespace findings without a helper label, and strict-validation, archive-blocked and archive-warning failures, SHALL be plan defects. Verified preserved-evidence findings SHALL be recorded as non-blocking, not clean checks or waivers. Merge conflicts SHALL be report-only; setup failure SHALL block stability.

#### Scenario: Rehearsal passes
- **WHEN** the rehearsal returns `passed`
- **THEN** Plan Review records the result and continues

#### Scenario: Projected specs or archive are defective
- **WHEN** the rehearsal returns `specs-invalid`, `archive-blocked` or `archive-warning`, or `whitespace-failed` with at least one unlabelled finding
- **THEN** Plan Review records a plan defect with the returned paths and detail and routes it through the existing correction route

#### Scenario: Projected specs conflict with the default branch
- **WHEN** the rehearsal returns `merge-conflict`
- **THEN** Plan Review reports the conflicting paths without recording a plan defect or blocking stability

#### Scenario: Rehearsal cannot run
- **WHEN** the rehearsal returns `setup-failed`
- **THEN** Plan Review stops before stability and reports the exact prerequisite to resolve

#### Scenario: Preserved evidence is explicitly qualified
- **WHEN** the full-tree rehearsal reports only qualified byte-identical preserved-evidence whitespace findings
- **THEN** Plan Review records the raw diagnostics and integrity proof and continues without inventing a plan defect or a clean raw check

#### Scenario: Evidence exemption lacks proof
- **WHEN** a claimed preserved-evidence exception lacks its exact role, source, destination or byte-identity proof
- **THEN** Plan Review keeps the finding blocking and routes the defect through the existing correction route

#### Scenario: Whitespace findings carry a helper label
- **WHEN** the rehearsal returns `whitespace-failed` and every blocking finding is labelled `preserved-evidence-candidate` or `completion-correctable`
- **THEN** Plan Review records the labelled findings and continues without a plan defect, qualifying any captured evidence with `--preserved-evidence` and never trimming it

### Requirement: Plan Review Stage 2 dispositions possible plan changes from Change Review
A possible plan change from Change Review SHALL enter Plan Review Stage 2 in the change's planner, returned to or fresh. Stage 2 SHALL decide whether the plan needs an update and whether it changes protected meaning. A protected-meaning change SHALL go to the owner before Change Update; a correction within it SHALL go to Change Update directly. The route SHALL continue through Plan Review, Change Execute and the originating Change Review.

#### Scenario: Meaning-changing plan correction from Change Review
- **WHEN** Plan Review Stage 2 in the planner session accepts a correction that changes protected meaning
- **THEN** it proposes the correction to the owner and routes Change Update only after approval

#### Scenario: Correction within protected meaning from Change Review
- **WHEN** the accepted correction stays within protected meaning
- **THEN** Plan Review Stage 2 routes Change Update without an owner question

### Requirement: Plan Review receives Execute escalations in Stage 2
An escalation from Change Execute SHALL enter Plan Review Stage 2 in the change's planner through the helper's return route, or in a fresh planner when the route falls back. Stage 2 SHALL read the escalation record, add a round section to `plan-review.md` naming it, and disposition it like any Plan Review item. Plan Review SHALL be the only workflow that returns an execution problem to the owner, and only when the fix would change protected meaning or a true blocker remains.

#### Scenario: Owner is asked only after correction cycles
- **WHEN** an escalation's blocker cannot be fixed within protected meaning
- **THEN** Plan Review returns it to the owner only after its correction cycles leave a true blocker

#### Scenario: Correction size decides the session
- **WHEN** Stage 2 routes the escalation's correction to Change Update
- **THEN** a `bounded` correction runs in the same planner, and an `effectively new` one uses a fresh planner only after the owner's yes

#### Scenario: Escalation is fixable within protected meaning
- **WHEN** Execute escalates a failure whose fix is a task or setup correction inside the envelope
- **THEN** Plan Review corrects through Change Update and bounded Plan Review in the same planner, then starts Change Execute, without asking the owner

#### Scenario: A safety escalation arrives
- **WHEN** Execute escalates a privacy, safety, containment or permission failure
- **THEN** Stage 2 first decides whether it is a real safety issue; it treats a non-issue as an ordinary blocker, corrects a real one within protected meaning when a safe fix exists, and otherwise returns it to the owner promptly with the evidence

#### Scenario: Escalation needs protected meaning to change
- **WHEN** the only credible fix changes a requirement, boundary, acceptance criterion or the envelope
- **THEN** Plan Review proposes that change to the owner with the escalation evidence

#### Scenario: Bounded prediction turns out effectively new
- **WHEN** Preflight after Change Update classifies the result as `effectively new` while Stage 2 expected `bounded`
- **THEN** Plan Review records the missed prediction and stops for the owner before Stage 1, who either accepts the result, which also approves its isolated review, or has the correction redone in a fresh planner

### Requirement: Plan Review checks the effect envelope and environment readiness
Stage 1 SHALL block a plan whose delivery needs an effect no envelope entry
covers; whose entries are so narrow that an ordinary rerun or setup fix falls
outside them; that covers a production, destructive, private-data or
permission effect only by kind; or that runs a task on another host without
environment-readiness work before it. An envelope larger than the one the
owner confirmed SHALL be treated as a protected-meaning change.

#### Scenario: A remote task lacks readiness work
- **WHEN** a task runs on an RDP host and no earlier task checks or prepares that host's interpreter, dependencies or files
- **THEN** Stage 1 records a blocking finding

#### Scenario: A production effect is covered only by kind
- **WHEN** the envelope's "remote commands" entry would cover a production deployment that is not named
- **THEN** Stage 1 records a blocking finding

### Requirement: Plan correction cycles are justified under the recovery standard
Each Plan Review correction cycle SHALL rest on a stated cause and a new
correction with a credible chance of working, under the recovery standard.
Stage 2 SHALL read the review record and earlier escalations and record
whether each blocker is genuinely new or a recurrence; a recurrence SHALL
continue that blocker's count and a genuinely new blocker SHALL start a new
one. The stop packet SHALL show the evidence from every attempt.

#### Scenario: The same blocker keeps returning
- **WHEN** a blocker returns after its second correction, whether found in review or escalated again by Execute
- **THEN** Plan Review makes no further cycle and returns the exact packet with every attempt's evidence to the owner

#### Scenario: A genuinely new blocker appears
- **WHEN** an escalation's blocker differs in cause from every blocker in the record
- **THEN** Stage 2 records it as new and it gets its own two cycles

### Requirement: In-envelope plan mechanics are corrections within protected meaning
Corrections to tasks, setup or environment-readiness steps, a test method
whose replacement proves the same obligation, ordering, and retry or time
limits inside the confirmed envelope SHALL be treated as preserving protected
meaning. An Execute escalation under confirmed execution authority SHALL NOT be
an owner-requested manual review.

#### Scenario: A rerun limit is too tight
- **WHEN** an escalation shows a retry limit inside the envelope left no room for an ordinary setup fix
- **THEN** Plan Review routes Change Update to adjust it without asking the owner

### Requirement: Plan Review Preflight stops at the round limit
Before classifying coverage, Plan Review Preflight SHALL count the rounds in the current count as the review standard defines it, including its resets. When the new round would be round 4 or later and the owner has not decided to continue, it SHALL stop with an owner decision packet and start no reviewer or Change Update. Change Execute escalations SHALL keep their own per-blocker correction rule.

#### Scenario: Round 4 would begin
- **WHEN** `plan-review.md` already holds rounds 1–3 and another blocking finding remains
- **THEN** Plan Review stops with an owner decision packet naming what is blocking, the corrections tried, the options and a recommendation, and starts no reviewer or Change Update

#### Scenario: Change Review finding enters after an earlier round 3
- **WHEN** a Plan Review that reached stability at round 3 is entered again for a Change Review finding
- **THEN** Preflight starts a new count at round 1 under a heading naming the originating Change Review round and does not stop for the round limit

#### Scenario: Owner requests another Plan Review after round 3
- **WHEN** `plan-review.md` holds rounds 1–3, Plan Review returned control to the owner, and the owner asks for another review
- **THEN** Preflight records round 1 of a new count under a heading naming the owner's request and gives no round-limit warning or stop

### Requirement: Plan Review treats Update returns as bounded by default
Plan Review Preflight SHALL classify a Change Update return `bounded`, with Stage 1 in the presiding session, unless it records why the return is effectively new. High-rigor factors SHALL raise rigor, not coverage. An isolated dispatch SHALL pass the recorded coverage and round to the review helper.

#### Scenario: Update return after a small correction
- **WHEN** Plan Review round 2 follows a Change Update return that touched a few files, even with security factors present
- **THEN** Preflight records `bounded`, runs Stage 1 in its own session and starts no reviewer

#### Scenario: Whole plan rewritten with owner approval
- **WHEN** Change Update returns an owner-approved rewrite of the whole plan
- **THEN** Preflight may record `effectively new` with its reasons and dispatch an isolated reviewer with that coverage and the round number

### Requirement: Plan Review treats missing behaviour claims as evidence gaps
For every planned modification to instructions or documentation that could influence agent behaviour, Plan Review SHALL report as an evidence gap a missing behaviour claim, a claim with no live-check plan, faithful mechanical proof or recorded waiver, or a planned check that breaks the testing standard's realism or prompting rules.

#### Scenario: Skill change without claims
- **WHEN** a plan edits a skill step and lists no behaviour claim
- **THEN** Plan Review records an evidence-gap finding and does not mark the plan stable while it remains

#### Scenario: Coached prompt
- **WHEN** a planned live-check prompt names the rule under test
- **THEN** Plan Review records an evidence-gap finding

#### Scenario: No change that could influence agent behaviour
- **WHEN** a plan modifies no instructions or documentation that could influence agent behaviour
- **THEN** Plan Review does not ask for a behaviour claim or live check

## ADDED Requirements

### Requirement: Human entry is placed by the owner-request rule with complete scope
A human targeted review question or direct review invocation that is not a general review request SHALL be placed by the chart in the current context, with Preflight establishing complete inspection scope, limitations and proportional rigor. A general review request SHALL follow the owner-request rule and start one fresh review session. Human entry SHALL NOT be represented as independent when it runs in the author's context.

#### Scenario: Human entry targets one area
- **WHEN** a human asks the current session to review one area of an existing result
- **THEN** that context applies the chart and records the coverage and rigor

#### Scenario: Human entry targets a first result
- **WHEN** a human directly invokes review for an existing first result
- **THEN** coverage remains `new`; a roadmap is reviewed in the presiding context and a plan or delivery in one fresh review session

#### Scenario: Human entry targets an effectively new result
- **WHEN** a human directly invokes review for an existing effectively new result
- **THEN** coverage remains `effectively new` and the review runs in one fresh review session; unreliable provenance stops

#### Scenario: Human invocation explicitly requests isolated review
- **WHEN** a human asks the current session for an isolated or fresh review
- **THEN** one fresh review session is launched under the owner-request rule and no reviewer is dispatched

#### Scenario: Human asks for a general review
- **WHEN** a human asks for a review of the whole plan or delivery
- **THEN** one fresh review session is launched rather than reviewing in the author's context

### Requirement: External Stage 1 is prior work and an explicit fresh-review request launches once without mutation authority
Applicable owner-operated external Stage 1 work SHALL enter as prior work: the presiding context SHALL check applicability and local gaps without repeating its unchanged semantic review. It SHALL NOT authorize roadmap, plan, implementation, acceptance or completion mutation, and Stage 1 SHALL NOT own or disposition supplied human input.

#### Scenario: Owner supplies applicable external Stage 1 work
- **WHEN** a review entry includes applicable owner-operated external Stage 1 work for the exact target and checkpoint
- **THEN** the presiding context checks applicability and local gaps and passes the prior work to Stage 2 without repeating unchanged review

#### Scenario: Human explicitly requests isolated review
- **WHEN** a human asks for isolated, fresh or sub-agent review without supplying external Stage 1 work
- **THEN** one fresh review session is launched, no reviewer is dispatched, and no mutation authority is gained

### Requirement: Every Stage 1 follows the Stage 1 contract
Every Stage 1, in the producing context, a fresh review session, or a Roadmap or External packet, SHALL apply the complete shared Stage 1 contract from `review-and-response.md`, including the documentation questions for its target. A frozen packet SHALL begin with that contract.

#### Scenario: Contract section is unavailable
- **WHEN** the Stage 1 contract section cannot be read
- **THEN** no Roadmap or External packet is frozen and Stage 1 reports the gap

### Requirement: Conflicting Direction routes correction and same-context review asks nothing
Current Direction that conflicts with the controlling plan SHALL route plan correction rather than silently override it. Same-context Stage 1 SHALL ask no reviewer-configuration question.

#### Scenario: Current Direction supplies or conflicts with a choice
- **WHEN** current Direction conflicts with the controlling plan
- **THEN** plan correction is routed before any launch

#### Scenario: Context-integrated review asks no configuration question
- **WHEN** Preflight places review in the same context
- **THEN** no reviewer question, producer lookup or launch occurs

### Requirement: Review placement follows the coverage and rigor chart
Plan Review and Change Review placement SHALL follow one chart, owned by the context-and-handoffs policy standard, from recorded coverage and rigor. `new`, `effectively new` and owner-requested `total` coverage SHALL run in a fresh review session. `bounded` coverage SHALL run in the same context at Verification or Focused rigor and fresh at Deep or Adversarial. `unbounded` coverage SHALL stop. A correction SHALL NOT be assumed bounded or low-rigor.

#### Scenario: New plan from Change Initiate
- **WHEN** Change Initiate checkpoints a first complete plan at any rigor
- **THEN** Plan Review runs in one fresh review session that performs both stages

#### Scenario: Bounded plan change at Verification or Focused rigor
- **WHEN** a reliable bounded plan change is classified Verification or Focused
- **THEN** Plan Review runs in the same planner context

#### Scenario: Deep or Adversarial rigor on a bounded change
- **WHEN** a bounded plan or delivery change is classified Deep or Adversarial
- **THEN** its review runs in a fresh review session

#### Scenario: First delivery
- **WHEN** Change Execute checkpoints a new or effectively new delivery
- **THEN** Change Review runs in one fresh review session that performs both stages

#### Scenario: Unbounded coverage
- **WHEN** Preflight cannot establish coverage reliably
- **THEN** review stops for rescoping and nothing is launched

### Requirement: A fresh review session runs both stages and dispatches no reviewer
A fresh review session SHALL be an ordinary lifecycle session with the review entry's model role. It SHALL perform Stage 1 read-only in its own fresh context, then Stage 2, review records, checkpoints and any Change Update assigned to it. No session SHALL start a separate reviewer and wait for its result. In remaining requirements, "isolated Stage 1" SHALL mean Stage 1 performed in a fresh review session.

#### Scenario: Fresh Change Review session starts
- **WHEN** a fresh session enters Change Review from a recorded Preflight that selected fresh placement
- **THEN** it performs Stage 1 and Stage 2 itself, writes nothing during Stage 1, and starts no other session for Stage 1

#### Scenario: Fresh review session receives the launch
- **WHEN** a fresh review session reads a recorded Preflight from the producing session
- **THEN** it verifies placement and continues with the recorded provenance and coverage without reclassifying the launch as human entry

### Requirement: The producing session runs Preflight and launches at most one review session
The session that produced the reviewed work SHALL run Review Preflight, record and checkpoint its provenance, coverage, rigor and placement, and then either review in place, make exactly one fresh review launch through the session-handoff helper, or stop. Each review SHALL take at most one session launch.

#### Scenario: Execute hands off a first delivery
- **WHEN** Execute checkpoints a first delivery
- **THEN** it records Preflight with fresh placement, makes one `osgk-change-review` launch, and does not move to a planner session first

#### Scenario: Bounded Focused correction
- **WHEN** Preflight in the producing session records bounded coverage and Focused rigor
- **THEN** both stages run in that session and nothing is launched

### Requirement: Plan fixes are written where the review ran
A plan fix SHALL be written by the planner after a same-context Plan Review and by the fresh review session, through Change Update, after a fresh Plan Review. Every plan fix SHALL be re-reviewed by the chart.

#### Scenario: Plan fix in a fresh Plan Review
- **WHEN** a fresh Plan Review finds a plan defect
- **THEN** that session runs Change Update and records the re-review placement from the chart

#### Scenario: Plan fix in a same-context Plan Review
- **WHEN** a same-context Plan Review finds a plan defect
- **THEN** the planner writes the fix through Change Update in that context

### Requirement: Implementation fixes return to execution
An implementation fix is any delivered output that does not match the plan, including code, configuration, documentation, tests and evidence. It SHALL go to execution, never to a review session: the same Execute context after a same-context Change Review, and a new Execute context after a fresh Change Review. That Execute context SHALL place the re-review by the chart.

#### Scenario: Non-code implementation defect from a fresh Change Review
- **WHEN** a fresh Change Review finds a required documentation section missing from the delivery
- **THEN** the review session changes no delivered file and launches a new Execute context for the fix

#### Scenario: Re-review of implementation fixes
- **WHEN** a new Execute context completes fixes from a fresh Change Review
- **THEN** it runs Preflight and uses same-context review only when the chart permits

#### Scenario: Implementation fix from a same-context Change Review
- **WHEN** a same-context Change Review in Execute finds an implementation defect
- **THEN** the same Execute context fixes it

### Requirement: Planning problems found in Change Review never go to the implementer
A fresh Change Review SHALL fix a planning problem it finds through Change Update and re-review it by the chart. A planning problem found in Execute SHALL be recorded without disposition and passed by reference to one fresh planning session, whose Plan Review alone dispositions it and runs Change Update. The implementer SHALL NOT edit the plan; a different method that meets the outcome is recorded in evidence. A new Execute context SHALL implement the corrected plan.

#### Scenario: Planning problem in a fresh Change Review
- **WHEN** a fresh Change Review finds a planning problem
- **THEN** that session runs Change Update, re-reviews it by the chart, and a new Execute context implements the corrected plan

#### Scenario: Planning problem in a same-context Change Review
- **WHEN** a same-context Change Review in Execute finds a planning problem
- **THEN** Execute records it without disposition and leaves the plan unchanged; one fresh planning session dispositions and fixes it, then launches a new Execute context with route `planning-fix-execute`

#### Scenario: Planning session receives a finding reference
- **WHEN** a fresh Plan Review session starts from an Execute launch with route `same-context-planning-problem`
- **THEN** it admits the entry as automatic, records coverage bounded to the referenced finding, dispositions it in Stage 2, and reviews in that session unless the chart gives stop

### Requirement: Owner review requests follow coverage and owner feedback stays in the current session
An owner request for a general review of the whole plan or whole delivery SHALL be recorded with `total` coverage and SHALL start one fresh review session. A targeted owner question about one area SHALL be bounded and placed by the chart in the current context. Owner feedback that is not a review request SHALL enter Stage 2 in the current session; during execution a planning consequence SHALL follow the same-context planning-problem route.

#### Scenario: General review request
- **WHEN** the owner asks for a review of the whole plan
- **THEN** the current session records `total` coverage and launches one fresh Plan Review session

#### Scenario: Targeted question
- **WHEN** the owner asks whether one task's check is sufficient
- **THEN** the current context assesses it by the chart and launches nothing unless the rigor is Deep or Adversarial

#### Scenario: Feedback during planning
- **WHEN** the owner gives feedback on a stable plan in the planner session
- **THEN** Plan Review Stage 2 handles it there as a bounded change

#### Scenario: Feedback during execution raises a planning issue
- **WHEN** owner feedback during Execute has a planning consequence
- **THEN** Execute records the feedback without dispositioning the planning issue, which goes by reference to a fresh planning session whose Plan Review Stage 2 dispositions it

### Requirement: Preflight records coverage, rigor and placement before Stage 1
Before Stage 1, the producing or presiding session SHALL run Preflight and record the exact target and checkpoint, entry provenance (`automatic` or `human`), the review baseline and claims covered by prior review, changed and preserved coverage, rigor, the chart's placement, any Roadmap or External frozen packet, limitations and unresolved uncertainty. Unreliable provenance or coverage SHALL stop before Stage 1.

#### Scenario: Complete delivery is classified
- **WHEN** a complete or effectively new delivery reaches Change Review Preflight
- **THEN** Preflight records fresh placement and the producing session makes one fresh review launch

#### Scenario: Exactly bounded correction is classified
- **WHEN** a reviewed result returns with an exact correction scope, a reliable retained baseline and Verification or Focused rigor
- **THEN** Stage 1 rechecks only that scope in the same context and nothing is launched

#### Scenario: Provenance cannot be established
- **WHEN** Preflight cannot establish whether entry is automatic or human, or what the coverage is
- **THEN** it stops before Stage 1 rather than guessing a placement

#### Scenario: Reviewer finding exceeds the bounded scope
- **WHEN** a Stage 1 finding would require correction beyond the bounded scope
- **THEN** Stage 2 routes requalification or Change Update rather than silently broadening the recheck

### Requirement: The semantic Stage 1 reviewer profile serves Roadmap and External packets
The canonical `stage-1-reviewer` semantic profile SHALL define purpose, minimum capability, isolation, context, read-only permission and the frozen packet boundary for Roadmap Develop's manual or External Advisory Stage 1. Plan and Change Review SHALL use a fresh review session and SHALL NOT use a contained local reviewer profile. A reviewer SHALL report missing material external evidence as a limitation rather than invent it.

#### Scenario: Roadmap review is isolated
- **WHEN** automatic Roadmap Review selects isolated Stage 1
- **THEN** the frozen packet follows the semantic profile and returns for manual or External Advisory review

#### Scenario: Plan Review needs independence
- **WHEN** Plan Review placement is fresh
- **THEN** it uses one fresh review session and no contained reviewer profile

#### Scenario: External Advisory packet for Plan or Change Review
- **WHEN** the owner chooses External Advisory Stage 1 for a Plan, Change or Roadmap review
- **THEN** the presiding agent composes the frozen packet under `review-and-response.md`; the helper builds none

## MODIFIED Requirements

### Requirement: Isolated review packets contain only current claim-relevant material
A frozen Stage 1 packet for Roadmap manual or External Advisory review SHALL contain the complete Stage 1 contract, the review identity (review kind, target, branch, checkpoint and any review baseline) and owner feedback to assess, verbatim. It SHALL NOT carry presiding-agent summaries, claim maps, risk lists, evidence indexes, conversations or validation output.

#### Scenario: Complete delivery reaches Change Review
- **WHEN** a complete or effectively new delivery reaches Change Review
- **THEN** the fresh review session reads the normative artifacts, diff and evidence from the named checkpoint and no helper-composed Stage 1 packet is used

#### Scenario: Roadmap packet is frozen
- **WHEN** automatic Roadmap Review freezes a packet
- **THEN** it contains only the contract, the identity and owner feedback

### Requirement: Plan and Change Review obtain findings through their composed processes
Plan Review SHALL obtain agent findings through its proportional review process. Change Review SHALL explicitly compose upstream `openspec-verify-change`. Both SHALL run within the presiding session, which is either the producing context or one fresh review session.

#### Scenario: Verify Change reports an implementation defect
- **WHEN** Change Review Stage 1 receives an upstream verification finding
- **THEN** it preserves that agent source and Stage 2 dispositions it with any human or review-workflow input

### Requirement: Reviewer records distinguish selection from actual configuration
Records of a fresh review launch SHALL distinguish the selection source, selected and requested model and reasoning, and independently observed actual values when known. Unknown actual values SHALL remain unknown. An unsupported or unhonorable pair SHALL stop without substitution and return the manual handoff.

#### Scenario: Requested and actual runtime differ or actual is unavailable
- **WHEN** independent runtime evidence differs from the request or is absent
- **THEN** the record keeps selected, requested and actual values distinct and reports the mismatch or unavailability

#### Scenario: A choice is ambiguous unsupported or unhonorable
- **WHEN** the selected pair is no longer supported or cannot be requested faithfully
- **THEN** the launch stops with the exact gap and no guessed or silently substituted configuration

#### Scenario: A previous plan or producer suggests a pair
- **WHEN** superseded plan choices, producer values or earlier session transitions are available
- **THEN** none selects or changes the pair; only an owner-named pair or the model role does

### Requirement: Future harnesses extend the one interface and Fresh Reader stays absent
Future platform support SHALL extend the one session-handoff launch interface rather than add another review mechanism. Fresh Reader dispatch SHALL remain absent; historical observations SHALL remain immutable evidence and writing SHALL use same-context rewrite.

#### Scenario: Fresh Reader was historically used
- **WHEN** a writing workflow or historical record mentions Fresh Reader
- **THEN** historical evidence remains intact but active writing uses same-context rewrite and launches no Fresh Reader child

#### Scenario: Another harness gains support
- **WHEN** another platform gains launch support
- **THEN** it extends the session-handoff launch interface and reuses the placement, packet and fallback rules

### Requirement: Paseo stays outside the review authority chain
Paseo hosting and visualization SHALL remain outside the authority chain. A fresh review session's authority SHALL come from its recorded launch approval and its own Governance and admission checks.

#### Scenario: Paseo hosts ordinary project loading
- **WHEN** an authorized supported fresh or resumed Paseo session loads project resources
- **THEN** it uses the same intended bundled source without a provider wrapper and resume creates no persistent review path

#### Scenario: Visualization is unavailable
- **WHEN** lifecycle metadata cannot populate Paseo's session visualization
- **THEN** that limitation alone does not weaken placement or block an otherwise verified launch

### Requirement: Review and launch start from one derived command
A lifecycle launch, including a fresh review launch, SHALL start with one helper command from the change's worktree. The helper SHALL derive repository, branch, change and checkpoint (HEAD); the caller supplies only the entry, coverage and rigor for a review entry, any route and finding reference, an owner-named pair, an approved escalation, the approval and owner feedback.

#### Scenario: Presiding agent dispatches a review
- **WHEN** Execute launches a fresh Change Review
- **THEN** it runs the documented `start --entry osgk-change-review` command with coverage and rigor, without reading the helper source or writing a request file

### Requirement: Eligible human-triggered review always runs without implied mutation authority
An owner SHALL be able to trigger review of a lifecycle-eligible roadmap, complete plan, or completed delivery whether or not a mutation caused entry. The owning wrapper SHALL run the applicable placement, rigor, two stages, records, and convergence rules and MAY produce review-owned findings, recommendations, dispositions, and checkpoints. A review request SHALL grant no mutation authority.

#### Scenario: Owner requests review without a preceding mutation
- **WHEN** the owner requests review of an eligible stable roadmap, complete plan, or completed delivery
- **THEN** a roadmap is reviewed context-integrated, a whole plan or delivery is reviewed in one fresh review session, and findings and recommendations are recorded even though no automatic mutation handoff occurred

#### Scenario: Owner supplies applicable external Stage 1 work
- **WHEN** a human review entry includes applicable owner-operated external Stage 1 work for the exact target and checkpoint
- **THEN** the presiding context checks applicability and local gaps and passes the prior work to Stage 2 without repeated unchanged semantic review

#### Scenario: External advice is not a third review entry
- **WHEN** an owner supplies applicable external Stage 1 work
- **THEN** Review records human-entry provenance and treats the packet as prior Stage 1 work rather than a separate lifecycle entry

#### Scenario: Manual review recommends a correction
- **WHEN** human-triggered review identifies a warranted correction and the request supplied no mutation authority
- **THEN** Stage 2 records impact and recommendation and stops for exact owner approval before mutation or any fix-route launch

#### Scenario: Review request also authorizes an exact bounded correction
- **WHEN** the owner's Direction separately and clearly authorizes the exact correction and qualification finds no new material effect or choice
- **THEN** Stage 2 may route that correction under the qualified lifecycle workflow without treating review authority as mutation authority

#### Scenario: Human requests review at the wrong lifecycle position
- **WHEN** the target is incomplete planning, unfinished execution, or another lifecycle-ineligible state
- **THEN** Governance returns the request to the current lifecycle owner instead of manufacturing a review target

#### Scenario: Human explicitly requests isolated review
- **WHEN** a human asks for isolated, fresh or sub-agent review without supplying external Stage 1 work
- **THEN** one fresh review session is launched, no reviewer is dispatched, and no mutation authority is gained

### Requirement: Review begins automatically or through human input and Stage 1 sources add no entry
Review SHALL begin in exactly one of two ways: automatically after completed governed work, or through eligible human input. Stage 1 analysis MAY be performed in the presiding context, in one fresh review session, by a Roadmap manual or External Advisory reviewer from a frozen packet, or by an owner-operated external agent whose work the owner supplies through human entry. These sources of Stage 1 analysis SHALL NOT create additional review entry points or authority.

#### Scenario: External advice is not a third review entry
- **WHEN** an owner supplies applicable external Stage 1 work
- **THEN** Review records human-entry provenance and treats the packet as prior Stage 1 work rather than a separate lifecycle entry

### Requirement: The presiding agent retains review authority and records human provenance
The presiding governed agent, in the producing context or the fresh review session, SHALL retain Preflight results, Stage 2, records, correction routing, acceptance, checkpointing, and lifecycle authority. Preflight SHALL record `human` provenance for human entry. Supplied Feedback or Direction SHALL enter Stage 2 directly under its original source.

#### Scenario: Owner requests review without a preceding mutation
- **WHEN** the owner requests review of an eligible stable roadmap, complete plan, or completed delivery
- **THEN** a roadmap is reviewed context-integrated, a whole plan or delivery is reviewed in one fresh review session, and findings and recommendations are recorded even though no automatic mutation handoff occurred

### Requirement: Automatic review entry requires an exact frozen mutation handoff
Automatic entry SHALL require the exact frozen handoff from a completed Roadmap Develop Authoring, Change Initiate, Change Update, or Change Execute mutation, or an Execute planning-problem route launch carrying a committed finding reference. Human entry SHALL include eligible Feedback, Direction, comments, or direct review invocation.

#### Scenario: Simple first planning result reaches review automatically
- **WHEN** a first Roadmap or Plan result is automatically handed off and the accepted rigor rule classifies it as verification-dominant
- **THEN** a first roadmap runs Stage 1 context-integrated and a first plan is reviewed in one fresh review session, each with `new` coverage recorded

#### Scenario: Human entry targets a first result
- **WHEN** a human directly invokes review for an existing first result
- **THEN** coverage remains `new`; a roadmap is reviewed in the presiding context and a plan or delivery in one fresh review session

### Requirement: Repository state never converts human entry and unreliable provenance stops
Repository state, target freshness, prior commits, review-record writes, or mutation earlier in the conversation SHALL NOT convert human entry into automatic entry. Missing or conflicting provenance SHALL stop for Governance requalification without a review launch.

#### Scenario: Entry provenance is unreliable
- **WHEN** preflight cannot establish whether entry is automatic, human, new, or bounded
- **THEN** it stops before Stage 1 rather than guessing a placement

### Requirement: Mutation workflows return facts and Preflight alone classifies the return
For automatic entry, the mutation workflow SHALL return facts: its run base and working commit, exact changed paths and direct effects, affected claims, evidence and assumptions, limitations, and unresolved uncertainty. Preflight alone SHALL compare those facts with the review baseline and record one proportional classification and its placement. For Plan and Change Review the producing session runs that Preflight.

#### Scenario: Reliable bounded correction returns
- **WHEN** an exact correction returns against a reliable accepted baseline
- **THEN** the recheck is limited to that scope and is context-integrated unless the chart places it in a fresh review session

#### Scenario: Bounded coverage is unreliable
- **WHEN** the correction scope or retained prior baseline cannot be established reliably
- **THEN** the workflow stops or requalifies the pass as `new` or `effectively new` rather than using a fresh review as a bounded-review escape hatch

### Requirement: Bounded correction packets establish scope and reusable evidence
For a bounded correction the workflow SHALL also establish the exact correction scope, retained accepted findings, and evidence that remains reusable.

#### Scenario: Correction is exactly bounded
- **WHEN** a reviewed result returns with an exact correction scope and a reliable retained baseline at Verification or Focused rigor
- **THEN** Stage 1 rechecks only that scope in the presiding workflow context and nothing is launched

#### Scenario: Reliable bounded correction returns
- **WHEN** an exact correction returns against a reliable accepted baseline
- **THEN** the recheck is limited to that scope and is context-integrated unless the chart places it in a fresh review session

### Requirement: The external Stage 1 route adds no parallel lifecycle and Preflight verifies returns
The external Stage 1 route SHALL reuse the frozen read-only packet architecture where applicable and SHALL NOT create a parallel review lifecycle, a second Stage 2, or a new authority source. On return, Preflight SHALL verify the packet's workflow, target, repository, checkpoint, scope, evidence, limitations, and current applicability.

#### Scenario: Packet does not match the reviewed checkpoint
- **WHEN** the returned packet inspected a checkpoint that does not contain the qualified review target
- **THEN** Preflight rejects formal reliance on that result and reopens only the review work affected by the mismatch

#### Scenario: Stage 2 authority remains local
- **WHEN** the external result contains findings and owner discussion
- **THEN** the presiding workflow retains current impact assessment, disposition, authority, routing, record, and acceptance responsibilities

### Requirement: Ordinary Pi behavior is qualified separately and newer versions keep safeguards
Ordinary main-agent confirmation/action/session behavior SHALL remain qualified separately. Stable Pi versions at or above the declared minimum MAY be admitted without an exact-baseline equality check, while the bundled-source and native-context safeguards remain required.

#### Scenario: Paseo hosts ordinary project loading
- **WHEN** an authorized supported fresh or resumed Paseo session loads project resources
- **THEN** it uses the same intended bundled source without a provider wrapper and resume creates no persistent review path

## REMOVED Requirements

### Requirement: Human entry always uses presided Stage 1 with complete scope
**Reason**: Retitled; the old title no longer matches the rule.
**Migration**: Use *Human entry is placed by the owner-request rule with complete scope*.

### Requirement: External Stage 1 is prior work and explicit isolation runs once without mutation authority
**Reason**: Retitled; the old title no longer matches the rule.
**Migration**: Use *External Stage 1 is prior work and an explicit fresh-review request launches once without mutation authority*.

### Requirement: Every isolated reviewer follows the Stage 1 contract
**Reason**: Retitled; the old title no longer matches the rule.
**Migration**: Use *Every Stage 1 follows the Stage 1 contract*.

### Requirement: Conflicting Direction routes correction and presided review asks nothing
**Reason**: Retitled; the old title no longer matches the rule.
**Migration**: Use *Conflicting Direction routes correction and same-context review asks nothing*.

### Requirement: Later automatic planning review stays presided unless effectively new above Verification
**Reason**: Plan Review placement now follows the chart. Roadmap's later-review rule is kept by `roadmap-development` *Bounded later roadmap mutations and human entry stay context-integrated*.
**Migration**: Use *Review placement follows the coverage and rigor chart*.

### Requirement: Isolation failures admit no partial result and selection grants no authority
**Reason**: No reviewer output is collected. A failed fresh launch follows the launch rules.
**Migration**: A launch failure returns the manual handoff under `governed-work`. *Reviewer records distinguish selection from actual configuration* keeps the rule that selection grants no authority.

### Requirement: A repository post-check guards the local reviewer
**Reason**: The contained reviewer is removed. The owner confirmed that Stage 1 independence now rests on the fresh context and the read-only Stage 1 rule.
**Migration**: None.

### Requirement: A returned review result names its intake
**Reason**: No reviewer result is returned to another session.
**Migration**: None.

### Requirement: A collected local review result is validated, not rejected for its format
**Reason**: No reviewer result is collected.
**Migration**: None.

### Requirement: The presiding agent decides whether a flagged result is usable
**Reason**: No reviewer result is collected.
**Migration**: None.

### Requirement: Review launches share the lifecycle launch safeguards
**Reason**: There is no separate review start. Fresh review sessions are lifecycle launches.
**Migration**: The lifecycle launch safeguards in `governed-work` apply.

### Requirement: Preflight establishes the review baseline, mode, rigor, and packet
**Reason**: Its scenarios encode isolated dispatch and the human-entry rule that the chart replaces.
**Migration**: Use *Preflight records coverage, rigor and placement before Stage 1* and *Review placement follows the coverage and rigor chart*.

### Requirement: Isolated Stage 1 retains one bounded owner-selected profile without web
**Reason**: Its scenarios describe the contained `pi-reviewer` and the plan reviewer choice, both removed.
**Migration**: Use *The semantic Stage 1 reviewer profile serves Roadmap and External packets*.

### Requirement: Human-entry Stage 1 is presided unless external work or explicit isolation applies
**Reason**: Superseded by the owner-request rule; explicit isolation no longer dispatches a reviewer.
**Migration**: Use *Owner review requests follow coverage and owner feedback stays in the current session*.

### Requirement: Fresh-context review requires a manually opened session
**Reason**: A general owner review request now launches a fresh review session.
**Migration**: Use *Owner review requests follow coverage and owner feedback stays in the current session*.

### Requirement: Automatic Roadmap and Plan Review isolate only above Verification
**Reason**: Plan Review placement follows the chart, where new plans are always fresh. Roadmap isolation remains in `roadmap-development`.
**Migration**: Use *Review placement follows the coverage and rigor chart*.

### Requirement: Automatic Change Review isolation follows delivery coverage
**Reason**: Replaced by the chart.
**Migration**: Use *Review placement follows the coverage and rigor chart*.

### Requirement: Producer configuration resolves only after automatic isolation is selected
**Reason**: No reviewer is dispatched, so no producer lookup is needed.
**Migration**: Fresh review sessions resolve their pair through model roles for the review entry.

### Requirement: Unusable producer configuration asks one owner question and human entry performs no lookup
**Reason**: Producer lookup is removed.
**Migration**: An unusable model role asks for an owner-named pair under model roles.

### Requirement: One run dispatches at most one isolated Stage 1 per baseline
**Reason**: No session dispatches a reviewer.
**Migration**: Use *A fresh review session runs both stages and dispatches no reviewer* and *The producing session runs Preflight and launches at most one review session*.

### Requirement: Only the owner selects reviewer configuration by precedence
**Reason**: The contained reviewer and the plan's reviewer choice are removed.
**Migration**: A fresh review session's pair comes from an owner-named pair or the review entry's model role; plan-named agents arrive with item 3c.

### Requirement: Plan reviewer choices are validated and scoped to their plan
**Reason**: The `Isolated Stage 1 reviewer` plan choice no longer selects anything.
**Migration**: Item 3c delivers plan-named agents.

### Requirement: Automatic isolation uses one sanctioned contained mechanism
**Reason**: The contained `pi-reviewer` mechanism is removed.
**Migration**: Use *A fresh review session runs both stages and dispatches no reviewer*.

### Requirement: Isolated Stage 1 asks local or external and the workflow chooses the local mechanism
**Reason**: There is no local reviewer to choose; `always-external` returns the manual handoff for the fresh review session.
**Migration**: Use governed-work *Placement launches stop only as launch-approval prescribes*.

### Requirement: The local reviewer runs on one contained Paseo profile
**Reason**: The `pi-reviewer` profile is retired.
**Migration**: None; per-host profiles become unused.

### Requirement: The local reviewer runs one bounded session
**Reason**: The contained reviewer session is removed.
**Migration**: Use *A fresh review session runs both stages and dispatches no reviewer*.

### Requirement: The isolated review packet is the contract and the review identity
**Reason**: The helper no longer composes a Stage 1 packet.
**Migration**: Roadmap and External packets follow *Isolated review packets contain only current claim-relevant material*.

### Requirement: An unavailable local reviewer routes to the external reviewer
**Reason**: The local reviewer is removed.
**Migration**: A failed fresh review launch returns the manual handoff under the launch rules.

### Requirement: The review role makes local the stated default
**Reason**: The Stage 1 review-role keys are removed.
**Migration**: The review entry's own model role applies.

### Requirement: Reviewer escalation needs owner approval
**Reason**: Escalation for any launch is already governed by model roles and `launch-approval`.
**Migration**: Use governed-work *A launch-approval setting from the managed Kit default decides when the agent asks*.

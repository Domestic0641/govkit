# Change Review Specification
## Purpose

Define independent verification, durable findings, correction routing, and acceptance readiness for a completed governed change.

## Requirements

### Requirement: Independent review qualification
`change-review` SHALL run only after Change Execute checkpoints first
completed delivery or a later correction and hands it off automatically, or
after an eligible human review entry. It SHALL qualify one exact change from
durable artifacts and SHALL inspect the approved plan, roadmap trace when
current, tasks, implementation, evidence and limitations, prior review and
findings, Git scope, standards, changed and affected surfaces, returned
mutation facts, and review-owned paths.

#### Scenario: First delivery enters automatic review
- **WHEN** Change Execute automatically hands off first delivery
- **THEN** isolated Stage 1 reconstructs the result independently and declares read-only authority while Stage 2 retains record and checkpoint ownership

#### Scenario: Bounded remediation enters automatic review
- **WHEN** Change Execute returns complete mutation facts and Preflight classifies them as bounded
- **THEN** Change Review keeps Stage 1 context-integrated over every changed surface plus dependent context and evidence and dispatches no reviewer

#### Scenario: Implementation is incomplete
- **WHEN** qualification finds incomplete required execution or correction work
- **THEN** review reports the unmet prerequisite and recommends that the owner invoke Change Execute, unless already-qualified execution authority permits the presiding workflow to route that exact correction automatically

#### Scenario: Correction identity is unreliable
- **WHEN** the checkpoint or affected-surface set cannot support bounded review
- **THEN** Change Review refuses a bounded pass and routes requalification or isolated Stage 1 as the qualified Preflight result requires

#### Scenario: First delivery enters review
- **WHEN** Change Execute completes and checkpoints first delivery
- **THEN** isolated Stage 1 reconstructs the result independently and declares read-only authority while Stage 2 retains record and checkpoint ownership

#### Scenario: Remediation enters bounded review
- **WHEN** Change Execute returns complete mutation facts and Preflight classifies them as bounded
- **THEN** the presiding review owner inspects every changed surface plus dependent context and evidence without dispatching a reviewer

### Requirement: Standards-aligned verification
Review SHALL use upstream Verify as the baseline assessment of completeness,
correctness, and coherence. Review SHALL distinguish mandatory standards and
material maintainability or proof concerns from optional stylistic preference.
Preference alone SHALL NOT create a blocking finding.

#### Scenario: Applicable standards pass
- **WHEN** implementation and evidence satisfy the approved plan and all applicable mandatory standards
- **THEN** review records a pass, limitations, and acceptance readiness without editing planning or implementation

#### Scenario: A standard is violated
- **WHEN** review finds a material coding, architecture, documentation, evidence, safety, or project-rule violation
- **THEN** it records the affected standard, evidence, consequence, severity, and required disposition

### Requirement: Post-review human acceptance and completion invitation
Review SHALL identify only the owner-visible claims and important risks that
automation and independent verification cannot establish. It SHALL plan the
minimum real-world observations needed to cover those distinct claims without
imposing a fixed task count. Internal or documentation-only work MAY be
accepted from a clear evidence summary and satisfaction decision when no
separate owner action adds useful evidence.

#### Scenario: An evidence summary is enough
- **WHEN** an internal or documentation change has no owner-visible behavior that requires a separate real-use action
- **THEN** review presents the verified evidence and asks once whether the
  owner is satisfied and wants completion

#### Scenario: Observable actions remain
- **WHEN** a user-interface, installation, workflow, or integration claim requires owner-visible use to establish it
- **THEN** review presents the smallest set of actions covering the distinct
  claims and risks before the combined satisfaction and completion question

#### Scenario: Review opens acceptance
- **WHEN** independent review passes and acceptance requirements remain
- **THEN** review immediately presents every remaining ID with its claim,
  high-level relevant evidence, expected result, and safe alternatives, then
  lets the owner answer them together or request guided handling

#### Scenario: Owner chooses a guided walkthrough
- **WHEN** the owner requests help after the combined overview
- **THEN** review explains and resolves one stable ID at a time from the
  relevant artifact evidence without requiring the owner to open those
  artifacts, then asks once for overall satisfaction and completion direction

#### Scenario: Owner chooses a combined response
- **WHEN** the owner decides the remaining acceptance requirements from the
  initial overview
- **THEN** review accepts one combined result, satisfaction, and completion
  response without requiring another route-selection turn

#### Scenario: Review refines an observation
- **WHEN** independent review finds that a planned human observation needs
  clearer steps without changing its claim
- **THEN** review keeps the same stable ID, records the refined steps, and does
  not silently add or remove an acceptance claim

#### Scenario: Owner delegates or waives an observation
- **WHEN** the owner explicitly delegates a named observation to an accepted source or waives it for the selected change
- **THEN** review records `delegated` with the named source and result or
  `waived` with the limitation, without claiming that the owner performed or
  passed the observation

#### Scenario: Review passes without findings
- **WHEN** independent review passes and identifies no actionable finding
- **THEN** review records the reviewed commit and passing result in
  `evidence.md` without creating an empty `findings.md`

#### Scenario: Review passes before acceptance
- **WHEN** independent review passes and acceptance is still absent
- **THEN** review guides the owner through the minimum remaining observations step by step and directly asks whether the owner wants to accept them when satisfied and run completion

#### Scenario: Owner needs help obtaining real-world evidence
- **WHEN** a remaining acceptance task requires an owner-visible action or observation
- **THEN** review presents one actionable step with its expected result and requested evidence, helps interpret the response, and proceeds to the next task only when the current result is understood

#### Scenario: Earlier observation remains valid
- **WHEN** remediation did not change the accepted claim, behavior, evidence, risk, or owner-visible consequence
- **THEN** review preserves that observation and does not require ceremonial repetition

#### Scenario: Review invalidates an observation
- **WHEN** remediation materially changes behavior or evidence covered by an earlier acceptance task
- **THEN** review requires renewed confirmation only for the affected task

### Requirement: Independent documentation audit
Review SHALL independently compare the approved documentation plan, delivered
implementation, affected canonical documentation, direct links and copies, and
execution evidence under the universal documentation standard, default map,
and applicable project map.

#### Scenario: Documentation result passes
- **WHEN** every scope element is covered and the delivered canonical content and affected references satisfy the applicable standards and plan
- **THEN** review records a documentation pass, evidence, limitations, and acceptance readiness without editing the result

#### Scenario: Content is complete but duplicated
- **WHEN** two apparent canonical surfaces repeat the same durable instruction
- **THEN** review records a finding identifying the proper owner, duplicated copies, effect, and smallest correction route

#### Scenario: Plan claims no documentation impact incorrectly
- **WHEN** implementation creates durable user or agent knowledge but its plan entry says `NONE`
- **THEN** review treats the plan as materially defective and routes an exact Update and remediation proposal

#### Scenario: Review finds a writing defect
- **WHEN** documentation is inaccurate, unclear, verbose, misplaced, stale, incoherent, or missing a required consumer link
- **THEN** review records the affected standard and evidence and does not self-remediate

#### Scenario: A passage needs hidden context
- **WHEN** an unfamiliar intended reader cannot explain the purpose, actor, action, or next step without reading unrelated planning records
- **THEN** review records a writing defect with the unclear passage and the missing explanation

#### Scenario: A shared rule is copied
- **WHEN** several surfaces restate a reusable rule instead of keeping one owner and local links
- **THEN** review records the duplication, canonical owner, affected copies, and smallest correction route

### Requirement: Findings and owner-controlled correction routing
Change Review SHALL preserve material human input, Verify output, and
review-workflow findings with distinct sources, record governing dispositions
in `findings.md`, and record proof in `evidence.md`. Feedback and findings
SHALL remain advisory; qualified Direction and presiding-workflow authority
SHALL be assessed separately. Eligible human input SHALL enter Stage 2
directly; Verify output and review-workflow discoveries SHALL enter as Stage 1
findings.

#### Scenario: Owner requests assessment
- **WHEN** completed delivery receives owner Feedback without correction Direction
- **THEN** Change Review records and assesses it and recommends no change or one exact correction without treating Feedback as authority

#### Scenario: Supplied feedback is already satisfied
- **WHEN** verification shows the approved plan and implementation satisfy the input
- **THEN** Change Review records evidence and dispositions no correction

#### Scenario: Review discovers an implementation defect
- **WHEN** Stage 1 finds delivery that does not match the approved plan
- **THEN** Stage 2 records the finding and routes correction only when authority is qualified

#### Scenario: Existing execution authority covers the defect
- **WHEN** the correction is exact, bounded, and already authorized by the presiding execution phase
- **THEN** Change Review routes Change Execute without asking for redundant authority

#### Scenario: Correction requires a planning edit
- **WHEN** an accepted response requires planning artifacts to change
- **THEN** Change Review routes Change Update and waits for automatic Plan Review before Change Execute

#### Scenario: Feedback changes protected plan meaning
- **WHEN** input would materially change a settled consequential plan element
- **THEN** Change Review presents impact, recommendation, authority need, and lifecycle route before mutation

#### Scenario: Evidence resolves possible human judgment
- **WHEN** evidence, standards, and prior owner decisions determine one authorized response
- **THEN** Change Review resolves the item without requesting another owner choice

#### Scenario: Remediation completes
- **WHEN** Change Execute returns its amended working commit and factual scope packet
- **THEN** Change Review Preflight classifies the delivery as bounded, effectively new, or unbounded relative to its review baseline and selects the next review scope

#### Scenario: Follow-up correction follows bounded review
- **WHEN** bounded Change Review finds a defect newly introduced or exposed by the consolidated batch
- **THEN** one follow-up delivery batch may return while unaffected claims remain valid, after which another blocking cycle stops

#### Scenario: Owner responds after a stop
- **WHEN** the owner supplies a decision, approval, changed direction, decline, or deferral
- **THEN** the response re-enters Stage 2 assessment or Governance qualification before mutation

#### Scenario: Counterexample affects a shared assumption
- **WHEN** the named example disproves a claim used by adjacent accepted obligations
- **THEN** Stage 2 includes those obligations and replacement proof in the correction route

### Requirement: Change Review owns every completed-delivery mutation gate
Change Review SHALL automatically receive first completed delivery and every
later completed-delivery mutation from Change Execute. Preflight SHALL
establish the delivery-specific review baseline and select isolated or bounded
Stage 1 from the verified contained packet. Stage 2 SHALL complete
dispositions and keep planning, implementation, and delivered documentation
read-only.

#### Scenario: First completed delivery arrives
- **WHEN** Change Execute checkpoints first completed delivery
- **THEN** Change Review Preflight begins one isolated read-only Stage 1 automatically and retains Stage 2 with the presiding review owner

#### Scenario: Bounded corrected delivery returns
- **WHEN** Change Execute returns a verified bounded-continuation impact set
- **THEN** Change Review assesses changed and directly affected context without calling that review independent

#### Scenario: Delivery is effectively new
- **WHEN** Change Execute returns replacement-level, extensively interacting, or cumulatively unbounded changes relative to the delivery baseline
- **THEN** the next Change Review Preflight records invalidated coverage and selects isolated Stage 1 from the contained packet

#### Scenario: Reviewed delivery is stable
- **WHEN** both stages leave no blocking item, stale affected claim, or required decision
- **THEN** Change Review records a stable reviewed checkpoint and proceeds to remaining Human Acceptance

### Requirement: Eligible owner-requested delivery review always runs
An owner SHALL be able to trigger Change Review for one lifecycle-eligible
completed delivery whether or not a mutation caused entry or a prior review
checkpoint exists. Preflight SHALL record `human` provenance, preserve
supplied input for Stage 2, and run complete proportional Stage 1 in the
presiding context without calling it independent.

#### Scenario: Owner requests review of completed delivery
- **WHEN** completed delivery is lifecycle-eligible and the owner requests review without a new execution mutation
- **THEN** Change Review sends supplied input to Stage 2, runs context-integrated Stage 1, and records findings and recommendations under the complete review contract

#### Scenario: Manual delivery review recommends remediation
- **WHEN** owner-requested delivery review finds a warranted correction without mutation authority
- **THEN** Stage 2 records the impact and recommendation and stops for exact owner approval

#### Scenario: Review is requested during active execution
- **WHEN** the owner requests Change Review before execution has produced complete reviewable delivery
- **THEN** the request remains with Change Execute rather than manufacturing a completed-delivery target

#### Scenario: Owner explicitly requests isolated delivery review
- **WHEN** the eligible human invocation requests isolated, fresh, or sub-agent review
- **THEN** Change Review dispatches one isolated read-only Stage 1 without gaining mutation authority

### Requirement: Change Review uses two-stage verification and disposition
In Stage 1, Change Review SHALL use upstream `openspec-verify-change` by first
running `openspec status --change <name> --json` and then the installed
workflow's supported `openspec instructions apply --change <name> --json`
context entry as the completeness, correctness, and coherence assessment.

#### Scenario: Local-root verification has no applicable store
- **WHEN** Change Review verifies that the change resolves from the nearest local OpenSpec root and no store is named or detected
- **THEN** it runs status and Apply instructions locally and records store handling as not applicable for that result

#### Scenario: Required store is unsupported by the installed CLI
- **WHEN** the target requires a store but the installed CLI cannot discover stores or propagate `--store`
- **THEN** Change Review stops with the exact capability limitation and does not verify a same-named local-root change as a substitute

#### Scenario: Verify and review workflow agree
- **WHEN** both agent sources report the same implementation defect
- **THEN** Stage 1 preserves both sources and Stage 2 records one evidence-backed disposition

#### Scenario: Human feedback conflicts with verification
- **WHEN** human review input proposes a correction that evidence shows is already satisfied or harmful
- **THEN** Stage 2 preserves the input and records the evidence-backed disposition without mutation

#### Scenario: Existing authority covers a delivery defect
- **WHEN** Stage 2 verifies a bounded implementation-only correction within the stable plan and qualified execution authority
- **THEN** it routes Change Execute automatically and sends the returned factual packet through Preflight before reviewing the correction

#### Scenario: Authority is missing
- **WHEN** a warranted correction expands scope, effects, risk, or protected meaning beyond qualified authority
- **THEN** Stage 2 stops with impact, recommendation, and the exact authority or decision required

#### Scenario: Validation misses an archive-blocking delta
- **WHEN** strict validation passes but archive applicability detects that a changed delta would drop accepted scenario coverage
- **THEN** the Operations protocol exposes the mismatch and Change Review records the plan defect, closes acceptance readiness, and routes Change Update before completion

### Requirement: Change Review resolves delivered evidence and Human Acceptance
For a whole-delivery review, Stage 1 SHALL independently verify the actual
result and limitation for every stable Automated Evidence label. For bounded
review it SHALL inspect only affected labels and repeat prior proof only when
a changed surface alters evidence or assumptions that proof relied on.
Execution-produced evidence SHALL be input, not self-certification, and every
proof gap SHALL enter Stage 2 for impact assessment and disposition.

#### Scenario: Automated Evidence is complete
- **WHEN** Stage 1 independently verifies every planned automated claim and its limitations and Stage 2 has no blocking item
- **THEN** it records those results and opens only the remaining Human Acceptance obligations

#### Scenario: Automated Evidence is inadequate
- **WHEN** an execution-produced result does not prove its stable Automated Evidence claim
- **THEN** Stage 1 records a proof gap and Stage 2 dispositions it before opening Human Acceptance

#### Scenario: Human Acceptance remains
- **WHEN** review passes and one or more owner-visible claims remain unresolved
- **THEN** Change Review presents all remaining labels and lets the owner respond together or request guided handling

#### Scenario: Prior acceptance remains valid after remediation
- **WHEN** remediation does not change a claim, behavior, evidence, risk, or owner-visible consequence
- **THEN** Change Review preserves that result and repeats only invalidated Human Acceptance

#### Scenario: Negative branch does not satisfy the parent outcome
- **WHEN** a diagnostic branch reports an honest negative or inconclusive
  result but the confirmed parent outcome remains unobserved
- **THEN** Change Review preserves the branch result, records the unresolved
  parent mapping, and does not open acceptance as though the outcome passed

#### Scenario: Review maps a non-workflow terminal result
- **WHEN** a governed policy or documentation change ends with a partial or
  negative result and has no material workflow promise
- **THEN** Change Review maps that result to the confirmed intended outcome
  without requiring an unrelated burden statement or user-workflow check

#### Scenario: Workflow check exposes returned burden
- **WHEN** the confirmed primary interaction reintroduces a workaround or asks
  the user for reproducible state
- **THEN** Change Review treats the observation as evidence that the design may
  not preserve the outcome and routes the affected plan or delivery correction before
  acceptance readiness

#### Scenario: Prerequisite cannot be repaired under current authority
- **WHEN** a necessary prerequisite may be technically repairable but current
  authority or safety does not permit the repair
- **THEN** Change Review preserves the limitation and routes the existing stop
  or owner decision without expanding delivery scope

### Requirement: Human Change Review entry uses one isolated Stage 1
Change Review SHALL treat eligible Feedback, Direction, comments, and direct owner invocation as human entry. A direct owner request for Change Review SHALL dispatch one isolated read-only Stage 1 from the current session under the shared owner-requested review rule, unless the owner supplies applicable external Stage 1 work or asks for an in-context review. Feedback and comments alone SHALL NOT dispatch a reviewer.

#### Scenario: Owner invokes Change Review directly
- **WHEN** the owner invokes Change Review for an existing completed delivery without applicable external Stage 1 work
- **THEN** the current session dispatches one isolated Stage 1 and separately records the applicable coverage

#### Scenario: Owner supplies external Change Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact completed-delivery checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

#### Scenario: Owner requests independence in the active session
- **WHEN** the owner asks the active Change Review session to dispatch an independent reviewer
- **THEN** that session dispatches one isolated reviewer and does not send the owner to a fresh session

#### Scenario: Owner opens a fresh Change Review session
- **WHEN** the owner opens a fresh session and invokes Change Review without applicable external prior work
- **THEN** that session dispatches one isolated Stage 1 and records coverage separately

#### Scenario: Owner directly requests first-delivery review
- **WHEN** the owner directly invokes Change Review for an existing first delivery
- **THEN** coverage is recorded as `new` and the current session dispatches one isolated Stage 1 or consumes applicable external prior work

#### Scenario: Human input concerns an effectively new delivery
- **WHEN** direct human input asks to review an existing effectively new delivery
- **THEN** the active session records `effectively new` coverage, dispatches one isolated Stage 1, and stops if target facts cannot be established

#### Scenario: Execute hands off first delivery automatically
- **WHEN** Change Execute automatically hands off a complete first delivery
- **THEN** complete-pass Change Review uses one isolated Stage 1 reviewer

#### Scenario: Owner explicitly requests fresh delivery review
- **WHEN** the owner asks the active Change Review session for fresh independent review without supplying external prior work
- **THEN** it dispatches one isolated Stage 1 from that session

### Requirement: Change Review assesses delivered evidence against frozen claims
Change Review SHALL compare delivered observations with the plan's frozen
claims, conditions, evidence meanings, decision criteria, and limitations. It
SHALL distinguish implementation correctness from outcome or value evidence,
report support only within observed conditions, and preserve contradicted,
inconclusive, or superseded results as useful evidence without promoting a new
hypothesis or next action automatically.

#### Scenario: Delivery satisfies requirements but value evidence is absent
- **WHEN** implementation and contract checks pass but the predicted practical outcome was not observed
- **THEN** Change Review may verify delivery while leaving the value claim unresolved and preventing unsupported acceptance language

#### Scenario: Experiment result is technically invalid
- **WHEN** qualification, containment, execution, scoring, or evidence-path failure invalidates an experimental generation
- **THEN** Change Review records the invalid limitation and does not infer a treatment conclusion from component or apparatus proof

#### Scenario: Evidence supports the claim only in tested conditions
- **WHEN** qualified observations support the frozen claim for the tested cases but do not establish broader generality
- **THEN** Change Review records `supported within tested conditions` and preserves the untested boundary

#### Scenario: External evidence remains stronger than local proof
- **WHEN** authoritative or independently corroborated external evidence supports a general claim but delivery did not establish its applicability or effect in the project
- **THEN** Change Review preserves the external support while leaving the local claim unresolved

#### Scenario: Named example is repaired but shared claim remains unproved
- **WHEN** remediation fixes the observed case without replacement proof for the affected shared contract
- **THEN** Change Review retains the narrow repair evidence and withholds broad acceptance readiness

### Requirement: Change Review states exactly what an experiment proved
For a delivered experiment, Change Review SHALL assess these claims separately when they apply:
- the chosen evidence could answer the practical question;
- the important components worked against known answers;
- the complete scored route was checked;
- the planned generation ran correctly;
- privacy and containment held; and
- a complete generation supports the stated comparison within its limits.

#### Scenario: Setup proof is presented as an experiment result
- **WHEN** delivery proves that components or the complete route worked but has no valid complete scored generation
- **THEN** Change Review records the bounded technical result and no conclusion about the tested idea

#### Scenario: A successor was not independently checked
- **WHEN** a repaired attempt reuses an earlier generation or skips the checks affected by its repair
- **THEN** Change Review treats its comparison as invalid and blocks acceptance

#### Scenario: A successor exceeded its recovery envelope
- **WHEN** a successor changed an approved decision, responded to a treatment result, exceeded a cumulative limit, had an unknown failure cause, or used a repair outside the reviewed recovery terms
- **THEN** Change Review records that the envelope did not authorize the attempt and blocks its comparison and acceptance

#### Scenario: Archived ledger conflicts with raw provenance
- **WHEN** an experiment result records a decision-critical derived count that conflicts with the authoritative safe observation under the frozen rule
- **THEN** Change Review rejects the comparison while preserving any independently valid narrower evidence

#### Scenario: Privacy-safe evidence cannot support the claim
- **WHEN** the retained privacy-safe record is insufficient to verify a decision-critical derivation and dependent claim
- **THEN** Change Review marks the measure unqualified, rejects its dependent comparison, and preserves only narrower safe evidence

#### Scenario: Manual assessment produces a result the scorer cannot produce
- **WHEN** a terminal result depends on manual regression or break-even rules omitted from the qualified executable scorer
- **THEN** Change Review does not accept that result as the planned experiment comparison

#### Scenario: Complete checked trace supports the result
- **WHEN** safe authoritative observations, derived values, runtime limitations, executable scoring, terminal admission, and independent known answers agree
- **THEN** Change Review may accept the comparison only for the frozen claim, observed conditions, and recorded limits

#### Scenario: Review discovers a historical comparison defect
- **WHEN** review finds that an immutable completed generation's comparison is unqualified
- **THEN** it records and routes the defect through the authorized owning workflow without rewriting or rescoring that generation in place

### Requirement: Review reuses valid evidence and reruns broadly only for named risk
Change Review SHALL reuse prior evidence when its code basis, assumptions, and
covered claims remain unchanged. A broader suite or qualification SHALL be
rerun only when the current delta introduces a named shared-surface or
integration risk or invalidates an assumption on which the earlier evidence
relied. Ordinary evidence records SHALL be sufficient; the workflow SHALL NOT
require an evidence-lease subsystem.

#### Scenario: Local documentation correction leaves runtime evidence intact
- **WHEN** a correction changes neither the exercised runtime code nor the assumptions and claims supported by prior integration evidence
- **THEN** review reuses that evidence and records why it remains applicable instead of rerunning the broader suite

#### Scenario: Shared runtime assumption changes
- **WHEN** the delta changes a shared runtime surface on which prior qualification relied
- **THEN** review names the invalidated assumption and reruns the affected integrated proof

### Requirement: Change Review can consume external substantive delivery review
Under the External Advisory route, Change Review SHALL allow the selected
external advisory agent to inspect the exact repository-visible delivery and
perform eligible read-only Stage 1 work, including implementation-versus-plan
assessment, architecture, defects, unnecessary complexity, outcome
achievement, repository-visible evidence, documentation and maintainability,
findings, and recommendations.

#### Scenario: External agent reviews completed delivery
- **WHEN** the owner returns an applicable packet containing substantive Change Review Stage 1 work against the qualified delivery checkpoint
- **THEN** Change Review checks current and local gaps and proceeds through presiding Stage 2 without materially repeating the external semantic review

#### Scenario: Owner begins Change Review externally
- **WHEN** the owner starts directly with an external advisory agent against an exact inspectable completed-delivery checkpoint
- **THEN** the returned packet may supply eligible Stage 1 work without a prior governed-agent-created review session or handoff

#### Scenario: External finding is remediation-ready
- **WHEN** inspectable evidence supports an implementation defect against an adequate stable plan
- **THEN** the finding identifies the violated plan, affected and preserved implementation surfaces, remediation meaning, evidence consequences, remaining local checks, and likely Execute route without claiming Stage 2 authority

#### Scenario: External finding exposes a plan defect
- **WHEN** the visible delivery conforms to a stable plan but the plan cannot produce the intended outcome
- **THEN** the finding identifies the plan defect and likely Change Update consequence instead of inventing an implementation workaround

#### Scenario: Accepted delivery finding carries remediation detail
- **WHEN** Stage 2 accepts an external finding whose remediation is supportable from inspected evidence
- **THEN** the downstream workflow receives concrete affected and preserved surfaces, proposed fix, evidence consequences, and remaining checks without inventing the remedy anew

#### Scenario: External Change Review is owner-readable
- **WHEN** external Change Review Stage 1 completes
- **THEN** its response presents a faithful Executive Summary first and the complete remediation-ready External Governed Work Packet second

#### Scenario: External Change Review summary is scan-first
- **WHEN** external Change Review Stage 1 returns one or more material findings
- **THEN** the Executive Summary presents the overall conclusion first and one concise point-form block per finding covering its meaning, importance, remediation, and practical risks before the complete remediation-ready packet

### Requirement: Change Review verifies documentation conformity and actual surfaces
When documentation is material to delivered change review, Change Review SHALL
first establish the approved Documentation Plan, relevant tasks and proof,
accepted requirements, and reviewed corrections. It SHALL verify every
required action, planned owner-consumer relationship, retained local
prerequisite or constraint, and any unplanned omission exposed by delivery. A
completed task checkbox SHALL NOT prove conformity.

#### Scenario: Checked tasks leave duplicated consumer procedure
- **WHEN** all planned documentation tasks are checked but one consumer repeats most of its canonical owner's procedure without justified local purpose
- **THEN** Change Review fails the normative delivered-documentation assessment

#### Scenario: Plan-conformant procedure is difficult to follow
- **WHEN** delivery exactly matches the approved plan but the resulting procedure materially violates an applicable Documentation requirement
- **THEN** Change Review records the defect and Stage 2 routes it as a plan or implementation-only correction according to its cause

#### Scenario: Planned action is missing from good documents
- **WHEN** individual changed documents are sound but one approved Documentation Plan action was not delivered
- **THEN** Change Review fails approved-plan conformity

### Requirement: Change Review detects delivery that no longer matches the objective or plan
Change Review SHALL compare the delivered result and the combined effect of its corrections with the governing objective and approved plan. It SHALL identify added product features, responsibilities, mandatory dependencies, or lasting complexity that the objective and plan did not justify. It SHALL preserve necessary safeguards and use the existing implementation, plan, strategy, or separate-outcome response route.

#### Scenario: Delivery promotes a helper into a product
- **WHEN** an optional report, diagnostic, or helper becomes a required or separately maintained capability without reviewed need and owner approval
- **THEN** Change Review records a blocking defect and routes the appropriate plan or objective correction

#### Scenario: Delivery remains necessarily complex
- **WHEN** the delivered complexity is required by the approved outcome's correctness, safety, recovery, compatibility, migration, documentation, or proof
- **THEN** Change Review does not reject it merely because a superficially smaller implementation exists

### Requirement: Change Review rewrites consequential owner-facing results
Before presenting a substantial delivery assessment, correction
recommendation, Human Acceptance request, or handoff, the presiding Change
Review agent SHALL invoke the same-context rewrite over its material
explanation. The rewrite SHALL preserve findings, dispositions, evidence,
limitations, authority, acceptance IDs, expected observations, routes, and
stops and SHALL NOT establish review success or Human Acceptance.

#### Scenario: Human Acceptance is presented
- **WHEN** Change Review has reached a stable acceptance-ready result
- **THEN** the presiding agent rewrites the substantive explanation before presenting the unchanged acceptance obligations

### Requirement: Change Review keeps review and acceptance on the governed branch
Presiding Change Review SHALL retain Stage 2, records, acceptance and routing in the same bound branch and unique registered worktree.

#### Scenario: Delivered tip enters review
- **WHEN** Execute hands off completed delivery on the governed branch
- **THEN** Change Review preserves that tip as its exact review baseline, records the trusted base, and records later successors without replacing it

#### Scenario: Independent delivery review is isolated
- **WHEN** Preflight selects internal isolated Stage 1 and the sanctioned harness mechanism consumes the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable local branch, worktree, or Paseo workspace

#### Scenario: External delivery review requires remote access
- **WHEN** genuinely cross-machine or owner-operated external review is selected and exact publication and access are separately authorized and verified
- **THEN** the reviewer reads the exact remote delivery checkpoint and bounded packet without creating a repository resource controlled by the presiding workflow

#### Scenario: Correction preserves unaffected acceptance
- **WHEN** a successor remediation leaves one prior acceptance claim, behavior, risk, and evidence basis unchanged
- **THEN** Change Review preserves that acceptance result and repeats only the invalidated review or acceptance obligations

#### Scenario: Acceptance depends on a later change's demonstration
- **WHEN** Change A's stable plan records a bounded deferred observation that a later suitable change must demonstrate
- **THEN** Change Review keeps Change A unaccepted until exact composition evidence passes that criterion and does not require a reciprocal dependency or treat the result as acceptance of the later change

#### Scenario: Dependent candidate receives a successor
- **WHEN** a correction creates a successor to either exact checkpoint used by required composition evidence
- **THEN** Change Review invalidates and repeats the affected composition and acceptance checks while preserving unrelated review results and the earlier checkpoint identities

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or delivered checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction without launching another agent unless the owner has approved a session-handoff launch for that transfer

### Requirement: Change Review completes correction and acceptance records without artificial checkpoint exhaustion
Change Review SHALL distinguish immutable checkpoint identity from remote
availability and from the lifecycle's need to record a later explicit Human
Acceptance result. It SHALL keep a correction successor local while known
review or acceptance records remain pending unless a qualified remote consumer
requires that exact intermediate tip.

#### Scenario: Corrected delivery still awaits Human Acceptance
- **WHEN** bounded re-review passes but a known Human Acceptance result remains outstanding and no remote consumer needs the intermediate corrected tip
- **THEN** Change Review keeps the successor local, obtains and records the acceptance result, and publishes only the later tip when remote reliance requires it

#### Scenario: Published successor later receives acceptance
- **WHEN** a correction successor is already immutable and the owner supplies the required Human Acceptance result
- **THEN** Change Review preserves the successor and checkpoints the acceptance record through the ordinary governed lineage without requesting an exceptional override

#### Scenario: Local isolated reviewer inspects the checkpoint
- **WHEN** an isolated reviewer can read the exact checkpoint in the same repository and no cross-machine dependency exists
- **THEN** review reliance preserves the checkpoint identity while publication remains unnecessary

#### Scenario: Same-context delivery remediation converges
- **WHEN** Stage 2 authorizes remediation in the same context without durable intermediate transfer
- **THEN** Review and Execute preserve path ownership and return one committed correction target to substantive re-review

### Requirement: Change Review verifies proportionate tests and verification, repository-wide cleanup, and retained protection
Change Review SHALL verify that tests and supporting apparatus built,
retained, or materially revised during delivery apply the canonical
proportional tests-and-verification rule and use a faithful level justified by
the importance of the accepted behavior, credible regression risk, and
combined construction, setup, execution, diagnosis, cleanup, and maintenance
burden.

#### Scenario: The cleanup demonstrates the shared rule
- **WHEN** delivery installs the shared rule and thin consumers before applying them to the current OSGK suite
- **THEN** Change Review verifies that the recorded retention and cleanup decisions use those criteria and reports whether the repository-wide application supplies the planned real-use evidence

#### Scenario: Every family is assessed and cleanup is delivered
- **WHEN** the delivery maps the current repository suite to family decisions, changes justified candidates, and passes the affected evidence
- **THEN** Change Review reports the repository-wide cleanup result and any remaining limitations for Human Acceptance

#### Scenario: Assessment produces no concrete cleanup
- **WHEN** delivery contains only an inventory, recommendations, or retention explanations without any justified suite cleanup
- **THEN** Change Review leaves the confirmed cleanup outcome incomplete

#### Scenario: Cleanup weakens a named necessary protection
- **WHEN** a removed, consolidated, or re-tiered check leaves an accepted behavior or credible regression risk without faithful evidence at its required trigger
- **THEN** Change Review records a blocking implementation defect and routes remediation through the existing lifecycle

#### Scenario: Phrase presence is reported as governance proof
- **WHEN** delivery or review cites a passing word or phrase search in ordinary prose as proof that a writing standard, procedure, judgment, or governed event is correct
- **THEN** Change Review rejects that claim and requires evidence of the actual artifact, behavior, record, or review

#### Scenario: Exact text is a machine-consumed contract
- **WHEN** a parser, command, field, marker, or link consumer depends on exact stable text or syntax
- **THEN** Change Review may accept a focused exact-text assertion as evidence of that interface and no broader human-quality claim

#### Scenario: Maintained guidance and executable inventory diverge

- **WHEN** current family guidance is stale, unusable, or duplicates or conflicts with file or tier membership in the executable inventory
- **THEN** Change Review records a blocking documentation or implementation defect and requires the two surfaces to be reconciled

### Requirement: Delivery review preserves change truth without strategy freshness gates
Change Review SHALL verify completed delivery and actual evidence against the
stable reviewed change plan, accepted requirements and genuine
authority/prerequisite obligations. It SHALL NOT reread roadmaps or impose
roadmap status, pointer or freshness gates.

#### Scenario: Stale roadmap but correct delivery
- **WHEN** completed delivery satisfies its stable plan while roadmap status or command is stale
- **THEN** review assesses real delivery and evidence without pointer maintenance

#### Scenario: Delivery defect
- **WHEN** evidence shows an implementation fault against adequate protected meaning
- **THEN** Stage 2 routes only authorized Execute remediation and rechecks its returned impact

#### Scenario: Plan and delivery defect
- **WHEN** completed delivery exposes material incorrect protected plan meaning
- **THEN** the exact owner decision and Update/Plan Review/Execute/Change Review route apply

#### Scenario: Strategic update only
- **WHEN** the owner requests a strategy correction while delivery remains valid
- **THEN** separate Roadmap Develop owns the correction without forced change-layer remediation

#### Scenario: Consequential choice unresolved
- **WHEN** more than one credible changed protected outcome remains
- **THEN** review presents the actual owner choice and stops the affected effect

### Requirement: Automatic delivery coverage selects the Stage 1 mode
Automatic entry from Change Execute SHALL use one isolated read-only Stage 1 for `new` delivery coverage. It SHALL use context-integrated Stage 1 for every later execution correction or revision, and for an `effectively new` one unless the owner said yes to isolating it. `Unbounded` coverage SHALL stop for requalification.

#### Scenario: First delivery enters automatic review
- **WHEN** Change Execute automatically hands off first delivery
- **THEN** isolated Stage 1 reconstructs the result independently and declares read-only authority while Stage 2 retains record and checkpoint ownership

#### Scenario: Bounded remediation enters automatic review
- **WHEN** Change Execute returns complete mutation facts for a correction
- **THEN** Change Review keeps Stage 1 context-integrated over every changed surface plus dependent context and evidence and dispatches no reviewer

#### Scenario: Correction identity is unreliable
- **WHEN** the checkpoint or affected-surface set cannot support bounded review
- **THEN** Change Review stops for requalification and dispatches no reviewer

### Requirement: Human delivery entry follows its own rule and review inherits no mutation authority
Human entry SHALL follow the explicit human-entry rule and exception.
Repository state alone SHALL NOT activate either mode, and review SHALL NOT
inherit implementation mutation authority.

#### Scenario: Delivery review entry is not automatic
- **WHEN** repository state changes or a human Change Review entry arrives
- **THEN** the mode follows the explicit human-entry rule, repository state alone activates neither mode, and review gains no implementation mutation authority

### Requirement: Change Review assesses every applicable standard beyond Verify
Change Review SHALL additionally assess proposal and preserved
strategic-origin fidelity, every requirement and scenario, architecture and
unnecessary complexity, coding and project conventions, failure and safety
behavior, documentation accuracy and ownership, writing and communication
quality, validation strength, real-use evidence, acceptance readiness,
findings, Git scope, and every other applicable shared or project-owned
standard.

#### Scenario: Applicable standards pass
- **WHEN** implementation and evidence satisfy the approved plan and all applicable mandatory standards
- **THEN** review records a pass, limitations, and acceptance readiness without editing planning or implementation

#### Scenario: A standard is violated
- **WHEN** review finds a material coding, architecture, documentation, evidence, safety, or project-rule violation
- **THEN** it records the affected standard, evidence, consequence, severity, and required disposition

### Requirement: Acceptance review starts from stable IDs and changes claims only through Update
Review SHALL begin with the stable human-acceptance IDs in the proposal's
Evidence and Acceptance Plan. It MAY refine how a planned observation is
performed, but SHALL NOT silently add or remove a claim. A material addition
or removal SHALL be reconciled through `change-update`.

#### Scenario: Review refines an observation
- **WHEN** independent review finds that a planned human observation needs
  clearer steps without changing its claim
- **THEN** review keeps the same stable ID, records the refined steps, and does
  not silently add or remove an acceptance claim

### Requirement: Review preserves acceptance observations that remain valid
Review SHALL preserve earlier observations when their claim, behavior,
evidence, risk, and owner-visible effect remain unchanged.

#### Scenario: Earlier observation remains valid
- **WHEN** remediation did not change the accepted claim, behavior, evidence, risk, or owner-visible consequence
- **THEN** review preserves that observation and does not require ceremonial repetition

#### Scenario: Review invalidates an observation
- **WHEN** remediation materially changes behavior or evidence covered by an earlier acceptance task
- **THEN** review requires renewed confirmation only for the affected task

### Requirement: Passing review opens acceptance with one combined overview
After review passes, Change Review SHALL start with a concise combined
overview of every remaining ID. For each ID, the overview SHALL state the
claim, high-level relevant evidence, expected result, and safe alternatives.
It SHALL let the owner answer every remaining ID together or request a guided
one-requirement-at-a-time walkthrough.

#### Scenario: Review opens acceptance
- **WHEN** independent review passes and acceptance requirements remain
- **THEN** review immediately presents every remaining ID with its claim,
  high-level relevant evidence, expected result, and safe alternatives, then
  lets the owner answer them together or request guided handling

### Requirement: Guided acceptance walkthroughs resolve one requirement at a time
For a guided walkthrough, review SHALL bring forward each requirement's claim,
relevant artifact evidence, requested observation or decision, expected
result, and safe alternatives before asking for that requirement's result. It
SHALL help interpret the response and record the result before advancing. The
owner SHALL NOT need to open the planning or evidence artifacts merely to
understand the requirement.

#### Scenario: Owner chooses a guided walkthrough
- **WHEN** the owner requests help after the combined overview
- **THEN** review explains and resolves one stable ID at a time from the
  relevant artifact evidence without requiring the owner to open those
  artifacts, then asks once for overall satisfaction and completion direction

#### Scenario: Owner needs help obtaining real-world evidence
- **WHEN** a remaining acceptance task requires an owner-visible action or observation
- **THEN** review presents one actionable step with its expected result and requested evidence, helps interpret the response, and proceeds to the next task only when the current result is understood

### Requirement: Combined acceptance responses lead to overall satisfaction and completion questions
For a combined response, review SHALL accept the owner's results directly from
the initial overview or present more detail when requested. After every
requirement has a result, review SHALL ask for overall satisfaction and
whether completion should proceed; the combined route MAY include those
decisions in the same question.

#### Scenario: Owner chooses a combined response
- **WHEN** the owner decides the remaining acceptance requirements from the
  initial overview
- **THEN** review accepts one combined result, satisfaction, and completion
  response without requiring another route-selection turn

### Requirement: Each acceptance obligation has one honest result recorded in evidence.md
Each Human Acceptance obligation SHALL have one recorded result: `passed`, `delegated`, `not applicable`, or `waived`. Review SHALL NOT infer a result or describe a waiver as a pass. The remaining observations and their eventual results SHALL have one authoritative change-local entry; `evidence.md` MAY reference that entry instead of duplicating it. Review SHALL NOT create `acceptance.md`.

#### Scenario: Owner delegates or waives an observation
- **WHEN** the owner explicitly delegates a named observation to an accepted source or waives it for the selected change
- **THEN** review records `delegated` with the named source and result or
  `waived` with the limitation, without claiming that the owner performed or
  passed the observation

#### Scenario: Review passes without findings
- **WHEN** independent review passes and identifies no actionable finding
- **THEN** review records the reviewed commit and passing result once in an existing change-local review or evidence record; another record may reference it without duplication, and Review does not create an empty `findings.md`

### Requirement: Review assesses every documentation plan entry and NONE result
For every plan entry Change Review SHALL assess completeness, factual and
behavioral accuracy, canonical ownership, placement, audience fit, clarity,
concision, coherence, link integrity, progressive disclosure, stale or
contradictory content, and material duplication. It SHALL verify that reasoned
`NONE` entries and deferrals remain truthful and that documentation management
did not mutate lifecycle artifacts outside their owners.

#### Scenario: Documentation result passes
- **WHEN** every scope element is covered and the delivered canonical content and affected references satisfy the applicable standards and plan
- **THEN** review records a documentation pass, evidence, limitations, and acceptance readiness without editing the result

#### Scenario: Content is complete but duplicated
- **WHEN** two apparent canonical surfaces repeat the same durable instruction
- **THEN** review records a finding identifying the proper owner, duplicated copies, effect, and smallest correction route

#### Scenario: Plan claims no documentation impact incorrectly
- **WHEN** implementation creates durable user or agent knowledge but its plan entry says `NONE`
- **THEN** review treats the plan as materially defective and routes an exact Update and remediation proposal

### Requirement: Review verifies changed passages without rerunning the producer operation
For changed instructions, review SHALL apply the shared documentation
requirements to actual passages and record its own independent result. For
materially new or revised documentation, review SHALL verify the delivered
passages and execution's same-context rewrite reconciliation without treating
that producer record as independent review evidence. Review SHALL NOT rerun
the producer operation as a substitute for assessment.

#### Scenario: Review finds a writing defect
- **WHEN** documentation is inaccurate, unclear, verbose, misplaced, stale, incoherent, or missing a required consumer link
- **THEN** review records the affected standard and evidence and does not self-remediate

#### Scenario: A passage needs hidden context
- **WHEN** an unfamiliar intended reader cannot explain the purpose, actor, action, or next step without reading unrelated planning records
- **THEN** review records a writing defect with the unclear passage and the missing explanation

### Requirement: Review checks passages against their readers and routes comprehension defects
Change Review SHALL independently check each passage against its reader and
purpose and challenge whether a materially simpler faithful explanation
remains. Any remaining comprehension defect SHALL be recorded and routed
rather than silently rewritten or applied.

#### Scenario: A passage needs hidden context
- **WHEN** an unfamiliar intended reader cannot explain the purpose, actor, action, or next step without reading unrelated planning records
- **THEN** review records a writing defect with the unclear passage and the missing explanation

### Requirement: Documentation review records findings only
Review SHALL record findings and evidence only. It SHALL NOT edit planning,
implementation, or documentation, and a documentation defect SHALL follow the
same implementation, Update, roadmap, or separate-change routing as any other
finding.

#### Scenario: Review finds a writing defect
- **WHEN** documentation is inaccurate, unclear, verbose, misplaced, stale, incoherent, or missing a required consumer link
- **THEN** review records the affected standard and evidence and does not self-remediate

#### Scenario: A shared rule is copied
- **WHEN** several surfaces restate a reusable rule instead of keeping one owner and local links
- **THEN** review records the duplication, canonical owner, affected copies, and smallest correction route

### Requirement: Change Review classifies warranted corrections and routes implementation-only fixes to Execute
For each warranted correction, Change Review SHALL classify protected-plan effect, consequence, authority, and lifecycle route:
- implementation-only correction within stable plan and existing authority
  SHALL route to Change Execute and return automatically to Change Review.

#### Scenario: Review discovers an implementation defect
- **WHEN** Stage 1 finds delivery that does not match the approved plan
- **THEN** Stage 2 records the finding and routes correction only when authority is qualified

#### Scenario: Existing execution authority covers the defect
- **WHEN** the correction is exact, bounded, and already authorized by the presiding execution phase
- **THEN** Change Review routes Change Execute without asking for redundant authority

### Requirement: Planning-artifact corrections route through Update and Plan Review before Execute
For each delivery finding, Change Review Stage 2 SHALL decide whether it is a correction within existing protected meaning, routed to Change Execute, or a possible plan change, routed to Plan Review Stage 2 in the same planner session. Change Review SHALL NOT disposition plan changes itself. A plan correction SHALL return to this Change Review through Change Update, Plan Review and Change Execute.

#### Scenario: Correction requires a planning edit
- **WHEN** a finding may require planning artifacts to change
- **THEN** Change Review records it, routes it to Plan Review Stage 2, and waits for a stable plan before Change Execute

### Requirement: Roadmap corrections and independent outcomes route outside Change Update
For a warranted correction:
- a roadmap-only correction SHALL use separately qualified Roadmap Develop and SHALL NOT travel with Change Update;
- strategic roadmap change SHALL route separately to Roadmap Develop; only an actual material plan/delivery correction SHALL require Change Update -> Plan Review -> authorized Change Execute -> Change Review, stopping before any unapproved effect; and
- an independent outcome SHALL route to a separate change.

#### Scenario: Correction belongs outside the change plan
- **WHEN** a warranted correction is roadmap-only, strategic, or an independent outcome
- **THEN** Change Review routes it to separately qualified Roadmap Develop or a separate change without carrying it through Change Update

### Requirement: Review findings launch no review context and mutation workflows return facts
Change Review findings SHALL NOT directly launch another review context. A
mutation workflow SHALL check its own work and return facts; Preflight selects
the review scope and Stage 2 decides stability.

#### Scenario: Remediation completes
- **WHEN** Change Execute returns its amended working commit and factual scope packet
- **THEN** Change Review Preflight classifies the delivery as bounded, effectively new, or unbounded relative to its review baseline and selects the next review scope

#### Scenario: Follow-up correction follows bounded review
- **WHEN** bounded Change Review finds a defect newly introduced or exposed by the consolidated batch
- **THEN** one follow-up delivery batch may return while unaffected claims remain valid, after which another blocking cycle stops

### Requirement: Disproved shared assumptions widen the remediation batch
When a finding disproves a shared contract assumption, Stage 2 SHALL identify
materially affected adjacent obligations and replacement-proof consequences
before defining the remediation batch.

#### Scenario: Counterexample affects a shared assumption
- **WHEN** the named example disproves a claim used by adjacent accepted obligations
- **THEN** Stage 2 includes those obligations and replacement proof in the correction route

### Requirement: First and effectively new deliveries receive isolated Stage 1
A first completed delivery SHALL receive one context-isolated read-only Stage 1 selected through the shared reviewer profile. A later delivery SHALL receive one only when the owner says yes to the agent's stated reason that it is effectively new. Change Review SHALL record the profile, harness, requested and actual model and reasoning when known, fallback, and limitations.

#### Scenario: First completed delivery arrives
- **WHEN** Change Execute checkpoints first completed delivery
- **THEN** Change Review Preflight begins one isolated read-only Stage 1 automatically and retains Stage 2 with the presiding review owner

#### Scenario: Delivery is effectively new
- **WHEN** Preflight judges a later delivery effectively new
- **THEN** it states why and asks the owner, and selects isolated Stage 1 only after yes

### Requirement: Bounded corrections may use bounded Stage 1 and volume alone is not effectively new
A reliable bounded correction MAY use bounded Stage 1. Effectively-new
eligibility SHALL require unusable prior baseline coverage; surface volume or
cleanup alone SHALL NOT qualify.

#### Scenario: Bounded corrected delivery returns
- **WHEN** Change Execute returns a verified bounded-continuation impact set
- **THEN** Change Review assesses changed and directly affected context without calling that review independent

#### Scenario: Delivery is effectively new
- **WHEN** Change Execute returns replacement-level, extensively interacting, or cumulatively unbounded changes relative to the delivery baseline
- **THEN** the next Change Review Preflight records invalidated coverage and selects isolated Stage 1 from the contained packet

### Requirement: Change Review records coverage and blocks acceptance while issues remain
Change Review SHALL record a target, checkpoint, covered consequential claims,
changed and preserved coverage, mode, rigor, profile when isolated, packet,
and limitations. Acceptance SHALL remain blocked while any blocking finding,
required correction, pending decision, unbounded or unreliable factual return,
or stale affected review claim remains.

#### Scenario: Reviewed delivery is stable
- **WHEN** both stages leave no blocking item, stale affected claim, or required decision
- **THEN** Change Review records a stable reviewed checkpoint and proceeds to remaining Human Acceptance

### Requirement: Human delivery input enters Stage 2 directly
Eligible human Feedback, Direction, comments, or a review request concerning a
completed delivery SHALL be an explicit Change Review entry and SHALL enter
Stage 2 directly after Preflight preserves source and qualified authority.

#### Scenario: Human input concerns a completed delivery
- **WHEN** eligible human Feedback, Direction, comments, or a review request concerns a completed delivery
- **THEN** it is an explicit Change Review entry that enters Stage 2 directly after Preflight preserves its source and qualified authority

### Requirement: Isolated delivery Stage 1 is terminal and bounded rechecks stay in the presiding context
The isolated Stage 1 invocation SHALL be terminal after returning one labeled
advisory packet and SHALL write no review record or checkpoint. It SHALL NOT
be resumed or followed up. The presiding main-agent context SHALL perform
every bounded Change Review recheck without dispatching a reviewer.

#### Scenario: First completed delivery arrives
- **WHEN** Change Execute checkpoints first completed delivery
- **THEN** Change Review Preflight begins one isolated read-only Stage 1 automatically and retains Stage 2 with the presiding review owner

#### Scenario: Bounded corrected delivery returns
- **WHEN** Change Execute returns a verified bounded-continuation impact set
- **THEN** Change Review assesses changed and directly affected context without calling that review independent

### Requirement: Only an explicit isolation instruction selects isolated delivery Stage 1
An owner request for Change Review SHALL select one isolated read-only Stage 1 unless the owner asks for an in-context review, and it SHALL grant no planning, implementation, acceptance, or completion mutation authority.

#### Scenario: Owner explicitly requests isolated delivery review
- **WHEN** the owner asks for Change Review of a completed delivery
- **THEN** Change Review dispatches one isolated read-only Stage 1 without gaining mutation authority

### Requirement: Owner-requested delivery review produces review records and stops before correction routing
Change Review SHALL produce review-owned findings, impact assessments,
recommendations, dispositions, evidence, and governed-run checkpointing.
Unless separate exact authority exists, Stage 2 SHALL stop for owner approval
before routing Change Update or Change Execute.

#### Scenario: Owner requests review of completed delivery
- **WHEN** completed delivery is lifecycle-eligible and the owner requests review without a new execution mutation
- **THEN** Change Review sends supplied input to Stage 2, runs context-integrated Stage 1, and records findings and recommendations under the complete review contract

#### Scenario: Manual delivery review recommends remediation
- **WHEN** owner-requested delivery review finds a warranted correction without mutation authority
- **THEN** Stage 2 records the impact and recommendation and stops for exact owner approval

### Requirement: Change Review Stage 1 challenges the scoped target and returns material findings
Change Review Stage 1 SHALL inspect the scoped target and primary evidence,
challenge assumptions, alternatives, risks, affected claims, and Automated
Evidence as applicable, and return only material review-workflow findings and
limitations with stable labels.

#### Scenario: Verify and review workflow agree
- **WHEN** both agent sources report the same implementation defect
- **THEN** Stage 1 preserves both sources and Stage 2 records one evidence-backed disposition

### Requirement: Change Review Stage 2 records dispositions and the affected-surface set
Supplied human input SHALL enter Stage 2 directly. Stage 2 SHALL apply the
complete shared impact-assessment method, record the governing response and
disposition, produce the exact affected-surface set, and determine authority
and lifecycle route.

#### Scenario: Human feedback conflicts with verification
- **WHEN** human review input proposes a correction that evidence shows is already satisfied or harmful
- **THEN** Stage 2 preserves the input and records the evidence-backed disposition without mutation

#### Scenario: Verify and review workflow agree
- **WHEN** both agent sources report the same implementation defect
- **THEN** Stage 1 preserves both sources and Stage 2 records one evidence-backed disposition

### Requirement: Change Review Stage 2 routes only with existing authority
Stage 2 MAY route a bounded correction automatically when existing qualified
authority covers it. Otherwise it SHALL stop for exact owner authority,
judgment, strategic routing, or a separate outcome. Neither verification nor
review findings SHALL grant mutation authority.

#### Scenario: Existing authority covers a delivery defect
- **WHEN** Stage 2 verifies a bounded implementation-only correction within the stable plan and qualified execution authority
- **THEN** it routes Change Execute automatically and sends the returned factual packet through Preflight before reviewing the correction

#### Scenario: Authority is missing
- **WHEN** a warranted correction expands scope, effects, risk, or protected meaning beyond qualified authority
- **THEN** Stage 2 stops with impact, recommendation, and the exact authority or decision required

### Requirement: Delivery correction batches are bounded and the run finalizes as one commit
Stage 1 SHALL complete before Stage 2 forms one consolidated correction batch.
The presiding review owner SHALL inspect the returned delivery and MAY route
one further batch only for a defect newly introduced or newly exposed by the
first batch. Another blocking cycle SHALL stop. The initial execution, review
records, permitted correction batches, and bounded rechecks SHALL share one
unpublished working commit and finalize one durable delivery
governed-workflow-run commit.

#### Scenario: Existing authority covers a delivery defect
- **WHEN** Stage 2 verifies a bounded implementation-only correction within the stable plan and qualified execution authority
- **THEN** it routes Change Execute automatically and sends the returned factual packet through Preflight before reviewing the correction

### Requirement: Other mutation owners use linked successor runs
When another mutation skill owns a correction, Change Review SHALL finish and
checkpoint the current delivery run before the linked successor starts.
Same-owner delivery correction SHALL stay in the current run. Roadmap Develop
and Change Update SHALL own separate linked successor commits when their
boundaries apply, and resumed Change Execute SHALL open a successor delivery
run after those dependencies stabilize.

#### Scenario: Another workflow owns a delivery correction
- **WHEN** Change Update, Roadmap Develop, or another mutation skill owns a correction exposed by Change Review
- **THEN** Change Review finishes and checkpoints the current delivery run before the linked successor starts

### Requirement: Successor delivery runs may receive bounded review and never amend predecessors
The presiding review owner MAY bounded-review that successor when the delivery
review baseline remains reliable without resuming isolated Stage 1. A later
owner response after a finalized stop SHALL likewise open a successor rather
than amend the predecessor.

#### Scenario: Successor delivery returns
- **WHEN** a successor delivery run or later owner response follows a finalized stop
- **THEN** a successor opens rather than amending the predecessor, and the presiding review owner may bounded-review it when the delivery baseline remains reliable

### Requirement: Store targets are verified and propagated or fail closed
When a user names a store or the environment reliably detects one, Change
Review SHALL first verify that the installed CLI supports store discovery and
`--store` propagation. With a capable CLI it SHALL discover the store id and
propagate it to status, instructions, and every applicable follow-up. If a
store target is required but the installed CLI lacks that capability, Change
Review SHALL fail closed rather than silently use the nearest local root.

#### Scenario: Required store is unsupported by the installed CLI
- **WHEN** the target requires a store but the installed CLI cannot discover stores or propagate `--store`
- **THEN** Change Review stops with the exact capability limitation and does not verify a same-named local-root change as a substitute

### Requirement: Local-root verification records its store limitation
When no store applies, Change Review SHALL record the local-root result and
exact capability limitation and SHALL NOT claim store-handling proof.

#### Scenario: Local-root verification has no applicable store
- **WHEN** Change Review verifies that the change resolves from the nearest local OpenSpec root and no store is named or detected
- **THEN** it runs status and Apply instructions locally and records store handling as not applicable for that result

### Requirement: Stage 1 invokes the archive-applicability protocol before acceptance readiness
Before acceptance readiness, Change Review Stage 1 SHALL independently invoke
Operations' canonical archive-applicability protocol. Change Review SHALL link
that shared procedure rather than copy it into the skill and SHALL route any
plan defect through Change Update.

#### Scenario: Validation misses an archive-blocking delta
- **WHEN** strict validation passes but archive applicability detects that a changed delta would drop accepted scenario coverage
- **THEN** the Operations protocol exposes the mismatch and Change Review records the plan defect, closes acceptance readiness, and routes Change Update before completion

#### Scenario: Change Review runs the archive rehearsal
- **WHEN** Change Review runs the archive rehearsal as supporting archive-applicability evidence
- **THEN** it applies Operations' bounded completion whitespace policy linked from that protocol and reuses the preserved-evidence source paths recorded by earlier rounds of the same change, and it never proposes trimming captured evidence

#### Scenario: Whitespace findings carry a helper label
- **WHEN** the rehearsal reports whitespace findings labelled `preserved-evidence-candidate` or `completion-correctable`
- **THEN** Change Review records them in evidence without raising a review finding, proposing an edit or asking the owner, and treats only unlabelled findings as delivery defects routed to Change Execute

### Requirement: Change Review explains every material result relative to the parent outcome
For every governed change, Change Review SHALL explain what every material
task, diagnostic-arm, apparatus, evidence, negative, `not applicable`,
inconclusive, and technical-stop result to the parent outcome before
acceptance readiness. It SHALL verify that work required by the approved plan
is complete and that any discovery requiring a plan, scope, or authority
change followed its existing governed route.

#### Scenario: Negative branch does not satisfy the parent outcome
- **WHEN** a diagnostic branch reports an honest negative or inconclusive
  result but the confirmed parent outcome remains unobserved
- **THEN** Change Review preserves the branch result, records the unresolved
  parent mapping, and does not open acceptance as though the outcome passed

#### Scenario: Review maps a non-workflow terminal result
- **WHEN** a governed policy or documentation change ends with a partial or
  negative result and has no material workflow promise
- **THEN** Change Review maps that result to the confirmed intended outcome
  without requiring an unrelated burden statement or user-workflow check

#### Scenario: Prerequisite cannot be repaired under current authority
- **WHEN** a necessary prerequisite may be technically repairable but current
  authority or safety does not permit the repair
- **THEN** Change Review preserves the limitation and routes the existing stop
  or owner decision without expanding delivery scope

### Requirement: Delivered workflow checks start where the real user starts
When user workflow or burden is material, Change Review SHALL verify the
recorded result of the planned check starting where the real user or operator
starts. Tests of individual parts SHALL NOT stand as complete proof of the
promised workflow or burden result.

#### Scenario: Workflow check exposes returned burden
- **WHEN** the confirmed primary interaction reintroduces a workaround or asks
  the user for reproducible state
- **THEN** Change Review treats the observation as evidence that the design may
  not preserve the outcome and routes the affected plan or delivery correction before
  acceptance readiness

### Requirement: Returned burden and bypassed interactions enter Stage 2 while safeguards remain
Unexpected missing requirements, work shifted back to the user, returned
workarounds, burden-shifting safeguards, and acceptance paths that bypass the
important interaction SHALL enter Stage 2 when they may show that the design
or plan does not preserve the confirmed outcome. Review SHALL preserve every
existing security, permission, privacy, recovery, refusal, and
experiment-integrity requirement while assessing that conflict.

#### Scenario: Workflow check exposes returned burden
- **WHEN** the confirmed primary interaction reintroduces a workaround or asks
  the user for reproducible state
- **THEN** Change Review treats the observation as evidence that the design may
  not preserve the outcome and routes the affected plan or delivery correction before
  acceptance readiness

### Requirement: Acceptance readiness requires evidence of the confirmed outcome
Change Review SHALL NOT declare acceptance readiness when the evidence does
not show that the confirmed outcome was achieved. It SHALL NOT declare
readiness when delivery shifts system-owned work to the user or when evidence
that may invalidate the plan remains unresolved.

#### Scenario: Negative branch does not satisfy the parent outcome
- **WHEN** a diagnostic branch reports an honest negative or inconclusive
  result but the confirmed parent outcome remains unobserved
- **THEN** Change Review preserves the branch result, records the unresolved
  parent mapping, and does not open acceptance as though the outcome passed

#### Scenario: Workflow check exposes returned burden
- **WHEN** the confirmed primary interaction reintroduces a workaround or asks
  the user for reproducible state
- **THEN** Change Review treats the observation as evidence that the design may
  not preserve the outcome and routes the affected plan or delivery correction before
  acceptance readiness

### Requirement: Ready review presents every remaining Human Acceptance label
After Stage 2 has no blocking finding, required correction, pending decision,
stale affected claim, or such unresolved matter, Change Review SHALL determine
acceptance readiness and present every remaining Human Acceptance label with
its claim, high-level relevant evidence, requested observation or decision,
expected result, and safe alternatives.

#### Scenario: Human Acceptance remains
- **WHEN** review passes and one or more owner-visible claims remain unresolved
- **THEN** Change Review presents all remaining labels and lets the owner respond together or request guided handling

### Requirement: Change Review accepts combined or guided acceptance without inferring results
Change Review SHALL accept one combined owner response or guide the owner one
label at a time, preserve unaffected earlier results, repeat only invalidated
observations, and SHALL NOT infer acceptance. These are the delivery-time
obligations previewed by Plan Review.

#### Scenario: Human Acceptance remains
- **WHEN** review passes and one or more owner-visible claims remain unresolved
- **THEN** Change Review presents all remaining labels and lets the owner respond together or request guided handling

#### Scenario: Prior acceptance remains valid after remediation
- **WHEN** remediation does not change a claim, behavior, evidence, risk, or owner-visible consequence
- **THEN** Change Review preserves that result and repeats only invalidated Human Acceptance

### Requirement: Human delivery entry dispatches from the presiding session unless external work is supplied
For human entry, the presiding session SHALL dispatch the owner-requested isolated Stage 1 itself, or run Stage 1 in context when the owner asks, unless the owner supplies applicable owner-operated external Stage 1 work. In every case the presiding context SHALL retain Preflight, local and runtime evidence, acceptance, Stage 2 and records, and SHALL consume external work without redispatch or repeated unchanged semantic review.

#### Scenario: Owner invokes Change Review directly
- **WHEN** the owner invokes Change Review for an existing completed delivery without applicable external Stage 1 work
- **THEN** the presiding session dispatches one isolated Stage 1 and separately records the applicable coverage

#### Scenario: Owner supplies external Change Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact completed-delivery checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

### Requirement: Human delivery review still composes Verify and records external sources
Change Review SHALL still compose Verify, inspect the complete necessary scope
and evidence, preserve supplied human input for Stage 2, and record the
external source and limitations truthfully.

#### Scenario: Owner directly requests first-delivery review
- **WHEN** the owner directly invokes Change Review for an existing first delivery
- **THEN** coverage is recorded as `new` and Stage 1 is context-integrated or consumes applicable external prior work under the shared rule

#### Scenario: Human input concerns an effectively new delivery
- **WHEN** direct human input asks to review an existing effectively new delivery
- **THEN** the active session records `effectively new` coverage, applies the human-entry composition rule, and stops if target facts cannot be established

### Requirement: Fresh-context delivery review requires a manually opened fresh session
If the owner wants fresh-context review without supplying external prior work,
the workflow MUST explain that the owner can open a fresh session and invoke
Change Review there. The new session performs context-integrated Stage 1
itself and MUST NOT internally redispatch the review.

#### Scenario: Owner requests independence in the active session
- **WHEN** the owner asks the directly invoked Change Review session to dispatch an independent reviewer
- **THEN** the workflow does not dispatch one and provides the fresh-session instruction

#### Scenario: Owner opens a fresh Change Review session
- **WHEN** the owner manually opens a fresh session and invokes Change Review without applicable external prior work
- **THEN** that session performs context-integrated Stage 1 itself without isolated dispatch and records coverage separately

#### Scenario: Owner explicitly requests fresh delivery review
- **WHEN** the owner asks the active Change Review session for fresh independent review without supplying external prior work
- **THEN** it does not dispatch and directs the owner to invoke Change Review in a manually opened fresh session

### Requirement: Only automatic Execute handoff may select isolated delivery Stage 1
Without an owner request or yes, only automatic entry from Change Execute's first complete delivery SHALL select isolated read-only Stage 1; corrections and revisions SHALL stay context-integrated.

#### Scenario: Execute hands off first delivery automatically
- **WHEN** Change Execute automatically hands off a complete first delivery
- **THEN** complete-pass Change Review uses one isolated Stage 1 reviewer

### Requirement: External evidence supports local claims only through delivered project evidence
For material external evidence, Change Review SHALL distinguish the external
basis, applicability assessment, local reproduction, and local observation and
shall accept a local claim only to the extent supported by the delivered
project evidence and tested conditions.

#### Scenario: External evidence remains stronger than local proof
- **WHEN** authoritative or independently corroborated external evidence supports a general claim but delivery did not establish its applicability or effect in the project
- **THEN** Change Review preserves the external support while leaving the local claim unresolved

### Requirement: Counterexamples invalidate broad claims until replacement proof exists
A material counterexample to a shared contract assumption SHALL invalidate its
affected broad claim. Repairing the named example alone SHALL NOT restore that
claim. Review SHALL identify the authoritative expectation, affected
obligations, distinguishing replacement proof, and unaffected reusable
evidence.

#### Scenario: Named example is repaired but shared claim remains unproved
- **WHEN** remediation fixes the observed case without replacement proof for the affected shared contract
- **THEN** Change Review retains the narrow repair evidence and withholds broad acceptance readiness

### Requirement: Review verifies derived values and the actual scoring path
For every decision-critical derived value, review SHALL compare the value with
its preserved privacy-safe authoritative observation and frozen derivation. It
SHALL verify that the actual validator, optional adapter, measurement
derivation, scorer, and summary-admission path implement the planned response
and comparison contract and passed the applicable independent known answers.

#### Scenario: Archived ledger conflicts with raw provenance
- **WHEN** an experiment result records a decision-critical derived count that conflicts with the authoritative safe observation under the frozen rule
- **THEN** Change Review rejects the comparison while preserving any independently valid narrower evidence

#### Scenario: Manual assessment produces a result the scorer cannot produce
- **WHEN** a terminal result depends on manual regression or break-even rules omitted from the qualified executable scorer
- **THEN** Change Review does not accept that result as the planned experiment comparison

#### Scenario: Complete checked trace supports the result
- **WHEN** safe authoritative observations, derived values, runtime limitations, executable scoring, terminal admission, and independent known answers agree
- **THEN** Change Review may accept the comparison only for the frozen claim, observed conditions, and recorded limits

### Requirement: Review rejects unqualified comparisons while preserving narrower evidence
Review SHALL reject a comparison from an incomplete, invalid, safety-failed,
unqualified, or unauthorized generation. It SHALL also reject a comparison
when raw provenance contradicts a derived value, privacy-safe evidence cannot
verify the dependent claim, the executable path omits a planned rule, or a
manual assessment supplies unqualified score authority. It SHALL preserve
useful narrower technical evidence without presenting that evidence as proof
about the tested idea.

#### Scenario: Archived ledger conflicts with raw provenance
- **WHEN** an experiment result records a decision-critical derived count that conflicts with the authoritative safe observation under the frozen rule
- **THEN** Change Review rejects the comparison while preserving any independently valid narrower evidence

#### Scenario: Privacy-safe evidence cannot support the claim
- **WHEN** the retained privacy-safe record is insufficient to verify a decision-critical derivation and dependent claim
- **THEN** Change Review marks the measure unqualified, rejects its dependent comparison, and preserves only narrower safe evidence

#### Scenario: Manual assessment produces a result the scorer cannot produce
- **WHEN** a terminal result depends on manual regression or break-even rules omitted from the qualified executable scorer
- **THEN** Change Review does not accept that result as the planned experiment comparison

#### Scenario: Setup proof is presented as an experiment result
- **WHEN** delivery proves that components or the complete route worked but has no valid complete scored generation
- **THEN** Change Review records the bounded technical result and no conclusion about the tested idea

### Requirement: Recovery successors are verified and historical generations stay immutable
When a successor relies on finite recovery, review SHALL verify its failure,
repair, repeated checks, identity, cumulative limits, and unchanged decisions
against the reviewed envelope. Review SHALL NOT repair, rescore, or
reinterpret an immutable historical generation in place.

#### Scenario: A successor was not independently checked
- **WHEN** a repaired attempt reuses an earlier generation or skips the checks affected by its repair
- **THEN** Change Review treats its comparison as invalid and blocks acceptance

#### Scenario: A successor exceeded its recovery envelope
- **WHEN** a successor changed an approved decision, responded to a treatment result, exceeded a cumulative limit, had an unknown failure cause, or used a repair outside the reviewed recovery terms
- **THEN** Change Review records that the envelope did not authorize the attempt and blocks its comparison and acceptance

#### Scenario: Review discovers a historical comparison defect
- **WHEN** review finds that an immutable completed generation's comparison is unqualified
- **THEN** it records and routes the defect through the authorized owning workflow without rewriting or rescoring that generation in place

#### Scenario: A known-cause repair needs no advance pairing
- **WHEN** a separately identified successor uses a known-cause repair without advance pairing, the reviewed recovery terms permit it, affected checks pass, fixed decisions remain unchanged, and cumulative limits remain
- **THEN** Change Review does not reject the successor merely because the failure or repair was not named in advance, and verifies the remaining recovery and evidence obligations

### Requirement: The Change Review skill states external eligibility while the presiding agent retains governed duties
The Change Review skill SHALL state this local eligibility and its retained
responsibilities, then link to the shared handoff rule without copying it. the
presiding governed agent SHALL retain current qualification, local or runtime
evidence unavailable externally, Stage 2, acceptance, correction routing,
records, checkpointing, and all governed effects. It SHALL NOT repeat an
applicable external Stage 1 merely to reproduce the same findings.

#### Scenario: External agent reviews completed delivery
- **WHEN** the owner returns an applicable packet containing substantive Change Review Stage 1 work against the qualified delivery checkpoint
- **THEN** Change Review checks current and local gaps and proceeds through presiding Stage 2 without materially repeating the external semantic review

#### Scenario: Owner begins Change Review externally
- **WHEN** the owner starts directly with an external advisory agent against an exact inspectable completed-delivery checkpoint
- **THEN** the returned packet may supply eligible Stage 1 work without a prior governed-agent-created review session or handoff

### Requirement: Supported external delivery findings are remediation-ready by defect class
Supported material external findings SHALL be remediation-ready when
proportionate to the defect and inspectable evidence. They SHALL distinguish
the applicable defect class and identify the affected remediation surface.
They SHALL NOT manufacture irrelevant categories or claim final routing
authority.

#### Scenario: External finding is remediation-ready
- **WHEN** inspectable evidence supports an implementation defect against an adequate stable plan
- **THEN** the finding identifies the violated plan, affected and preserved implementation surfaces, remediation meaning, evidence consequences, remaining local checks, and likely Execute route without claiming Stage 2 authority

#### Scenario: External finding exposes a plan defect
- **WHEN** the visible delivery conforms to a stable plan but the plan cannot produce the intended outcome
- **THEN** the finding identifies the plan defect and likely Change Update consequence instead of inventing an implementation workaround

### Requirement: External delivery findings identify the affected plan surfaces evidence and route
As applicable, supported material external findings SHALL identify the
violated or unsupported plan or requirement, visible implementation surface,
intended remediation, affected and preserved surfaces, evidence to repeat or
preserve, remaining host or runtime checks, and the likely Execute, Change
Update, or roadmap consequence.

#### Scenario: External finding is remediation-ready
- **WHEN** inspectable evidence supports an implementation defect against an adequate stable plan
- **THEN** the finding identifies the violated plan, affected and preserved implementation surfaces, remediation meaning, evidence consequences, remaining local checks, and likely Execute route without claiming Stage 2 authority

#### Scenario: Accepted delivery finding carries remediation detail
- **WHEN** Stage 2 accepts an external finding whose remediation is supportable from inspected evidence
- **THEN** the downstream workflow receives concrete affected and preserved surfaces, proposed fix, evidence consequences, and remaining checks without inventing the remedy anew

### Requirement: External Change Review precomputes remediation when evidence supports it
When inspectable evidence supports it, external Change Review SHALL precompute
remediation for affected implementation, tests, evidence, documentation, or
defective plan meaning while preserving defect-class distinctions. It SHALL
name valid surfaces, evidence to repeat, exact host checks, and likely
downstream route. Stage 2 retains disposition, and accepted remediation
realization SHALL remain prior work unless explicitly changed.

#### Scenario: Accepted delivery finding carries remediation detail
- **WHEN** Stage 2 accepts an external finding whose remediation is supportable from inspected evidence
- **THEN** the downstream workflow receives concrete affected and preserved surfaces, proposed fix, evidence consequences, and remaining checks without inventing the remedy anew

### Requirement: External Change Review responses lead with a scan-first Executive Summary
An external Change Review Stage 1 response SHALL present a plain-language,
scan-first `# Executive Summary` before its complete remediation-ready `#
External Governed Work Packet`. It SHALL begin with the overall delivery
assessment and then summarize each material finding in concise point form,
including the finding, what it means, why it matters, recommended remediation,
and risks or practical implications.

#### Scenario: External Change Review is owner-readable
- **WHEN** external Change Review Stage 1 completes
- **THEN** its response presents a faithful Executive Summary first and the complete remediation-ready External Governed Work Packet second

#### Scenario: External Change Review summary is scan-first
- **WHEN** external Change Review Stage 1 returns one or more material findings
- **THEN** the Executive Summary presents the overall conclusion first and one concise point-form block per finding covering its meaning, importance, remediation, and practical risks before the complete remediation-ready packet

### Requirement: The external Executive Summary identifies route essentials without Stage 2 authority
The Executive Summary SHALL identify defect class, preserved delivery,
material runtime or local checks, and the likely governed route succinctly
without duplicating the detailed packet or claiming Stage 2 authority.

#### Scenario: External Change Review summary is scan-first
- **WHEN** external Change Review Stage 1 returns one or more material findings
- **THEN** the Executive Summary presents the overall conclusion first and one concise point-form block per finding covering its meaning, importance, remediation, and practical risks before the complete remediation-ready packet

### Requirement: Accepted external remediation carries concrete detail to its route
Change Review SHALL carry accepted implementation-only remediation with
affected and preserved surfaces, exact work, test and document effects, host
checks, and completion proof. A correction to protected meaning, task
decomposition, document architecture, or evidence strategy SHALL route through
Change Update with specific plan edits, draft locators, and proof
consequences, rather than a finding label alone.

#### Scenario: Accepted delivery finding carries remediation detail
- **WHEN** Stage 2 accepts an external finding whose remediation is supportable from inspected evidence
- **THEN** the downstream workflow receives concrete affected and preserved surfaces, proposed fix, evidence consequences, and remaining checks without inventing the remedy anew

#### Scenario: External finding exposes a plan defect
- **WHEN** the visible delivery conforms to a stable plan but the plan cannot produce the intended outcome
- **THEN** the finding identifies the plan defect and likely Change Update consequence instead of inventing an implementation workaround

### Requirement: Change Review inspects the actual documentation surfaces
Change Review SHALL then independently inspect every new or materially revised
document, directly affected consumer, changed human or agent entry point,
guide, reference, navigation surface, summary, intentional synchronized copy,
required generated documentation, and the smallest complete related-document
set needed for the result. It SHALL apply all applicable Documentation
requirements to the real surfaces.

#### Scenario: Plan-conformant procedure is difficult to follow
- **WHEN** delivery exactly matches the approved plan but the resulting procedure materially violates an applicable Documentation requirement
- **THEN** Change Review records the defect and Stage 2 routes it as a plan or implementation-only correction according to its cause

### Requirement: Nominal signals do not pass documentation and copied shared content is a defect
Checked tasks, resolving links, nominal canonical ownership, Fresh Reader
passage, or conformity with a flawed plan SHALL NOT establish a pass. Copied
shared content SHALL be a documentation-architecture defect when deleting it
and retaining the canonical reference plus justified local content would lose
no necessary audience-specific action, constraint, navigation, or
understanding.

#### Scenario: Checked tasks leave duplicated consumer procedure
- **WHEN** all planned documentation tasks are checked but one consumer repeats most of its canonical owner's procedure without justified local purpose
- **THEN** Change Review fails the normative delivered-documentation assessment

### Requirement: Documentation defects follow existing correction routes
Change Review SHALL remain read-only and SHALL route implementation-only
defects through the existing Execute correction route, plan defects through
Change Update -> Plan Review -> Execute -> originating Change Review, and
strategic defects through the existing roadmap route.

#### Scenario: Plan-conformant procedure is difficult to follow
- **WHEN** delivery exactly matches the approved plan but the resulting procedure materially violates an applicable Documentation requirement
- **THEN** Change Review records the defect and Stage 2 routes it as a plan or implementation-only correction according to its cause

#### Scenario: Planned action is missing from good documents
- **WHEN** individual changed documents are sound but one approved Documentation Plan action was not delivered
- **THEN** Change Review fails approved-plan conformity

### Requirement: Presented review results contain only the rewritten assessment
The presented result SHALL contain only the rewritten assessment, not
operation metadata or reconciliation unless the operation itself is under
review.

#### Scenario: Human Acceptance is presented
- **WHEN** Change Review has reached a stable acceptance-ready result
- **THEN** the presiding agent rewrites the substantive explanation before presenting the unchanged acceptance obligations

### Requirement: Paseo-bound review sessions transfer through the shared route and stop
A qualified Paseo-bound source session outside that workspace SHALL first use the shared governed-work transfer route and SHALL NOT create or adopt a generic Git worktree merely to satisfy mutation placement. When eligible, it SHALL provision or reuse the exact Paseo workspace, return the workspace action and complete receiving-agent continuation together, and stop.

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or delivered checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction without launching another agent unless the owner has approved a session-handoff launch for that transfer

### Requirement: Review destination placement is verified and native operation needs no Paseo
The destination session, started by the owner or an approved `governed-work` launch, then verifies generic Git placement, process cwd, trusted base, delivered tip, same-branch ambiguity, active operations, actual startup cwd and canonical `PASEO_AGENT_CWD` before review-record mutation. Native non-Paseo operation SHALL keep ordinary generic placement without requiring Paseo installation, daemon, provider, model, version, inventory, workspace, agent identifier, or startup-cwd evidence.

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or delivered checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction without launching another agent unless the owner has approved a session-handoff launch for that transfer

### Requirement: Reviewed checkpoints stay immutable and remediation uses one successor
Each reviewed delivery checkpoint and accepted result SHALL remain immutable.
Remediation SHALL create one coherent successor on the same branch and repeat
only invalidated checks or Human Acceptance observations.

#### Scenario: Delivered tip enters review
- **WHEN** Execute hands off completed delivery on the governed branch
- **THEN** Change Review preserves that tip as its exact review baseline, records the trusted base, and records later successors without replacing it

#### Scenario: Correction preserves unaffected acceptance
- **WHEN** a successor remediation leaves one prior acceptance claim, behavior, risk, and evidence basis unchanged
- **THEN** Change Review preserves that acceptance result and repeats only the invalidated review or acceptance obligations

#### Scenario: Dependent candidate receives a successor
- **WHEN** a correction creates a successor to either exact checkpoint used by required composition evidence
- **THEN** Change Review invalidates and repeats the affected composition and acceptance checks while preserving unrelated review results and the earlier checkpoint identities

### Requirement: Change Review creates no reviewer branch or replacement agent
Review SHALL NOT create a reviewer branch, automatically attach an occupied foreign checkout, launch a provider or replacement agent except through an owner-approved session-handoff launch or the local `pi-reviewer` route defined by `governed-review`, silently move the change, or accept command-specific cwd as session placement.

#### Scenario: Independent delivery review is isolated
- **WHEN** Preflight selects internal isolated Stage 1 and the sanctioned harness mechanism consumes the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable local branch, worktree, or Paseo workspace

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or delivered checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction without launching another agent unless the owner has approved a session-handoff launch for that transfer

#### Scenario: Owner approves launching the Change Review destination
- **WHEN** a Paseo-bound Change Review transfer is a covered handoff and the owner has approved the launch
- **THEN** the session-handoff helper starts one new session in the exact canonical workspace with the complete packet, Review performs no write on the launched session's behalf, and the launched session performs the same placement checks before any mutation

### Requirement: Isolated and external reviewers inspect exact checkpoints without local checkouts
An internal isolated Stage 1 reviewer SHALL consume the exact frozen contained
packet through the sanctioned harness mechanism without creating a durable
local checkout. A genuinely cross-machine or owner-operated external reviewer
SHALL inspect the exact verified published checkpoint when that route requires
remote access.

#### Scenario: Independent delivery review is isolated
- **WHEN** Preflight selects internal isolated Stage 1 and the sanctioned harness mechanism consumes the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable local branch, worktree, or Paseo workspace

#### Scenario: External delivery review requires remote access
- **WHEN** genuinely cross-machine or owner-operated external review is selected and exact publication and access are separately authorized and verified
- **THEN** the reviewer reads the exact remote delivery checkpoint and bounded packet without creating a repository resource controlled by the presiding workflow

### Requirement: Immutable intermediate successors receive normal linked continuation
When an intermediate successor is already published or otherwise immutable,
Change Review SHALL preserve it and create the normal linked record or
correction checkpoint required to finish the authorized lifecycle; it SHALL
NOT characterize that continuation as an override of checkpoint safety merely
because an earlier successor exists.

#### Scenario: Published successor later receives acceptance
- **WHEN** a correction successor is already immutable and the owner supplies the required Human Acceptance result
- **THEN** Change Review preserves the successor and checkpoints the acceptance record through the ordinary governed lineage without requesting an exceptional override

### Requirement: Same-context remediation needs no record-only predecessor
An authorized same-context Stage 2-to-Execute remediation SHALL NOT require a
record-only durable predecessor absent an exact intermediate identity need.
Corrected delivery SHALL be committed before substantive re-review. Later
stable or Human Acceptance records MAY use legitimate successors.

#### Scenario: Same-context delivery remediation converges
- **WHEN** Stage 2 authorizes remediation in the same context without durable intermediate transfer
- **THEN** Review and Execute preserve path ownership and return one committed correction target to substantive re-review

#### Scenario: Corrected delivery still awaits Human Acceptance
- **WHEN** bounded re-review passes but a known Human Acceptance result remains outstanding and no remote consumer needs the intermediate corrected tip
- **THEN** Change Review keeps the successor local, obtains and records the acceptance result, and publishes only the later tip when remote reliance requires it

### Requirement: Review verifies project test guidance and its agreement with the inventory
Change Review SHALL verify that the shared rule's proportional guidance
threshold was applied and that required project guidance exists. When current
project test-family guidance exists, Change Review SHALL verify that it
remains usable and current, agrees with the executable inventory, explains
family rationale without duplicating file or tier membership, and was updated
when delivery changed family meaning.

#### Scenario: Maintained guidance and executable inventory diverge
- **WHEN** current family guidance is stale, unusable, or duplicates or conflicts with file or tier membership in the executable inventory
- **THEN** Change Review records a blocking documentation or implementation defect and requires the two surfaces to be reconciled

### Requirement: Review verifies retained fixtures and exact-text claims
Change Review SHALL verify that retained fixture trees and temporary or canary
repositories protect named repository-level behavior and remain bounded. It
SHALL treat exact-text assertions as proof only of stable machine-consumed
contracts and SHALL NOT infer writing quality, procedural compliance, sound
judgment, or a governed event from ordinary prose presence. Those claims
require inspection of the actual artifact or record, behavioral evidence, or
the required review.

#### Scenario: Phrase presence is reported as governance proof
- **WHEN** delivery or review cites a passing word or phrase search in ordinary prose as proof that a writing standard, procedure, judgment, or governed event is correct
- **THEN** Change Review rejects that claim and requires evidence of the actual artifact, behavior, record, or review

#### Scenario: Exact text is a machine-consumed contract
- **WHEN** a parser, command, field, marker, or link consumer depends on exact stable text or syntax
- **THEN** Change Review may accept a focused exact-text assertion as evidence of that interface and no broader human-quality claim

### Requirement: Repository-wide cleanup review requires delivered evidence-backed cleanup
For an approved repository-wide cleanup, Change Review SHALL verify that the
shared rule and thin lifecycle consumers were usable before assessment, every
in-scope test family has one current evidence-backed decision, concrete
cleanup was delivered, before-and-after evidence is truthful, and retained or
replacement checks continue to protect their named accepted behavior and
recurring risks.

#### Scenario: Every family is assessed and cleanup is delivered
- **WHEN** the delivery maps the current repository suite to family decisions, changes justified candidates, and passes the affected evidence
- **THEN** Change Review reports the repository-wide cleanup result and any remaining limitations for Human Acceptance

#### Scenario: Assessment produces no concrete cleanup
- **WHEN** delivery contains only an inventory, recommendations, or retention explanations without any justified suite cleanup
- **THEN** Change Review leaves the confirmed cleanup outcome incomplete

#### Scenario: Cleanup weakens a named necessary protection
- **WHEN** a removed, consolidated, or re-tiered check leaves an accepted behavior or credible regression risk without faithful evidence at its required trigger
- **THEN** Change Review records a blocking implementation defect and routes remediation through the existing lifecycle

### Requirement: Automated proof stays distinct from Human Acceptance and inventory is not completion
Change Review SHALL distinguish automated proof from the owner's Human
Acceptance decision and SHALL NOT treat an inventory or recommendations
without delivered cleanup as completion.

#### Scenario: Assessment produces no concrete cleanup
- **WHEN** delivery contains only an inventory, recommendations, or retention explanations without any justified suite cleanup
- **THEN** Change Review leaves the confirmed cleanup outcome incomplete

#### Scenario: The cleanup demonstrates the shared rule
- **WHEN** delivery installs the shared rule and thin consumers before applying them to the current OSGK suite
- **THEN** Change Review verifies that the recorded retention and cleanup decisions use those criteria and reports whether the repository-wide application supplies the planned real-use evidence

### Requirement: Delivery Stage 2 retains impact assessment and correction routing
Stage 2 SHALL retain exact impact assessment, correction authority and
routing: implementation defects use Execute; material plan defects use Update
→ Plan Review → authorized Execute → originating Change Review; independent
outcomes route separately.

#### Scenario: Delivery defect
- **WHEN** evidence shows an implementation fault against adequate protected meaning
- **THEN** Stage 2 routes only authorized Execute remediation and rechecks its returned impact

#### Scenario: Plan and delivery defect
- **WHEN** completed delivery exposes material incorrect protected plan meaning
- **THEN** the exact owner decision and Update/Plan Review/Execute/Change Review route apply

### Requirement: Strategy corrections stay separate and pending strategy never undoes delivered truth
A requested strategy correction SHALL use separate Roadmap Develop; only an
actual protected-plan or delivery defect requires the corresponding change
correction. Pending strategy reconciliation SHALL not undo delivered change
truth or require automatic standalone status.

#### Scenario: Strategic update only
- **WHEN** the owner requests a strategy correction while delivery remains valid
- **THEN** separate Roadmap Develop owns the correction without forced change-layer remediation

### Requirement: Change Review records its execution and finding once
Change Review SHALL record that it ran, the delivery checkpoint and its
finding in one authoritative existing change-local review or evidence record.
Other records MAY reference that entry. Review SHALL NOT require a duplicate
success judgment, a separate outcome-success statement or a new record format.

#### Scenario: Review has no blocking finding
- **WHEN** Change Review finishes for a delivery checkpoint with no blocking finding
- **THEN** its authoritative entry records execution, checkpoint and finding without another success statement in a second file

#### Scenario: Review reports blockers
- **WHEN** Change Review finds unresolved blocking issues
- **THEN** it records its finding and applicable risks honestly without falsely declaring acceptance readiness

#### Scenario: Completion consumes the review record
- **WHEN** Change Complete checks review coverage for the same delivery
- **THEN** it can identify that Review ran and what it found from the authoritative entry without reassessing the finding or demanding duplicate proof

#### Scenario: Delivery changes
- **WHEN** substantive delivery changes after Review
- **THEN** the old record does not qualify review of the new delivery and Review records the new execution and finding

### Requirement: Change Review Preflight stops at the round limit
Before classifying coverage, Change Review Preflight SHALL count the round sections in the current count in `findings.md`, as the review standard defines it, including resets from owner direction recorded in `findings.md` or `plan-review.md`. When the new round would be round 4 or later and the owner has not decided to continue, it SHALL stop with an owner decision packet and start no reviewer or correction.

#### Scenario: Round 4 would begin
- **WHEN** `findings.md` already holds rounds 1–3 and another blocking finding remains
- **THEN** Change Review stops with an owner decision packet and starts no reviewer or correction

#### Scenario: Owner decision recorded in Plan Review
- **WHEN** `findings.md` holds rounds 1–3 and the owner approved the routed correction in `plan-review.md` after control returned
- **THEN** Preflight starts a new count at round 1 under a heading citing that decision and gives no round-limit warning

#### Scenario: Owner feedback after control returns
- **WHEN** `findings.md` holds rounds 1–3, Change Review returned control to the owner, and the owner gives feedback for review to assess
- **THEN** Preflight starts a new count at round 1 under a heading naming the owner's feedback and gives no round-limit warning

### Requirement: Change Review treats correction returns as bounded by default
Change Review Preflight SHALL classify a delivery returned after a review correction `bounded`, with Stage 1 in the presiding session, unless it records why the return is effectively new. An isolated dispatch SHALL pass the recorded coverage and round to the review helper.

#### Scenario: Small remediation returns
- **WHEN** Change Review round 2 follows a small delivery remediation
- **THEN** Preflight records `bounded`, runs Stage 1 in its own session and starts no reviewer

### Requirement: Change Review confirms live behaviour observations
For each planned behaviour claim, Change Review SHALL confirm from the compact per-run record (prompt, verdict and the decisive state and tool-call observations quoted briefly) that the observation ran as planned and its verdict follows from them, that failed and invalid runs are kept, and that waived claims are recorded as "waived".

#### Scenario: Verdict rests on the agent's claim
- **WHEN** a recorded pass is supported only by the agent's own report
- **THEN** Change Review records a finding and the claim is not accepted as passed

#### Scenario: Failed run omitted
- **WHEN** the evidence omits a run that failed or was invalid
- **THEN** Change Review records a finding

### Requirement: Change Review presides in the change's planner
Change Review Preflight and Stage 2 SHALL run in the change's planner session. An isolated Stage 1 SHALL be dispatched from that session and its result SHALL return to it. Owner approval SHALL be asked only for proposed protected meaning, execution and completion, and for any new review issue that needs an owner decision; every other transition SHALL route automatically.

#### Scenario: Stage 2 in the planner
- **WHEN** an executor hands a completed delivery to Change Review
- **THEN** the planner presides over Preflight and Stage 2, and the executor runs no review

#### Scenario: Ready for acceptance
- **WHEN** Stage 2 finds no open finding and Human Acceptance is pending
- **THEN** the planner presents Human Acceptance and asks the owner to approve completion in the same question

### Requirement: Review verifies the recorded pre-integration check result
Change Review SHALL confirm that `evidence.md` records a `pass` result, or `pre-integration check: none declared`, whose tree id matches the delivery checkpoint once the change's own `evidence.md` is excluded. A missing, mismatched, failing or `invalid-declaration` record SHALL be an unresolved finding unless the owner waived it under the shared override rule. Review SHALL NOT rerun the check as a substitute for Change Complete's gate.

#### Scenario: Recorded pass
- **WHEN** evidence records a passing result whose tree differs from the checkpoint only in the change's `evidence.md`
- **THEN** Review records the check as verified and raises no finding

#### Scenario: Missing or stale record
- **WHEN** a check is declared but evidence has no result, or the recorded tree differs from the checkpoint in any other file
- **THEN** Review records an unresolved finding

### Requirement: Review flags edits to the declaration
Change Review SHALL report any difference to `.osgk/integration-check.yaml` between the change's base and the delivery tip as a finding for the owner.

#### Scenario: Declaration edited
- **WHEN** the change edits `.osgk/integration-check.yaml`
- **THEN** Review reports the exact difference as a finding for the owner

### Requirement: Review checks a correction to an archived change
Change Review SHALL accept an archived change under the same conditions as Change Execute's archived-correction mode and SHALL review only the correction made since the recovery checkpoint. It SHALL record its finding in the archived `evidence.md` and SHALL NOT reopen acceptance or edit earlier review records.

#### Scenario: Correction touches only implementation
- **WHEN** the correction changes implementation files and records a passing check on a matching tree
- **THEN** Review records a no-defect finding for the correction in the archived `evidence.md`, and that finding is the condition for Change Complete to resume

#### Scenario: Correction touches plan or specifications
- **WHEN** the correction edits the archived plan, specifications or earlier acceptance or review records
- **THEN** Review records an unresolved finding and Change Complete does not resume

#### Scenario: Correction edits the declaration
- **WHEN** the correction edits `.osgk/integration-check.yaml`
- **THEN** Review records an unresolved finding with the exact difference unless the owner's approval is recorded, and Change Complete does not resume

#### Scenario: Tree match
- **WHEN** Review examines the correction
- **THEN** it confirms Execute recorded a passing check whose tree matches the correction apart from the archived `evidence.md`

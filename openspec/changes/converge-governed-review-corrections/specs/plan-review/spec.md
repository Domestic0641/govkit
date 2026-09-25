## MODIFIED Requirements

### Requirement: Plan Review owns every complete-plan mutation gate

Plan Review SHALL automatically receive the first complete plan from Change
Initiate and every later complete-plan mutation from Change Update. Presiding
Preflight SHALL independently apply and record the canonical complete-plan
readiness result before substantive assessment, rigor selection,
isolated-reviewer configuration, packet freeze, or dispatch. A failed result
SHALL block stability and isolated dispatch; an incomplete first plan SHALL
return to Change Initiate, while a defect introduced by a later Change Update
SHALL return through Change Update.

If an isolated reviewer nevertheless returns a missed eligibility defect, Plan
Review SHALL preserve the defect evidence and the fact that substantive Stage
1 coverage did not begin. It SHALL route an already authorized correction
through the current planning owner and repeat Preflight without presenting the
internal correction as an owner decision. A first-plan producer defect SHALL
return to Change Initiate; a defect introduced by a later Change Update SHALL
return through Change Update.

After that reconciliation, Plan Review SHALL establish the plan-specific
review baseline, calibrate proportional rigor, select isolated or bounded
Stage 1, complete both review stages, and return only a stable plan, exact
correction route, owner decision, or requalification.

Eligible human Feedback, Direction, comments, or a review request concerning a
complete plan SHALL be an explicit Plan Review entry and SHALL enter Stage 2
directly after Preflight preserves its source and authority.

For automatic entry, a plan with `new` coverage and every later plan classified
`effectively new` by replacement-level reframing, extensive interacting
modifications, or cumulative effects SHALL remain bounded when proportional
rigor is Verification and MAY use one context-isolated read-only Stage 1 only
when rigor is Focused, Deep, or Adversarial. Stage 2 SHALL own dispositions and
`plan-review.md`. A reliable later correction SHALL use bounded Stage 1. Human
entry SHALL follow the explicit human-entry rule and exception.

Plan Review SHALL keep planning and implementation read-only and SHALL allow at
most one isolated Stage 1 for the same target and review baseline in one
governed run. The isolated Stage 1 invocation SHALL be terminal after it
returns one labeled advisory packet and SHALL NOT be resumed or followed up.
The presiding main-agent context SHALL perform every bounded Plan Review
without dispatching a reviewer.

Before substantive review or another meaningful dependency fixes a checkpoint
as its baseline or result, the initial complete-plan mutation, Plan Review
record, every successive Change Update correction, bounded recheck, and
permitted follow-up for the same plan SHALL share one governed run and one
unpublished working commit when every amendment-safety predicate passes. Plan
Review SHALL NOT finalize an intermediate commit merely to route an authorized
correction to Change Update. Mere narration of a provisional hash SHALL NOT by
itself create reliance. Once substantive review uses the identity as its
baseline or result, or another meaningful reliance boundary is crossed, the
workflows SHALL preserve that checkpoint regardless of whether it remains
unpublished, dependency-free `HEAD`. The current coherent authorized
correction batch SHALL use one explicitly linked successor. That successor MAY
be amended while it remains provisional and every amendment-safety predicate
passes. If the successor later becomes meaningfully relied upon, the workflows
SHALL preserve it; a later independently authorized coherent batch MAY use the
next linked successor. Successor mechanics SHALL NOT grant correction or
lifecycle authority, create one commit per finding, or turn an unresolved
non-reliance safety failure into automatic permission for another commit.
Plan Review SHALL record execution permission and same-session continuation
policy separately and SHALL NOT infer either from plan stability. When
reconciliation finds repeated scenario names, it SHALL compare those blocks
and require the final accepted result to retain the reviewed occurrence of
each repeated scenario exactly once. It SHALL reject unresolved repeated names
even when strict schema validation passes, except when the current OpenSpec
runtime demonstrably requires temporary pre-archive multiplicity and the
stable plan contains one exact Completion-owned post-synchronization
normalization with direct final-inventory proof.


Corrected-plan stability SHALL require closure across materially affected authoritative owners, not only edited-file coherence. Same-context Review-to-Update continuation alone SHALL NOT demand an intermediate durable commit; Update-to-Review SHALL commit the corrected target.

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

Plan Review Stage 1 SHALL compare every roadmap-linked complete plan with the
roadmap layer and identify current misalignment, uncertainty, or defects while
treating the initiated OpenSpec change as canonical for change-layer detail.
Initiate SHALL supply the first plan and trace without disposition; Update SHALL
apply only a Stage-2-qualified correction packet and return the complete plan
without independent roadmap assessment. For every Stage 1 issue, Stage 2 SHALL
assess the proposed response's complete impact, including roadmap impact,
classify the response, and present the owner with Roadmap Develop `now` or
`defer/skip` when warranted. A recorded deferral MAY yield standalone
stability only when the plan claims no current roadmap fit and applies no
roadmap lifecycle effect.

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

### Requirement: Plan Review owns correction disposition

Stage 1 SHALL inspect the scoped plan and primary evidence; challenge
assumptions, alternatives, risks, and affected claims; and return only material
workflow findings and limitations with stable labels. Human Feedback or
qualified Direction about an eligible complete plan SHALL enter Stage 2
directly with its source and authority class preserved. Stage 2 SHALL apply the
complete shared impact-assessment method, record the governing response and
disposition, produce the exact affected-surface set, and determine authority
and lifecycle route.

Plan Review MAY route a bounded Change Update automatically when existing
qualified planning authority covers the exact correction and no consequential
choice remains. Otherwise it SHALL stop for authority, human judgment, or
requalification. Findings SHALL NOT grant authority and Plan Review SHALL NOT
mutate planning artifacts.


The exact correction packet SHALL state changed and preserved protected meaning, the smallest materially affected owner set and each owner’s correction or no-change result, invalidated and preserved proof, direct contradictions, and minimum-sufficiency consequences.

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

### Requirement: Plan Review preserves the governed lineage and relied-upon baseline

Presiding Plan Review SHALL retain mutation in the exact plan checkpoint's canonical branch and unique registered worktree. A qualified Paseo-bound source session outside that workspace SHALL first use the shared governed-work transfer route and SHALL NOT create or adopt a generic Git worktree merely to satisfy mutation placement. When eligible, it SHALL provision or reuse the exact Paseo workspace, return the workspace action and complete receiving-agent continuation together, and stop. The owner-started destination then verifies generic Git placement, process cwd, same-branch ambiguity, active operations, actual startup cwd and canonical `PASEO_AGENT_CWD` before review-record mutation. For native non-Paseo operation it SHALL preserve ordinary generic placement without requiring Paseo installation, daemon, provider, model, version, inventory, workspace, agent identifier, or startup-cwd evidence. Its review baseline and result SHALL become immutable reliance boundaries. Corrections SHALL stay on the same branch through Change Update, use a linked successor, and repeat only invalidated review checks. Plan Review SHALL NOT create a reviewer branch or durable reviewer workspace, duplicate the canonical workspace, automatically attach an occupied foreign checkout, launch a provider or replacement agent, or accept command-specific cwd as session placement. An internal isolated Stage 1 reviewer SHALL consume the exact frozen contained packet through the sanctioned harness mechanism without creating a durable reviewer checkout. A genuinely cross-machine or owner-operated external reviewer SHALL inspect the exact verified published checkpoint when that route requires remote access.


The substantively reviewed baseline SHALL remain immutable. Same-context correction routing alone SHALL NOT require a durable handoff; external transfer SHALL verify an exact accessible checkpoint. The corrected target SHALL be committed before substantive re-review; a terminal record successor MAY remain necessary.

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

### Requirement: Plan Review can consume external substantive plan review

Under the External Advisory route, Plan Review SHALL allow the selected
external advisory agent to inspect the exact plan checkpoint and perform eligible
read-only Stage 1 work, including owner-objective and roadmap alignment,
completeness, architecture, a credible simpler complete alternative,
evidence and testing proportionality, outcome preservation, documentation and
usability, findings, and limitations. The Plan Review skill SHALL state this
local eligibility and its retained responsibilities, then link to the shared
standard without copying it.

the presiding governed agent SHALL retain current Preflight applicability, local evidence unavailable
externally, Stage 2 disposition and routing, review records, checkpointing, and
plan-stability decisions. It SHALL NOT repeat an applicable external Stage 1
merely to reproduce the same findings.

Supported material external findings SHALL be correction-ready when
proportionate to the defect and inspectable evidence. They SHALL identify the
defect, reason, and affected correction surface. As applicable to the finding,
they SHALL also identify affected planning artifacts, requirements, scenarios,
or tasks; intended correction meaning or useful replacement shape; valid
content to preserve; host-local facts still requiring verification;
invalidated or preserved evidence; and the likely correction route. They SHALL
NOT require irrelevant categories or claim Stage 2 authority.

When inspectable evidence supports it, external Plan Review SHALL precompute correction meaning for affected proposal, design, requirement, scenario, task, evidence, and documentation surfaces, naming valid content to preserve and exact local checks. Stage 2 retains disposition, and accepted correction realization SHALL be prior work for Change Update unless explicitly changed.

An external Plan Review Stage 1 response SHALL present a plain-language, scan-first `# Executive Summary` before its complete correction-ready `# External Governed Work Packet`. It SHALL begin with the overall assessment and then summarize each material finding in concise point form, including the finding, what it means, why it matters, likely correction, and risks or practical implications. It SHALL identify valid plan content, material uncertainty and local checks, and the next governed step succinctly without duplicating the detailed packet or claiming Stage 2 authority.

Plan Review SHALL inspect whether accepted advisory or review realization survives at execution fidelity. It SHALL block vague advisory-derived tasks, inaccessible or remote-only realization, missing substantial-draft locators, lost Stage 2 task edits, omitted proof obligations, and execution that requires consequential redesign. Finding-label coverage alone SHALL NOT establish realization fidelity.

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

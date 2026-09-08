## MODIFIED Requirements

### Requirement: Effective documentation system
The documentation standard SHALL organize its complete contract in this order:
decide what documentation is required, why, for whom, and where it belongs;
define the requirements that durable documentation must satisfy; then define
how governed work plans, produces, rewrites, corrects, and verifies it.
Governance SHALL remain the complete owner of universal clear communication.
Documentation SHALL reference that rule and define only its durable-document
consequences and additional documentation-specific requirements.

Documentation requirements SHALL cover completeness, factual accuracy,
currency, reader and audience effectiveness, progressive disclosure,
organization, navigation, useful links, canonical ownership, justified local
consumer information, avoidance of unnecessary duplication, proportionality,
and preservation of necessary technical meaning. Reusable rules SHALL have one
canonical owner. Consumers SHALL state only their needed local instruction and
link, while retaining any safety, permission, prerequisite, scope, timing,
recovery, stop, navigation, or orientation needed before following the link.

Procedures for any audience SHALL identify followable actions, decisions,
criteria, outcomes, next routes, and stops in the order readers need them.
Agent or stateful procedures SHALL additionally identify authoritative sources
for decision-bearing state, source precedence, reconstruction or
requalification, and behavior for missing, conflicting, or stale state when
those facts cannot safely be inferred.

Every workflow that creates or materially revises documentation covered by the
prospective documentation contract SHALL identify the material writing targets
and apply the shared same-context rewrite to the actual authorized text before
first presenting the document as ready for use, decision, review, handoff, or
acceptance. The operation SHALL be proportional to the targets and SHALL still
make a genuine rewrite attempt when a passage remains substantially unchanged
to preserve necessary precision. Size or complexity SHALL NOT determine whether
the operation occurs. Documentation assessment SHALL apply all relevant
requirements directly and SHALL NOT require a separate lens taxonomy, isolated
reader, or automated score. Independent lifecycle review SHALL verify delivered
writing and evidence without becoming the producer rewrite.

Change Initiate and Change Update SHALL apply the same-context rewrite when
substantially writing or revising planning artifacts. Planning's canonical
owner-readable contract SHALL define the practical outcome, boundaries,
authority, risk, acceptance, decision, protected meaning, and correction route
that a planning owner must understand. Documentation SHALL supply the general
durable-document requirements without maintaining a second planning-specific
contract. Meaning-preserving wording and organization corrections may be made
directly; possible protected-meaning changes SHALL follow the existing
confirmation, correction, and Plan Review route. Completing the rewrite SHALL NOT by itself authorize a planning write or establish review success.

Planning, assessment, execution, and review SHALL inspect the smallest complete
related-document set. Documentation SHALL split and link by distinct audience,
task, responsibility, independently useful detail, or lost cohesion rather
than a universal size quota. Progressive disclosure SHALL orient first and
defer focused detail without hiding required action or constraints. The
related-document method SHALL cover the complete explanation, human and agent
entry points, guides, references, inbound and outbound links, and intentional
summaries or synchronized copies.

#### Scenario: Instruction begins with internal procedure
- **WHEN** guidance describes internal artifacts or phases before the reader's outcome
- **THEN** it applies Governance's clear-communication rule and the applicable Documentation structure requirements before presenting the procedure

#### Scenario: Necessary term is unfamiliar
- **WHEN** guidance must distinguish a kit consumer from kit source maintenance
- **THEN** it makes the distinction understandable at first use and links to the full rule

#### Scenario: Shared rule is referenced from a consumer
- **WHEN** more than one surface needs the same rule
- **THEN** documentation review identifies one complete canonical owner, keeps only the local action and reference in consumers, and retains any constraint needed before action

#### Scenario: Link promises focused guidance
- **WHEN** an evaluated passage links to a supplied destination
- **THEN** the link states what the destination provides and the destination contains the promised information

#### Scenario: Covered document is first presented
- **WHEN** a workflow creates or materially revises a document covered by the prospective documentation contract
- **THEN** the producing workflow applies and completes the same-context rewrite before first presenting the document as ready for use, decision, review, handoff, or acceptance

#### Scenario: Small covered document receives the smallest useful check
- **WHEN** a new or materially revised covered durable document is short and already clear
- **THEN** the producer performs a genuine proportional rewrite attempt without adding a ceremonial task

#### Scenario: Later reading cannot substitute for the producer check
- **WHEN** a covered document could receive owner feedback or lifecycle review after its first presentation
- **THEN** the producing workflow still completes the same-context rewrite before first presentation and treats later review or feedback as separate evidence

#### Scenario: Execution materially rewrites documentation
- **WHEN** execution creates or materially revises durable documentation
- **THEN** it declares the affected writing targets, applies the same-context rewrite to the authorized files, and reconciles completion before stabilization

#### Scenario: Rewrite would change governed intent
- **WHEN** simplifying a passage could alter protected meaning, authority, permission, condition, exception, uncertainty, or a required stop
- **THEN** the producer flags the issue and routes it through the owning workflow instead of guessing or applying the possible meaning change

#### Scenario: Writing quality is reviewed
- **WHEN** a workflow produces substantial new or materially revised documentation
- **THEN** the producer applies the same-context rewrite to the declared targets before stabilization and later review evaluates the resulting actual text independently

#### Scenario: Standalone assessment reader comments on documentation
- **WHEN** `manage-documentation` assesses existing documentation without producing a material revision
- **THEN** it applies the documentation requirements directly and reports findings without dispatching a Fresh Reader or claiming producer-rewrite evidence

#### Scenario: Reader recommendation changes governed intent
- **WHEN** a documentation assessment recommends wording that could change governed intent
- **THEN** the recommendation is routed through the owning governed workflow and its authority controls before any edit

#### Scenario: Protected planning artifacts receive editorial correction
- **WHEN** Change Initiate or Change Update substantially writes or revises planning artifacts
- **THEN** it applies same-context rewrite and Planning's owner-readable contract, preserves protected meaning, and routes any possible meaning change through existing confirmation and Plan Review controls

#### Scenario: Entry point would copy the full guide
- **WHEN** an entry point needs to route readers to detailed guidance
- **THEN** it keeps essential orientation and pre-action constraints locally and links without copying the complete guide

#### Scenario: One document has lost cohesion
- **WHEN** distinct audiences and tasks make one combined document difficult to navigate
- **THEN** documentation work splits and links it by reader need rather than line count

## MODIFIED Requirements

### Requirement: Focused standalone documentation action
`manage-documentation` SHALL improve the completeness, accuracy, organization,
and effectiveness of project documentation without starting a change
lifecycle. It SHALL support one document, one topic or feature across related
documents, one bounded documentation area, or a named whole-repository
assessment. Every invocation SHALL begin with read-only discovery, assessment,
and recommendation. For every substantial assessment, the governing agent
SHALL apply all relevant Documentation requirements and the canonical
production/evaluation process to the smallest complete related-document set.
It SHALL use the producer result to decide whether independent reading is
necessary, run one selected Fresh Reader or record a skip, and disposition
findings through the governing workflow.

The skill SHALL dispatch one context-isolated Fresh Reader only when the stable
packet contains materially new or rewritten owner guidance, route- or
permission-heavy agent instructions, a bounded journey through supplied
passages and links whose navigation is itself the comprehension risk, or
unresolved high-risk density. When selected, the reader SHALL run after the
packet is stable and before the recommendation report. Comment disposition,
recommendation and pathway, and exact owner approval when implementation is
selected SHALL follow. Approved prompt-driven implementation then proceeds
through validation and checkpoint without a second reader call unless a
material-change rerun condition is met.

An explicit owner constraint MAY narrow the applicable requirements. A
narrowed assessment SHALL still report a material safety, permission, or
factual defect as outside scope. Stopping after assessment and recommendation
SHALL remain the normal read-only outcome. For every document or skill claimed
as deeply reviewed, the assessment SHALL record either an actionable finding
or a concise passage-specific pass observation naming the intended reader,
purpose, actor, action, next step, terminology, and relevant document
relationship. Generic quality labels SHALL NOT substitute for observations on
actual passages.

When a Fresh Reader is selected, its restricted packet SHALL contain only the
intended audience and task, risk-specific questions, stable passages and
directly necessary links, explicit scope constraints, and references to
applicable requirements plus reader-specific criteria. The governing agent
SHALL evaluate every comment against the passages, standards, project facts,
and owner scope. A finding is material only when it identifies an observable
comprehension failure or violated requirement. If the reader is unavailable,
the governing agent SHALL record the skipped check and limitation without
substituting another same-context reread as Fresh Reader evidence.

The reader SHALL remain advisory. The governing agent SHALL reject or properly
route any recommendation that would change approved intent, requirements,
behavior, permission, architecture, workflow, or another governed boundary.
Architecture, ownership, hierarchy, routing, and governed meaning remain with
the governing context.

The recommendation report SHALL identify each deficiency's evidence,
applicable standard, consequence, exact improvement, affected relationships,
and proof; group work into the smallest coherent batches; and identify exact
scope, dependencies, safe sequence, and one implementation pathway. It SHALL
remain the complete proposed change set and be presented once for owner
selection. The owner may select any independent batch or none. Bounded
behavior-preserving documentation may proceed prompt-driven; behavior,
workflow, permission, architecture, accepted-decision, taxonomy, or migration
changes SHALL route to their lifecycle owner. Without approval, no mutation or
checkpoint is allowed unless the owner separately approves a durable report.

A selected prompt-driven batch SHALL declare `Phase: None`, change only its
approved scope, and use explicit-path checkpointing. A governed batch SHALL be
handed to its lifecycle owner with recorded scope and dependencies unchanged;
independent prompt-driven batches remain independently selectable, and Change
Update SHALL NOT become a general documentation implementation route.

Before approved prompt-driven writing, focused checks SHALL be derived from
the deficiency proof, standards, project checks, and evidence dependencies.
After writing, the governing agent SHALL re-read and validate the result. A
Fresh Reader SHALL repeat only after a material change to the reader task,
routing or authority, safety or stops, document relationships, or a
substantial passage. The record SHALL state each dispatch and rerun reason,
elapsed effort when available, accepted and rejected findings, overlap with
other review, resulting action, final result, and limitations.

The skill SHALL inspect relevant project-owned skills and linked material,
leave installed kit-owned skills unchanged in consumer projects, and route
substantive workflow or governance changes to their owner. It SHALL NOT become
a lifecycle router; edit implementation, accepted specifications, OpenSpec
changes, evidence, or roadmaps; or perform a project-wide redesign outside the
qualified lifecycle route. No assessment scope grants edit authority. A
whole-repository assessment differs only in declared targets, exclusions,
depth, limitations, and passage-specific coverage; it SHALL NOT silently
become a redesign or wholesale migration.

#### Scenario: Owner requests a project map
- **WHEN** discovery finds that a project's real locations or publication rules warrant a local map
- **THEN** the skill proposes the map and related entry-point changes and waits for exact approval before editing

#### Scenario: Owner requests a focused sweep
- **WHEN** the owner names one bounded documentation area
- **THEN** the skill applies all relevant Documentation requirements, performs the producer evaluation, reports exact batches and pathways once, and follows only selected batches

#### Scenario: Recommendations use mixed pathways
- **WHEN** one assessment produces independent prompt-driven and governed batches
- **THEN** each selected batch follows its recorded pathway and only inseparable dependencies enter the lifecycle route

#### Scenario: Owner requests a read-only audit
- **WHEN** the owner requests assessment without changes
- **THEN** the skill reports findings, recommendations, and pathways without editing or checkpointing

#### Scenario: Owner limits the assessment
- **WHEN** the owner requests clarity-only assessment and forbids reorganization
- **THEN** reader-effectiveness requirements control recommendations and material out-of-scope safety, permission, or factual defects are reported without expansion

#### Scenario: Owner requests a whole-repository assessment
- **WHEN** the owner requests a whole-repository assessment
- **THEN** the skill declares coverage and limitations, reconciles counts, applies all relevant requirements and the producer evaluation, records passage-specific observations, and grants no edit authority

#### Scenario: Conditional standalone reader dispatches
- **WHEN** a stable substantial-assessment packet contains a qualifying Fresh Reader trigger after producer evaluation
- **THEN** one context-isolated read-only Fresh Reader answers risk-specific comprehension questions against the restricted packet before recommendations and its material comments are dispositioned

#### Scenario: Substantial standalone assessment needs an independent reader
- **WHEN** `manage-documentation` substantially assesses one or more documents and the stable packet meets a qualifying Fresh Reader trigger after producer evaluation
- **THEN** one context-isolated read-only Fresh Reader examines the restricted packet before the recommendation report and the governing agent incorporates only material useful comments

#### Scenario: Conditional standalone reader does not dispatch
- **WHEN** producer evaluation resolves ordinary writing defects and no qualifying trigger or unresolved high-risk density remains
- **THEN** the assessment records the no-dispatch rationale and proceeds without a Fresh Reader

#### Scenario: Selected independent reader is unavailable
- **WHEN** a qualifying trigger remains but the selected isolated reader cannot run
- **THEN** the governing agent records the skipped independent check and limitation without substituting another same-context reread as fresh evidence

#### Scenario: Material change requires one rerun
- **WHEN** a completed reader check is followed by a material change to the reader task, authority or routing, safety or stops, document relationships, or a substantial passage
- **THEN** the governing agent runs one new check against the restabilized packet and records the reason

#### Scenario: Minor edit does not require a rerun
- **WHEN** changes after the reader check do not alter any material rerun surface
- **THEN** the governing agent validates them in context without dispatching another reader

#### Scenario: Finding belongs to a governed artifact
- **WHEN** correction requires implementation, a plan, an accepted specification, an active change, or roadmap mutation
- **THEN** the skill leaves that surface unchanged and identifies its lifecycle owner

#### Scenario: Consumer sweep reaches installed kit files
- **WHEN** a consumer assessment identifies desired edits to installed kit content
- **THEN** it excludes kit-owned paths and routes source maintenance while leaving unrelated project-owned work eligible

#### Scenario: Documentation-system change is unbounded
- **WHEN** recommendations require project-wide taxonomy redesign or wholesale migration
- **THEN** the skill stops before editing and reports the owning route, scope, and risks

#### Scenario: Documentation assessment includes an agent skill
- **WHEN** a project-owned skill is relevant or may be inaccurate
- **THEN** the skill inspects linked material, proposes behavior-preserving edits only, and routes substantive workflow or permission changes

#### Scenario: Standalone edit is mechanical
- **WHEN** approved standalone work only corrects a typo or unambiguous link
- **THEN** the governing agent performs the normal self-check without dispatching a Fresh Reader

### Requirement: Comprehension evidence remains proportional and honest

When the owner later demonstrates that the same presented passage was materially difficult to understand, an earlier usability or effectiveness claim for that passage SHALL no longer be treated as valid evidence and the input SHALL enter the owning assessment and correction route. The narrower fact that a same-context rewrite occurred MAY remain valid, but SHALL NOT prove usability or Human Acceptance.

Assessment and evidence invalidation require no inferred mutation authority. Wording correction and repetition of affected evidence SHALL occur only after existing authority checks qualify those actions. This counterevidence SHALL NOT automatically invalidate correct routing, technical correctness, behavior, architecture, unrelated passages, or other unaffected evidence, and a stylistic preference without practical comprehension impact SHALL NOT count as failure.

#### Scenario: Conditional reader tests practical comprehension
- **WHEN** historical evidence records a conditional Fresh Reader result
- **THEN** the record remains honest historical evidence but supplies no active dispatch or current usability authority

#### Scenario: Substantial response does not require a reader by default
- **WHEN** a workflow produces or assesses substantial writing
- **THEN** it applies the current same-context rewrite or assessment contract without dispatching a Fresh Reader

#### Scenario: Later owner evidence contradicts an earlier pass
- **WHEN** the owner shows that the same presented passage was materially difficult to understand in practice
- **THEN** the workflow invalidates that passage's earlier usability claim and routes correction through existing authority checks before changing wording or repeating only evidence affected by an authorized correction

#### Scenario: Comprehension feedback grants assessment only
- **WHEN** the owner's comprehension observation is Feedback rather than qualified correction Direction
- **THEN** the workflow assesses the counterevidence and preserves the invalidated usability claim without mutating the passage until the existing route supplies exact correction authority

#### Scenario: Owner expresses a stylistic preference
- **WHEN** the owner prefers another style but could understand the practical meaning and consequential distinctions
- **THEN** the preference does not by itself invalidate the earlier comprehension evidence

## REMOVED Requirements

### Requirement: Fresh readers use the shared isolated-agent profile interface
**Reason**: Fresh Reader is retired from active writing control.

**Migration**: Preserve lifecycle Stage 1 configuration separately and use same-context rewrite for qualifying production work.

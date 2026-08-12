## MODIFIED Requirements

### Requirement: Focused standalone documentation action
`manage-documentation` SHALL improve the completeness, accuracy, organization,
and effectiveness of project documentation without starting a change
lifecycle. It SHALL support one document, one topic or feature across related
documents, one bounded documentation area, or a named whole-repository
assessment. Every invocation SHALL begin with read-only discovery, assessment,
and recommendation. For every substantial assessment, including a
whole-repository sweep, the governing agent SHALL first apply the three lenses
and a same-context editorial pass. It SHALL dispatch one context-isolated
Fresh Reader only when the stable documentation packet contains materially new
or rewritten owner guidance, route- or permission-heavy agent instructions,
cross-document navigation, or unresolved high-risk density. When selected, the
reader SHALL run after the packet is stable and before the recommendation
report. Comment disposition, recommendation and pathway, and exact owner
approval when implementation is selected SHALL follow. Approved prompt-driven
implementation then proceeds through validation and checkpoint without a
second reader call unless a material-change rerun condition is met.

Assessment SHALL apply all three lenses together unless an explicit owner
constraint narrows them: completeness and correctness; writing quality and
audience effectiveness; and organization and document relationships. The
standard SHALL link each lens to its owning guidance. A narrowed assessment
SHALL still report a material safety, permission, or factual defect as outside
scope.

Stopping after assessment and recommendation SHALL remain the normal read-only
outcome, not a separate mode. The assessment SHALL retain passage-specific
observations for every document or skill claimed as deeply reviewed and SHALL
NOT substitute generic writing qualities for observations on actual passages.

For every document or skill claimed as deeply reviewed, the assessment SHALL
record either an actionable writing finding or a concise passage-specific pass
observation naming the intended reader, purpose, actor, action, next step,
terminology, and relevant document relationship. A generic list of writing
qualities SHALL NOT establish that the lens was applied. The same-context
editorial pass SHALL address observable clarity and organization defects using
the governing context before isolated reading is considered.

When a Fresh Reader is selected, its restricted packet SHALL contain only the
intended audience and task, actual stable passages and directly necessary
links, explicit scope constraints, and the editorial rubric. The governing
agent SHALL evaluate every comment against the passages, standards, project
facts, and owner scope. A finding is material only when it identifies an
observable comprehension failure or violated writing rule. If an isolated
reader is unavailable, the governing agent MAY use the labeled simulated-reader
fallback and SHALL record its limitation.

The reader SHALL remain advisory. The governing agent SHALL reject or properly
route any recommendation that would change approved intent, requirements,
behavior, permission, architecture, workflow, or another governed boundary.
Architecture, ownership, hierarchy, routing, and governed meaning remain with
the governing context.

The recommendation report SHALL identify each deficiency's evidence,
applicable standard, consequence, exact improvement, affected relationships,
and proof; group work into the smallest coherent batches; and identify exact
scope, dependencies, safe sequence, and one implementation pathway. It SHALL
remain the complete proposed change set, preserve deficiency proof, and need
not expose execution-facing validation. It SHALL be presented once for owner
selection. The owner may select any independent batch or none. Bounded behavior-preserving
documentation may proceed prompt-driven; behavior, workflow, permission,
architecture, accepted-decision, taxonomy, or migration changes SHALL route to
their lifecycle owner. Without approval, no mutation or checkpoint is allowed
unless the owner separately approves a durable report.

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
- **THEN** the skill applies all three lenses unless narrowed, performs the same-context editorial pass, reports exact batches and pathways once, and follows only selected batches

#### Scenario: Recommendations use mixed pathways
- **WHEN** one assessment produces independent prompt-driven and governed batches
- **THEN** each selected batch follows its recorded pathway and only inseparable dependencies enter the lifecycle route

#### Scenario: Owner requests a read-only audit
- **WHEN** the owner requests assessment without changes
- **THEN** the skill reports findings, recommendations, and pathways without editing or checkpointing

#### Scenario: Owner limits the assessment
- **WHEN** the owner requests clarity-only assessment and forbids reorganization
- **THEN** writing quality controls recommendations and material out-of-scope safety, permission, or factual defects are reported without expansion

#### Scenario: Owner requests a whole-repository assessment
- **WHEN** the owner requests a whole-repository assessment
- **THEN** the skill declares coverage and limitations, reconciles counts, applies all lenses and the editorial pass, records passage-specific observations, and grants no edit authority

#### Scenario: Conditional standalone reader dispatches
- **WHEN** a stable substantial-assessment packet contains a qualifying trigger after the editorial pass
- **THEN** one context-isolated read-only Fresh Reader examines the restricted packet before recommendations and its material comments are dispositioned

#### Scenario: Substantial standalone assessment needs an independent reader
- **WHEN** `manage-documentation` substantially assesses one or more documents and the stable packet meets a qualifying Fresh Reader trigger after the same-context editorial pass
- **THEN** one context-isolated read-only Fresh Reader examines the restricted packet before the recommendation report and the governing agent incorporates only material useful comments

#### Scenario: Conditional standalone reader does not dispatch
- **WHEN** the editorial pass resolves ordinary writing defects and no qualifying trigger or unresolved high-risk density remains
- **THEN** the assessment records the no-dispatch rationale and proceeds without a Fresh Reader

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

### Requirement: Effective documentation system
The documentation standard SHALL separately govern documentation authority,
lasting knowledge, audience and purpose, completeness and currency, placement,
progressive disclosure, document relationships, effective writing, and
unnecessary repetition. Documentation SHALL lead with the reader's goal, use
ordinary direct language, define necessary terms, avoid compressed or
ambiguous prose, provide examples where rules can be misread, and state
approval, permission, prerequisite, safety, scope, and stop boundaries at the
point of action.

Documentation SHALL name the actor, action, object, and next step directly;
avoid unexplained jargon, unnecessary technical terms, coined compounds, long
noun chains, and ambiguous references; put purpose and essential constraints
before support detail; and use headings and examples that help the intended
audience act safely.

Reusable rules SHALL have one canonical owner. Other surfaces SHALL state only
the needed local instruction and link to it. Every substantial documentation
assessment and every execution that adds or materially rewrites documentation
SHALL receive a same-context editorial pass. A separate Fresh Reader SHALL be
conditional on materially new or rewritten owner guidance, route- or
permission-heavy agent instructions, cross-document navigation, or unresolved
high-risk density. Independent review SHALL verify delivered writing and its
evidence without delegating another reader. Automated scores SHALL NOT replace
reader judgment.

Planning, assessment, execution, and review SHALL use the related-document
method. Documentation SHALL split and link by distinct audience, task,
responsibility, independently useful detail, or lost cohesion rather than a
universal size quota.

Progressive discovery SHALL help people find knowledge efficiently and agents
load the smallest relevant set. Progressive disclosure SHALL orient first and
defer focused detail without hiding required action, safety, permission,
prerequisite, scope, or stop rules. The related-document method SHALL cover the
complete explanation, human and agent entry points, guides, references, inbound
and outbound links, and intentional summaries or synchronized copies.

A selected Fresh Reader SHALL receive the intended audience, reader task,
stable actual passage and necessary links, explicit scope constraints, and the
shared editorial rubric, excluding planning and implementation rationale,
evidence, and unrelated context. Its observations are limited to visible
signals: orientation and constraints before detail, required rules not hidden
behind links, descriptive link text, and supplied destinations containing what
their links promise. Repository discoverability, inbound links, canonical ownership,
hierarchy, facts outside the packet, and governed meaning remain the governing
agent's responsibility.

The documentation standard SHALL own the rubric, packet, dispatch triggers,
material rerun criteria, advisory boundary, fallback, limitations, and generic
evidence fields. It SHALL NOT prescribe a model. Standalone assessment and
execution SHALL own exact stable-packet timing, comment disposition, correction
handling, and evidence location. The shared profile interface SHALL continue
to select the configured Fresh Reader when dispatch occurs, preferring the
fastest, lowest-cost suitable profile under its own mapping and routing
consequential uncertainty rather than escalating the reader into lifecycle
review.

#### Scenario: Instruction begins with internal procedure
- **WHEN** guidance describes internal artifacts or phases before the reader's outcome
- **THEN** it is rewritten to lead with the outcome and moves procedure to the point of need

#### Scenario: Necessary term is unfamiliar
- **WHEN** guidance must distinguish a kit consumer from kit source maintenance
- **THEN** it explains the distinction in ordinary language at first use and links to the full rule

#### Scenario: Writing quality is reviewed
- **WHEN** execution adds or materially rewrites documentation instructions
- **THEN** it performs a same-context editorial pass and dispatches one Fresh Reader after stabilization only if a qualifying trigger remains

#### Scenario: Standalone assessment reader comments on documentation
- **WHEN** a conditionally dispatched Fresh Reader reports a comprehension or editorial problem during a substantial `manage-documentation` assessment
- **THEN** the governing agent assesses the comment against the passage, writing rules, project facts, and owner scope and incorporates it only when it demonstrates a material comprehension failure or violated rule

#### Scenario: Reader recommendation changes governed intent
- **WHEN** a reader recommends changing a requirement, permission, workflow, behavior, architecture, or other governed boundary
- **THEN** the governing agent rejects it as editorial or routes it through the owning correction and approval workflow

#### Scenario: Entry point would copy the full guide
- **WHEN** an entry point needs to route readers to detailed guidance
- **THEN** it keeps essential orientation and pre-action constraints locally and links without copying the complete guide

#### Scenario: One document has lost cohesion
- **WHEN** distinct audiences and tasks make one combined document difficult to navigate
- **THEN** documentation work splits and links it by reader need rather than line count

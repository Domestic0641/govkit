## ADDED Requirements

### Requirement: Prospective documentation is understandable to its intended reader

Every new or materially revised durable document SHALL let its intended reader
understand the practical purpose, relevant result, important boundaries, and
next action or decision without requiring undisclosed author context. This
contract SHALL apply to project and Kit documentation, agent instructions,
OpenSpec records, roadmaps, findings, and evidence records.

The contract SHALL be applied proportionately. Necessary technical language
SHALL remain permitted when it is defined and connected to the reader's task or
decision. The contract SHALL NOT require an automatic audit or rewrite of
unaffected existing documentation, a fixed template or vocabulary, a
readability score, a banned-word list, automatic prose rewriting, or a
mandatory isolated reader.

#### Scenario: A durable document is added or materially revised
- **WHEN** governed or documentation work creates a durable document or materially revises its meaning, organization, or reader guidance
- **THEN** the owning workflow applies the existing effective-documentation writing method so the intended reader can understand its purpose, material meaning, boundaries, and next action or decision

#### Scenario: Existing documentation is outside the changed neighborhood
- **WHEN** an existing document is not created, materially revised, or directly affected by the current work and no observed defect makes it part of the required result
- **THEN** the prospective contract does not require that document to be audited or rewritten

#### Scenario: Agent instructions are technically executable but opaque
- **WHEN** a new or materially revised agent instruction contains every operational field and route but hides its purpose, decision, or practical consequence behind unexplained internal language
- **THEN** the instruction is not complete until it becomes understandable to its intended human maintainer and agent reader while preserving the operational contract

#### Scenario: Technical precision is necessary
- **WHEN** a document uses necessary technical terms that are defined where needed and connected to the reader's task or decision
- **THEN** it satisfies the contract without replacing those terms merely to simplify vocabulary

## MODIFIED Requirements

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
the needed local instruction and link to it, while repeating any pre-action
safety, permission, prerequisite, scope, or stop constraint needed at that
surface. Writing review SHALL check whether the owner is clear, complete rules
are unnecessarily duplicated, summaries conflict, or references omit the local
action or constraint. Documentation SHALL organize instructions in the order
readers need them and keep each decision with its criteria, action, and outcome.
Link text SHALL state what its destination provides. When the destination is
part of the evaluated packet, it SHALL contain the information the link
promises.

Every substantial documentation assessment and every workflow that creates or
materially revises documentation covered by the prospective documentation
contract SHALL apply the same-context editorial pass before the producing
workflow first presents the document as ready for use, decision, review,
handoff, or acceptance. A separate Fresh Reader SHALL remain conditional on
materially new or rewritten owner guidance, route- or permission-heavy agent
instructions, a bounded journey through supplied passages and links whose
navigation is itself the comprehension risk, or unresolved high-risk density.
It SHALL be a later independent check and SHALL NOT replace or duplicate the
producer's same-context editorial pass. Independent review SHALL verify
delivered writing and its evidence without delegating another reader.
Automated scores SHALL NOT replace reader judgment.

Change Initiate and Change Update SHALL apply the same-context editorial step
when substantially writing or revising planning artifacts. They SHALL correct
wording and organization only while protected meaning remains unchanged. Any
possible change to protected meaning SHALL remain explicit and follow the
existing confirmation, correction, and Plan Review route. Applying this step
SHALL NOT by itself require or authorize Fresh Reader dispatch.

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
risk-specific comprehension questions, stable actual passage and necessary
links, explicit scope constraints, and references to applicable writing rules
plus reader-specific criteria, excluding planning and implementation rationale,
evidence, and unrelated context. Its observations are limited to visible
signals: orientation and constraints before detail, required rules not hidden
behind links, descriptive link text, and supplied destinations containing what
their links promise. Repository discoverability, inbound links, canonical ownership,
hierarchy, facts outside the packet, and governed meaning remain the governing
agent's responsibility.

The documentation standard SHALL own the writing-evaluation sequence, packet,
dispatch triggers, material rerun criteria, advisory boundary, skip behavior,
limitations, and generic evidence fields. It SHALL NOT prescribe a model.
Standalone assessment and execution SHALL own exact stable-packet timing,
comment disposition, correction handling, and evidence location. The shared
profile interface SHALL continue to select the configured Fresh Reader when
dispatch occurs, preferring the fastest, lowest-cost suitable profile under its
own mapping and routing consequential uncertainty rather than escalating the
reader into lifecycle review.

#### Scenario: Instruction begins with internal procedure
- **WHEN** guidance describes internal artifacts or phases before the reader's outcome
- **THEN** it is rewritten to lead with the outcome and moves procedure to the point of need

#### Scenario: Necessary term is unfamiliar
- **WHEN** guidance must distinguish a kit consumer from kit source maintenance
- **THEN** it explains the distinction in ordinary language at first use and links to the full rule

#### Scenario: Shared rule is referenced from a consumer
- **WHEN** more than one surface needs the same rule
- **THEN** writing review identifies one complete canonical owner, keeps only the local action and reference in consumers, and repeats any constraint needed before action

#### Scenario: Link promises focused guidance
- **WHEN** an evaluated passage links to a supplied destination
- **THEN** the link states what the destination provides and the destination contains the promised information

#### Scenario: Covered document is first presented
- **WHEN** a workflow creates or materially revises a document covered by the prospective documentation contract
- **THEN** the producing workflow applies and corrects the same-context writing evaluation before first presenting the document as ready for use, decision, review, handoff, or acceptance

#### Scenario: Later reading cannot substitute for the producer check
- **WHEN** a covered document could receive owner feedback, lifecycle review, or a conditional Fresh Reader after its first presentation
- **THEN** the producing workflow still completes the same-context editorial pass before first presentation and treats later independent reading as additional evidence rather than the writing method

#### Scenario: Protected planning artifacts receive editorial correction
- **WHEN** Change Initiate or Change Update substantially writes or revises planning artifacts
- **THEN** it applies the same-context editorial step, preserves protected meaning, and routes any possible meaning change through existing confirmation and Plan Review controls without automatically dispatching a Fresh Reader

#### Scenario: Writing quality is reviewed
- **WHEN** execution adds or materially rewrites documentation instructions
- **THEN** it evaluates and corrects the writing in context, uses that result to decide whether a qualifying trigger remains, and dispatches only with risk-specific comprehension questions after stabilization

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

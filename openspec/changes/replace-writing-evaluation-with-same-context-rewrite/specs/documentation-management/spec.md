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

## REMOVED Requirements

### Requirement: Comprehension evidence remains proportional and honest
**Reason**: The requirement defines Fresh Reader as conditional writing evidence. Repeated passes did not prevent the owner from needing the direct same-context rewrite now required.

**Migration**: Use the same-context rewrite and its target reconciliation before stabilization. Preserve Human Acceptance and lifecycle review as separate evidence.

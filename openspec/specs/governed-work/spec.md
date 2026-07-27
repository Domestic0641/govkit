## Purpose

Define durable authority, routing, evidence, and checkpoint expectations for governed work.

## Requirements

### Requirement: Proportionate change-local records
Governed actions SHALL keep authoritative proposal, specification, design, and
task state in the OpenSpec artifacts defined by the active schema. When
substantial research, findings, approvals, or evidence would obscure those
artifacts, an action MAY create plainly named, linked records such as
`research.md`, `findings.md`, `evidence.md`, or a small `evidence/` directory
under the change root.

`research.md` SHALL preserve significant sources, findings, applicability,
limitations, alternatives, and planning implications. Change-local records
SHALL be created only when warranted, SHALL remain visible and linked from an
authoritative artifact or handoff, and SHALL NOT become schema artifacts,
mandatory placeholders, transcript archives, hidden lifecycle state, or a
parallel task system. Later actions SHALL inspect relevant visible records in
addition to schema-reported artifacts.

#### Scenario: Detailed research would overload the design
- **WHEN** substantial research findings and background materially inform a change but would obscure its concise proposal or design
- **THEN** the action may preserve them in a linked change-local `research.md` and records their implications in the authoritative plan

#### Scenario: Concise context fits an existing artifact
- **WHEN** research, a finding, approval, or evidence can remain clear and maintainable in an existing artifact
- **THEN** the action records it there and creates no ceremonial support file

### Requirement: Explicit multi-phase approval
Planning-correction authority and execution authority SHALL remain distinct,
but the owner MAY grant them together through one exact declared sequence.
Execution or review MAY automatically invoke read-only `change-update`
qualification and proposal generation to consolidate exceptional execution
discoveries or review findings without entering a state-changing subordinate
Update workflow. That proposal step SHALL NOT edit planning or implementation
and SHALL NOT itself grant delivery authority.

A proposal spanning planning reconciliation and implementation or remediation
SHALL declare its disposition, name every affected surface and material
consequence, define validation and return behavior, and state whether it
retains an existing execution phase or authorizes a bounded transition. The
owner SHALL receive one consolidated approval request rather than being
required to invoke each internal workflow manually.

Approval SHALL authorize the complete declared sequence without another
routine handoff after planning reconciliation. The action SHALL continue until
the sequence completes or a canonical stop arises. It SHALL NOT infer
state-changing authority from automatic proposal generation, skill invocation,
repository state, or an unfinished phase; expand beyond the approved sequence;
treat remediation as independent review; or suppress a new decision when
planning validation, scope, risk, permissions, destructive or external
effects, or another material consequence changes.

#### Scenario: Material learning automatically produces a correction proposal
- **WHEN** an exceptional execution discovery or review finding may require planning changes
- **THEN** it may use Update's read-only qualification to produce one exact proposal without editing planning or requiring a separate Update command

#### Scenario: One approval covers planning and execution
- **WHEN** an exact proposal declares plan-and-execute disposition and the owner approves it
- **THEN** the action reconciles and validates planning and continues through the listed implementation and evidence without a redundant approval

#### Scenario: One approval covers planning and remediation
- **WHEN** an exact review proposal declares plan-and-remediate disposition and the owner approves it
- **THEN** the action reconciles planning, continues through bounded remediation and validation, and returns for independent review without a redundant approval

#### Scenario: Approval covers planning only
- **WHEN** the proposal declares plan-only disposition or the owner narrows approval to planning
- **THEN** the action stops after planning reconciliation and validation without editing implementation

#### Scenario: Combined sequence changes materially
- **WHEN** reconciliation reveals material scope, risk, validation, permission, destructive, or external-effect consequences outside the approved sequence
- **THEN** the action leaves the new consequence unapplied and returns for another owner decision

#### Scenario: Review approves correction and remediation
- **WHEN** review presents and receives approval for one exact plan-and-remediate sequence
- **THEN** the action transitions through bounded remediation and validation and returns for independent re-review without another owner approval between those steps

### Requirement: Documentation ownership routing
Before writing durable documentation, the action SHALL classify its subject,
audience, and owner. Reusable installed-kit governance, standards, human
guides, and blank templates SHALL remain under `.openspec-kit/`.
Repository- or consumer-specific setup, commands, architecture, conventions,
operations, and troubleshooting SHALL use the project-owned documentation map:
the root `README.md` for human orientation and links, and `/docs` for durable
project knowledge. Normative current behavior SHALL remain in
`openspec/specs/`; active and archived change records SHALL remain in
`openspec/changes/<change>/` and `openspec/changes/archive/`; active and
archived multi-change strategy and linked support documents SHALL remain in
`roadmaps/` and `roadmaps/archive/`.

The kit SHALL provide this default in
`.openspec-kit/standards/documentation-map.md`. A project MAY maintain
`docs/documentation-map.md` as a human-visible overlay when its documentation
has real additional complexity or diverges from the default. The overlay MAY
record actual audiences, canonical entry points, project-owned locations,
synchronization or publishing rules, validation, and significant gaps; it
SHALL NOT silently relocate kit-owned governance or lifecycle-owned OpenSpec
and roadmap records.

The default map SHALL guide placement without transferring ownership of the
project's root README, `/docs`, or overlay to the kit. Shared authoring and
ownership rules SHALL remain separate from the documentation map. When one
behavior affects both kit and project audiences, the action SHALL update each
canonical owner deliberately and link them rather than mixing ownership or
copying the same full rule.

#### Scenario: Reusable kit behavior is documented
- **WHEN** documentation explains governance or workflow behavior installed in every consumer
- **THEN** it is owned by the applicable `.openspec-kit/` surface and project documentation links to it when useful

#### Scenario: Project-specific behavior is documented
- **WHEN** documentation explains one project's commands, architecture, conventions, operations, or orientation
- **THEN** human orientation and links are routed to the root `README.md`, durable project knowledge is routed under `/docs`, and both remain project-owned

#### Scenario: Planning or strategy knowledge is documented
- **WHEN** durable content is a normative requirement, active change plan or evidence, or multi-change strategy
- **THEN** it is routed to the exact active or archive specification, OpenSpec change, or roadmap lifecycle surface rather than a generic kit or project guide

#### Scenario: Project defines another documentation map
- **WHEN** project-owned guidance explicitly defines a different canonical location for a documentation class
- **THEN** the action follows that local exception while preserving the kit-versus-project ownership and lifecycle distinctions

#### Scenario: Project documentation architecture grows
- **WHEN** a project's audiences, documentation entry points, local locations, synchronization, publishing, or validation materially exceed the default map
- **THEN** the project may maintain `docs/documentation-map.md` as its canonical human-visible overlay without generating an exhaustive file inventory

#### Scenario: One change serves both audiences
- **WHEN** a kit behavior change also changes how the current project uses or operates it
- **THEN** the action updates both canonical surfaces deliberately and links them without duplicating full policy prose

### Requirement: Phase-first operating-mode routing
Every response and action SHALL be attributable to one current governed state.
The kit SHALL define prompt-driven, change-driven, and roadmap-driven operating
modes. Mode SHALL describe the strategic context rather than the size,
read/write character, complexity, or supporting technique of the immediate
work.

The agent SHALL establish state in this order:

1. directly continue a current unfinished phase only when the request concerns
   that phase or supplies its identified approval, decision, or blocker;
2. otherwise, when the request invokes a governed skill, use only read-only
   checks to identify its exact target, approval evidence, eligibility,
   roadmap relationship, and allowed scope before formal entry; and
3. otherwise establish prompt-driven mode with no formal phase.

Repository status SHALL remain evidence only throughout this decision.
`GOVERNANCE.md` SHALL provide discoverable references to the currently
installed governed skill entry points.

After the check:

- roadmap development SHALL be roadmap-driven;
- a change-targeting phase SHALL be roadmap-driven only when the selected
  change has a durable link to an approved roadmap item;
- a change-targeting phase SHALL be change-driven when the selected change has
  no approved roadmap relationship; and
- work without a formally entered or directly continued governed phase SHALL
  be prompt-driven.

An ambiguous roadmap relationship SHALL be resolved before phase entry rather
than guessed. A current session phase SHALL mean a formally entered phase in
the current conversation that has not completed, been superseded, or been
abandoned. A response that supplies its identified approval, decision, or
blocker resolution MAY directly continue it.

An OpenSpec status, roadmap item, change directory, approval record, or other
repository surface SHALL provide durable evidence only and SHALL NOT enter,
resume, or infer a phase for the current request. Follow-up questions, comments,
objections, research, and read-only analysis SHALL inherit a current session
phase only when they directly concern that unfinished phase. OpenSpec Explore
and other supporting techniques SHALL NOT determine or reclassify governance
mode.

`GOVERNANCE.md` SHALL define the canonical `Phase`, `Approval evidence`, `Mode`,
`Change / roadmap`, `Approved scope`, and `Checkpoint / commit` schema. After
the target check and before state-changing phase work, each governed skill
SHALL emit that shared declaration with its phase-specific values rather than
redefining the fields.
Before prompt-driven state-changing work, the agent SHALL emit the same
declaration with `Phase: None`, the exact direct permission, and the bounded
scope.

Prompt-driven writes SHALL require an exact owner instruction, remain small,
bounded, and reversible, and follow the standards relevant to the affected
surface. Durable changes to core project features, architecture,
specifications, integrations, public contracts, migrations, security, or
similarly consequential behavior SHALL normally use `change-initiate`.
Multi-change direction or strategy SHALL normally use `roadmap-develop`.
Either MAY remain prompt-driven only when the owner explicitly approves a
bypass that names the target and the planning or evidence protections being
waived. The declaration and handoff SHALL preserve that override.

Every final response, including an unchanged follow-up or read-only response,
SHALL end with all canonical fields describing the current state and checkpoint
being handed back, followed by the canonical `Control returned because` line. The managed
root `AGENTS.md` block SHALL trigger this always-loaded behavior and SHALL
reference governance for the exact schema.

#### Scenario: Work is routed
- **WHEN** an agent receives a coherent piece of work
- **THEN** the agent establishes direct continuation, requested skill check, or prompt-driven fallback before responding or acting, and a checked skill target determines roadmap-driven or change-driven mode

#### Scenario: Candidate target is ineligible
- **WHEN** the read-only check finds that the requested target belongs in another workflow or has an ambiguous strategic relationship
- **THEN** the agent redirects or requests the missing decision without declaring entry into the candidate phase

#### Scenario: Roadmap change uses another governed skill
- **WHEN** the owner invokes initiation, update, execution, review, documentation, or completion for a change traced to an approved roadmap
- **THEN** the action is roadmap-driven even though its skill targets only one bounded phase or change

#### Scenario: Standalone change uses repository evidence
- **WHEN** the owner authorizes a change with no approved roadmap relationship
- **THEN** the action is change-driven and uses project guidance, accepted specs, repository behavior, documentation, relevant history, active changes, and other applicable evidence without inventing roadmap authority

#### Scenario: Follow-up continues the current session phase
- **WHEN** the owner asks a question, gives feedback, requests research, supplies an identified approval or decision, resolves a blocker, or limits work to read-only analysis and the request directly concerns the same unfinished skill phase
- **THEN** the work retains that phase, approval evidence, mode, selected change or roadmap, and approved scope rather than starting a different phase

#### Scenario: Repository status does not activate a phase
- **WHEN** a repository contains an Active roadmap item, existing change, OpenSpec status, or approval record but the current request does not invoke or directly continue its governed workflow
- **THEN** the agent does not infer that phase or its mode from the repository surface and handles the request as prompt-driven unless another phase is invoked

#### Scenario: Direct question has no governed context
- **WHEN** an owner asks a question without invoking or directly continuing a governed phase in the current conversation
- **THEN** it is prompt-driven

#### Scenario: Phase transition is declared
- **WHEN** a governed skill has checked an eligible target and is ready to begin state-changing phase work
- **THEN** it emits the canonical declaration with phase-specific and checkpoint values before that work begins

#### Scenario: Prompt-driven write is declared
- **WHEN** an exact owner instruction authorizes a small bounded reversible write without a governed skill
- **THEN** the agent declares prompt-driven state, follows the relevant standards, and changes only that exact scope

#### Scenario: Consequential prompt-driven bypass is approved
- **WHEN** the owner explicitly keeps consequential work prompt-driven and names the target and waived planning or evidence protections
- **THEN** the action records the bypass in its declaration and handoff and does not infer any broader authority

#### Scenario: Governed skill entry point is needed
- **WHEN** a request needs roadmap development, change initiation, or approved plan correction
- **THEN** governance links the installed `roadmap-develop`, `change-initiate`, or `change-update` entry point instead of relying on an unlinked hidden instruction

#### Scenario: Every response preserves visible state
- **WHEN** the agent returns control after any final response during or at the end of a governed phase
- **THEN** the response ends with all canonical current-state and checkpoint fields followed by the canonical control-return line

#### Scenario: Small direct work remains lightweight
- **WHEN** a question, inspection, explanation, or small direct edit does not invoke or directly continue a governed phase and does not need durable planning
- **THEN** it can remain prompt-driven without creating a roadmap or OpenSpec artifacts

#### Scenario: Durable core functionality needs a change
- **WHEN** requested work durably changes core project features, architecture, integration behavior, or a public contract
- **THEN** the agent encourages `change-initiate` and does not perform the work prompt-driven unless the owner records the explicit bypass

#### Scenario: Durable direction needs a roadmap
- **WHEN** requested work defines or changes a multi-change objective, sequence, or strategy
- **THEN** the agent encourages `roadmap-develop` and does not perform the work prompt-driven unless the owner records the explicit bypass

### Requirement: Canonical concise governance surfaces
The kit SHALL assign each instruction contract one canonical owner:

- the managed root `AGENTS.md` block SHALL own always-loaded routing, safety,
  and final-state-footer triggers;
- `.openspec-kit/GOVERNANCE.md` SHALL own the exact shared state schema plus
  approval and scope rules, modes, continuation, communication, stops, safety,
  and footer semantics;
- one operational standard SHALL own proportionate durable support records,
  explicit-path checkpoints, and detailed handoff procedure;
- shared standards SHALL own reusable classification and quality rules used by
  more than one workflow;
- the roadmap standard SHALL own normative roadmap rules while the kit README
  SHALL provide concise human roadmap orientation;
- skills SHALL own target checks, phase-specific state values, ordered
  procedure, and phase-specific stops;
- READMEs SHALL provide human orientation and link to operational contracts;
- OpenSpec specifications SHALL own normative behavior; and
- project roadmaps and briefs SHALL own strategy, rationale, and decisions.

A consumer SHALL state only the local trigger, value, or consequence needed at
that surface and SHALL link to the canonical rule instead of repeating its full
procedure or schema. Templates SHALL own structures intended for copying or
instantiation and SHALL NOT become policy stores merely to share instruction
syntax.

Shared governance SHALL use plain, directly scannable rules. Governance SHALL
keep the state decision path, exact state schema, approval and scope rules,
universal communication rules, canonical stops, safety, and footer semantics
together while routing correction, remediation, checkpoint, handoff,
roadmap-model, and documentation-placement procedure to their canonical
owners.

The universal communication rule SHALL require the agent to lead with the
outcome or decision, use familiar words, define necessary terms at first use,
prefer short scannable structure, and omit repetition or routine narration
that does not help someone act, decide, or verify. Other surfaces SHALL
reference this rule rather than restate it.

When a shared instruction, field schema, or governing term changes, the action
SHALL identify its canonical owner, enumerate every consumer, remove obsolete
restatements, preserve and verify intentional synchronized copies, and search
the repository for stale terminology before completion.

#### Scenario: Shared instruction has one owner
- **WHEN** multiple skills or guidance surfaces need the same governance or working rule
- **THEN** one canonical surface defines it and each consumer retains only its local trigger, phase-specific values, or consequence plus a reference

#### Scenario: Always-loaded trigger differs from the full contract
- **WHEN** a rule must apply even when no skill is invoked
- **THEN** the managed `AGENTS.md` block states the concise trigger while governance owns the complete shared semantics

#### Scenario: Shared instruction interface changes
- **WHEN** a state field, checkpoint rule, handoff contract, or other shared instruction changes
- **THEN** the action records the canonical owner and consumer set, updates or removes every affected restatement, and verifies intentional synchronized copies

#### Scenario: Governance front door stays cohesive
- **WHEN** shared operational procedure grows without changing state, authority, mode, stop, safety, or footer semantics
- **THEN** the kit routes that procedure to the linked operational standard and keeps the governed-state decision path together in `GOVERNANCE.md`

#### Scenario: Phase-specific authority procedure accumulates in governance
- **WHEN** correction, execution, review-remediation, concurrency, or another workflow-specific rule has a canonical skill, standard, or guide owner
- **THEN** governance keeps only the universal approval and scope rule and a reference while the owning surface defines the procedure

#### Scenario: Agent communication becomes dense or repetitive
- **WHEN** an agent explains a result, decision, approval request, or handoff
- **THEN** governance requires plain, concise, scannable communication while subject-specific surfaces avoid restating that universal rule

#### Scenario: Roadmap guidance mixes audiences
- **WHEN** roadmap material includes both human orientation and normative agent rules
- **THEN** the kit README explains the model to people and the roadmap standard owns the agent rules

#### Scenario: Template is considered for shared policy
- **WHEN** a shared behavioral schema needs one canonical definition but is not copied or instantiated as an artifact
- **THEN** the kit keeps it in the applicable governance or standard surface instead of creating a template synchronization boundary

### Requirement: Governed actions run to a canonical stop
The governance contract SHALL require an approved governed-skill phase to
continue through its complete approved scope. Every handoff SHALL state
`**Control returned because:**` with exactly one category—`Complete`,
`Approval required`, or `Blocked`—and a concrete reason. Completing only some
tasks or pausing for convenience SHALL NOT be a stopping condition.

`Approval required` SHALL mean that a named owner permission or material
decision is the remaining condition for progress. `Blocked` SHALL mean that a
concrete safety, access, external-state, or inseparable-work condition prevents
progress and no safe action within current authority can resolve it. A
material planning correction SHALL be analyzed into an exact proposal before
handoff when possible and SHALL then use `Approval required`; a blocker is not
made valid by calling it approved.

The handoff SHALL report completed results, artifacts and visible support
records, validation and real-use evidence, project-owned changed paths,
unresolved decisions, acceptance status, checkpoint state, and exactly one
recommended next governed phase with the authority it requires. It SHALL end
with one Markdown thematic break, then the canonical state fields and
control-return line. The divider SHALL visually separate the footer from the
preceding outcome, action request, or acceptance observation without changing
the footer fields or semantics. A phase-specific skill SHALL define its own
stop boundary but SHALL reference this shared contract rather than duplicate
it.

#### Scenario: Work remains within the approved action
- **WHEN** incomplete approved tasks remain and no canonical stop applies
- **THEN** the agent continues rather than stopping after an arbitrary subset or transitioning to a different governed action

#### Scenario: Authorized action is complete
- **WHEN** the full approved scope is finished and no in-scope work remains
- **THEN** the handoff states `Complete` and identifies the completed action

#### Scenario: Further progress needs owner authority
- **WHEN** a specific owner approval or material decision would permit progress
- **THEN** the handoff states `Approval required` and identifies that exact approval or decision

#### Scenario: Progress is genuinely blocked
- **WHEN** safety, inaccessible required state, unavailable external state, or inseparable overlapping work prevents any safe in-scope progress
- **THEN** the handoff states `Blocked` and identifies the concrete condition and attempted safe alternatives

#### Scenario: Plan requires a material revision
- **WHEN** learning shows that approved planning artifacts must change materially
- **THEN** the action produces the exact applicable correction proposal and returns `Approval required` before changing planning or unapproved implementation

#### Scenario: Footer follows an owner action
- **WHEN** a final response presents an outcome, approval request, or acceptance observation before its governance metadata
- **THEN** one Markdown thematic break separates that content from the canonical state block and control-return line

### Requirement: Independent governed changes may coexist
The governance contract SHALL permit multiple active changes when their outcomes, write sets, decisions, proof, dependencies, and safe delivery do not conflict. Each governed action SHALL still target one change. Dependent, overlapping, or safety-coupled changes SHALL be sequenced, combined, or owner-resolved before parallel work proceeds.

#### Scenario: Two changes are independent
- **WHEN** two active changes have no genuine conflict or dependency
- **THEN** both may remain active while each action declares one target

#### Scenario: Active changes overlap
- **WHEN** changes have a genuine dependency, conflicting decision, overlapping write set, or coupled proof or delivery risk
- **THEN** the work is sequenced, combined, or presented for owner resolution

### Requirement: Managed root instruction routing
The kit SHALL provide `.openspec-kit/templates/agents-block.md` as one concise, clearly marked routing section and SHALL integrate the same section into this repository's project-owned root `AGENTS.md`.

#### Scenario: Self-hosting entry hook is read
- **WHEN** an agent reads the source repository's root `AGENTS.md`
- **THEN** the marked section routes governed work to the canonical governance contract, applicable standards, and selected skill without duplicating those rules

### Requirement: Opinionated architecture, implementation, and evidence standards
The standards SHALL require decisive coherent-change criteria; simple, focused design and code that earn abstraction; risk-driven validation and fixtures; observable real-repository evidence; human acceptance for user-facing or workflow outcomes; progressively disclosed and accurate project documentation; plain-language communication; and durable recording of consequential research and decisions supported by proportional external evidence when relevant.

#### Scenario: Deliverable is too small
- **WHEN** a proposed deliverable has no standalone present value and exists only to enable one downstream outcome
- **THEN** the change-boundary standard requires it to be combined with that downstream outcome unless it is independently usable and provable now or serves multiple present consumers

#### Scenario: Outcomes can stand alone
- **WHEN** proposed outcomes can each succeed, provide present value, be accepted, and be delivered safely without relying on the other
- **THEN** the change-boundary standard requires separate changes

#### Scenario: Split creates an unsafe intermediate state
- **WHEN** separating work would create an unusable or unsafe intermediate state, a risky double migration, or prevent a necessary atomic transition
- **THEN** the standard permits one change when the combined result remains coherent and feasible in one governed execution

#### Scenario: Change is too broad for one execution
- **WHEN** a proposed change cannot be implemented and proved coherently in one governed execution
- **THEN** planning requires it to be reduced or split before approval

#### Scenario: Evidence is reviewed
- **WHEN** a governed action claims completion
- **THEN** the evidence identifies the behavior exercised, relevant commands or observations, results, limitations, and required human acceptance rather than relying on fixture volume or “tests passed”

#### Scenario: Automated test is considered
- **WHEN** a governed action considers adding or requiring a test
- **THEN** it adds the test only when the test demonstrably reduces a named failure or regression risk, protects a contract or decision, and justifies its implementation and maintenance cost rather than serving test count, coverage, ceremony, or apparent rigor

#### Scenario: Fixture is considered
- **WHEN** a governed action considers adding a fixture
- **THEN** it uses the smallest representative input that protects a named risk or stable contract and does not build a parallel fake ecosystem, duplicate production logic, or claim integration success from fixture success

#### Scenario: Documentation grows
- **WHEN** a kit-owned instruction, standard, skill, or guide crosses its soft cohesion review trigger
- **THEN** the author reviews progressive disclosure, audience, duplication, and navigation rather than enforcing a line-count failure or imposing the trigger on a consumer's complete root documentation

#### Scenario: External evidence can change a decision
- **WHEN** current tools, standards, security, integrations, unfamiliar domains, disputed practice, or an owner request to explore ideas can materially affect a recommendation
- **THEN** research inspects the real project first and uses proportional current primary external evidence, recording applicability and limitations

### Requirement: Ordinary scoped Git checkpoints
The shared operational standard SHALL define one inspectable explicit-path checkpoint procedure for
all governed skills and SHALL NOT depend on a controller, lifecycle mutex,
hidden phase state, phase-session file, generated inventory, or default
kit-managed worktree.

At action start, the skill SHALL resolve the Git root; report the branch and
starting commit; distinguish staged, unstaged, deleted, and untracked paths;
name exact action-owned write paths; and stop when conflicts, ambiguous
ownership, or inseparable overlapping edits prevent a safe checkpoint.

At action finish, the skill SHALL list and review every action-owned changed
path and relevant diff; run focused validation and `git diff --check`; and, at
each safe state-changing handoff, stage only exact action-owned paths, inspect
staged names and the staged diff, confirm unrelated pre-existing work remains
unstaged, create one local checkpoint commit named for the skill and target,
and report the resulting SHA, evidence, limitations, and all remaining dirty
paths. Skill invocation SHALL provide this narrow local commit permission but
SHALL NOT authorize push, publication, deployment, destructive recovery, or
inclusion of unrelated dirt.

#### Scenario: Scoped checkpoint is prepared
- **WHEN** an authorized action reaches a checkpoint
- **THEN** the agent performs the complete explicit-path procedure and reports its evidence and limitations

#### Scenario: Unrelated dirty work exists
- **WHEN** starting inspection finds unrelated staged, unstaged, deleted, or untracked work that does not overlap authorized paths
- **THEN** the skill reports and preserves it while continuing only on separable action-owned paths

#### Scenario: Edits cannot be separated safely
- **WHEN** pre-existing and action-owned edits overlap in one file and cannot be separated safely
- **THEN** the agent stops for an owner decision

#### Scenario: Safe state-changing handoff
- **WHEN** a governed skill has coherent action-owned changes and its required validation passes
- **THEN** it stages only those paths, reviews the staged names and diff, confirms unrelated work remains unstaged, commits locally, and reports the resulting SHA and remaining dirt

#### Scenario: Pending plan is returned for feedback
- **WHEN** a planning skill returns a coherent validated pending plan for owner feedback
- **THEN** it commits that exact pending version so a fresh session can reconstruct it

#### Scenario: Checkpoint is unsafe
- **WHEN** validation fails, partial state is unsafe, or action-owned edits cannot be separated from unrelated work
- **THEN** the skill does not automatically commit and stops with the exact blocker or recovery permission required

### Requirement: Canonical change-lifecycle phase names
Governed change-lifecycle state declarations SHALL use `planning`, `update`,
`execution`, `review`, and `completion`, matching the focused wrapper skill
purposes. `Apply` SHALL name the composed upstream OpenSpec mechanism, not a
governed phase. When Update is invoked within execution or review, the parent
phase SHALL remain the reported governing phase.

#### Scenario: Standalone wrapper enters its phase
- **WHEN** a focused change wrapper enters formal state-changing work
- **THEN** its state declaration uses the corresponding canonical phase name

#### Scenario: Update is embedded in another wrapper
- **WHEN** execution or review invokes Update as an approved subordinate correction
- **THEN** the state declaration continues to report `execution` or `review` respectively

### Requirement: Upstream workflow composition and non-duplication
Toolkit workflows that wrap or extend OpenSpec SHALL inspect the current
applicable upstream skills, CLI instructions, artifacts, and primary
documentation during planning. They SHALL maintain an explicit responsibility
map that distinguishes:

- behavior delegated to upstream unchanged;
- the smallest governance-specific behavior added by the kit;
- any upstream gap that prevents the approved outcome; and
- every proposed custom implementation of behavior adjacent to an upstream
  workflow.

During implementation, a wrapper SHALL invoke, reference, or compose upstream
artifact discovery, generation, task progress and execution, verification,
specification synchronization, archive, and other lifecycle functionality when
upstream already satisfies the requirement. It SHALL NOT copy or create a
competing implementation merely for convenience, customization, or apparent
control.

Custom duplication SHALL require an evidenced upstream gap, the rejected
composition alternatives, the smallest necessary duplicated surface, its
maintenance and divergence risk, focused validation, a reconsideration
trigger, and explicit owner approval in the plan. Review SHALL compare the
result against the responsibility map and applicable upstream version, identify
unapproved overlap, and require removal or an approved correction. An upstream
version change that can close a recorded gap SHALL trigger reassessment.

This behavioral rule SHALL complement, not duplicate, the documentation
standard's canonical instruction-ownership rule.

#### Scenario: Upstream already owns the function
- **WHEN** a planned wrapper function is provided by current applicable OpenSpec behavior
- **THEN** the wrapper delegates that function and implements only its approved governance-specific delta

#### Scenario: Composition exposes a genuine gap
- **WHEN** upstream behavior cannot satisfy a required governed outcome through configuration, invocation, or composition
- **THEN** the plan records and obtains approval for the smallest evidenced exception before custom implementation

#### Scenario: Implementation duplicates upstream behavior
- **WHEN** review finds copied or competing upstream mechanics without an approved gap exception
- **THEN** the duplication is an actionable finding and the implementation is simplified to composition or routed through an exact planning correction

#### Scenario: Upstream closes an approved gap
- **WHEN** a later applicable OpenSpec version supplies behavior previously implemented under an exception
- **THEN** planning reassesses and removes the custom path when migration is safe and proportionate

### Requirement: Exact owner overrides waive repository-required prerequisites
Governed actions SHALL apply the owner-override policy defined in governance.
When an exact instruction satisfies that policy for one named target and
result, the action SHALL honor the named or all-remaining-prerequisites
override without another routine confirmation.

Before acting, the action SHALL state each skipped prerequisite and any known
risk. Every skipped obligation SHALL be recorded as `waived`, never `passed`.
The action SHALL continue to obey governance's non-waivable limits and SHALL
report failed operations honestly. Silence, repository status, a vague request
to finish, or an ordinary lifecycle-skill invocation SHALL NOT imply an
override.

#### Scenario: Owner waives one named check
- **WHEN** the owner names one change, the requested completion result, and the
  independent-review check to waive
- **THEN** completion records review as waived and performs every other
  applicable in-scope step without inventing a review pass

#### Scenario: Owner waives every remaining repository prerequisite
- **WHEN** the owner explicitly directs the agent to complete one named change
  and waive all remaining repository-required prerequisites for that
  completion
- **THEN** the action lists the waived prerequisites and their known risks,
  performs the requested completion as far as the underlying operations
  succeed, and does not request another confirmation

#### Scenario: Finish request is not a waiver
- **WHEN** the owner asks to finish work without explicit waiver language
- **THEN** the action follows the default checks and does not infer permission
  to skip them

#### Scenario: A waiver cannot create a false fact
- **WHEN** the owner waives validation or review but an archive operation fails
- **THEN** the action records the waived validation or review and reports the
  archive failure rather than claiming completion

### Requirement: Approval covers corrections needed for the same result
An approval SHALL authorize every correction needed to achieve the exact
approved result within the listed files or areas and directly related rules or
files that must change to keep the result consistent. That authority SHALL
include implementation fixes, updating planning artifacts so they accurately
describe the corrected result, and repetition of evidence made unreliable by
those corrections without another routine owner stop.

The action SHALL request a new decision only when a correction introduces a
new result, expands beyond the listed files or directly related rules,
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or external effects, or otherwise adds an important
effect that was not approved.

#### Scenario: Correction preserves the approved result
- **WHEN** execution or review identifies a defect whose correction is needed
  for the approved result and stays within the listed files or directly related
  rules
- **THEN** the existing approval covers the implementation correction, any
  planning updates needed to describe it accurately, and affected evidence
  without another routine approval

#### Scenario: Correction adds an important new effect
- **WHEN** a proposed correction adds a new user-visible result, permission,
  destructive effect, external effect, or importantly different risk
- **THEN** the action leaves that change unapplied and requests an exact owner
  decision

### Requirement: Overlap that can invalidate evidence
Every governed action SHALL list both the files or state it may change and the
minimum repository files or state that its evidence relies on. Evidence
dependencies SHALL include only state whose change could invalidate a named
validation, review, acceptance, or completion claim.

Important overlap SHALL exist when concurrent work changes either the action's
permitted files or its evidence dependencies. The action SHALL check this
before planning, Apply, independent review, and completion or archive. When
ownership and facts remain clear, a changed dependency SHALL trigger only the
affected evidence check. Work that cannot be separated safely, or whose
ownership is unclear, SHALL be put in sequence or returned for an owner
decision.

#### Scenario: Concurrent work changes evidence but not implementation
- **WHEN** another action changes a roadmap, specification, fixture, or
  workflow state used by the selected change's completion evidence without
  editing its implementation files
- **THEN** the selected action treats the work as overlap and repeats or
  sequences the affected evidence check before claiming completion

#### Scenario: A possible dependency cannot affect the evidence
- **WHEN** an inspected concurrent change cannot affect any named claim
- **THEN** the action records that boundary and continues without creating a
  global concurrency lock

### Requirement: Shared rules have one operational owner
Each shared governance rule SHALL have one operational source. Exact
owner-override eligibility, wording, limits, risk disclosure, and non-waivable
controls SHALL be defined only in governance. Shared roadmap start,
missed-status, early-planning, and next-item rules SHALL be defined only in the
roadmap standard.

Root instructions, other standards, and lifecycle skills SHALL link to the
shared source and state only their local trigger, record, or workflow effect.
Specifications MAY define observable behavior but SHALL NOT become a second
operational procedure.

#### Scenario: A lifecycle skill applies an owner override
- **WHEN** a lifecycle skill needs to decide whether an owner override is valid
- **THEN** it applies the governance rule and records only its phase-specific
  result instead of restating the waiver policy

#### Scenario: Initiation and completion apply roadmap start or next-item rules
- **WHEN** initiation or completion must decide whether an item may start or
  what should happen to the declared next item
- **THEN** it applies the roadmap standard and states only the planning or
  completion action that follows

### Requirement: Owner-facing governance uses plain language
Owner-facing governance instructions SHALL use familiar words, direct
sentences, and concrete examples. They SHALL explain any necessary internal
term where the owner first encounters it and SHALL NOT rely on compressed
policy phrases that require the owner to reconstruct their meaning.

The documentation standard SHALL own the detailed writing rules. The managed
agents block SHALL contain a short always-loaded reminder to use plain language
and follow that standard.

#### Scenario: An owner reads a prerequisite or roadmap rule
- **WHEN** a governance instruction explains a required prerequisite,
  override, correction boundary, roadmap start, or next-item decision
- **THEN** it names the practical decision and consequence in plain language
  and gives an example when the rule could otherwise be misunderstood

#### Scenario: An agent starts work in a repository using the kit
- **WHEN** the managed agents block is loaded
- **THEN** it reminds the agent to use plain language and routes detailed
  writing guidance to the documentation standard

### Requirement: Delivery tasks and review or acceptance results
`tasks.md` SHALL track only implementation, required documentation, cleanup,
validation, evidence collection, and concise evidence status or links. It
SHALL NOT encode independent review, acceptance, completion, archive, or
roadmap successor transitions as incomplete delivery tasks.

Once execution begins, every change SHALL maintain one change-local
`evidence.md`. Every proposal SHALL define what must be proved in an
`Evidence and Acceptance Plan`, using stable IDs for each automated-evidence
and human-acceptance obligation. The kit SHALL supply that structure as a
distributed proposal template fragment without requiring an upstream schema
fork. `evidence.md` SHALL preserve those IDs and record actual automated
checks, real-use observations, independent review, human acceptance,
completion, archive, roadmap-transition results, relevant paths or commits,
and limitations. It SHALL remain with the change after archive.

Actionable review findings MAY use a linked `findings.md`. A separate
`acceptance.md` SHALL NOT be created because acceptance judges the same
evidence and belongs in its durable history. Every applicable review or
acceptance obligation SHALL end with one honest recorded result: `passed`,
`delegated`, `not applicable`, or `waived`. Completion SHALL reconcile every
planned ID and SHALL reject a missing result, an unexplained `not applicable`,
or a `waived` result without the exact owner waiver and known limitation.

#### Scenario: Implementation is complete before review
- **WHEN** every implementation, documentation, cleanup, validation, and
  evidence task has supporting evidence but review has not begun
- **THEN** `tasks.md` is complete and the handoff reports review as the next
  action rather than leaving unrelated unchecked tasks

#### Scenario: Owner waives an obligation
- **WHEN** an exact owner waiver skips a review or acceptance obligation
- **THEN** the workflow record marks it `waived` with the known limitation and
  does not add a fake completed task

#### Scenario: Execution begins
- **WHEN** an approved change enters execution
- **THEN** execution creates or continues `evidence.md` and records results
  there rather than adding lifecycle checkboxes to `tasks.md`

#### Scenario: Acceptance is recorded
- **WHEN** review identifies a human observation and the owner supplies its
  result
- **THEN** the stable ID, claim, observation, result, actor or accepted source,
  and limitation are recorded in `evidence.md` without creating
  `acceptance.md`

#### Scenario: Completion checks the planned list
- **WHEN** completion compares the proposal with `evidence.md`
- **THEN** every planned ID must have an actual terminal result or completion
  stops and names the missing or incomplete entry

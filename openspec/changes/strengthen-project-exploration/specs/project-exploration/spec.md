## ADDED Requirements

### Requirement: Governed project exploration
The kit SHALL provide `explore-develop` as its primary direct entry point for
thinking through a project idea, problem, investigation, or consequential
choice before or during governed work. The skill SHALL compose the current
applicable upstream OpenSpec Explore behavior and the exploration section of
the shared planning-and-exploration standard rather than copy, fork, or
replace the upstream workflow.

Composition SHALL mean loading and applying current upstream-owned
instructions inside the kit-owned wrapper, then applying the kit's state,
depth, authority, and handoff rules. It SHALL NOT require a subprocess,
another lifecycle phase, or a copied upstream prompt.

Direct exploration SHALL remain prompt-driven with `Phase: None`. Exploration
that directly concerns an unfinished governed phase SHALL retain that parent
phase and SHALL return its findings to the owning workflow without creating a
new phase.

#### Scenario: Owner explores before selecting a lifecycle action
- **WHEN** the owner invokes `explore-develop` for a question with no directly related unfinished phase
- **THEN** the skill operates read-only in prompt-driven mode with `Phase: None` and does not create a roadmap or change

#### Scenario: Exploration supports unfinished planning
- **WHEN** a planning workflow uses exploration to resolve a question within its authorized scope
- **THEN** the exploration retains the planning phase and returns its conclusions to the planning workflow that owns any artifact edit

#### Scenario: Current upstream skill already provides flexible exploration
- **WHEN** the applicable OpenSpec Explore skill provides codebase investigation, option exploration, visualization, or OpenSpec context discovery
- **THEN** `explore-develop` delegates or references that behavior and adds only the approved governance-specific method and boundaries

#### Scenario: Host cannot programmatically invoke another skill
- **WHEN** the host cannot call upstream Explore as a nested tool or subprocess
- **THEN** the wrapper reads and applies the current upstream and kit-owned instruction layers in the same agent task

### Requirement: Proportional exploration depth
Every exploration SHALL begin with the smallest relevant orientation to the
question, desired outcome, audience, constraints, current project state, and
decision that the inquiry could affect. It SHALL deepen only when material
consequence or uncertainty justifies additional investigation.

Deepening triggers SHALL include unclear premise or audience, materially
different credible approaches, important architecture or system-boundary
choices, security or permission effects, data or compatibility consequences,
external or operational effects, costly reversal, unfamiliar or volatile
dependencies, cross-component or strategic implications, significant
complexity or scope, weak or conflicting evidence, and long-lived precedent.
Counts and document size MAY inform judgment but SHALL NOT alone require a
heavyweight exploration.

A new roadmap objective SHALL receive at least targeted exploration because
its audience, outcome, boundaries, sequence, and proof are not yet established.
The same shared criteria SHALL determine whether it needs full consequential
exploration.

#### Scenario: Simple question follows an established pattern
- **WHEN** a focused inspection resolves a bounded, reversible question with no material deepening trigger
- **THEN** the skill answers directly without manufacturing alternatives, research, or a formal handoff

#### Scenario: Consequential uncertainty is present
- **WHEN** one or more material deepening triggers could change the recommended outcome or design
- **THEN** the skill states the consequential uncertainty and applies every relevant part of the deeper exploration method

#### Scenario: Size is the only signal
- **WHEN** a question mentions many files or substantial text but has no material consequence, uncertainty, or competing design
- **THEN** size alone does not force a ceremonial deep exploration

#### Scenario: New roadmap objective establishes strategy
- **WHEN** `roadmap-develop` begins a new objective
- **THEN** the shared classification selects at least targeted exploration and increases depth only when the other canonical criteria require it

### Requirement: Grounded framing and premise challenge
Consequential exploration SHALL inspect the smallest relevant current project
surface before recommending a new solution. It SHALL distinguish observed
project facts, sourced external facts, assumptions, owner decisions,
recommendations, unknowns, and evidence limitations.

It SHALL test whether the stated problem, audience, desired outcome, and
constraints are correct; identify existing behavior that already addresses the
need; and include a do-nothing or use-what-exists baseline when that is a
credible option.

#### Scenario: Proposed solution assumes the problem
- **WHEN** the owner begins with a preferred implementation but the underlying problem or audience is not established
- **THEN** exploration examines the premise and desired outcome before optimizing the proposed implementation

#### Scenario: Existing project behavior may be sufficient
- **WHEN** relevant code, configuration, documentation, or framework behavior may already satisfy the outcome
- **THEN** exploration investigates that behavior and compares using it with adding a new solution

#### Scenario: Evidence is incomplete
- **WHEN** a conclusion depends on an unverified assumption or limited source
- **THEN** the response labels the assumption or limitation and does not present it as an established fact

### Requirement: Alternatives and build-versus-reuse analysis
When a real design choice exists, consequential exploration SHALL compare the
materially credible alternatives and explain their different consequences.
It SHALL examine relevant existing project patterns, framework facilities,
packages, libraries, services, protocols, and build-versus-reuse choices.

When minimal and durable approaches are both credible and materially
different, the comparison SHALL include both. Two or three alternatives are a
useful default for a genuine choice but SHALL NOT be manufactured when only
one credible route exists. The comparison SHALL apply relevant architecture,
security, data, compatibility, operational, distribution, recovery, proof,
maintenance, licensing, and lock-in lenses without duplicating their owning
standards.

#### Scenario: Package or service selection affects the design
- **WHEN** a framework facility, package, library, service, or protocol could materially change implementation or operational burden
- **THEN** exploration investigates current primary evidence and compares reuse with a custom solution

#### Scenario: Minimal and durable designs differ
- **WHEN** a small local route and a broader durable architecture are both credible and have materially different consequences
- **THEN** exploration compares their scope, benefits, risks, reversibility, and future pressure without assuming the larger design is better

#### Scenario: Only one route is credible
- **WHEN** project constraints and direct evidence eliminate other materially credible approaches
- **THEN** exploration explains that evidence and does not invent alternatives solely to satisfy a count

### Requirement: Current and proportional research
Exploration SHALL use the shared research-and-decisions standard for questions
whose answer can change the outcome, design, scope, risk, or proof. It SHALL
inspect current primary sources when external behavior, packages, services,
standards, security guidance, or other time-sensitive facts materially affect
the result, and SHALL record source limitations or revisit triggers when
appropriate.

It SHALL NOT research unrelated questions or expand the inquiry merely because
more information is available.

#### Scenario: External behavior may have changed
- **WHEN** a consequential recommendation depends on a current package, service, API, standard, or external practice
- **THEN** exploration checks relevant current primary sources and identifies what the evidence changes

#### Scenario: Research cannot affect the decision
- **WHEN** an external question has no plausible effect on the outcome, alternatives, risk, or proof
- **THEN** exploration does not broaden into that research

### Requirement: Read-only authority and governed handoff
`explore-develop` SHALL NOT write project-owned artifacts, modify planning
artifacts, initiate or update a change, mutate a roadmap, implement, or
silently enter another governed phase. When the owner wants to capture or act
on an exploration result, it SHALL provide a self-contained conversation
handoff and name the exact owning workflow whose normal target and authority
checks must run next.

For consequential exploration, the handoff SHALL be substantial enough for a
receiving roadmap, initiation, or update agent—including one in a fresh
task—to preserve the material research and rationale without repeating the
investigation. It SHALL include the applicable problem, outcome, audience,
constraints, inspected project surfaces, external sources and findings,
facts, limitations, assumptions, owner decisions, credible options and
trade-offs, packages or services considered, recommendation and rationale,
rejected paths, material consequences, unresolved questions, validation
needs, risks, revisit triggers, and next action.

When exploration is embedded, the owning planning workflow SHALL record the
applicable detailed research, sources, rationale, alternatives, rejected
paths, and open decisions in its canonical planning artifacts or a support
record that workflow already permits. The handoff MAY remain lightweight for
a simple inquiry and SHALL NOT create a mandatory `exploration.md` or
equivalent artifact.

#### Scenario: Exploration remains open
- **WHEN** the owner wants to continue thinking and no durable action is requested
- **THEN** the skill continues read-only exploration without forcing a conclusion or artifact

#### Scenario: One durable outcome is ready to plan
- **WHEN** the owner wants to capture one coherent core change
- **THEN** exploration recommends `change-initiate` with a self-contained planning handoff and waits for that skill to establish authority

#### Scenario: Multi-change strategy is needed
- **WHEN** the conclusion defines or changes an objective requiring several sequenced changes
- **THEN** exploration recommends `roadmap-develop` with a self-contained strategic handoff and does not write the roadmap

#### Scenario: Consequential exploration is embedded in planning
- **WHEN** `change-initiate`, `roadmap-develop`, or an eligible `change-update` uses exploration to resolve material uncertainty
- **THEN** the owning workflow preserves the applicable research, sources, rationale, alternatives, rejected paths, and open decisions instead of recording only the conclusion

#### Scenario: Approved plan needs correction
- **WHEN** exploration during later work identifies a material correction to an approved plan
- **THEN** the parent workflow routes the correction through `change-update` rather than letting exploration edit the plan

#### Scenario: Simple inquiry needs no formal handoff
- **WHEN** a concise answer resolves the question and no governed action follows
- **THEN** the skill may omit the structured handoff and return control

### Requirement: Exploration does not depend on reviewer isolation
The current agent SHALL be capable of applying the exploration method without
a subagent. When subagent support is unavailable, exploration SHALL continue
in the current task and SHALL NOT require the owner to resume in a fresh
session.

Subagents MAY gather bounded read-only evidence when the host and governing
workflow permit them, but that assistance SHALL NOT be labeled an independent
plan review. Independent challenge of a completed plan SHALL remain governed
by the independent-review section of the shared planning-and-exploration
standard.

#### Scenario: No subagent facility is available
- **WHEN** consequential exploration is needed but the host cannot create an isolated or delegated agent
- **THEN** the current agent completes the applicable exploration method and states any evidence limitation without stopping solely for a fresh session

#### Scenario: Completed plan needs independent critique
- **WHEN** exploration has informed a complete plan that meets an independent-review trigger
- **THEN** the owning planning workflow applies the independent-review section of the shared planning-and-exploration standard rather than treating exploratory self-challenge as independent review

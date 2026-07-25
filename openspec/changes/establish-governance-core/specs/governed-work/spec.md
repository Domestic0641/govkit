## ADDED Requirements

### Requirement: Explicit operating-mode routing
The kit SHALL define prompt-driven, change-driven, and roadmap-driven operating modes and SHALL require an agent to state the selected mode, action, target, authority, and allowed changes before nontrivial state-changing work.

#### Scenario: Work is routed
- **WHEN** an agent receives a coherent piece of work
- **THEN** it selects the mode appropriate to the work and does not switch mode, expand the target, or begin a later governed phase without the required owner authority

#### Scenario: Small direct work remains lightweight
- **WHEN** a question, inspection, explanation, or small direct edit does not need durable planning
- **THEN** it can remain prompt-driven without creating a roadmap or OpenSpec artifacts

### Requirement: Canonical concise governance surfaces
The kit SHALL place the canonical action and approval contract in `.openspec-kit/GOVERNANCE.md`; SHALL place engineering, planning, coding, testing-and-evidence, documentation, and research-and-decisions rules in six concise files under `.openspec-kit/standards/`; and SHALL explain kit use beginning at `.openspec-kit/README.md`.

#### Scenario: Agent follows one canonical rule
- **WHEN** a skill needs an applicable governance or working rule
- **THEN** it links to and follows the canonical definition rather than duplicating competing prose

#### Scenario: Human reads installed documentation
- **WHEN** a consumer needs to understand the installed kit
- **THEN** distributable documentation is available under `.openspec-kit/` without taking ownership of the consumer's root `README.md` or `docs/`

### Requirement: Governed actions run to a canonical stop
The governance contract SHALL require an authorized action to continue through its complete approved scope and SHALL permit it to stop only when complete, when required owner authority or a material decision is missing, when safety or external state blocks progress, or when the approved plan is materially inaccurate.

#### Scenario: Work remains within the approved action
- **WHEN** incomplete approved tasks remain and no canonical stop condition applies
- **THEN** the agent continues rather than stopping after an arbitrary subset or transitioning to a different governed action

#### Scenario: Plan becomes materially inaccurate
- **WHEN** implementation learning invalidates a material planning assumption
- **THEN** the agent records the finding and exact proposed artifact revisions, obtains owner approval before a bounded correction, and does not stretch the correction into a different intent or scope

### Requirement: Managed root instruction routing
The kit SHALL provide `.openspec-kit/templates/agents-block.md` as one concise, clearly marked routing section and SHALL integrate the same section into this repository's project-owned root `AGENTS.md`.

#### Scenario: Self-hosting entry hook is read
- **WHEN** an agent reads the source repository's root `AGENTS.md`
- **THEN** the marked section routes governed work to the canonical governance contract, applicable standards, and selected skill without duplicating those rules

### Requirement: Opinionated engineering and evidence standard
The standards SHALL require minimum viable sequencing, coherent and feasible change boundaries, simple code that earns abstraction, behavior-focused validation, observable real-repository evidence, human acceptance for user-facing or workflow outcomes, accurate project documentation, plain-language communication, and durable recording of material research and decisions.

#### Scenario: Change is too broad for one execution
- **WHEN** a proposed change cannot be implemented and proved coherently in one governed execution
- **THEN** planning requires it to be reduced or split before approval

#### Scenario: Evidence is reviewed
- **WHEN** a governed action claims completion
- **THEN** the evidence identifies the behavior exercised, relevant commands or observations, results, limitations, and required human acceptance rather than relying on fixture volume or “tests passed”

### Requirement: Ordinary scoped Git checkpoints
Governance SHALL define an inspectable explicit-path checkpoint procedure and SHALL NOT depend on a controller, lifecycle mutex, hidden phase state, phase-session file, or default kit-managed worktree.

#### Scenario: Scoped checkpoint is prepared
- **WHEN** an authorized action reaches a checkpoint
- **THEN** the agent inspects starting dirt, identifies allowed paths, reviews changed files, runs relevant validation and `git diff --check`, stages only explicit action-owned paths, reviews the staged names and diff, and confirms unrelated work is not staged

#### Scenario: Edits cannot be separated safely
- **WHEN** pre-existing and action-owned edits overlap in one file and cannot be separated safely
- **THEN** the agent stops for an owner decision

#### Scenario: Commit authority is absent
- **WHEN** the checkpoint is ready but the owner has not authorized a commit
- **THEN** the agent reports the prepared evidence and stops without committing

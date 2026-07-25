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
The kit SHALL place the canonical action and approval contract in
`.openspec-kit/GOVERNANCE.md`; SHALL place architecture-and-design,
change-boundaries, coding, testing-and-evidence, documentation, and
research-and-decisions rules in six concise files under
`.openspec-kit/standards/`; and SHALL explain kit use beginning at
`.openspec-kit/README.md`. A shared standard SHALL contain durable
project-neutral rules used by at least two action contexts.
`GOVERNANCE.md` SHALL provide a concise directory describing when each standard
is relevant and SHALL direct change initiation, update, sequencing, and review
to `change-boundaries.md`.

#### Scenario: Agent follows one canonical rule
- **WHEN** a skill needs an applicable governance or working rule
- **THEN** it links to and follows the canonical definition rather than duplicating competing prose

#### Scenario: Standards are loaded for the active work
- **WHEN** a wrapper skill or prompt-driven state-changing action begins
- **THEN** it reads only the shared standards explicitly relevant to that
  action rather than loading every standard in every session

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

### Requirement: Opinionated architecture, implementation, and evidence standards
The standards SHALL require decisive coherent-change criteria; simple, focused
design and code that earn abstraction; risk-driven validation and fixtures;
observable real-repository evidence; human acceptance for user-facing or
workflow outcomes; progressively disclosed and accurate project documentation;
plain-language communication; and durable recording of consequential research
and decisions supported by proportional external evidence when relevant.

#### Scenario: Deliverable is too small
- **WHEN** a proposed deliverable has no standalone present value and exists
  only to enable one downstream outcome
- **THEN** the change-boundary standard requires it to be combined with that
  downstream outcome unless it is independently usable and provable now or
  serves multiple present consumers

#### Scenario: Outcomes can stand alone
- **WHEN** proposed outcomes can each succeed, provide present value, be
  accepted, and be delivered safely without relying on the other
- **THEN** the change-boundary standard requires separate changes

#### Scenario: Split creates an unsafe intermediate state
- **WHEN** separating work would create an unusable or unsafe intermediate
  state, a risky double migration, or prevent a necessary atomic transition
- **THEN** the standard permits one change when the combined result remains
  coherent and feasible in one governed execution

#### Scenario: Change is too broad for one execution
- **WHEN** a proposed change cannot be implemented and proved coherently in one governed execution
- **THEN** planning requires it to be reduced or split before approval

#### Scenario: Evidence is reviewed
- **WHEN** a governed action claims completion
- **THEN** the evidence identifies the behavior exercised, relevant commands or observations, results, limitations, and required human acceptance rather than relying on fixture volume or “tests passed”

#### Scenario: Automated test is considered
- **WHEN** a governed action considers adding or requiring a test
- **THEN** it adds the test only when the test demonstrably reduces a named
  failure or regression risk, protects a contract or decision, and justifies
  its implementation and maintenance cost rather than serving test count,
  coverage, ceremony, or apparent rigor

#### Scenario: Fixture is considered
- **WHEN** a governed action considers adding a fixture
- **THEN** it uses the smallest representative input that protects a named risk
  or stable contract and does not build a parallel fake ecosystem, duplicate
  production logic, or claim integration success from fixture success

#### Scenario: Documentation grows
- **WHEN** a kit-owned instruction, standard, skill, or guide crosses its soft
  cohesion review trigger
- **THEN** the author reviews progressive disclosure, audience, duplication,
  and navigation rather than enforcing a line-count failure or imposing the
  trigger on a consumer's complete root documentation

#### Scenario: External evidence can change a decision
- **WHEN** current tools, standards, security, integrations, unfamiliar
  domains, disputed practice, or an owner request to explore ideas can
  materially affect a recommendation
- **THEN** research inspects the real project first and uses proportional
  current primary external evidence, recording applicability and limitations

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

## MODIFIED Requirements

### Requirement: Phase-first operating-mode routing
Every response and action SHALL be attributable to one current governed state.
The kit SHALL define prompt-driven, change-driven, and roadmap-driven operating
modes. A direct question, exploration, or read-only request without a directly
related unfinished phase SHALL be prompt-driven with `Phase: None`; a question
or exploration that directly concerns an unfinished phase SHALL retain that
phase.

The managed root block SHALL state this distinction concisely and route the
complete state-selection contract to governance. Governance SHALL explain the
three state-selection routes with short practical examples without changing
their precedence or authority. It SHALL link `explore-develop` as the direct
read-only project-exploration entry point without presenting it as a
phase-entering lifecycle action.

The declaration before state-changing work SHALL retain all canonical fields,
including the exact `Approved scope`. Every final response SHALL omit
`Approved scope`, retain the other canonical state and checkpoint fields, and
include a `Next recommended action` field before ending with the `Control
returned because` line. Each retained field's value, the recommended action,
and the control-return reason SHALL occupy one concise line so the footer
remains scannable. The one-line control-return reason SHALL identify why the
action stopped.

#### Scenario: Work is routed
- **WHEN** an agent receives a coherent piece of work
- **THEN** the agent establishes direct continuation, requested skill check, or prompt-driven fallback before responding or acting, and a checked phase-entering skill target determines roadmap-driven or change-driven mode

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

#### Scenario: Direct exploration has no governed phase
- **WHEN** an owner invokes `explore-develop` without a directly related unfinished governed phase
- **THEN** it is prompt-driven with `Phase: None` and remains read-only

#### Scenario: Exploration continues an unfinished phase
- **WHEN** an owner or governing workflow uses `explore-develop` for a question that directly concerns the current unfinished phase
- **THEN** the response retains that phase and returns findings to its owning workflow without creating another phase

#### Scenario: Footer remains brief
- **WHEN** an agent returns control after any response
- **THEN** the footer omits `Approved scope`, keeps every remaining field, the next recommended action, and the control-return reason on one concise line, and states why the action stopped

#### Scenario: State-changing work declares full scope
- **WHEN** an agent is ready to begin state-changing phase or prompt-driven work
- **THEN** the pre-mutation declaration includes the exact approved scope before any file or external state changes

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
- **WHEN** a request needs direct exploration, roadmap development, change initiation, or approved plan correction
- **THEN** governance links the installed `explore-develop`, `roadmap-develop`, `change-initiate`, or `change-update` entry point instead of relying on an unlinked hidden instruction

#### Scenario: Every response preserves visible state
- **WHEN** the agent returns control after any final response during or at the end of a governed phase
- **THEN** the response ends with all canonical current-state and checkpoint fields followed by the canonical control-return line

#### Scenario: Small direct work remains lightweight
- **WHEN** a question, inspection, explanation, exploration, or small direct edit does not invoke or directly continue a governed phase and does not need durable planning
- **THEN** it can remain prompt-driven without creating a roadmap or OpenSpec artifacts

#### Scenario: Durable core functionality needs a change
- **WHEN** requested work durably changes core project features, architecture, integration behavior, or a public contract
- **THEN** the agent encourages `change-initiate` and does not perform the work prompt-driven unless the owner records the explicit bypass

#### Scenario: Durable direction needs a roadmap
- **WHEN** requested work defines or changes a multi-change objective, sequence, or strategy
- **THEN** the agent encourages `roadmap-develop` and does not perform the work prompt-driven unless the owner records the explicit bypass

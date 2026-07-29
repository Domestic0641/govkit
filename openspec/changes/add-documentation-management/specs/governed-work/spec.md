## MODIFIED Requirements

### Requirement: Phase-first operating-mode routing
Every response and action SHALL be attributable to one current governed state.
The kit SHALL define prompt-driven, change-driven, and roadmap-driven operating
modes. A direct question or read-only request without a directly related
unfinished phase SHALL be prompt-driven with `Phase: None`; a question that
directly concerns an unfinished phase SHALL retain that phase.

The managed root block SHALL state this distinction concisely and route the
complete state-selection contract to governance. Governance SHALL explain the
three state-selection routes with short practical examples without changing
their precedence or authority.

The declaration before state-changing work SHALL retain all canonical fields,
including the exact `Approved scope`. Every final response SHALL omit
`Approved scope`, retain the other canonical state and checkpoint fields, and
include a `Next recommended action` field before ending with the `Control
returned because` line. Each retained field's value, the recommended action,
and the control-return reason SHALL occupy one concise line so the footer
remains scannable. The one-line control-return reason SHALL identify why the
action stopped.

#### Scenario: Direct question has no governed context
- **WHEN** an owner asks a question without invoking or directly continuing a governed phase in the current conversation
- **THEN** it is prompt-driven with `Phase: None`

#### Scenario: Question continues an unfinished phase
- **WHEN** an owner asks a question that directly concerns the current unfinished governed phase
- **THEN** the response retains that phase and its existing scope

#### Scenario: Footer remains brief
- **WHEN** an agent returns control after any response
- **THEN** the footer omits `Approved scope`, keeps every remaining field, the next recommended action, and the control-return reason on one concise line, and states why the action stopped

#### Scenario: State-changing work declares full scope
- **WHEN** an agent is ready to begin state-changing phase or prompt-driven work
- **THEN** the pre-mutation declaration includes the exact approved scope before any file or external state changes

### Requirement: Managed root instruction routing
The kit SHALL provide `.openspec-kit/templates/agents-block.md` as one concise,
clearly marked, project-neutral routing section and SHALL integrate the same
section into this repository's root `AGENTS.md`.

This source repository SHALL keep its project-owned kit-maintenance
orientation before the marked block. The marked block SHALL remain reusable
for governing development in any project, including this repository, without
copying source-repository maintenance detail into consumer projects.

#### Scenario: Self-hosting entry hook is read
- **WHEN** an agent reads the source repository's root `AGENTS.md`
- **THEN** the project-owned introduction explains the kit source and maintenance work before the marked block supplies the same reusable governance entry point installed in other projects

## REMOVED Requirements

### Requirement: Documentation ownership routing
**Reason:** The new `documentation-management` capability is the canonical
owner of documentation classification, ownership, placement, project-specific
documentation maps, and non-duplication behavior. Retaining this older
requirement would leave a second accepted owner with broader and conflicting
project-map rules.

**Migration:** The listed legacy scenarios remain governed by the named
`documentation-management` requirements and scenarios; removing the old
requirement does not discard their intended outcomes:

- `Reusable kit behavior is documented` maps to `Canonical ownership and
  placement`, including `Governed work changes the kit itself` and `Project
  work reaches an installed kit file`.
- `Project-specific behavior is documented` maps to `Canonical ownership and
  placement`, including `Ordinary project uses the default`.
- `Planning or strategy knowledge is documented` maps to `Canonical ownership
  and placement`, including `Documentation reveals a governance artifact
  issue`.
- `Project defines another documentation map` maps to `Canonical ownership and
  placement`, including `Project adopts a new documentation root`.
- `Project documentation architecture grows` maps to `Canonical ownership and
  placement`, including `Project needs local navigation`, and to `Effective
  documentation system` for deciding when content should be split between
  canonical owners and connected with links.
- `One change serves both audiences` maps to `Canonical ownership and
  placement`, including `One concept has several consumers` and `Governed work
  changes the kit itself`.

## MODIFIED Requirements

### Requirement: State declarations use the canonical point-form presentation

Every pre-mutation state declaration SHALL render the complete canonical
declaration as one Markdown bulleted list in canonical field order. Every
field SHALL occupy its own bullet, use its canonical label in bold followed by
a colon, and place its lifecycle-specific value on that same line. A skill
SHALL link this shared schema and supply exact values rather than restating the
fields as prose or a comma-separated instruction.

The declaration SHALL contain `Phase`, `Lifecycle position / gate`, `Approval
evidence`, `Mode`, `Change / roadmap`, `Producer`, `Approved scope`, and
`Checkpoint / commit`, in that order. The final footer SHALL use the same
point-form presentation and order for its shared fields, omit `Producer` and
`Approved scope`, add `Next recommended action`, and retain the separate
`Control returned because` line.

`Producer` MUST compactly record the active harness plus the model and
reasoning configuration that produced the current result, for example
`codex · terra/medium`. When actual configuration is available it MUST be
used; otherwise the declared selected configuration MUST be identified as
such. Requested, selected, and actual mismatches MUST be preserved in the
workflow evidence rather than expanded into the declaration.

The producer MUST be carried in any review handoff packet that depends on
reviewer selection.

#### Scenario: Mutation begins with a known producer

- **WHEN** a governed workflow is about to mutate and the active harness
  reports `codex`, `terra`, and `medium`
- **THEN** the declaration includes `Producer: codex · terra/medium` in the
  canonical position

#### Scenario: Actual configuration is unavailable

- **WHEN** the workflow knows the selected producer configuration but the
  harness does not report the actual configuration
- **THEN** the declaration compactly identifies the selected value and the
  evidence records that actual configuration is unavailable

#### Scenario: Review packet is frozen

- **WHEN** a workflow freezes a packet for isolated review
- **THEN** it carries the producer harness, model, and reasoning configuration
  needed for deterministic reviewer selection

#### Scenario: A governed phase begins mutation

- **WHEN** an authorized governed phase is about to mutate
- **THEN** it emits the complete canonical point-form declaration including
  Producer before the first mutation

#### Scenario: A prompt-driven documentation write begins

- **WHEN** an authorized documentation workflow is about to write
- **THEN** it emits the same canonical declaration with the current producer

#### Scenario: Control returns from a governed action

- **WHEN** a governed action returns control to the owner
- **THEN** it emits the canonical governance footer separately from the
  pre-mutation declaration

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

For Codex, the installed kit SHALL provide one read-only helper that resolves
the active thread's current effective model and reasoning effort from
harness-recorded thread context. The helper SHALL return structured current
configuration, timestamp, source classification, relevant effective
configuration transitions, and a completeness result suitable for snapshotting
at the declaration boundary. It SHALL read and emit only allowlisted
configuration facts and SHALL NOT expose a thread identifier, source path,
prompt or response content, reasoning content, credentials, token counts, or
unrelated event metadata.

A workflow SHALL snapshot the helper result when it declares Producer and
preserve later model/reasoning changes as transitions or mixed-producer
evidence. A later current configuration SHALL NOT be used to infer or rewrite
the producer of an earlier result. Missing thread identity, no unique matching
record, malformed JSONL, missing required fields, ambiguous latest context, or
an unsupported record shape SHALL fail closed with a structured diagnostic.
Static configuration SHALL NOT silently substitute for effective thread
context; any selected-only fallback MUST be explicit and labeled non-actual.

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

#### Scenario: Codex snapshots the current effective configuration

- **WHEN** a Codex workflow is about to declare Producer and its active thread
  has one valid latest effective model/reasoning context
- **THEN** the helper returns only the allowlisted structured facts and the
  workflow snapshots them into the declaration and durable evidence

#### Scenario: Codex configuration changes during a mutation run

- **WHEN** the active Codex thread changes effective model or reasoning after
  an earlier producer snapshot
- **THEN** the helper exposes the relevant transition and the workflow records
  truthful mixed-producer evidence without reducing it to one table row

#### Scenario: Current Codex configuration is not authoritative

- **WHEN** active thread identity, matching rollout state, required context,
  or supported record shape is missing, ambiguous, or malformed
- **THEN** the helper fails closed with a structured diagnostic and emits no
  session content or inferred producer value

#### Scenario: A later session inspects an earlier result

- **WHEN** the current Codex configuration differs from the producer snapshot
  carried by a completed result
- **THEN** the workflow keeps the carried snapshot as producer evidence and
  does not replace it with the helper's later current value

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

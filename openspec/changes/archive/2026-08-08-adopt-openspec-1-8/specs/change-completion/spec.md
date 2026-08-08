## ADDED Requirements

### Requirement: Exact-version completion inputs
Completion SHALL use the exact-version- and contract-preflighted OpenSpec runtime to load
schema-reported artifact paths, action context, Apply context files, Archive
context and operation guidance, strict validation, and CLI-reported task progress. It SHALL
treat every nested incomplete task as incomplete work and SHALL treat a validly
skipped specs artifact as satisfied without inventing a delta file.

Project context and operation guidance SHALL remain prompt inputs and SHALL NOT
waive acceptance, authority, validation, task, archive, roadmap, link, or
checkpoint guards.

#### Scenario: Nested task is incomplete
- **WHEN** OpenSpec reports an unchecked nested task in the selected tracked-tasks artifact
- **THEN** completion stops as incomplete unless the owner validly waives that exact repository prerequisite

#### Scenario: Archive guidance is returned
- **WHEN** supported Archive instructions provide current project context or operation guidance
- **THEN** completion considers it without changing any controlling guard, path, flag, or authority

## MODIFIED Requirements

### Requirement: Ordered specification and change archive
After guards pass, completion SHALL invoke the exact required global OpenSpec
transactional archive command with an explicit change name, `--json`, and
`--yes`. A valid `skip_specs: true` change SHALL archive without delta files;
an explicit archive-without-spec-update decision SHALL additionally use
`--skip-specs`. Completion SHALL never use `--no-validate` without an exact
owner override that names that prerequisite and risk.

Before invocation, completion SHALL preserve its accepted evidence, roadmap,
link, path, and checkpoint precomputations. It SHALL require strict validation,
stop on scenario-loss errors, and disposition every requirement-note loss or
other archive warning. It SHALL rely on upstream prepare-before-write,
rebuilt-spec validation, input-drift detection, transactional move, rollback,
and structured noninteractive diagnostics instead of separately reimplementing
those mechanics. Focused direct delta comparison SHALL remain required when an
upstream warning, a changed runtime contract, deliberate capability retirement,
or another unresolved archive-applicability fact prevents reliance on the
upstream result.

When an approved change removes the last requirement of a capability,
completion SHALL permit deletion only when valid
`retire_capabilities: true` metadata, accepted plan meaning, migration or
deletion proof, recovery evidence, and owner authority all match. It SHALL
verify the resulting accepted specifications and archived change before
applying the precomputed roadmap and link effects and creating the
completion-owned explicit-path checkpoint.

#### Scenario: Ordinary transactional archive succeeds
- **WHEN** all completion guards pass and the exact-version-preflighted archive command reports success
- **THEN** accepted specs reflect every approved delta, the active change exists only in the verified archive, and completion proceeds to its precomputed link, roadmap, evidence, and checkpoint effects

#### Scenario: Planning capabilities are migrated
- **WHEN** this change synchronizes the split planning delta
- **THEN** `change-initiation` and `change-update` contain every preserved planning requirement and the empty `change-planning-actions` capability is removed

#### Scenario: Change archive succeeds
- **WHEN** synchronization, migration verification, archive, final validation, and checkpoint review pass
- **THEN** accepted specs reflect the delivered behavior and the active change exists only in the verified archive

#### Scenario: Scenario loss is detected before mutation
- **WHEN** a `MODIFIED` requirement omits an accepted scenario
- **THEN** strict validation blocks archive and completion routes the plan defect without changing specs or moving the change

#### Scenario: Archive warns about lost notes
- **WHEN** the prepared merge reports that requirement notes would be lost
- **THEN** completion stops until the notes are preserved or the exact loss is knowingly dispositioned under applicable authority

#### Scenario: Capability is deliberately retired
- **WHEN** an accepted change removes a capability's final requirement and every retirement guard matches valid `retire_capabilities: true` metadata
- **THEN** upstream archive deletes the obsolete main spec and completion records the retired path, lost sections, recovery information, and verified successor state

#### Scenario: Retirement is undeclared or unsafe
- **WHEN** a merge would empty a capability without valid retirement authorization or would discard unaccounted content
- **THEN** archive and completion fail closed without inferring deletion

#### Scenario: Noninteractive archive needs another flag
- **WHEN** the archive command reports a structured blocked result with an exact rerun command
- **THEN** completion records the reason and requests any missing authority instead of parsing a prompt or retrying with broader options

#### Scenario: Archive transaction partially fails
- **WHEN** upstream archive reports a failed mutation or rollback
- **THEN** completion preserves and reports the exact active, archived, and accepted-spec state and does not begin roadmap or link mutation until recovery is qualified

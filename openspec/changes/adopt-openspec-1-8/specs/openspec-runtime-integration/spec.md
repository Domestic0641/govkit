## ADDED Requirements

### Requirement: Exact project-private OpenSpec runtime
The Governance Kit source repository SHALL invoke OpenSpec through one tracked
project-private runtime contract pinned to `@fission-ai/openspec` 1.8.0 and its
reviewed package integrity. The launcher SHALL require a supported Node.js
version, resolve the locked package entry directly, preserve exit status and
signals, disable telemetry and update checks, and isolate OpenSpec home,
configuration, data, cache, and temporary state below kit-owned paths.

The runtime SHALL NOT add a dependency or script to a product package, install
OpenSpec globally, read or modify the user's normal OpenSpec profile or default
store, self-update, or silently fall back to another OpenSpec executable.

#### Scenario: Private runtime is invoked
- **WHEN** a governed source workflow runs an OpenSpec command
- **THEN** the command reports version 1.8.0 and all OpenSpec-owned mutable state remains within the declared project-private boundary

#### Scenario: Runtime prerequisite is unavailable
- **WHEN** the locked package, integrity, supported Node.js version, or contained configuration is missing or inconsistent
- **THEN** the launcher fails before invoking another OpenSpec installation or changing project state

#### Scenario: User configuration is protected
- **WHEN** the private launcher runs status, instructions, validation, update, or archive
- **THEN** the user's normal OpenSpec configuration, default store, update setting, and telemetry state remain unchanged

### Requirement: Supported version-matched agent integration
The source repository SHALL generate its upstream OpenSpec integration through
supported OpenSpec 1.8 CLI and configuration surfaces. It SHALL use the shared
`.agents/skills/openspec-*` Codex location, skills-only delivery, and one
tracked custom workflow selection containing every upstream action composed by
the Governance Kit. It SHALL remove the superseded generated
`.codex/skills/openspec-*` tree after output parity and discovery are proved.

Because the generated skills declare and invoke bare `openspec`, the source
repository SHALL deterministically compose the exact generated 1.8 bytes so
every recognized executable CLI token invokes
`node .openspec-kit/bin/openspec.mjs` and the generated skill permission
declaration permits that command. The composition SHALL bind exact pristine
and composed hashes, preserve all other upstream workflow meaning, and fail on
an ambiguous executable token, any remaining executable bare invocation, or a
generated template shape not qualified by this version.

The integration SHALL NOT use a private or unexported initializer API,
monkeypatch upstream methods, hand-edit or copy stale generated text between
versions, apply an unbounded prose rewrite, or select the insufficient built-in
`core` profile.

#### Scenario: Required workflow set is generated
- **WHEN** the tracked OpenSpec 1.8 profile is applied to the source repository
- **THEN** every upstream workflow required by OSGK is discoverable under `.agents/skills/openspec-*`, excluded workflows are absent, and every executable command uses the private 1.8 launcher under its declared skill permission

#### Scenario: Generated command shape drifts
- **WHEN** pristine output contains an unknown or ambiguous executable OpenSpec token, permission declaration, or unqualified template hash
- **THEN** composition stops without installing or partially rewriting the generated workflow set

#### Scenario: Legacy generated integration is retired
- **WHEN** the 1.8 generated integration passes discovery and content checks
- **THEN** the former `.codex/skills/openspec-*` generated tree is removed without deleting custom or unrelated agent skills

#### Scenario: Supported surface cannot produce the integration
- **WHEN** the pinned CLI, tracked profile, or repository-local target cannot generate the required workflow set without private API access or user-global mutation
- **THEN** implementation stops for plan correction rather than adding a version-bound monkeypatch

### Requirement: Project-specific OpenSpec instruction inputs
The project SHALL keep concise durable project facts in
`openspec/config.yaml` context, artifact-specific content rules under `rules`,
and additive Apply or Archive advice under the matching `operations` guidance.
Governed workflows SHALL retrieve the current inputs through supported
artifact, Apply, and Archive instructions and apply them according to their
declared precedence.

Context and operation guidance SHALL NOT grant authority, change a resolved
path or CLI state, satisfy an artifact or task, replace built-in instructions,
or override Governance, the owner, or an approved plan. The project SHALL NOT
copy complete Governance procedures into OpenSpec configuration.

#### Scenario: Planning instructions carry project rules
- **WHEN** an artifact instruction is requested
- **THEN** it includes applicable project context and artifact rules without copying those inputs into the artifact as boilerplate

#### Scenario: Apply and archive receive operation inputs
- **WHEN** a governed workflow requests supported Apply or Archive instructions
- **THEN** it considers current project context and applicable operation guidance while preserving all controlling governance and CLI inputs

#### Scenario: Injected guidance conflicts with authority
- **WHEN** context or operation guidance conflicts with Governance, explicit owner direction, an approved plan, or CLI-controlled state
- **THEN** the governed workflow preserves the controlling input, reports the conflict, and does not treat guidance as permission or evidence

### Requirement: Qualified use of OpenSpec 1.8 lifecycle features
The Governance Kit SHALL use schema-reported concrete paths, action context,
`isPlanningComplete`, nested capability paths, and CLI-reported nested task
progress as the canonical OpenSpec mechanics for the selected root. It SHALL
allow `skip_specs: true` only for a reviewed change that preserves every
accepted behavior contract and `retire_capabilities: true` only for an
explicitly planned and authorized capability retirement.

The kit SHALL treat strict scenario-loss failures and archive note-loss
warnings as blocking until corrected or exactly dispositioned. It SHALL NOT
reorganize accepted specs merely to exercise nested paths or infer completion,
spec skipping, retirement, or archive success from filenames or local parsers.

#### Scenario: Nested capability remains stable
- **WHEN** a change uses `specs/<area>/<capability>/spec.md`
- **THEN** planning, validation, execution, review, and completion preserve the full schema-reported capability path

#### Scenario: Nested subtask remains incomplete
- **WHEN** any CLI-reported nested task checkbox is incomplete
- **THEN** governed completion treats the change as incomplete unless the exact prerequisite is validly waived

#### Scenario: Behavior-preserving change skips deltas
- **WHEN** initiation and Plan Review establish that a change alters no accepted behavior contract
- **THEN** valid `skip_specs: true` metadata satisfies the specs artifact without creating delta files

#### Scenario: Capability retirement is deliberate
- **WHEN** an approved change removes a capability's last requirement and declares `retire_capabilities: true`
- **THEN** completion permits the upstream retirement only after verifying scope, migration or deletion intent, recovery, evidence, and owner authority

#### Scenario: Archive would lose information
- **WHEN** strict validation reports scenario loss or archive reports a requirement-note loss warning
- **THEN** the workflow stops for correction or exact disposition before accepting archive success

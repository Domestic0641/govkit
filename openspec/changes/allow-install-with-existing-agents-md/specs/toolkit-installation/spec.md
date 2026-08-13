## ADDED Requirements

### Requirement: Clean installation accepts one qualified tracked root instruction file

For clean installation, an absent root `AGENTS.md` SHALL be created with the
canonical managed block. A tracked regular root `AGENTS.md` without an existing
OSGK managed block SHALL be an allowed project-owned input to the declared
managed-block operation and SHALL NOT be treated as a collision merely because
it is tracked. Assessment SHALL bind its original Git blob and the exact
planned post-merge hash. Apply SHALL preserve all project-owned bytes and add
exactly one canonical managed block before verifying the result and checkpoint.

This exception SHALL apply only to the exact tracked root `AGENTS.md` path and
only to the managed-block operation. Existing, duplicate, malformed, or
ambiguous managed markers; links or non-regular files; untracked input; Git
transform attributes; and every other tracked, untracked, exact, prefix,
payload, generated-workflow, projected-skill, configuration, public-plan, or
state collision SHALL continue to fail closed before target mutation.

#### Scenario: Existing project instructions are eligible for managed-block merge

- **WHEN** an otherwise clean-install target tracks one regular root `AGENTS.md` with project-owned content and no OSGK managed block
- **THEN** assessment binds the original blob, preserves collision checks for every other planned path, and produces the exact managed-block installation plan without writing the target

#### Scenario: Existing project instructions receive one managed block

- **WHEN** approved apply runs against the unchanged assessed target with a qualified tracked root `AGENTS.md`
- **THEN** the installer preserves all project-owned content byte-for-byte, adds exactly one canonical managed block, verifies the planned result, and checkpoints `AGENTS.md` only as the declared managed-block operation

#### Scenario: Existing managed markers remain non-clean

- **WHEN** root `AGENTS.md` already contains an OSGK marker, duplicate marker, or malformed managed-block boundary without valid recognized-current state
- **THEN** classification or managed-block validation fails closed and the tracked-file exception does not convert the target to clean-install

#### Scenario: Another planned path collides

- **WHEN** any planned path other than the qualified tracked root `AGENTS.md` input is already tracked, untracked, prefix-colliding, or project-owned
- **THEN** installation stops before mutation with the exact collision and does not generalize the managed-block exception

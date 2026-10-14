## ADDED Requirements

### Requirement: Target identity is the exact bare name

The Submission rule SHALL state that `--target` takes the exact bare catalog
name with no kind, `change/` prefix or path, and that the footer's
`kind / name` form is display format only. The command SHALL NOT normalize or
accept a prefixed identity.

#### Scenario: Prefixed identity is rejected

- **WHEN** a GOVERNED submission supplies `--target change/my-change`
- **THEN** it is rejected and no determination is validated

### Requirement: Invalid target identities keep their error code

A GOVERNED submission whose identity is not a valid slug SHALL fail with code
`frame-target-invalid`, not a fact-supplier failure.

#### Scenario: Prefixed identity keeps its code

- **WHEN** the agent submits `--target change/my-change`
- **THEN** the command fails with `frame-target-invalid`

### Requirement: Target errors give a recovery path

The fix for `frame-target-invalid` and `target-entry-incompatible` SHALL state
the bare identity rule, include the branch target line when one exists,
instruct the agent to run `./osgk actions facts --fact target.catalog`, and say
"Correct the identity and resubmit once; this counts as new evidence." It SHALL
NOT compute suggestions or select a target.

#### Scenario: Prefixed identity on a matching change branch

- **WHEN** the agent submits `--target change/my-change` on branch
  `change/my-change` with that change active
- **THEN** the fix includes
  `Current branch target: change my-change (use --target my-change)`, the
  catalog command and the resubmit sentence

#### Scenario: Incompatible target without a branch target

- **WHEN** a submission fails with `target-entry-incompatible` on a branch
  with no branch target
- **THEN** the fix omits the branch target line and includes the catalog
  command and the resubmit sentence

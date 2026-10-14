## ADDED Requirements

### Requirement: Target identity is the exact bare name

The Submission rule SHALL state that `--target` takes the exact bare name with
no kind, `change/` prefix or path: the catalog name for an existing target, or
the exact proposed name for an owner-authorized new target through its
creation entry. The footer's `kind / name` form SHALL be described as display
format only. The command SHALL NOT normalize or accept a prefixed identity.

#### Scenario: Prefixed identity is rejected

- **WHEN** a GOVERNED submission supplies `--target change/my-change`
- **THEN** it is rejected and no determination is validated

#### Scenario: New target is not required in the catalog

- **WHEN** an owner-authorized new change is submitted with its exact proposed
  name through Change Initiate
- **THEN** catalog absence alone does not reject it

### Requirement: Invalid target identities keep their error code

A structurally valid GOVERNED submission that reaches target validation with a
non-slug identity SHALL fail with `frame-target-invalid` before collecting
`target.selected`. Earlier parser and schema refusals SHALL retain their
existing codes and diagnostics.

#### Scenario: Prefixed identity keeps its code

- **WHEN** the agent submits `--target change/my-change`
- **THEN** the command fails with `frame-target-invalid`, not a fact-supplier failure

#### Scenario: Earlier input refusal is preserved

- **WHEN** the CLI receives an empty or whitespace-only target value
- **THEN** it retains the existing typed input refusal rather than `frame-target-invalid`

### Requirement: Target errors give a recovery path

The fix for `frame-target-invalid` and `target-entry-incompatible` SHALL
consist of the current branch target line when one exists, an instruction to
run `./osgk actions facts --fact target.catalog`, and "Correct the identity
and resubmit once; this counts as new evidence." It SHALL NOT compute
suggestions, select a target, or let branch guidance replace the original
error.

#### Scenario: Prefixed identity on a matching change branch

- **WHEN** the agent submits `--target change/my-change` on branch
  `change/my-change` with that change active
- **THEN** the fix includes
  `Current branch target: change my-change (use --target my-change)`, the
  catalog instruction and the resubmit sentence

#### Scenario: No branch target or hint unavailable

- **WHEN** the error occurs on a branch with no branch target, or the branch
  hint cannot be observed
- **THEN** the original error code is kept and the fix omits the branch line
  and includes the catalog instruction and the resubmit sentence

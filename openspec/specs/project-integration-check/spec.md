# project-integration-check Specification

## Purpose
Lets a project declare one verification command that Governance Kit workflows run before integration, and defines how the command is declared, run and reported.

## Requirements

### Requirement: A project declares at most one pre-integration check
A project MAY declare its pre-integration check in the tracked file `.osgk/integration-check.yaml`. The file SHALL contain `version: 1`, `command` as a non-empty list of strings, and optionally `timeout` as a positive integer number of seconds (default 900, maximum 3600). The helper SHALL read the file from the tree being checked: the index without `--ref`, the named commit with `--ref`, never an untracked file.

#### Scenario: Valid declaration
- **WHEN** the checked tree holds `version: 1` and `command: [node, scripts/check.mjs]`
- **THEN** the declaration is valid with the default timeout of 900 seconds

#### Scenario: Staged declaration in place
- **WHEN** the helper runs without `--ref` and the declaration is staged but not committed
- **THEN** the helper reads the staged declaration

### Requirement: An invalid declaration fails loudly
Any key other than `version`, `command` and `timeout`, a missing or wrong `version`, an empty `command` or a non-string element, an out-of-range `timeout`, or unparseable YAML SHALL make the declaration invalid, and the helper SHALL report `invalid-declaration` with the reason.

#### Scenario: Unknown key
- **WHEN** the file holds `version: 1`, a valid `command` and an extra key
- **THEN** the helper reports `invalid-declaration` with the reason

#### Scenario: Out-of-range timeout
- **WHEN** `timeout` is 0, negative, non-integer or above 3600
- **THEN** the declaration is invalid

### Requirement: The helper runs the declared command without a shell
`./osgk integration-check run` SHALL run the declared `command` directly, without a shell, in the checked tree's root, with the invoking user's environment. Only exit code 0 within the timeout SHALL be `pass`. A non-zero exit code, a timeout, a failure to start and an invalid declaration SHALL NOT be `pass`. On timeout the helper SHALL stop the command and its child processes.

#### Scenario: Command exits zero
- **WHEN** the declared command exits 0 within its timeout
- **THEN** the result is `pass`

#### Scenario: Command exits non-zero
- **WHEN** the declared command exits 3
- **THEN** the result is `fail` with exit code 3

#### Scenario: Command times out
- **WHEN** the command runs longer than its timeout
- **THEN** the helper stops it and reports `fail` with a timeout reason

#### Scenario: Command cannot start
- **WHEN** the first element of `command` is not an executable
- **THEN** the result is `fail` with a start-failure reason

### Requirement: The helper reports one result record
The helper SHALL print one record stating `status` (`pass`, `fail`, `none-declared` or `invalid-declaration`), the checked tree id, a SHA-256 digest of the declaration, the exit code when one exists, the duration, a reason when not `pass`, and the last at most 40 lines or 4000 characters of combined output with control characters other than newline removed. The helper SHALL exit 0 for `pass` and `none-declared`, and non-zero otherwise.

#### Scenario: Passing record
- **WHEN** the command passes
- **THEN** the record names the tree id and declaration digest and the helper exits 0

#### Scenario: Failing record
- **WHEN** the command fails
- **THEN** the record carries the capped, cleaned output tail and the helper exits non-zero

### Requirement: The helper checks only a clean defined tree in place
Without `--ref`, the helper SHALL run in the current checkout, SHALL report the tree id of the index, and SHALL refuse with a `dirty-checkout` failure, running nothing, when the checkout has unstaged changes or untracked non-ignored files.

#### Scenario: Dirty checkout
- **WHEN** a tracked file has an unstaged modification and no `--ref` is given
- **THEN** the helper reports a `dirty-checkout` failure, runs no command and exits non-zero

### Requirement: The helper checks a named commit in isolation
With `--ref <commit>`, the helper SHALL create a temporary detached worktree of that commit outside the repository, run there, report that commit's tree id, and remove the worktree whether the run passed, failed or timed out. With `--declaration-from <commit>` as well, it SHALL read the declaration from that commit instead of from `--ref` and run it in the `--ref` tree; the record SHALL name both commits.

#### Scenario: Reference run is isolated
- **WHEN** `--ref` names a commit
- **THEN** the command runs in a temporary detached worktree outside the repository, the checkout is unchanged, and the worktree is removed afterward

#### Scenario: Declaration from another commit
- **WHEN** `--ref C` and `--declaration-from T` are given
- **THEN** the helper runs `T`'s declaration in `C`'s tree and the record names both

### Requirement: No declaration leaves integration behaviour unchanged
When the checked tree has no `.osgk/integration-check.yaml`, the helper SHALL report `none-declared`, exit 0 and run nothing, and workflows SHALL record the single line `pre-integration check: none declared` and continue as before.

#### Scenario: Project without a declaration
- **WHEN** the checked tree has no `.osgk/integration-check.yaml`
- **THEN** the record has `status: none-declared`, the helper exits 0, and no command runs

### Requirement: The helper can check a tree that exists only in a temporary object store
The check library SHALL accept a `tree` id with a real `ref` commit and a temporary object store environment (object-directory variables only, never an index file). It SHALL create its detached worktree at `ref`, fill that worktree's own index and files with `tree` through the store, and otherwise behave as for any commit named with `--ref`; `HEAD` SHALL remain `ref`. The caller owns the store and its removal.

#### Scenario: Tree exists only in the temporary store
- **WHEN** the library is given a real `ref` commit, a `tree` that is present only in a supplied temporary object store, and that store's environment
- **THEN** it checks that tree in a detached worktree outside the repository whose `HEAD` is `ref`, runs the command so that `git rev-parse HEAD`, `git write-tree` (equal to the supplied tree id) and `git clone --local` of the worktree resolve there, removes the worktree and its metadata, and leaves the real object store unchanged

#### Scenario: No tree or environment supplied
- **WHEN** no tree or environment is supplied
- **THEN** behavior is unchanged from a `--ref` run

### Requirement: The record names the declaration commit
When a declaration is read from a commit other than the checked commit, the result record SHALL include the declaration commit id as well as the checked tree id and the declaration digest.

#### Scenario: Declaration from the default tip
- **WHEN** `--declaration-from T` is given with `--ref C`
- **THEN** the record names the checked tree id, `T`'s commit id and the digest of `T`'s declaration

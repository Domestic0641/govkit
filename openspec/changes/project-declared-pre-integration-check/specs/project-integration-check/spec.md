# Spec Delta

## Purpose

Lets a project declare one verification command that Governance Kit workflows run before integration, and defines how the command is declared, run and reported.

## ADDED Requirements

### Requirement: A project declares at most one pre-integration check in a committed file
A project MAY declare its pre-integration check in the committed file `.osgk/integration-check.yaml`. The file SHALL contain `version: 1`; `command`, a non-empty list of strings; and optionally `timeout`, a positive integer number of seconds (default 900, maximum 3600). Any other key, a missing or wrong `version`, an empty or non-string `command` element, an out-of-range `timeout` or unparseable YAML SHALL make the declaration invalid. The file SHALL be read from committed content, never from an untracked file.

#### Scenario: Valid declaration
- **WHEN** the committed file holds `version: 1` and `command: [node, scripts/check.mjs]`
- **THEN** the declaration is valid with the default timeout of 900 seconds

#### Scenario: Unknown key
- **WHEN** the file holds `version: 1`, a valid `command` and an extra key
- **THEN** the declaration is invalid and the helper reports `invalid-declaration` with the reason

#### Scenario: Out-of-range timeout
- **WHEN** `timeout` is 0, negative, non-integer or above 3600
- **THEN** the declaration is invalid

### Requirement: The helper runs the declared command without a shell and reports one record
`./osgk integration-check run` SHALL run the declared `command` directly, without a shell, in the checked-out tree's root, with the invoking user's environment, and SHALL print one result record. The record SHALL state `status` as `pass`, `fail`, `none-declared` or `invalid-declaration`; the tree id; a digest of the declaration; the exit code when one exists; the duration; and the last at most 40 lines or 4000 characters of combined output with control characters other than newline removed. Only exit code 0 within the timeout SHALL be `pass`. A non-zero exit code, a timeout, a failure to start and an invalid declaration SHALL NOT be `pass`. The helper SHALL exit 0 for `pass` and `none-declared`, and non-zero for every other status.

#### Scenario: Command exits zero
- **WHEN** the declared command exits 0 within its timeout
- **THEN** the record has `status: pass`, the helper exits 0, and the record names the tree id and declaration digest

#### Scenario: Command exits non-zero
- **WHEN** the declared command exits 3
- **THEN** the record has `status: fail`, exit code 3 and an output tail, and the helper exits non-zero

#### Scenario: Command times out
- **WHEN** the command runs longer than its timeout
- **THEN** the helper stops the command, reports `status: fail` with a timeout reason, and exits non-zero

#### Scenario: Command cannot start
- **WHEN** the first element of `command` is not an executable
- **THEN** the record has `status: fail` with a start-failure reason

### Requirement: The helper checks a defined tree
Without `--ref`, the helper SHALL run in the current checkout, require no unstaged changes and no untracked non-ignored files, and report the tree id of the index. With `--ref <commit>`, it SHALL create a temporary detached worktree of that commit outside the repository, read the declaration and run the command there, report that commit's tree id, and remove the worktree whether the run passed, failed or timed out. The helper SHALL refuse to run in a checkout with unstaged or untracked changes rather than report a tree it did not check.

#### Scenario: Dirty checkout
- **WHEN** a tracked file has an unstaged modification and no `--ref` is given
- **THEN** the helper reports a `dirty-checkout` failure, runs no command and exits non-zero

#### Scenario: Reference run is isolated
- **WHEN** `--ref` names a commit
- **THEN** the command runs in a temporary detached worktree outside the repository, the repository checkout is unchanged, and the worktree is removed afterward

### Requirement: No declaration leaves integration behaviour unchanged
When no `.osgk/integration-check.yaml` exists in the checked tree, the helper SHALL report `none-declared`, exit 0 and run nothing, and workflows SHALL record the single line `pre-integration check: none declared` and continue as they did before this capability.

#### Scenario: Project without a declaration
- **WHEN** the checked tree has no `.osgk/integration-check.yaml`
- **THEN** the record has `status: none-declared`, the helper exits 0, and no command runs

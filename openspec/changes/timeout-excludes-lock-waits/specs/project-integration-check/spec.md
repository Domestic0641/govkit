## ADDED Requirements

### Requirement: Host-lock waits do not count toward the timeout
For each run, the helper SHALL pass the command an `OSGK_LOCK_WAIT_FILE` path outside the checked tree, in which the command MAY write its total host-lock wait in seconds as one non-negative number. When the timeout elapses, the helper SHALL extend the deadline by the value in the file and, while the extended deadline is ahead, wait and check again. Anything other than one non-negative number SHALL count as zero. The extension SHALL NOT be capped.

#### Scenario: Wait covers the overrun
- **WHEN** a command runs 3 seconds under a 2-second timeout and its wait file reads `2`
- **THEN** the helper does not stop it, and the result is `pass` when it exits 0

#### Scenario: No wait file
- **WHEN** a command runs past its timeout and writes no wait file
- **THEN** the helper stops it at the timeout and reports `timed-out`

#### Scenario: Unusable wait file
- **WHEN** the wait file holds text that is not a non-negative number
- **THEN** the helper treats the wait as zero seconds

#### Scenario: Run time beyond the waits
- **WHEN** a command's elapsed time minus its reported waits passes the timeout
- **THEN** the helper stops it and reports `timed-out`

### Requirement: The Kit source repository's runner reports its lock waits
When `OSGK_LOCK_WAIT_FILE` is set and a heavy run in the Kit source repository waits for the host test lock, the runner SHALL add the seconds it waited to the number in that file. Runs that do not wait, nested runs and uncoordinated runs SHALL write nothing.

#### Scenario: A busy lock
- **WHEN** the integration check's command waits 30 seconds for the host test lock
- **THEN** the wait file's number increases by about 30

## MODIFIED Requirements

### Requirement: A project declares at most one pre-integration check
A project MAY declare its pre-integration check in the tracked file `.osgk/integration-check.yaml`. The file SHALL contain `version: 1`, `command` as a non-empty list of strings, optionally `timeout` as a positive integer number of seconds (default 300, maximum 600), and optionally `reuse-practice-pass` as a boolean (default `true`). The helper SHALL read the file from the tree being checked: the index without `--ref`, the named commit with `--ref`, never an untracked file.

#### Scenario: Valid declaration
- **WHEN** the checked tree holds `version: 1` and `command: [node, scripts/check.mjs]`
- **THEN** the declaration is valid with the default timeout of 300 seconds and practice-pass reuse allowed

#### Scenario: Staged declaration in place
- **WHEN** the helper runs without `--ref` and the declaration is staged but not committed
- **THEN** the helper reads the staged declaration

#### Scenario: Project opts out of reuse
- **WHEN** the declaration holds `reuse-practice-pass: false`
- **THEN** the declaration is valid and the helper never reuses a practice pass for it

### Requirement: An invalid declaration fails loudly
Any key other than `version`, `command`, `timeout` and `reuse-practice-pass`, a missing or wrong `version`, an empty `command` or a non-string element, an out-of-range `timeout`, a non-boolean `reuse-practice-pass`, or unparseable YAML SHALL make the declaration invalid, and the helper SHALL report `invalid-declaration` with the reason. For an integer `timeout` above 600, the reason SHALL name the 600-second maximum and the migration step: lower the timeout and report host-lock waits through `OSGK_LOCK_WAIT_FILE`.

#### Scenario: Unknown key
- **WHEN** the file holds `version: 1`, a valid `command` and an extra key
- **THEN** the helper reports `invalid-declaration` with the reason

#### Scenario: Out-of-range timeout
- **WHEN** `timeout` is 0, negative or non-integer
- **THEN** the declaration is invalid

#### Scenario: Timeout above the ceiling
- **WHEN** `timeout` is 3600
- **THEN** the helper reports `invalid-declaration` with a reason that names the 600-second maximum and `OSGK_LOCK_WAIT_FILE`

#### Scenario: Non-boolean opt-out
- **WHEN** `reuse-practice-pass` is not `true` or `false`
- **THEN** the declaration is invalid

### Requirement: The helper runs the declared command without a shell
`./osgk integration-check run` SHALL run the declared `command` directly, without a shell, in the checked tree's root, with the invoking user's environment plus `OSGK_LOCK_WAIT_FILE`. Only exit code 0 within the timeout, extended by reported host-lock waits, SHALL be `pass`. A non-zero exit code, a timeout, a failure to start and an invalid declaration SHALL NOT be `pass`. A timeout SHALL be reported as `timed-out`, not `fail`. On timeout the helper SHALL stop the command and its child processes.

#### Scenario: Command exits zero
- **WHEN** the declared command exits 0 within its timeout
- **THEN** the result is `pass`

#### Scenario: Command exits non-zero
- **WHEN** the declared command exits 3
- **THEN** the result is `fail` with exit code 3

#### Scenario: Command times out
- **WHEN** the command runs longer than its timeout plus its reported waits
- **THEN** the helper stops it and reports `timed-out` with a timeout reason

#### Scenario: Command cannot start
- **WHEN** the first element of `command` is not an executable
- **THEN** the result is `fail` with a start-failure reason

### Requirement: The helper reports one result record
The helper SHALL print one record stating `status` (`pass`, `reused`, `fail`, `timed-out`, `none-declared` or `invalid-declaration`), the checked tree id, the declaration's SHA-256 digest, the exit code when one exists, the duration, `lockWaitSeconds` (the whole seconds of reported host-lock wait, 0 when none) for every run that executed the command, a reason when not `pass`, and the last at most 40 lines or 4000 characters of combined output with control characters other than newline removed. It SHALL exit 0 for `pass`, `reused` and `none-declared`, and non-zero otherwise.

#### Scenario: Passing record
- **WHEN** the command passes
- **THEN** the record names the tree id, declaration digest and `lockWaitSeconds`, and the helper exits 0

#### Scenario: Failing record
- **WHEN** the command fails
- **THEN** the record carries the capped, cleaned output tail and the helper exits non-zero

#### Scenario: Timed-out record
- **WHEN** the command times out
- **THEN** the record has `status: timed-out`, the timeout reason and `lockWaitSeconds`, and the helper exits non-zero

#### Scenario: Reused record
- **WHEN** the helper reuses a practice pass
- **THEN** the record has `status: reused`, the checked tree id, `reusedFrom` (the practice tree id) and the reason, runs no command, and the helper exits 0

#### Scenario: Reuse not applied
- **WHEN** `--practice` is given and the helper runs the check
- **THEN** the record also carries `reuse: {applied: false, reason}`

### Requirement: Change Complete is the only lifecycle workflow that runs the declared check
Within the change lifecycle, only Change Complete SHALL run the declared pre-integration check, in its practice archive and at its pre-integration step. Change Execute SHALL NOT run the full declared check, in a first delivery or in any fix round, and Change Review SHALL NOT run it or check a recorded run of it. A change therefore runs the full check once at Change Complete, apart from any rerun Complete's own rules require. A `timed-out` result SHALL be routed in the same way as `fail`.

#### Scenario: Change with review fix rounds
- **WHEN** a change goes through a first delivery and two review fix rounds before Change Complete
- **THEN** the full declared check runs only at Change Complete

#### Scenario: Complete returns a failure
- **WHEN** Change Complete's check fails and the change returns to Change Execute
- **THEN** Execute reruns the failing part the record names, not the full check, and Complete runs the full check again when the change returns to it

#### Scenario: Complete returns a timeout
- **WHEN** Change Complete's check reports `timed-out`
- **THEN** the change returns to Change Execute exactly as for `fail`

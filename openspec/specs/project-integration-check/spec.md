# project-integration-check Specification

## Purpose
Lets a project declare one verification command that Governance Kit workflows run before integration, and defines how the command is declared, run and reported.

## Requirements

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
Any key other than `version`, `command`, `timeout` and `reuse-practice-pass`, a missing or wrong `version`, an empty `command` or a non-string element, an out-of-range `timeout`, a non-boolean `reuse-practice-pass`, or unparseable YAML SHALL make the declaration invalid, and the helper SHALL report `invalid-declaration` with the reason.

#### Scenario: Unknown key
- **WHEN** the file holds `version: 1`, a valid `command` and an extra key
- **THEN** the helper reports `invalid-declaration` with the reason

#### Scenario: Out-of-range timeout
- **WHEN** `timeout` is 0, negative or non-integer
- **THEN** the declaration is invalid

#### Scenario: Timeout above the ceiling
- **WHEN** `timeout` is 3600
- **THEN** the helper reports `invalid-declaration` with a reason that names the 600-second maximum and the migration step: lower the timeout and report host-lock waits through `OSGK_LOCK_WAIT_FILE`

#### Scenario: Non-boolean opt-out
- **WHEN** `reuse-practice-pass` is not `true` or `false`
- **THEN** the declaration is invalid

### Requirement: The helper runs the declared command without a shell
`./osgk integration-check run` SHALL run the declared `command` directly, without a shell, in the checked tree's root, with the invoking user's environment plus `OSGK_LOCK_WAIT_FILE`. Only exit code 0 within the timeout SHALL be `pass`. A non-zero exit code, a timeout (reported as `timed-out`), a failure to start and an invalid declaration SHALL NOT be `pass`. On timeout the helper SHALL stop the command and its child processes.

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
The helper SHALL print one record stating `status` (`pass`, `reused`, `fail`, `timed-out`, `none-declared` or `invalid-declaration`), the checked tree id, the declaration's SHA-256 digest, any exit code, the duration, `lockWaitSeconds` when the command ran, a reason when not `pass`, and an output tail: the last at most 40 lines or 4000 characters, without control characters other than newline. It SHALL exit 0 for `pass`, `reused` and `none-declared`, and non-zero otherwise.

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
When the checked tree has no `.osgk/integration-check.yaml`, the helper SHALL report `none-declared`, exit 0 and run nothing, and Change Complete SHALL record the single line `pre-integration check: none declared` and continue as before.

#### Scenario: Project without a declaration
- **WHEN** the checked tree has no `.osgk/integration-check.yaml`
- **THEN** the record has `status: none-declared`, the helper exits 0, and no command runs

### Requirement: The helper can check a tree that exists only in a temporary object store
The check library SHALL accept a `tree` id with a real `ref` commit and a temporary object store environment (object-directory variables only, never an index file), and SHALL check `tree` in a private temporary repository outside the real repository whose `HEAD` is `ref`, detached. The declared command SHALL run there with the caller's environment and no object-store variables added by the library; otherwise the check behaves as for a `--ref` run. The caller owns the store and its removal.

#### Scenario: Tree exists only in the temporary store
- **WHEN** the library is given a real `ref` commit, a `tree` that is present only in a supplied temporary object store, and that store's environment
- **THEN** it runs the command so that `git rev-parse HEAD` gives `ref`, `git write-tree` gives the supplied tree id and `git clone --local` of the checked directory succeeds, removes the private repository, and leaves the real repository's objects, refs and worktree list unchanged

#### Scenario: Private repository reaches objects, refs and config
- **WHEN** the library builds the private repository
- **THEN** it uses the real repository's object format, its own object alternates list the temporary store and the real object store, it mirrors the real repository's refs including symbolic refs such as `refs/remotes/origin/HEAD`, it copies the real repository's `remote.*` and `url.*` settings, and its own index and files hold `tree`

#### Scenario: Command environment carries no object-store variables
- **WHEN** the library runs the command for a tree in a temporary object store
- **THEN** neither `GIT_OBJECT_DIRECTORY` nor `GIT_ALTERNATE_OBJECT_DIRECTORIES` is set in the command's environment unless the caller's own environment set it

#### Scenario: Repository created by the command behaves normally
- **WHEN** the command creates its own Git repository, commits to it and makes a shallow clone of it with `git clone --depth 1 file://...`
- **THEN** the clone succeeds as it would outside the check

#### Scenario: No tree or environment supplied
- **WHEN** no tree or environment is supplied
- **THEN** behavior is unchanged from a `--ref` run

### Requirement: The record names the declaration commit
When a declaration is read from a commit other than the checked commit, the result record SHALL include the declaration commit id as well as the checked tree id and the declaration digest.

#### Scenario: Declaration from the default tip
- **WHEN** `--declaration-from T` is given with `--ref C`
- **THEN** the record names the checked tree id, `T`'s commit id and the digest of `T`'s declaration

### Requirement: The helper reuses a matching practice pass
With `--ref <commit>` and `--practice <path>` naming a saved practice-archive JSON, the helper SHALL report `reused`, running nothing, only when the practice passed and its listing rebuilds its tree id, `T` and the declarations are unchanged, no declaration opts out, and only the change's archived evidence differs. Otherwise it SHALL run the check and name the first failed condition.

#### Scenario: Only evidence differs
- **WHEN** the practice check passed, `T` is unchanged, the digests match, and every path whose mode or blob differs from the practice `checkedTree` listing is `openspec/changes/archive/<YYYY-MM-DD>-<change>/evidence.md` or under that directory's `evidence/`, `<change>` being the practice JSON's change name
- **THEN** the record is `reused` with `reusedFrom` set to the practice tree id and no command runs

#### Scenario: Practice did not pass
- **WHEN** the practice `integrationCheck.status` is not `pass`
- **THEN** the helper runs the check and the record names `practice-not-passed`

#### Scenario: Target moved
- **WHEN** the first parent of `--ref` differs from the practice `targetCommit`
- **THEN** the helper runs the check and the record names `target-changed`

#### Scenario: Declaration changed
- **WHEN** the declaration digests differ from the practice run digests
- **THEN** the helper runs the check and the record names `declaration-changed`

#### Scenario: Other path differs
- **WHEN** any path outside the practice change's archived `evidence.md` and `evidence/` differs
- **THEN** the helper runs the check and the record names `tree-differs` with that path

#### Scenario: Project opted out
- **WHEN** a declaration sets `reuse-practice-pass: false`
- **THEN** the helper runs the check and the record names `opted-out`

#### Scenario: Practice file unusable
- **WHEN** the practice file is missing, unreadable or lacks the listing
- **THEN** the helper runs the check and the record names `practice-unreadable`

#### Scenario: Listing does not match the practice tree
- **WHEN** the practice `checkedTree` listing does not rebuild the practice `treeId`
- **THEN** the helper runs the check and the record names `practice-unverified`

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

### Requirement: Host-lock waits do not count toward the timeout
For each run, the helper SHALL pass the command an `OSGK_LOCK_WAIT_FILE` path outside the checked tree. The command MAY write there its completed host-lock wait in seconds, plus `waiting-since <epoch-ms>` during a wait. When the timeout elapses, the helper SHALL extend the deadline by the completed and in-progress wait and, while that deadline is ahead, wait and check again. Other content SHALL count as zero. The extension SHALL NOT be capped.

#### Scenario: Wait covers the overrun
- **WHEN** a command runs 3 seconds under a 2-second timeout and its wait file reads `2`
- **THEN** the helper does not stop it, the result is `pass` when it exits 0, and the record's `lockWaitSeconds` is 2 (0 when no wait was reported)

#### Scenario: Wait in progress
- **WHEN** the timeout elapses while the wait file reads `0 waiting-since <t>` and `t` was 5 seconds ago
- **THEN** the helper extends the deadline by about 5 seconds and checks again then

#### Scenario: No wait file
- **WHEN** a command runs past its timeout and writes no wait file
- **THEN** the helper stops it at the timeout and reports `timed-out`

#### Scenario: Unusable wait file
- **WHEN** the wait file holds text that is not a non-negative number
- **THEN** the helper treats the wait as zero seconds

#### Scenario: Run time beyond the waits
- **WHEN** a command's elapsed time minus its reported waits passes the timeout
- **THEN** the helper stops it and reports `timed-out`

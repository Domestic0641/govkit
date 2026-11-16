## ADDED Requirements

### Requirement: A reused result is recorded as reused
Change Complete SHALL record a `reused` result as `pre-integration check: reused from <practice tree id>` with the integrated tree id and the reason, and SHALL NOT describe it as a pass on the integrated tree. For any other result it SHALL record the run with the helper's stated reason that reuse did not apply. An unavailable saved JSON SHALL NOT stop Complete; the helper then runs the check.

#### Scenario: Reuse recorded
- **WHEN** the helper reports `reused`
- **THEN** `evidence.md` says `reused from <practice tree id>` with the integrated tree id and reason, and never `pass` for that tree

#### Scenario: Reuse did not apply
- **WHEN** the helper runs the check because a condition failed
- **THEN** `evidence.md` records the run's result and the stated reason

## MODIFIED Requirements

### Requirement: The declared check runs on the prospective merged tree before the real archive
After the practice archive passes and before the real archive, Change Complete SHALL run the practice archive helper with `--run-integration-check`, which checks the tree of `T` merged with the change branch plus the practice archive and reports the tree id, `T`'s commit id, the declaration digests, the change name and the tree's listing (path, mode, blob). Complete SHALL save that JSON outside the repository. Every run SHALL pass or be exactly waived.

#### Scenario: Check passes on the merged tree
- **WHEN** the practice archive passes and the declared check passes on the merged tree
- **THEN** the helper reports the tree id, the `T` commit id, the declaration digests, the change name, the tree listing and `pass`, and Complete records them in the active `evidence.md`, saves the JSON, and may perform the real archive

#### Scenario: Default branch is ahead
- **WHEN** `T` is not an ancestor of the change branch
- **THEN** the helper checks the merged tree, not the change branch's own tree

#### Scenario: Nothing declared
- **WHEN** neither `T` nor the change branch declares a check
- **THEN** the helper reports `none-declared` and Complete records `pre-integration check: none declared` and continues

#### Scenario: Earlier practice check failed
- **WHEN** any earlier practice check does not pass
- **THEN** the helper runs no declared command and reports the earlier failure unchanged

#### Scenario: Real repository is untouched
- **WHEN** the helper finishes, whatever the result
- **THEN** the real repository has no new ref, worktree or temporary file, and the temporary object store is removed

#### Scenario: Declarations that run
- **WHEN** the check runs
- **THEN** the helper runs the declaration found in `T` (using `--declaration-from T`) and, when the change branch holds a different or newly added declaration, also that one

#### Scenario: Checked tree is applied on top of the real target commit
- **WHEN** the helper builds the checked tree
- **THEN** it checks out `T` in a detached worktree and replaces that worktree's index and files with the merged tree read from its temporary object store, so the checked `HEAD` is the real commit `T`, creates no commit and no ref, and runs the check there

#### Scenario: Declared check that clones the checkout
- **WHEN** the declared check clones the checked worktree with `git clone --local`
- **THEN** the clone succeeds and the gate result reflects only the declared check's own outcome

### Requirement: Completion checks the exact tree integration will produce
After its default-branch currency rechecks and before choosing the integration route, Change Complete SHALL check the prospective integrated tree: `C`'s tree when `T` is an ancestor of `C`, otherwise the conflict-free `git merge-tree --write-tree T C` result. It SHALL call the helper with `--ref` on a throwaway two-parent commit of that tree and `--practice` naming the saved practice JSON, which the helper may reuse, and SHALL record the tree id.

#### Scenario: Check passes on the integrated tree
- **WHEN** reuse does not apply and the declared check passes on the prospective integrated tree
- **THEN** Complete records the result with the tree id and the reason reuse did not apply, and proceeds to route selection

#### Scenario: Practice pass reused
- **WHEN** the helper reports `reused` for every declaration it would run
- **THEN** Complete records `pre-integration check: reused from <practice tree id>` with the integrated tree id and reason, never `pass`, and proceeds to route selection

#### Scenario: Default branch has moved
- **WHEN** `T` is not an ancestor of `C`
- **THEN** Complete checks the merged prospective tree rather than `C`'s tree

### Requirement: The integration-step rerun is a separate result
The result of the check at the pre-integration step SHALL be its own result. A pre-archive `pass` MAY be reused there only as a `reused` result decided by the helper; a pre-archive waiver SHALL NOT carry over. Change Complete SHALL integrate only a tree whose pre-integration-step result passed, was reused, or was exactly waived.

#### Scenario: Rerun fails after the archive
- **WHEN** the rerun at the pre-integration step fails
- **THEN** Complete treats the change as archived with a failing check and follows the archived-failure recovery requirement

#### Scenario: Earlier waiver does not carry over
- **WHEN** the pre-archive result was waived and the pre-integration-step run fails
- **THEN** that failure needs a new exact waiver naming its own tree id

### Requirement: Completion runs every distinct declaration
Complete SHALL run the declaration found in `T` (using `--declaration-from T`) and, when `C` holds a different or newly added declaration, SHALL also run `C`'s. Every run SHALL end `pass` or `reused`, or be exactly waived. When neither declares a check, Complete SHALL record `pre-integration check: none declared` and proceed.

#### Scenario: Change adds the declaration
- **WHEN** `T` has no declaration and `C` adds one
- **THEN** Complete runs `C`'s declaration

#### Scenario: Change weakens the declaration
- **WHEN** `T` and `C` hold different declarations
- **THEN** Complete runs both and each must end `pass` or `reused`

#### Scenario: Nothing declared
- **WHEN** neither `T` nor `C` declares a check
- **THEN** Complete records `pre-integration check: none declared` and proceeds

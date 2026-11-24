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
- **THEN** it checks out `T` with a detached `HEAD` in a private temporary repository outside the real repository and replaces that checkout's index and files with the merged tree read from its temporary object store, so the checked `HEAD` is the real commit `T`, creates no commit and no ref, and runs the check there

#### Scenario: Declared check that clones the checkout
- **WHEN** the declared check clones the checked checkout with `git clone --local`
- **THEN** the clone succeeds and the gate result reflects only the declared check's own outcome

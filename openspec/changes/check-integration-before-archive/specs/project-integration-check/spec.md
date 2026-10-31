## ADDED Requirements

### Requirement: The helper can check a tree that exists only in a temporary object store
The check library SHALL accept an environment that names a temporary Git object store (object-directory variables only, never an index file), SHALL create its detached worktree, read the declaration and run the declared command through that environment, and SHALL otherwise behave as for any commit named with `--ref`. A caller that supplies the environment owns the store and its removal.

#### Scenario: Commit exists only in the temporary store
- **WHEN** the library is given a commit that is present only in a supplied temporary object store, and that store's environment
- **THEN** it checks that commit's tree in a detached worktree outside the repository, runs the command so that `git rev-parse HEAD` and `git status` resolve there, removes the worktree and its metadata, and leaves the real object store unchanged

#### Scenario: No environment supplied
- **WHEN** no environment is supplied
- **THEN** behavior is unchanged from a `--ref` run

### Requirement: The record names the declaration commit
When a declaration is read from a commit other than the checked commit, the result record SHALL include the declaration commit id as well as the checked tree id and the declaration digest.

#### Scenario: Declaration from the default tip
- **WHEN** `--declaration-from T` is given with `--ref C`
- **THEN** the record names the checked tree id, `T`'s commit id and the digest of `T`'s declaration

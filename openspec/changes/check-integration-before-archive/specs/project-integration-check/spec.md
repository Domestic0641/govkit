## ADDED Requirements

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

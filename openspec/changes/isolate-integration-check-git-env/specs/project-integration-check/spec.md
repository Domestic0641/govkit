## MODIFIED Requirements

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

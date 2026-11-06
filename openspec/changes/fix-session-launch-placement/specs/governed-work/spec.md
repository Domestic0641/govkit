## ADDED Requirements

### Requirement: Change Initiate launches name their target from any checkout
With owner approval, `start --entry osgk-change-initiate --target <name>` SHALL launch the Initiate continuation from any checkout of the project. With one registered `change/<name>` worktree at the default-branch HEAD, the helper SHALL bind the change, branch and checkpoint from it and launch there under the existing placement checks. With none, it SHALL launch into the default workspace under the non-change safeguards. Approval is Initiate's existing approval on both routes.

#### Scenario: Default-branch caller with a registered worktree
- **WHEN** an agent in the primary checkout on the default branch runs `start --entry osgk-change-initiate --target <name>` with recorded approval and `change/<name>` has one registered worktree whose workspace is titled `change/<name>` with `worktree` isolation
- **THEN** the helper launches with `--workspace` set to that workspace, the observed cwd is the change worktree, and the packet names `change/<name>` at that worktree's HEAD

#### Scenario: No worktree yet
- **WHEN** the same command runs and `change/<name>` has no registered worktree
- **THEN** the helper launches into the project's default workspace, and the packet names target `<name>`, entry `osgk-change-initiate`, the primary checkout's branch and commit, and the source session with Initiate's confirmed-meaning wording

#### Scenario: Worktree HEAD differs from the default branch
- **WHEN** the registered `change/<name>` worktree's HEAD differs from the primary checkout's default-branch HEAD
- **THEN** no Paseo command runs and the helper refuses with the manual handoff

#### Scenario: Approval source
- **WHEN** either route launches
- **THEN** the approval is Initiate's approval of the confirmed planning meaning, with the `always-ask` statement yes when it applies, and the non-change request-or-offer rule does not apply

### Requirement: Named Initiate launches keep their guards
The helper SHALL refuse a named Initiate launch before any Paseo command when the name is not kebab-case, when the caller is on a `change/*` branch for a different change, or when the worktree lookup fails. Without `--target`, Initiate and every other entry SHALL behave as before. Both routes SHALL still require the source-session reference.

#### Scenario: Caller on a different change branch
- **WHEN** an agent on `change/<other>` runs `start --entry osgk-change-initiate --target <name>`
- **THEN** no Paseo command runs and the helper refuses with the manual handoff

#### Scenario: Invalid target name
- **WHEN** `--target` is not a kebab-case name
- **THEN** no Paseo command runs and the helper refuses with the manual handoff

#### Scenario: Worktree lookup fails
- **WHEN** the registered-worktree lookup fails or the checkout cannot be inspected
- **THEN** no Paseo command runs and the helper refuses with the manual handoff

#### Scenario: No target
- **WHEN** `start --entry osgk-change-initiate` runs without `--target`
- **THEN** the helper derives the change from the caller's branch exactly as before, and from the default branch it still refuses with `handoff-authority-or-identity-missing`

#### Scenario: Source session unreadable
- **WHEN** either route runs without a readable source session
- **THEN** no session starts and the manual handoff is returned

## MODIFIED Requirements

### Requirement: Direct launches name the workspace and verify the cwd
Every direct `paseo run` SHALL pass `--workspace <id>` for the intended workspace, taken from `paseo workspace ls --json`, and SHALL start the session with a short hold message only, never the intended prompt. The agent SHALL compare the new session's cwd from `paseo inspect <id> --json` with the intended workspace's cwd. On a mismatch it SHALL stop that session and report the mismatch. On a match it SHALL give the owner the prompt to send. The agent SHALL NOT `paseo send` it.

#### Scenario: Direct launch names the workspace
- **WHEN** an agent runs an approved direct `paseo run`, including from inside an agent-scoped session in a change worktree
- **THEN** the command passes `--workspace <id>` for the intended workspace and does not rely on `--cwd` or the caller's workspace

#### Scenario: Direct launch holds the prompt for the owner
- **WHEN** an agent runs an approved direct `paseo run`
- **THEN** the session starts with a hold message only, and after `paseo inspect` shows the intended workspace's cwd the agent gives the owner the prompt and runs no `paseo send`

#### Scenario: Direct launch lands in the wrong place
- **WHEN** `paseo inspect` shows the new session's cwd differs from the intended workspace's cwd
- **THEN** the agent stops the session, sends it nothing, and reports the mismatch to the owner

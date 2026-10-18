## ADDED Requirements

### Requirement: Published cleanup fast-forwards the local default
After verifying the remote default tip T in published mode, `./osgk branch-cleanup`
SHALL advance the local default branch to T only by a pure fast-forward: a
guarded ref update when no worktree holds it, or a fast-forward-only merge that
never overwrites ignored files in a clean, idle primary checkout that is not
the invoking or startup checkout. Otherwise it SHALL leave the local default
unchanged. This is the only effect in the primary checkout; its protection from
removal is unchanged.

#### Scenario: Unoccupied local default is behind
- **WHEN** published cleanup runs, the local default is a strict ancestor of T and no worktree holds it
- **THEN** the local default ref moves to T, guarded by its observed old value, and `localDefault.status` is `advanced`

#### Scenario: Clean main checkout holds the default
- **WHEN** the primary checkout holds the default branch, is not the invoking or startup checkout, has no uncommitted tracked changes and no operation in progress, and its default is behind T
- **THEN** a fast-forward-only merge advances it to T, untracked and ignored files are unchanged, and `localDefault.status` is `advanced`

#### Scenario: Local default is already current
- **WHEN** the local default already equals T
- **THEN** no effect occurs and `localDefault.status` is `current`

#### Scenario: Fast-forward is not safe
- **WHEN** the local default has commits not in T, is absent, or the holding checkout has uncommitted tracked changes, an operation in progress, untracked or ignored files in T's way, is a non-primary worktree, or is the invoking or startup checkout
- **THEN** the local default and that checkout are unchanged and `localDefault.status` is `retained` with the specific reason

### Requirement: Local default outcome is reported and never blocks
The `osgk-branch-cleanup/v1` result SHALL include `localDefault` with status
`advanced`, `current`, `retained` or `not-applicable`, the before and observed
after tips, and the reason; human output SHALL show it on one line. No
local-default outcome, including a failed or unverifiable update, SHALL change
the cleanup or integration status or exit code. Inventory and local-only modes
SHALL make no local-default change.

#### Scenario: Update fails or cannot be verified
- **WHEN** the fast-forward command fails or the ref does not verify at T afterwards
- **THEN** `localDefault.status` is `retained` with the observed tip and reason, and the cleanup and integration status and exit code are what they would otherwise be

#### Scenario: Inventory and local-only modes
- **WHEN** cleanup runs with `--dry-run` or `--local-only`, including a local-only run that stops on its own validation
- **THEN** no local-default change occurs and `localDefault.status` is `not-applicable`

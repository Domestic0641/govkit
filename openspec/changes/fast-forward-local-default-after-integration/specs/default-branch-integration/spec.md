## ADDED Requirements

### Requirement: Published cleanup fast-forwards the local default
After verifying the remote default tip T in published mode, `./osgk branch-cleanup`
SHALL advance the local default branch to T only by a pure fast-forward: a
guarded ref update when no worktree holds it, or a fast-forward-only merge in a
clean, idle primary checkout that is not the invoking or startup checkout.
Otherwise it SHALL leave the local default unchanged. It SHALL NOT reset, stash,
force, switch branches or touch untracked files.

#### Scenario: Unoccupied local default is behind
- **WHEN** published cleanup runs, the local default is a strict ancestor of T and no worktree holds it
- **THEN** the local default ref moves to T, guarded by its observed old value, and `localDefault.status` is `advanced`

#### Scenario: Clean main checkout holds the default
- **WHEN** the primary checkout holds the default branch, is not the invoking or startup checkout, has no uncommitted tracked changes and no operation in progress, and its default is behind T
- **THEN** a fast-forward-only merge advances it to T, untracked files are unchanged, and `localDefault.status` is `advanced`

#### Scenario: Local default is already current
- **WHEN** the local default already equals T
- **THEN** no effect occurs and `localDefault.status` is `current`

#### Scenario: Fast-forward is not safe
- **WHEN** the local default has commits not in T, is absent, or the holding checkout has uncommitted tracked changes, an operation in progress, is a non-primary worktree, or is the invoking or startup checkout
- **THEN** the local default and that checkout are unchanged, `localDefault.status` is `retained` with the specific reason, and the cleanup status is not reported as a failure

### Requirement: Cleanup reports local default currency
The `osgk-branch-cleanup/v1` result SHALL include `localDefault` with status
`advanced`, `current`, `retained` or `not-applicable`, the before and after
tips, and the reason. Inventory (`--dry-run`) and local-only modes SHALL make no
local-default change. An uncertain local-default effect SHALL make the cleanup
status `partial`.

#### Scenario: Inventory and local-only modes
- **WHEN** cleanup runs with `--dry-run` or `--local-only`
- **THEN** no local-default change occurs and `localDefault.status` is `not-applicable`

#### Scenario: Local update result is uncertain
- **WHEN** the fast-forward command fails or the ref does not verify at T afterwards
- **THEN** `localDefault.status` is `retained` with the observed tip and reason, and the cleanup status is `partial`

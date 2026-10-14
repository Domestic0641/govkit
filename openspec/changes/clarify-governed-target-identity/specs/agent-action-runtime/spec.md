## ADDED Requirements

### Requirement: Branch target fact shows the bare change identity

The runtime SHALL provide a `git.branch-target` fact delivered with
`git.branch` in Establish and Continue. When the current branch is
`change/<name>`, `<name>` is a valid identity, and `openspec/changes/<name>` is
an active change directory in the current checkout, the fact SHALL render
`Current branch target: change <name> (use --target <name>)`. Otherwise it
SHALL render `No branch target`. The fact SHALL NOT read the full target
catalog, select a target or grant authority.

#### Scenario: Active change branch

- **WHEN** the branch is `change/my-change` and `openspec/changes/my-change`
  is an active change
- **THEN** the fact renders `Current branch target: change my-change (use --target my-change)`

#### Scenario: No matching active change

- **WHEN** the branch is the default branch, HEAD is detached, or the branch is
  `change/<name>` with no active change directory (absent or archived only)
- **THEN** the fact renders `No branch target`

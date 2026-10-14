## ADDED Requirements

### Requirement: Branch target fact shows the bare change identity

The runtime SHALL provide a `git.branch-target` fact delivered with
`git.branch` in Establish and Continue. It SHALL report a branch target only
when the current branch is `change/<name>`, `<name>` is a valid identity other
than `archive`, and `openspec/changes/<name>/.openspec.yaml` is a regular,
non-symlink file beneath real, non-symlink directories in the current checkout.

#### Scenario: Active change branch

- **WHEN** the branch is `change/my-change` and that change has a valid marker
- **THEN** the fact renders `Current branch target: change my-change (use --target my-change)`

#### Scenario: No qualifying change

- **WHEN** the branch is the default branch, HEAD is detached, the branch is
  `change/archive`, or `change/<name>` has no qualifying marker (absent,
  archived only, markerless or symlinked)
- **THEN** the fact renders `No branch target`

### Requirement: Branch target fact stays bounded evidence

The `git.branch-target` fact SHALL use bounded named-path checks only. It
SHALL NOT read the full target catalog, select a target or grant authority,
and SHALL report an observation failure as unknown rather than as absence.

#### Scenario: Observation failure is not absence

- **WHEN** the named-path checks fail for a reason other than a missing path
- **THEN** the fact reports an unknown observation, not `No branch target`

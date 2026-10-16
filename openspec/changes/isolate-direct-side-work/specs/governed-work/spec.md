## ADDED Requirements

### Requirement: DIRECT side work during a governed change is isolated
DIRECT work unrelated to an active governed change SHALL go on
`direct/<slug>` from the verified default tip in its own temporary plain Git
worktree, never on the change branch or in the change worktree; this lane is
its qualified default placement. One owner
approval SHALL cover its commit, `./osgk integrate` and cleanup. The change
branch SHALL receive it only through its next ordinary default merge.

#### Scenario: Side fix during an active change
- **WHEN** the owner approves an unrelated DIRECT fix while a governed change is active
- **THEN** the fix is committed on `direct/<slug>` in a separate worktree from the default tip, integrated and cleaned up under that one approval, and the change branch's commits are unchanged

#### Scenario: Change branch picks up the fix
- **WHEN** the change workflow next merges the default branch into the change branch
- **THEN** the fix arrives through that merge and no other route; no cherry-pick, rebase or automatic merge onto the change branch occurs

#### Scenario: No active governed change
- **WHEN** the owner approves DIRECT work and no governed change is active
- **THEN** the existing DIRECT rules apply unchanged

#### Scenario: Integration or cleanup stops
- **WHEN** `./osgk integrate` or `./osgk branch-cleanup` stops or retains state
- **THEN** the side branch and worktree are kept and the stop is reported; nothing moves to the change branch

## MODIFIED Requirements

### Requirement: Supporting direct and documentation paths remain outside governed frame authority
DIRECT SHALL store only its descriptive mode, no governed
target/entry/scope/grant. Exact action and scope SHALL stay within explicit
informed bounded owner direction; recommend GOVERNED unless the owner
explicitly requests DIRECT for this work; explicit DIRECT needs no repeated
recommendation or mode confirmation, but explain
outside-planning/review/acceptance implications and ensure informed bounded
scope approval before effects.

#### Scenario: Two separate direct edits
- **WHEN** the owner requests one edit then a materially different edit
- **THEN** each has exact fresh scope; reassess departure as needed and never persist file target or reusable grant

#### Scenario: Direct edit from change worktree
- **WHEN** a direct mutation is requested in a change worktree
- **THEN** unrelated work uses the isolated `direct/<slug>` route, work belonging to the change returns to the change's workflow, nothing is committed on the change branch outside that workflow, and the agent stops if neither route can be qualified

#### Scenario: Governed behavior disguised as direct work
- **WHEN** an edit has protected implications without informed bounded approval
- **THEN** explain implications, recommend GOVERNED and perform no unapproved effect

#### Scenario: Informed bounded direct choice
- **WHEN** after concrete warning and GOVERNED recommendation the owner knowingly selects exact DIRECT scope
- **THEN** permit only that qualified scope under remaining artifact/placement/security/publication gates; mode grants nothing

#### Scenario: Standalone documentation
- **WHEN** the owner approves qualified standalone documentation
- **THEN** Manage Documentation owns admission within DIRECT, with no fifth mode or documentation entry

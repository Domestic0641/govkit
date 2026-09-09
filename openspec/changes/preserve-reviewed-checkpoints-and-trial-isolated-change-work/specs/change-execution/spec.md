## ADDED Requirements

### Requirement: Change Execute resumes the bound isolated workspace

Change Execute SHALL enter or resume the branch bound by Change Initiate,
verify its trusted stable-plan checkpoint and current tip, and keep delivery
and remediation on that lineage. It SHALL exclude unrelated active-checkout
work and SHALL NOT create a second change branch, nested worktree, automatic
rebase, or conflict resolution. A Codex managed worktree SHALL attach the
branch only when authorized and available there or use Handoff when the branch
must move to Local. A Paseo run SHALL reuse a matching workspace or create the
bound branch from verified `origin/<default>` using committed setup/teardown
configuration when required. A Pi session SHALL start or resume with the
target worktree as its initial working directory unless direct version proof
establishes a complete safe mid-session move.

#### Scenario: Execute resumes an existing bound worktree
- **WHEN** one matching governed workspace contains the stable plan tip
- **THEN** Execute uses it and verifies repository, worktree, branch, and `HEAD` before consequential commands

#### Scenario: Pi mid-session move is unproven
- **WHEN** the installed Pi version is not directly proven to update agent commands, Git identity, autocomplete, and displayed branch after a cwd change
- **THEN** Execute starts or resumes a fresh Pi session whose initial working directory is the governed worktree

#### Scenario: Unrelated checkout is dirty
- **WHEN** unrelated active work exists outside the governed worktree and does not affect the change's paths or evidence
- **THEN** Execute leaves it untouched and excludes it from staging, validation claims, and the delivery checkpoint

#### Scenario: Execution supplies a declared cross-change trial candidate
- **WHEN** the stable plan declares optional compatibility work or ordinary qualification selects this change to satisfy another change's bounded deferred observation
- **THEN** Execute preserves its own bound branch, checkpoints an exact candidate tip, and hands the composition inputs and evidence obligations to the shared disposable-trial procedure without integrating either change

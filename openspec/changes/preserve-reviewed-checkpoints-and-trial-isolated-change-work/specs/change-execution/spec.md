## ADDED Requirements

### Requirement: Change Execute resumes the bound isolated workspace

Change Execute SHALL enter or resume the branch bound by Change Initiate,
verify its trusted stable-plan checkpoint and current tip, and keep delivery
and remediation on that lineage. It SHALL exclude unrelated active-checkout
work and SHALL NOT create a second change branch, nested worktree, automatic
rebase, or conflict resolution. Initial creation SHALL use the qualified base;
first publication SHALL resolve an authorized repository and same-named
destination independently of any absent or inappropriate upstream; and
resumption SHALL materialize the established branch at its qualified change
checkpoint. If that checkpoint was never published and is unavailable, Execute
SHALL report that limitation and SHALL NOT recreate the change from the default
branch. A Codex managed worktree SHALL attach the branch only when authorized
and available there or use Handoff when the branch must move to Local. A Paseo
run SHALL reuse a matching workspace or use checkout-branch for the established
branch. A Pi session SHALL start or resume with the
target worktree as its initial working directory unless direct version proof
establishes a complete safe mid-session move.

#### Scenario: Execute resumes an existing bound worktree
- **WHEN** one matching governed workspace contains the stable plan tip
- **THEN** Execute uses it and verifies repository, worktree, branch, and `HEAD` before consequential commands

#### Scenario: First publication has no suitable upstream
- **WHEN** authorized first publication finds no upstream or an upstream that targets the default branch
- **THEN** Execute resolves the authorized repository and same-named destination independently, configures only the qualified association when needed, and uses exact non-force publication with independent tip verification

#### Scenario: Remote-only resumption
- **WHEN** the qualified published change checkpoint exists remotely but no local workspace exists
- **THEN** Execute materializes the established branch at that exact checkpoint instead of branching from the current default branch

#### Scenario: Unpublished checkpoint is unavailable
- **WHEN** resumption occurs on another machine and the qualified checkpoint was never published or otherwise transferred
- **THEN** Execute reports the unavailable checkpoint and stops without reconstructing the change from the default branch

#### Scenario: Pi mid-session move is unproven
- **WHEN** the installed Pi version is not directly proven to update agent commands, Git identity, autocomplete, and displayed branch after a cwd change
- **THEN** Execute starts or resumes a fresh Pi session whose initial working directory is the governed worktree

#### Scenario: Unrelated checkout is dirty
- **WHEN** unrelated active work exists outside the governed worktree and does not affect the change's paths or evidence
- **THEN** Execute leaves it untouched and excludes it from staging, validation claims, and the delivery checkpoint

#### Scenario: Execution supplies a declared cross-change trial candidate
- **WHEN** the stable plan declares optional compatibility work or ordinary qualification selects this change to satisfy another change's bounded deferred observation
- **THEN** Execute preserves its own bound branch, checkpoints an exact candidate tip, and hands the composition inputs and evidence obligations to the shared disposable-trial procedure without integrating either change

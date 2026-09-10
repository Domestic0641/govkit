## MODIFIED Requirements

### Requirement: Change Execute resumes the bound isolated workspace

Change Execute SHALL enter or resume the branch bound by Change Initiate, verify its trusted stable-plan checkpoint and current tip, and keep delivery and remediation on that lineage. It SHALL exclude unrelated active-checkout work and SHALL NOT create a second change branch, nested worktree, automatic rebase, or conflict resolution. Initial creation SHALL use the qualified base; first publication SHALL resolve an authorized repository and same-named destination independently of any absent or inappropriate upstream; and resumption SHALL materialize the established branch at its qualified change checkpoint. If that checkpoint was never published and is unavailable, Execute SHALL report that limitation and SHALL NOT recreate the change from the default branch.

Execute SHALL apply the selected publication cadence to durable execution checkpoints. `Manual` SHALL publish none without separate exact authority. `Balanced` SHALL keep speculative checkpoints local and publish the exact checkpoint required for Paseo or another remote consumer. `Always` SHALL publish each durable checkpoint after its local validation. Every publication SHALL preserve predecessors, use exact non-force refs, verify the expected remote predecessor and resulting tip, and stop on ambiguity or divergence.

A Codex managed worktree SHALL attach the branch only when authorized and available there or use Handoff when the branch must move to Local. A Paseo run SHALL reuse a matching workspace or use checkout-branch for the established branch. Before Paseo presents or reviews the branch as bounded, Execute SHALL verify that Paseo's published comparison base contains the qualified branch base. Under `balanced` or `always`, it SHALL publish the authorized base needed for a truthful comparison; under `manual`, it SHALL publish only with separate exact authority. A verified sufficient base SHALL be reported as current under every policy. Only an insufficient or unknown relationship that cannot be corrected safely SHALL be identified as unable to establish that the displayed diff belongs only to the change. A Pi session SHALL start or resume with the target worktree as its initial working directory unless direct version proof establishes a complete safe mid-session move.

#### Scenario: Execute resumes an existing bound worktree
- **WHEN** one matching governed workspace contains the stable plan tip
- **THEN** Execute uses it and verifies repository, worktree, branch, and `HEAD` before consequential commands

#### Scenario: First publication has no suitable upstream
- **WHEN** authorized first publication finds no upstream or an upstream that targets the default branch
- **THEN** Execute resolves the authorized repository and same-named destination independently, configures only the qualified association when needed, and uses exact non-force publication with independent tip verification

#### Scenario: Balanced execution publishes for Paseo reliance
- **WHEN** `balanced` is selected and Paseo needs the exact execution checkpoint remotely
- **THEN** Execute publishes and verifies that checkpoint while leaving unrelated speculative checkpoints local

#### Scenario: Always execution publishes a durable checkpoint
- **WHEN** `always` is selected and Execute creates a validated durable checkpoint
- **THEN** Execute publishes and verifies that exact checkpoint before continuing past the publication boundary

#### Scenario: Paseo comparison base is stale under manual
- **WHEN** `manual` is selected, the published default branch does not contain the governed branch's qualified base, and no exact push is authorized
- **THEN** Execute performs no remote mutation and reports that Paseo's displayed diff cannot establish the change's bounded contents

#### Scenario: Paseo comparison base is current under manual
- **WHEN** `manual` is selected and the published default branch contains the governed branch's qualified base
- **THEN** Execute reports the relationship as current and may treat the displayed comparison as bounded without performing a remote mutation

#### Scenario: Manual publication is separately authorized
- **WHEN** `manual` is selected and the owner exactly authorizes the safe publication needed to correct an insufficient Paseo comparison base
- **THEN** Execute publishes and verifies only the authorized refs and then reassesses the actual comparison relationship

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

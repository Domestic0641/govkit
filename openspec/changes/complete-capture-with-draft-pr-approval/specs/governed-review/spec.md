## MODIFIED Requirements

### Requirement: Approved improvement captures receive one local checkpoint

The shared Operations checkpoint framework SHALL own local checkpoint selection, exact-path staging, validation, commit creation, and stop handling for both governed workflow runs and approved non-lifecycle local writes. Improvement Capture SHALL be a thin consumer of that framework and SHALL NOT define or invoke a parallel checkpoint procedure.

Before asking the owner to approve a new or enhanced packet, Improvement Capture SHALL disclose that the local effects include one commit and SHALL name the proposed `improvement: <short description>` message. After it authors the packet and verifies that its paths, file set, material content, boundaries, and effects match the settled owner-approved result, it SHALL stage only those exact packet paths, inspect the staged names and diff, run proportionate validation, and create that local commit before reporting the capture as durable. Separable unrelated dirt SHALL remain unstaged. Failed validation, an unavailable Git repository or identity, a failed commit, inseparable overlap, or an unresolved fidelity mismatch SHALL stop with the exact uncommitted state and SHALL NOT produce a checkpoint.

Each later owner-approved enhancement SHALL create a new `improvement:` commit and SHALL NOT amend the earlier packet checkpoint merely to reduce commit count. The checkpoint SHALL preserve advisory and non-promotion boundaries. Its authority SHALL NOT create a branch, push, submit a draft pull request, merge, adopt the proposal, activate roadmap or change scope, implement work, or perform another external effect. After a Governance Kit packet checkpoint succeeds, Improvement Capture SHALL continue to the existing draft-pull-request gate, prepare the exact remote preview, and request its publication decision. Until that decision is made, the workflow SHALL report `Approval required` rather than `Complete`. The exact preview and authorization remain separate from the local checkpoint and MAY reference it.

#### Scenario: New improvement packet is checkpointed
- **WHEN** the disclosed local commit effect was approved and the new packet passes post-write fidelity and proportionate validation
- **THEN** Improvement Capture commits only its exact packet paths in one local `improvement:` checkpoint and reports no remote or lifecycle effect

#### Scenario: Approved enhancement preserves prior history
- **WHEN** the owner approves an enhancement to an already checkpointed packet and the enhanced result passes fidelity and validation
- **THEN** Improvement Capture creates a new `improvement:` commit and does not amend the earlier packet checkpoint

#### Scenario: Improvement packet cannot be checkpointed safely
- **WHEN** fidelity remains mismatched, validation fails, Git or commit identity is unavailable, the commit fails, or packet state cannot be separated safely from overlapping work
- **THEN** Improvement Capture reports the exact uncommitted state and stops without creating a checkpoint or performing any later effect

#### Scenario: Commit effect was not approved
- **WHEN** the owner approved packet content but the confirmation did not disclose the local commit effect and proposed message
- **THEN** Improvement Capture stops before committing and requests exact approval for that additional local effect

#### Scenario: Unrelated dirt is separable
- **WHEN** an approved packet is ready for checkpoint and unrelated working-tree changes do not affect its files, validation, or evidence
- **THEN** Improvement Capture stages and commits only the exact packet paths and leaves the unrelated changes unstaged

#### Scenario: Governance Kit packet has no remote authorization
- **WHEN** a verified Governance Kit packet has a local `improvement:` checkpoint but its previewed push-and-draft-pull-request sequence has not been separately authorized
- **THEN** the workflow presents that exact remote preview, performs no branch or remote mutation, and reports `Approval required` rather than `Complete`

## ADDED Requirements

### Requirement: Plan Review remains on the governed lineage without Paseo admission
Presiding Plan Review SHALL verify the exact plan checkpoint, canonical branch, unique registered worktree, process cwd, and absence of a conflicting active Git operation through generic Git facts. It SHALL preserve all existing rigor, Stage 1, Stage 2, correction, reliance, and checkpoint duties without requiring Paseo daemon/provider/model/version/inventory health or launching a provider.

#### Scenario: Automatic handoff stays in place
- **WHEN** Initiate checkpoints a complete plan in the canonical worktree and enters Plan Review
- **THEN** Preflight verifies that same branch, worktree, and checkpoint without creating another workspace or invoking Paseo admission

#### Scenario: Review placement drifts
- **WHEN** the presiding process no longer occupies the unique canonical worktree at the handed-off checkpoint
- **THEN** Plan Review stops before a review-record mutation and reports the exact placement contradiction

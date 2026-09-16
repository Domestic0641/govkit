## MODIFIED Requirements

### Requirement: Plan Review preserves the governed lineage and relied-upon baseline

Presiding Plan Review SHALL pass shared workspace admission and verify the exact governed branch, trusted base, current tip, canonical Paseo workspace, and cleanliness before review and final handoff. Its review baseline and result SHALL become immutable reliance boundaries. Corrections SHALL stay on the same branch through Change Update, use a linked successor, and repeat only invalidated review checks. Plan Review SHALL NOT create a new branch or durable workspace for a reviewer, phase, correction, or resumed session. An isolated Stage 1 reviewer SHALL inspect the exact verified published checkpoint and frozen packet remotely without a local checkout; the presiding agent SHALL retain every mutation and lifecycle decision in the canonical workspace.

#### Scenario: Review begins on the bound branch
- **WHEN** Preflight receives a complete first plan on its governed branch
- **THEN** Plan Review records that exact tip as the review baseline and keeps every presiding review and correction return on the same branch and workspace

#### Scenario: Automatic isolated Stage 1 is selected
- **WHEN** Preflight selects isolated Stage 1 and the exact checkpoint and packet are published and verified
- **THEN** the reviewer reads that immutable source remotely, writes nothing, and creates no local branch, worktree, or Paseo workspace

#### Scenario: Review checkpoint is unavailable remotely
- **WHEN** isolated Stage 1 is required but the exact checkpoint or packet cannot be published and verified under applicable authority
- **THEN** Plan Review stops with the publication or access blocker and does not create a reviewer checkout as a fallback

#### Scenario: One finding causes a successor correction
- **WHEN** Stage 2 routes a correction that invalidates only named checks
- **THEN** the original reviewed checkpoint remains inspectable, Change Update creates one linked successor on the same branch, and bounded recheck repeats only those named checks

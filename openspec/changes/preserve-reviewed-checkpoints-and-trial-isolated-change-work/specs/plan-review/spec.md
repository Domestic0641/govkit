## ADDED Requirements

### Requirement: Plan Review preserves the governed lineage and relied-upon baseline

Plan Review SHALL verify the exact governed branch, trusted base, current tip,
worktree identity, and cleanliness before review and final handoff. Its review
baseline and result SHALL become immutable reliance boundaries. Corrections
SHALL stay on the same branch through Change Update, use a linked successor,
and repeat only invalidated review checks. Plan Review SHALL NOT create a new
branch or worktree for a reviewer, phase, correction, or resumed session.

#### Scenario: Review begins on the bound branch
- **WHEN** Preflight receives a complete first plan on its governed branch
- **THEN** Plan Review records that exact tip as the review baseline and keeps every review and correction return on the same branch

#### Scenario: One finding causes a successor correction
- **WHEN** Stage 2 routes a correction that invalidates only named checks
- **THEN** the original reviewed checkpoint remains inspectable, Change Update creates one linked successor on the same branch, and bounded recheck repeats only those named checks

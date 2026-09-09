## ADDED Requirements

### Requirement: Change Review keeps review and acceptance on the governed branch

Change Review SHALL verify and use the same bound branch, worktree, trusted
base, and delivered tip. Each reviewed delivery checkpoint and accepted result
SHALL remain immutable. Remediation SHALL create one coherent successor on the
same branch and repeat only invalidated checks or Human Acceptance
observations. Review SHALL NOT create a reviewer branch or silently move the
change to another workspace.

#### Scenario: Delivered tip enters review
- **WHEN** Execute hands off completed delivery on the governed branch
- **THEN** Change Review preserves that tip as its exact review baseline and records later successors without replacing it

#### Scenario: Correction preserves unaffected acceptance
- **WHEN** a successor remediation leaves one prior acceptance claim, behavior, risk, and evidence basis unchanged
- **THEN** Change Review preserves that acceptance result and repeats only the invalidated review or acceptance obligations

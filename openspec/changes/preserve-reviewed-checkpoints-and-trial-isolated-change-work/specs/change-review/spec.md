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

#### Scenario: Acceptance depends on a later change's demonstration
- **WHEN** the stable plan declares that an exact candidate from Change B must demonstrate one acceptance criterion of Change A
- **THEN** Change Review keeps Change A unaccepted until the recorded composition evidence passes that criterion and does not treat the result as acceptance of Change B

#### Scenario: Dependent candidate receives a successor
- **WHEN** a correction creates a successor to either exact checkpoint used by required composition evidence
- **THEN** Change Review invalidates and repeats the affected composition and acceptance checks while preserving unrelated review results and the earlier checkpoint identities

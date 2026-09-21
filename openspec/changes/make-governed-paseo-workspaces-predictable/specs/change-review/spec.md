## ADDED Requirements

### Requirement: Change Review uses generic placement without provider orchestration
Change Review SHALL keep the presiding review and acceptance record on the delivered canonical branch/worktree and verify that placement from generic Git facts. It SHALL preserve every existing independent verification, correction, acceptance, evidence, and roadmap consequence while requiring no Paseo admission and launching no provider or replacement agent.

#### Scenario: Delivered work enters review in place
- **WHEN** execution hands off the delivered checkpoint from the unique canonical worktree
- **THEN** Change Review verifies that branch/worktree/checkpoint and proceeds under its existing review gates without Paseo health evidence

#### Scenario: Acceptance mutation is misplaced
- **WHEN** an acceptance record would be written from the primary checkout or another wrong or ambiguous worktree
- **THEN** Change Review refuses the mutation without starting another agent

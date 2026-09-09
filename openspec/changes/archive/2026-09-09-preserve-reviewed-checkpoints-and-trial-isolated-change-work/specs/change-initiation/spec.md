## ADDED Requirements

### Requirement: Change Initiate binds the governed branch

After bootstrap/scaffold admission and before the first protected plan write,
Change Initiate SHALL detect existing repository and worktree state through
Operations and create or explicitly adopt exactly one governed branch from the
verified current default-branch checkpoint. It SHALL use the deterministic
human-readable branch name, preserve the binding facts in the proposal and
handoff, and keep the first plan and Plan Review on that branch. It SHALL NOT
create a nested worktree, adopt an unrelated tool branch implicitly, publish
the branch, or authorize implementation.

#### Scenario: New initiation starts from verified default branch
- **WHEN** a new eligible change has no governed branch or matching workspace and branch creation is within exact initiation authority
- **THEN** Change Initiate creates `change/<change-name>` from the verified current default-branch checkpoint and binds the plan to it

#### Scenario: Initiation begins in a harness workspace
- **WHEN** the harness has already placed the session in a worktree
- **THEN** Change Initiate inspects and either explicitly adopts that workspace for the governed branch or resumes the existing bound workspace without creating a second worktree

#### Scenario: First Plan Review begins
- **WHEN** Initiate freezes and checkpoints the complete first plan
- **THEN** the Plan Review handoff names the same governed branch, trusted base, and current tip without creating a review branch

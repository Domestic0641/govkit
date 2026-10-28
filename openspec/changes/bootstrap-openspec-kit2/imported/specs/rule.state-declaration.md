# rule.state-declaration

## Purpose
Declare state before mutation and at control return.

### Requirement: Complete state before mutation
Before the first mutation in a turn the agent SHALL emit the state declaration: mode, target, authority, workflow/gate, approved scope, branch, checkpoint.

### Requirement: Footer at control return
Every control return SHALL end with the footer in canonical order and a reason: Complete, Approval required, or Blocked.

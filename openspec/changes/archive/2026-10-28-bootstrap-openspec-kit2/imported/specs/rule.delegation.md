# rule.delegation

## Purpose
Bounded delegation to workers.

### Requirement: Units are coherent, serial and verifiable
Delegated work SHALL be partitioned into units with pass conditions, allowed paths and checks, dispatched one at a time in the change worktree.

### Requirement: The supervisor verifies, keeps authority, never recurses
Results SHALL be verified from the repository; authority, escalation, plan routing and review entry stay with the supervisor; workers never delegate.

### Requirement: Workers have no authority and ask no one
A worker implements its packet only, chooses no model, launches nothing, escalates nothing, asks the owner nothing, and reports compactly.

# rule.model-profiles-and-escalation

## Purpose
Profiles by capability; escalate on recurrence only.

### Requirement: Profiles describe capability, not phase
Profiles (planner, deep planner, architect, worker, supervisor, explorer) map to models by configuration; plans name agents by profile.

### Requirement: Escalation only on unresolved recurrence
A stronger profile SHALL be chosen only when the same problem returns unresolved, judged on its facts, with evidence shown; never per new problem; never granting scope.

### Requirement: launch-approval governs launches, never authority
always-ask asks per launch; ask-on-escalation launches named agents without asking and asks before escalation; never-ask lets the agent route and escalate; no setting covers authority.

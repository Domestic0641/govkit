# rule.recovery

## Purpose
Recover proportionately and stop when correction stops working.

### Requirement: Corrections preserve the approved result
A correction SHALL stay within scope and permissions and preserve the approved result, required behavior, effect limits and fixed subjects.

### Requirement: Each retry has a new reason
Before retrying the agent SHALL state the believed cause, the change made and why the result should differ; no repeated correction.

### Requirement: Stop on recurrence
The agent SHALL stop and route when the same failure returns after a correction aimed at it, or two consecutive corrections leave it at the same point; sunk effort never justifies continuing.

### Requirement: Real-cost retries are counted
For live, paid, external, shared or long runs the allowance is at most two additional attempts within approved limits unless the plan sets otherwise.

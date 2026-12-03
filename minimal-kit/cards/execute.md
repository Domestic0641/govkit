# Execute

Deliver the tasks. Serves clauses 14 to 16.

## Inputs

The command supplies the plan's Tasks and, for each task, the lines of the
Meaning it realizes. A worker gets its own tasks and nothing else from the
planner's context.

## Judgments

For each task: make the change, run the proof, compare the result with the
one expected. A failed proof is retried only with a correction for a known
cause; the proof itself is never changed to pass. Anything outside the task
is returned as a finding, not fixed.

A separate context on the cheapest capable worker, as each task names.
The planner's context only for a very small change or one or two small
edits after a review.

## Stop

None.

## Record

`plan.md`, one Evidence entry per task. A worker returns its entries and
findings, not its working detail. The route is refused while a task has no
entry or no observed proof.

## Routes

- **delivered** → Change review.
- **findings** → the planner, settled as `rules/findings.md` says.
- **blocked** → a task cannot be done as written; say which and why.

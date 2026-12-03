# Change review

Check what was built against the plan. Serves clauses 10, 12 and 13.

## Inputs

The command supplies: the plan, the diff from the branch's start, the
Evidence entries, and every changed file with the task that names it. An
independent reviewer gets these and nothing from the planner or executor.

## Judgments

The questions in the Change review section of `plan.md`. On re-entry after
a correction, review the corrected parts and what depends on them.

Independent when the plan's rigor says the change is complex or
high-stakes.

## Stop

None.

## Record

`plan.md`, the Change review section. The route is refused while a task or
a done criterion has no answer, a changed file is unexplained or a finding
is `open`.

## Routes

- **passed** → Completion.
- **findings** → the planner, settled as `rules/findings.md` says.
- **blocked** → evidence is missing or does not match the commits.

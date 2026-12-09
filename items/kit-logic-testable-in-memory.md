# The kit's decisions are tested in memory; real git only where needed

## Why
Most of the kit's logic is mixed with file and git work in very large functions, so even a test of one decision has to build a whole scratch repository. About half the cases in the six slowest files test a decision a plain function could answer in milliseconds.

## Contributes to
- review: the check stays short as the kit grows, because most tests run in memory.
- Objective: Cost and Self-improvement: a clean, modular kit that is cheaper to change and test (priority 1, code quality).

## What changes
- The kit's decisions (what to route, what to refuse, what packet or report to write) are plain functions, with file and git work at the edges.
- Their tests run in memory; tests with a real repository remain only for merges, branches, worktrees and clones.
- The work goes area by area, starting with the hand-over packets and the completion report, which the research found cheapest to separate.
- The kit behaves exactly as before.

## Why this is the least
Separating only the decisions that slow tests check, area by area, wins most of the time without a rewrite; doing nothing leaves the suite to regrow.

## You will see
- The check's time falling in each change's report, and the number of tests that build a repository going down.
- No change in what the kit does or prints.

## Not included
- A rewrite of the whole kit in one change.
- Hosted projects' code: their own items, once this shows the pattern works.

## Depends on
- `small-tests-by-default`: the rule on where decisions live comes first, so reworked code and new code follow it.

## Capability: review
No requirement changes: the kit's code and tests are restructured; what the kit does is unchanged.

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-09
- session: 01a258ea-2891-7389-a047-b58d16c08701
- authority: Yes and keep the follow ups
- base: 029ea74bff23c4ea103f13c53d1ad148a2141c1f
- summary: The kit's decisions are tested in memory, with real git kept only for merges, branches and clones
- status: wanted
- note:

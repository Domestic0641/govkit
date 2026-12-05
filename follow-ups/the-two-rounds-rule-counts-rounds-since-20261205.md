# The two-rounds rule counts rounds since the owner last answered: after an owner turn the planner may send work back twice more, and stops on the third.

## Why it matters
The rule exists so a change does not loop unattended; counting every round since the plan began stops for the owner even right after they have just directed the work.

## What was seen
Plan observed-proofs-and-cheap-corrections, plan-review entry 11 after the delivery review's findings, 2026-12-05; govkit/rules/findings.md 'Two rounds, then the owner'.

## Owner's words
"Also, the two retry rule fails here because it can try after an owner turn, it can try two times and And then it comes back the third time to stop. The purpose of that rule is just so that it doesn't loop endlessly unattended."

## Possible approach
none

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a243df-1df1-7115-9cc8-a6b356c63854
- authority: Also, the two retry rule fails here because it can try after an owner turn, it can try two times and And then it comes back the third time to stop. The purpose of that rule is just so that it doesn't loop endlessly unattended.
- base: 2584174db
- summary: The two-rounds rule counts rounds since the owner last answered: after an owner turn the planner may send work back twice more, and stops on the third.
- for: new capability
- seen-in: observed-proofs-and-cheap-corrections
- status: dropped
- note: dropped: Yes (delivered directly in commit 892231f65)

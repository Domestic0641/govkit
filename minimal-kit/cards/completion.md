# Completion

Have the owner accept the change, then integrate it. Serves clauses 2, 4,
17, 18 and 23.

## Inputs

The command supplies: the planned item's done criteria, the plan's
Measured by lines, the Evidence, both reviews and the follow-ups this
change raised.

## Judgments

1. Is each done criterion shown by evidence the owner can observe? Which
   can only the owner observe?
2. Is anything still open: a finding, a waiver to ask for, a follow-up not
   yet offered?

## Stop

Show the owner each done criterion with its evidence, what they need to
observe themselves, and the text that will be added to the capability's
Delivered part. Ask once.

## Record

`plan.md`, the Completion section. On the owner's yes the command merges
the branch, adds the text to Delivered, removes the item from Planned and
writes the Integrated line.

## Routes

- **accepted** → integrated. If items remain in Planned, say which is next.
- **not accepted** → the owner's reasons become findings.
- **blocked** → the merge fails or a criterion has no evidence.

# Planning

Decide what will deliver the capability, plan the next item and write its
tasks, in one context. Serves clauses 2, 3, 6 to 9, 13, 14 and 23.

## Inputs

The command supplies:

- the capability record (Purpose, Delivered, Planned);
- the owner's request, in their words, when there is a new one;
- the repository's surface list, for the scan;
- the open follow-ups for this capability;
- on re-entry, the plan as it stands and the findings addressed to it.

## Judgments

Research first: scan the repository and read whatever else the risk calls
for.

1. **Items.** Which items, in what order, will deliver what the owner
   wants? For each: its outcome, its boundary, how the owner will know it is
   done and how it contributes to the purpose. Is each one outcome that can
   be delivered and accepted on its own? An item says what is wanted and
   holds no design choice: if a statement depends on how the item is built,
   it belongs to the plan.
2. **Meaning.** For the next item: what will the change make true, which
   decisions shape it, how will each done criterion be measured, and what
   rigor does it need?
3. **Tasks.** Which tasks deliver the meaning, with what proof, and which
   worker does each?

On re-entry: does a finding touch the approved meaning or the planned
items? If so, revise them as a whole and stop for the owner once. If more
than half of the approved meaning is replaced, hand over to a fresh context.
If not, correct the tasks and go on.

## Stops

1. **Items.** Show the planned items as they will be recorded. Skipped when
   the items are already approved and unchanged.
2. **Meaning.** Show the Meaning part of the plan as it will be recorded.

One stop, not two, when a single item delivers what is wanted and the change
is simple: show the item and the meaning together.

## Record

- `capability.md`, the Planned part, and one entry in `approvals.md`,
  committed when the items are approved.
- `plan.md`: Meaning and Basis, committed on the change's own branch when
  the meaning is approved; then Tasks. The command creates the branch.
- The route is refused while any field is empty, any done criterion has no
  measure, or any task has no proof or realizes no line of the meaning.

## Routes

- **plan written** → Plan review.
- **items only** → stop after the items; the owner plans the next item
  later.
- **purpose must change** → Purpose.
- **blocked** → the record cannot be completed; say what is missing.

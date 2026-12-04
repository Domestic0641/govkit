entry: 1
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: Yeah, that's fine. Agree. (Before it, on the compatibility item: 'Yeah, I think two items, two wanted items, should not touch the same requirement. That makes that reasonable.')
base: 7e630ff63
summary: The capability wanted-items and its first two items: a stale item is shown as stale in every list; the wanted items must be compatible for planning to end.
concerns: capability wanted-items (purpose, new); items stale-shown-in-lists and wanted-items-compatible (new)

## Approved
- The purpose of the capability `wanted-items`, new.
- The item `stale-shown-in-lists`, new.
- The item `wanted-items-compatible`, new.

## How it was worked out
The request, in the owner's words: "`govkit items` (and the item lists in
`status` and the planning inputs) shows a wanted item as ready when it is
stale, that is, when a requirement it changes or removes has changed since
the item was approved. `govkit open` refuses such an item. The list should
say so."

Settled in the conversation:

- The planner proposed, and the owner agreed ("agree w the other points"),
  that a list calls an item stale in every case where `govkit open` refuses
  it as stale; that every list is covered, not only the three the request
  names; and that a stale item is left out of the lists of ready items.
- The owner added: "when an item depends on a stale requirement that should
  be caught at the same planning session that modifed the rquirement... to
  exit planning we shoul dhave no stale items. that hsould be checked in
  review as well."
- The planner reported that requirements change only at completion, so
  planning changes none, and asked what the addition should mean. The owner
  answered: "i undersatnd that the requirements dont actualyl change until
  completion BUT all items new/removed/modified requirements should be
  compattible with each other. IF they were to all be merged, it should not
  conflict. that should be a condition of planning. stale items would be a
  result of failed planning or direct edits and should still be identified
  for remediation."
- From that answer the planner made the second item: the wanted items must
  be compatible, as a condition of planning and of the plan review. The
  planner proposed, as the least that is sufficient, that two wanted items
  may not touch the same requirement at all, and that a stale item also
  fails the condition; the owner saw both in the item's text at the
  approval.
- The planner's first purpose for `wanted-items` described how the commands
  show and guard item states. The owner corrected it: the capability is
  about identifying future new and changed capabilities and requirements,
  scoping them into pieces deliverable in one change, and their
  dependencies and sequence, "to provide an overall strategic framework for
  planning and managing work"; its success is that "the owner has a clear
  view of forward planning for the project and how the capabilities will be
  added and developed over time". The purpose was rewritten from those
  words; the how stays in the requirements.
- The owner asked for only the capability this request needs, not a
  division of the whole kit.

## Research relied on
- Report 2: one function builds every item list and never asks whether an
  item is stale, so one requirement covers every list; and an item goes
  stale only when the default branch moves, and no check compares wanted
  items with each other, which is why compatibility is an item of its own.

## Capabilities and overlaps
Both requirements are about the set of wanted items and its states, which
is what `wanted-items` covers; no other capability exists. The two items
are kept apart at this boundary: `stale-shown-in-lists` shows a stale item;
`wanted-items-compatible` keeps items from going stale and makes planning
settle one. No other item and no open plan exists.

## Why these items
`stale-shown-in-lists` is the request: the lists and `govkit open` must
agree. `wanted-items-compatible` is the owner's addition: it removes the
cause the planning can foresee. Each can be delivered, proved and accepted
without the other, so they are two.

## What comes next
Neither item depends on the other. The planner recommended
`stale-shown-in-lists` first, as the small change this trial is for; the
owner's choice is in the authority line of this entry.

## Follow-ups read
Three are open, all raised by this planning against the kit itself and for
a capability that does not exist yet; each is left:
- `two-govkit-draft-calls-run-at-the-same-t-20261204`: left.
- `the-planning-card-s-scope-step-asks-for-20261204`: left.
- `small-unclear-points-met-in-planning-s-i-20261204`: left.

---

entry: 2
kind: approval
record: governance-ledger
action: planning
route: intent approved
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: I approve what you've proposed now with the reduced scope.
base: 7e630ff63
summary: The item stale-shown-in-lists reduced to the least that is sufficient: stale replaces ready only.
concerns: capability wanted-items; item stale-shown-in-lists (changed)

## Approved
- The item `stale-shown-in-lists`, changed: the scenario "When a stale item
  is also waiting on another item, or in progress in a plan, then the list
  shows both facts" is removed, and Leaves out says so.

## How it was worked out
At the approval of the meaning the owner asked: "But the agent will be
consuming this list, like not me, right? Do you do a minimum sufficiency
pass?" The planner had not, and made one against the request. It found the
scenario above beyond the request, which is about an item wrongly shown as
ready: a waiting item cannot be opened anyway, and an item in progress is
caught by completion's own check. The planner proposed removing it, with
four parts of the proposed meaning (tests through every list, a timing
measure, a documentation sentence, and part of the budget). The owner
approved the reduced scope.

## Research relied on
- Report 2: one function builds every item list, so the remaining five
  scenarios still cover every list.

## Capabilities and overlaps
Unchanged: the requirement stays in `wanted-items`; the boundary with the
item `wanted-items-compatible` is unchanged. No open plan.

## Why these items
Unchanged. The item is smaller, not divided.

## What comes next
`stale-shown-in-lists` is planned now, alone, in the plan
`stale-item-in-lists`. `wanted-items-compatible` stays wanted.

## Follow-ups read
Eight follow-ups exist, all raised in this planning against the kit itself
and for a capability that does not exist yet; none bears on this item, and
each is left: the six open ones (three of them raised by the owner at this
approval) and the two still offered.

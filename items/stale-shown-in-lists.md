entry: 1
kind: item
record: items
action: planning
route: intent approved
date: 2026-12-04
session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
authority: Yeah, that's fine. Agree. (Before it, on the compatibility item: 'Yeah, I think two items, two wanted items, should not touch the same requirement. That makes that reasonable.')
base: 7e630ff63a668e22cd7838cf9b7c3a3451819a16
summary: Every list of wanted items says when an item is stale, with the reason, and never shows it as ready.
status: wanted
note:

## Outcome
Wherever the kit lists wanted items (`govkit items`, `govkit next`, `govkit
status`, the inputs of planning, and the lists of what can be planned now),
an item that `govkit open` would refuse as stale is shown as stale, with
the reason. The owner sees which items need approving again without
running into a refusal.

## Leaves out
It does not stop an item from becoming stale, and it does not make
planning settle a stale item: that is the item `wanted-items-compatible`.
It does not change when `govkit open` or completion refuse a stale item,
or what stale means.

## Depends on
none

## Capability: wanted-items

### add · A stale item is shown as stale
Every list of wanted items shows a stale item as stale, with the reason, and never as ready.

- When an item's dependencies are delivered and a requirement it changes or removes has changed since the item was approved, then the list shows the item as stale and names the requirement.
- When an item is stale for another reason `govkit open` refuses as stale (it adds a requirement whose name is now taken, or its base is not a commit of the repository), then the list shows it as stale with that reason.
- When only ready items are listed (`govkit items --ready`, "What can be planned now", "Now ready"), then a stale item is not among them.
- When a stale item is also waiting on another item, or in progress in a plan, then the list shows both facts.
- When the owner approves the stale item again, then the list shows it as ready.
- When an item is not stale, then its line reads as it did before.

## Follow-ups taken up
none

# Planning cannot end, and a plan cannot pass its review, unless all the wanted items could be delivered together without conflict.

## Why
The requirement changes of all the wanted items are compatible with each
other and with the requirements as they are: if every item were delivered,
in an order their dependencies allow, none would conflict with another.
This is a condition of planning, checked again at the plan review. An item
then goes stale only through failed planning or direct work.

## What changes
- (see Why; written before this layout)

## Not included
It does not show stale items in the lists: that is the item
`stale-shown-in-lists`. It does not judge whether two items agree in what
they mean, only whether their requirement changes can all be applied. It
does not let two wanted items change the same requirement one after the
other: the later change is recorded as an item once the earlier is
delivered. It does not stop direct work from making an item stale.

## Depends on
none

## Capability: wanted-items

### Added requirements

#### Requirement: The wanted items are compatible
The requirement changes of all the wanted items can be applied together to the requirements as they are, so that delivering one item never makes another stale.

##### Scenario: Two items change one requirement
- WHEN two wanted items change or remove the same requirement
- THEN planning cannot end with `intent approved` or `plan written`, and the refusal names both items and the requirement

##### Scenario: Two items add the same name
- WHEN two wanted items add a requirement of the same name to one capability
- THEN planning cannot end, and the refusal names both items and the name

##### Scenario: A stale wanted item
- WHEN a wanted item is stale
- THEN planning cannot end until the owner approves that item again or drops it, whatever the planning was started for

##### Scenario: A conflict is settled
- WHEN the conflict is settled (the items made one, one of them dropped, or one of them changed so that they no longer touch the same requirement)
- THEN planning can end

##### Scenario: A review with clashing items
- WHEN a plan is reviewed and the wanted items are not compatible, an item in progress in another plan among them
- THEN the review cannot pass, and its inputs name the items and the requirement

##### Scenario: The planning is withdrawn
- WHEN the owner withdraws the planning
- THEN the condition does not hold it back

##### Scenario: No items clash
- WHEN no wanted item touches a requirement another one touches and none is stale
- THEN planning and the review go on as before

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-04
- session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
- authority: Yeah, that's fine. Agree. (Before it, on the compatibility item: 'Yeah, I think two items, two wanted items, should not touch the same requirement. That makes that reasonable.')
- base: 7e630ff63a668e22cd7838cf9b7c3a3451819a16
- summary: Planning cannot end, and a plan cannot pass its review, unless all the wanted items could be delivered together without conflict.
- status: wanted
- note:

# Stale-item refusal tells planners how to refresh in place

## Why
When a wanted item becomes stale after its change place exists, the refusal tells the planner to re-draft it and have the owner approve it, without mentioning submission or that approval happens with the plan. Planners then try an impossible intent route and work around session ownership.

## Contributes to
- planning: Gives planners accurate next-step guidance when refreshing a stale item during planning.
- Objective: Owner's time — stops planners from getting stuck or creating stray intake topics when an item goes stale.

## What changes
- When a stale item blocks plan drafting or checking, the refusal tells the planner to draft and submit the refreshed item.
- At the meaning stage (when the change place already exists), the refusal states that the refreshed item is approved with the plan rather than through a separate intent-approval route.
- At the intent stage (before the change place exists), the refusal still directs the planner to draft, submit, and have the owner approve the item.
- Automated tests verify the stale-item refusal guidance at both intent and meaning stages.

## Why this is the least
Only the stale-item refusal messages and their tests change; a smaller edit that omitted submitting the draft or distinguishing the meaning stage would still leave planners stuck on `not-at-intent`.

## You will see
- Running plan drafting on a stale item at the meaning stage prints the draft-and-submit command and explains that approval happens with the plan.
- The affected unit tests pass.

## Not included
- Changing how staleness is detected or how `intent.overlay` works.
- Changing session ownership rules or cleaning up existing stray drafts.

## Depends on
none

## Capability: planning
No requirement changes: this fixes the wording of existing `item-stale` refusal messages and adds test coverage without altering any planning requirement.

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-13
- session: 50a9492c-4fe6-4742-aa34-e4daa7a9dfa2
- authority: Yes
- base: f79edbb25f2a641868c06c2f68a077f6c73f5919
- summary: Stale-item refusal tells planners how to refresh in place
- status: wanted
- note:

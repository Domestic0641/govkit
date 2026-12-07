# Model selection at host, project and change level, as the old kit had, and the owner can name a different model for any purpose at any time

## Why it matters
Today every handover takes its model and effort from one kit file, the same for every change; the owner cannot choose models for one project or one change, or switch a model mid-change, without editing the kit.

## What was seen
Planning of move-from-old-kit: the owner asked for the delivery review at medium effort and govkit hand has no option for it; govkit/config/model-roles.yaml, read by govkit/bin/lib/launch.mjs line 15.

## Owner's words
"Yeah, we should have the same functionality as the previous kit where we have a host level model default model selection, we have project level default model selection, and we have change level. Model selection as well. And the user should be able to say at any time if it wants to use a different model for any purpose."

## Possible approach
Design it with the project-level follow-up a-project-cannot-choose-its-own-models-w-20261206; the old kit's model-roles had host, project and change layers.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-06
- session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
- authority: Yeah, we should have the same functionality as the previous kit where we have a host level model default model selection, we have project level default model selection, and we have change level. Model selection as well. And the user should be able to say at any time if it wants to use a different model for any purpose.
- base: 6620c75b9
- summary: Model selection at host, project and change level, as the old kit had, and the owner can name a different model for any purpose at any time
- for: execution
- seen-in: move-from-old-kit
- status: done
- note: done: Yes to all (asked: mark as done the 11 found delivered on main; evidence for each in govkit/audit/follow-ups-sorted-20261207.md, section A)

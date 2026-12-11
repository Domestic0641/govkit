# A research result handed by a planner at the meaning stage cannot be filed: the take-in looks for the drafts in the main folder, not the change's workspace

## Why it matters
Every planner the kit starts at the yes to what is wanted holds its drafts in the change's worktree before the plan is approved; each research hand-over it makes then loops on not-started and the result must be filed by hand

## What was seen
hand.mjs draftsOf (line 587) takes primaryTop unless the stage is open, while action.mjs:1642 uses changeFolder at the meaning stage; govkit next kept refusing research-20261209055557 with not-started after a fresh start

## Owner's words
none yet

## Possible approach
draftsOf uses the same folder as action.mjs (changeFolder at meaning), with a test for a planner-started change handing research

## Not checked
whether review or task hand-overs hit the same path; they come after the plan is open

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
- authority: none needed
- base: 542fe7692
- summary: A research result handed by a planner at the meaning stage cannot be filed: the take-in looks for the drafts in the main folder, not the change's workspace
- for: sessions
- seen-in: kit-text-changes-show-proof
- project: none
- status: taken
- note: taken: research-filing-workspace (the owner said: Yes)

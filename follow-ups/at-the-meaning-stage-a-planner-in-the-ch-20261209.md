# At the meaning stage a planner in the change's folder cannot take in its research worker's result: the take-in looks for the drafts in the main checkout and refuses not-started

## Why it matters
Every research hand-over by a planner that sits in the change's own folder before its plan is approved fails to file, so the planner files it by hand and the worker's cost is lost from the plan's cost line

## What was seen
general-hand-over, 2026-12-09: govkit next refused research-20261209021345 with not-started right after govkit start planning; hand.mjs draftsOf (main:547-553) uses the change's folder only when stageOf is 'open', and stageOf returns 'meaning' for this change, so it reads the main checkout, which has no drafts for the plan. Filed with record new/submit report --file and the hand stopped.

## Owner's words
none yet

## Possible approach
draftsOf (and any reader of the drafts folder) uses the change's folder whenever the change has one (changeFolder or planCheckout), not only at 'open'

## Not checked
Whether the open change simple-work-approved-by-its-item already changes draftsOf; whether markFailed's usage note and endHands are hit by the same fault

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a25892-7c2a-769f-982f-7a4750b69cc9
- authority: none needed
- base: aab88376a
- summary: At the meaning stage a planner in the change's folder cannot take in its research worker's result: the take-in looks for the drafts in the main checkout and refuses not-started
- for: sessions
- seen-in: general-hand-over
- project: none
- status: taken
- note: taken: research-filing-workspace (the owner said: Yes)

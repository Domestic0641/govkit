# **Validate research `answers:` against open question entry IDs and block citing `question` entries in `Research relied on` (`research`):** In `#358` and `#359`, workers wrote `answers: 1` and `answers: 2` instead of `356` and `357`, leaving questions `#356`/`#357` open and letting `plan.md` cite open questions instead of reports (which caused `hand.mjs` to omit the reports from the review packet). Validating `answers:` against open question entry numbers on `record submit` and checking that `Research relied on` cites `report`/`note` entries in `checkPlanRefs` would prevent this class of packet omission.

## Why it matters
the worker gave no reason

## What was seen
the worker gave no evidence

## Owner's words
none yet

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
- date: 2026-12-17
- session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
- authority: none needed
- base: 86215d5f1
- summary: **Validate research `answers:` against open question entry IDs and block citing `question` entries in `Research relied on` (`research`):** In `#358` and `#359`, workers wrote `answers: 1` and `answers: 2` instead of `356` and `357`, leaving questions `#356`/`#357` open and letting `plan.md` cite open questions instead of reports (which caused `hand.mjs` to omit the reports from the review packet). Validating `answers:` against open question entry numbers on `record submit` and checking that `Research relied on` cites `report`/`note` entries in `checkPlanRefs` would prevent this class of packet omission.
- for: new capability
- seen-in: normal-architect-ladder
- project: none
- raised-by: agent
- status: taken
- note: taken: verification-hardening-and-research-citations (the owner said: yes)

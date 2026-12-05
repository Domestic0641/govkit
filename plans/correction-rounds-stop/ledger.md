# Plan ledger: correction-rounds-stop

---

entry: 1
kind: approval
record: plan-ledger
plan: correction-rounds-stop
action: planning
route: plan written
date: 2026-12-05
session: 01a24859-fce6-718c-96d3-f2890ea5f2f9
authority: Yes
base: 2213544e5
summary: After a third review with findings since your last recorded answer, the kit refuses to send the work back for another correction until you answer.
approved: meaning
checked: 2026-12-05T22:43:48.812Z
recorded: 2026-12-05T22:43:53.259Z

## Approved
The Meaning part of plans/correction-rounds-stop/plan.md as checked (fingerprint a23d050bc054).
## Shown to the owner
### How it will be built

- After a third review with findings since your last recorded answer, the kit refuses to send the work back for another correction until you answer.
- The count is read from the change's own ledger: reviews that sent the work back, after the last entry that holds your words; nothing else is kept.
- Plan reviews and delivery reviews count together; a worker's finding or a blocker is not a round.
- Your answer at the stop is passed to the refused route, and the kit writes it into the ledger as its own short entry, so the count starts again from it.
- When planning starts again on the change, it prints the count, so the agent comes to you before it makes corrections that would be refused.
- Left out: no limit after you have answered, and no change to how findings are raised, settled or reviewed.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The stop | the route command (`govkit/bin/lib/action.mjs`) | `plan written` without a new approval (unchanged Meaning or `--unchanged`) and `delivery corrected` are refused at three findings reviews since the owner's last words, unless the owner's words are passed |
| The owner's answer | the plan ledger template (`govkit/records/plan-ledger.md`) | a new short entry kind holding the owner's words at the stop |
| The count shown | planning's inputs | on re-entry, a line with the rounds since the owner's last answer |
| The rule | `govkit/rules/findings.md`, "Two rounds, then the owner" | says the command holds the limit and how the owner's answer is passed |
| The trace | `govkit/trace.md` | names the command for the requirement |

### Simpler alternatives considered

- Keep it as a written rule only: that is today, and nothing stops an agent that forgets it.
- Only print a warning with the count: an unattended agent can read past a warning, so it would not hold.
- Refuse the third review's own findings route: the review's findings would then not be recorded, and the owner could not see what keeps failing.

### Risks and assumptions

- Assumes: every plan review and delivery review, a re-check in the planner's context included, writes a ledger entry with its route (checked: research #9, the route code and a past ledger).
- Assumes: only owner-decided entries carry an authority other than "none needed" (checked: the route code writes "none needed" for every other entry).
- Risk: an agent passes words the owner did not say to lift the stop → the same as any `--owner` route today: the words are recorded where the owner sees them, and the authority rule forbids it.
- Risk: the stop refuses a route in a case not foreseen, and a change is held up → the refusal says what to do, and the owner's words always let it go on.

How it is reviewed: by a fresh reviewer, who tests each risk and assumption it states. Why: A gate in the route command that is rarely triggered, so a mistake would go unnoticed for a long time; it also decides how the owner's answer is recorded.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
none open

# Plan ledger: risky-effects-and-hold

---

entry: 1
kind: approval
record: plan-ledger
plan: risky-effects-and-hold
action: planning
route: plan written
date: 2026-12-07
session: 01a251d8-d7a6-73e4-a25f-4e6ea23ce660
authority: approve.
base: ee6aa1001
summary: The always-on rules gain the six-line list of actions that always need your yes; a project adds its own in its own rules file, and cannot remove one.
approved: meaning
checked: 2026-12-07T19:26:07.248Z
recorded: 2026-12-07T19:29:27.039Z

## Approved
The Meaning part of plans/risky-effects-and-hold/plan.md as checked (fingerprint b434f6ef0dfe).
## Shown to the owner
### How it will be built

- The always-on rules gain the six-line list of actions that always need your yes; a project adds its own in its own rules file, and cannot remove one.
- Every plan gets a section naming each such action the work needs, or "none"; it is part of what you approve, so changing it later needs your yes again.
- Every plan ask, simple work included, shows those actions as a numbered block, says only they are taken, and ends with one recommended choice (approve and begin) and the others (approve and hold, revise, withdraw), as in the sample you chose.
- An action on the list that the plan did not name stops the worker before it; you are asked about that one action, and your yes is recorded with it.
- Each task's record says which listed actions were taken; the review of the delivery compares them with what you approved, and the report that ends simple work lists them.
- A new command holds approved work on your word and releases it on your word; held work is planned and reviewed, then waits, and the kit's status shows it as held.
- Not included: technically blocking an agent, the host's Windows approval prompt, and anything about which model each role uses.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Plan | new Meaning section "Actions that need a yes" | one line per action: what, where, why; or "none" with the reason |
| Plan ask | before "If you say yes" | "### Actions that need your yes", numbered, or "None: …" |
| Plan ask | the end | "### Your choice": approve and begin (recommended), approve and hold, revise, withdraw; "Say yes to approve and begin." |
| Hold | `govkit hold <plan> --owner "<words>"`, `govkit hold <plan> go --owner "<words>"` | a commit on the change's branch with the owner's words; while held, next says held and execute and the tasks hand refuse |
| Evidence | new section "Actions that needed a yes" | each listed action taken, or "none" |
| Always rules | rule 1 | the six-line list; a project's additions under a named heading in its own rules file |

### Simpler alternatives considered

- Prose only (cards and rules, no section, no ask block, no command): cheapest, but you would not see the actions in the ask, nothing would make the plan name them, and a hold would live only in a conversation that can be lost.
- Hold as an owner instruction in the conversation only, without a command: no code, but a new session reads the repository, not the conversation, and would start building held work.
- Project additions in `govkit.yaml`: a setting the command could read, but nothing in the command needs the list (the ask is composed from the plan's own section), so it would add a parser key and fixtures for no added guarantee.

### Risks and assumptions

- Assumes: every path to building asks what comes next, so one check there stops them all; the report confirmed start, route and the tasks hand, and the task reads the other guards and the launcher (not checked)
- Assumes: workers load the project's agent rules, where the list lives (checked: the worker card and the hand-over start sessions in the project's checkout, which loads them).
- Risk: an agent takes a listed action anyway, since nothing blocks it technically → the plan names it, the worker is told, the evidence records it and the review compares; a real block is its own work.
- Risk: the new ending breaks the tests that pin the ask's ending in about six files → those tests are changed in the same task as the ending.
- Risk: held work goes stale while it waits → nothing new: the review findings and a moved main are handled as today when it is released.

### The ratings

- Risk: high: it is the guard that keeps agents from live data, other projects, publishing and Windows hosts without a yes; a gap in it would not show until something was done that no one approved, in projects like dagster-etl
- Openness: high: the owner brought it as an open problem; what counts, where it is shown, how a hold works and what simple work does were each chosen among several ways
- Reach: high: it changes the ask every plan uses, the plan template every plan follows, what decides that building may start, the always-on rules every session loads, and four cards

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-re-check-line-of-a-revised-meaning-n-20261207 · The re-check line of a revised meaning names what the revision adds beyond the review's findings (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action on an open change drops the owner's recorded yes, so the owner is asked to approve the same plan again (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After the owner's feedback on an ask, the next ask shows only what changed, and asks to approve the text shown before with the changes described; the full text is shown once (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)

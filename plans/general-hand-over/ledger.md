# Plan ledger: general-hand-over

---

entry: 1
kind: approval
record: plan-ledger
plan: general-hand-over
action: planning
route: plan written
date: 2026-12-09
session: 01a25892-7c2a-769f-982f-7a4750b69cc9
authority: Yes
base: aab88376a
summary: The kit starts workers on Paseo with its current option (`--no-wait`) instead of the deprecated one, so Paseo prints no warning.
approved: meaning
checked: 2026-12-09T03:15:40.676Z
recorded: 2026-12-09T03:18:19.733Z

## Approved
The Meaning part of plans/general-hand-over/plan.md as checked (fingerprint 98d7e477622e).
## Shown to the owner
### How it will be built

- The kit starts workers on Paseo with its current option (`--no-wait`) instead of the deprecated one, so Paseo prints no warning.
- When a Paseo command fails, the kit reports Paseo's own error (its JSON error message, else its first line that is not a warning or a workspace note), so a refused start says why.
- Nothing else about starting, watching or closing workers changes.
- Left out: the general hand-over for projects' own tools, which stays wanted for the planning of the wider toolkit.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Start | `startWorker`, the plain `paseo run` call | `--no-wait` in place of `--background`; nothing else in the arguments changes |
| Error | `run`, a non-zero exit | the reason is Paseo's JSON `error.message` (stdout, then stderr), else the first stderr line that is not a `Warning:` or `Using workspace` note, else as today |

### Simpler alternatives considered

- Swapping the option alone: rejected, because Paseo's "Using workspace" note would still be shown as the reason.

### Risks and assumptions

- Assumes: Paseo 0.20.1 starts a worker with `--no-wait` as it did with `--background`; the live check in task 2 shows it first (not checked).
- Assumes: Paseo's failed commands print their error as JSON with `error.message` when `--json` is given (checked: reproduced in research report #74 with a model the host lacks).
- Risk: the option change stops every plain start → the live check starts a real worker before delivery, and the change is one line to revert.

### The ratings

- Risk: low: the repair is two small reversible edits to the launcher, and a mistake shows at once in its tests and the live start
- Openness: low: the research found the cause and the one repair: Paseo's current option and its real error read from its JSON
- Reach: middle: the launcher is used by every hand-over the kit makes, but only its start call and error reading change

After your yes: a planner writes the tasks and has them built by a worker; the result is checked, merged and published as the project's policy says, and you get a report. You are not asked again unless the plan needs something you did not approve.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
none open

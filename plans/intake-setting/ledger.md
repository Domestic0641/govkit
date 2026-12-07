# Plan ledger: intake-setting

---

entry: 1
kind: approval
record: plan-ledger
plan: intake-setting
action: planning
route: plan written
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: approve and begin.
base: 9a836be87
summary: This repository takes requests in on the normal architect
approved: meaning
checked: 2026-12-07T22:40:53.784Z
recorded: 2026-12-07T22:41:38.881Z

## Approved
The Meaning part of plans/intake-setting/plan.md as checked (fingerprint 5ed1ddeba866).
## Shown to the owner
### Wanted: This repository takes requests in on the normal architect

**Why**

This repository's work is mostly rules and requirements, yet a new request here is compared with the kit's default intake profile, the strong planner. The setting could not be part of the profiles change, because the kit that governed it did not yet know the setting.

**What changes**

- This repository's settings name the normal architect as the profile that takes in new requests.
- A session that starts planning here is told so, and where it stands against that profile.
- This repository's own rules say that the settings name the intake profile.

**Why this is the least that does it**

One settings line and half a sentence that describes it. Anything less leaves the repository on the default the owner decided against.

**Not included**

- Any change to the kit, to the six profiles or to the rule that picks.
- Any change to this host's settings.

### Parts affected

- govkit.yaml: one new line, intake: normal-architect · used by: the kit's settings reader, at the start of planning and in the comparison of a session with the intake profile
- AGENTS.md: under "Project settings", the sentence names the intake profile among what the settings hold · used by: every session in this repository

### Tasks

1. The settings name the intake profile
   - a top-level line `intake: normal-architect`, with one comment line saying it is the profile that takes in new requests
   - under "Project settings", the sentence on what `govkit.yaml` holds also names the profile that takes in new requests (`intake`: the normal architect); nothing inside the block of the kit's rules changes

### The ratings

- Risk: low: one settings line and half a sentence; a wrong value is refused by the settings reader and the project's check, and a revert undoes it
- Openness: low: the owner named the line and its value; one obvious answer
- Reach: low: one part, this repository's own settings; the kit's code is not touched

After your yes: it is built by a worker, checked, merged and published as the project's policy says, and you get a report.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: This repository takes requests in on the normal architect (this-repository-takes-requests-in-on-the-normal-architect).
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

---

entry: 2
kind: evidence
record: plan-ledger
plan: intake-setting
action: execute
route: delivered
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: c913050d0
summary: Set the intake profile to normal-architect in govkit.yaml and named it in AGENTS.md under Project settings.
task: 1
outcome: done
worker: tasks-20261207224144 · claude-bridge/claude-haiku-5-5

## Done
- `govkit.yaml`: added a comment line "The profile that takes in new requests." and the top-level line `intake: normal-architect`.
- `AGENTS.md`: under "Project settings", the sentence on what `govkit.yaml` holds now also names the intake profile (`intake`: the normal architect). The kit's rules block is unchanged.

## Proof observed
Command: `node -e "import('./govkit/bin/lib/config.mjs').then(m=>console.log(m.parseConfig(require('fs').readFileSync('govkit.yaml','utf8')).intake))"`
Result: printed `normal-architect`.
passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 3
kind: delivery-review
record: plan-ledger
plan: intake-setting
action: delivery-review
route: passed
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 3c66ee32d
summary: Delivered as planned: the settings name the normal architect for intake; proof and project check passed
reviewer: same context · claude-fable-5-2

## Proofs run
- task 1 · `node -e "import('./govkit/bin/lib/config.mjs').then(m=>console.log(m.parseConfig(require('fs').readFileSync('govkit.yaml','utf8')).intake))"` · exit 0 · 0.1 s
    normal-architect

## Mechanical check
- Size: 2 files changed, +4 -2 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: none
- Project check: `node --test tests/govkit/*.test.mjs` passed · 231.3 s
- Proof lines: task 1 f628f225acff
- Checked on: code 3d2a6ce5d0633e495acb63f792573b9f2b476c40 · default branch 9a836be8746ecda0cd35986c7a99d4d32c59df03 · project check passed
flags: none

## What was read and what the check flagged?
The mechanical check, the plan, evidence entry for task 1, and the two changed files (`govkit.yaml`, `AGENTS.md`), both named by task 1. The check flagged nothing.

## Is each task delivered as planned?
Yes. Read the diff (two files, four lines): `govkit.yaml` holds the comment and `intake: normal-architect`; `AGENTS.md`, Project settings, names the intake profile and nothing inside the kit's block changed. The command ran task 1's proof: exit 0, printing normal-architect.

## Did anything unplanned change?
No: the diff holds only the two planned files.

## Was every action taken covered by an approval?
Yes: the task names none and took none; the worker committed nothing.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
Yes. Both files are listed parts; the ratings stand at low; no requirement is touched (R1 and R2 of model-selection describe the setting this uses). The project's check passed on the change.

## What could be improved
The project's check took 231 s, the second run in a row over its 180 s target (193 s before): offered as a follow-up, as the testing guide says.

## Findings
none

---

entry: 4
kind: completion
record: plan-ledger
plan: intake-setting
action: completion
route: accepted
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: approve and begin.
base: d33820d30
summary: accepted on the owner's yes at the plan: intake-setting
outcome: accepted

## Scenarios
none: the item changes no requirement.

## Waived
none

## Follow-ups raised
- the-everyday-test-run-was-over-its-180-s-20261207 · offered · for execution · The everyday test run was over its 180 s target twice in a row (193 s, then 231 s) after the profiles change added cases

## Not accepted
none

## Integrated
- Merged: d33820d30 (change/intake-setting) into main
- Requirements: no change
- Items delivered: this-repository-takes-requests-in-on-the-normal-architect

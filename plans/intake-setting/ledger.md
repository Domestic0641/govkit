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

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

---

entry: 2
kind: evidence
record: plan-ledger
plan: general-hand-over
action: execute
route: findings
date: 2026-12-09
session: 01a25892-7c2a-769f-982f-7a4750b69cc9
authority: none needed
base: 99c39ea34
summary: Task 1 done: the launcher starts workers with --no-wait, and a refused start reports Paseo's own error message.
task: 1
outcome: done
worker: tasks-20261209031829 · claude-bridge/claude-haiku-5-5

## Done
- `govkit/bin/lib/launch.mjs`: `startWorker` now passes `--no-wait` in place of `--background`; no other argument changed.
- `govkit/bin/lib/launch.mjs`: new `paseoReason(r)` helper used by `run` for a non-zero exit. It returns Paseo's JSON `error.message` from stdout or stderr (the JSON may follow the warnings), else the first stderr line not starting with `Warning:` or `Using workspace`. If that gives nothing, the old `firstLine(stderr) || firstLine(stdout) || default` applies unchanged.
- `tests/govkit/launch.test.mjs`: the start-arguments test now pins `--no-wait`; a new test covers JSON after warnings, a plain line after warnings, and a warning-only stderr (falls back to today's first line). The existing first-line test still passes.
- Not changed: `launch-contract.test.mjs` (it asserts only the HTTP path, not the `--background` flag).

## Proof observed
`node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs`: 41 tests, 41 pass, 0 fail. Result: passed.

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
kind: evidence
record: plan-ledger
plan: general-hand-over
action: execute
route: findings
date: 2026-12-09
session: 01a25892-7c2a-769f-982f-7a4750b69cc9
authority: none needed
base: 99c39ea34
summary: The first start works on Paseo 0.20.1 and is archived; the refused start fails, but its message does not name the missing model, so the proof is not met.
task: 2
outcome: partly done
worker: tasks-20261209031916 · claude-bridge/claude-sonnet-5-5

## Done
Changed no file. Ran the proof with the changed launcher (govkit/bin/lib/launch.mjs) on this host's Paseo 0.20.1, using a scratch git folder under /tmp, then removed the folder and the script.

## Proof observed
Paseo version 0.20.1. A short node script importing launch.mjs made both starts (provider pi).
- First start (model claude-bridge/claude-haiku-5-5, minimal thinking), through ensureWorkspace and startWorker: workspace made, started with ref 7b0624b5-3e61-4ca0-a8b1-1906a1d13dcc, no deprecation warning. Its reply (lastWords) was the scratch folder, /tmp/govkit-t2-DwhN, as asked. The session was closed (closeSession ok) and the workspace archived (archiveWorkspaces: 1 archived, 0 kept).
- Second start (model no-such/model-xyz): failed, but the error was only "Failed to create agent: Pi RPC process exited with code 1 and signal null". It does not name the model. Paseo's own JSON error message is multi-line; the model is named on its last line: `Error: Model "no-such/model-xyz" not found. Use --list-models to see available models.` (after "Warning: No models match pattern ..." lines). The new paseoReason in launch.mjs finds the right JSON message but then passes it through firstLine, which keeps only the line before the model.
not verified

## Differs from the task
Yes. The second half of the proof (an error naming the missing model) is not met, for a reason inside the launcher, not in this task's unit. Not fixed here, as a failed proof outside the unit is returned. A fix is probably to keep the message's useful lines, for example all lines except those starting "Warning:", or at least the "Error:" line, instead of firstLine(msg) in paseoReason (launch.mjs, about line 77). Then the second half of the proof needs running again.

## Actions that needed a yes
none

## What could be improved
- When a hand-run `paseo run` is made from inside a session without --workspace, Paseo runs it in the caller's workspace (one stray agent started in the planning worktree during my check; archived at once) · why: easy to start a stray agent when diagnosing a refused start by hand · seen: this task's check · for: sessions

## Findings
- [corrected] A refused start's reason is cut to one line, so a missing model is not named: Paseo's error is "Failed to create agent: Pi RPC process exited…\nWarning: …\nError: Model "…" not found", and paseoReason returns only its first line · evidence: govkit/bin/lib/launch.mjs paseoReason (firstLine(msg)); observed error text in Proof observed · touches: tasks · why: task 3 added: the reason is the message's Error: line; live check of the refused start rerun

---

entry: 4
kind: evidence
record: plan-ledger
plan: general-hand-over
action: execute
route: delivered
date: 2026-12-09
session: 01a25892-7c2a-769f-982f-7a4750b69cc9
authority: none needed
base: c5e6331cc
summary: A refused start now names its cause from the last Error: line of Paseo's multi-line JSON message; live check on Paseo 0.20.1 shows Model "nosuchmodel" not found.
task: 3
outcome: done
worker: tasks-20261209032117 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/launch.mjs`: new `messageReason` used by `paseoReason`. For a JSON `error.message` of several lines it gives the last line starting `Error:`, else the first line not starting `Warning:`; a one-line message is given as before (first line).
- `tests/govkit/launch.test.mjs`: new test with the live-shaped message ("Failed to create agent: …", `Warning:` lines, then `Error: Model "x" not found …`) giving the `Error:` line, and a case with no `Error:` line giving the first non-warning line. Task 1's cases are unchanged and pass.

## Proof observed
- `node --test tests/govkit/launch.test.mjs`: 35 tests, 35 pass, 0 fail.
- Live (3.3), Paseo 0.20.1 on this host: `startWorker` with model `nosuchmodel` threw `Error: Model "nosuchmodel" not found. Use --list-models to see available models.` No session was left: `paseo ls` shows none named for the check.
- passed

## Differs from the task
Yes, in the live check only: a model written `claude-bridge/no-such-model-xyz` is accepted by Paseo at start (the session starts and then ends in status error), so it gives no refusal. A bare name (`nosuchmodel`) is refused at start with the live shape, and that was used. Two throw-away check sessions ("live3 check") were created by my trials: the first was stopped by the kit's wrong-folder guard (I passed cwd /tmp), the second I archived by hand; neither remains running.

## Actions that needed a yes
none

## What could be improved
- A model with a provider-style prefix that the host does not offer is accepted by `paseo run` and fails only afterwards (status error), so the kit's start reports success · why: `hasModel` is the only guard and a caller who skips it sees no refusal · seen: live check, paseo run --model claude-bridge/no-such-model-xyz gave exit 0 and a session in status error · for: new

## Findings
none

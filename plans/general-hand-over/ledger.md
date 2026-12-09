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

---

entry: 5
kind: delivery-review
record: plan-ledger
plan: general-hand-over
action: delivery-review
route: passed
date: 2026-12-09
session: 01a25892-7c2a-769f-982f-7a4750b69cc9
authority: none needed
base: 641e6e261
summary: Delivered as planned: workers start with --no-wait, and a refused start gives Paseo's own reason (the Error: line naming the model); the failed-proof flags for tasks 2 and 3 are observation proofs the runner cannot run, and the live evidence shows both.
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` · exit 0 · 5.2 s
    # Subtest: a first check at minute 57, at minute 30 and across midnight gives a line with the first check and at least two later ten-minute times, none earlier
    ok 42 - a first check at minute 57, at minute 30 and across midnight gives a line with the first check and at least two later ten-minute times, none earlier
      ---
      duration_ms: 166.251241
      type: 'test'
      ...
    1..42
    # tests 42
    # suites 0
    # pass 42
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5178.669261
- task 2 · `node -e` · exit 9 · 0 s
    node: -e requires an argument
- task 3 · `node --test tests/govkit/launch.test.mjs` · exit 0 · 5.2 s
    # Subtest: a first check at minute 57, at minute 30 and across midnight gives a line with the first check and at least two later ten-minute times, none earlier
    ok 35 - a first check at minute 57, at minute 30 and across midnight gives a line with the first check and at least two later ten-minute times, none earlier
      ---
      duration_ms: 160.383049
      type: 'test'
      ...
    1..35
    # tests 35
    # suites 0
    # pass 35
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5106.106116
- task 3 · `Error: Model "…" not found` · exit 127 · 0 s
    sh: 1: Error:: not found

## Mechanical check
- Size: 2 files changed, +18 -1 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 2 (entry 3): Yes. The second half of the proof (an error naming the missing model) is not met, for a reason inside the launcher, not in this task's unit. Not fixed here, as a failed proof outside the unit is returned. A fix is probably to keep the message's useful lines, for example all lines except those starting "Warning:", or at least the "Error:" line, instead of firstLine(msg) in paseoReason (launch.mjs, about line 77). Then the second half of the proof needs running again., task 3 (entry 4): Yes, in the live check only: a model written `claude-bridge/no-such-model-xyz` is accepted by Paseo at start (the session starts and then ends in status error), so it gives no refusal. A bare name (`nosuchmodel`) is refused at start with the live shape, and that was used. Two throw-away check sessions ("live3 check") were created by my trials: the first was stopped by the kit's wrong-folder guard (I passed cwd /tmp), the second I archived by hand; neither remains running.
- Open or note findings in the evidence: none
- Project check: `node --test tests/govkit/*.test.mjs` passed · 302.2 s (expected 300 s)
- Ran long: the project's check took 302.2 s (expected 300 s); it passed, and a follow-up is offered
- Proof lines: task 1 061edfaf6175; task 2 8beeea768b37; task 3 56fcfc5df871
- Checked on: code a70dba315456ba9e0f73221a4751bb7a15c308d9 · default branch 8e9f17b27a24711891346d7a09dd435150a391ee · project check passed
flags: proof failed, task 2; proof failed, task 3; differs from the task, task 2; differs from the task, task 3

## What was read and what the check flagged?
Read: the mechanical check and the proofs it ran; the plan (three tasks, Parts affected, Actions, scenario table); evidence entries 2, 3 and 4; the item launcher-shows-paseo-errors; the sessions requirements; the whole code diff from the default branch (8e9f17b27..641e6e261) for `govkit/bin/lib/launch.mjs` and `tests/govkit/launch.test.mjs`, and the reviewed range c5e6331cc..641e6e261.
The check flagged: "proof failed" for task 2 and task 3, and "differs from the task" for task 2 and task 3. The project check passed (302.2 s against 300 s expected; a follow-up is offered by the command). No unnamed changed file, no named file left unchanged, no open or note findings in the evidence.
The two "proof failed" flags are not failures of the work: task 2's proof is a described `node -e` script (the runner ran `node -e` with no argument, exit 9), and task 3's second proof is the expected output text `Error: Model "…" not found` (run as a shell command, exit 127). Both are observation proofs, judged below from what the evidence names.

## Is each task delivered as planned?
- Task 1 (current option, real error): delivered. `startWorker` passes `['run', '--no-wait', '--json', …]` with no other argument changed (launch.mjs line 179). `run` now gives `paseoReason(r) || firstLine(stderr) || firstLine(stdout) || …`; `paseoReason` reads JSON `error.message` from stdout then stderr, else the first stderr line not starting `Warning:` or `Using workspace`, else '' so today's fallback holds. Tests pin `--no-wait` and cover JSON-after-notes, plain-line-after-notes and warning-only stderr; the old first-line test is kept. Proof: exit 0, 42 pass.
- Task 2 (live check): done as an observation. Entry 3 records Paseo 0.20.1, a start through `ensureWorkspace`/`startWorker` in a scratch /tmp folder with ref 7b0624b5…, no deprecation warning, its reply the scratch folder, closed and archived. The second half (an error naming the model) failed against task 1's code; the worker returned it as a finding, which the planner settled `corrected` by adding task 3. The mechanical "proof failed" is the runner's misreading of a described script, not a failed run.
- Task 3 (cause from the whole message): delivered. `messageReason` gives, for a several-line message, the last line starting `Error:`, else the first non-`Warning:` line; a one-line message goes through `firstLine` as before. The test uses the live shape and the no-`Error:` case; task 1's cases unchanged. Proof `node --test tests/govkit/launch.test.mjs`: exit 0, 35 pass. Live 3.3 (entry 4): `startWorker` with model `nosuchmodel` threw `Error: Model "nosuchmodel" not found. Use --list-models to see available models.`, no session left. The provider-prefixed model the worker tried first is accepted by Paseo and fails later, so it gives no refusal: that is Paseo's behaviour, outside this item, and the worker offered it as a follow-up.

## Did anything unplanned change?
No. Changed files: `govkit/bin/lib/launch.mjs` (tasks 1, 2, 3), `tests/govkit/launch.test.mjs` (tasks 1, 3), and the change's own records (`plans/general-hand-over/plan.md`, `ledger.md`). Every code change is inside its task: the start argument, `paseoReason` and its use in `run`, `messageReason`, and their tests. The notice start path (`createWithNotice`) is untouched, as the plan says.
Planned tests: task 1.3 and task 3.2 were written and run, and the project check passed. No document was planned; the comments over `paseoReason` and `messageReason` are true of the code.

## Was every action taken covered by an approval?
Compared: entries 2, 3 and 4 each say "Actions that needed a yes: none"; every task's "Actions:" line is none; the plan's section says none, and describes the live check as a throwaway Paseo session on this Linux host in a scratch folder, archived. What was taken: throwaway Paseo sessions on this Linux host (task 2: one check session, plus one stray agent started in the planning worktree while diagnosing, archived at once; task 3: two "live3 check" sessions, one stopped by the kit's folder guard, one archived by hand). None is on the always-yes list: no Windows host, no push, no install, nothing deleted outside the change's own work (each archived session was one the worker had just made). More sessions were made than the plan's "one", which is a note, not an uncovered action.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
1. Against the item: it asks for the current option (done: `--no-wait`) and Paseo's own reason on a refused start (done: JSON message, its `Error:` line, else the first plain line), and "everything else about starting a worker stays as it is" (only the one argument and the error reading changed). Nothing from "Not included" was touched: no general hand-over for a project's own tool, no background mark of a workspace.
2. The plan's tasks and Parts affected stay inside the item. Reading the error in the shared `run` reaches every Paseo command, not only the start; the plan states this as a decision, and it changes only which line of a failure is given as the reason, so it serves the item's "Paseo's own reason" without adding behaviour the item excludes.
3. Every changed code file is in Parts affected. Ratings hold: risk low (two small reversible edits, tested), openness low (the research's repair), reach middle (every hand-over's start and error text). No requirement the item did not name is made untrue: R1–R9 do not depend on the start option or the wording of a failure reason; the uncertain-start handling (`timedOut`/`exitedZero`) is unchanged.

## Is each scenario shown by evidence?
- Paseo refuses a start: shown by the unit test with the live-shaped message and by entry 4's live check, where a start with a model Paseo refuses fails with `Model "nosuchmodel" not found…`, not with the warning or the workspace note.
To check: run `node --test tests/govkit/launch.test.mjs` in the change's worktree and see "startWorker gives the Error: line of a several-line JSON message" pass; live, a start with the bare model name `nosuchmodel` fails with an error that names that model.
- A start on Paseo 0.20: shown by entry 3: Paseo 0.20.1, `--no-wait`, no deprecation warning, the worker replied with the scratch folder it was given, then closed and archived.
To check: hand a worker on this host (any `govkit hand …`) and see it start with no Paseo "Warning:" line about `--background`, in the folder it was given.
The item's "You will see" for a missing model is true at the launcher, but a real hand-over checks the model first (`hasModel` in hand.mjs) and refuses with the kit's own message naming the model before Paseo is asked; and a provider-style name Paseo does not refuse at start. See the notes.

## What could be improved
- Proofs that are observations (a described `node -e` script, an expected output line) are run by the mechanical check as shell commands and flagged "proof failed" · why: the flags look like failures and every reviewer must work out they are not · seen: this check, task 2 (`node -e`, exit 9) and task 3 (`Error: Model "…" not found`, exit 127) · for: execution
- The thrown error for a refused start reads "Error: Error: Model … not found" when printed with its type, since Paseo's own line already begins `Error:` · why: a doubled prefix in what the owner reads · seen: test regex `/^Error: Error: Model "x" not found/` in tests/govkit/launch.test.mjs · for: sessions

## Findings
- [note] The live checks made more throwaway Paseo sessions than the plan's one (a stray agent in the planning worktree and two "live3 check" sessions), each archived or stopped; none remains · evidence: entries 3 and 4, "Proof observed" and "Differs from the task"
- [note] A hand-over with a model the host lacks is refused by the kit's own `hasModel` check (naming the model) before Paseo is asked, and a provider-style unknown model is accepted by Paseo at start; Paseo's refusal reason shows only for names Paseo refuses at start · evidence: govkit/bin/lib/hand.mjs lines 378, 483, 973; entry 4 "Differs from the task"
- [note] Tasks 2 and 3 carry "proof failed" flags from observation proofs the runner cannot run; the live evidence in entries 3 and 4 shows what they name · evidence: Mechanical check, "Proofs run"

---

entry: 6
kind: completion
record: plan-ledger
plan: general-hand-over
action: completion
route: accepted
date: 2026-12-09
session: 01a25892-7c2a-769f-982f-7a4750b69cc9
authority: Yes
base: 728a0b644
summary: accepted on the owner's yes given at the plan: general-hand-over
outcome: accepted

## Scenarios
- launcher-shows-paseo-errors · A start the host refuses is reported with the host's reason · Paseo refuses a start: accepted on the delivery review: its check judged the scenario shown by evidence
- launcher-shows-paseo-errors · A start the host refuses is reported with the host's reason · A start on Paseo 0.20: accepted on the delivery review: its check judged the scenario shown by evidence

## Waived
none

## Follow-ups raised
- when-a-hand-run-paseo-run-is-made-from-i-20261209 · offered · for sessions · When a hand-run `paseo run` is made from inside a session without --workspace, Paseo runs it in the caller's workspace (one stray agent started in the planning worktree during my check; archived at once)
- the-thrown-error-for-a-refused-start-rea-20261209 · offered · for sessions · The thrown error for a refused start reads "Error: Error: Model … not found" when printed with its type, since Paseo's own line already begins `Error:`
- the-project-s-check-ran-long-in-plan-gen-20261209 · offered · for review · the project's check ran long in plan general-hand-over: 302.2 s, expected 300 s
- proofs-that-are-observations-a-described-20261209 · offered · for execution · Proofs that are observations (a described `node -e` script, an expected output line) are run by the mechanical check as shell commands and flagged "proof failed"
- at-the-meaning-stage-a-planner-in-the-ch-20261209 · offered · for sessions · At the meaning stage a planner in the change's folder cannot take in its research worker's result: the take-in looks for the drafts in the main checkout and refuses not-started
- an-sdk-projects-use-to-build-their-own-a-20261209 · taken · for new capability · An SDK projects use to build their own agent apps on the kit: the action framework (a project's own governed process) and session orchestration (hand-overs, notices, timed checks, cost) as one documented, versioned interface
- a-model-with-a-provider-style-prefix-tha-20261209 · offered · for new capability · A model with a provider-style prefix that the host does not offer is accepted by `paseo run` and fails only afterwards (status error), so the kit's start reports success

## Not accepted
none

## Integrated
- Merged: 728a0b644 (change/general-hand-over) into main
- sessions: added R10 · A start the host refuses is reported with the host's reason
- Items delivered: launcher-shows-paseo-errors

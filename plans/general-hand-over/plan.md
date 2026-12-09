# Plan: general-hand-over

Items: launcher-shows-paseo-errors
Risk: low: the repair is two small reversible edits to the launcher, and a mistake shows at once in its tests and the live start
Openness: low: the research found the cause and the one repair: Paseo's current option and its real error read from its JSON
Reach: middle: the launcher is used by every hand-over the kit makes, but only its start call and error reading change

## Executive summary
- The kit starts workers on Paseo with its current option (`--no-wait`) instead of the deprecated one, so Paseo prints no warning.
- When a Paseo command fails, the kit reports Paseo's own error (its JSON error message, else its first line that is not a warning or a workspace note), so a refused start says why.
- Nothing else about starting, watching or closing workers changes.
- Left out: the general hand-over for projects' own tools, which stays wanted for the planning of the wider toolkit.

## Parts affected
- `govkit/bin/lib/launch.mjs`: the plain start passes `--no-wait`; the shared command runner reports Paseo's real error on a failed command · used by: every hand-over and every other Paseo call the kit makes
- `tests/govkit/launch.test.mjs`: the pinned start arguments and the failure-reading cases · used by: the check before merge
- Evidence read: the follow-up from the moves of adr-delivery and adr-production (the start failed with only the warning line), and research report #74, which reproduced the masked error on this host's Paseo 0.20.1.

## Actions that need a yes
- none: two edits and their tests in this repository; the live check starts one throwaway Paseo session on this Linux host in a scratch folder and archives it.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Start | `startWorker`, the plain `paseo run` call | `--no-wait` in place of `--background`; nothing else in the arguments changes |
| Error | `run`, a non-zero exit | the reason is Paseo's JSON `error.message` (stdout, then stderr), else the first stderr line that is not a `Warning:` or `Using workspace` note, else as today |

## Simpler alternatives considered
- Swapping the option alone: rejected, because Paseo's "Using workspace" note would still be shown as the reason.

## Decisions

### Read the error in the shared runner
- **Choice:** the change is made in the one function every Paseo command goes through.
- **Why:** any refused Paseo command hides its reason the same way; one place fixes all.
- **Rejected:** a fix in the start alone: other commands would keep the fault.

### Keep the first real line
- **Choice:** without JSON, the first stderr line that is not a note, not the last line.
- **Why:** it keeps today's behaviour for every message that has no note before it.
- **Rejected:** the last line: it would change the reason given for errors that print detail after their message.

## Risks and assumptions
- Assumes: Paseo 0.20.1 starts a worker with `--no-wait` as it did with `--background`; the live check in task 2 shows it first (not checked).
- Assumes: Paseo's failed commands print their error as JSON with `error.message` when `--json` is given (checked: reproduced in research report #74 with a model the host lacks).
- Risk: the option change stops every plain start → the live check starts a real worker before delivery, and the change is one line to revert.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| launcher-shows-paseo-errors | A start the host refuses is reported with the host's reason | Paseo refuses a start | A start asked for a model the host does not offer fails with Paseo's message naming the model, not its warning | proof |
| launcher-shows-paseo-errors | A start the host refuses is reported with the host's reason | A start on Paseo 0.20 | A worker starts on this host's Paseo in the folder it was given, with no deprecation warning | proof |

## Not included
- The general hand-over for a project's own tool (item general-hand-over): stays wanted, for the planning of the wider toolkit.
- The background mark of a workspace (open follow-up the-kit-omits-the-background-mark-so-a-w-20261208).
- The start path that asks for the finish notice: it does not use the command line and works as it is (research report #74).

## Research relied on
- `#74`: the failure was Paseo's real error hidden behind its first warning line; `--no-wait` is the documented option; the JSON error carries the reason; the notice path works on 0.20.1.

## Tasks

### 1. The launcher uses Paseo's current option and reports its real error
Realizes: A start the host refuses is reported with the host's reason
Read: `govkit/bin/lib/launch.mjs`, `tests/govkit/launch.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/launch.mjs`: the plain start in `startWorker` passes `--no-wait` where it passed `--background`, and no other argument changes.
- 1.2 `govkit/bin/lib/launch.mjs`: `run` gives, for a non-zero exit, Paseo's JSON `error.message` from stdout or stderr when there is one, else the first stderr line that does not start with `Warning:` or `Using workspace`, else what it gives today.
- 1.3 `tests/govkit/launch.test.mjs`: the pinned start arguments hold `--no-wait`; a failure whose stderr holds the warning, the workspace note and then a JSON error gives the JSON message; a failure with only the two notes and a plain line gives that line; the existing first-line case still passes.
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` passes.
Where: a worker
Profile: cheap-executor: small mechanical edit whose proof a command runs

### 2. A worker starts on this host's Paseo, and a refused start says why
Realizes: A start the host refuses is reported with the host's reason
Read: `govkit/bin/lib/launch.mjs`
Actions: none
- 2.1 (no file): with the changed launcher, one worker started through `startWorker` on this host's Paseo, in a scratch folder under /tmp with its own workspace, starts, replies with that folder, and is archived; a second start with a model the host does not offer fails with Paseo's message naming the model; Paseo's version and both outcomes are written in the delivery entry.
Proof: a short `node -e` script importing `govkit/bin/lib/launch.mjs` that makes both starts and prints the reference and folder of the first and the error of the second; expected: a reference and the scratch folder, then an error naming the missing model.
Where: a worker

### 3. A refused start names its cause from Paseo's whole message
Realizes: A start the host refuses is reported with the host's reason
Read: `govkit/bin/lib/launch.mjs`, `tests/govkit/launch.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/launch.mjs`: when Paseo's JSON `error.message` has several lines, the reason given is its last line starting `Error:` when there is one, else its first line that does not start with `Warning:`; a one-line message is given as today.
- 3.2 `tests/govkit/launch.test.mjs`: a JSON message of the shape seen live ("Failed to create agent: …", then `Warning:` lines, then `Error: Model "x" not found …`) gives the `Error:` line; the cases of task 1 still pass.
- 3.3 (no file): the second half of task 2's live check is run again on this host's Paseo: a start with a model the host does not offer fails with a reason naming that model, and no session is left running.
Proof: `node --test tests/govkit/launch.test.mjs` passes, and the live start with a missing model prints Paseo's `Error: Model "…" not found` line.
Where: a worker

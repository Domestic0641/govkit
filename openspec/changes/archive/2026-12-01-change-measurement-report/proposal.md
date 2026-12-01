# Proposal

## Why

The idea `action-framework` must make governed work faster and cheaper with fewer owner steps, and it adopts a saving only when measurement shows it helps (intent version 3, done item 1). Today nothing measures a change. Finding where the time, tokens and owner involvement went in change `guard-uncommitted-work-at-ticks` took a research worker reading session records with one-off scripts (idea research entries 5 to 8); the kit has no command for it, `osgk session find` misses the sessions that commit nothing (executors, isolated reviewers), and the bridge records cost as 0.

## What Changes

- A new kit command, `osgk measure "change <name>"`, reports for one change, per session and summed: elapsed time, active time, requests, tokens by kind (input, output, cache read, cache write), estimated cost, owner messages, owner stops and context size (largest request, compactions).
- `osgk measure "idea <slug>"` reports the idea's own planning, split by action (intent, research, sequence, proposal and the others its sessions ran), one summary line for each change the idea produced, and the total.
- Work is counted against the target it was done for, as the session labels and route commits record it: no rule shares idea planning out among changes, and nothing is counted twice.
- The command finds every session behind a target: those whose commits name it, and the sessions they started, through the "started by" link each session already stores.
- Cost is labelled an estimate, from a dated price table in the kit's configuration that a host may override, as model roles are overridden.
- Stops follow the owner's three-stop model: approval stops are read from the records' owner answers; other owner messages count as questions.
- Output is counts only: no message text, no private paths.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The command is a new command contract in `framework.md`; no accepted requirement changes.

## Impact

- New `.openspec-kit/bin/measure.mjs` and a library module under `.openspec-kit/bin/lib/`; the session adapter gains read-only access to a session's usage records.
- New price table under `.openspec-kit/config/`.
- `.openspec-kit/framework.md`: the `measure` command contract, and the rendered copies the kit derives from it; `osgk` dispatch and the install manifest list the new files.
- A no-model check with synthetic session records.

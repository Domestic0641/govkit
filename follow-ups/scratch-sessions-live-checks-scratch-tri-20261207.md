# Scratch sessions (live checks, scratch trials, replays) do not clutter Paseo: no new project or workspace, or one that is removed when the run ends

## Why it matters
After the recent changes the owner had ten or more Paseo projects and workspaces left by scratch trials and live checks, and deleted them by hand.

## What was seen
Owner, 2026-12-07; the trials of the changes levels and profiles ran agents in throwaway folders under /tmp, and Paseo makes a project and workspace for each new folder

## Owner's words
"scratch sessions eg live checks should NOT clutter paseo as new workspaces . or if that is necessary they should be removed . after recent changes i had 10+ paseo projects/workspaces i had to manually delete."

## Possible approach
Either run scratch agents outside Paseo (plain pi with its own session folder), or start them in one standing 'scratch' workspace, or have the trial's set-up archive the workspace and remove the project when it ends, also when it fails. Belongs with the scratch-trial tool (the-scratch-trial-becomes-a-tool-one-com-20261207) and session orchestration (closing finished sessions).

## Not checked
Whether Paseo can remove a project by command, and whether a run outside Paseo is still visible enough to the owner

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a24eef-cebd-7141-8e20-25438f05236d
- authority: scratch sessions eg live checks should NOT clutter paseo as new workspaces . or if that is necessary they should be removed . after recent changes i had 10+ paseo projects/workspaces i had to manually delete.
- base: 02dc75492
- summary: Scratch sessions (live checks, scratch trials, replays) do not clutter Paseo: no new project or workspace, or one that is removed when the run ends
- for: execution
- seen-in: direct work
- project: none
- status: taken
- note: taken: scratch-runs-leave-nothing (the owner said: Appprbe)

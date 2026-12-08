# A scratch run leaves nothing behind in the host's lists

## Why
Live checks, trials and replays start agents in throwaway folders, and the host makes a project and a workspace for each. After the recent changes you deleted more than ten by hand.

## Contributes to
- sessions: what the kit starts for a scratch run is hidden while it runs and gone when it ends.
- Objective: Owner's time: you clear nothing up by hand after a live check or a trial.

## What changes
- The kit has one way to start a scratch session in a throwaway folder. It is hidden from the host's lists of sessions and workspaces while it runs.
- When the run ends, also when it fails, its sessions are closed and its project and workspace are removed; its log is kept with the change.
- The rules for live checks and the instructions a worker gets say to use this way, and never to start an agent in a new folder by hand.

## Why this is the least
One way to start a scratch run that cleans up after itself is the least that stops the clutter; a rule alone would leave every worker to remember the clean-up.

## You will see
- After a change with live checks, the host's lists of projects and workspaces hold nothing the checks made.
- The planner names a scratch run and says how to show it while it runs.

## Not included
- Building the throwaway project itself with one command (the scratch-trial tool, an open follow-up).
- Removing what earlier runs left behind.

## Depends on
- `sessions-run-themselves`: closing a session and the host operations are built there.

## Capability: sessions
### Added requirements
#### Requirement: A scratch run leaves nothing in the host's lists
A session started for a live check, a trial or a replay is hidden while it runs and removed when the run ends.

##### Scenario: A scratch session is started
- WHEN a scratch session is started through the kit
- THEN it does not appear in the host's lists of sessions and workspaces, and the session that started it names it and says how to show it

##### Scenario: The run ends
- WHEN a scratch run ends, also when it fails
- THEN its sessions are closed, the project and workspace the host made for it are removed, and its log is kept with the change

##### Scenario: A worker needs a scratch session
- WHEN a live check or a trial is handed to a worker
- THEN its instructions say to start scratch sessions through the kit and never in a new folder by hand

##### Scenario: A host without hidden workspaces
- WHEN the host cannot hide a workspace
- THEN the scratch run is still removed when it ends

## Follow-ups taken up
- scratch-sessions-live-checks-scratch-tri-20261207

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-08
- session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
- authority: Appprbe
- base: 8bde219f476b0001935f5eee53b252dc8b0b8f30
- summary: A scratch run leaves nothing behind in the host's lists
- status: wanted
- note:

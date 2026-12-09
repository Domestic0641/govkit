# A project's tool can hand work to a worker through the kit

## Why
dagster-etl's data-change tool lost its way to start workers and reviewers when the old kit was removed. The owner wants it to reuse how govkit starts and watches workers, not keep a second copy of that code.

## Contributes to
- sessions: work handed on by a project's own tool comes back to the session that handed it, as the kit's own hand-overs do.
- Objective: Cost: one way of starting and watching workers serves the kit and the projects' own tools, so it is built and repaired once, with an interface chosen as the first piece of a kit projects build their own agent tools on.

## What changes
- A project's own tool can start a worker on instructions it supplies, in a folder and on a model and effort it names, outside any govkit plan.
- The session that ran the tool is told when the worker ends, and is woken to check it if it has not ended by twice the expected time, as with the kit's own hand-overs.
- The worker's result lands in a file the tool names, with a line of what the worker cost; the worker's session is then closed.
- The kit writes nothing into its own records for such a hand-over; the tool keeps its own records and approvals.
- The hand-over is a documented interface, the first piece of a kit projects build their own agent tools on: a project's code can rely on it from one release to the next, and a change to it is announced in the release.
- A worker can again be started through Paseo 0.20, which today refuses the kit's start.

## Why this is the least
This is the one thing dagster-etl's tool lost that it cannot do for itself: start a worker and have the result come back. Making it a documented, stable interface now costs little and spares dagster-etl a second change when the wider kit for projects' own tools is built. A smaller version without the wake-up or the close would leave its sessions waiting or left open, and without the Paseo 0.20 repair the new start would fail on this host's projects.

## You will see
- From a scratch folder, with no govkit plan, one command starts a worker on a short instructions file; the session that ran it is told when it ends, the result file holds the worker's answer and the command prints its cost.
- The same on a host without Paseo: the command says it cannot be told and names the command that waits for the worker.

## Not included
- A worktree on a branch the tool names (such as `project/<name>`): dagster-etl already makes its own worktree; the hand-over opens the host's workspace for whatever folder it is given.
- The old kit's planner mark and launch-approval setting: nothing replaces them, as govkit tells the handing session directly and the owner's approval stays in the tool's own records.
- dagster-etl's tool adopting the command: that is dagster-etl's own work, after a release.
- Checking the content of the result: the tool judges its own result.
- The rest of a kit for projects' own agent tools (a project's own governed process, more hosts, several workers at once): recorded as a follow-up to scope as a whole later.

## Depends on
none

## Capability: sessions

### Added requirements

#### Requirement: A project's own tool can hand work to a worker
A project's own tool can have the kit start a worker on instructions it supplies, outside any plan, and get the result back in a file it names, with the same notice, timed check and close as the kit's own hand-overs.

##### Scenario: A tool hands work on
- WHEN a project's tool asks the kit to start a worker with an instructions file, a folder, a model and effort, an expected time and a result file
- THEN the worker starts in that folder on that model, the command prints the worker's name and expected time, and the session that ran it is free

##### Scenario: The worker ends
- WHEN the worker has written its result and its session ends
- THEN the session that ran the tool is told, and the one command it then runs checks that the result file is there and not empty, prints the worker's cost, and closes the worker's session

##### Scenario: The worker stops without a result
- WHEN the worker errors, is stopped, or ends without writing the result file
- THEN the command says the hand-over failed with the worker's last words and leaves the worker's session open to look at

##### Scenario: No result by the expected time
- WHEN twice the expected time has passed and the worker has not ended
- THEN the session that ran the tool is woken to check it, and can move the check, stop the worker or wait for it, as with the kit's own hand-overs

##### Scenario: The kit's own records are untouched
- WHEN such a hand-over starts, ends or fails
- THEN no govkit plan, ledger or record is written, and the tool's own records are left to the tool

##### Scenario: A host without Paseo
- WHEN the host cannot tell a session that a worker has ended
- THEN the command says so and names the command that waits for the worker and takes its result in

##### Scenario: The interface is kept across releases
- WHEN a project's code calls the hand-over as its documentation describes, and the project is updated to a later release
- THEN the call still works, or the release notes name the change and what the project must do

##### Scenario: Paseo 0.20
- WHEN a worker is started, by this command or by the kit's own hand-overs, on a host with Paseo 0.20
- THEN it starts in the folder it was given, and Paseo's notes on its error output are not read as a failure

## Follow-ups taken up
- a-general-hand-over-a-project-s-own-tool-20261208
- worker-launch-fails-with-paseo-0-20-it-p-20261209

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-09
- session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
- authority: A [to: approve this item now and plan it; then this session scopes the SDK sequence as its own planning]
- base: aab88376a9737be3841d973c5a82c35a0f8d859f
- summary: A project's own tool can hand work to a worker through the kit, outside any plan, and get the result back in a file it names
- status: wanted
- note:

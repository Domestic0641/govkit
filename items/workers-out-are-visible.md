# A worker that is out shows as one worker and one timer

## Why
While a worker is out, Paseo's app shows seven timers with names like `govkit-research-20261208140022-3` under its planner and does not show the worker at all, so you cannot see what is running.

## Contributes to
- sessions: what the host shows for a worker that is out is the worker and one timed check, named so that you can read them.
- Objective: Owner's time: you see what is running at a glance and do not have to ask the planner.

## What changes
- A running worker shows in Paseo's app under the planner that handed it the work, and leaves when its result is filed.
- Each worker that is out has one timer line, not seven, named `check`, then the kind of work, then the change.
- The timed check keeps its times: first at twice the expected time, then every ten minutes, ending an hour after the first.
- Moving the next check, stopping a worker and ending a change leave no timer behind, as now.

## Why this is the least
One visible worker and one named timer is the least that tells you what is running. Paseo cannot hide a timer, so one line is the fewest there can be while the timed check stays.

## You will see
- In Paseo's app, under a planner whose worker is out: the worker by its name, and one line `check · research · <the change>` in place of seven.
- After the result is filed: neither.

## Not included
- Hiding the timer: Paseo lists every active timer of a session, and nothing in its code leaves one out.
- Any change to when a check comes or to what the planner does at one.
- Workers started the old way, without the finish notice, on a host that cannot tell a session.

## Depends on
- `sessions-run-themselves`: delivered; this item changes how its timers are set and how its workers are created.

## Capability: sessions
### Added requirements
#### Requirement: A worker that is out can be seen
While a worker is out, the host shows the worker and at most one timed check for it, each under a name a person can read.

##### Scenario: A worker is running
- WHEN a session has handed work to a worker on a host that lists a session's workers
- THEN the worker is listed under that session by its role and the change, and is no longer listed once its result is filed

##### Scenario: The timed check
- WHEN a worker is out and its timed check is set
- THEN the host lists one timer for it, named `check`, then the kind of work, then the change, and none once the result is filed, the worker is stopped or the change ends

##### Scenario: The next check is moved
- WHEN the session moves the next check of a worker that is out
- THEN the host still lists one timer for that worker

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-08
- session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
- authority: Yes to all
- base: 6f2bd9a3267c5f2b09642225a231fc53b8b0395e
- summary: A worker that is out shows as one worker and one timer
- status: wanted
- note:

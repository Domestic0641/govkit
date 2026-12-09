# A project can define its own governed process on the kit

## Why
A project such as dagster-etl has repeatable work of its own, like a data change with fixed steps. Today it needs a separate toolkit, because a project can add rules to the kit's cards but not a process of its own.

## Contributes to
- project-processes: is the capability's first item.
- Objective: Outcome: a project's own repeatable work runs with the same control as a change to the project.

## What changes
- A project can declare a process of its own: its steps, what each must record, and where it stops for the owner.
- The kit runs that process with the same guarantees as its own actions.
- A project's process adds to the kit and never changes the kit's own parts.
- An update of the kit says whether a project's process still fits.

## Why this is the least
One small process declared, run and checked across an update is the least that shows a project can add its own governed work; without the update check a project's process could break silently at the next release.

## You will see
- A sample project that declares one small process, started and finished through the kit's commands, with its records complete.

## Not included
- Moving dagster-etl's ETL change onto it: that is dagster-etl's own work.
- The design: how a process is declared is decided when this item is planned.

## Depends on
- `release-install-update`: a project's process is declared against an installed release.
- `public-interface`: a declared process is a part a project relies on across releases, so it comes under the kit's stated promise for its public parts, which must exist first.

## Capability: project-processes

### Added requirements

#### Requirement: A project can add its own governed process
A project declares a process once, and the kit runs it with the same guarantees as its own actions.

##### Scenario: A project's process is run
- WHEN a project has declared a process and an agent starts it
- THEN the kit gives the agent each step, creates the records the step must fill, and refuses to go on while a record is incomplete

##### Scenario: The owner's stops
- WHEN a project's process says where the owner decides
- THEN the kit stops there and records the owner's words

##### Scenario: The kit's own parts
- WHEN a project declares a process
- THEN it adds its own steps, records and routes, and cannot change those of the kit

##### Scenario: The kit is updated
- WHEN the kit is updated in a project that has its own process
- THEN the update says whether the process still fits the new release

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-09
- session: 01a25855-c6bf-76e1-abb1-6e7f576a1265
- authority: Yes [to: approve and stop; and record the settings-typo follow-up]
- base: aab88376a9737be3841d973c5a82c35a0f8d859f
- summary: A project can define its own governed process on the kit
- status: wanted
- note:

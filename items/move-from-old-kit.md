# A project on the old kit is moved to govkit

## Why
Five projects run on the old kit. Their specs, roadmaps and improvement proposals are in its layout, which govkit does not read.

## Contributes to
- distribution: adds the one-time move from the old kit.
- Objective: Outcome and Owner's time: every project runs on one kit, and nothing the owner decided in the old one is lost.

## What changes
- One guided process moves a project from the old kit to govkit, proven first on the smallest project.
- The project's specs become capabilities with requirements; where they are better grouped differently, the regrouping is proposed and the owner approves it.
- Specs that look out of date are pointed out for the owner to keep, correct or drop.
- Finished work stays as history; unfinished roadmap items and open proposals are offered as wanted items or follow-ups.
- The project's own instructions are kept.

## You will see
- test-offload moved first: `govkit status` lists its capabilities, and its history is still there.
- For each project, one ask listing the proposed capabilities, the specs flagged as out of date, and what is offered as wanted.

## Not included
- Adapting dagster-etl's own ETL process: that is dagster-etl's own work once it is on govkit.
- Converting archived changes, finished roadmaps or closed proposals: they are kept as they are.
- Finishing changes that are in flight under the old kit: they finish there first.

## Depends on
- `release-install-update`: the move installs a release of govkit.

## Capability: distribution

### Added requirements

#### Requirement: A project on the old kit can be moved to govkit
A guided, one-time process moves a project from the old kit without losing what the owner decided there.

##### Scenario: Changes in flight
- WHEN a project has a change in flight under the old kit
- THEN the move lists it and does not start until it is finished, or the owner says to park it

##### Scenario: Specs become capabilities
- WHEN a project's specs are moved
- THEN each requirement and its scenarios go to a capability, the grouping into capabilities is proposed by the kit's rule for capability boundaries, and the owner approves the capabilities and their purposes

##### Scenario: Specs that are better regrouped
- WHEN a project's specs overlap, or split one subject across several
- THEN the move proposes how to consolidate or reorganise them, and the owner approves the result

##### Scenario: A spec that looks out of date
- WHEN a spec no longer matches the project as it is
- THEN the move points it out, and the owner keeps, corrects or drops it

##### Scenario: History is kept
- WHEN a project has archived changes, finished roadmaps or closed proposals
- THEN they stay as they are, in a place named as history

##### Scenario: Unfinished wants
- WHEN a project has unfinished roadmap items or open improvement proposals
- THEN each is offered as a wanted item or a follow-up, and the owner keeps or drops it

##### Scenario: The old kit is replaced
- WHEN the move is carried out
- THEN the old kit's files and its block in the agent instructions are removed, govkit is installed, and the project's own instructions are kept

##### Scenario: Places that call the old kit
- WHEN the project's own code, tests or documents name the old kit's files or commands
- THEN the move lists each place before it starts

##### Scenario: The report
- WHEN a move has finished
- THEN it reports what was moved, what was kept as history, what was dropped and what is left for the owner

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-06
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: Yes
- base: 1d5d5fef06a359fe5e1c45c45e141a7e21b24ae1
- summary: A project on the old kit is moved to govkit
- status: wanted
- note:

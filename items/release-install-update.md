# The kit can be released, installed in a project and updated

## Why
govkit runs only in the repository that builds it. No other project can use it, and nothing would carry its improvements to a project that did.

## Contributes to
- distribution: gives the capability its first three parts: a release, an install and an update.
- Objective: Cost and Owner's time: one command brings a project onto the kit or up to date, with no hand work.

## What changes
- A release of the kit is a version tag, cut with one command after the kit's own check has passed.
- One command installs a release into a project: the kit's files, a command to run it, and the kit's rules in the project's agent instructions.
- One command updates a project to a later release.
- The kit's files and the project's files are kept apart: an install or an update never changes the project's own settings, requirements, records or instructions.
- A kit file edited inside a project stops the update, which says which file.

## You will see
- A test project with no kit: after one command it runs `govkit status`, and a small change can be taken through it.
- After a new release, one command in that project brings it to the new version, and the project's own files are unchanged.
- Edit a kit file in the project and run the update: it refuses and names the file.

## Not included
- Moving a project from the old kit (the item move-from-old-kit).
- A project's own processes on top of the kit (the item project-defined-processes).
- A signed bundle or a release page: a release is a tag.
- A documentation map: a project that wants one keeps its own.
- Rewriting the README and the old documents of this repository beyond what explains install and update.

## Depends on
none

## Capability: distribution

### Added requirements

#### Requirement: A release is a version tag cut by one command
A release of the kit is a numbered version that fixes exactly which files it holds.

##### Scenario: A release is cut
- WHEN the owner cuts a release
- THEN the kit's own check has passed on that code, the version number is the next one of the kind the owner chose, and the tag is published

##### Scenario: The check fails
- WHEN the kit's own check fails on the code to be released
- THEN no release is cut

##### Scenario: What a release holds
- WHEN a release is cut
- THEN it holds what a project needs to run the kit, and not this repository's audits, build plan or tests

#### Requirement: One command installs the kit in a project
A project with no kit gets a working kit from one command.

##### Scenario: A fresh install
- WHEN the kit is installed in a project that has none
- THEN the project holds the kit's files, a command that runs them, the kit's rules in its agent instructions, a settings file if it had none, and a record of the version and files installed

##### Scenario: Nothing is committed
- WHEN an install has finished
- THEN it has committed nothing, and it lists what it wrote

##### Scenario: The kit is already there
- WHEN the project already has govkit
- THEN the install refuses and names the update command

##### Scenario: The old kit is there
- WHEN the project holds the old kit
- THEN the install refuses and names the move from the old kit

##### Scenario: Working files are ignored
- WHEN the kit is installed
- THEN the folder the kit uses for drafts and worktrees is ignored by git in that project

#### Requirement: One command updates a project to a later release
A project on an earlier release is brought to a later one by one command.

##### Scenario: An update
- WHEN a project is updated
- THEN the kit's files and its rules in the agent instructions are replaced by the new release's, files the new release dropped are removed, and the record names the new version

##### Scenario: A kit file was edited in the project
- WHEN a kit file in the project differs from the release that was installed
- THEN the update refuses, names each such file, and changes nothing

##### Scenario: A change is open
- WHEN a change is open in the project
- THEN the update refuses until the change is completed or withdrawn

##### Scenario: Which version
- WHEN the owner asks which version a project has
- THEN the kit names the version and says whether any kit file differs from it

#### Requirement: The kit's files and the project's files are kept apart
An install or an update writes only the kit's own files.

##### Scenario: The project's own files
- WHEN the kit is installed or updated
- THEN the project's settings, its capabilities and requirements, its records and its own text in the agent instructions are unchanged

##### Scenario: The rules in the agent instructions
- WHEN the kit writes its rules into the project's agent instructions
- THEN it writes only between its own two markers, and refuses when the markers are missing or doubled

##### Scenario: No documentation map
- WHEN the kit is installed
- THEN it writes no documentation map; a project may keep its own

## Follow-ups taken up
- govkit-can-be-installed-in-and-updated-i-20261205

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
- summary: The kit can be released, installed in a project and updated
- status: wanted
- note:

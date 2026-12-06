# distribution

## Requirements

### Requirement: A release is a version tag cut by one command (R1)
A release of the kit is a numbered version that fixes exactly which files it holds.

#### Scenario: A release is cut
- WHEN the owner cuts a release
- THEN the kit's own check has passed on that code, the version number is the next one of the kind the owner chose, and the tag is published

#### Scenario: The check fails
- WHEN the kit's own check fails on the code to be released
- THEN no release is cut

#### Scenario: What a release holds
- WHEN a release is cut
- THEN it holds what a project needs to run the kit, and not this repository's audits, build plan or tests

(plan `install-and-upgrade`)

### Requirement: One command installs the kit in a project (R2)
A project with no kit gets a working kit from one command.

#### Scenario: A fresh install
- WHEN the kit is installed in a project that has none
- THEN the project holds the kit's files, a command that runs them, the kit's rules in its agent instructions, a settings file if it had none, and a record of the version and files installed

#### Scenario: Nothing is committed
- WHEN an install has finished
- THEN it has committed nothing, and it lists what it wrote

#### Scenario: The kit is already there
- WHEN the project already has govkit
- THEN the install refuses and names the update command

#### Scenario: The old kit is there
- WHEN the project holds the old kit
- THEN the install refuses and names the move from the old kit

#### Scenario: Working files are ignored
- WHEN the kit is installed
- THEN the folder the kit uses for drafts and worktrees is ignored by git in that project

(plan `install-and-upgrade`)

### Requirement: One command updates a project to a later release (R3)
A project on an earlier release is brought to a later one by one command.

#### Scenario: An update
- WHEN a project is updated
- THEN the kit's files and its rules in the agent instructions are replaced by the new release's, files the new release dropped are removed, and the record names the new version

#### Scenario: A kit file was edited in the project
- WHEN a kit file in the project differs from the release that was installed
- THEN the update refuses, names each such file, and changes nothing

#### Scenario: A change is open
- WHEN a change is open in the project
- THEN the update refuses until the change is completed or withdrawn

#### Scenario: Which version
- WHEN the owner asks which version a project has
- THEN the kit names the version and says whether any kit file differs from it

(plan `install-and-upgrade`)

### Requirement: The kit's files and the project's files are kept apart (R4)
An install or an update writes only the kit's own files.

#### Scenario: The project's own files
- WHEN the kit is installed or updated
- THEN the project's settings, its capabilities and requirements, its records and its own text in the agent instructions are unchanged

#### Scenario: The rules in the agent instructions
- WHEN the kit writes its rules into the project's agent instructions
- THEN it writes only between its own two markers, and refuses when the markers are missing or doubled

#### Scenario: No documentation map
- WHEN the kit is installed
- THEN it writes no documentation map; a project may keep its own

(plan `install-and-upgrade`)

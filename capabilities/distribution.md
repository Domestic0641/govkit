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

#### Scenario: The commit is already released
- WHEN the commit to be released already holds a release tag
- THEN no release is cut, and the refusal names the tag it holds

(plan `projects-stay-current`)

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
A project on an earlier release is brought to a later one by one command, and its open changes are brought up to date with it.

#### Scenario: An update
- WHEN a project is updated
- THEN the kit's files, its launcher and its rules in the agent instructions are replaced by the new release's, files the new release dropped are removed, and the record names the new version

#### Scenario: The update is committed
- WHEN an update has written the new release
- THEN it is committed on the project's default branch, and pushed only when the project's publication policy is not manual

#### Scenario: The default branch is not ready
- WHEN the project's main checkout is not on its default branch, or has uncommitted changes
- THEN the update refuses, says which, and changes nothing

#### Scenario: A kit file was edited in the project
- WHEN a kit file or the launcher in the project differs from the release that was installed
- THEN the update refuses, names each such file, and changes nothing

#### Scenario: A change is open
- WHEN a change is open in the project
- THEN after the commit, the default branch is merged into that change's branch, and into its worktree when it has one

#### Scenario: A change is skipped
- WHEN merging the default branch into a change's branch would conflict, its worktree has uncommitted changes, or Paseo shows an agent running in it
- THEN that branch and worktree are left as they were, the update still goes ahead for the rest, and it names the branch and why

#### Scenario: A skipped change is caught up
- WHEN the project is already at the release and an open change's branch does not yet hold the default branch
- THEN the update merges the default branch into it as above, and says the project was already current

#### Scenario: A leftover branch
- WHEN a change branch is already merged into the default branch, or holds no govkit plan, or its plan has ended
- THEN it does not count as an open change, and the update leaves it alone

#### Scenario: Which version
- WHEN the owner asks which version a project has
- THEN the kit names the version and says whether any kit file differs from it

(plan `projects-stay-current`)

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

### Requirement: A project on the old kit can be moved to govkit (R5)
A guided, one-time process moves a project from the old kit without losing what the owner decided there.

#### Scenario: Changes in flight
- WHEN a project has a change in flight under the old kit
- THEN the move lists it and does not start until it is finished, or the owner says to park it

#### Scenario: A branch that holds nothing
- WHEN a change's branch has commits the main branch lacks, and merging it into the main branch would change nothing
- THEN the move does not count the branch as a change in flight
- THEN it renames and keeps the branch, and the report lists it with its last commit and asks the owner whether to keep it

#### Scenario: A branch that holds work
- WHEN merging a change's branch into the main branch would change something or would conflict, or the move cannot tell
- THEN the move keeps the branch and counts it as a change in flight
- THEN its refusal says how much the branch holds and names what the owner can decide: finish it under the old kit, park it, or have it deleted on their yes

#### Scenario: Specs become capabilities
- WHEN a project's specs are moved
- THEN each requirement and its scenarios go to a capability, the grouping into capabilities is proposed by the kit's rule for capability boundaries, and the owner approves the capabilities and their purposes

#### Scenario: A divider line in a spec
- WHEN a spec has a `---` divider line standing on its own after a scenario
- THEN the move reads the spec as if the line were not there
- THEN any other line it cannot read still stops the move for that spec, and the survey names it

#### Scenario: Specs that are better regrouped
- WHEN a project's specs overlap, or split one subject across several
- THEN the move proposes how to consolidate or reorganise them, and the owner approves the result

#### Scenario: A spec that looks out of date
- WHEN a spec no longer matches the project as it is
- THEN the move points it out, and the owner keeps, corrects or drops it

#### Scenario: History is kept
- WHEN a project has archived changes, finished roadmaps or closed proposals
- THEN they stay as they are, in a place named as history

#### Scenario: Moved files a project's ignore rules match
- WHEN a file the old kit's folders track matches one of the project's ignore rules once it is under history
- THEN the move still carries it under history, tracked and unchanged
- THEN the project's ignore rules are left as they are

#### Scenario: Unfinished wants
- WHEN a project has unfinished roadmap items or open improvement proposals
- THEN each is offered as a wanted item or a follow-up, and the owner keeps or drops it

#### Scenario: The old kit is replaced
- WHEN the move is carried out
- THEN the old kit's files and its block in the agent instructions are removed, govkit is installed, and the project's own instructions are kept

#### Scenario: Places that call the old kit
- WHEN the project's own code, tests or documents name the old kit's files or commands
- THEN the move lists each place before it starts

#### Scenario: The report
- WHEN a move has finished
- THEN it reports what was moved, what was kept as history, what was dropped and what is left for the owner

#### Scenario: A finish that fails part-way
- WHEN the step that commits the move fails after it has changed something in the project
- THEN it says which of its changes were made before it failed, and how to undo them

(plan `move-keeps-ignored-files`)

### Requirement: One command updates every project on this host (R6)
Every project on this host that uses govkit is brought to the latest release by one command run in the kit's repository, and the owner gets one report.

#### Scenario: A sweep
- WHEN the owner runs the sweep in the kit's repository
- THEN each project that holds govkit, found under the folder searched (`~/Dev` unless the owner names another) or among the projects Paseo lists, is updated as one project's update is, and one line per project names its old and new version, the change branches merged, and what was refused and why

#### Scenario: One project refuses
- WHEN one project's update refuses
- THEN the other projects are still updated, and the report names the refusal

#### Scenario: Paseo is not there
- WHEN Paseo's list of projects cannot be read
- THEN the folder is still searched, and the report says Paseo's projects were not

#### Scenario: Already current
- WHEN a project is already at the latest release
- THEN its kit is left as it is, any open change skipped before is caught up, and the report says so

(plan `projects-stay-current`)

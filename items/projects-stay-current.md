# Every project on this host stays current with the kit

## Why
Each project is updated by hand, one at a time, and the update refuses while a change is open, so a project with work in progress stays on the old kit.

## Contributes to
- distribution: keeps every project on this host current with the latest release in one step, its open changes included.
- Objective: Owner's time: one command replaces a visit to each project and a merge into each open change.

## What changes
- One command, run in the kit's repository, finds every project that uses govkit under `~/Dev` or registered in Paseo (or under a folder the owner names), updates each to the latest release, and prints one line per project: its old and new version, the change branches it brought up to date, and anything it could not do and why.
- An update now goes ahead while a change is open: it commits the new kit on the project's main branch and merges that into each open change branch. A change whose merge would conflict, that has uncommitted edits, or where Paseo shows an agent working, is skipped and reported, and a later run catches it up; it is pushed only where the project's publication setting already allows pushing.
- An update also brings the project's launcher to the release's, and an old leftover change branch (already merged, or not a govkit plan) no longer blocks it.
- Cutting a release refuses when the commit already holds a release, instead of giving the same code two version numbers.

## You will see
- On scratch projects: one run updates them all, commits on each main, merges into their open change branches, and reports a conflict it left alone.
- A second release on the same commit is refused and names the tag already there.

## Not included
- Projects that exist only on GitHub and are not checked out on this host: they are not found or changed (a follow-up, if wanted later).
- Resolving a conflicting merge: it is reported for someone to resolve in that change.
- Pushing where a project's publication setting is manual.
- A project filing follow-ups for the kit: that is the item kit-follow-ups-from-projects.

## Depends on
none

## Capability: distribution

### Added requirements

#### Requirement: One command updates every project on this host
Every project on this host that uses govkit is brought to the latest release by one command run in the kit's repository, and the owner gets one report.

##### Scenario: A sweep
- WHEN the owner runs the sweep in the kit's repository
- THEN each project that holds govkit, found under the folder searched (`~/Dev` unless the owner names another) or among the projects Paseo lists, is updated as one project's update is, and one line per project names its old and new version, the change branches merged, and what was refused and why

##### Scenario: One project refuses
- WHEN one project's update refuses
- THEN the other projects are still updated, and the report names the refusal

##### Scenario: Paseo is not there
- WHEN Paseo's list of projects cannot be read
- THEN the folder is still searched, and the report says Paseo's projects were not

##### Scenario: Already current
- WHEN a project is already at the latest release
- THEN its kit is left as it is, any open change skipped before is caught up, and the report says so

### Changed requirements

#### Requirement: A release is a version tag cut by one command (R1)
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

##### Scenario: The commit is already released
- WHEN the commit to be released already holds a release tag
- THEN no release is cut, and the refusal names the tag it holds

#### Requirement: One command updates a project to a later release (R3)
A project on an earlier release is brought to a later one by one command, and its open changes are brought up to date with it.

##### Scenario: An update
- WHEN a project is updated
- THEN the kit's files, its launcher and its rules in the agent instructions are replaced by the new release's, files the new release dropped are removed, and the record names the new version

##### Scenario: The update is committed
- WHEN an update has written the new release
- THEN it is committed on the project's default branch, and pushed only when the project's publication policy is not manual

##### Scenario: The default branch is not ready
- WHEN the project's main checkout is not on its default branch, or has uncommitted changes
- THEN the update refuses, says which, and changes nothing

##### Scenario: A kit file was edited in the project
- WHEN a kit file or the launcher in the project differs from the release that was installed
- THEN the update refuses, names each such file, and changes nothing

##### Scenario: A change is open
- WHEN a change is open in the project
- THEN after the commit, the default branch is merged into that change's branch, and into its worktree when it has one

##### Scenario: A change is skipped
- WHEN merging the default branch into a change's branch would conflict, its worktree has uncommitted changes, or Paseo shows an agent running in it
- THEN that branch and worktree are left as they were, the update still goes ahead for the rest, and it names the branch and why

##### Scenario: A skipped change is caught up
- WHEN the project is already at the release and an open change's branch does not yet hold the default branch
- THEN the update merges the default branch into it as above, and says the project was already current

##### Scenario: A leftover branch
- WHEN a change branch is already merged into the default branch, or holds no govkit plan, or its plan has ended
- THEN it does not count as an open change, and the update leaves it alone

##### Scenario: Which version
- WHEN the owner asks which version a project has
- THEN the kit names the version and says whether any kit file differs from it

## Follow-ups taken up
- one-command-finds-every-project-hosted-o-20261206
- an-update-leaves-the-project-s-launcher-20261206
- govkit-update-refuses-on-any-local-chang-20261206
- release-does-not-refuse-a-second-tag-on-20261206

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-06
- session: 01a24b90-4433-75f5-a543-2b5968bbb48c
- authority: Yes
- base: d052768de7b424f787790726e6b1240ea0e23488
- summary: Every project on this host stays current with the kit
- status: wanted
- note:

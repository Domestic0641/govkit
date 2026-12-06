# Plan: install-and-upgrade

Items: release-install-update
Review: review
Why: New code that writes into other projects, in a capability that does not exist yet; a mistake could overwrite a project's files. The author should not be the only one to judge its design.

## Executive summary
- You cut a release of govkit with one command. It runs the kit's check, numbers the version and publishes a tag.
- One command, run in this repository, installs a release into another project: the kit's files in a `govkit` folder, a command to run it, the kit's rules in the project's `AGENTS.md`, and a record of what was installed.
- One command, run in the project, updates it to a later release.
- An install or an update touches only the kit's own files. It refuses when a kit file was edited in the project, when a change is open there, or when the old kit is present.
- It commits nothing: you see what was written and commit it yourself.
- Left out: moving projects from the old kit, a Windows launcher, and a project's own processes.

## What changes where

| Part | Where | What changes |
|---|---|---|
| The list of what a release holds | a new list file in the kit folder | names the folders a project needs: commands, cards, records, rules, standards, shared text, settings, and the design document |
| Release | a new command, `govkit release <patch, minor or major>` | runs the kit's check, works out the next version, makes and publishes the tag `govkit-v<number>` |
| Install | a new command, `govkit install <project folder>` | copies a release into the project, writes the launcher, the rules block, a settings file if none, the ignore line and the install record |
| Update | a new command, `govkit update`, run in the project | checks nothing was edited and no change is open, then replaces the kit's files and the rules block from a later release |
| Version | a new command, `govkit version` | names the installed version and any kit file that differs |
| In a project | `govkit/` (the kit), `bin/govkit` (the launcher), `govkit/install.json` (the record), the marked block in `AGENTS.md`, one line in `.gitignore` | written by install and update only |
| Never written | `govkit.yaml` once it exists, `capabilities/`, the records branch, the rest of `AGENTS.md`, any doc map | stay the project's |

## Simpler alternatives considered
- Copy the kit folder by hand or by a short script, with no record: simpler, but an update could not tell an edited kit file from an old one, and you chose the record.
- One command for both install and update: fewer words to learn, but an update must refuse in cases where an install must not, and two names keep the messages plain.
- Vendoring with git's subtree: no new code, but an edited kit file would merge silently, which is what you ruled out.

## Decisions

### Where the kit sits in a project
- **Choice:** the same places as in this repository: `govkit/` for the kit and `bin/govkit` for the launcher.
- **Why:** every card and rule already names those paths, so nothing in the kit's text has to change.
- **Rejected:** a hidden folder, as the old kit used: the kit's cards and rules are meant to be read.

### How the launcher runs in a project
- **Choice:** it runs the project's own copy of the kit directly.
- **Why:** in a project the kit's files change only through an update. Only this repository needs the special launcher that runs the kit as it was before a change.
- **Rejected:** the launcher of this repository, which would find no kit to run in a project.

### How releases are named
- **Choice:** tags `govkit-v<major>.<minor>.<patch>`, starting at `govkit-v0.1.0`.
- **Why:** this repository still holds the old kit's `v` tags, and the two must not be confused.
- **Rejected:** carrying on from the old kit's numbers.

### Where an update gets the release from
- **Choice:** the install records where the kit came from (this repository's address, or its folder when it has none), and an update reads the release from there; `--from` names another place.
- **Why:** an update is then one command with no arguments.
- **Rejected:** a package registry or a release page, which you ruled out with the signed bundle.

### What marks a kit file as edited
- **Choice:** the install record holds a fingerprint of every kit file and of the rules block; an update compares them before it changes anything.
- **Why:** it is the old kit's rule, and it never let a project drift.
- **Rejected:** overwriting without looking.

## Risks and assumptions
- Assumes: the kit's commands run from any folder they are copied to (checked: three scratch projects today ran a copied kit through a whole change).
- Assumes: a project has `git` and Node 20 or later, on Linux; the Windows hosts were not looked at (not checked)
- Assumes: a new project needs no records branch before its first command; the install task checks this and creates the branch if it is needed (not checked)
- Risk: the install damages a project's `AGENTS.md` → it writes only between its two markers, refuses when they are wrong, and commits nothing, so the change is visible and can be thrown away.
- Risk: a release is cut from code that does not work in a project → the release command runs the kit's check first, and the tests install a release into a scratch project and run it.
- Risk: `bin/govkit` already exists in a project as something else → the install refuses and names the file.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| release-install-update | A release is a version tag cut by one command | A release is cut | One command names the new version and publishes its tag | owner |
| release-install-update | A release is a version tag cut by one command | The check fails | With a failing check, no version is made | proof |
| release-install-update | A release is a version tag cut by one command | What a release holds | A project that installs the release gets no audits, build plan or kit tests | proof |
| release-install-update | One command installs the kit in a project | A fresh install | A test project with no kit runs the kit after one command, and a small change can be taken through it | owner |
| release-install-update | One command installs the kit in a project | Nothing is committed | After an install the project has uncommitted new files and a list of them | proof |
| release-install-update | One command installs the kit in a project | The kit is already there | A second install says the kit is there and names the update command | proof |
| release-install-update | One command installs the kit in a project | The old kit is there | In a project on the old kit, the install says so and names the move | proof |
| release-install-update | One command installs the kit in a project | Working files are ignored | The kit's drafts and worktrees never show up as changes in the project | proof |
| release-install-update | One command updates a project to a later release | An update | After a new release, one command brings the test project to it | owner |
| release-install-update | One command updates a project to a later release | A kit file was edited in the project | With a kit file edited, the update refuses and names the file | owner |
| release-install-update | One command updates a project to a later release | A change is open | With a change open, the update refuses until it is finished | proof |
| release-install-update | One command updates a project to a later release | Which version | Asking the project for its version gives the number and whether anything differs | proof |
| release-install-update | The kit's files and the project's files are kept apart | The project's own files | After install and update, the project's settings, requirements, records and own instructions are as they were | proof |
| release-install-update | The kit's files and the project's files are kept apart | The rules in the agent instructions | Only the part between the kit's two markers changes; with a marker missing or doubled it refuses | proof |
| release-install-update | The kit's files and the project's files are kept apart | No documentation map | No documentation map appears in the project | proof |

## Not included
- Moving a project from the old kit: the item move-from-old-kit. The install only refuses there and names the move.
- A project's own processes: the item project-defined-processes.
- A launcher for Windows: added when a project needs one.
- Removing the old kit's release scripts and documents from this repository: the open follow-up on the README and old documents.
- Installing into the five existing projects: that is the move.

## Research relied on
- `#11` the old kit's record-and-refuse update kept five projects free of edits; which files are the kit's and which the project's; the launcher works only here; the working folder is ignored only locally.

## Tasks

### Tests

- A release installed into a scratch project runs (`status` works there) · a file the kit needs is missing from the list of what a release holds, or a path in the kit assumes this repository · one test that installs from a tagged scratch copy of the kit and runs one command is the cheapest faithful check · task 1
- Install writes only the kit's files, commits nothing, and refuses when govkit or the old kit is there or `bin/govkit` is something else · an install overwriting a project's own file · one test over a scratch project with its own `AGENTS.md`, settings and a capability file, compared before and after · task 1
- Update replaces the kit's files and block, removes dropped files, and refuses on an edited kit file or an open change · an update that silently overwrites an edit · one test that installs one tag, edits a file, then tries a second tag · task 1
- `version` names the installed release, and names a kit file once it differs · a project that cannot tell what it runs · two assertions in the update test, before and after the edit · task 1
- After an install, `/.govkit/` is in `.gitignore` and a file made under `.govkit/` does not show in `git status` · the kit's drafts and worktrees committed by mistake · one assertion in the install test · task 1
- The rules block is written only between its markers and refused when a marker is missing or doubled · damage to a project's instructions · unit test of the block writer on four small texts · task 1
- Release makes the next tag only when the check passes · a release cut from failing code, or a wrong next number · one test in a scratch kit repository whose check is set to pass, then to fail; the tag is not pushed anywhere but a local bare remote · task 2
- These tests use scratch repositories and take seconds; they join the kit's check. Narrow them if install and update ever move out of the kit.

### Documentation

- `govkit/docs/install-and-update.md` · the owner, and an agent bringing a project onto the kit · documentation for users · how to cut a release, install it, update it and read the version; which files are the kit's and which the project's; what each refusal means; kept in the kit's repository, where release and install are run, while a project gets the same from `help` and from each refusal's own message (task 1.5) · task 3
- `govkit/design.md`, the capability table · a reader of the kit · context · the two new capabilities, each with its "What it is" line · task 3
- `govkit/trace.md` · whoever checks the kit · context · one row for each of the four new requirements, naming the command that serves it · task 3

### 1. Install, update and version
Realizes: One command installs the kit in a project; One command updates a project to a later release; The kit's files and the project's files are kept apart
Read: `govkit/bin/govkit.mjs`, `bin/govkit`, `govkit/bin/render.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/store.mjs`, `govkit/bin/lib/refusal.mjs`, `legacy/bin/install.mjs`, `legacy/bin/agents-block.mjs`, `tests/govkit/fixtures.mjs`, `govkit.yaml`, `.gitignore`
- 1.1 `new: govkit/install-manifest.txt`: lists the paths of `govkit/` that a release holds: `bin`, `cards`, `records`, `rules`, `standards`, `preamble`, `config`, `design.md`, and itself; nothing of `audit`, `docs`, `PLAN.md`, `needs.md`, `trace.md`.
- 1.2 `new: govkit/bin/lib/install.mjs`: `install` copies the manifest's paths of a named release (a tag of the kit's repository, the latest `govkit-v*` by default) into `<project>/govkit/`, writes the project launcher `bin/govkit` (it runs the project's own `govkit/bin/govkit.mjs`), writes the rules block between the kit's two markers in `AGENTS.md` (creating the file or adding the block when there is none; the block holds, before the rendered static rules, the lines a project's agent needs and this repository keeps in its hand-written part: the kit is run as `bin/govkit` from the top folder or a change's worktree, `bin/govkit help`, `status` and `next` say where things stand, every command is run plainly with its output never piped, cut or redirected, and the files under `govkit/` are the kit's and change only through `bin/govkit update`), writes `govkit.yaml` with the defaults only when the project has none, adds `/.govkit/` to `.gitignore` when missing, and writes `govkit/install.json` (version, where the kit came from: the address of the kit repository's `origin`, or its folder when it has no `origin`; the commit, a sha256 for each kit file and for the block). It commits nothing and returns the list of what it wrote; its closing message says the install must be committed on the default branch before a change is opened, since a change's worktree is made from that branch. It refuses, changing nothing: a folder that is not the top of a git checkout; `govkit/install.json` present (names `govkit update`); the old kit present (`.openspec-kit/` or an `osgk` launcher; names the move from the old kit); `bin/govkit` or `govkit/` present and not the kit's; the kit's own repository as the target; one marker missing or doubled.
- 1.3 `new: govkit/bin/lib/install.mjs`: `update` reads `govkit/install.json`, refuses (changing nothing, naming each file) when a kit file or the block differs from its recorded sha256, when a kit file is missing, or when a change is open in the project; otherwise it replaces the kit's files and the block from the named or latest later release taken from the recorded source or `--from`, removes kit files the new release no longer holds, and rewrites the record. The new release's code does the update: the installed command only finds the release and unpacks it whole into a temporary folder outside the project (an archive or a temporary clone, never a fetch into the project's own repository, so no tag or history of the kit enters it), then runs that release's update code against the project; that code makes every check and reads every file before it changes anything, so a refusal or a failure to read leaves the project as it was. It refuses when the project is already at that release. `version` returns the installed version, its source, and the kit files that differ; in the kit's own repository it says that this is the source and names the latest tag.
- 1.4 `new: govkit/bin/lib/install.mjs`: `govkit.yaml`, `capabilities/`, the records branch, the text of `AGENTS.md` outside the markers and any `docs/documentation-map.md` are never written by install or update once they exist; no documentation map is created.
- 1.5 `govkit/bin/govkit.mjs`: the verbs `install <project folder> [--version <tag>]`, `update [--version <tag>] [--from <repository>]` and `version`, with usage and `help` lines; since the document for users is not in a release, `help update` and `help version` and every refusal say, in the project, what happened and the command or step that resolves it; `install` is run from the kit's repository, `update` and `version` from the project.
- 1.6 `new: tests/govkit/install.test.mjs`: the install, update, version, ignore and block tests the Tests section names, on scratch repositories (a scratch kit repository made from this checkout's `govkit/` folder with two tags; a scratch project with its own `AGENTS.md`, `govkit.yaml` and a capability file). It also shows whether a fresh project's first command needs a records branch; if it does, the worker changes nothing for it and returns it as a finding, since creating a branch would break "Nothing is committed".
- 1.7 `govkit.yaml`: the check lists `tests/govkit/install.test.mjs`.
Proof: `node --test` on `new: tests/govkit/install.test.mjs` passes, every test.
Where: a worker

### 2. Release
Realizes: A release is a version tag cut by one command
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/integrate.mjs`, `scripts/release.mjs`, `govkit.yaml`, `new: govkit/bin/lib/install.mjs`
- 2.1 `new: govkit/bin/lib/release.mjs`: (done after task 1, whose files it reads and edits) `release` takes `patch`, `minor` or `major`; it refuses outside the kit's own repository, on a checkout that is not the default branch or has uncommitted changes, and when the project's check fails; otherwise it works out the next `govkit-v<major>.<minor>.<patch>` from the highest such tag (the first is `govkit-v0.1.0`), checks that every path of the manifest exists at that commit, makes an annotated tag on the default branch's commit and pushes that tag to the remote named `origin` and to no other; with no `origin` the tag stays local and the release says so. It prints the tag and the install line. It announces the check before it runs it, with the longest it may take.
- 2.2 `govkit/bin/govkit.mjs`: the verb `release <patch|minor|major>`, with its usage and `help` line.
- 2.3 `new: tests/govkit/release.test.mjs`: the release test the Tests section names: first tag, next tag of each kind, no tag when the check fails, no tag off the default branch, the manifest check.
- 2.4 `govkit.yaml`: the check lists `tests/govkit/release.test.mjs`.
Proof: `node --test` on `new: tests/govkit/release.test.mjs` passes, every test.
Where: a worker

### 3. The documents
Realizes: A release is a version tag cut by one command; One command installs the kit in a project; One command updates a project to a later release; The kit's files and the project's files are kept apart
Read: `govkit/design.md`, `govkit/trace.md`, `govkit/docs/placement.md`, `AGENTS.md`, `new: govkit/docs/install-and-update.md`
- 3.1 `new: govkit/docs/install-and-update.md`: the document the Documentation section names, for the owner and for an agent: the four commands with one example each, which files are the kit's and which the project's, what a host needs (`git`, Node 20.11 or later), and what each refusal means and what to do.
- 3.2 `govkit/design.md`: the capability table gains `distribution` and `project-processes` with their "What it is" lines, word for word from their purposes; the row for `project-processes` says it has no requirements yet and names its wanted item.
- 3.3 `govkit/trace.md`: a table for `distribution` with one row for each of its four requirements.
- 3.4 `AGENTS.md`: in this repository's own part only (outside the generated block), "What is where" names the install and update document and says `capabilities/` lists nine.
Proof: `node govkit/bin/check-cards.mjs` prints "no problems".
Where: a worker

# Plan ledger: install-and-upgrade

---

entry: 1
kind: approval
record: plan-ledger
plan: install-and-upgrade
action: planning
route: plan written
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: Approve
base: 1d5d5fef0
summary: You cut a release of govkit with one command. It runs the kit's check, numbers the version and publishes a tag.
approved: meaning
checked: 2026-12-06T02:50:38.921Z
recorded: 2026-12-06T02:50:42.334Z

## Approved
The Meaning part of plans/install-and-upgrade/plan.md as checked (fingerprint 30492c984f35).
## Shown to the owner
### How it will be built

- You cut a release of govkit with one command. It runs the kit's check, numbers the version and publishes a tag.
- One command, run in this repository, installs a release into another project: the kit's files in a `govkit` folder, a command to run it, the kit's rules in the project's `AGENTS.md`, and a record of what was installed.
- One command, run in the project, updates it to a later release.
- An install or an update touches only the kit's own files. It refuses when a kit file was edited in the project, when a change is open there, or when the old kit is present.
- It commits nothing: you see what was written and commit it yourself.
- Left out: moving projects from the old kit, a Windows launcher, and a project's own processes.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The list of what a release holds | a new list file in the kit folder | names the folders a project needs: commands, cards, records, rules, standards, shared text, settings, and the design document |
| Release | a new command, `govkit release <patch, minor or major>` | runs the kit's check, works out the next version, makes and publishes the tag `govkit-v<number>` |
| Install | a new command, `govkit install <project folder>` | copies a release into the project, writes the launcher, the rules block, a settings file if none, the ignore line and the install record |
| Update | a new command, `govkit update`, run in the project | checks nothing was edited and no change is open, then replaces the kit's files and the rules block from a later release |
| Version | a new command, `govkit version` | names the installed version and any kit file that differs |
| In a project | `govkit/` (the kit), `bin/govkit` (the launcher), `govkit/install.json` (the record), the marked block in `AGENTS.md`, one line in `.gitignore` | written by install and update only |
| Never written | `govkit.yaml` once it exists, `capabilities/`, the records branch, the rest of `AGENTS.md`, any doc map | stay the project's |

### Simpler alternatives considered

- Copy the kit folder by hand or by a short script, with no record: simpler, but an update could not tell an edited kit file from an old one, and you chose the record.
- One command for both install and update: fewer words to learn, but an update must refuse in cases where an install must not, and two names keep the messages plain.
- Vendoring with git's subtree: no new code, but an edited kit file would merge silently, which is what you ruled out.

### Risks and assumptions

- Assumes: the kit's commands run from any folder they are copied to (checked: three scratch projects today ran a copied kit through a whole change).
- Assumes: a project has `git` and Node 20 or later, on Linux; the Windows hosts were not looked at (not checked)
- Assumes: a new project needs no records branch before its first command; the install task checks this and creates the branch if it is needed (not checked)
- Risk: the install damages a project's `AGENTS.md` → it writes only between its two markers, refuses when they are wrong, and commits nothing, so the change is visible and can be thrown away.
- Risk: a release is cut from code that does not work in a project → the release command runs the kit's check first, and the tests install a release into a scratch project and run it.
- Risk: `bin/govkit` already exists in a project as something else → the install refuses and names the file.

How it is reviewed: by a fresh reviewer, who tests each risk and assumption it states. Why: New code that writes into other projects, in a capability that does not exist yet; a mistake could overwrite a project's files. The author should not be the only one to judge its design.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
none open

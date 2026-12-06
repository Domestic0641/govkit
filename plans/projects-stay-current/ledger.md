# Plan ledger: projects-stay-current

---

entry: 1
kind: approval
record: plan-ledger
plan: projects-stay-current
action: planning
route: plan written
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: Yes
base: d052768de
summary: `bin/govkit update --all`, run in the kit's repository, finds every govkit project under `~/Dev` (or a folder named with `--in`) and among Paseo's projects, run
approved: meaning
checked: 2026-12-06T14:04:31.849Z
recorded: 2026-12-06T14:04:37.567Z

## Approved
The Meaning part of plans/projects-stay-current/plan.md as checked (fingerprint a72c4e4a7c25).
## Shown to the owner
### How it will be built

- `bin/govkit update --all`, run in the kit's repository, finds every govkit project under `~/Dev` (or a folder named with `--in`) and among Paseo's projects, runs each project's own update, and prints one line per project.
- A project's update commits the new kit on its main branch, then merges main into each open change; a change with a conflict, uncommitted edits or a running Paseo agent in its worktree is skipped and named, and the next run catches it up.
- It pushes only as the project's publication setting says: `balanced` pushes main, `always` also the merged change branches, `manual` nothing.
- The update also replaces the launcher (refusing if the project edited it) and ignores old change branches that are merged, hold no govkit plan, or ended.
- `release` refuses, before running the check, when the commit already has a release tag, and names it.
- `bin/govkit follow-up add --kit …` in a project files the follow-up in the kit's own list on this host, through the kit's own command, as offered and naming the project; with no kit checkout found it refuses and says where it looked.
- Left out: GitHub-only projects, resolving conflicts, filing from another machine.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Release | `govkit/bin/lib/release.mjs` | refuses `already-released` when the commit holds a `govkit-v` tag, before the check runs |
| Install | `govkit/bin/lib/install.mjs` (install) | the install record also holds the launcher's hash and the kit checkout's folder on this host |
| Update, the release's apply code | `govkit/bin/lib/install.mjs` (applyUpdate) | open change = a change branch not merged into main, holding a govkit plan, not ended; refuses unless the main checkout is on main and clean; replaces the launcher; commits on main; merges into each open change, skipping and naming the ones it cannot; pushes per policy; one report |
| Update, the project's command | `govkit/bin/lib/install.mjs` (update) | when already current, still catches up open changes that do not hold main |
| The sweep | new `govkit/bin/lib/sweep.mjs`, `govkit/bin/govkit.mjs` | `update --all [--in <folder>]` in the kit's repository: finds projects, runs each one's own `bin/govkit update`, one report line each |
| Kit follow-ups | `govkit/bin/lib/follow-up.mjs`, the follow-up record template | `add --kit` in a project finds the kit checkout and runs its `bin/govkit follow-up add … --project <name>`; the kit records the project on the follow-up |
| Help and docs | `govkit/bin/govkit.mjs` help, `govkit/docs/install-and-update.md` | the new behaviour and refusals |

### Simpler alternatives considered

- Keep the update refusing while a change is open and have the sweep merge afterwards: rejected, the owner wants open changes brought along, and the merge needs the commit the update makes.
- Have the sweep do the merges itself rather than each project's update: rejected, a project updated by hand would then still leave its changes behind.
- Copy follow-ups for the kit into the kit's records branch with the project's own code: rejected, the project's kit may be an older release than the kit's records expect; running the kit's own command keeps one writer.

### Risks and assumptions

- Assumes: Paseo's `ls --global --json` shows a working agent as `running` and its folder (checked: run on this host, 5 running and 34 idle).
- Assumes: releases are pushed to the source a project's install recorded, since the sweep updates from there (checked: `release` pushes its tag to origin).
- Risk: an agent working from a project's main checkout (not a change's worktree) is not seen, so the update commits the new kit under it and its next command runs the new kit → the main checkout must be clean on main, and the report names every project updated; a follow-up offers skipping such a project too.
- Risk: a merge into a change's branch that went wrong would reach that change's work → a conflict leaves the branch untouched, and a merge commit can be undone with one reset.
- Risk: a push the owner did not expect → only under `balanced` or `always`, which the owner set; no project is on those today.
- Risk: the kit's follow-up list gains noise from projects → each is offered, and the owner keeps or drops it.

How it is reviewed: by a fresh reviewer, who also looks for a simpler or better way and for what would make it fail. Why: the update now commits, merges and may push in other repositories, which is hard to undo and easy to miss; and how the sweep, the catch-up and the kit's follow-ups are built has several credible ways.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
- a-project-cannot-choose-its-own-models-w-20261206 · A project cannot choose its own models without editing a kit file (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

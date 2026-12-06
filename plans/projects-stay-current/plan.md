# Plan: projects-stay-current

Items: projects-stay-current, kit-follow-ups-from-projects
Review: challenge
Why: the update now commits, merges and may push in other repositories, which is hard to undo and easy to miss; and how the sweep, the catch-up and the kit's follow-ups are built has several credible ways.

## Executive summary
- `bin/govkit update --all`, run in the kit's repository, finds every govkit project under `~/Dev` (or a folder named with `--in`) and among Paseo's projects, runs each project's own update, and prints one line per project.
- A project's update commits the new kit on its main branch, then merges main into each open change; a change with a conflict, uncommitted edits or a running Paseo agent in its worktree is skipped and named, and the next run catches it up.
- It pushes only as the project's publication setting says: `balanced` pushes main, `always` also the merged change branches, `manual` nothing.
- The update also replaces the launcher (refusing if the project edited it) and ignores old change branches that are merged, hold no govkit plan, or ended.
- `release` refuses, before running the check, when the commit already has a release tag, and names it.
- `bin/govkit follow-up add --kit …` in a project files the follow-up in the kit's own list on this host, through the kit's own command, as offered and naming the project; with no kit checkout found it refuses and says where it looked.
- Left out: GitHub-only projects, resolving conflicts, filing from another machine.

## What changes where
| Part | Where | What changes |
|---|---|---|
| Release | `govkit/bin/lib/release.mjs` | refuses `already-released` when the commit holds a `govkit-v` tag, before the check runs |
| Install | `govkit/bin/lib/install.mjs` (install) | the install record also holds the launcher's hash and the kit checkout's folder on this host |
| Update, the release's apply code | `govkit/bin/lib/install.mjs` (applyUpdate) | open change = a change branch not merged into main, holding a govkit plan, not ended; refuses unless the main checkout is on main and clean; replaces the launcher; commits on main; merges into each open change, skipping and naming the ones it cannot; pushes per policy; one report |
| Update, the project's command | `govkit/bin/lib/install.mjs` (update) | when already current, still catches up open changes that do not hold main |
| The sweep | new `govkit/bin/lib/sweep.mjs`, `govkit/bin/govkit.mjs` | `update --all [--in <folder>]` in the kit's repository: finds projects, runs each one's own `bin/govkit update`, one report line each |
| Kit follow-ups | `govkit/bin/lib/follow-up.mjs`, the follow-up record template | `add --kit` in a project finds the kit checkout and runs its `bin/govkit follow-up add … --project <name>`; the kit records the project on the follow-up |
| Help and docs | `govkit/bin/govkit.mjs` help, `govkit/docs/install-and-update.md` | the new behaviour and refusals |

## Simpler alternatives considered
- Keep the update refusing while a change is open and have the sweep merge afterwards: rejected, the owner wants open changes brought along, and the merge needs the commit the update makes.
- Have the sweep do the merges itself rather than each project's update: rejected, a project updated by hand would then still leave its changes behind.
- Copy follow-ups for the kit into the kit's records branch with the project's own code: rejected, the project's kit may be an older release than the kit's records expect; running the kit's own command keeps one writer.

## Decisions
### The sweep is `update --all`, run in the kit's repository
- **Choice:** `bin/govkit update --all [--in <folder>]` in the kit's repository; in a project, `update` stays as it is.
- **Why:** it is the same act, done for many projects, from where releases are cut; no new verb to learn.
- **Rejected:** a new verb such as `sweep`: one more command for the same act.

### The sweep runs each project's own update
- **Choice:** for each project found, run its `bin/govkit update` in it, from the source its install recorded, and read the result.
- **Why:** the release's own apply code then does the work, exactly as a single update would, so an installed project on an older release gets the new behaviour on its first sweep.
- **Rejected:** applying the release from the kit's repository code: two code paths for one update.

### What counts as an open change
- **Choice:** a local change branch that holds commits not on main, holds a govkit plan (committed, or its start drafts in its worktree), and whose plan has not ended.
- **Why:** the kit already reads plans this way for its own listings; a merged or foreign branch is then not a change.
- **Rejected:** any change branch (today's rule): blocks on leftovers.

### Merging into a change
- **Choice:** in the change's worktree when it has one, else in a scratch worktree whose result moves the branch; a conflict aborts the merge and leaves the branch as it was. An agent counts as working when `paseo ls --global --json` shows it `running` with its folder inside the worktree.
- **Why:** nothing in progress is touched, and a skipped change waits only for the next run.
- **Rejected:** merging in the main checkout, which would switch the owner's branch.

### The launcher
- **Choice:** the install record holds the launcher's hash; an update refuses when the launcher differs from it. An install made before this change has no hash: its launcher is replaced when it matches a launcher a release has written, else the update refuses and names it.
- **Why:** it is the same rule as for the kit's other files.
- **Rejected:** always overwriting: would lose a project's edit silently.

### How the kit's checkout is found for a follow-up
- **Choice:** the folder the install record names; when it is missing or is not the kit's repository, the folders under `~/Dev` and Paseo's projects that are a kit repository with the same origin as the record's source. Each update by the sweep writes the kit's folder into the record.
- **Why:** works for projects installed before this change, and says where it looked when it fails.
- **Rejected:** asking the agent to name the folder every time.

## Risks and assumptions
- Assumes: Paseo's `ls --global --json` shows a working agent as `running` and its folder (checked: run on this host, 5 running and 34 idle).
- Assumes: releases are pushed to the source a project's install recorded, since the sweep updates from there (checked: `release` pushes its tag to origin).
- Risk: an agent working from a project's main checkout (not a change's worktree) is not seen, so the update commits the new kit under it and its next command runs the new kit → the main checkout must be clean on main, and the report names every project updated; a follow-up offers skipping such a project too.
- Risk: a merge into a change's branch that went wrong would reach that change's work → a conflict leaves the branch untouched, and a merge commit can be undone with one reset.
- Risk: a push the owner did not expect → only under `balanced` or `always`, which the owner set; no project is on those today.
- Risk: the kit's follow-up list gains noise from projects → each is offered, and the owner keeps or drops it.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| projects-stay-current | One command updates every project on this host | A sweep | One run on three scratch projects updates each, prints its old and new version and the changes it merged | owner |
| projects-stay-current | One command updates every project on this host | One project refuses | A project with an edited kit file is named with its refusal, and the others are still updated | proof |
| projects-stay-current | One command updates every project on this host | Paseo is not there | With Paseo unreadable, the folder is still searched and the report says Paseo's projects were not | proof |
| projects-stay-current | One command updates every project on this host | Already current | A project already on the latest release is left alone and reported as current | proof |
| projects-stay-current | A release is a version tag cut by one command | A release is cut | Unchanged: a release still runs the check, tags the next version and pushes it | proof |
| projects-stay-current | A release is a version tag cut by one command | The check fails | Unchanged: a failing check cuts no release | proof |
| projects-stay-current | A release is a version tag cut by one command | What a release holds | Unchanged: a release holds only what a project needs | proof |
| projects-stay-current | A release is a version tag cut by one command | The commit is already released | A second release on the same commit is refused and names the tag already there | owner |
| projects-stay-current | One command updates a project to a later release | An update | After an update the launcher matches the new release along with the kit's files | proof |
| projects-stay-current | One command updates a project to a later release | The update is committed | The project's main branch has one new commit for the update; it is pushed only under balanced or always | owner |
| projects-stay-current | One command updates a project to a later release | The default branch is not ready | A project whose main checkout is on another branch or has uncommitted edits is refused, and nothing changes | proof |
| projects-stay-current | One command updates a project to a later release | A kit file was edited in the project | An edited kit file or launcher is named and nothing changes | proof |
| projects-stay-current | One command updates a project to a later release | A change is open | An open change's branch, and its worktree, hold the update after it | owner |
| projects-stay-current | One command updates a project to a later release | A change is skipped | A change with a conflict, uncommitted edits or a running agent is named with the reason and left as it was | owner |
| projects-stay-current | One command updates a project to a later release | A skipped change is caught up | A later run on a current project merges main into the change skipped before | proof |
| projects-stay-current | One command updates a project to a later release | A leftover branch | A merged change branch, or one with no govkit plan, no longer stops the update | proof |
| projects-stay-current | One command updates a project to a later release | Which version | Unchanged, and it also says when the launcher differs | proof |
| kit-follow-ups-from-projects | A project files follow-ups for the kit in the kit | Filed for the kit | A follow-up filed for the kit in a scratch project appears at once in the kit's follow-up list as offered, naming the project | owner |
| kit-follow-ups-from-projects | A project files follow-ups for the kit in the kit | The kit is not here | With no kit checkout found, the command refuses, says where it looked, and writes nothing | proof |

## Not included
- Projects that exist only on GitHub, and filing a follow-up for the kit from another machine or as a GitHub issue.
- Resolving a conflicting merge, and skipping a project because an agent works in its main checkout (offered as a follow-up).
- The move of test-offload off the old kit (plan move-from-old-kit): kept apart; this plan does not touch its skill, and its leftover branch is the case the leftover-branch scenario covers.

## Research relied on
- `#15`: the release's own apply code runs an update, so the new update behaviour lives there; today it refuses on any change branch, commits nothing and never rewrites a launcher, release looks for no tag on the commit, and follow-ups stay in their project.
- `#16`: Paseo gives its projects' folders and each agent's folder and running status; publication pushes main under balanced or always and change branches only under always.

## Tasks

### Tests
- A release on a commit that already holds a release tag is refused, names the tag and makes no tag · a release cut twice by mistake gives the same code two versions · one more case in the existing release test, on its scratch kit repository; it fails on today's code · task 1
- An update commits on the default branch, replaces the launcher (and refuses an edited one), ignores a merged or plan-less change branch, refuses a main checkout that is off main or dirty, and pushes main only under balanced or always · the new update writes into other repositories, where a wrong commit, overwrite or push is costly and noticed late · cases in the existing install test, reusing its scratch kit and projects (the behaviour depends on repository shape, so no smaller test is faithful); a bare scratch origin shows the push · task 2
- An update merges the default branch into an open change's branch and worktree; skips, names and leaves untouched a change whose merge would conflict, whose worktree is dirty, or where a stubbed `paseo` reports a running agent in its worktree; and a later update of a current project catches the skipped change up · a merge that touches work in progress, or a skipped change that never catches up · cases in the install test with a stub `paseo` on PATH; one scratch project with three change branches covers them · task 3
- `update --all` in a scratch kit repository finds two scratch projects under a named folder, updates one, reports the other's refusal and a current one as current, and reports Paseo's projects as not searched when `paseo` cannot be read · the report misses a project or one refusal stops the rest · a new test file `tests/govkit/sweep.test.mjs` on scratch repositories, added to the project's check · task 4
- `follow-up add --kit` in a scratch project writes an offered follow-up naming the project into the scratch kit's records branch and nothing in the project; with no kit checkout found it refuses, names where it looked, and writes nothing · a kit follow-up lost or written in the wrong repository · cases in the existing follow-up test with a scratch kit and project; HOME set to a scratch folder so `~/Dev` is controlled · task 5
- The testing guide: the project has none yet; this plan goes on with the testing standard alone.

### Documentation
- `govkit/docs/install-and-update.md` · the owner, and an agent keeping projects on the kit · documentation for users · how to run `update --all`, where it looks, what an update now commits, merges and pushes under each publication setting, when it skips a change and how a later run catches it up, the launcher rule, the new refusals (`already-released`, the main checkout not ready, an edited launcher) · task 6
- `govkit/rules/follow-ups.md` · an agent working in a project · policy · a follow-up about the kit itself, noticed in a project, is filed in the kit with `--kit`, not in the project · task 5
- `govkit/trace.md` · whoever checks the kit · policy · the two new requirements and the changed ones map to the parts that serve them · task 6

### 1. Release refuses a commit that already holds a release
Realizes: A release is a version tag cut by one command
Read: `govkit/bin/lib/release.mjs`, `tests/govkit/release.test.mjs`, `govkit/bin/govkit.mjs`
- 1.1 `tests/govkit/release.test.mjs`: a case cuts a release, then a second on the same commit, and expects the refusal `already-released` naming the first tag, with no new tag made and the check not run.
- 1.2 `govkit/bin/lib/release.mjs`: before the check runs, a commit that holds a `govkit-v` tag is refused with `already-released`, naming that tag; no tag is made.
- 1.3 `govkit/bin/govkit.mjs`: the release note in the help names this refusal.
Proof: `node --test tests/govkit/release.test.mjs` passes.
Where: a worker

### 2. An update commits on main, replaces the launcher and ignores leftover branches
Realizes: One command updates a project to a later release
Read: `govkit/bin/lib/install.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/install.test.mjs`, `govkit/bin/govkit.mjs`
- 2.1 `tests/govkit/install.test.mjs`: cases for an update that commits on main; the launcher replaced, and refused when edited; an install made before this change (no launcher hash) whose launcher matches the kit's is replaced; a merged change branch and a change branch with no govkit plan do not block it; a main checkout off main or with uncommitted changes is refused with nothing changed; under `balanced` the commit is pushed to a bare scratch origin, under `manual` it is not.
- 2.2 `govkit/bin/lib/install.mjs`: the install record holds the launcher's hash and the folder of the kit checkout the install ran from.
- 2.3 `govkit/bin/lib/install.mjs`: an open change is a change branch with commits not on the default branch, holding a govkit plan, whose plan has not ended; other change branches are left alone.
- 2.4 `govkit/bin/lib/install.mjs`: the update refuses, changing nothing, when the main checkout is not on the default branch or has uncommitted changes outside `.govkit/`, or when the launcher differs from the recorded hash (or, with no hash, from every launcher a release has written).
- 2.5 `govkit/bin/lib/install.mjs`: the update writes the release's launcher, records its hash, commits what it wrote on the default branch with a plain message naming both versions, and pushes the default branch to origin only when the project's publication policy is `balanced` or `always`; its output says what it committed and pushed.
- 2.6 `govkit/bin/govkit.mjs`: the update note in the help says what an update now commits and refuses.
Proof: `node --test tests/govkit/install.test.mjs` passes.
Where: a worker

### 3. An update brings open changes along, skipping the busy ones
Realizes: One command updates a project to a later release
Read: `govkit/bin/lib/install.mjs`, `govkit/bin/lib/integrate.mjs`, `govkit/bin/lib/inputs.mjs`, `tests/govkit/install.test.mjs`
- 3.1 `tests/govkit/install.test.mjs`: one scratch project with three open changes: one merges cleanly (its branch and its worktree hold the update), one conflicts, one has uncommitted edits; a stub `paseo` on PATH reports a running agent in a fourth change's worktree; the three are named with their reasons and left as they were; a second update with the project already current merges the default branch into a change skipped before, once it is no longer busy.
- 3.2 `govkit/bin/lib/install.mjs`: after the commit, the default branch is merged into each open change: in its worktree when it has one, else in a scratch worktree whose result moves the branch; a conflict aborts the merge and leaves the branch as it was; no scratch worktree is left behind.
- 3.3 `govkit/bin/lib/install.mjs`: a change is skipped, with its reason, when its worktree has uncommitted changes outside `.govkit/`, or when `paseo ls --global --json` shows an agent `running` whose folder (with `~` expanded) is inside its worktree; Paseo that cannot be read skips nothing and is said once.
- 3.4 `govkit/bin/lib/install.mjs`: under `always`, each change branch that was merged is pushed to origin too.
- 3.5 `govkit/bin/lib/install.mjs`: an update of a project already at the release still merges the default branch into each open change that does not hold it, and says the project was already current.
Proof: `node --test tests/govkit/install.test.mjs` passes.
Where: a worker

### 4. One command updates every project on this host
Realizes: One command updates every project on this host
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/install.mjs`, `tests/govkit/install.test.mjs`, `govkit.yaml`
- 4.1 `new: tests/govkit/sweep.test.mjs`: in a scratch kit repository, `update --all --in <scratch folder>` with two installed projects and one already current: one is updated, one with an edited kit file is reported with its refusal, the current one is reported as current; with no readable `paseo`, the report says Paseo's projects were not searched; every scratch folder is removed.
- 4.2 `new: govkit/bin/lib/sweep.mjs`: finds the projects (folders under the folder searched, `~/Dev` by default, to two levels, skipping hidden and dependency folders, plus each folder `paseo project ls --json` lists, checked itself only) that are the top of a git checkout holding the install record and are not the kit's repository; runs each one's own `bin/govkit update`; prints one line per project: its folder, old and new version, the changes merged, and what was refused or skipped and why.
- 4.3 `govkit/bin/govkit.mjs`: `update --all [--in <folder>]` runs the sweep and is refused outside the kit's repository; the help says so.
- 4.4 `govkit.yaml`: the project's check runs `tests/govkit/sweep.test.mjs` too.
Proof: `node --test tests/govkit/sweep.test.mjs` passes.
Where: a worker

### 5. A project files follow-ups for the kit in the kit
Realizes: A project files follow-ups for the kit in the kit
Read: `govkit/bin/lib/follow-up.mjs`, `govkit/bin/govkit.mjs`, `govkit/records/follow-ups.md`, `govkit/rules/follow-ups.md`, `govkit/bin/lib/install.mjs`, `tests/govkit/follow-up.test.mjs`
- 5.1 `tests/govkit/follow-up.test.mjs`: in a scratch project installed from a scratch kit, `follow-up add --kit` writes an offered follow-up naming the project on the kit's records branch and nothing in the project; with the recorded kit folder gone and none under a scratch `~/Dev`, it refuses, names the places it looked, and writes nothing.
- 5.2 `govkit/records/follow-ups.md`: a follow-up may name the project it came from.
- 5.3 `govkit/bin/lib/follow-up.mjs`: in a project, `add --kit` finds the kit checkout (the install record's folder, else a kit repository under `~/Dev` or among Paseo's projects with the record's source as its origin) and runs that checkout's own `bin/govkit follow-up add` with the same words and the project's name; it refuses, saying where it looked, when none is found; in the kit's repository, the project's name is written on the follow-up.
- 5.4 `govkit/bin/govkit.mjs`: `follow-up add` takes `--kit` (in a project) and `--project <name>` (in the kit); the help says so.
- 5.5 `govkit/rules/follow-ups.md`: a follow-up about the kit itself, noticed in a project, is filed in the kit with `--kit`.
Proof: `node --test tests/govkit/follow-up.test.mjs` passes.
Where: a worker

### 6. The guide and the trace say what was built
Realizes: One command updates every project on this host; A release is a version tag cut by one command; One command updates a project to a later release; A project files follow-ups for the kit in the kit
Read: `govkit/docs/install-and-update.md`, `govkit/trace.md`, `govkit/bin/lib/install.mjs`, `govkit/bin/lib/sweep.mjs`, `govkit/bin/lib/release.mjs`
- 6.1 `govkit/docs/install-and-update.md`: says what the documentation line for it says, checked against the code as built; it no longer says an update commits nothing or refuses while a change is open.
- 6.2 `govkit/trace.md`: rows for the two new requirements, and the changed rows of distribution, name the parts that serve them.
Proof: `node govkit/bin/check-cards.mjs` exits 0.
Where: a worker

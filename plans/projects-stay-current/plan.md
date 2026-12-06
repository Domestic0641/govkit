# Plan: projects-stay-current

Items: projects-stay-current, kit-follow-ups-from-projects
Review: challenge
Why: the update now commits, merges and may push in other repositories, which is hard to undo and easy to miss; and how the sweep, the catch-up and the kit's follow-ups are built has several credible ways.

## Executive summary
- `bin/govkit update --all`, run in the kit's repository, finds every govkit project under `~/Dev` (or a folder named with `--in`) and among Paseo's projects, runs each project's own update, and prints one line per project.
- A project's update commits the new kit on its main branch, then merges main into each open change; a change with a conflict, uncommitted edits or a running Paseo agent in its worktree is skipped and named, and the next run catches it up.
- It pushes only as the project's publication setting says: `balanced` pushes main, `always` also the merged change branches, `manual` nothing.
- The update also replaces the launcher (refusing if the project edited it) and ignores old change branches that are merged, hold no govkit plan, or ended.
- In a project, work a change has already delivered stays delivered after the merge: what the kit counts as a change's code and size leaves out the kit's own files, launcher, install record and rules block.
- `release` refuses, before running the check, when the commit already has a release tag, and names it.
- `bin/govkit follow-up add --kit …` in a project files the follow-up in the kit's own list on this host, through the kit's own command, as offered and naming the project; with no kit checkout found it refuses and says where it looked. The kit's planning lists every offered follow-up that no open plan will ask about (from projects, or from direct work) and puts them to the owner at its next intent stop.
- Left out: GitHub-only projects, resolving conflicts, filing from another machine.

## What changes where
| Part | Where | What changes |
|---|---|---|
| Release | `govkit/bin/lib/release.mjs` | refuses `already-released` when the commit holds a `govkit-v` tag, before the check runs |
| Install and version | `govkit/bin/lib/install.mjs` (install, versionOf) | the install record also holds the launcher's hash; `version` says when the launcher differs |
| Update, the release's apply code | `govkit/bin/lib/install.mjs` (applyUpdate) | open change = a change branch not merged into main, holding a govkit plan, not ended; refuses unless the main checkout is on main and clean; replaces the launcher; commits on main; merges into each open change, skipping and naming the ones it cannot; pushes per policy; one report |
| Update, the project's command | `govkit/bin/lib/install.mjs` (update) | when already current, still catches up open changes that do not hold main |
| The sweep | new `govkit/bin/lib/sweep.mjs`, `govkit/bin/govkit.mjs` | `update --all [--in <folder>]` in the kit's repository: finds projects, runs each one's own `bin/govkit update`, one report line each |
| Kit follow-ups | `govkit/bin/lib/follow-up.mjs`, the follow-up record template | `add --kit` in a project finds the kit checkout (searching `~/Dev` and Paseo's projects for the kit's repository with the install record's source as origin) and runs its `bin/govkit follow-up add … --project <name>`; the kit records the project on the follow-up |
| A change's code and size | `govkit/bin/lib/git-store.mjs` (codeId), `govkit/bin/lib/deliver.mjs` (changedLines), the changed files the delivery review is given | in a project with the kit installed, the kit's files, launcher, install record and AGENTS.md rules block are left out |
| Planning in the kit | `govkit/cards/planning.md`, the planning inputs | offered follow-ups no open plan will ask about (from projects or direct work) are listed and put to the owner at the intent stop |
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
- **Choice:** in the change's worktree when it has one, else with `git merge-tree --write-tree` and a commit whose result moves the branch, with no scratch worktree; a conflict aborts the merge and leaves the branch as it was. An agent counts as working when `paseo ls --global --json` shows it `running` with its folder inside the worktree.
- **Why:** nothing in progress is touched, and a skipped change waits only for the next run.
- **Rejected:** merging in the main checkout, which would switch the owner's branch.

### The launcher
- **Choice:** the install record holds the launcher's hash; an update refuses when the launcher differs from it. An install made before this change has no hash: its launcher is replaced when it matches a launcher a release has written, else the update refuses and names it.
- **Why:** it is the same rule as for the kit's other files.
- **Rejected:** always overwriting: would lose a project's edit silently.

### How the kit's checkout is found for a follow-up
- **Choice:** search the folders under `~/Dev` and Paseo's projects for the kit's repository whose origin is the install record's source; nothing is recorded.
- **Why:** works for projects installed before this change, puts no host path in a file the project commits, and the refusal can say where it looked.
- **Rejected:** recording the kit's folder in the install record: an installed project's update cannot be told it, and it would commit this host's path.

### Delivered work stays delivered after an update
- **Choice:** in a project with the kit installed, the id of a change's code and its size leave out the kit's files, the launcher, the install record and the rules block of AGENTS.md; in the kit's own repository nothing changes.
- **Why:** otherwise the merge makes every delivered task read as undelivered and the delivery look as large as the kit; a project never edits those files, so leaving them out hides none of its work.
- **Rejected:** not merging into a change past its plan review: its work would stay on the old kit, which the owner asked to avoid.

### Who asks about a follow-up from a project
- **Choice:** it lands offered in the kit, seen in direct work; the kit's planning lists every offered follow-up that no open plan will ask about (from projects, or from direct work, at the owner's word) and puts them to the owner in its next intent stop, where the owner keeps or drops them.
- **Why:** it uses a stop the owner already has, and needs nothing of the project's session.
- **Rejected:** the project's agent asking at its own stop and writing the answer into the kit: a second path for the owner's word, across repositories.

### How the sweep reads each update
- **Choice:** the update ends with one fixed report line (versions, changes merged, changes skipped with reasons, what was pushed); the sweep relays it, or the first line of a refusal. With no report line (an older release) it says the project was updated without one.
- **Why:** the sweep and the release's apply code can be different versions; one line is a small contract.
- **Rejected:** parsing the update's prose.

## Risks and assumptions
- Assumes: Paseo's `ls --global --json` shows a working agent as `running` and its folder (checked: run on this host, 5 running and 34 idle).
- Assumes: releases are pushed to the source a project's install recorded, since the sweep updates from there (checked: `release` pushes its tag to origin).
- Risk: an agent working from a project's main checkout (not a change's worktree) is not seen, so the update commits the new kit under it and its next command runs the new kit → the main checkout must be clean on main, and the report names every project updated; a follow-up offers skipping such a project too.
- Risk: a merge into a change's branch that went wrong would reach that change's work → a conflict leaves the branch untouched, and a merge commit can be undone with one reset.
- Risk: the merge disturbs the kit's own reading of the change (its next action, its delivered tasks) → the code id and size leave the kit's files out, and a test shows that after a merge the change's next action and delivered tasks are as before.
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
| projects-stay-current | One command updates a project to a later release | Which version | It names the version and also says when the launcher differs | proof |
| kit-follow-ups-from-projects | A project files follow-ups for the kit in the kit | Filed for the kit | A follow-up filed for the kit in a scratch project appears at once in the kit's follow-up list as offered, naming the project | owner |
| kit-follow-ups-from-projects | A project files follow-ups for the kit in the kit | The kit is not here | With no kit checkout found, the command refuses, says where it looked, and writes nothing | proof |

## Not included
- Projects that exist only on GitHub, and filing a follow-up for the kit from another machine or as a GitHub issue.
- Resolving a conflicting merge, and skipping a project because an agent works in its main checkout (offered as a follow-up).
- The move of test-offload off the old kit (plan move-from-old-kit): kept apart; this plan does not touch its skill, and its leftover branch is the case the leftover-branch scenario covers.

## Research relied on
- `#16`: the release's own apply code runs an update, so the new update behaviour lives there; today it refuses on any change branch, commits nothing and never rewrites a launcher, release looks for no tag on the commit, and follow-ups stay in their project.
- `#17`: Paseo gives its projects' folders and each agent's folder and running status; publication pushes main under balanced or always and change branches only under always.

## Tasks

Every test that could reach Paseo sets `GOVKIT_PASEO_CLI` to a stub, or to a path that does not exist where Paseo must be unreadable, for every run: no test reads this host's real Paseo. Tasks 2 and 3 change the same files and are handed one after the other.

### Tests
- A release on a commit that already holds a release tag is refused, names the tag and makes no tag · a release cut twice by mistake gives the same code two versions · one more case in the existing release test; it fails on today's code · task 1
- An update commits on the default branch, replaces the launcher (and refuses an edited one), ignores a merged, plan-less or ended change branch, refuses a main checkout off main or dirty, pushes main only under balanced or always, and `version` names a differing launcher · the new update writes into other repositories, where a wrong commit, overwrite or push is costly and noticed late · cases in the existing install test, reusing its scratch kit and projects (the behaviour depends on repository shape); a bare scratch origin shows the push · task 2
- An update merges the default branch into an open change's branch and worktree, and into a change with no worktree without leaving a scratch worktree; skips, names and leaves untouched a change that conflicts, one with uncommitted edits and one where the stub Paseo reports a running agent; a later update of a current project catches a skipped change up · a merge that touches work in progress, or a skipped change that never catches up · cases in the install test on one scratch project with five change branches · task 3
- After the default branch with a kit update is merged into a change in an installed project, the change's delivered tasks are still delivered, its changed lines leave out the kit's files, and its next action is unchanged; in the kit's own repository the code id is as before · an update sending delivered work back, or the kit misreading the change after a merge · cases in the existing deliver test on a scratch installed project (the behaviour depends on repository shape) · task 4
- `update --all` in a scratch kit repository finds two projects under a named folder and one listed only by the stub Paseo, updates them, reports one refusal and one already current, counts a project with a linked worktree once, and with Paseo unreadable says its projects were not searched · the report misses a project, counts one twice, or one refusal stops the rest · new `tests/govkit/sweep.test.mjs` on scratch repositories, added to the project's check · task 5
- `follow-up add --kit` in a scratch project writes an offered follow-up, seen in direct work and naming the project, on the scratch kit's records branch and nothing in the project; with no kit found under a scratch `~/Dev` (HOME set) or the stub Paseo's projects, it refuses, names where it looked, and writes nothing · a kit follow-up lost or written in the wrong repository · cases in the existing follow-up test · task 6
- The planning start in a scratch repository lists, under their own heading, a follow-up offered from a project and one offered in direct work, and not one offered in an open plan · offered follow-ups that no plan will ask about never reaching the owner · one case in the existing action test · task 7
- The testing guide: the project has none yet; this plan goes on with the testing standard alone.

### Documentation
- `govkit/docs/install-and-update.md` · the owner, and an agent keeping projects on the kit · documentation for users · how to run `update --all`, where it looks, what an update commits, merges and pushes under each publication setting, when it skips a change and how a later run catches it up, the launcher rule, the new refusals (`already-released`, the main checkout not ready, an edited launcher) · task 8
- `govkit/rules/follow-ups.md` · an agent working in a project, and the kit's planner · policy · a follow-up about the kit itself, noticed in a project, is filed in the kit with `--kit`; the kit's planning puts every offered follow-up no open plan will ask about to the owner at its intent stop · task 6
- `govkit/trace.md` · whoever checks the kit · policy · the two new requirements and the changed ones map to the parts that serve them · task 8

### 1. Release refuses a commit that already holds a release
Realizes: A release is a version tag cut by one command
Read: `govkit/bin/lib/release.mjs`, `tests/govkit/release.test.mjs`, `govkit/bin/govkit.mjs`
- 1.1 `tests/govkit/release.test.mjs`: the existing cases that cut several releases make a commit between them; a new case cuts a release, then a second on the same commit, and expects `already-released` naming the first tag, with no new tag and the check not run.
- 1.2 `govkit/bin/lib/release.mjs`: before the check runs, a commit that holds a `govkit-v` tag is refused with `already-released`, naming that tag.
- 1.3 `govkit/bin/govkit.mjs`: the release note in the help names this refusal.
Proof: `node --test tests/govkit/release.test.mjs` passes.
Where: a worker

### 2. An update commits on main, replaces the launcher and ignores leftover branches
Realizes: One command updates a project to a later release
Read: `govkit/bin/lib/install.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/launch.mjs`, `tests/govkit/install.test.mjs`, `govkit/bin/govkit.mjs`
- 2.1 `tests/govkit/install.test.mjs`: the assertions that an update refuses on an open change and commits nothing are replaced; new cases: an update commits on main; the launcher is replaced, and refused when edited; an install without a launcher hash whose launcher matches the kit's is replaced; a merged change branch, one with no govkit plan and one whose plan ended do not block it; a main checkout off main or with uncommitted changes is refused with nothing changed; under `balanced` the commit is pushed to a bare scratch origin, under `manual` it is not; `version` names a differing launcher.
- 2.2 `govkit/bin/lib/install.mjs`: the install record holds the launcher's hash; `version` says when the launcher differs from it.
- 2.3 `govkit/bin/lib/install.mjs`: an open change is a change branch with commits not on the default branch, holding a govkit plan, whose plan has not ended; other change branches are left alone.
- 2.4 `govkit/bin/lib/install.mjs`: the update refuses, changing nothing, when the main checkout is not on the default branch or has uncommitted changes outside `.govkit/`, or when the launcher differs from the recorded hash (or, with no hash, from every launcher a release has written).
- 2.5 `govkit/bin/lib/install.mjs`: the update writes the release's launcher, records its hash, commits what it wrote on the default branch with a plain message naming both versions, pushes the default branch to origin only under `balanced` or `always`, and ends its output with one fixed report line: old and new version, changes merged, changes skipped with reasons, what was pushed.
- 2.6 `govkit/bin/govkit.mjs`: the update note in the help says what an update commits and refuses.
Proof: `node --test tests/govkit/install.test.mjs` passes.
Where: a worker

### 3. An update brings open changes along, skipping the busy ones
Realizes: One command updates a project to a later release
Read: `govkit/bin/lib/install.mjs`, `govkit/bin/lib/integrate.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/launch.mjs`, `tests/govkit/install.test.mjs`
- 3.1 `tests/govkit/install.test.mjs`: one scratch project with five open changes: one with a worktree merges cleanly (branch and worktree hold the update), one without a worktree merges and no scratch worktree is left, one conflicts, one has uncommitted edits, and one has a running agent in its worktree as the stub Paseo reports; the last three are named with their reasons and left as they were; a second update with the project already current merges the default branch into a skipped change once it is no longer busy.
- 3.2 `govkit/bin/lib/install.mjs`: after the commit, the default branch is merged into each open change: in its worktree when it has one, else with `git merge-tree --write-tree` and a commit that moves the branch; a conflict leaves the branch and worktree as they were.
- 3.3 `govkit/bin/lib/install.mjs`: a change is skipped, with its reason, when its worktree has uncommitted changes outside `.govkit/`, or when Paseo (`GOVKIT_PASEO_CLI`, else `paseo` on PATH; `ls --global --json`) shows an agent `running` whose folder, with `~` expanded, is inside its worktree; Paseo that cannot be read skips nothing and is said once.
- 3.4 `govkit/bin/lib/install.mjs`: under `always`, each change branch merged is pushed to origin too.
- 3.5 `govkit/bin/lib/install.mjs`: an update of a project already at the release still merges the default branch into each open change that does not hold it, says the project was already current, and ends with the same report line.
Proof: `node --test tests/govkit/install.test.mjs` passes.
Where: a worker

### 4. Delivered work stays delivered after an update
Realizes: One command updates a project to a later release
Read: `govkit/bin/lib/git-store.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/install.mjs`, `tests/govkit/deliver.test.mjs`
- 4.1 `tests/govkit/deliver.test.mjs`: in a scratch project with an install record, a change with one delivered task has the default branch merged in after a commit that changes kit files, the launcher, the install record and the rules block; the task is still delivered, the changed lines leave those out, and the change's next action is as before; in a repository with no install record the code id is unchanged.
- 4.2 `govkit/bin/lib/git-store.mjs`: in a project with an install record, the code id leaves out the kit's files the record names, the launcher, the install record, and the rules block of AGENTS.md (the rest of AGENTS.md counts).
- 4.3 `govkit/bin/lib/deliver.mjs`: the changed lines, and the changed files the delivery review is given, leave out the same.
Proof: `node --test tests/govkit/deliver.test.mjs` passes.
Where: a worker

### 5. One command updates every project on this host
Realizes: One command updates every project on this host
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/install.mjs`, `govkit/bin/lib/launch.mjs`, `tests/govkit/install.test.mjs`, `govkit.yaml`
- 5.1 `new: tests/govkit/sweep.test.mjs`: in a scratch kit repository, `update --all --in <scratch folder>` with a stub Paseo listing one project outside that folder: every project is found, one is updated, one with an edited kit file is reported with its refusal, one already current is reported as current, a project with a linked worktree is counted once; with Paseo unreadable, the report says Paseo's projects were not searched; every scratch folder is removed.
- 5.2 `new: govkit/bin/lib/sweep.mjs`: finds the projects (folders under the folder searched, `~/Dev` by default, to two levels, skipping hidden and dependency folders; plus each folder Paseo's `project ls --json` lists, checked itself only) that are a primary checkout's top holding the install record and are not the kit's repository; runs each one's own `bin/govkit update`; prints one line per project: its folder and the update's report line, or the first line of its refusal; and says when the kit here holds a later release than the source the projects update from.
- 5.3 `govkit/bin/govkit.mjs`: `update --all [--in <folder>]` runs the sweep and is refused outside the kit's repository; the help says so.
- 5.4 `govkit.yaml`: the project's check runs `tests/govkit/sweep.test.mjs` too.
Proof: `node --test tests/govkit/sweep.test.mjs` passes.
Where: a worker

### 6. A project files follow-ups for the kit in the kit
Realizes: A project files follow-ups for the kit in the kit
Read: `govkit/bin/lib/follow-up.mjs`, `govkit/bin/govkit.mjs`, `govkit/records/follow-ups.md`, `govkit/rules/follow-ups.md`, `govkit/bin/lib/install.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/docs/placement.md`, `tests/govkit/follow-up.test.mjs`
- 6.1 `tests/govkit/follow-up.test.mjs`: in a scratch project installed from a scratch kit under a scratch `~/Dev`, `follow-up add --kit` writes an offered follow-up, seen in direct work and naming the project, on the kit's records branch and nothing in the project; with no kit found, it refuses, names the places it looked, and writes nothing.
- 6.2 `govkit/records/follow-ups.md`: a follow-up may name the project it came from.
- 6.3 `govkit/bin/lib/follow-up.mjs`: in a project, `add --kit` finds the kit's repository (under `~/Dev` or among Paseo's projects, with the install record's source as its origin) and runs that checkout's own `bin/govkit follow-up add` with the same words and the project's name; it refuses, saying where it looked, when none is found; in the kit, a follow-up given a project is written with it and seen in direct work.
- 6.4 `govkit/bin/govkit.mjs`: `follow-up add` takes `--kit` (in a project) and `--project <name>` (in the kit); the help says so.
- 6.5 `govkit/rules/follow-ups.md`: says what its documentation line says.
Proof: `node --test tests/govkit/follow-up.test.mjs` passes.
Where: a worker

### 7. Planning puts unasked follow-ups to the owner
Realizes: A project files follow-ups for the kit in the kit
Read: `govkit/cards/planning.md`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/docs/placement.md`, `tests/govkit/action.test.mjs`
- 7.1 `tests/govkit/action.test.mjs`: the planning start in a scratch repository lists, under its own heading, a follow-up offered from a project (with its project) and one offered in direct work, and not one offered in a plan that is still open.
- 7.2 `govkit/bin/lib/inputs.mjs`: the planning inputs list every offered follow-up seen in direct work or in a plan that is no longer open, apart from the open ones.
- 7.3 `govkit/cards/planning.md`: those are put to the owner in the intent stop, each kept (open) or dropped with the owner's words.
Proof: `node --test tests/govkit/action.test.mjs` passes.
Where: a worker

### 8. The guide and the trace say what was built
Realizes: One command updates every project on this host; A release is a version tag cut by one command; One command updates a project to a later release; A project files follow-ups for the kit in the kit
Read: `govkit/docs/install-and-update.md`, `govkit/trace.md`, `govkit/bin/lib/install.mjs`, `govkit/bin/lib/sweep.mjs`, `govkit/bin/lib/release.mjs`
- 8.1 `govkit/docs/install-and-update.md`: says what its documentation line says, checked against the code as built; it no longer says an update commits nothing or refuses while a change is open.
- 8.2 `govkit/trace.md`: rows for the two new requirements, and the changed rows of distribution, name the parts that serve them.
Proof: `node govkit/bin/check-cards.mjs` exits 0.
Where: a worker

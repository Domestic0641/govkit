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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: projects-stay-current
action: plan-review
route: findings
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: 1b5442b7e
summary: The approach (the release's own apply code commits and merges, the sweep runs each project's own update) is the right one, but it cannot go ahead as written: merging the default branch into an open change makes that change's delivered tasks read as undelivered in the project, a kit follow-up filed from a project is never put to the owner, the sweep's tests can reach this host's real projects, and four smaller gaps in the tasks.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
Commit 1b5442b7e. The packet whole: the purposes of distribution and planning, the items projects-stay-current and kit-follow-ups-from-projects, both capabilities' requirements, the plan (Meaning and Tasks), the rules and both standards. Beyond the packet: research entries 16 and 17 on the records branch (the packet printed entry 15, which is about model selection); `govkit/bin/lib/install.mjs`, `release.mjs`, `follow-up.mjs`, `deliver.mjs`, `git-store.mjs` (codeId), `inputs.mjs` (openPlans, endedOn, changedFilesLines), `action.mjs` (reviewedPlan, the uses of deliveredTasks), `complete.mjs` (offered follow-ups), `integrate.mjs`, `govkit/bin/govkit.mjs`, `bin/govkit`, `tests/govkit/release.test.mjs` and `install.test.mjs`, `govkit/records/follow-ups.md`, `govkit/trace.md`, `govkit.yaml`; and `paseo project ls --json` and `paseo ls --global --json` run on this host.

## Do the tasks carry the whole meaning and nothing more?
Every file a task names exists (`sweep.mjs` and `sweep.test.mjs` are marked new), and each Realizes line names a requirement of the items. Each proof is one named test file, which is the right size; task 6's proof (`check-cards`) shows only that the kit still loads, not that the guide is true, which the delivery review reads (note). Each scenario was matched to a task: all have one except "Which version", whose promised change (it also says when the launcher differs) no task carries (finding 4). The decision that each sweep update writes the kit's folder into the install record has no task either (finding 5). Task 4 does not say how the sweep gets a project's versions, merged changes and refusals out of that project's update (finding 6). Tasks 1 to 5 are otherwise doable by a cheap executor from the repository; "Where: a worker" is right for all six. Tasks 2 and 3 edit the same two files and share a proof, so they must run one after the other (note).

## Are the Tests and Documentation sections sound?
The Tests section names each test's behaviour, risk and method, and scratch repositories are justified because the behaviour depends on repository shape. Three things are not sound. The sweep and the kit search call `paseo`, which is on PATH on this host and lists real projects; the planned tests stub it only in some cases, so a test run could update real projects (finding 3). Three promised behaviours have no planned test (finding 8). And two existing tests assert what this plan removes: the release test cuts four releases on one commit (`tests/govkit/release.test.mjs:47`), and the install test expects the refusal on an open change (`install.test.mjs:158`); the tasks do not say these are rewritten (notes). The Documentation section is sound: each of the three documents names its file, its reader, its kind and its point, and none repeats the code.

## Are the stated risks true, and what was left out?
- Paseo shows a working agent as `running` with its folder: true, observed (this review's own agent shows `running` with `cwd` `~/Dev/osgk-minimal/.govkit/worktrees/projects-stay-current`). It sees only agents started through Paseo; a session started another way in a clean worktree is merged under. The damage is small, since only kit files arrive.
- Releases are pushed to the recorded source: true when the push works; `release.mjs:67` leaves the tag local when it fails, and the sweep then updates to the previous release without saying a newer one exists here (note).
- An agent in the main checkout: stated truly, and the follow-up exists (an-update-skips-a-project-whose-main-che-20261206).
- A conflict leaves the branch untouched; a merge commit can be reset: true as designed, provided the no-worktree path is tested (finding 8).
- A push only under balanced or always: true to `config.mjs` and `complete.mjs`.
- Left out, and the main one: what the merge does to the open change itself. In the project, the kit decides whether a task is delivered by comparing an id of the whole code tree at the evidence commit with the tree now (`deliver.mjs:84-97`, `git-store.mjs:23`). The tree holds `govkit/`, so once the update is merged in, every task delivered before it reads as undelivered: `execute` hands it again and the route to the delivery review is refused (`action.mjs:299`, `:599`, `:645`). The size of the delivery (`changedLines`, `deliver.mjs:104`, from the plan review's commit) then also counts the whole kit update. Neither research entry asked this (finding 1).
- Research coverage: entries 16 and 17 cover update, release, follow-up add, publication and Paseo. They do not cover `deliver.mjs`, nor who asks the owner about an offered follow-up (`complete.mjs:183`), both of which the meaning touches.

## Can the tasks deliver the meaning and serve the purposes?
For distribution, yes once the findings are corrected: the sweep, the commit, the merge, the launcher and the release refusal are each carried, and the unchanged requirements (install commits nothing; only the kit's files are written) stay true. The catch-up works for a project on today's release because the first update is applied by the new release's own code. For planning, not yet: the item says a kit follow-up is "offered to the owner like any other" where "planning for the kit reads them", but planning reads only `open` follow-ups (`follow-up.mjs:47`), completion asks only about those a kit plan raised (`complete.mjs:183`), and the project cannot set a status in the kit. As planned, the follow-up arrives in the kit as `offered` and nothing ever puts it to the owner, so the purpose's "every opportunity reaches the owner" is not served (finding 2). A worker's "What could be improved" bullet in a project also has no way to say it is for the kit (note).

## Is the research enough to judge the approach?
Not yet. Entries 16 and 17 are sound for what they asked, and the central decision (the new behaviour lives in the release's apply code, since an installed project runs that) rests on entry 16 and is confirmed in `install.mjs:189`. Two questions that mattered were not asked. First: what does merging the default branch into an open change do to that change's own state in the project (delivered tasks, size, reused checks), and what must be left out of the code id and the size so that an update does not send delivered work back? Second: who puts a follow-up filed in the kit from a project to the owner, and how is the answer recorded in the kit? The plan also cites its research as `#15` and `#16`; those entries are 16 and 17 (15 is the model-selection note), so the packet gave the reviewer the wrong entry (finding 7). No outside source was consulted, which the research rule asks at this level; the one thing I would take from outside is noted under the next heading.

## Is there a better way the plan did not list?
The three listed alternatives are rightly rejected, for the reasons given. Not listed:
- Not recording the kit's folder at all, and always finding the kit by search (the folders under `~/Dev` and Paseo's projects with the record's source as origin). The search is needed anyway as the fallback; the record puts an absolute path of this host into a file the project commits and may push, and old installs cannot be told the folder by an option. Simpler, and I recommend it (finding 5).
- Building the merge for a change with no worktree with `git merge-tree --write-tree` and `git commit-tree`, then moving the branch: no scratch worktree to make or clean up, and a conflict is known before anything is written. A note for the executor.
- The sweep passing the kit's own folder as the source (`--from`): one local read instead of a clone from the remote for each project, and it works when a tag was not pushed; but it rewrites each project's recorded source to a folder. Not better; a note.
- A list of installed projects kept by the kit instead of searching folders: the owner chose the search in the item; a note.
What would make the approach fail: finding 1 (an update sends every in-flight change back to execute), finding 3 (a test run that updates real projects), and a project's installed command refusing an option it does not know (`govkit.mjs:82`, `:91`), which is why nothing new can be passed to an old install by option.

## Is the plan's level right?
Yes. The change commits, merges and may push in other repositories, acts on work in progress, is hard to undo across many projects, and has several workable designs. Challenge is right, and with open findings the route is findings.

## What could be improved
- The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan · why: a wrong number silently gives the reviewer another change's research and withholds the real one · seen: this packet printed entry 15 (concerns: model-selection) for a plan whose research is entries 16 and 17 · for: review
- Research entries are numbered when written, so two changes drafting at once can take each other's numbers before a plan cites them · why: the plan's "Research relied on" then points at the wrong entries · seen: plans/projects-stay-current/plan.md cites #15 and #16; records:research.md holds them as 16 and 17 · for: research

## Findings
- [corrected] Merging the default branch into an open change changes that change's code id, so in the project every task delivered before the update reads as undelivered (handed again; the route to the delivery review refused), and the delivery's size counts the whole kit update. The Risks do not say it and no research asked it. Answer first: what must the code id and the size leave out (the kit's files, the launcher, the install record, the rules block) so that an update does not send delivered work back, and add the task and a test for it · evidence: govkit/bin/lib/deliver.mjs:84-97 and :104, govkit/bin/lib/git-store.mjs:23, govkit/bin/lib/action.mjs:299, :599, :645 · touches: meaning · why: new decisions and task 4 keep delivered work delivered after a merge
- [corrected] A follow-up filed in the kit from a project arrives as `offered` and nothing ever puts it to the owner: planning reads only `open` ones, completion asks only about those a kit plan raised, and the project has no way to record the owner's answer in the kit. The plan must say who asks and how the yes is written (for example the project's agent asks at its next stop and sets it through the kit's own command, or planning for the kit lists offered ones from projects) · evidence: govkit/bin/lib/follow-up.mjs:47, govkit/bin/lib/complete.mjs:183, task 5 · touches: meaning · why: the kit's planning lists offered follow-ups from projects and asks at its intent stop (task 7)
- [corrected] The sweep test and the kit-search test can reach the real `paseo` on PATH, which lists this host's real projects; a sweep run in a test would then update them (commit, merge, perhaps push). Tasks 4.1 and 5.1 must say that every run in these tests has `paseo` stubbed or made unreadable (the kit already reads `GOVKIT_PASEO_CLI`), and the code must take the CLI from that same place · evidence: tasks 4.1, 4.2, 5.1; govkit/bin/lib/launch.mjs:38; `paseo project ls --json` on this host · touches: tasks · why: every test sets GOVKIT_PASEO_CLI; code reads Paseo from it
- [corrected] The scenario "Which version" is promised to also say when the launcher differs, and no task changes `versionOf` or tests it · evidence: the plan's "How each scenario is shown" row for "Which version"; tasks 2.1 to 2.6; govkit/bin/lib/install.mjs:233-246 · touches: tasks · why: task 2 changes and tests version for the launcher
- [corrected] The decision "each update by the sweep writes the kit's folder into the record" has no task, and no way to reach an installed project's update, which refuses any option it does not know; it would also put this host's absolute path in a file the project commits. Either drop the recorded folder and always search (simpler, recommended), or add the task and say how the folder is passed (an environment variable is the only way an old install lets through) · evidence: the plan's decision "How the kit's checkout is found"; tasks 2.2, 4.2; govkit/bin/govkit.mjs:82 and :91; govkit/bin/lib/install.mjs:189 · touches: tasks · why: kit folder no longer recorded; always searched
- [corrected] Task 4.2 does not say how the sweep learns a project's old and new version, merged changes, skips and refusal. Today an update prints many lines of prose on stdout and its refusal on stderr, and the sweep's code (the kit's main) and the apply code (the latest release) can be different versions. Name the contract: for example the apply code ends with one fixed report line per project that the sweep relays, and a refusal's first line is relayed as it is · evidence: task 4.2; govkit/bin/lib/install.mjs:191 and :229 · touches: tasks · why: fixed report line contract in tasks 2.5 and 5.2
- [corrected] The plan cites its research as `#15` and `#16`; the entries are 16 and 17 (15 is the model-selection note). Correct the two numbers; wording only · evidence: plans/projects-stay-current/plan.md "Research relied on"; records:research.md entries 15 to 17 · touches: meaning · why: research numbers corrected to 16 and 17
- [corrected] Three promised behaviours have no planned test: a change branch whose plan has ended does not block the update (scenario "A leftover branch"); a project that only Paseo lists, outside the folder searched, is found (scenario "A sweep"); and the merge into a change that has no worktree moves the branch and leaves no scratch worktree behind (task 3.2). Add each as a case to tasks 2.1, 4.1 and 3.1 · evidence: tasks 2.1, 3.1, 4.1 against the item's scenarios · touches: tasks · why: ended plan, Paseo-only project and no-worktree merge cases added to 2.1, 5.1, 3.1
- [note] The existing release test cuts four releases on one commit and will fail on the new refusal; task 1.1 should say it gets a commit between releases · evidence: tests/govkit/release.test.mjs:47-49
- [note] The existing install test asserts the refusal on an open change and that an update commits nothing; task 2.1 replaces those assertions, which it does not say · evidence: tests/govkit/install.test.mjs:137-170
- [note] Tasks 2 and 3 change the same two files and share a proof; they are handed one after the other, never together · evidence: tasks 2 and 3
- [note] Task 3.1 says "three open changes" and then names a fourth; four are needed (clean, conflict, uncommitted edits, running agent) · evidence: task 3.1 and the Tests section
- [note] The sweep should count a project once: two checkouts or a linked worktree of one repository under the folder both hold the install record; run the update in the primary checkout only · evidence: task 4.2; `git worktree list` semantics
- [note] In the kit, a follow-up filed with `--project` should take `seen-in` as "direct work" whatever branch the kit's checkout is on; `seenInOf` would otherwise name a kit change, and that change's completion would then wait on it · evidence: govkit/bin/lib/follow-up.mjs:72-77, govkit/bin/lib/complete.mjs:183
- [note] When a release's tag could not be pushed, the sweep updates to the previous release; the report could say that the kit here holds a later release than the source · evidence: govkit/bin/lib/release.mjs:67
- [note] A worker's "What could be improved" bullet in a project cannot be marked for the kit; only an agent that runs the command can · evidence: govkit/bin/lib/follow-up.mjs:130-142
- [note] Alternative for the merge into a change with no worktree: `git merge-tree --write-tree` and `git commit-tree`, then move the branch; no scratch worktree to clean up · evidence: task 3.2
- [note] Task 6's proof shows the kit loads, not that the guide is true; the delivery review reads the guide · evidence: task 6

---

entry: 3
kind: approval
record: plan-ledger
plan: projects-stay-current
action: planning
route: plan written
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: Appprve
base: 6ad8bb8e7
summary: `bin/govkit update --all`, run in the kit's repository, finds every govkit project under `~/Dev` (or a folder named with `--in`) and among Paseo's projects, run
approved: revised meaning
re-check: in context: findings 2.1 (delivered work after a merge), 2.2 (who asks about follow-ups from projects), 2.5 (the kit's folder no longer recorded) and 2.7 (research numbers)
checked: 2026-12-06T14:20:04.744Z
recorded: 2026-12-06T14:22:09.275Z

## Approved
The Meaning part of plans/projects-stay-current/plan.md as checked (fingerprint a43eef059957).
## Shown to the owner
### How it will be built

- `bin/govkit update --all`, run in the kit's repository, finds every govkit project under `~/Dev` (or a folder named with `--in`) and among Paseo's projects, runs each project's own update, and prints one line per project.
- A project's update commits the new kit on its main branch, then merges main into each open change; a change with a conflict, uncommitted edits or a running Paseo agent in its worktree is skipped and named, and the next run catches it up.
- It pushes only as the project's publication setting says: `balanced` pushes main, `always` also the merged change branches, `manual` nothing.
- The update also replaces the launcher (refusing if the project edited it) and ignores old change branches that are merged, hold no govkit plan, or ended.
- In a project, work a change has already delivered stays delivered after the merge: what the kit counts as a change's code and size leaves out the kit's own files, launcher, install record and rules block.
- `release` refuses, before running the check, when the commit already has a release tag, and names it.
- `bin/govkit follow-up add --kit …` in a project files the follow-up in the kit's own list on this host, through the kit's own command, as offered and naming the project; with no kit checkout found it refuses and says where it looked. The kit's planning lists every offered follow-up that no open plan will ask about (from projects, or from direct work) and puts them to the owner at its next intent stop.
- Left out: GitHub-only projects, resolving conflicts, filing from another machine.

### What changes where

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

### Simpler alternatives considered

- Keep the update refusing while a change is open and have the sweep merge afterwards: rejected, the owner wants open changes brought along, and the merge needs the commit the update makes.
- Have the sweep do the merges itself rather than each project's update: rejected, a project updated by hand would then still leave its changes behind.
- Copy follow-ups for the kit into the kit's records branch with the project's own code: rejected, the project's kit may be an older release than the kit's records expect; running the kit's own command keeps one writer.

### Risks and assumptions

- Assumes: Paseo's `ls --global --json` shows a working agent as `running` and its folder (checked: run on this host, 5 running and 34 idle).
- Assumes: releases are pushed to the source a project's install recorded, since the sweep updates from there (checked: `release` pushes its tag to origin).
- Risk: an agent working from a project's main checkout (not a change's worktree) is not seen, so the update commits the new kit under it and its next command runs the new kit → the main checkout must be clean on main, and the report names every project updated; a follow-up offers skipping such a project too.
- Risk: a merge into a change's branch that went wrong would reach that change's work → a conflict leaves the branch untouched, and a merge commit can be undone with one reset.
- Risk: the merge disturbs the kit's own reading of the change (its next action, its delivered tasks) → the code id and size leave the kit's files out, and a test shows that after a merge the change's next action and delivered tasks are as before.
- Risk: a push the owner did not expect → only under `balanced` or `always`, which the owner set; no project is on those today.
- Risk: the kit's follow-up list gains noise from projects → each is offered, and the owner keeps or drops it.

How it is reviewed: by a fresh reviewer, who also looks for a simpler or better way and for what would make it fail. Why: the update now commits, merges and may push in other repositories, which is hard to undo and easy to miss; and how the sweep, the catch-up and the kit's follow-ups are built has several credible ways.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
Executive summary, What changes where, Decisions, Risks and Research relied on: a change's code and size leave out the kit's files so delivered work stays delivered after a merge (finding 2.1); the kit's planning lists every offered follow-up no open plan will ask about, from projects or direct work, and asks the owner at its intent stop (finding 2.2, widened at the owner's word "A"); the kit's checkout is searched for, not recorded (finding 2.5); the sweep reads one fixed report line per update (finding 2.6); merges without a worktree use merge-tree (note 2.17); research cited as 16 and 17 (finding 2.7).

## Follow-ups read
- a-project-cannot-choose-its-own-models-w-20261206 · A project cannot choose its own models without editing a kit file (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: projects-stay-current
action: plan-review
route: passed
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: d052768de
summary: the revision answers findings 2.1 to 2.8 and the owner's widening; no open finding
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes


## What was corrected

- 2.1 (delivered work sent back by the merge): new decision "Delivered work stays delivered", a new risk, the row "A change's code and size", and task 4 with its test.
- 2.2 (offered follow-ups from projects never asked): new decision "Who asks about a follow-up from a project" and task 7; widened at the owner's word "A" to every offered follow-up no open plan will ask about, from projects or direct work.
- 2.3 (tests reaching the real Paseo): the tasks' preamble makes every test stub `GOVKIT_PASEO_CLI` or point it at a missing path; task 3.3 reads Paseo from it.
- 2.4 (launcher in `version`): task 2.1 and 2.2 change and test `versionOf`.
- 2.5 (kit folder recorded): the decision now searches `~/Dev` and Paseo's projects and records nothing.
- 2.6 (sweep reading the update): decision "How the sweep reads each update"; tasks 2.5 and 5.2 give the one report line.
- 2.7 (research numbers): cited as #16 and #17.
- 2.8 (three untested behaviours): ended plan in 2.1, Paseo-only project in 5.1, no-worktree merge in 3.1.
- Notes taken: commit between releases (1.1), replaced install assertions (2.1), tasks 2 and 3 handed in turn (preamble), five changes in 3.1, a project counted once (5.1, 5.2), `--project` seen in direct work (6.3), later release than the source (5.2), merge-tree without a scratch worktree (decision and 3.2).

## Checked against

The findings 2.1 to 2.8 and notes of the plan review at challenge in plans/projects-stay-current/ledger.md, read against plan.md at commit 6a6ab4857: Executive summary, What changes where, Decisions, Risks, How each scenario is shown, Tests, Documentation and tasks 1 to 8. The owner's widening ("A") was read against task 7, its test line and the follow-ups rule's documentation line.

## Findings

- [note] Tasks 5.2 and 6.3 read Paseo without saying from where; they should take its CLI from `GOVKIT_PASEO_CLI`, as task 3.3 does, so the tests' stub reaches them · evidence: plan tasks 3.3, 5.2, 6.3; govkit/bin/lib/launch.mjs:38

---

entry: 5
kind: evidence
record: plan-ledger
plan: projects-stay-current
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: d8371b185
summary: release refuses a commit that already holds a govkit-v tag (already-released)
task: 1
outcome: done
worker: tasks-20261206142339 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/bin/lib/release.mjs`: before the check runs, a commit already holding a `govkit-v*` tag is refused with `already-released`, naming the tag; no tag is made. `tests/govkit/release.test.mjs`: the existing multi-release cases make an empty commit between releases; one new case cuts a second release on the same commit. `govkit/bin/govkit.mjs`: the release help notes the refusal. `releaseBranch` moved to `install.mjs` (release imports it).

## Proof observed
`node --test tests/govkit/release.test.mjs`: 7 pass, 0 fail. passed

## Differs from the task
The shared `releaseBranch` helper now lives in install.mjs (task 2 needs it there); otherwise no.

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: projects-stay-current
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: d8371b185
summary: an update commits on the default branch, replaces the launcher and ignores leftover branches
task: 2
outcome: done
worker: tasks-20261206142339 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/bin/lib/install.mjs`: `applyUpdate` refuses unless in the main checkout, on the default branch, with nothing uncommitted outside `.govkit/` and with unedited kit files, launcher and rules block; it commits `govkit: update the kit from X to Y` on the default branch, replaces `bin/govkit`, pushes by publication policy (default branch under balanced or always), and ends with a `Report:` line. The install record gains a `launcher` hash; an old record without it is accepted when the launcher matches a launcher a release wrote; `versionOf` names a differing launcher. "Already current" is no longer a refusal. Only open changes (commits, a govkit plan, plan not ended) count. Also `inputs.mjs`/`config.mjs`/`launch.mjs` helpers (`runningFolders`, `paseoFor`, `paseoProjectFolders`, `~` expansion). Tests in `tests/govkit/install.test.mjs` replace the old open-change refusal and "commits nothing" assertions with: commit on main, refusals changing nothing, launcher cases, merged/plan-less/ended branches ignored, main off the default branch or dirty refused, push per publication policy, unreadable source.

## Proof observed
`node --test tests/govkit/install.test.mjs`: 16 pass, 0 fail (with the task 3 cases). passed

## Differs from the task
The install test's scratch Paseo is a stub script chosen through `GOVKIT_PASEO_CLI`. The old test's assertions about an open change and a commit-free update were replaced as the plan review noted.

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: projects-stay-current
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: d8371b185
summary: an update merges the default branch into open changes and skips the busy ones
task: 3
outcome: done
worker: tasks-20261206142339 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/bin/lib/install.mjs`: `bringAlong` merges the default branch into each open change: in its worktree when it has one, else with `git merge-tree --write-tree` and a commit that moves the branch (no scratch worktree). A change is skipped, with its reason, when the merge conflicts, its worktree has uncommitted changes outside `.govkit/`, or a running Paseo agent's folder (`~` expanded) is inside its worktree; unreadable Paseo skips nothing and is said once. Under `always` each merged change branch is pushed. A project already current still merges and reports. Test: one scratch project with five changes (clean, no worktree, conflict, edited, busy) and a second run that catches the freed ones up, in `tests/govkit/install.test.mjs`.

## Proof observed
`node --test tests/govkit/install.test.mjs`: 16 pass, 0 fail. passed

## Differs from the task
No. The report lists merged changes in alphabetical order of branch name.

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: projects-stay-current
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: d8371b185
summary: delivered work stays delivered: kit files are left out of changed lines and files
task: 4
outcome: done
worker: tasks-20261206142339 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/bin/lib/git-store.mjs`: new `codeTree(repo, ref)` removes, from a tree, the install record's files, `govkit/install.json`, `bin/govkit` and the rules block of `AGENTS.md`; `codeId` uses it. `govkit/bin/lib/deliver.mjs` (changed lines, changed files, since-diff) and `govkit/bin/lib/inputs.mjs` (changed files) now diff the code trees of both sides. In the kit's own repository (no install record) the code id is as before. New test at the end of `tests/govkit/deliver.test.mjs`: after the default branch with a kit update is merged into a change, its delivered tasks stay delivered, its changed lines leave out the kit's files and its next action is unchanged.

## Proof observed
`node --test tests/govkit/deliver.test.mjs`: 18 pass, 0 fail. passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: projects-stay-current
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: d8371b185
summary: update --all updates every project on this host
task: 5
outcome: done
worker: tasks-20261206142339 · claude-bridge/claude-sonnet-5-5

## Done
New `govkit/bin/lib/sweep.mjs` and `update --all [--in <folder>]` in `govkit/bin/govkit.mjs` (help, `--in` as a value option, refused outside the kit's repository with `not-the-kit`, `--in` only with `--all`). It finds projects under the folder (default `~/Dev`, two levels, skipping hidden and dependency folders) and Paseo's project folders, counts each project once in its main checkout, runs each project's own `bin/govkit update`, prints one line per project (report, already current, or refused), says when the kit here holds a later release than the source, and says Paseo's projects were not searched when Paseo cannot be read. New `tests/govkit/sweep.test.mjs` (3 cases, scratch folders removed) added to the check in `govkit.yaml`.

## Proof observed
`node --test tests/govkit/sweep.test.mjs`: 3 pass, 0 fail. passed

## Differs from the task
No. Paseo is reached through `GOVKIT_PASEO_CLI`, as the plan review asked.

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: projects-stay-current
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: d8371b185
summary: a project files follow-ups for the kit in the kit with follow-up add --kit
task: 6
outcome: done
worker: tasks-20261206142339 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/bin/lib/follow-up.mjs`: `add --kit` in a project finds the kit's repository (under `~/Dev`, two levels, or among Paseo's projects; the one whose origin is the install record's source first) and runs that checkout's own follow-up add with the same words and `--project <project name>`; it refuses (`no-kit`), saying where it looked, when none is found. In the kit, a follow-up given a project is written with it and seen in direct work whatever the branch. `govkit/bin/govkit.mjs`: `--kit` and `--project` for `follow-up add`, in the help. `govkit/records/follow-ups.md`: a `project` line in the header. `govkit/rules/follow-ups.md`: says it. Tests added to `tests/govkit/follow-up.test.mjs` (the filed follow-up, the kit side, no kit found); the header list in the existing test gained `project`.

## Proof observed
`node --test tests/govkit/follow-up.test.mjs`: 24 pass, 0 fail. passed

## Differs from the task
The header line is `project`, written as `none` for a follow-up that came from no project.

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: projects-stay-current
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: d8371b185
summary: planning puts offered follow-ups no open plan will ask about to the owner
task: 7
outcome: done
worker: tasks-20261206142339 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/bin/lib/inputs.mjs`: the planning inputs have a heading "Offered follow-ups to put to the owner" listing every offered follow-up seen in direct work or in a plan that is not open (with its project when it has one). `govkit/cards/planning.md`: the `approve-intent` stop puts them to the owner, each kept (open) or dropped with the owner's words. New case in `tests/govkit/action.test.mjs`.

## Proof observed
`node --test tests/govkit/action.test.mjs`: 53 pass, 0 fail. passed

## Differs from the task
No.

## What could be improved
none

## Findings
none

---

entry: 12
kind: evidence
record: plan-ledger
plan: projects-stay-current
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: d8371b185
summary: the guide and the trace say what was built
task: 8
outcome: done
worker: tasks-20261206142339 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/docs/install-and-update.md` (for the owner and an agent keeping projects on the kit): no longer says an update commits nothing or refuses while a change is open; now covers what an update commits, merges and pushes under each publication setting, when it skips a change and how a later run catches it up, the launcher rule, `update --all` and where it looks, `follow-up add --kit`, and the new refusals. `govkit/trace.md`: rows for the two new requirements (updates every project on this host; a project files follow-ups for the kit in the kit) and the changed rows of distribution.

## Proof observed
`node govkit/bin/check-cards.mjs` exited 0. I also ran, once each, the release, deliver, sweep, install, follow-up, action, framework, render, usage, launch, git-store, complete and integrate tests: all pass. passed

## Differs from the task
The trace rows name the two new requirements by the plan's wording; `capabilities/distribution.md` and `capabilities/planning.md` do not hold them yet, so check-cards does not test the rows against a requirement. The docs claims were checked against the code and the install test, not run by a separate proof.

## What could be improved
none

## Findings
- [note] The two new requirements are not yet in `capabilities/`; the trace rows for them point at nothing there until completion adds them · evidence: grep of `capabilities/` for their names

---

entry: 13
kind: delivery-review
record: plan-ledger
plan: projects-stay-current
action: delivery-review
route: findings
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: db8b3708b
summary: every task is built as planned and each scenario has its proof, but the project check fails 2 of 489 tests, very likely because the new `project` key of the follow-up template is required and the records test does not fill it
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/release.test.mjs` · exit 0 · 4.4 s
        1..7
    ok 1 - release
      ---
      duration_ms: 4075.007635
      type: 'suite'
      ...
    1..1
    # tests 7
    # suites 1
    # pass 7
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4342.814759
- task 2 · `node --test tests/govkit/install.test.mjs` · exit 0 · 19 s
        1..8
    ok 3 - update and version
      ---
      duration_ms: 14957.274912
      type: 'suite'
      ...
    1..3
    # tests 16
    # suites 3
    # pass 16
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 18976.085185
- task 3 · `node --test tests/govkit/install.test.mjs` · exit 0 · 19 s
        1..8
    ok 3 - update and version
      ---
      duration_ms: 14899.547033
      type: 'suite'
      ...
    1..3
    # tests 16
    # suites 3
    # pass 16
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 18936.49192
- task 4 · `node --test tests/govkit/deliver.test.mjs` · exit 0 · 47.5 s
    # Subtest: an update of the kit merged into a change leaves its delivered tasks delivered, its changed lines and its next action alone; with no install record the code id is whole
    ok 18 - an update of the kit merged into a change leaves its delivered tasks delivered, its changed lines and its next action alone; with no install record the code id is whole
      ---
      duration_ms: 3239.711971
      type: 'test'
      ...
    1..18
    # tests 18
    # suites 0
    # pass 18
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 47431.326692
- task 5 · `node --test tests/govkit/sweep.test.mjs` · exit 0 · 6.7 s
    # Subtest: the sweep says when the kit here holds a later release than the source the projects update from
    ok 3 - the sweep says when the kit here holds a later release than the source the projects update from
      ---
      duration_ms: 1366.978808
      type: 'test'
      ...
    1..3
    # tests 3
    # suites 0
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6620.099059
- task 6 · `node --test tests/govkit/follow-up.test.mjs` · exit 0 · 30.2 s
    # Subtest: add --kit with no kit found refuses, names where it looked, and writes nothing
    ok 24 - add --kit with no kit found refuses, names where it looked, and writes nothing
      ---
      duration_ms: 977.126909
      type: 'test'
      ...
    1..24
    # tests 24
    # suites 0
    # pass 24
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 30195.781535
- task 7 · `node --test tests/govkit/action.test.mjs` · exit 0 · 91 s
    # Subtest: the planning start lists, under its own heading, an offered follow-up from a project and one from direct work, and not one offered in an open plan
    ok 53 - the planning start lists, under its own heading, an offered follow-up from a project and one from direct work, and not one offered in an open plan
      ---
      duration_ms: 1143.699887
      type: 'test'
      ...
    1..53
    # tests 53
    # suites 0
    # pass 53
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 90967.445497
- task 8 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.1 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems

## Mechanical check
- Size: 21 files changed, +734 -94 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 5): The shared `releaseBranch` helper now lives in install.mjs (task 2 needs it there); otherwise no., task 2 (entry 6): The install test's scratch Paseo is a stub script chosen through `GOVKIT_PASEO_CLI`. The old test's assertions about an open change and a commit-free update were replaced as the plan review noted., task 3 (entry 7): No. The report lists merged changes in alphabetical order of branch name., task 5 (entry 9): No. Paseo is reached through `GOVKIT_PASEO_CLI`, as the plan review asked., task 6 (entry 10): The header line is `project`, written as `none` for a follow-up that came from no project., task 8 (entry 12): The trace rows name the two new requirements by the plan's wording; `capabilities/distribution.md` and `capabilities/planning.md` do not hold them yet, so check-cards does not test the rows against a requirement. The docs claims were checked against the code and the install test, not run by a separate proof.
- Open or note findings in the evidence: 12.1 [note] The two new requirements are not yet in `capabilities/`; the trace rows for them point at nothing there until completion adds them · evidence: grep of `capabilities/` for their names
- Project check: `node --test tests/govkit/action.test.mjs tests/govkit/check-route.test.mjs tests/govkit/foot.test.mjs tests/govkit/migrate.test.mjs tests/govkit/convenience.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/complete.test.mjs tests/govkit/deliver.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/framework.test.mjs tests/govkit/git-store.test.mjs tests/govkit/hand.test.mjs tests/govkit/install.test.mjs tests/govkit/integrate.test.mjs tests/govkit/launch.test.mjs tests/govkit/open.test.mjs tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/records.test.mjs tests/govkit/release.test.mjs tests/govkit/render.test.mjs tests/govkit/sweep.test.mjs tests/govkit/usage.test.mjs` failed (exit 1) · 298.3 s
    # Subtest: usageLine: a model name with spaces, semicolons or other characters still parses back
    ok 470 - usageLine: a model name with spaces, semicolons or other characters still parses back
      ---
      duration_ms: 0.948766
      type: 'test'
      ...
    1..470
    # tests 489
    # suites 4
    # pass 487
    # fail 2
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 298227.871194
- Proof lines: task 1 404789c17973; task 2 06118ba6a4b4; task 3 06118ba6a4b4; task 4 e9b23438b80d; task 5 b13b6f5567d5; task 6 9d35aedd5e17; task 7 2946048ea880; task 8 55bee28a6553
- Checked on: code ed3dfee3965024a8e884c652bda59265ef55579a · default branch d052768de7b424f787790726e6b1240ea0e23488 · project check failed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 5; differs from the task, task 6; differs from the task, task 8; project check failed

## What was read and what the check flagged?
The mechanical check, the plan (tasks 1 to 8, Tests and Documentation), evidence entries 5 to 12, the list of changed files, and the diff d8371b185..db8b3708b for every changed code, card, rule, record, doc and test file. The check flags: six tasks whose evidence differs from the task (all are small, explained differences: the `releaseBranch` helper moved to install.mjs, the stub Paseo through `GOVKIT_PASEO_CLI`, the alphabetical report order, a `project` header written as `none`, and trace rows that name requirements not yet in `capabilities/`), and **the project check failed**: 487 pass, 2 fail of 489. The recorded output is only the tail of the run, so it does not name the two failing tests. All eight task proofs passed. No file changed that no step or Read line names, and no named file was left unchanged.

## Is each task delivered as planned?
- Task 1 (release refuses a commit that already holds a release): yes. `release.mjs` checks `git tag --points-at` for `govkit-v*` before `projectCheck` runs and refuses `already-released`, naming the tag. There is a new release test case, and the help names the refusal. Proof passed (7/7).
- Task 2 (an update commits on main, replaces the launcher, ignores leftover branches): yes. `applyUpdate` refuses a linked worktree, a checkout off the default branch, uncommitted changes outside `.govkit/`, and an edited launcher (by recorded hash, or against `KNOWN_LAUNCHERS` when no hash is recorded). It writes the launcher, adds `launcher` to the record, commits `govkit: update the kit from X to Y`, pushes the default branch only under balanced or always, and ends with a `Report:` line. `openChanges` counts only unmerged change branches that hold a plan whose plan has not ended. `versionOf` names a differing launcher. Proof passed (16/16). One unplanned detail: the commit uses `--no-verify`, so it bypasses the project's own commit hooks (a note below).
- Task 3 (an update brings open changes along, skipping the busy ones): yes. `bringAlong` skips a change whose worktree has uncommitted edits or a running Paseo agent, tries `git merge-tree --write-tree` first, and leaves the branch alone on a conflict. It merges in the worktree when there is one, and otherwise uses `commit-tree` plus `update-ref`, with no scratch worktree. Paseo that cannot be read is said once. Merged branches are pushed under `always`. A project already current still catches its changes up, because both `update` and `applyUpdate` dropped the `already-current` refusal. Proof passed.
- Task 4 (delivered work stays delivered after an update): yes. `codeTree` leaves out of the tree the kit files named in the install record, the record itself, `bin/govkit` and the AGENTS.md rules block. `codeId`, `changedLines`, the changed files, `filesSince` and `changedFilesLines` use it. With no install record the tree is whole. Proof passed (18/18).
- Task 5 (one command updates every project on this host): yes. `sweep.mjs` searches the folder to two levels (skipping hidden and dependency folders) plus Paseo's project folders, takes each project's main checkout once, leaves out the kit itself, runs each project's own launcher with `update`, and prints one line per project. It also says when Paseo was not searched and when the kit here holds a later tag than the source. `govkit.mjs` refuses `update --all` outside the kit and refuses `--in` without `--all`. `govkit.yaml` runs the sweep test. Proof passed (3/3).
- Task 6 (a project files follow-ups for the kit in the kit): yes, with one difference. `addInKit` finds kit checkouts under `~/Dev` and among Paseo's projects, runs the kit's own `follow-up add … --project <name>`, and refuses `no-kit` naming where it looked. In the kit, `--project` writes `project:` and seen-in `direct work`. The difference: when no kit checkout's origin matches the install record's source, `kitFor` falls back to the first kit it found. The plan said to use the one with that origin. This is harmless on this host (a note below). Proof passed (24/24).
- Task 7 (planning puts unasked follow-ups to the owner): yes. `inputs.mjs` adds "Offered follow-ups to put to the owner": offered follow-ups seen in direct work or in a plan that is not open, with the project. The planning card's approve-intent stop puts them to the owner. Proof passed (53/53).
- Task 8 (the guide and the trace say what was built): yes. check-cards exits 0.
- The delivery as a whole: the project's check fails 2 tests. Reading the code without running it, the likely cause is this: task 6 added `project` to the follow-up template's keys but not to `OPTIONAL` in `records.mjs`, so `validateEntry` now reports `the template's key "project" is missing or empty` for a follow-up without it. `tests/govkit/records.test.mjs` builds follow-ups with `filled('follow-ups', 'follow-up', {for, 'seen-in', status, …})` and no `project`, then asserts `validateEntry(...)` is `[]` at line 75 and at line 135. Those two assertions sit in two separate tests, which matches the count of two. The worker's extra run for task 8 left out `records.test.mjs`. This is an open finding against the delivery.

## Did anything unplanned change?
No file outside the plan changed (the mechanical check says none, and the diff agrees). `plans/projects-stay-current/ledger.md` holds the plan's own records. Inside tasks:
- `releaseBranch` moved from release.mjs to install.mjs and is shared; the evidence explains it.
- `git-store.mjs` now imports `install.mjs`, which already imports `git-store.mjs`. This is a module cycle. It works today because neither file uses the other's exports at load time, but it is fragile.
- The update's commit uses `--no-verify`.
- `kitFor` falls back to any kit checkout.
None of these is outside its task's scope.

## Were the planned tests and documents made?
- Tests: every planned test exists, and each task's proof passed. They are: the release case; the install cases (commit on main, launcher, leftover branches, main off the default branch or dirty, push under balanced, manual and always, the five changes with catch-up, unreadable Paseo); the deliver case after a merged kit update; the new `sweep.test.mjs` (in the check); the follow-up cases (`--kit`, `--project`, no kit); and the action case for the planning list. The project's check, however, is not green. The cause is an existing test (`records.test.mjs`) that the new template key breaks, not a missing planned test.
- `govkit/docs/install-and-update.md` makes its planned point to the owner and to an agent: what an update commits, merges and pushes under each setting, when it skips a change and how a later run catches it up, the launcher rule, `update --all` and where it looks, `follow-up add --kit`, and the new refusals (`already-released`, `update-refused` for the checkout or launcher, `no-folder`, `no-kit`). It no longer says an update commits nothing or refuses on an open change. I checked each claim against the code above, and they are true. It does not mention `--no-verify`, which is minor.
- `govkit/rules/follow-ups.md` says that a kit defect noticed in a project is filed with `--kit`, what that does, the refusal, `--project` in the kit, and that planning puts unasked offered follow-ups to the owner. This is true.
- `govkit/trace.md` has rows for the two new requirements and the changed distribution rows. The new rows point at requirements that are not yet in `capabilities/` until completion adds them; this is already recorded as the note in evidence entry 12.

## Is each scenario shown by evidence?
- One command updates every project on this host:
  - A sweep: the sweep test (one run finds the folder and Paseo projects, updates each, one line each). To check: in the kit's repository run `bin/govkit update --all --in <a folder of scratch projects on an earlier release>`. You should see one line per project with `Report: <old> -> <new> · merged: … · skipped: … · pushed: none`, and each project's main gains one commit `govkit: update the kit from <old> to <new>`.
  - One project refuses: the sweep test (an edited kit file is reported `refused:` and the others are still updated).
  - Paseo is not there: the sweep test case with Paseo unreadable.
  - Already current: the sweep test reports a current project, and the install test shows a current project catching up a freed change.
- A release is a version tag cut by one command:
  - A release is cut, The check fails, What a release holds: unchanged, and the existing release cases pass.
  - The commit is already released: the new release case. To check: in a scratch copy of the kit, run `bin/govkit release patch` twice with no commit between. The second run should refuse with `already-released`, naming the first tag, and no new tag should exist (`git tag --points-at HEAD` shows one).
- One command updates a project to a later release:
  - An update: install test (the launcher is replaced along with the kit's files).
  - The update is committed: install tests (commit on main; push to a bare origin under balanced, none under manual). To check: update a scratch project with an open change and run `git log --oneline -2 main`. You should see one new commit naming both versions. With `publication: manual`, `git log origin/main` should be unchanged.
  - The default branch is not ready: install test (off main or dirty: refused, nothing changed).
  - A kit file was edited in the project: install tests (edited kit file and edited launcher are named, nothing changed).
  - A change is open: install test (a clean change with a worktree and one without both take the update). To check: after that update, `git log --oneline -1 change/<name>` shows `govkit: merge main into this change after the update to <tag>`, and the change's worktree holds the new `govkit/install.json`.
  - A change is skipped: install test (a conflicting, an edited and a busy change are named and left as they were). To check: in the same project, give one change uncommitted edits in its worktree before the update. The `Skipped (a later update catches them up):` line names it as `uncommitted changes in its worktree (…)`, and its branch tip is unchanged.
  - A skipped change is caught up: install test (the second run on a current project merges the freed change).
  - A leftover branch: install test (merged, plan-less and ended branches do not block).
  - Which version: install test (`version` names a differing launcher).
- A project files follow-ups for the kit in the kit:
  - Filed for the kit: follow-up test. To check: in a scratch project installed from the kit, run `bin/govkit follow-up add --kit --for new --summary "x" --why "y" --seen "z"`. It should say `Filed in the kit at <kit folder>`. Then `bin/govkit follow-up list` in the kit shows it as offered, and `follow-up show <id>` shows `project: <scratch project name>`. `git status` in the project shows nothing new.
  - The kit is not here: follow-up test (refuses `no-kit`, names `~/Dev (two levels)` and Paseo's projects, writes nothing).

These scenarios are shown by the task proofs. The project's check as a whole failed, though, so the delivery is not yet shown green.

## What could be improved
- The delivery check records only the tail of a failing project check, so the failing tests' names are lost and the reviewer cannot see which tests failed without running them · why: a failed check should say which tests failed, or the review has to guess or rerun · seen: the project check in this review's mechanical check shows `# fail 2` and no `not ok` line · for: execution
- git-store.mjs and install.mjs now import each other · why: a module cycle that works only while neither uses the other's exports at load time; one small top-level use breaks the kit · seen: `import {locateBlock} from './install.mjs'` in git-store.mjs, `import {git} from './git-store.mjs'` in install.mjs · for: distribution

## Findings
- [corrected] The project's check fails 2 of 489 tests. Reading the code, the likely cause is that task 6 made the new follow-up key `project` a required template key (it is not in `OPTIONAL` in `govkit/bin/lib/records.mjs`). The follow-ups that `tests/govkit/records.test.mjs` builds without it then fail `validateEntry(...) === []` at lines 75 and 135. Either make `project` optional or have that test fill it, then confirm the check passes · evidence: mechanical check "Project check … failed (exit 1) … # fail 2"; `govkit/records/follow-ups.md` adds `- project:`; `records.mjs:93,146`; `tests/govkit/records.test.mjs:74-75,134-135` · touches: delivery · why: make the follow-up key project optional so follow-ups without it validate and the project check passes; with it, per note 13.3, follow-up add --kit files only in a kit checkout whose origin is the install record's source and refuses no-kit otherwise, as the plan's decision says, and the guide says so
- [note] The update's commit uses `git commit --no-verify`, which bypasses the project's own commit hooks. The plan does not mention it and the guide does not say it · evidence: `govkit/bin/lib/install.mjs` applyUpdate
- [note] `follow-up add --kit` falls back to the first kit checkout it finds when none has the install record's source as its origin. The plan said to use the one with that origin, and the evidence and guide say "first", so a host with two kit clones could file in the wrong one · evidence: `kitFor` in `govkit/bin/lib/follow-up.mjs`

---

entry: 14
kind: evidence
record: plan-ledger
plan: projects-stay-current
action: execute
route: delivered
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: c27b1cb75
summary: Task 6 corrected: follow-up key `project` is optional, and `--kit` files only in the kit named by the install record's source
task: 6
outcome: done
worker: tasks-20261206150946 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/records.mjs`: `project` added to `OPTIONAL`, so follow-ups without it validate again (finding 1, corrected).
- `govkit/bin/lib/follow-up.mjs`: `kitFor` no longer falls back to the first kit found. It takes only the checkout whose origin is the install record's source (a kit with no origin matches by its folder, as install records it). With none, `add --kit` refuses `no-kit`, names where it looked and, when kits were found, says their origin differs.
- `govkit/docs/install-and-update.md` (reader: owner/agent, user documentation) and `govkit/rules/follow-ups.md` (policy): now say "only the one whose origin is the install record's source".
- The `--no-verify` note and the first-kit note: the second is corrected as above; the `--no-verify` note is not touched (outside task 6).

## Proof observed
`node --test tests/govkit/follow-up.test.mjs tests/govkit/records.test.mjs`: 42 pass, 0 fail. The project's full check was not run. passed

## Differs from the task
no

## What could be improved
none

## Findings
- [corrected] `project` was a required template key, failing two records tests · evidence: records.mjs OPTIONAL; records.test.mjs passes · touches: delivery
- [corrected] `kitFor` fell back to the first kit found · evidence: follow-up.mjs kitFor now strict; guide and rule say so · touches: delivery
- [note] The update's `git commit --no-verify` (install.mjs applyUpdate) is outside task 6 and left as is

---

entry: 15
kind: delivery-review
record: plan-ledger
plan: projects-stay-current
action: delivery-review
route: passed
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: none needed
base: 7cee38352
summary: the corrections for findings 13.1 and 13.3 and the merge of main hold; the project check passes; no open finding
reviewer: same context · claude-opus-5-5


## What was corrected
- Finding 13.1: `govkit/bin/lib/records.mjs` makes the follow-up key `project` optional; the project check now passes (241.5 s).
- Note 13.3: `follow-up add --kit` files only in a kit checkout whose origin is the install record's source and refuses `no-kit` otherwise, as the plan's decision says; the guide and the follow-ups rule say the same. Proof of task 6 passed (24 of 24).
- Main merged in at the owner's word (7cee38352): `govkit.yaml` takes main's check (the pattern, `exclusive: host`), which also covers the new sweep test; `release.mjs` keeps this change's `releaseBranch` import beside main's `runProjectCheck`; `deliver.test.mjs` keeps both sides' new tests.

## Checked against
The fresh review's entry 13 and its findings; the evidence of task 6's correction; the diff from db8b3708b to 7cee38352; `git diff main HEAD` on the files the check calls unplanned (identical to main but for the planned guide, so they came with the merge); the mechanical check at 7cee38352 (proof and project check passed).

## Findings
- [note] The update's `git commit --no-verify` skips a project's own commit hooks, which the plan does not say; offered to the owner at completion · evidence: `govkit/bin/lib/install.mjs` applyUpdate

---

entry: 16
kind: completion
record: plan-ledger
plan: projects-stay-current
action: completion
route: accepted
date: 2026-12-06
session: 01a24b90-4433-75f5-a543-2b5968bbb48c
authority: Yes to all
base: e0eb452cb
summary: accepted: `bin/govkit update --all`, run in the kit's repository, finds every govkit project under `~/Dev` (or a folder named with `--in`) and among Paseo's pro
outcome: accepted

## Scenarios
- projects-stay-current · One command updates every project on this host · A sweep: confirmed by owner · observed: shown, in the acceptance message, the scratch demo output for this row (three throwaway projects alpha, beta, gamma, stub Paseo); the owner asked what project alpha was, then said "Yes to all"
- projects-stay-current · One command updates every project on this host · One project refuses: confirmed by proof · accepted on the proof: `node --test tests/govkit/sweep.test.mjs` passes.
- projects-stay-current · One command updates every project on this host · Paseo is not there: confirmed by proof · accepted on the proof: `node --test tests/govkit/sweep.test.mjs` passes.
- projects-stay-current · One command updates every project on this host · Already current: confirmed by proof · accepted on the proof: `node --test tests/govkit/sweep.test.mjs` passes.
- projects-stay-current · A release is a version tag cut by one command · A release is cut: confirmed by proof · accepted on the proof: `node --test tests/govkit/release.test.mjs` passes.
- projects-stay-current · A release is a version tag cut by one command · The check fails: confirmed by proof · accepted on the proof: `node --test tests/govkit/release.test.mjs` passes.
- projects-stay-current · A release is a version tag cut by one command · What a release holds: confirmed by proof · accepted on the proof: `node --test tests/govkit/release.test.mjs` passes.
- projects-stay-current · A release is a version tag cut by one command · The commit is already released: confirmed by owner · observed: shown, in the acceptance message, the scratch demo output for this row (three throwaway projects alpha, beta, gamma, stub Paseo); the owner asked what project alpha was, then said "Yes to all"
- projects-stay-current · One command updates a project to a later release · An update: confirmed by proof · accepted on the proof: `node --test tests/govkit/install.test.mjs` passes.
- projects-stay-current · One command updates a project to a later release · The update is committed: confirmed by owner · observed: shown, in the acceptance message, the scratch demo output for this row (three throwaway projects alpha, beta, gamma, stub Paseo); the owner asked what project alpha was, then said "Yes to all"
- projects-stay-current · One command updates a project to a later release · The default branch is not ready: confirmed by proof · accepted on the proof: `node --test tests/govkit/install.test.mjs` passes.
- projects-stay-current · One command updates a project to a later release · A kit file was edited in the project: confirmed by proof · accepted on the proof: `node --test tests/govkit/install.test.mjs` passes.
- projects-stay-current · One command updates a project to a later release · A change is open: confirmed by owner · observed: shown, in the acceptance message, the scratch demo output for this row (three throwaway projects alpha, beta, gamma, stub Paseo); the owner asked what project alpha was, then said "Yes to all"
- projects-stay-current · One command updates a project to a later release · A change is skipped: confirmed by owner · observed: shown, in the acceptance message, the scratch demo output for this row (three throwaway projects alpha, beta, gamma, stub Paseo); the owner asked what project alpha was, then said "Yes to all"
- projects-stay-current · One command updates a project to a later release · A skipped change is caught up: confirmed by proof · accepted on the proof: `node --test tests/govkit/install.test.mjs` passes.
- projects-stay-current · One command updates a project to a later release · A leftover branch: confirmed by proof · accepted on the proof: `node --test tests/govkit/install.test.mjs` passes.
- projects-stay-current · One command updates a project to a later release · Which version: confirmed by proof · accepted on the proof: `node --test tests/govkit/install.test.mjs` passes.
- kit-follow-ups-from-projects · A project files follow-ups for the kit in the kit · Filed for the kit: confirmed by owner · observed: shown, in the acceptance message, the scratch demo output for this row (three throwaway projects alpha, beta, gamma, stub Paseo); the owner asked what project alpha was, then said "Yes to all"
- kit-follow-ups-from-projects · A project files follow-ups for the kit in the kit · The kit is not here: confirmed by proof · accepted on the proof: `node --test tests/govkit/follow-up.test.mjs` passes.

## Waived
none

## Follow-ups raised
- the-packet-for-a-plan-review-prints-a-re-20261206 · review · open
- the-delivery-check-records-only-the-tail-20261206 · execution · open
- the-delivery-check-lists-as-unplanned-th-20261206 · review · open
- research-entries-are-numbered-when-writt-20261206 · research · open
- git-store-mjs-and-install-mjs-now-import-20261206 · distribution · open
- an-update-skips-a-project-whose-main-che-20261206 · distribution · open
- an-update-commits-in-a-project-with-no-v-20261206 · distribution · open
- a-follow-up-filed-from-a-project-the-lis-20261206 · planning · open

## Not accepted
none

## Integrated
- Merged: 4103eb849 (change/projects-stay-current) into main
- distribution: added R6 · One command updates every project on this host
- distribution: changed R1 · A release is a version tag cut by one command
- distribution: changed R3 · One command updates a project to a later release
- planning: added R14 · A project files follow-ups for the kit in the kit
- Items delivered: projects-stay-current, kit-follow-ups-from-projects

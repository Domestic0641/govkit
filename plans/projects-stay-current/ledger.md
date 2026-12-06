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

# Plan ledger: move-from-old-kit

---

entry: 1
kind: approval
record: plan-ledger
plan: move-from-old-kit
action: planning
route: plan written
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: Approve
base: 78aab3283
summary: A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
approved: meaning
checked: 2026-12-06T06:07:52.986Z
recorded: 2026-12-06T06:08:08.685Z

## Approved
The Meaning part of plans/move-from-old-kit/plan.md as checked (fingerprint d53a23dafdbe).
## Shown to the owner
### How it will be built

- A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
- The survey lists what the project holds of the old kit: its files, its specs, its history, any change in flight, any unfinished wants, and every place that names the old kit.
- The agent then writes a proposal: which capability each requirement goes to, a purpose for each capability, what looks out of date, and what is offered as a follow-up. You approve it in one ask.
- The move is made on a branch of the project: the old kit is removed, govkit is installed, the specs become capability files, and the old `openspec` folder is kept whole under `history/`.
- Nothing reaches the project's main branch until you have seen the result and said yes.
- test-offload is moved as the proof of this change: you see its survey, its proposal and its result when you are asked to accept.
- The move is one skill, kept in this repository only: a guide for the agent and a helper script beside it in the same folder. No release holds it, so no project receives it, and the folder is removed once the last project has moved.
- Left out: the other four projects (each is its own move afterwards), and any change to a project's own code that names the old kit: those places are listed, not edited.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The skill | one folder in this repository's `.agents/skills/`, outside what a release holds | the guide: the steps for the agent, with the judgment each needs; and its helper script, run from here against a project folder, with four steps: survey, check, apply, finish |
| Survey | the helper's first step | lists the old kit's version and files, the specs with their requirements, the history, changes in flight on any branch, open proposals and unfinished roadmap items, and the places that name the old kit; writes nothing |
| The proposal | one file the agent writes in the project's ignored working folder | for each old requirement: the capability it goes to, or that it is dropped and why; for each capability, its purpose; the wants to offer |
| Check | the helper's second step | every old requirement is placed once or dropped with a reason; every capability has a purpose; prints the ask for you |
| Apply | the helper's third step | on a new branch of the project: removes the old kit's files and its block in `AGENTS.md`, installs govkit, writes the capability files, moves `openspec/` to `history/openspec/`; commits nothing |
| Finish | the helper's last step, given your words | commits the branch, records the purposes and the offered follow-ups with your words, prints the report; the merge into the project's main branch is a separate yes |
| Afterwards | a follow-up filed by this change | when the fifth project has moved, the skill's folder, its tests and the requirement that describes the move are removed |
| In test-offload | a branch `move-to-govkit` | the move, for you to look at before it is merged; made once its change in flight has finished under the old kit |

### Simpler alternatives considered

- Move each project by hand, with no command: five projects, the last with 72 specs, and each move would be done differently.
- Commands inside the kit: every project would receive one-time code with each release and keep it for good.
- Leave the old specs where they are and have govkit read them: the kit would carry the old layout for ever, and you asked for consolidation where it helps.

### Risks and assumptions

- Assumes: the old kit's own list of its files is right in every project (checked: test-offload's list matches what the search found; the other four not checked)
- Assumes: every spec follows the layout seen in test-offload (not checked)
- Assumes: nothing in test-offload's own code needs the old kit to run (not checked)
- Risk: a requirement is lost in the rewrite → the check counts every old requirement as placed or dropped, and the report lists them.
- Risk: the move removes a file that was the project's own → it removes only what the old kit's list names, and it works on a branch.
- Risk: a spec in an unexpected layout → the survey names it and the move refuses that project until it is dealt with.

How it is reviewed: by a fresh reviewer, who tests each risk and assumption it states. Why: The move deletes and rewrites files in other projects and turns their specs into binding requirements; a mistake loses something the owner decided. Its design should be judged by someone other than its author.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
- release-does-not-refuse-a-second-tag-on-20261206 · `release` does not refuse a second tag on a commit that already holds one (open when the Meaning was checked)
- an-update-leaves-the-project-s-launcher-20261206 · An update leaves the project's launcher `bin/govkit` as it was, so a later release's launcher never reaches a project (open when the Meaning was checked)
- a-project-cannot-choose-its-own-models-w-20261206 · A project cannot choose its own models without editing a kit file (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: move-from-old-kit
action: plan-review
route: findings
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: 411649507
summary: The design is sound and the level is right, but seven things must be corrected first: no task moves test-offload, the old OpenSpec skills are left behind, AND and GIVEN lines of a scenario would be lost, a parked or leftover change branch stops every later update, and three smaller points in apply, check and finish.
reviewer: independent · claude-bridge/claude-fable-5-2
level: review
meaning-unchanged: yes

## Read
Commit 411649507. The packet whole: the purpose of distribution, the item move-from-old-kit, the requirements R1 to R4 of distribution, research #13, the plan with its Meaning and Tasks. Also: research #14 and the follow-up `when-the-fifth-project-has-moved-from-th-20261206` on the records branch; the plan's ledger (approval entry 1); `govkit/bin/lib/install.mjs` whole, `store.mjs`, `follow-up.mjs` (`commitFollowUp`), `plan.mjs` (the requirement and scenario parser), `paths.mjs`, `govkit/records/capability.md` and `follow-ups.md`, `govkit/rules/capabilities.md` and `independent-review.md`, `govkit/install-manifest.txt`, `govkit.yaml`, `govkit/trace.md`, `govkit/bin/check-cards.mjs` (searched), the `govkit-v*` tags. Read-only in `~/Dev`: test-offload (`distribution.txt`, `install-state.json`, `AGENTS.md`, the spec, branches, worktrees, tracked files, a search for the old kit's names), and for all five projects the old kit's list against `install-state.json` and the tracked files, the other skills, `.osgk/`, and the line shapes of every spec.

## Do the tasks carry the whole meaning and nothing more?
Each of the nine scenarios has a task that builds the step for it (survey: task 1; proposal and ask: task 2; apply: task 3; finish and report: task 4), and the files the tasks name exist (`install.mjs`, `store.mjs`, `foot.mjs`, `follow-up.mjs`, `refusal.mjs`, `paths.mjs`, the two record templates, `tests/govkit/install.test.mjs`, `.agents/skills/openspec-explore/SKILL.md`, the tags `govkit-v0.1.0` and `govkit-v0.1.1` for "the latest release"). The proofs of tasks 1 to 4 are one named test file each, of seconds. What does not hold:
- The move of test-offload itself, which the Meaning promises and five rows of "How each scenario is shown" rest on, has no task (finding 1).
- Task 3.1 adds a decision the Meaning does not hold: `roadmaps/` and `improvements/` move under `history/` whole (finding 7).
- Task 4.1 writes a follow-up in a state the kit's record form does not have (finding 5); task 2.2 shows the owner one line of a purpose they are recorded as approving (finding 6); task 3.2 states an undo that is not true while nothing is committed (finding 4).
- A cheap executor can do tasks 1, 2 and 5 as written. Tasks 3 and 4 leave three things to it, which are notes: how the test points `apply` at a scratch kit, how `finish` knows what `apply` wrote, and which of the owner's words `finish` takes.
- Task 5's proof (`check-cards` prints "no problems") passes whether or not the task was done (note). No task is kept in the planning session, so no Where line needs a reason; the test-offload task, once written, cannot be a worker's alone, since it stops for the owner.

## Are the Tests and Documentation sections sound?
Tests: sound in shape. Four tests in one file, each one behaviour through the helper's outside interface, small and in-process on scratch repositories removed at the end, failure included; they say there is no testing guide; they join the check and are retired with the skill. Each names the regression it guards. Two gaps follow from the findings: no test has a scenario with an `AND` or `GIVEN` line (finding 3), and the scratch project holds no `openspec-*` skill or leftover `change/*` branch (findings 2 and 8), so the tests as planned would pass on a move that loses a condition or leaves the project unable to update. The scratch project does have the right branch case for "in flight" (a `change/<name>` branch with a commit not on main).
Documentation: each of the three documents names its file, its reader, its kind and its point, and all three are policy, context or use, not a retelling of the code. `SKILL.md` is the one source for the steps; `trace.md` and `AGENTS.md` point to it. One point is missing from `SKILL.md`'s list: which of the owner's words `finish` is given (note). `govkit/docs/install-and-update.md` line 79 already says of the old-kit refusal that the move is "a separate step, not done by install"; it stays true and need not change.

## Are the stated risks true, and what was left out?
- "The old kit's own list of its files is right in every project": checked in all five. `distribution.txt` is the same five lines everywhere, and every one of the 153 managed files in `install-state.json` falls under it. It is wrong in two directions. Too narrow: the ten `openspec-*` skills and `.agents/skills/.openspec-target` (in every project) and `.osgk/` (adr-delivery, dagster-etl) are old-kit material outside the list, and stay (finding 2). Too wide: the list names `.openspec-kit/` whole, and dagster-etl tracks five files there that are not in its managed set (`bin/codex-current-config.mjs`, `bin/paseo-workspace-admission.mjs`, `lib/paseo-workspace-admission.mjs`, `config/isolated-agent-profiles.json`, `install-public-plan.json`), so "it removes only what the old kit's list names" does not mean "only the kit's files" there (note; dagster-etl is not in this change).
- "Every spec follows the layout seen in test-offload": false. test-offload has only `- **WHEN**` and `- **THEN**` lines (20 scenarios, 12 requirements). paseo-remote-exec, the next project, has 14 `- **AND**` lines; dagster-etl has 1438 `- **AND**`, 90 `- **GIVEN**`, scenarios with no WHEN (3254 scenarios, 3245 WHEN) and 31 `# Capability:` titles. The stated limit ("the survey names it and the move refuses") holds only if the helper treats these lines as outside the layout; task 1.2 defines the layout by WHEN and THEN alone, and the kit's own parser drops any other `- ` line silently (`govkit/bin/lib/plan.mjs`, `blockParts`) (finding 3).
- "Nothing in test-offload's own code needs the old kit to run": true as far as read. `README.md`, `laptop/wsl/provision.sh` and `parity/openspec-governance-kit-kit2.txt` name it in text and comments (and provision installs the OpenSpec CLI on the laptop for the kit repository's tests); `bin/remote-test`, `tests/remote-test.sh` and `install.sh` do not name it.
- "A requirement is lost → the check counts": the count is by requirement, which holds; a line lost inside a scenario is not counted (finding 3).
- "A project's own file removed → the list, and a branch": the branch limits it only once something is committed; until `finish`, the project's primary checkout sits on the new branch with the whole move uncommitted, and "deleting the branch undoes it" is not true (finding 4). test-offload's primary checkout is also the one other projects run `remote-test` from; its own files are untouched by the move, so that keeps working.
- Left out, and the largest: `govkit update` refuses while any local `change/*` branch exists (`openChanges` in `install.mjs`), and the kit reads every `change/<name>` branch as a plan (`inputs.mjs` line 140). The decision "a parked change keeps its branch untouched" therefore leaves a moved project that cannot be updated, and so do the old kit's leftover merged branches, which the survey does not list: test-offload has `change/remote-test-ergonomics` (0 commits ahead) and will have `change/home-laptop-admin-setup`; adr-delivery has 12, dagster-etl over 30 (finding 8).
- Left out: this change cannot be accepted until test-offload's change in flight finishes under the old kit; it has 10 tasks open and has been stopped on an escalation since 29 November (research #13). The plan says the move is "made once" it has finished but not what happens to this change meanwhile (part of finding 1).
- Research against the repository: #13 and #14 are right on what I re-read (versions, counts, no drift, the block markers, test-offload's one change in flight, the places that name the old kit). They miss two surfaces: that the `openspec-*` skills are outside the old kit's list (#13 calls them managed), and the update's refusal on `change/*` branches. Not checked by me: how `govkit status` and `next` behave in a project whose records branch holds purposes written by `finish` with no approval entry in a governance ledger.

## Can the tasks deliver the meaning and serve the purposes?
In design, yes: survey, a checked proposal, one ask, a move on a branch and a report deliver the item, and keeping the skill out of the release serves the purpose ("no cost in hand work", one kit everywhere) without leaving one-time code in every project. `govkit/install-manifest.txt` holds nothing of `.agents/`, so R1 "What a release holds" stays true. R2 "The old kit is there" stays true: `install` still refuses, and `apply` removes the old kit before it calls `install`, which then passes its `old-kit` check; test-offload's `AGENTS.md` is the old block and nothing else, which `withBlock` handles. R4 stays true: the capability files and records are written by the move, not by install. As written, though, the tasks do not deliver three things: the proof on test-offload (finding 1); "the old kit's files … are removed" in full (finding 2); and the purpose's "any project can be brought to the latest release with one command", which a moved project with a parked or leftover change branch fails (finding 8). The scenario "Unfinished wants … the owner keeps or drops it" is met only if the follow-ups are written as kept (finding 5).

## Is the plan's level right?
Yes, review. Toward depth: it deletes and rewrites files in other projects, turns specs into binding requirements, is new ground and its author judges its own design. Toward lightness: every move is on a branch the owner sees before the merge, the check counts requirements, and the first project is the smallest. Challenge is not needed: the alternatives are few and the plan weighs the credible ones. The route is findings.

## What could be improved
- The move's survey could list every place that names a path under `openspec/`, `roadmaps/` or `improvements/`, and names of the old kit in capitals · why: those links break when the folders move under `history/`, and dagster-etl uses `OSGK_…` names the search for `osgk` misses; test-offload has neither, so this change's proof would not show it · seen: a search of test-offload's tracked files found no such path; research #13 names `OSGK_LOCK_WAIT_FILE` and `docs/` links in dagster-etl · for: distribution
- `govkit update` refuses on any local `change/*` branch, also one that is merged or belongs to no plan · why: a project with an old leftover branch cannot be updated and the refusal calls it an open change · seen: `openChanges` in `govkit/bin/lib/install.mjs`; test-offload's `change/remote-test-ergonomics` is 0 commits ahead of main · for: distribution

## Findings
- [corrected] 1. No task moves test-offload, though the Meaning promises it ("test-offload is moved as the proof of this change", the row "In test-offload") and five scenario rows are confirmed by the owner on it; tasks 1 to 5 only build the helper and the guide. The task needs the owner (the proposal's ask) and waits on `home-laptop-admin-setup`, stopped since 29 November with 10 tasks open, so the plan should also say what this change does while it waits · evidence: plan.md Tasks 1-5 against "How each scenario is shown"; research #13, in-flight changes · touches: tasks · why: The owner directed that test-offload is moved at acceptance as their proof, not as a task; the Tasks part now says so, and that the change stops and tells the owner while home-laptop-admin-setup is unfinished.
- [corrected] 2. The move leaves old-kit material the old kit's list does not name: the ten `openspec-*` skills and `.agents/skills/.openspec-target` in every project (they tell an agent to run OpenSpec changes against `openspec/`, which has moved), and `.osgk/` in adr-delivery and dagster-etl. The survey does not list them either: they name neither `osgk` nor `openspec-kit`. The scenario "The old kit is replaced" is then not met, and the assumption "the old kit's own list is right" is false as checked · evidence: `distribution.txt` (five lines, the same in all five projects) against `git ls-files` in each; tasks 1.1 and 3.1 · touches: meaning (the reviewer said tasks) · why: Differs from the reviewer: the approved risk line said the move removes only what the old kit's list names, so removing the openspec skills, .openspec-target and .osgk changes the Meaning; revised and put to the owner.
- [corrected] 3. Scenario lines other than WHEN and THEN are not provided for. paseo-remote-exec has 14 `- **AND**` lines; dagster-etl has 1438, with 90 `- **GIVEN**` and scenarios with no WHEN. Task 1.2 defines the layout by WHEN and THEN only, task 3.1 writes "the kit's form", and the kit's parser drops any other `- ` line, so a condition can be lost with the requirement still counted as placed. The tasks must say what happens to such a line (carried into the WHEN or THEN it follows, or the spec refused), and the test must hold one · evidence: counts over `openspec/specs/*/spec.md` in the five projects; `blockParts` in `govkit/bin/lib/plan.mjs` · touches: tasks · why: Tasks 1.2 and 3.1 carry GIVEN into the WHEN and AND into the clause it follows, refuse any other line, and the test holds one of each.
- [corrected] 4. Between `apply` and `finish` the whole move lies uncommitted in the project's primary checkout, switched to `move-to-govkit`. Task 3.2's message "deleting the branch undoes it" is not true then (it needs a reset and a clean, which would also delete the proposal in `.govkit/`, ignored only by the uncommitted `.gitignore`), and a session lost there leaves the project half-moved, which the decision "Where the move is made" set out to avoid. Either `apply` works in a worktree of its own, or `finish` follows `apply` at once on the proposal's yes and the owner looks at the committed branch; the Meaning's "commits nothing" for apply decides which is open to the planner · evidence: tasks 3.1, 3.2 and 4.1; the decision "Where the move is made" · touches: tasks · why: Apply now works in its own worktree, leaving the project's checkout as it was, and finish follows at once on the proposal's yes; undo is worktree removal plus branch deletion.
- [corrected] 5. Task 4.1 writes each follow-up "with the owner's words as authority … status offered". The kit has no such state: with the owner's words a follow-up is `open`, without them `offered` with "none yet" (`commitFollowUp`, rule `follow-ups`). The scenario says the owner keeps or drops each want, and the ask already lists them, so a kept one is `open` with their words and a dropped one is not written (and is reported); as planned the owner is asked about each a second time · evidence: task 4.1; `govkit/bin/lib/follow-up.mjs` line 90; item scenario "Unfinished wants" · touches: tasks · why: The ask recommends keep or drop for each want; finish writes a kept one open with the owner's words and writes none for a dropped one, which the report lists.
- [corrected] 6. The ask of task 2.2 shows the first line of each purpose, and `finish` then records all five parts of each purpose with the owner's words as authority. An approval covers what it names: the ask must show each purpose whole · evidence: tasks 2.2 and 4.1; item scenario "Specs become capabilities" ("the owner approves the capabilities and their purposes") · touches: tasks · why: The ask of task 2.2 shows each purpose whole.
- [corrected] 7. Task 3.1 moves `roadmaps/` and `improvements/` whole under `history/`, live roadmaps and open proposals with them. The Meaning names only `openspec/` (the Apply row and the decision "Where history goes"), and the task itself says it extends the plan's choice. It is a decision about the meaning made in the tasks, on folders test-offload does not have, so the owner would not see it in the proof; it also changes the path a follow-up's "pointer to its old file" must give · evidence: task 3.1 last sentence; plan.md "What changes where" and "Where history goes" · touches: meaning · why: The decision Where history goes now names openspec, roadmaps and improvements; revised and put to the owner.
- [corrected] 8. A moved project with any local `change/*` branch cannot be updated: `govkit update` refuses ("a change is open") and the kit reads each such branch as a plan. The decision that a parked change "keeps its branch untouched" produces exactly that, and so do the old kit's leftover branches, which the survey neither lists nor counts (test-offload: `change/remote-test-ergonomics`, and `change/home-laptop-admin-setup` once finished). The move must list them and say what becomes of them (renamed out of `change/`, or removed with the owner's word), or the purpose's "brought to the latest release with one command" fails for every moved project · evidence: `openChanges` in `govkit/bin/lib/install.mjs`; `govkit/bin/lib/inputs.mjs` line 140; `git branch` in test-offload; the decision "A change in flight" · touches: meaning · why: A new decision renames every change branch the old kit left into old-kit/ at finish, deleting none; revised and put to the owner.
- [note] Task 5's proof, `check-cards` printing "no problems", reads none of `SKILL.md`, `trace.md` or `AGENTS.md`'s own part; the three documents are confirmed only by the delivery review reading them · evidence: no mention of them in `govkit/bin/check-cards.mjs` or `framework.mjs`
- [note] Task 3 does not say how the test points `apply` at the scratch kit repository (`install` takes the kit from its `cwd`), task 4.1 not how `finish` knows "what `apply` wrote", nor which of the owner's words it takes (the yes to the proposal's ask is the one that covers purposes and follow-ups) · evidence: tasks 3.1, 3.3, 4.1; `install({project, version, cwd})`
- [note] The old kit's list names `.openspec-kit/` whole; dagster-etl tracks five files there outside its managed set, which the move would remove as the kit's. Not in this change; the survey could name tracked files under the list that the install record does not hold · evidence: `install-state.json` managed files against `git ls-files` in dagster-etl
- [note] The survey counts as in flight any `change/*` branch with a commit not on the default branch; adr-production's `change/glossary-file-name-matching` is one commit ahead by an upgrade merge only and would have to be parked by the owner · evidence: research #13, in-flight changes
- [note] The capability files the move writes need a plan mark or none after each requirement; task 3.1 leaves it to "the kit's form" (the parser accepts a block with no mark) · evidence: `govkit/records/capability.md`; `blockParts` in `plan.mjs`

---

entry: 3
kind: approval
record: plan-ledger
plan: move-from-old-kit
action: planning
route: plan written
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: A, a, why not put them in history ? / Ok use old-kit
base: 0c3c82922
summary: A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
approved: revised meaning
re-check: fresh reviewer
checked: 2026-12-06T06:15:28.246Z
recorded: 2026-12-06T13:03:25.775Z

## Approved
The Meaning part of plans/move-from-old-kit/plan.md as checked (fingerprint 9312c172e757).
## Shown to the owner
### How it will be built

- A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
- The survey lists what the project holds of the old kit: its files, its specs, its history, any change in flight, any unfinished wants, and every place that names the old kit.
- The agent then writes a proposal: which capability each requirement goes to, a purpose for each capability, what looks out of date, and what is offered as a follow-up. You approve it in one ask.
- The move is made on a branch of the project: the old kit is removed, govkit is installed, the specs become capability files, and the old `openspec`, `roadmaps` and `improvements` folders are kept whole under `history/`.
- Nothing reaches the project's main branch until you have seen the result and said yes.
- test-offload is moved as the proof of this change: you see its survey, its proposal and its result when you are asked to accept.
- The move is one skill, kept in this repository only: a guide for the agent and a helper script beside it in the same folder. No release holds it, so no project receives it, and the folder is removed once the last project has moved.
- Left out: the other four projects (each is its own move afterwards), and any change to a project's own code that names the old kit: those places are listed, not edited.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The skill | one folder in this repository's `.agents/skills/`, outside what a release holds | the guide: the steps for the agent, with the judgment each needs; and its helper script, run from here against a project folder, with four steps: survey, check, apply, finish |
| Survey | the helper's first step | lists the old kit's version and files, the specs with their requirements, the history, changes in flight on any branch, open proposals and unfinished roadmap items, and the places that name the old kit; writes nothing |
| The proposal | one file the agent writes in the project's ignored working folder | for each old requirement: the capability it goes to, or that it is dropped and why; for each capability, its purpose; the wants to offer |
| Check | the helper's second step | every old requirement is placed once or dropped with a reason; every capability has a purpose; prints the ask for you |
| Apply | the helper's third step | on a new branch of the project: removes the old kit's files (those its own list names, and what its install added that the list leaves out: the `openspec-*` skills, `.agents/skills/.openspec-target` and `.osgk/`) and its block in `AGENTS.md`, installs govkit, writes the capability files, moves `openspec/`, `roadmaps/` and `improvements/` under `history/`; commits nothing |
| Finish | the helper's last step, given your words | commits the branch, records the purposes and the follow-ups you kept with your words, renames every `change/` branch the old kit left to `old-kit/<name>`, prints the report; the merge into the project's main branch is a separate yes |
| Afterwards | a follow-up filed by this change | when the fifth project has moved, the skill's folder, its tests and the requirement that describes the move are removed |
| In test-offload | a branch `move-to-govkit` | the move, for you to look at before it is merged; made once its change in flight has finished under the old kit |

### Simpler alternatives considered

- Move each project by hand, with no command: five projects, the last with 72 specs, and each move would be done differently.
- Commands inside the kit: every project would receive one-time code with each release and keep it for good.
- Leave the old specs where they are and have govkit read them: the kit would carry the old layout for ever, and you asked for consolidation where it helps.

### Risks and assumptions

- Assumes: what the old kit installed is its own list plus what its install added that the list leaves out: the ten `openspec-*` skills and `.agents/skills/.openspec-target` in every project, and `.osgk/` in two; the move removes these too, each named in your ask (checked: the plan review compared the list with the tracked files of all five projects)
- Assumes: every spec follows the layout seen in test-offload, apart from AND and GIVEN lines in a scenario, which the move folds into its WHEN or THEN so that no condition is lost (checked: the plan review counted them in all five projects)
- Assumes: nothing in test-offload's own code needs the old kit to run (not checked)
- Risk: a requirement is lost in the rewrite → the check counts every old requirement as placed or dropped, and the report lists them.
- Risk: the move removes a file that was the project's own → it removes only what the old kit's list names and the extras above, each named in your ask, and it works on a branch.
- Risk: a spec in an unexpected layout → the survey names it and the move refuses that project until it is dealt with.

How it is reviewed: by a fresh reviewer, who tests each risk and assumption it states. Why: The move deletes and rewrites files in other projects and turns their specs into binding requirements; a mistake loses something the owner decided. Its design should be judged by someone other than its author.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
Revised after the plan review's findings 2, 7 and 8 (plan ledger entry 2):
- Finding 2: the Apply row, the first assumption (now a checked fact) and the risk on removing the project's own files: the move also removes what the old kit's install added that its list leaves out (the `openspec-*` skills, `.agents/skills/.openspec-target`, `.osgk/`), each named in the owner's ask.
- Finding 7: the decision "Where history goes", the Apply row and a summary bullet: `roadmaps/` and `improvements/` move under `history/` with `openspec/`.
- Finding 8: a new decision "The old kit's `change/` branches" and the Finish row: every `change/` branch the old kit left is renamed to `old-kit/<name>` at finish; the decision "A change in flight" now says a parked change keeps its work unchanged.
- Finding 3: the second assumption now names the AND and GIVEN lines found in other projects' specs, which the move folds into WHEN or THEN.
- The Finish row says "the follow-ups you kept" (finding 5, a task correction, made the wording exact).

## Follow-ups read
- release-does-not-refuse-a-second-tag-on-20261206 · `release` does not refuse a second tag on a commit that already holds one (open when the Meaning was checked)
- an-update-leaves-the-project-s-launcher-20261206 · An update leaves the project's launcher `bin/govkit` as it was, so a later release's launcher never reaches a project (open when the Meaning was checked)
- a-project-cannot-choose-its-own-models-w-20261206 · A project cannot choose its own models without editing a kit file (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: move-from-old-kit
action: plan-review
route: findings
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: 284f56125
summary: The eight corrections hold, but three things are still wrong: the plan calls `.osgk/` something the old kit's install added when it is the project's own settings, the capability files lost their requirement numbers so the kit would read none, and finish refuses on a worktree-held branch only after apply has run.
reviewer: independent · claude-bridge/claude-fable-5-2
level: review
meaning-unchanged: yes

## Read
Commit 284f56125. The packet whole (both parts): the earlier findings with their settlements, the Meaning diff, the diff of the plan since 411649507, the purpose of distribution, the item, requirements R1 to R4, research #13 (its lines on project-owned places and the per-project table). Also: the plan at HEAD, the plan's ledger (entries 1 to 3), `govkit/bin/lib/install.mjs` whole, `store.mjs`, `paths.mjs`, `follow-up.mjs` (`commitFollowUp`, `checkTarget`), `plan.mjs` (`REQ_HEAD`, `blockParts`), `git-store.mjs` (`commitFiles`), `inputs.mjs` (`openPlans`), `govkit/records/capability.md`, `govkit/install-manifest.txt`, the two standards. Read-only in `~/Dev`, for the five projects: `distribution.txt`, branches, worktrees, hooks, tracked skills and `.osgk/` with its history and the places that read it. One scratch check in `/tmp` (removed): `git branch -m` on a branch checked out in another worktree.

## Do the tasks carry the whole meaning and nothing more?
Checked each correction against the task text and the code it rests on.
- Correction 1 (test-offload at acceptance): the Tasks part says so, says it waits on `home-laptop-admin-setup` and that the change stops and tells the owner. Holds.
- Correction 2 (extras): survey lists them (1.1), the ask names them (2.2), apply removes them (3.1), the report lists them (4.2). The tasks carry the Meaning as written; the Meaning is wrong about `.osgk/` (finding 1).
- Correction 3 (AND and GIVEN): 1.2 defines the carrying and the refusal, 3.1 refers to it, the survey and apply tests hold one of each. `blockParts` accepts several WHEN or THEN lines, so either way of carrying is readable. Holds.
- Correction 4 (apply in a worktree): `install` works in a worktree (its top is its own top folder, its common git folder differs from the kit's), passes its old-kit check once `.openspec-kit` and `osgk` are removed, and both are in the old kit's list in all five projects. `--kit` covers the earlier note on the scratch kit. 3.2's undo (remove the worktree, delete the branch) is true while nothing is committed. Holds. No project has git hooks or a hooks path, so finish's commit is not stopped.
- Correction 5 (follow-ups): `commitFollowUp` writes `open` with the owner's words, as 4.1 now says. Holds. It needs a target that has a purpose on the records branch, or `new`, so the purposes are committed first; left to the executor (note).
- Correction 6 (purposes whole): 2.1, 2.2 and the check test say whole. Holds.
- Correction 7 (history): Meaning, 2.1 (pointer to the place under `history/`) and 3.1 agree. Holds.
- Correction 8 (rename): survey lists every `change/*` branch and worktrees holding one, the ask names them, finish renames, the finish test reads the branches. The kit reads only local `refs/heads/change/` (`openChanges`, `openPlans`), so the rename is enough. One fault: the refusal for a branch held in a worktree comes at finish, after apply (finding 3).
- New fault from the corrections: task 3.1 no longer says the requirements are numbered (finding 2).
- Proofs of tasks 1 to 4 are still the one test file, of seconds; task 5's proof now says the delivery review confirms the documents. Every task is a worker's; no Where line keeps one here.

## Are the Tests and Documentation sections sound?
Tests: the four bullets now hold what the corrections added: the scratch project has an `openspec-*` skill, `.openspec-target`, `.osgk/`, an AND and a GIVEN line, a merged and an unmerged `change/` branch; the check test covers the ask showing purposes whole, extras and renames; the apply test covers the project's own checkout left unchanged and every scenario line kept; the finish test covers the renames and the worktree's removal. Still one file, in-process on scratch repositories, removed at the end. Two gaps: no test reads a written capability file with the kit's own reader (`parseRequirements`), so finding 2 would pass the tests; and finish's refusals are in no planned test, which the standard leaves to the executor (error paths) and is acceptable. Finding 1, if corrected, changes what the scratch `.osgk/` asserts.
Documentation: unchanged since entry 2, apart from `SKILL.md`'s point, which now has apply and finish at once on the one yes, the owner looking at the committed branch, and how to undo; file, reader and point are right.

## Are the stated risks true, and what was left out?
- "What the old kit installed is its own list plus what its install added … `.osgk/` in two (checked: the plan review …)": true for the ten `openspec-*` skills and `.openspec-target` (present in all five, in no project's own history of skills). False for `.osgk/`. The earlier review called it old-kit material outside the list, not something the install added. Research #13, which the plan relies on, lists `.osgk/` (`model-roles.yaml`, `integration-check.yaml`) among the project-owned places. In adr-delivery it is the project's model roles, written by the project's own commits; in dagster-etl it is the project's declared check before a merge (`command: [uv, run, release, --completion-check]`), which its `AGENTS.md`, `docs/testing.md`, `docs/development-workflow.md` and a test name. So the risk line "the move removes a file that was the project's own → only the list and the extras" does not hold: one extra is the project's own file (finding 1). The damage is limited (named in the ask, on a branch, kept in git) and test-offload has none, so the proof is not affected.
- "Every spec follows the layout … apart from AND and GIVEN": true as counted in entry 2; tasks 1.2 and 3.1 carry it and refuse the rest.
- "Nothing in test-offload's own code needs the old kit": unchanged since entry 2.
- The three risk lines: the first and third unchanged since entry 2 and now backed by the scenario-line test; the second, see above.
- The new decision on `change/` branches: its reason is true (`openChanges` refuses on any local `change/` branch). `git branch -m` renames a branch that another worktree has checked out and that worktree follows (tried in a scratch repository), so nothing is lost by a rename.
- Left out: the rename and the records are made at finish, before the owner has looked and before the merge. If the owner then rejects the move, undoing it is more than "deleting a branch" (the decision "Where the move is made"): the branches must be renamed back, or the old kit, still live on the default branch, no longer finds a parked change, and the purposes and follow-ups stay on the records branch (note). test-offload's `change/home-laptop-admin-setup` sits in a Paseo worktree today; if the old kit leaves that worktree when the change is archived, finish refuses on the proof run (finding 3).

## Can the tasks deliver the meaning and serve the purposes?
Yes, once the three findings are corrected. The changed Meaning still delivers the item: "The old kit is replaced" is now met in full for the skills, "History is kept" covers roadmaps and proposals, "Unfinished wants" has the owner keep or drop each in the one ask, and the rename makes the purpose's "brought to the latest release with one command" true for a moved project. R1 to R4 of distribution stay true: nothing of `.agents/` is in the release, `install` still refuses over the old kit and is called only after its removal, R3's refusal on an open change is unchanged and no longer met by leftovers. Against the item's "nothing the owner decided in the old one is lost", removing `.osgk/` unseen as a kit file is the one place the Meaning falls short (finding 1); and capability files without numbers would leave `govkit status` showing capabilities with no requirements, against the item's "You will see" (finding 2).

## Is the plan's level right?
unchanged since entry 2: review is right. The corrections add a rename of branches and a wider removal in other projects, which weigh toward depth, and a worktree that leaves the project's checkout alone, which weighs toward lightness. The route is findings.

## What could be improved
none

## Findings
- [corrected] 1. The Meaning says `.osgk/` is something the old kit's install added (the Apply row, the first assumption, marked checked by the plan review, and the risk line), and the move removes it as an extra. It is the project's own settings for the old kit: adr-delivery's model roles and dagster-etl's declared check before a merge, both written by the projects' own commits, and research #13 lists `.osgk/` among the project-owned places. The earlier review said old-kit material outside the list, not install-added. The Meaning should say what it is, and the owner should choose what becomes of it knowing that (removed as now, or kept under `history/` like the other old material, with the proposal carrying what still applies, such as dagster-etl's check, into `govkit.yaml`); tasks 1.1, 2.2 and 3.1 and the scratch project then follow. test-offload has no `.osgk/` · evidence: plan.md Apply row and "Risks and assumptions"; research #13 ("Project-owned places"); `git log -- .osgk` and `.osgk/*.yaml` in adr-delivery and dagster-etl; dagster-etl `AGENTS.md` line 156 · touches: meaning · why: Meaning revised: .osgk is kept under history and what still applies is proposed for govkit.yaml; put to the owner.
- [corrected] 2. Task 3.1 lost "numbered R1 onwards" in the correction: it now writes each requirement "in the kit's form … with no plan mark" and says nothing of the number. The kit reads a requirement only from a heading that ends `(R<n>)` (`REQ_HEAD`), so a file written without numbers reads as holding no requirement, with no error, and no planned test would fail. Restore the numbering in 3.1 and have the apply test read each written file with the kit's own reader (`parseRequirements`) and compare the requirements and scenario lines · evidence: the diff of task 3.1; `govkit/bin/lib/plan.mjs` line 115; the Tests bullet for apply · touches: tasks · why: Task 3.1 numbers requirements R1 onwards and the apply test reads each file with parseRequirements.
- [corrected] 3. Task 4.1 refuses at finish when a `change/` branch is checked out in a worktree. Finish runs right after apply on the one yes, so the refusal leaves the move applied and uncommitted; and since the survey lists worktrees holding such a branch, removing that worktree changes the survey, finish refuses again on the fingerprint, and the move must be undone and applied afresh. adr-delivery has two such worktrees, dagster-etl one, test-offload one today. Either `check` refuses on it, before anything is written, or the rename is made regardless (`git branch -m` renames a branch held by another worktree, and that worktree follows) with the worktree named in the ask · evidence: tasks 1.1, 3.1 and 4.1; `git worktree list` in the five projects; a scratch run of `git branch -m` · touches: tasks · why: The check now refuses a change branch held by a worktree, before anything is written; finish no longer refuses on it.
- [note] After finish, undoing a move the owner rejects needs the worktree and branch removed, the `old-kit/` branches renamed back and the purposes and follow-ups on the records branch dealt with; task 4.2 says only "how to undo the move", and the decision "Where the move is made" still says throwing it away is deleting a branch · evidence: tasks 4.1 and 4.2; plan.md "Where the move is made"
- [note] The survey names apart the tracked files under the old kit's listed paths that its install record does not hold (dagster-etl has five), and apply removes them, but the ask of task 2.2 does not show them · evidence: tasks 1.1, 2.2 and 3.1
- [note] `commitFollowUp` refuses a target with no purpose on the records branch, so finish commits the purposes before the follow-ups, or files a want for `new`; task 4.1 does not give the order or the target · evidence: `checkTarget` in `govkit/bin/lib/follow-up.mjs`

---

entry: 5
kind: approval
record: plan-ledger
plan: move-from-old-kit
action: planning
route: plan written
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: 2A
base: 6620c75b9
summary: A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
approved: revised meaning
re-check: in context: one folder, .osgk, is kept under history instead of removed, and what still applies of it is proposed for govkit.yaml in the same ask; nothing else in the Meaning moves
checked: 2026-12-06T13:07:36.469Z
recorded: 2026-12-06T13:14:49.729Z

## Approved
The Meaning part of plans/move-from-old-kit/plan.md as checked (fingerprint e4acd6cb6ff7).
## Shown to the owner
### How it will be built

- A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
- The survey lists what the project holds of the old kit: its files, its specs, its history, any change in flight, any unfinished wants, and every place that names the old kit.
- The agent then writes a proposal: which capability each requirement goes to, a purpose for each capability, what looks out of date, and what is offered as a follow-up. You approve it in one ask.
- The move is made on a branch of the project: the old kit is removed, govkit is installed, the specs become capability files, and the old `openspec`, `roadmaps` and `improvements` folders and the project's old-kit settings `.osgk/` are kept whole under `history/`.
- Nothing reaches the project's main branch until you have seen the result and said yes.
- test-offload is moved as the proof of this change: you see its survey, its proposal and its result when you are asked to accept.
- The move is one skill, kept in this repository only: a guide for the agent and a helper script beside it in the same folder. No release holds it, so no project receives it, and the folder is removed once the last project has moved.
- Left out: the other four projects (each is its own move afterwards), and any change to a project's own code that names the old kit: those places are listed, not edited.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The skill | one folder in this repository's `.agents/skills/`, outside what a release holds | the guide: the steps for the agent, with the judgment each needs; and its helper script, run from here against a project folder, with four steps: survey, check, apply, finish |
| Survey | the helper's first step | lists the old kit's version and files, the specs with their requirements, the history, changes in flight on any branch, open proposals and unfinished roadmap items, and the places that name the old kit; writes nothing |
| The proposal | one file the agent writes in the project's ignored working folder | for each old requirement: the capability it goes to, or that it is dropped and why; for each capability, its purpose; the wants to offer |
| Check | the helper's second step | every old requirement is placed once or dropped with a reason; every capability has a purpose; prints the ask for you |
| Apply | the helper's third step | on a new branch of the project: removes the old kit's files (those its own list names, and what its install added that the list leaves out: the `openspec-*` skills and `.agents/skills/.openspec-target`) and its block in `AGENTS.md`, installs govkit, carries into `govkit.yaml` what you approve of the project's old settings (such as its check before a merge), writes the capability files, moves `openspec/`, `roadmaps/`, `improvements/` and `.osgk/` under `history/`; commits nothing |
| Finish | the helper's last step, given your words | commits the branch, records the purposes and the follow-ups you kept with your words, renames every `change/` branch the old kit left to `old-kit/<name>`, prints the report; the merge into the project's main branch is a separate yes |
| Afterwards | a follow-up filed by this change | when the fifth project has moved, the skill's folder, its tests and the requirement that describes the move are removed |
| In test-offload | a branch `move-to-govkit` | the move, for you to look at before it is merged; made once its change in flight has finished under the old kit |

### Simpler alternatives considered

- Move each project by hand, with no command: five projects, the last with 72 specs, and each move would be done differently.
- Commands inside the kit: every project would receive one-time code with each release and keep it for good.
- Leave the old specs where they are and have govkit read them: the kit would carry the old layout for ever, and you asked for consolidation where it helps.

### Risks and assumptions

- Assumes: what the old kit installed is its own list plus what its install added that the list leaves out: the ten `openspec-*` skills and `.agents/skills/.openspec-target` in every project; `.osgk/`, in two projects, is the project's own settings and is kept under `history/` (checked: the plan reviews compared the list with the tracked files of all five projects and read the history of `.osgk/`)
- Assumes: every spec follows the layout seen in test-offload, apart from AND and GIVEN lines in a scenario, which the move folds into its WHEN or THEN so that no condition is lost (checked: the plan review counted them in all five projects)
- Assumes: nothing in test-offload's own code needs the old kit to run (not checked)
- Risk: a requirement is lost in the rewrite → the check counts every old requirement as placed or dropped, and the report lists them.
- Risk: the move removes a file that was the project's own → it removes only what the old kit's list names and the extras above, each named in your ask, and it works on a branch.
- Risk: a spec in an unexpected layout → the survey names it and the move refuses that project until it is dealt with.

How it is reviewed: by a fresh reviewer, who tests each risk and assumption it states. Why: The move deletes and rewrites files in other projects and turns their specs into binding requirements; a mistake loses something the owner decided. Its design should be judged by someone other than its author.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
Revised after the plan review's finding 1 (plan ledger entry 4): `.osgk/` is the project's own old-kit settings, not something the old kit installed. The Apply row, the summary bullet on history, the decision "Where history goes" and the first assumption now keep it under `history/` and carry what still applies into `govkit.yaml` with the owner's yes, instead of removing it. The decision "Where the move is made" now says what undoing a finished move takes (the review's first note).

## Follow-ups read
- release-does-not-refuse-a-second-tag-on-20261206 · `release` does not refuse a second tag on a commit that already holds one (open when the Meaning was checked)
- an-update-leaves-the-project-s-launcher-20261206 · An update leaves the project's launcher `bin/govkit` as it was, so a later release's launcher never reaches a project (open when the Meaning was checked)
- a-project-cannot-choose-its-own-models-w-20261206 · A project cannot choose its own models without editing a kit file (open when the Meaning was checked)

---

entry: 6
kind: plan-review
record: plan-ledger
plan: move-from-old-kit
action: plan-review
route: passed
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: f024ec231
summary: The .osgk revision and the two task corrections hold together; no open finding, one note.
reviewer: same context · claude-opus-5-5
level: review
meaning-unchanged: yes


## What was corrected
- Plan review entry 4, finding 1 (meaning, approved by the owner, "2A"): `.osgk/` is kept under `history/` instead of removed, and what still applies is proposed for `govkit.yaml` in the ask; the summary bullet, the Apply row, the decision "Where history goes", the first assumption and tasks 1.1, 2.1, 2.2 and 3.1 and the Tests bullets for survey and apply follow.
- Finding 2 (tasks): task 3.1 numbers requirements R1 onwards; the apply test reads each file with `parseRequirements`.
- Finding 3 (tasks): the check refuses a `change/` branch held by a worktree before anything is written; finish no longer refuses on it.
- The three notes: the decision "Where the move is made" and task 4.2 say what undoing a finished move takes; the ask of task 2.2 shows tracked files under the listed paths that the install record does not hold; task 4.1 commits purposes before follow-ups and names the follow-up's target.

## Checked against
Plan review entry 4 and its findings; the plan at commit a4b9f6543, read whole: the summary, What changes where, Decisions, Risks and assumptions, Tests, and tasks 1 to 4, for every mention of `.osgk/`, the extras, the numbering, the worktree refusal and the undo.

## Findings
- [note] The decision "Unfinished wants" still says a follow-up points to the want's "old file", while task 2.1 points to its place under `history/`; the task is the exact form, and the executor follows it · evidence: plan.md "Unfinished wants" and task 2.1

---

entry: 7
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: d1fc20209
summary: The survey step of the move helper, its test and its place in the check
task: 1
outcome: done
worker: tasks-20261206131517 · claude-bridge/claude-sonnet-5-5

## Done
- `.agents/skills/move-from-old-kit/move.mjs` (new): `survey <project>` refuses a folder that is not a checkout top or has no `.openspec-kit/`, and prints, writing nothing: the old kit's version, the files its list names (expanded over tracked files) with tracked files its install record does not hold named apart, the extras, the `.osgk/` files with what each sets, the old block in `AGENTS.md`, each spec with each requirement by key (`<spec>/<title>`) and its scenario count, the archives, changes in flight (folders and `change/` branches ahead of the default), every `change/` branch with any worktree holding it, live roadmaps and open proposals, and every other tracked file naming `osgk` or `openspec-kit` with its lines.
- Same file: `readSpec` reads `## Purpose`, `### Requirement:`, `#### Scenario:` with bold WHEN/THEN/AND/GIVEN; GIVEN goes into the WHEN, AND into the WHEN or THEN it follows (prefixed `given ` and `and `); any other scenario line, an AND before anything, or a scenario with no WHEN or no THEN is named as one the move cannot rewrite, and `check`, `apply` and `finish` refuse the project (`unreadable-spec`).
- `tests/govkit/move-from-old-kit.test.mjs` (new): the inline scratch old-kit project helper (reused by tasks 2 to 4), the survey test (project files, branches, worktrees, refs and `git status` compared before and after; a second test for the unreadable spec) and a runner guard in `after` that fails naming any scratch entry left in the temp folder; every scratch folder and worktree is removed, failure included.
- `govkit.yaml`: the check lists the test file. `govkit/install-manifest.txt`: checked, unchanged; nothing of `.agents/` is in it.
- Also ran `survey` on test-offload (read-only): it lists 154 old-kit files, 11 extras, the block at lines 1 to 178, 12 requirements, its one change in flight held by a worktree, and 3 files naming the old kit.

## Proof observed
`node --test tests/govkit/move-from-old-kit.test.mjs`: 9 tests in 4 suites plus the command-line test, pass 9, fail 0, and no scratch entry left in the temp folder (the file's own guard asserts it); passed

## Differs from the task
- A scenario part written as `given …` / `and …` in the WHEN/THEN lists (task 1.2 does not give the wording of the carried lines).
- The unit of a roadmap or proposal is the folder holding `roadmap.md` / `improvement.md`, else a loose `.md` file (the task says "each live roadmap and open proposal" without the unit).
- The install record's own `install-state.json` is not named as "not held by the record" (it is the record), though it is removed with the list.

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: d1fc20209
summary: The proposal form, `check`, and the owner's one ask
task: 2
outcome: done
worker: tasks-20261206131517 · claude-bridge/claude-sonnet-5-5

## Done
- `move.mjs`: `parseProposal` reads the hand-written `<project>/.govkit/move/proposal.md` (sections Capabilities with the five purpose parts, Requirements, Out of date, Wants, Changes in flight, Settings; form shown in SKILL.md).
- `check <project>` runs the survey again and refuses (`check-refused`), naming each problem: a requirement placed twice, nowhere, or dropped with no reason; a capability with a purpose part missing, a name the kit does not accept, no requirement placed in it, or a clash with an existing `capabilities/<name>.md`; a placement to an undefined capability; an out-of-date recommendation that disagrees with the placement; a live roadmap or open proposal not accounted for; a change in flight neither parked (with the owner's words) nor finished (a change still shown in flight cannot be finished); a `change/` branch checked out in a worktree (names it, to be removed first, branch kept); an `old-kit/<name>` branch that already exists; a settings check that `.osgk/integration-check.yaml` does not set; a spec the survey could not read. With none it prints the one ask in plain words with every part the task lists, including the tracked files the install record does not hold and a closing "Say yes to …" line.
- `tests/govkit/move-from-old-kit.test.mjs`: the check tests: one passing proposal that merges the two overlapping specs into one capability, splits the second spec's requirements, corrects one requirement and drops one as out of date, and 15 small failing proposals plus the worktree and no-proposal cases, each asserted by the message naming what is wrong.

## Proof observed
`node --test tests/govkit/move-from-old-kit.test.mjs`: 9 tests in 4 suites plus the command-line test, pass 9, fail 0, and no scratch entry left in the temp folder (the file's own guard asserts it); passed

## Differs from the task
- The check also refuses a few things the task does not list, each a falsehood in the proposal: a capability with no requirement, a name already used by the project's `capabilities/<name>.md`, a `history/` folder already in the project, an `old-kit/` branch that already exists, a settings check the project's `.osgk/` does not set, and an out-of-date recommendation that contradicts the placement. The plan's note on the ask not showing the unrecorded tracked files is met (the ask lists them).
- A want may appear on several lines (one for each unfinished item in a roadmap); the pointer under `history/` is computed from the survey, not written by hand.

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: d1fc20209
summary: `apply`: the move on its own branch in its own worktree
task: 3
outcome: done
worker: tasks-20261206131517 · claude-bridge/claude-sonnet-5-5

## Done
- `move.mjs`: `apply <project> [--kit <repo>]` refuses, changing nothing, when the check would refuse, the project's tree has changes other than under `.govkit/`, `move-to-govkit` or its worktree exists, or the checkout is not on the default branch. Otherwise it makes `move-to-govkit` from the default branch in `<project>/.govkit/worktrees/move-to-govkit`, and there: removes the old kit's listed files, the extras and the old `AGENTS.md` block (the rest of the file exactly, the blank line after a block at the top is dropped so govkit's block goes first); runs the kit's `install` from the kit repository's latest release; writes the carried check into `govkit.yaml`; writes `capabilities/<name>.md` with requirements numbered R1 onwards, every scenario once, a corrected sentence where recommended, a dropped requirement nowhere, no plan mark; and moves `openspec/`, `roadmaps/`, `improvements/` and `.osgk/` unchanged under `history/`. It commits nothing, lists what it wrote, removed and moved, and leaves `.govkit/move/state.json` (a fingerprint of the proposal and the survey, plus what it did) for `finish`.
- If a step fails after the worktree is made, it says what was done and prints the two commands that undo it; the project's own checkout and default branch are never touched.
- `tests/govkit/move-from-old-kit.test.mjs`: the apply tests: the full apply against a tagged scratch copy of this checkout's `govkit/` (project tree, branch and tip unchanged; old files, extras and block gone; own text and own files unchanged; govkit installed; check in `govkit.yaml`; history byte for byte; each capability file read with `parseRequirements` giving back the placed requirements and their scenario lines), plus one assertion each for a dirty tree, an existing branch, a failing proposal, a change not parked, and a failed step (a bad kit repository) with its undo commands, after which the move applies again.

## Proof observed
`node --test tests/govkit/move-from-old-kit.test.mjs`: 9 tests in 4 suites plus the command-line test, pass 9, fail 0, and no scratch entry left in the temp folder (the file's own guard asserts it); passed

## Differs from the task
- `apply` also refuses when the project's checkout is not on its default branch (the survey reads that checkout, so a different branch would move something other than the default branch).
- The fingerprint file `.govkit/move/state.json` is the way `finish` knows what `apply` wrote (the plan note on 4.1).
- Task 3's test points `apply` at the scratch kit with `--kit` (a function option), as the plan note asked to be decided.

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: d1fc20209
summary: `finish` and the report
task: 4
outcome: done
worker: tasks-20261206131517 · claude-bridge/claude-sonnet-5-5

## Done
- `move.mjs`: `finish <project> --owner "<words>"` refuses without the owner's words, with no worktree `move-to-govkit`, or when the proposal or the survey changed since `apply`. Otherwise it commits everything in the worktree on `move-to-govkit` with the owner's words in the message; on the project's records branch commits first one purpose file for each capability (five parts, header at the foot, owner's words as authority), then, with `commitFollowUp` from `follow-up.mjs`, one `open` follow-up for each kept want and each parked change (naming `old-kit/<name>`), none for a dropped want; renames every `change/<name>` to `old-kit/<name>`; removes the worktree, keeping the branch; and leaves the default branch where it was. It prints the report: what was moved (each old spec to its capability, with counts), kept as history, removed, dropped with reasons, the branches renamed, what is left for the owner and how to undo the move before the merge (delete the branch, rename the `old-kit/` branches back, drop the recorded purposes and follow-ups).
- `tests/govkit/move-from-old-kit.test.mjs`: the finish test (after task 3's apply): the branch has one commit with the owner's words and the default branch did not move; the worktree is gone and the branch kept; branches renamed with their commits unchanged; the purposes and the four follow-ups on the records branch, none for the dropped want; `version` run in the moved branch (a temporary worktree) shows the release and a match; the report read; refusals for no words, no worktree, a changed proposal and a changed survey.

## Proof observed
`node --test tests/govkit/move-from-old-kit.test.mjs`: 9 tests in 4 suites plus the command-line test, pass 9, fail 0, and no scratch entry left in the temp folder (the file's own guard asserts it); passed

## Differs from the task
- The worktree and unreadable-spec checks run before the check of the proposal, so a repeated `finish` says `no-worktree` rather than a check problem (the renamed branches would otherwise make the proposal's parked changes look absent).
- The owner's words taken are those given to `finish`, the yes to the ask `check` printed, used for the commit, the purposes and the follow-ups (the plan note on 4.1).

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: d1fc20209
summary: The guide, the trace row and the AGENTS.md lines
task: 5
outcome: done
worker: tasks-20261206131517 · claude-bridge/claude-sonnet-5-5

## Done
- `.agents/skills/move-from-old-kit/SKILL.md` (new; reader: the agent that moves a project and the owner who reads what it will do; kind: documentation for users): header with `name` and `description`; the order of the steps (survey, proposal, check, the owner's one ask, apply and finish at once on that yes, the owner looks at the committed branch, the merge as a separate yes); the judgment each step needs (grouping by the rule `capabilities`, purposes, what looks out of date, which wants are unfinished, changes in flight, settings); where the proposal file sits and its form; what the helper writes; the refusals and what to do about each; how to undo a move; that it is run from this repository, is in no release and goes after the fifth project. Each command, option and refusal code it names was checked against `move.mjs` as built.
- `govkit/trace.md`: a `move-from-old-kit` section with one row for "A project on the old kit can be moved to govkit", naming the skill and that it is outside the release.
- `AGENTS.md` (this repository's own part): a "What is where" bullet naming the skill's folder, that no release holds it, and that it and its tests go once the fifth project has moved.

## Proof observed
`node govkit/bin/check-cards.mjs` printed "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems"; passed. The three documents are not read by that check: confirmation is the delivery review reading them.

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 12
kind: delivery-review
record: plan-ledger
plan: move-from-old-kit
action: delivery-review
route: findings
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: 73d50266f
summary: The move helper, its tests and the guide are delivered as planned and every proof passed; one finding: the trace row for the new requirement sits under a heading of its own instead of under distribution.
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 5 s
    # Subtest: the command line prints the survey and refuses a folder that is not an old-kit project
    ok 5 - the command line prints the survey and refuses a folder that is not an old-kit project
      ---
      duration_ms: 311.226103
      type: 'test'
      ...
    1..5
    # tests 9
    # suites 4
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4950.092764
- task 2 · `node --test tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 5.2 s
    # Subtest: the command line prints the survey and refuses a folder that is not an old-kit project
    ok 5 - the command line prints the survey and refuses a folder that is not an old-kit project
      ---
      duration_ms: 332.629503
      type: 'test'
      ...
    1..5
    # tests 9
    # suites 4
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5132.836588
- task 3 · `node --test tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 5.3 s
    # Subtest: the command line prints the survey and refuses a folder that is not an old-kit project
    ok 5 - the command line prints the survey and refuses a folder that is not an old-kit project
      ---
      duration_ms: 318.647985
      type: 'test'
      ...
    1..5
    # tests 9
    # suites 4
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5240.35935
- task 4 · `node --test tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 5 s
    # Subtest: the command line prints the survey and refuses a folder that is not an old-kit project
    ok 5 - the command line prints the survey and refuses a folder that is not an old-kit project
      ---
      duration_ms: 314.889883
      type: 'test'
      ...
    1..5
    # tests 9
    # suites 4
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4907.870167
- task 5 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.1 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems

## Mechanical check
- Size: 6 files changed, +1022 -1 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: govkit/install-manifest.txt
- Evidence that differs from the task: task 1 (entry 7): - A scenario part written as `given …` / `and …` in the WHEN/THEN lists (task 1.2 does not give the wording of the carried lines). - The unit of a roadmap or proposal is the folder holding `roadmap.md` / `improvement.md`, else a loose `.md` file (the task says "each live roadmap and open proposal" without the unit). - The install record's own `install-state.json` is not named as "not held by the record" (it is the record), though it is removed with the list., task 2 (entry 8): - The check also refuses a few things the task does not list, each a falsehood in the proposal: a capability with no requirement, a name already used by the project's `capabilities/<name>.md`, a `history/` folder already in the project, an `old-kit/` branch that already exists, a settings check the project's `.osgk/` does not set, and an out-of-date recommendation that contradicts the placement. The plan's note on the ask not showing the unrecorded tracked files is met (the ask lists them). - A want may appear on several lines (one for each unfinished item in a roadmap); the pointer under `history/` is computed from the survey, not written by hand., task 3 (entry 9): - `apply` also refuses when the project's checkout is not on its default branch (the survey reads that checkout, so a different branch would move something other than the default branch). - The fingerprint file `.govkit/move/state.json` is the way `finish` knows what `apply` wrote (the plan note on 4.1). - Task 3's test points `apply` at the scratch kit with `--kit` (a function option), as the plan note asked to be decided., task 4 (entry 10): - The worktree and unreadable-spec checks run before the check of the proposal, so a repeated `finish` says `no-worktree` rather than a check problem (the renamed branches would otherwise make the proposal's parked changes look absent). - The owner's words taken are those given to `finish`, the yes to the ask `check` printed, used for the commit, the purposes and the follow-ups (the plan note on 4.1).
- Open or note findings in the evidence: none
- Project check: `node --test tests/govkit/action.test.mjs tests/govkit/check-route.test.mjs tests/govkit/foot.test.mjs tests/govkit/migrate.test.mjs tests/govkit/convenience.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/complete.test.mjs tests/govkit/deliver.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/framework.test.mjs tests/govkit/git-store.test.mjs tests/govkit/hand.test.mjs tests/govkit/install.test.mjs tests/govkit/move-from-old-kit.test.mjs tests/govkit/integrate.test.mjs tests/govkit/launch.test.mjs tests/govkit/open.test.mjs tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/records.test.mjs tests/govkit/release.test.mjs tests/govkit/render.test.mjs tests/govkit/usage.test.mjs` passed · 223.1 s
- Proof lines: task 1 b62eec20b3c4; task 2 b62eec20b3c4; task 3 b62eec20b3c4; task 4 b62eec20b3c4; task 5 629b7607e975
- Checked on: code f38fbd30dc163114baf97e5880ffff4414430b7d · default branch f024ec2314a41f4c3511a3bc399b4aba434768eb · project check passed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4

## What was read and what the check flagged?
Read: the mechanical check (every proof exit 0: the move test 9 of 9 for tasks 1 to 4, `check-cards` "no problems" for task 5; the project check passed in 223.1 s on the code checked); the plan whole (decisions, risks, scenario table, Tests, Documentation, tasks 1 to 5); evidence entries 7 to 11; the changed files and the whole diff `d1fc20209..73d50266f` (`move.mjs`, its test, `SKILL.md`, `AGENTS.md`, `govkit.yaml`, `govkit/trace.md`, the plan's ledger). I also read `govkit/bin/lib/follow-up.mjs` (`commitFollowUp`), `records.mjs` (`validateEntry`), `install.mjs` (`install`'s refusals), `release.mjs` (the tag form) and `govkit/records/capability.md`, and checked once, without a test, that the purpose record `finish` writes passes `validateEntry` (it returns no problem).
The check flagged: "differs from the task" for tasks 1 to 4 (each judged below); `govkit/install-manifest.txt` named by a step and not changed, which is right (step 1.5 is a check with no edit; the manifest holds nothing of `.agents/`); no unnamed changed file; no open or note finding in the evidence.

## Is each task delivered as planned?
- Task 1 (the survey): `survey` refuses a missing folder, a folder that is not a checkout top and one with no `.openspec-kit/`; it reads only (git reads and file reads; no write in the function), and lists the version, the expanded list with unrecorded tracked files apart, the extras, `.osgk/` with what each file sets, the old block, each spec's requirements by key with their scenario counts, the archives, changes in flight (folders and `change/` branches ahead of the default), every `change/` branch with its worktree, live roadmaps and open proposals, and the files naming the old kit. `readSpec` carries GIVEN into the WHEN and AND into the line it follows, and names any other line, a leading AND, or a missing WHEN/THEN; `check`, `apply` and `finish` refuse with `unreadable-spec`. The check lists the test file; the manifest is unchanged. Proof passed. Differences: the `given`/`and` prefixes keep the condition's sense and are a fair reading of 1.2; the roadmap/proposal unit is reasonable; `install-state.json` not counted as "unrecorded" is right. One undeclared narrowing: the places that name the old kit leave out `roadmaps/`, `improvements/` and `.osgk/`, which task 1.1 does not exclude (see the note).
- Task 2 (proposal and check): `parseProposal` reads the six sections; `problemsOf` refuses every rule 2.2 lists, each by name, and `askText` prints every part 2.2 lists (each purpose whole, merges and splits, flags with recommendations, wants with pointers under `history/`, parked changes, extras and unrecorded files, settings and `.osgk/` kept, branches to rename, places naming the old kit) and ends with one "Say yes to …" line. The extra refusals (empty capability, clash with an existing capability file, existing `history/`, existing `old-kit/` branch, settings not in `.osgk/`, contradictory out-of-date recommendation) each stop a move that would otherwise lose or overwrite something; inside the task's intent. Proof passed.
- Task 3 (apply): refuses on a check problem, a dirty tree (outside `.govkit/`), an existing branch or worktree, and, beyond the task, a checkout off its default branch (sound: the survey reads that checkout). It makes `move-to-govkit` in `<project>/.govkit/worktrees/move-to-govkit`, removes the listed files, extras and old block (rest of `AGENTS.md` kept), installs with the kit's `install` (which refuses an old kit, so the removal must come first, as it does), carries the check, writes `capabilities/<name>.md` numbered R1 onwards with no plan mark, corrected sentences and dropped requirements nowhere, moves the four folders under `history/`, commits nothing, and leaves the fingerprint file. A failure after the worktree prints what was done and the two undo commands. Proof passed.
- Task 4 (finish and the report): refuses without words, without the worktree, or when the proposal or survey changed; commits the worktree with the owner's words; commits the purposes with `commitRecords`, then one `open` follow-up per kept want and parked change through `commitFollowUp` (which uses `commitRecords`), none for a dropped want; renames every `change/` branch; removes the worktree, keeping the branch; leaves the default branch. The report has every part 4.2 lists, the undo included. The order of its refusals (worktree before the proposal check) is explained and sound. Proof passed.
- Task 5 (the guide and documents): `SKILL.md`, the trace row and the `AGENTS.md` lines exist; `check-cards` passed. The trace row is under the wrong heading (finding below).

## Did anything unplanned change?
No. Every changed file is named by a task; `plans/move-from-old-kit/ledger.md` holds the plan's own records (evidence entries 7 to 11). The `AGENTS.md` change is one "What is where" bullet at line 259, outside the generated block (lines 95 to 211). The `govkit.yaml` change only adds the test file to the check.

## Were the planned tests and documents made?
- Tests: all four planned tests are in `tests/govkit/move-from-old-kit.test.mjs`, with the scratch project holding every element the Tests section lists (listed files, an `openspec-*` skill, `.openspec-target`, `.osgk/` naming a check, the block with own text after it, two overlapping specs, AND and GIVEN lines, an archived change, a merged and an unmerged `change/` branch, a live roadmap, open proposals, a `README.md` naming `osgk`). The survey test compares files, branches, worktrees, refs and status before and after; the check test has the passing proposal (merge, split, a correction, a drop) and one failing proposal per rule plus the worktree and no-proposal cases; the apply test reads each capability file with `parseRequirements` and compares `history/` byte for byte, with one assertion per refusal and a failed step; the finish test reads branches and records, runs `version` in the moved branch and reads the report. Cleanup is proven by the `after` guard that fails naming any scratch entry left. All ran in the proof and in the project check.
- `SKILL.md`: for the agent and the owner; it gives the order of the steps, the judgment each needs (grouping by the rule `capabilities`, purposes, out of date, unfinished wants, changes in flight, settings), the proposal's place and form (matching `parseProposal`), what the helper writes, the refusals with what to do (each code matches `move.mjs`), how to undo, and that it is outside any release and goes after the fifth project. True of what was built: I checked `govkit release patch|minor|major`, the `govkit-v<x.y.z>` tag form, `govkit rule <name>` and each refusal code against the code.
- `AGENTS.md`: makes its point, true.
- `govkit/trace.md`: the row makes its point, but under a heading `## move-from-old-kit`; every other heading of that file is a capability and the requirement belongs to `distribution` (finding).

## Is each scenario shown by evidence?
- Changes in flight: the check refuses a change in flight neither finished nor parked, and one called finished while still shown; apply refuses the same (tests). Owner-confirmed.
  To check: at acceptance, run `node .agents/skills/move-from-old-kit/move.mjs survey ~/Dev/test-offload` after `home-laptop-admin-setup` has finished under the old kit; the "Changes in flight" list should name nothing open, or, if it is still open, `check` should refuse until you say to park it.
- Specs become capabilities: the check test shows the ask with each capability's whole purpose and its requirements; the apply test reads them back with the kit's reader. Owner-confirmed.
  To check: in the ask `check` prints for test-offload, each proposed capability shows its five-part purpose and the requirements placed in it, and all of its 12 old requirements are placed or dropped with a reason.
- Specs that are better regrouped: shown by proof (the passing proposal merges `runner` and `reporting` into `remote-runner` and splits `runner`; each placed requirement appears once).
- A spec that looks out of date: shown by proof (one requirement corrected, one dropped; the ask lists both with the recommendation; apply writes the corrected sentence and drops the other).
- History is kept: shown by proof (`openspec/`, `roadmaps/`, `improvements/`, `.osgk/` under `history/` byte for byte).
- Unfinished wants: shown by proof (a roadmap and an open proposal offered in the ask; kept ones filed as `open` follow-ups, none for the dropped one).
- The old kit is replaced: shown in the scratch project (listed files, extras and block gone; own text and files kept; `version` matches the release). Owner-confirmed.
  To check: on test-offload's branch `move-to-govkit`, `.openspec-kit/`, `osgk`, `osgk.cmd` and the old block in `AGENTS.md` are gone, `bin/govkit version` in a checkout of that branch names the release with no file differing, and the project's own files are as on its default branch.
- Places that call the old kit: the survey lists `README.md` with its line in the scratch project (test). Owner-confirmed.
  To check: test-offload's survey lists, before anything is changed, each of its own files that names the old kit (the execute run saw 3) with the lines.
- The report: the finish test reads every part of the report. Owner-confirmed.
  To check: the report `finish` prints for test-offload says what moved to which capability, what is under `history/`, what was removed and dropped, the branches renamed, what is left for you and how to undo before the merge.
- The plan proposes no Delivered text to check: not applicable.

## What could be improved
- `finish` gives no account of what it already did when a later step fails (after the branch commit, the records or some renames), unlike `apply` · why: a move broken halfway leaves the owner to work out which of the commit, the records and the renames happened · seen: `.agents/skills/move-from-old-kit/move.mjs`, `finish` · for: distribution

## Findings
- [corrected] The trace row for "A project on the old kit can be moved to govkit" sits under a new heading `## move-from-old-kit`, the item's name; every other heading of `govkit/trace.md` is a capability, and this requirement is added to `distribution`, so whoever checks the kit by capability does not find it there. Move the row under `## distribution` and drop the extra heading · evidence: `govkit/trace.md` lines 44 to 48; the item's "Capability: distribution" · touches: delivery · why: The trace row belongs under distribution, the capability the requirement is added to; sent back to execute for that one move.
- [note] The survey's list of places that name the old kit leaves out `roadmaps/`, `improvements/` and `.osgk/` (as well as `openspec/` and the old kit's files), while task 1.1 excludes only the old kit's files and `openspec/`; the evidence does not list this difference. Harmless for the move, since those folders go whole and unchanged under `history/`, but the planner should accept it or have it corrected · evidence: `.agents/skills/move-from-old-kit/move.mjs`, `survey`, the `skip` line before `S.names`

---

entry: 13
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: 034ca432e
summary: Task 5 corrected: the trace row moved under distribution and the extra heading dropped.
task: 5
outcome: done
worker: tasks-20261206133334 · claude-bridge/claude-sonnet-5-5

## Done
`govkit/trace.md` (read by whoever checks the kit; context): the row "A project on the old kit can be moved to govkit" now sits under `## distribution`, after the last row there. The `## move-from-old-kit` heading and its table were removed. The row text is unchanged. `SKILL.md` and `AGENTS.md` were not touched.

## Proof observed
`node govkit/bin/check-cards.mjs` printed "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems". The diff of `govkit/trace.md` shows only the row moved. passed

## Differs from the task
no. This entry corrects only the delivery-review line on the trace row. The proof to run again is `check-cards`. The delivery review reads the three documents.

## What could be improved
none

## Findings
- [corrected] The trace row sat under a new heading `## move-from-old-kit` · evidence: `govkit/trace.md` now has the row under `## distribution` and no such heading · touches: delivery
- [note] The other delivery-review line, on the survey's list of places that name the old kit, is the planner's to accept or correct; I did not touch it · evidence: `move.mjs`, `survey`

---

entry: 14
kind: delivery-review
record: plan-ledger
plan: move-from-old-kit
action: delivery-review
route: passed
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: 0c7284a8c
summary: The trace row now sits under distribution; the correction holds, no finding.
reviewer: same context · claude-opus-5-5


## What was corrected
Delivery review entry 12, finding 1: the row "A project on the old kit can be moved to govkit" moved from a heading named after the item to `## distribution`, and the extra heading removed (evidence entry 13, commit 0c7284a8c). Finding 2 was a note, accepted: those folders move whole under `history/`.

## Checked against
The diff of `govkit/trace.md` since 73d50266f (+1 -6): the row now ends the distribution table with its text unchanged, and no other heading changed; `check-cards` passed and the project check passed at 0c7284a8c.

## Findings
none

---

entry: 15
kind: completion
record: plan-ledger
plan: move-from-old-kit
action: completion
route: not accepted
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: A
base: 9f046432a
summary: Not accepted yet: the owner wants merged old-kit branches deleted at the move, not renamed.
outcome: not accepted

## Scenarios
- move-from-old-kit · A project on the old kit can be moved to govkit · Changes in flight: confirmed by owner · observed: not yet; the change went back to planning before the owner was asked to accept
- move-from-old-kit · A project on the old kit can be moved to govkit · Specs become capabilities: confirmed by owner · observed: not yet; the change went back to planning before the owner was asked to accept
- move-from-old-kit · A project on the old kit can be moved to govkit · Specs that are better regrouped: confirmed by proof · accepted on the proof: not yet; the proof runs again after the correction
- move-from-old-kit · A project on the old kit can be moved to govkit · A spec that looks out of date: confirmed by proof · accepted on the proof: not yet; the proof runs again after the correction
- move-from-old-kit · A project on the old kit can be moved to govkit · History is kept: confirmed by proof · accepted on the proof: not yet; the proof runs again after the correction
- move-from-old-kit · A project on the old kit can be moved to govkit · Unfinished wants: confirmed by proof · accepted on the proof: not yet; the proof runs again after the correction
- move-from-old-kit · A project on the old kit can be moved to govkit · The old kit is replaced: confirmed by owner · observed: not yet; the change went back to planning before the owner was asked to accept
- move-from-old-kit · A project on the old kit can be moved to govkit · Places that call the old kit: confirmed by owner · observed: not yet; the change went back to planning before the owner was asked to accept
- move-from-old-kit · A project on the old kit can be moved to govkit · The report: confirmed by owner · observed: not yet; the change went back to planning before the owner was asked to accept

## Waived
none

## Follow-ups raised
- when-the-fifth-project-has-moved-from-th-20261206 · distribution · offered
- the-move-s-survey-could-list-every-place-20261206 · distribution · offered
- finish-gives-no-account-of-what-it-alrea-20261206 · distribution · offered
- execute-says-nothing-is-left-to-hand-whe-20261206 · execution · offered
- a-task-worker-writes-an-outcome-word-the-20261206 · execution · offered
- every-project-names-its-check-before-a-m-20261206 · distribution · open
- model-selection-at-host-project-and-chan-20261206 · execution · open
- govkit-update-refuses-on-any-local-chang-20261206 · distribution · taken

## Not accepted
- [accepted] The move should delete the old kit's `change/` branches that are already merged into the default branch, and rename to `old-kit/<name>` only those that are not; the owner, asked "Should a merge check be mandatory for all projects? old branches that have been merged just be removed", then "2 ok", and chose "A" (update the plan so merged branches are deleted and unmerged ones renamed) · evidence: plan.md decision "The old kit's `change/` branches" and the Finish row; test-offload's survey shows both its branches merged into main · touches: meaning · why: the owner chose it; the plan's meaning is revised in planning and goes back to the owner for approval.

## Integrated
none: not integrated.

---

entry: 16
kind: approval
record: plan-ledger
plan: move-from-old-kit
action: planning
route: plan written
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: Approve
base: a06d088a8
summary: A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
approved: revised meaning
re-check: in context: one decision, what finish does with the old kit's change/ branches, and the Finish row and undo that follow from it
checked: 2026-12-06T14:48:09.972Z
recorded: 2026-12-06T14:58:46.013Z

## Approved
The Meaning part of plans/move-from-old-kit/plan.md as checked (fingerprint 22a95b966352).
## Shown to the owner
### How it will be built

- A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
- The survey lists what the project holds of the old kit: its files, its specs, its history, any change in flight, any unfinished wants, and every place that names the old kit.
- The agent then writes a proposal: which capability each requirement goes to, a purpose for each capability, what looks out of date, and what is offered as a follow-up. You approve it in one ask.
- The move is made on a branch of the project: the old kit is removed, govkit is installed, the specs become capability files, and the old `openspec`, `roadmaps` and `improvements` folders and the project's old-kit settings `.osgk/` are kept whole under `history/`.
- Nothing reaches the project's main branch until you have seen the result and said yes.
- test-offload is moved as the proof of this change: you see its survey, its proposal and its result when you are asked to accept.
- The move is one skill, kept in this repository only: a guide for the agent and a helper script beside it in the same folder. No release holds it, so no project receives it, and the folder is removed once the last project has moved.
- Left out: the other four projects (each is its own move afterwards), and any change to a project's own code that names the old kit: those places are listed, not edited.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The skill | one folder in this repository's `.agents/skills/`, outside what a release holds | the guide: the steps for the agent, with the judgment each needs; and its helper script, run from here against a project folder, with four steps: survey, check, apply, finish |
| Survey | the helper's first step | lists the old kit's version and files, the specs with their requirements, the history, changes in flight on any branch, open proposals and unfinished roadmap items, and the places that name the old kit; writes nothing |
| The proposal | one file the agent writes in the project's ignored working folder | for each old requirement: the capability it goes to, or that it is dropped and why; for each capability, its purpose; the wants to offer |
| Check | the helper's second step | every old requirement is placed once or dropped with a reason; every capability has a purpose; prints the ask for you |
| Apply | the helper's third step | on a new branch of the project: removes the old kit's files (those its own list names, and what its install added that the list leaves out: the `openspec-*` skills and `.agents/skills/.openspec-target`) and its block in `AGENTS.md`, installs govkit, carries into `govkit.yaml` what you approve of the project's old settings (such as its check before a merge), writes the capability files, moves `openspec/`, `roadmaps/`, `improvements/` and `.osgk/` under `history/`; commits nothing |
| Finish | the helper's last step, given your words | commits the branch, records the purposes and the follow-ups you kept with your words, deletes each `change/` branch the old kit left that is already merged into the main branch, renames the others to `old-kit/<name>`, prints the report; the merge into the project's main branch is a separate yes |
| Afterwards | a follow-up filed by this change | when the fifth project has moved, the skill's folder, its tests and the requirement that describes the move are removed |
| In test-offload | a branch `move-to-govkit` | the move, for you to look at before it is merged; made once its change in flight has finished under the old kit |

### Simpler alternatives considered

- Move each project by hand, with no command: five projects, the last with 72 specs, and each move would be done differently.
- Commands inside the kit: every project would receive one-time code with each release and keep it for good.
- Leave the old specs where they are and have govkit read them: the kit would carry the old layout for ever, and you asked for consolidation where it helps.

### Risks and assumptions

- Assumes: what the old kit installed is its own list plus what its install added that the list leaves out: the ten `openspec-*` skills and `.agents/skills/.openspec-target` in every project; `.osgk/`, in two projects, is the project's own settings and is kept under `history/` (checked: the plan reviews compared the list with the tracked files of all five projects and read the history of `.osgk/`)
- Assumes: every spec follows the layout seen in test-offload, apart from AND and GIVEN lines in a scenario, which the move folds into its WHEN or THEN so that no condition is lost (checked: the plan review counted them in all five projects)
- Assumes: nothing in test-offload's own code needs the old kit to run (not checked)
- Risk: a requirement is lost in the rewrite → the check counts every old requirement as placed or dropped, and the report lists them.
- Risk: the move removes a file that was the project's own → it removes only what the old kit's list names and the extras above, each named in your ask, and it works on a branch.
- Risk: a spec in an unexpected layout → the survey names it and the move refuses that project until it is dealt with.

How it is reviewed: by a fresh reviewer, who tests each risk and assumption it states. Why: The move deletes and rewrites files in other projects and turns their specs into binding requirements; a mistake loses something the owner decided. Its design should be judged by someone other than its author.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
- The decision "The old kit's `change/` branches": a branch already merged into the main branch is deleted, any other renamed to `old-kit/<name>`; the ask names each, and the report gives each deleted branch's last commit. Caused by the completion entry's finding (the owner's "A": merged branches removed, not renamed).
- The Finish row of "What changes where" and the decision "Where the move is made" (undo now includes making a deleted branch again) follow.
- Tasks 2.2, 4.1, 4.2, 5.1, the Tests bullets for check and finish and the Documentation line follow.

## Follow-ups read
- every-project-names-its-check-before-a-m-20261206 · Every project names its check before a merge, or says plainly it has none and why (open when the Meaning was checked)
- a-project-cannot-choose-its-own-models-w-20261206 · A project cannot choose its own models without editing a kit file (open when the Meaning was checked)

---

entry: 17
kind: plan-review
record: plan-ledger
plan: move-from-old-kit
action: plan-review
route: passed
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: d052768de
summary: The branch revision holds together: merged branches deleted, others renamed, in the ask, finish, report, undo, tests and guide; no finding.
reviewer: same context · claude-opus-5-5
level: review
meaning-unchanged: yes


## What was corrected
The completion entry's finding (the owner's "A"): the decision "The old kit's `change/` branches" now deletes a branch already merged into the default branch and renames any other to `old-kit/<name>`; the Finish row, the decision "Where the move is made" (undo remakes a deleted branch at its last commit), tasks 2.2, 4.1, 4.2 and 5.1, the Tests bullets for check and finish and the Documentation line follow.

## Checked against
The completion entry and the owner's approval "Approve"; the plan at a255b81fb, read whole, for every mention of renaming, `old-kit/`, deleting and undo. "Merged" in task 4.1 (tip in the default branch's history) is the complement of a change in flight in task 1.1 (commits not on the default branch), so a parked change is never deleted, and the check refuses a branch held by a worktree before either happens.

## Findings
none

---

entry: 18
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: a81c42f7e
summary: The survey already built and unchanged; the existing test covers it.
task: 1
outcome: done
worker: tasks-20261206145910 · claude-bridge/claude-sonnet-5-5

## Done
No edit. `.agents/skills/move-from-old-kit/move.mjs` (survey, `readSpec`) and the survey test in `tests/govkit/move-from-old-kit.test.mjs`, and the entry in `govkit.yaml`'s check, were already in the tree from the earlier delivery and match 1.1 to 1.4 as read. `govkit/install-manifest.txt` checked: it holds no `.agents/` path (1.5), unedited.

## Proof observed
`node --test tests/govkit/move-from-old-kit.test.mjs`: 9 tests, 9 passed, 0 failed (run once after the last edit). passed

## Differs from the task
No edit was needed for this task: the change after the last completion (merged `change/` branches deleted) touches check, finish, the report and the documents, not the survey.

## What could be improved
none

## Findings
none

---

entry: 19
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: a81c42f7e
summary: The check's ask now names the merged `change/` branches to be deleted and the others to be renamed.
task: 2
outcome: done
worker: tasks-20261206145910 · claude-bridge/claude-sonnet-5-5

## Done
`move.mjs`: the ask lists "Branches to be deleted" (each `change/` branch with no commit outside the default branch, with its last commit) and "Branches to be renamed" (the others, to `old-kit/<name>`); its closing "Say yes to…" line says merged branches deleted and the others renamed; the refusal that an `old-kit/<name>` already exists now applies only to a branch that will be renamed. `tests/govkit/move-from-old-kit.test.mjs`: the check test expects both lists.

## Proof observed
`node --test tests/govkit/move-from-old-kit.test.mjs`: 9 tests, 9 passed, 0 failed (run once after the last edit). passed

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 20
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: a81c42f7e
summary: Apply needed no change; its test still passes.
task: 3
outcome: done
worker: tasks-20261206145910 · claude-bridge/claude-sonnet-5-5

## Done
No edit to `apply`. It already refuses on the checks, a dirty tree and an existing `move-to-govkit`, and writes the worktree as 3.1 and 3.2 say. Branch handling is only in `finish`.

## Proof observed
`node --test tests/govkit/move-from-old-kit.test.mjs`: 9 tests, 9 passed, 0 failed (run once after the last edit). passed

## Differs from the task
No edit was needed for this task.

## What could be improved
none

## Findings
none

---

entry: 21
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: a81c42f7e
summary: Finish deletes each merged `change/` branch and renames the others; the report and undo say so.
task: 4
outcome: done
worker: tasks-20261206145910 · claude-bridge/claude-sonnet-5-5

## Done
`move.mjs` `finish`: a `change/<name>` branch whose tip is in the default branch's history (`ahead` 0) is deleted with `git branch -D` after its last commit (hash and subject) is read; every other one is renamed to `old-kit/<name>`, unchanged. The report prints "Branches deleted, already merged into <default> (n)" with each last commit, then the renamed ones, and the undo line adds `git branch change/<name> <commit>` for each deleted branch. A parked change's follow-up names `old-kit/<name>` only when its branch was kept; otherwise it says it has no unmerged branch (with its folder under `history/`). `finish` returns `deleted` as well as `renamed`. Test updated: the merged branch is gone, its last commit is in the report and the undo, the unmerged one keeps its tip and is renamed, and the parked-change follow-up text for a change with no branch is checked.

## Proof observed
`node --test tests/govkit/move-from-old-kit.test.mjs`: 9 tests, 9 passed, 0 failed (run once after the last edit). passed

## Differs from the task
Beyond 4.1: a parked change that has only a folder (no unmerged branch) no longer says its work is on an `old-kit/` branch, since none is made. This follows from the new rule and was not in the task text.

## What could be improved
none

## Findings
none

---

entry: 22
kind: evidence
record: plan-ledger
plan: move-from-old-kit
action: execute
route: delivered
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: a81c42f7e
summary: The guide now says what finish does with merged and unmerged branches; the two other documents were already right.
task: 5
outcome: done
worker: tasks-20261206145910 · claude-bridge/claude-sonnet-5-5

## Done
`.agents/skills/move-from-old-kit/SKILL.md` (reader: the agent that moves a project and the owner; point: the steps and what each does): step 5 and the description of `finish` say a merged `change/` branch is deleted (report gives its last commit) and any other renamed to `old-kit/<name>`; "Undoing a move" adds making a deleted branch again with `git branch change/<name> <commit>`. Every command and refusal name in it was checked against `move.mjs` (the refusal codes `no-folder`, `not-a-checkout-top`, `no-old-kit`, `unreadable-spec`, `no-proposal`, `check-refused`, `not-on-default`, `dirty-tree`, `branch-exists`, `apply-failed`, `needs-owner`, `no-worktree`, `no-state`, `proposal-changed`, `survey-changed` appear in the helper). `govkit/trace.md` row and `AGENTS.md` "What is where" lines were read and still say what the Documentation section names; no edit.

## Proof observed
`node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems". passed. The three documents are for the delivery review to read.

## Differs from the task
no

## What could be improved
none

## Findings
none

---

entry: 23
kind: delivery-review
record: plan-ledger
plan: move-from-old-kit
action: delivery-review
route: passed
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: none needed
base: f4793de28
summary: The correction (merged `change/` branches deleted with their last commit reported, the others renamed) is delivered in the check, finish, the report, the undo text, the test and the guide as the plan says; passed with two notes.
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 5.9 s
    # Subtest: the command line prints the survey and refuses a folder that is not an old-kit project
    ok 5 - the command line prints the survey and refuses a folder that is not an old-kit project
      ---
      duration_ms: 371.793701
      type: 'test'
      ...
    1..5
    # tests 9
    # suites 4
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5882.776237
- task 2 · `node --test tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 5.4 s
    # Subtest: the command line prints the survey and refuses a folder that is not an old-kit project
    ok 5 - the command line prints the survey and refuses a folder that is not an old-kit project
      ---
      duration_ms: 350.562821
      type: 'test'
      ...
    1..5
    # tests 9
    # suites 4
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5378.192265
- task 3 · `node --test tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 6.2 s
    # Subtest: the command line prints the survey and refuses a folder that is not an old-kit project
    ok 5 - the command line prints the survey and refuses a folder that is not an old-kit project
      ---
      duration_ms: 357.776501
      type: 'test'
      ...
    1..5
    # tests 9
    # suites 4
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6182.273327
- task 4 · `node --test tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 6.3 s
    # Subtest: the command line prints the survey and refuses a folder that is not an old-kit project
    ok 5 - the command line prints the survey and refuses a folder that is not an old-kit project
      ---
      duration_ms: 361.549282
      type: 'test'
      ...
    1..5
    # tests 9
    # suites 4
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6227.2153
- task 5 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.1 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems

## Mechanical check
- Size: 3 files changed, +36 -21 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: govkit.yaml, govkit/install-manifest.txt, govkit/trace.md, AGENTS.md
- Evidence that differs from the task: task 1 (entry 18): No edit was needed for this task: the change after the last completion (merged `change/` branches deleted) touches check, finish, the report and the documents, not the survey., task 3 (entry 20): No edit was needed for this task., task 4 (entry 21): Beyond 4.1: a parked change that has only a folder (no unmerged branch) no longer says its work is on an `old-kit/` branch, since none is made. This follows from the new rule and was not in the task text.
- Open or note findings in the evidence: none
- Project check: `node --test tests/govkit/action.test.mjs tests/govkit/check-route.test.mjs tests/govkit/foot.test.mjs tests/govkit/migrate.test.mjs tests/govkit/convenience.test.mjs tests/govkit/batch3b.test.mjs tests/govkit/complete.test.mjs tests/govkit/deliver.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/framework.test.mjs tests/govkit/git-store.test.mjs tests/govkit/hand.test.mjs tests/govkit/install.test.mjs tests/govkit/move-from-old-kit.test.mjs tests/govkit/integrate.test.mjs tests/govkit/launch.test.mjs tests/govkit/open.test.mjs tests/govkit/plan.test.mjs tests/govkit/record.test.mjs tests/govkit/records.test.mjs tests/govkit/release.test.mjs tests/govkit/render.test.mjs tests/govkit/usage.test.mjs` passed · 299.5 s
- Proof lines: task 1 b62eec20b3c4; task 2 b62eec20b3c4; task 3 b62eec20b3c4; task 4 b62eec20b3c4; task 5 629b7607e975
- Checked on: code 2c1cd6b09ff1e1fb93c845f6a521887f4c69e639 · default branch d052768de7b424f787790726e6b1240ea0e23488 · project check passed
flags: differs from the task, task 1; differs from the task, task 3; differs from the task, task 4

## What was read and what the check flagged?
Read: the mechanical check, the changed Meaning (the Finish row, the decision on the old kit's `change/` branches, and the "Where the move is made" undo reason), the plan at HEAD (Tests, Documentation, tasks 1 to 5 as now worded), evidence entries 18 to 22, the diff 0c7284a8c..f4793de28 (`move.mjs`, `SKILL.md`, the test), the survey code that computes `ahead` and the survey fingerprint in `move.mjs`, and the item's scenarios on the records branch. Grep of `govkit/trace.md` and `AGENTS.md` for branch wording: neither speaks of renaming, so neither needed an edit.
The check flagged: differs from the task for task 1 (entry 18) and task 3 (entry 20), both "no edit needed", and for task 4 (entry 21), the parked-change follow-up wording for a change with no unmerged branch. Named by a step and not changed: `govkit.yaml`, `govkit/install-manifest.txt`, `govkit/trace.md`, `AGENTS.md`, explained by entries 18 and 22. Every proof exited 0 (9 of 9 tests; check-cards "no problems") and the project check passed.

## Is each task delivered as planned?
- Task 1: no edit, and right. The survey already records every `change/` branch with `ahead` (its commits not on the default branch), which is all the new rule needs; the correction does not touch 1.1 to 1.5.
- Task 2: delivered. The ask now lists "Branches to be deleted" (each with `ahead` 0, with its last commit) and "Branches to be renamed" (the others), and the closing "Say yes to…" covers "the merged branches deleted and the others renamed" (2.2). The refusal for an existing `old-kit/<name>` now applies only to a branch that will be renamed, which follows from the rule. The check test asserts both lists.
- Task 3: no edit, and right: apply does not touch branches.
- Task 4: delivered. `finish` reads the last commit (hash and subject), then deletes each `ahead` 0 branch with `git branch -D` and renames the others unchanged (4.1). The report prints the deleted branches with their last commits before the renamed ones, and the undo line adds `git branch change/<name> <commit>` (4.2). The survey fingerprint, which `finish` compares with the one `apply` left, includes each branch's `ahead`, so a branch whose merged state changed after the yes makes `finish` refuse rather than delete something else. The extra in entry 21 (a parked change with no unmerged branch no longer names an `old-kit/` branch) is needed so that the follow-up is not false; it is inside task 4.
- Task 5: delivered. `SKILL.md` step 5, the description of `finish` and "Undoing a move" say what the code does, including making a deleted branch again.

## Did anything unplanned change?
No. Three files changed, all named by tasks 2, 4 and 5; each change in them is inside its task. The parked-change wording is the extra already judged under task 4.

## Were the planned tests and documents made?
Tests: the check test expects both branch lists with a 40-digit last commit; the finish test expects the merged branch gone, the unmerged one renamed with its tip unchanged and one commit ahead, the deleted branch and its last commit in the report, `git branch change/merged-one <hash>` in the undo text, and the parked-change follow-up with no branch. That is what the Tests section names for tasks 2 and 4. They run in the project check, which passed.
Documents: `SKILL.md` makes the planned point (a merged branch deleted with its last commit in the report, any other renamed; how to make a deleted branch again) and is true of the code. `govkit/trace.md` and `AGENTS.md` do not describe branch handling, so they are unchanged since entry 14 and still true.

## Is each scenario shown by evidence?
The scenarios and the Delivered text are unchanged since entry 14, apart from what the report says about branches. "The report" (confirmed by the owner) now also lists the branches deleted, each with its last commit, and the finish test asserts it, so the evidence still shows it.
To check: in test-offload's report from `finish`, see "Branches deleted, already merged into <main> (n)" with each branch and its last commit, then "Branches renamed (n)", and in the undo line a `git branch change/<name> <commit>` for each deleted branch; then `git branch --list 'change/*'` in test-offload prints nothing.
The other scenarios the owner confirms are unchanged since entry 14.

## What could be improved
none

## Findings
- [note] If `git rev-list --count <default>..<branch>` fails, the survey counts the branch as 0 ahead (`?.trim() || 0`), so `finish` would now delete it rather than just treat it as not in flight. It is recoverable from the reported last commit and the ask names it first, but a failed count could be treated as "not merged" · evidence: `.agents/skills/move-from-old-kit/move.mjs:167`
- [note] The `check-refused` row in `SKILL.md` still says "an `old-kit/<name>` branch that already exists" without adding "for a branch to be renamed"; it is true but less exact than the code. Line 52 is also longer than the lines around it · evidence: `.agents/skills/move-from-old-kit/SKILL.md:52`, `:162`

---

entry: 24
kind: completion
record: plan-ledger
plan: move-from-old-kit
action: completion
route: accepted
date: 2026-12-06
session: 01a249f4-c6ad-7478-9a91-726ed0f5484b
authority: Ok to all 3
base: b7e313b30
summary: accepted: A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
outcome: accepted

## Scenarios
- move-from-old-kit · A project on the old kit can be moved to govkit · Changes in flight: confirmed by owner · observed: the survey named home-laptop-admin-setup and the move waited; the owner said "That chnage is now merged" before the move went on
- move-from-old-kit · A project on the old kit can be moved to govkit · Specs become capabilities: confirmed by owner · observed: the owner was shown the ask with the three capabilities, each purpose and its requirements, and answered "A"
- move-from-old-kit · A project on the old kit can be moved to govkit · Specs that are better regrouped: confirmed by proof · accepted on the proof: `node --test tests/govkit/move-from-old-kit.test.mjs` passes, every test.
- move-from-old-kit · A project on the old kit can be moved to govkit · A spec that looks out of date: confirmed by proof · accepted on the proof: `node --test tests/govkit/move-from-old-kit.test.mjs` passes, every test.
- move-from-old-kit · A project on the old kit can be moved to govkit · History is kept: confirmed by proof · accepted on the proof: `node --test tests/govkit/move-from-old-kit.test.mjs` passes, every test.
- move-from-old-kit · A project on the old kit can be moved to govkit · Unfinished wants: confirmed by proof · accepted on the proof: `node --test tests/govkit/move-from-old-kit.test.mjs` passes, every test.
- move-from-old-kit · A project on the old kit can be moved to govkit · The old kit is replaced: confirmed by owner · observed: the owner looked at the moved branch: "Notice that the new branch of test offliad has no project local agents.md content" (main's AGENTS.md was the old kit's block only), then accepted with "Ok to all 3"
- move-from-old-kit · A project on the old kit can be moved to govkit · Places that call the old kit: confirmed by owner · observed: the ask listed README.md, laptop/wsl/provision.sh and parity/openspec-governance-kit-kit2.txt before the move; the owner answered "A"
- move-from-old-kit · A project on the old kit can be moved to govkit · The report: confirmed by owner · observed: not observed: the report's contents were put to the owner in the acceptance ask and they answered "Ok to all 3"

## Waived
none

## Follow-ups raised
- the-govkit-section-of-agents-md-carries-20261206 · distribution · open
- a-project-s-slow-lane-runs-apart-from-th-20261206 · execution · open
- when-the-fifth-project-has-moved-from-th-20261206 · distribution · open
- the-move-s-survey-could-list-every-place-20261206 · distribution · open
- finish-gives-no-account-of-what-it-alrea-20261206 · distribution · open
- execute-says-nothing-is-left-to-hand-whe-20261206 · execution · open
- completion-s-not-accepted-route-refuses-20261206 · completion · open
- a-task-worker-writes-an-outcome-word-the-20261206 · execution · open
- every-project-names-its-check-before-a-m-20261206 · distribution · open
- model-selection-at-host-project-and-chan-20261206 · execution · open
- govkit-update-refuses-on-any-local-chang-20261206 · distribution · taken


## Not accepted
none

## Integrated
- Merged: 192a87814 (change/move-from-old-kit) into main
- distribution: added R5 · A project on the old kit can be moved to govkit
- Items delivered: move-from-old-kit

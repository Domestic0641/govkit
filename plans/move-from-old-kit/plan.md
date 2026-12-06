# Plan: move-from-old-kit

Items: move-from-old-kit
Review: review
Why: The move deletes and rewrites files in other projects and turns their specs into binding requirements; a mistake loses something the owner decided. Its design should be judged by someone other than its author.

## Executive summary
- A project is moved in three steps: a survey that changes nothing, a proposal you approve, and the move itself.
- The survey lists what the project holds of the old kit: its files, its specs, its history, any change in flight, any unfinished wants, and every place that names the old kit.
- The agent then writes a proposal: which capability each requirement goes to, a purpose for each capability, what looks out of date, and what is offered as a follow-up. You approve it in one ask.
- The move is made on a branch of the project: the old kit is removed, govkit is installed, the specs become capability files, and the old `openspec` folder is kept whole under `history/`.
- Nothing reaches the project's main branch until you have seen the result and said yes.
- test-offload is moved as the proof of this change: you see its survey, its proposal and its result when you are asked to accept.
- The move is one skill, kept in this repository only: a guide for the agent and a helper script beside it in the same folder. No release holds it, so no project receives it, and the folder is removed once the last project has moved.
- Left out: the other four projects (each is its own move afterwards), and any change to a project's own code that names the old kit: those places are listed, not edited.

## What changes where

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

## Simpler alternatives considered
- Move each project by hand, with no command: five projects, the last with 72 specs, and each move would be done differently.
- Commands inside the kit: every project would receive one-time code with each release and keep it for good.
- Leave the old specs where they are and have govkit read them: the kit would carry the old layout for ever, and you asked for consolidation where it helps.

## Decisions

### What is done by command and what by judgment
- **Choice:** commands list, check and rewrite; the agent decides the grouping, writes the purposes and marks what looks out of date; you approve.
- **Why:** a spec's layout is regular enough to rewrite by command, and its meaning is not.
- **Rejected:** letting the command group by the old spec names alone, which would carry over every overlap.

### A change in flight
- **Choice:** the move refuses while one exists, unless you say to park it. A parked change keeps its branch untouched and is filed as a follow-up that names the branch. For test-offload you chose to finish `home-laptop-admin-setup` under the old kit first.
- **Why:** the item says so.
- **Rejected:** converting a half-done change into a govkit plan: its records do not map.

### Where the move lives
- **Choice:** one skill in this repository, with its helper script in the same folder, outside what a release holds, removed after the last project.
- **Why:** it is used five times and never again; a project should not carry it.
- **Rejected:** kit commands, which every project would keep; a skill with no helper, because removing exactly the old kit's files and accounting for every requirement should not rest on an agent following instructions.

### Where history goes
- **Choice:** the whole `openspec/` folder moves, unchanged, to `history/openspec/`.
- **Why:** one place, plainly named, with git still showing each file's past.
- **Rejected:** leaving it at `openspec/`, where it reads as live.

### Where the move is made
- **Choice:** on a branch of the project named `move-to-govkit`, never on its main branch.
- **Why:** you can look at the whole result, and throwing it away is deleting a branch.
- **Rejected:** working on main with nothing committed, which leaves a project half-moved if the session ends.

### Unfinished wants
- **Choice:** each open proposal and unfinished roadmap item is offered as a follow-up, with a pointer to its old file.
- **Why:** a wanted item in govkit needs requirements written and approved; a follow-up keeps the want without inventing them.
- **Rejected:** writing wanted items for them during the move.

## Risks and assumptions
- Assumes: the old kit's own list of its files is right in every project (checked: test-offload's list matches what the search found; the other four not checked)
- Assumes: every spec follows the layout seen in test-offload (not checked)
- Assumes: nothing in test-offload's own code needs the old kit to run (not checked)
- Risk: a requirement is lost in the rewrite → the check counts every old requirement as placed or dropped, and the report lists them.
- Risk: the move removes a file that was the project's own → it removes only what the old kit's list names, and it works on a branch.
- Risk: a spec in an unexpected layout → the survey names it and the move refuses that project until it is dealt with.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| move-from-old-kit | A project on the old kit can be moved to govkit | Changes in flight | For test-offload, the list names its one change in flight, and the move waits for your word on it | owner |
| move-from-old-kit | A project on the old kit can be moved to govkit | Specs become capabilities | For test-offload, one ask shows the proposed capabilities, each with its purpose and its requirements | owner |
| move-from-old-kit | A project on the old kit can be moved to govkit | Specs that are better regrouped | In a sample project with two overlapping specs, the proposal merges them and the result holds every requirement once | proof |
| move-from-old-kit | A project on the old kit can be moved to govkit | A spec that looks out of date | In a sample project, a requirement marked out of date is listed for you and is dropped or kept as you say | proof |
| move-from-old-kit | A project on the old kit can be moved to govkit | History is kept | After the move, the archived changes and the old specs are under one folder named as history, unchanged | proof |
| move-from-old-kit | A project on the old kit can be moved to govkit | Unfinished wants | In a sample project with an open proposal and an unfinished roadmap item, each is offered as a follow-up | proof |
| move-from-old-kit | A project on the old kit can be moved to govkit | The old kit is replaced | test-offload runs govkit, the old kit's files and its block are gone, and its own files are as they were | owner |
| move-from-old-kit | A project on the old kit can be moved to govkit | Places that call the old kit | Before the move, a list of each file in test-offload that names the old kit | owner |
| move-from-old-kit | A project on the old kit can be moved to govkit | The report | A short report for test-offload: what was moved, kept as history, dropped, and left for you | owner |

## Not included
- Moving paseo-remote-exec, adr-production, adr-delivery and dagster-etl: each is run afterwards with these commands, and needs its own yes.
- Editing a project's own code, tests or documents that name the old kit: they are listed for the project to deal with.
- Adapting dagster-etl's ETL process, and a project's own processes: the item project-defined-processes.
- Converting archived changes or finishing changes in flight.
- Merging test-offload's branch: that is your yes after you have seen it.

## Research relied on
- `#13` which projects hold the old kit, at which version, and what they hold.
- `#14` what test-offload holds exactly, and that a spec's layout can be rewritten by command.

## Tasks
> Written after the approval: the tests, the documentation, then the tasks.
> Read the code each task changes, at the current commit, before writing it.
> Hand a task whose feasibility is unclear to a research worker (`govkit hand
> --unit research`). Add no decision about the meaning and omit none.
> A task states outcomes. Each step names one file and says what becomes true
> there; a step with no file says `(no file)`. Do not prescribe wording: the
> task writes it. A task of more than about eight steps is two tasks. Each task
> traces to a requirement of the items.

### Tests

- The project's testing guide: there is none yet; this section applies the testing standard alone.
- The survey lists what an old-kit project holds and writes nothing · a survey that misses a requirement, a change in flight, a want or a place naming the old kit, or that changes the project · one test over a scratch old-kit project built inline (old kit's listed files, its block in `AGENTS.md` with the project's own text after it, two overlapping specs, an archived change, a branch `change/<name>` with a commit not on main, a live roadmap, an open proposal, a `README.md` naming `osgk`), comparing the project's files and `git status` before and after · task 1
- The check accepts a proposal only when every old requirement is placed once or dropped with a reason, every capability has a purpose, every live roadmap and open proposal is offered or closed with a reason, and every change in flight is finished or parked with the owner's words; it prints the ask with the capabilities, the requirements flagged as out of date and the wants offered · a requirement lost or doubled in the regrouping, or a move started over a change in flight · one test with a passing proposal that merges the two overlapping specs and drops one requirement as out of date, and one small failing proposal for each rule, each refusal naming what is wrong · task 2
- Apply makes the move on a new branch `move-to-govkit` and commits nothing: the old kit's listed files and its block are gone, the project's own text in `AGENTS.md` and its other files are unchanged, govkit is installed, each placed requirement appears once in its capability file and a dropped one nowhere, and `openspec/`, `roadmaps/` and `improvements/` are under `history/` byte for byte; it refuses on a dirty tree, an existing `move-to-govkit`, a proposal that fails the check, and a change in flight not parked · a project's own file removed or a requirement lost in the rewrite · one test that applies the passing proposal of task 2 to the scratch project, installing a tagged scratch copy of this checkout's `govkit/` as `tests/govkit/install.test.mjs` does, plus one assertion for each refusal · task 3
- Finish commits the branch with the owner's words, commits a purpose for each capability and a follow-up for each offered want and parked change on the project's records branch with the owner's words as authority, and prints the report; it leaves the project's main branch where it was · a want or a purpose not recorded, or main moved without the owner's yes · one test that runs finish after task 3's apply and reads the two branches and the report · task 4
- All four sit in one file, `tests/govkit/move-from-old-kit.test.mjs`, on scratch repositories removed at the end, failure included; they take seconds and join the kit's check. Retire them with the skill, once the fifth project has moved (the follow-up this plan files).

### Documentation

- `.agents/skills/move-from-old-kit/SKILL.md` · the agent that moves a project, and the owner who reads what it will do · documentation for users · the order of the steps (survey, proposal, check, the owner's one ask, apply, the owner looks at the branch, finish, the merge as a separate yes); the judgment each step needs: grouping by the rule `capabilities`, writing purposes, flagging what looks out of date, deciding which roadmap items are unfinished; where the proposal file sits and its form; the refusals and what to do about each; that it is run from this repository, is in no release and is removed after the fifth project · task 5
- `govkit/trace.md` · whoever checks the kit · context · one row for the new requirement "A project on the old kit can be moved to govkit", naming the skill and that it is outside the release · task 5
- `AGENTS.md`, this repository's own part (outside the generated block) · an agent working here · context · "What is where" names the skill's folder, that no release holds it, and that it and its tests go once the fifth project has moved · task 5

### 1. The survey
Realizes: A project on the old kit can be moved to govkit
Read: `govkit/bin/lib/install.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/refusal.mjs`, `tests/govkit/install.test.mjs`, `govkit.yaml`, and, read-only outside this repository, test-offload's .openspec-kit/distribution.txt, .openspec-kit/install-state.json, AGENTS.md and openspec/specs/remote-test-runner/spec.md, and paseo-remote-exec's roadmaps/ and improvements/
- 1.1 `new: .agents/skills/move-from-old-kit/move.mjs`: the helper is run from this repository as `node .agents/skills/move-from-old-kit/move.mjs <step> <project folder>`; it may import the kit's own code from `govkit/bin/lib/`. `survey` refuses a folder that is not the top of a git checkout or holds no `.openspec-kit/`, and otherwise prints, writing nothing anywhere: the old kit's version (from `.openspec-kit/install-state.json`); the files the old kit's own list in `.openspec-kit/distribution.txt` names, expanded, and whether `AGENTS.md` holds the old block between `<!-- BEGIN OPENSPEC GOVERNANCE KIT -->` and `<!-- END OPENSPEC GOVERNANCE KIT -->`; each spec under `openspec/specs/` with each requirement by a stable key (spec and requirement title) and its count of scenarios; the history (`openspec/changes/archive/`, `roadmaps/archive/`, `improvements/archive/`); each change in flight (a folder under `openspec/changes/` other than `archive`, or a `change/*` branch with commits not on the default branch, merged branches not counted); each live roadmap (under `roadmaps/`, not in `archive`) and each open proposal (under `improvements/`, not in `archive`); every tracked file outside the old kit's own files and `openspec/` that names `osgk` or `openspec-kit`, with its lines.
- 1.2 `.agents/skills/move-from-old-kit/move.mjs`: a spec that does not follow the layout (`## Purpose`, `### Requirement:`, `#### Scenario:` with bold WHEN and THEN) is named in the survey as one the move cannot rewrite, and every later step refuses that project until it is dealt with.
- 1.3 `new: tests/govkit/move-from-old-kit.test.mjs`: the survey test the Tests section names, with the scratch old-kit project built inline in a helper the later tasks reuse; every scratch folder is removed at the end, failure included.
- 1.4 `govkit.yaml`: the check lists `tests/govkit/move-from-old-kit.test.mjs`.
- 1.5 `govkit/install-manifest.txt`: unchanged; nothing of `.agents/` is in it (a check, no edit).
Proof: `node --test tests/govkit/move-from-old-kit.test.mjs` passes, every test.
Where: a worker

### 2. The proposal and its check
Realizes: A project on the old kit can be moved to govkit
Read: `.agents/skills/move-from-old-kit/move.mjs`, `tests/govkit/move-from-old-kit.test.mjs`, `govkit/rules/capabilities.md`, `govkit/records/capability.md`, `capabilities/distribution.md`
- 2.1 `.agents/skills/move-from-old-kit/move.mjs`: the proposal is one file the agent writes by hand at `<project>/.govkit/move/proposal.md` (left untracked until the install ignores `/.govkit/`), in a form the helper parses and the skill describes: each capability with its purpose in the five parts a purpose has (what it is, why it exists, who uses it and for what, scope, success); for each old requirement by its survey key, the capability it goes to, or "dropped" with the reason; each requirement the agent judges out of date, with its recommendation (keep, correct with the corrected text, or drop); each live roadmap item and open proposal judged unfinished, offered as a follow-up with its summary and a pointer to its old file, and the rest closed with a reason; each change in flight, parked with the owner's words or absent because it has finished.
- 2.2 `.agents/skills/move-from-old-kit/move.mjs`: `check` runs the survey again and refuses, naming each problem: a requirement placed twice, placed nowhere and not dropped, or dropped with no reason; a capability with no purpose part or a name the kit does not accept; a live roadmap or open proposal not accounted for; a change in flight neither finished nor parked; a spec the survey could not read. With none, it prints the one ask for the owner, in plain words: each proposed capability with its purpose's first line and its requirements; the specs merged or split; the requirements flagged out of date with the recommendation for each; the follow-ups to be offered; the changes parked; the places that name the old kit; and a closing "Say yes to …" line.
- 2.3 `tests/govkit/move-from-old-kit.test.mjs`: the check tests the Tests section names.
Proof: `node --test tests/govkit/move-from-old-kit.test.mjs` passes, every test.
Where: a worker

### 3. Apply
Realizes: A project on the old kit can be moved to govkit
Read: `.agents/skills/move-from-old-kit/move.mjs`, `tests/govkit/move-from-old-kit.test.mjs`, `govkit/bin/lib/install.mjs`, `capabilities/distribution.md` (the form of a capability file), `tests/govkit/install.test.mjs` (the scratch kit repository)
- 3.1 `.agents/skills/move-from-old-kit/move.mjs`: `apply` refuses, changing nothing, when the check would refuse, the tree has changes other than `.govkit/`, the checkout is not on the default branch, or `move-to-govkit` exists. Otherwise it creates `move-to-govkit` from the default branch and, on it: removes every file the old kit's list names and the old block in `AGENTS.md`, keeping the rest of that file exactly; installs govkit with `install` from `govkit/bin/lib/install.mjs`, from this repository's latest release; writes `capabilities/<name>.md` for each capability in the kit's form, each placed requirement with its scenarios once, numbered R1 onwards, a requirement recommended "correct" with its corrected text and a dropped one nowhere; moves `openspec/`, `roadmaps/` and `improvements/` (those that exist) whole and unchanged under `history/`. It commits nothing and lists what it wrote, removed and moved. A parked change's branch is not touched. `history/` for `roadmaps/` and `improvements/` follows the scenario "History is kept" (finished roadmaps and closed proposals in a place named as history) with the same choice the plan made for `openspec/`.
- 3.2 `.agents/skills/move-from-old-kit/move.mjs`: if a step of `apply` fails after the branch is made, it says what was done and that deleting the branch `move-to-govkit` undoes it; it never touches the default branch.
- 3.3 `tests/govkit/move-from-old-kit.test.mjs`: the apply tests the Tests section names.
Proof: `node --test tests/govkit/move-from-old-kit.test.mjs` passes, every test.
Where: a worker

### 4. Finish and the report
Realizes: A project on the old kit can be moved to govkit
Read: `.agents/skills/move-from-old-kit/move.mjs`, `tests/govkit/move-from-old-kit.test.mjs`, `govkit/bin/lib/store.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/foot.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/records/capability.md`, `govkit/records/follow-ups.md`
- 4.1 `.agents/skills/move-from-old-kit/move.mjs`: `finish <project folder> --owner "<their words>"` refuses without the owner's words, off the branch `move-to-govkit`, or when the tree no longer matches what `apply` wrote. Otherwise it commits everything on `move-to-govkit` with the owner's words in the message; commits on the project's records branch, with `commitRecords` from `govkit/bin/lib/store.mjs`, one purpose file for each capability and one follow-up for each offered want and each parked change (naming its branch), each in the kit's record form with the owner's words as authority and as the follow-up's owner's words, status offered; and leaves the default branch where it was.
- 4.2 `.agents/skills/move-from-old-kit/move.mjs`: the report, printed by `finish` in plain words: what was moved (each old spec to its capability, with counts), what was kept as history (the folders under `history/`), what was dropped (each requirement and its reason), and what is left for the owner (the follow-ups offered, the changes parked, the places that name the old kit, and the merge of `move-to-govkit` into the default branch, which needs their own yes).
- 4.3 `tests/govkit/move-from-old-kit.test.mjs`: the finish test the Tests section names.
Proof: `node --test tests/govkit/move-from-old-kit.test.mjs` passes, every test.
Where: a worker

### 5. The guide and the documents
Realizes: A project on the old kit can be moved to govkit
Read: `.agents/skills/move-from-old-kit/move.mjs`, `.agents/skills/openspec-explore/SKILL.md` (the skill file's form), `govkit/rules/capabilities.md`, `govkit/trace.md`, `govkit/docs/placement.md`, `AGENTS.md`
- 5.1 `new: .agents/skills/move-from-old-kit/SKILL.md`: the guide the Documentation section names, with a `name` and `description` header; it checks every command and refusal it names against `move.mjs` as built.
- 5.2 `govkit/trace.md`: the row the Documentation section names.
- 5.3 `AGENTS.md`: in this repository's own part only, the "What is where" lines the Documentation section names.
Proof: `node govkit/bin/check-cards.mjs` prints "no problems".
Where: a worker

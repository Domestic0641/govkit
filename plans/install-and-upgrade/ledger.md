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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: install-and-upgrade
action: plan-review
route: findings
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 7167a563b
summary: The meaning is sound and the level is right, but six points in the tasks need correcting before the work starts: where a release is published, what a project's agent is told, which code carries out an update, one false count, and two scenarios with no named test.
reviewer: independent · claude-bridge/claude-fable-5-2
level: review
meaning-unchanged: yes

## Read
The plan and its ledger at 7167a563b, the purpose of `distribution`, the item release-install-update, and the research record on the `records` branch: the questions 10 and 11 and the report 13 that answers them (the packet printed only question 11). In the repository: `bin/govkit`, `govkit.yaml`, `.gitignore` and `.git/info/exclude`, `git remote -v` and the tags, `govkit/bin/govkit.mjs` (verbs, `kitRoot`), `govkit/bin/render.mjs --static` (its output), `govkit/bin/lib/` `paths.mjs`, `store.mjs`, `config.mjs`, `integrate.mjs`, `complete.mjs` (publication), `launch.mjs` (model roles), `legacy/bin/install.mjs`, `legacy/bin/agents-block.mjs`, `tests/govkit/fixtures.mjs`, `govkit/design.md` (capability table), `govkit/trace.md`, `AGENTS.md`, the items project-defined-processes and move-from-old-kit, the purpose of `project-processes`, `capabilities/` (eight files), and the rule `independent-review`. No test was run.

## Do the tasks carry the whole meaning and nothing more?
Each of the fifteen scenarios has a task: the release scenarios in task 2, the install, update, version and kept-apart scenarios in task 1 (1.2 to 1.4), the documents in task 3. Nothing in the tasks goes beyond the meaning, except that task 3.4 states a count that will not be true (finding 5).

Every file a Read line names exists (checked each path). The files marked `new:` do not exist yet, as they should not. The two proofs of tasks 1 and 2 are each one named test file on scratch repositories, of a fit size. The proof of task 3 (`check-cards.mjs` prints "no problems") does not read `design.md`, `trace.md` or a document, so it shows only that nothing else broke (a note; the delivery review reads the documents).

A cheap executor can do task 2 and task 3 as written, apart from findings 1 and 5. Task 1 leaves two things open that the executor would have to decide and that are hard to change once releases are in use: what the rules block tells a project's agent (finding 2) and which release's code carries out an update (finding 4). All three Where lines say "a worker", which is right: none is a small edit. Tasks 1 and 2 both edit `govkit/bin/govkit.mjs` and `govkit.yaml`, and task 2 reads task 1's new file, so they must run one after the other (a note).

## Are the Tests and Documentation sections sound?
Tests: five tests, each naming the behaviour, the regression it guards and why it is the cheapest faithful check. They are built on a scratch copy of this checkout's `govkit/` folder, so they exercise the code being changed and would catch a path missing from the list of what a release holds. Scratch repositories are justified here, since the behaviour is about repository shape; `tests/govkit/fixtures.mjs` already removes them on failure. The release test pushes only to a local bare remote. Two scenarios the plan marks "Confirmed by: proof" have no test named for them: "Which version" and "Working files are ignored" (finding 6). "No documentation map" and "The project's own files" are covered by the before-and-after comparison of the install test.

Documentation: each of the three documents names its file, its reader, its kind and its point. The file and the point are right for `design.md` and `trace.md`. For `govkit/docs/install-and-update.md` the reader is "the owner, and an agent bringing a project onto the kit", but the list of what a release holds leaves out `docs`, so the document never reaches a project, where the update, the version and each refusal are met (finding 3).

## Are the stated risks true, and what was left out?
- "The kit's commands run from any folder they are copied to": true by reading. `govkit.mjs` and `render.mjs` find the kit from their own location, and no card, rule, standard, template or command refers to `docs/`, `audit/`, `trace.md`, `needs.md`, `PLAN.md`, `tests/` or `legacy/` (searched).
- "git and Node 20 or later, on Linux": nearly true. The kit uses `import.meta.dirname` in three places, which needs Node 20.11 (a note). Windows is stated as left out.
- "A new project needs no records branch before its first command": true by reading. `store.mjs` returns nothing when the branch is absent, and the test fixtures start every flow from a repository without one. The plan's fallback, that the install creates the branch if it is needed, would break the scenario "Nothing is committed"; it should not be taken without the planner (a note).
- "The install damages `AGENTS.md`": limited as claimed, provided every refusal is checked before the first write, which task 1.2 says ("refuses, changing nothing").
- "A release cut from code that does not work in a project": limited as claimed by the first test. It does not cover what a project's agent needs to be told (finding 2).
- "`bin/govkit` already exists as something else": covered by task 1.2.

Left out:
- Where a release goes. This repository's only remote is `legacy`, the old kit's repository; there is no `origin` (finding 1).
- An update is carried out by the release already in the project, which replaces its own running files. A defect in an early release's update code then stays in every project that holds it, and a failure half-way leaves a mixed kit (finding 4).
- After an install nothing is committed, and a change's worktree is made from the default branch, so the kit works in a change only once the owner has committed the install. The install's last line and the document should say so (a note).

Research: the report 13 covers the surfaces the meaning touches, and I checked its main claims against the repository (the launcher, the block's markers and source, `.govkit/` ignored only through `.git/info/exclude`, the settings file's keys, the old installer's refusals). One surface it does not draw out: how to run the kit is told to an agent only in the hand-written part of this repository's `AGENTS.md`, not in the generated block (finding 2). The plan cites the research as `#11`, which is the open question about hosted projects; what it relies on is in report 13, answering question 10 (a note).

## Can the tasks deliver the meaning and serve the purposes?
Yes, once the findings are settled. The meaning delivers the item: its four requirements and fifteen scenarios are the item's, word for word in substance, and the "Not included" lists agree. It serves the purpose of `distribution` (one command to install, one to update, the project's files untouched, the version can be asked for). One part of the purpose is served only weakly: "an agent in a project, to know which files are the kit's and must not be edited" (findings 2 and 3).

The alternatives shown to the owner leave out one the research found: running the kit from one shared place with a pinned version, with no copy in the project. The item, already approved, asks for the kit's files in the project and a refusal on an edited file, so the choice is settled; I raise no finding.

Other capabilities: `capabilities/` holds no requirement about publishing or about where the kit sits, and nothing in the eight files is made untrue by these commands. The line added to the project's `.gitignore` is a write to a project file, but the item asks for it in its own scenario and the plan's table names it.

## Is the plan's level right?
Yes: review. Toward a deeper review: new code that writes into other projects, a new capability, an author judging its own design. Toward a lighter one: an install or an update commits nothing, refuses rather than overwrites, the first targets are scratch and test projects (the five real projects come with a later item), and the owner confirms four scenarios with their own eyes. There are several credible designs, but the owner settled the main choice with the item, so a challenge would add little. The reason under Why is right.

## What could be improved
- A project cannot choose its own models without editing a kit file · why: `config/model-roles.yaml` is read only from the kit's folder and is in the list of what a release holds, so a project that edits it is refused its next update · seen: `govkit/bin/lib/launch.mjs` line 15, plan task 1.1 · for: distribution
- A research report does not close the questions it answers, and a packet can carry the question without its report · why: questions 10 to 12 still read "status: open" after report 13, whose `answers` line says "1, 2, 3"; the plan cited `#11` and this review's packet printed only that question · seen: `research.md` on the `records` branch, entries 10 to 13 · for: research
- This repository has no `origin` remote, so nothing the kit publishes leaves the host · why: completion and the planned release both publish only to `origin`; the owner may want one before the first release is cut · seen: `git remote -v` shows only `legacy` · for: distribution

## Findings
- [corrected] Task 2.1 pushes the tag "to the remote when there is one", and the Decisions record "this repository's address" as where the kit came from. The only remote here is `legacy`, the old kit's repository, so a release would publish govkit's tags and history there, and installs would record that address. Name the remote (`origin` only, as completion does; with none, the tag stays local, the release says so, and the install records the folder) · evidence: `git remote -v`; plan task 2.1 and the decision "Where an update gets the release from"; `govkit/bin/lib/complete.mjs` line 142 · touches: tasks · why: task 2.1 pushes to origin only, else the tag stays local; task 1.2 records origin's address or the folder
- [corrected] The rules block the install writes does not tell a project's agent how to run the kit or that the kit's files are not to be edited. `render.mjs --static` gives the default routes and the six always-on rules only; in this repository the command (`bin/govkit next`, `start`, `status`) is explained in the hand-written part of `AGENTS.md`, which a project does not get. The old kit's block carried a run line for this. Task 1.2 should say what the block holds beyond the rendered rules · evidence: output of `node govkit/bin/render.mjs --static` (no mention of `bin/govkit`); `legacy/bin/agents-block.mjs` `RUN_LINE`; `AGENTS.md` "Changes through govkit" · touches: tasks · why: task 1.2 names the lines the block holds before the rendered rules
- [corrected] The document for users, `govkit/docs/install-and-update.md`, is not in a release: task 1.1 leaves `docs` out of the list. Its readers meet the update, the version and every refusal inside a project, where the document is absent. Either ship that one document or put what a project needs where it is shipped · evidence: plan task 1.1 and the Documentation section; documentation standard point 4 · touches: tasks · why: task 1.5: help and every refusal carry in the project what the document says; the document stays in the kit's repository
- [corrected] Task 1.3 does not say which release's code carries out an update. As written, the old release in the project replaces its own running files with the new ones and renders the new block. Say which it is; the safer choice is to unpack the new release aside, let its own code check and replace, and swap only when all is read, so that a defect in an old updater does not stay in the projects and a failure half-way changes nothing · evidence: plan task 1.3; the launcher decision ("runs the project's own copy") · touches: tasks · why: task 1.3: the new release, unpacked aside, does the update and checks everything before changing anything
- [corrected] Task 3.4 has `AGENTS.md` say that `capabilities/` lists ten. After this change it lists nine: this plan's item adds `distribution.md` only, and `project-processes` has a purpose but no requirements file until its own item is delivered. The count should be nine, and the row for `project-processes` in `design.md` (task 3.2) should not imply a file in `capabilities/` · evidence: `ls capabilities` (eight); the items project-defined-processes (wanted, not in this plan) and release-install-update · touches: tasks · why: task 3.4 says nine; task 3.2 marks project-processes as having no requirements yet
- [corrected] Two scenarios marked "Confirmed by: proof" have no test named in the Tests section or in task 1.6: "Which version" (the `version` command, with and without a differing file) and "Working files are ignored" (the line in `.gitignore`, and the kit's working folder not showing as a change). Name them, in the existing install and update tests · evidence: plan, "How each scenario is shown" against the Tests section and task 1.6 · touches: tasks · why: Tests and task 1.6 name the version and the ignore tests
- [note] "Research relied on" cites `#11`; what the plan relies on is report 13, answering question 10 · evidence: `research.md` on the `records` branch, entries 10, 11 and 13
- [note] The kit needs Node 20.11 or later, not 20.0 (`import.meta.dirname`) · evidence: `govkit/bin/govkit.mjs` line 38
- [note] Tasks 1 and 2 both edit `govkit/bin/govkit.mjs` and `govkit.yaml`, and task 2 reads task 1's new file: run them in order, not side by side · evidence: plan tasks 1.5, 1.7, 2.2, 2.4
- [note] The proof of task 3 does not read the documents it writes; the delivery review must · evidence: `govkit/bin/check-cards.mjs` has no reference to `design.md`, `trace.md` or `docs/`
- [note] An update should read the release without bringing the kit's tags or history into the project's own repository (an archive or a temporary clone, not a fetch into the project) · evidence: plan task 1.3
- [note] The install's closing message and the document should say that the install must be committed before a change is opened, since a change's worktree is made from the default branch · evidence: `govkit/bin/lib/action.mjs` line 1000
- [note] If the test of task 1.6 shows a records branch is needed, creating it in the install would break "Nothing is committed"; return it as a finding instead. By reading, it is not needed · evidence: `govkit/bin/lib/store.mjs` `readRecord`; `tests/govkit/fixtures.mjs` `inRepo`

---

entry: 3
kind: plan-review
record: plan-ledger
plan: install-and-upgrade
action: plan-review
route: passed
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 1d5d5fef0
summary: The six corrections are in the tasks as the findings asked; the Meaning is unchanged; no new finding.
reviewer: same context · claude-fable-5-2
level: review
meaning-unchanged: yes


## What was corrected
- Finding 2.1: task 2.1 pushes the tag to `origin` only and leaves it local otherwise; task 1.2 records `origin`'s address or the folder.
- Finding 2.2: task 1.2 names the lines the block holds before the rendered rules (how to run the kit, run it plainly, kit files change only by update).
- Finding 2.3: the document stays in the kit's repository; task 1.5 makes `help` and each refusal carry in the project what a reader there needs. The Documentation line says so.
- Finding 2.4: task 1.3 has the new release, unpacked outside the project, do the update, with every check and read before any write.
- Finding 2.5: task 3.4 says nine; task 3.2 marks `project-processes` as having no requirements yet.
- Finding 2.6: the Tests section and task 1.6 name the version and the ignore tests.
- Notes 2.8, 2.9, 2.11, 2.12, 2.13 were taken into tasks 3.1, 2.1, 1.3, 1.2 and 1.6. Note 2.7 (the research number) is left: it is in the Meaning and misleads nobody who opens the record.

## Checked against
The plan at 315b74beb, tasks 1 to 3 and the Tests and Documentation sections, each against the line of entry 2 that caused it; the Meaning's decisions on the launcher and on where an update gets the release, which the corrections must not contradict, and they do not; `git remote -v` (only `legacy`).

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: install-and-upgrade
action: execute
route: delivered
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 3df5f9af6
summary: install, update and version written; install.test.mjs passes (11 tests)
task: 1
outcome: done
worker: tasks-20261206025548 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/install-manifest.txt` (new, 1.1): bin, cards, records, rules, standards, preamble, config, design.md and itself.
- `govkit/bin/lib/install.mjs` (new, 1.2 to 1.4): `install`, `update`, `applyUpdate`, `versionOf`, the block writer (`locateBlock`, `withBlock`, `blockText`) and the release fetch (`fetchRelease`: a bare clone of the source in a temporary folder, the manifest's paths unpacked with `git archive`; nothing enters the project's repository). Install writes the kit files, `bin/govkit`, the block in `AGENTS.md` (at the top when there is none), `govkit.yaml` only when absent, `/.govkit/` in `.gitignore` when missing, and `govkit/install.json` (version, source = origin address or the folder, commit, sha256 of each kit file and of the block). It commits nothing and its closing message says to commit on the default branch before a change is opened. Update: the installed command finds and unpacks the release, then runs that release's own `govkit.mjs update --apply` in the project; that code collects every problem (edited or missing kit file, edited block, broken markers, open `change/*` branch, same or earlier release) and refuses naming each one, reads every new file and renders the block first, and only then writes. `govkit.yaml`, `capabilities/`, the records branch, the text outside the markers and any documentation map are never touched.
- `govkit/bin/govkit.mjs` (1.5): verbs `install`, `update`, `version` with usage, example and a `help` note that says what happened and what to do; `install` needs no checkout around the folder it is run in beyond the kit's. Four internal options of `update` (`--apply`, `--release`, `--commit`, plus `--from`) carry the release's code to its own update; they are not in the usage line.
- `tests/govkit/install.test.mjs` (new, 1.6) and `govkit.yaml` (1.7): the check lists it.

## Proof observed
`node --test tests/govkit/install.test.mjs`: 11 tests, 11 pass, 0 fail (about 7 s). It covers: the rules block on four small texts (none, one, a marker missing, a marker doubled); a fresh install from a scratch kit repository with two tags (kit files only, no audit/docs/PLAN/needs/trace, nothing committed, the project's own files unchanged, record contents, the closing message); a release installed in a project runs `bin/govkit status`; `.gitignore` and a file under `.govkit/` not showing in `git status`; every install refusal leaves the folder as it was; `version` before and after an edit; update refusals (edited file, missing file, edited block, open change) and a successful update (dropped file removed, new file added, own files unchanged, no tag or ref of the kit in the project, already-current and earlier-release refusals); an unreadable source; `version` in the kit's own repository. No scratch folder was left in /tmp. passed

## Differs from the task
- Update passes the release's code four internal options (`--apply <folder>`, `--release`, `--commit`, and `--from` as the source) instead of a separate entry point; the task says only that the release's code does the update. They are accepted by `update` but not in its usage line.
- On update the launcher `bin/govkit` is written only when it is missing; the task does not say whether an update rewrites it, and the record hashes only the files under `govkit/`.
- The kit's repository is found from the folder `install` is run in, not from the command's own folder, because `bin/govkit` runs a cached copy of the committed kit.
- `release.test.mjs` and the `release` verb are task 2; the `govkit.mjs` edits for them are listed in that entry.

## What could be improved
- A test run that proves no temporary folder is left behind (a runner guard) for the install and release tests · why: each test removes its folders in `after`, but nothing proves it mechanically · seen: `tests/govkit/install.test.mjs`, `tests/govkit/release.test.mjs` · for: distribution
- `bin/govkit` in a project is written once and never refreshed by an update · why: a later release that changes the launcher would not reach projects · seen: `applyUpdate` in `govkit/bin/lib/install.mjs` · for: distribution

## Findings
- [note] A fresh project's first command (`status`) needs no records branch: it ran in a scratch project with no `records` branch and the branch was not created · evidence: `tests/govkit/install.test.mjs`, "a release installed in a project runs"
- [note] The first release (`govkit-v0.1.0`) must be cut from a commit that holds task 1's files, since an install needs `govkit/install-manifest.txt` in the tag · evidence: `govkit/bin/lib/install.mjs`, `fetchRelease`

---

entry: 5
kind: evidence
record: plan-ledger
plan: install-and-upgrade
action: execute
route: delivered
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 3df5f9af6
summary: release command written; release.test.mjs passes (6 tests)
task: 2
outcome: done
worker: tasks-20261206025548 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/release.mjs` (new, 2.1): `release` takes patch, minor or major. It refuses outside the kit's own repository, off the default branch, with uncommitted changes (ignoring `.govkit/`), when the project's check fails, and when a path of the manifest is not in the commit; it announces the check with its time limit before it runs; the next tag is worked out from the highest `govkit-v<major>.<minor>.<patch>` (the first is `govkit-v0.1.0`); an annotated tag is made and pushed to `origin` only, or stays local with a message when there is no `origin`; it prints the tag and the install line.
- `govkit/bin/lib/integrate.mjs`: `defaultBranch` is exported (one word added).
- `govkit/bin/govkit.mjs` (2.2): the verb `release <patch|minor|major>` with usage, example and a `help` note.
- `tests/govkit/release.test.mjs` (new, 2.3) and `govkit.yaml` (2.4): the check lists it.

## Proof observed
`node --test tests/govkit/release.test.mjs`: 6 tests, 6 pass, 0 fail (about 3 s): the next number (first tag, each kind, ignoring other tags); a release with a passing check (annotated, announced, pushed to `origin` and not to a second bare remote, then patch, minor, major in turn); no `origin` (stays local, says so); no tag when the check fails and one once it passes; no tag off the default branch, with uncommitted changes, outside the kit's repository, or for a bad kind; the manifest check. Together with install.test.mjs and usage.test.mjs: 25 pass, 0 fail. passed

## Differs from the task
- The default branch is `origin`'s HEAD when it is set, else `main` or `master` if the repository has one, else the primary checkout's branch (`releaseBranch` in `release.mjs`). `defaultBranch` of `integrate.mjs` alone cannot tell a primary checkout that is on a side branch from the default, so a release cut there would not have been refused.
- A failed push of the tag leaves the tag made locally and says how to push it; the task does not say what happens then.

## What could be improved
none

## Findings
- [note] `release` cuts a tag even when the commit already holds a tag; a second release on the same commit is not refused · evidence: `govkit/bin/lib/release.mjs`

---

entry: 6
kind: evidence
record: plan-ledger
plan: install-and-upgrade
action: execute
route: delivered
date: 2026-12-06
session: 01a242a3-a700-74e7-a63f-316b45176722
authority: none needed
base: 3df5f9af6
summary: documents written; check-cards prints no problems
task: 3
outcome: done
worker: tasks-20261206025548 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/docs/install-and-update.md` (new, 3.1): for the owner and for an agent bringing a project onto the kit; it makes the point that one command each releases, installs, updates and reports the version, which files are the kit's and which the project's, and what each refusal means and what to do (a table of the refusal codes of install, update and release); it says what a host needs (`git`, Node 20.11 or later, `tar`), that nothing is committed, and that an install must be committed on the default branch before a change is opened. It is user documentation, not part of a release. Each claim was checked against `install.mjs`, `release.mjs` and the tests.
- `govkit/design.md` (3.2): the capability table gains `distribution` and `project-processes`, each with its "What it is" line word for word from its purpose on the records branch; the `project-processes` row says it has no requirements yet and names its wanted item `project-defined-processes`.
- `govkit/trace.md` (3.3): a `distribution` table with one row for each of the four requirements.
- `AGENTS.md` (3.4), this repository's own part only: "What is where" names the install and update document, says `capabilities/` lists nine, and names the four new commands in the command list.

## Proof observed
`node govkit/bin/check-cards.mjs` printed `6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems`. The check does not read these documents; I read them back against the code. passed

## Differs from the task
- `govkit/trace.md`: its opening sentence said "eight capabilities"; I changed it to "the kit's capabilities (`capabilities/`)" so that it stays true. 
- `AGENTS.md`: besides the two edits asked for, the command list in "What is where" names `install`, `update`, `version` and `release`.

## What could be improved
none

## Findings
- [note] `capabilities/` holds eight files today; "nine" in `AGENTS.md` and the `distribution` table of the trace are true only once completion adds `capabilities/distribution.md` · evidence: `ls capabilities`; plan task 3.4

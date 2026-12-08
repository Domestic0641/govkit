# Plan ledger: move-keeps-ignored-files

---

entry: 1
kind: approval
record: plan-ledger
plan: move-keeps-ignored-files
action: planning
route: plan written
date: 2026-12-08
session: 01a253d9-deb3-7229-aeb3-acea6359ccb8
authority: approve.
base: cd68e245b
summary: The move carries every history file, whatever the ignore rules
approved: meaning
checked: 2026-12-08T22:54:00.553Z
recorded: 2026-12-08T22:55:22.837Z

## Approved
The Meaning part of plans/move-keeps-ignored-files/plan.md as checked (fingerprint e63583dbca81).
## Shown to the owner
### Wanted: The move carries every history file, whatever the ignore rules

**Why**

The move of dagster-etl stopped before committing: that project ignores a folder named history for its own runtime files, so none of the 4,376 old-kit files moved under history were taken in. Any project with such a rule cannot be moved today.

**What changes**

- Every file the old kit's folders hold in the project's history arrives under history, tracked and byte for byte the same, even when the project's ignore rules would match it.
- The project's ignore rules are not changed by the move.
- Files in those folders that were never tracked stay untracked, as today.

**Why this is the least that does it**

It changes only how the move takes in the files it moved; a smaller fix, such as telling the owner to edit their ignore rules, would change the project's own settings and still fail for files ignored by rules deeper in the folders.

**Changed requirement, in distribution**

#### Requirement: A project on the old kit can be moved to govkit (R5)
A guided, one-time process moves a project from the old kit without losing what the owner decided there.

##### Scenario: Changes in flight
- WHEN a project has a change in flight under the old kit
- THEN the move lists it and does not start until it is finished, or the owner says to park it

##### Scenario: A branch that holds nothing
- WHEN a change's branch has commits the main branch lacks, and merging it into the main branch would change nothing
- THEN the move does not count the branch as a change in flight
- THEN it renames and keeps the branch, and the report lists it with its last commit and asks the owner whether to keep it

##### Scenario: A branch that holds work
- WHEN merging a change's branch into the main branch would change something or would conflict, or the move cannot tell
- THEN the move keeps the branch and counts it as a change in flight
- THEN its refusal says how much the branch holds and names what the owner can decide: finish it under the old kit, park it, or have it deleted on their yes

##### Scenario: Specs become capabilities
- WHEN a project's specs are moved
- THEN each requirement and its scenarios go to a capability, the grouping into capabilities is proposed by the kit's rule for capability boundaries, and the owner approves the capabilities and their purposes

##### Scenario: A divider line in a spec
- WHEN a spec has a `---` divider line standing on its own after a scenario
- THEN the move reads the spec as if the line were not there
- THEN any other line it cannot read still stops the move for that spec, and the survey names it

##### Scenario: Specs that are better regrouped
- WHEN a project's specs overlap, or split one subject across several
- THEN the move proposes how to consolidate or reorganise them, and the owner approves the result

##### Scenario: A spec that looks out of date
- WHEN a spec no longer matches the project as it is
- THEN the move points it out, and the owner keeps, corrects or drops it

##### Scenario: History is kept
- WHEN a project has archived changes, finished roadmaps or closed proposals
- THEN they stay as they are, in a place named as history

##### Scenario: Moved files a project's ignore rules match
- WHEN a file the old kit's folders track matches one of the project's ignore rules once it is under history
- THEN the move still carries it under history, tracked and unchanged
- THEN the project's ignore rules are left as they are

##### Scenario: Unfinished wants
- WHEN a project has unfinished roadmap items or open improvement proposals
- THEN each is offered as a wanted item or a follow-up, and the owner keeps or drops it

##### Scenario: The old kit is replaced
- WHEN the move is carried out
- THEN the old kit's files and its block in the agent instructions are removed, govkit is installed, and the project's own instructions are kept

##### Scenario: Places that call the old kit
- WHEN the project's own code, tests or documents name the old kit's files or commands
- THEN the move lists each place before it starts

##### Scenario: The report
- WHEN a move has finished
- THEN it reports what was moved, what was kept as history, what was dropped and what is left for the owner

##### Scenario: A finish that fails part-way
- WHEN the step that commits the move fails after it has changed something in the project
- THEN it says which of its changes were made before it failed, and how to undo them

**Not included**

- It does not change the project's ignore rules or the line-ending check the move already makes.
- It does not change how the move reads specs, groups capabilities or treats branches.

### Parts affected

- .agents/skills/move-from-old-kit/move.mjs: finish takes in every file the old kit's folders track on the default branch at its place under history, whatever the project's ignore rules, before its byte-for-byte comparison; nothing else is taken in by force · used by: the owner's move of a project (SKILL.md), dagster-etl next
- tests/govkit/move-from-old-kit.test.mjs: a move of a project whose ignore rules match history, and a file inside the old folders, finishes with every moved file committed unchanged and the ignore rules untouched · used by: the project's check

### Tasks

1. finish takes in the moved files whatever the ignore rules
   - after its usual staging, finish adds by force exactly the paths under history that the old folders track on the default branch and that exist in the worktree, read as literal paths (not patterns) and passed on standard input so thousands of paths fit; untracked files in those folders stay untracked, and the byte-for-byte comparison and its refusal stay as they are, with the refusal's hint naming an ignore rule as well as a line-ending rule
   - a project with a top-level ignore rule `history/` and a nested `.gitignore` of `*` inside an old folder (its files tracked by force) is applied and finished; every moved file is on the move branch with its blob unchanged, the ignore files are unchanged, and an untracked ignored file in an old folder is not committed

### The ratings

- Risk: low: a mistake shows at once: finish compares every moved file with the default branch before it commits, and the helper ships in no release
- Openness: low: one clear outcome: take in exactly the moved tracked files whatever the ignore rules
- Reach: low: two parts: the move helper's finish step and its test file

After your yes: it is built by a worker, checked, merged and published as the project's policy says, and you get a report.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: The move carries every history file, whatever the ignore rules (move-keeps-ignored-files).
- It is built by a worker you can see, checked, merged and published as the project's policy says; no further ask is made.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): a worker builds it now, it is checked, merged and published as the project's policy says, and you get a report.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
none open

---

entry: 2
kind: evidence
record: plan-ledger
plan: move-keeps-ignored-files
action: execute
route: delivered
date: 2026-12-08
session: 01a253d9-deb3-7229-aeb3-acea6359ccb8
authority: none needed
base: b53940043
summary: finish now force-adds the old folders' tracked files that ignore rules hide, and a new test covers an ignore-rule project; both pass.
task: 1
outcome: done
worker: tasks-20261208225529 · claude-bridge/claude-haiku-5-5

## Done
- `.agents/skills/move-from-old-kit/move.mjs`, in `finish`: right after the usual `git add -A`, it lists the paths the default branch tracks under `openspec`, `roadmaps`, `improvements` and `.osgk` (NUL-separated, `-z`), keeps those that now exist under `history/`, and runs `git add -f` on exactly those, read as literal paths (`GIT_LITERAL_PATHSPECS=1`) from standard input (`--pathspec-from-file=- --pathspec-file-nul`). Untracked files in the old folders are not touched. The byte-for-byte comparison and its refusal are unchanged; the refusal's hint now reads "a line-ending rule or an ignore rule" and names `git check-ignore -v <file>` as well as `git check-attr -a <file>`.
- `tests/govkit/move-from-old-kit.test.mjs`: one new test in the "at scale" block, named so that `--test-name-pattern="ignore"` selects it. A scratch project has a top-level `.gitignore` of `history/`, and `openspec/changes/archive/.gitignore` of `*` with its files tracked by force. After apply, an untracked ignored file is put into the worktree. After finish, every file that main tracks under `openspec/` is on the move branch under `history/` with the same blob, the untracked file is absent, and both ignore files keep their content.
- Diff: two files, 25 insertions and 1 deletion. Nothing committed.

## Proof observed
`node --test --test-name-pattern="ignore" tests/govkit/move-from-old-kit.test.mjs`: tests 1, pass 1, fail 0. Ran once after the first failure of the test, which was in its own assertion about the top-level `.gitignore` (see below); the rerun after that edit passed. No other test file or the suite was run, as the packet says.
Not verified: that the new test fails against the old `move.mjs`. I did not run that check, because the packet allows a rerun only after a change the proof covers.
Not verified: the other move-from-old-kit tests (apply, finish and the rest), which the packet did not ask me to run.

## Differs from the task
Yes, in one assertion. The packet says "the ignore files are unchanged". The kit's install appends `/.govkit/` to the project's top-level `.gitignore` on every apply (`IGNORE` in `govkit/bin/lib/install.mjs`). So the test asserts that the moved top-level `.gitignore` equals main's content plus that one `/.govkit/` line. The nested `history/openspec/changes/archive/.gitignore` is asserted byte-identical to main's. The planned wording would have failed on install's existing behaviour, which this task does not change.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 3
kind: delivery-review
record: plan-ledger
plan: move-keeps-ignored-files
action: delivery-review
route: passed
date: 2026-12-08
session: 01a253d9-deb3-7229-aeb3-acea6359ccb8
authority: none needed
base: b1dcc13b5
summary: finish force-adds exactly the main-tracked old-folder files at their history/ paths; the test covers a top-level and a nested ignore rule; passed with two notes.
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test --test-name-pattern="ignore" tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 1.6 s
        1..1
    ok 1 - at scale, paths into the old folders, and live work
      ---
      duration_ms: 1202.232292
      type: 'suite'
      ...
    1..1
    # tests 1
    # suites 1
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1559.439665

## Mechanical check
- Size: 2 files changed, +25 -1 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 2): Yes, in one assertion. The packet says "the ignore files are unchanged". The kit's install appends `/.govkit/` to the project's top-level `.gitignore` on every apply (`IGNORE` in `govkit/bin/lib/install.mjs`). So the test asserts that the moved top-level `.gitignore` equals main's content plus that one `/.govkit/` line. The nested `history/openspec/changes/archive/.gitignore` is asserted byte-identical to main's. The planned wording would have failed on install's existing behaviour, which this task does not change.
- Open or note findings in the evidence: none
- Project check: `node --test tests/govkit/*.test.mjs` passed · 283.5 s
- Proof lines: task 1 98d48c3e39ad
- Checked on: code a558c229efd52aa82a100af0cb5c9442758a18b7 · default branch cd68e245bf9dbf40ecaad9f9c2a3b3c7f59bbce5 · project check passed
flags: differs from the task, task 1

## What was read and what the check flagged?
Read the mechanical check, the plan (one task, two parts), the item and its new scenario, the purpose, evidence entry 2, the changed-file list and the diff b53940043..b1dcc13b5 (move.mjs +5 -1, the test file +20, plus the ledger entry the execute route wrote). I also read `git()` in `govkit/bin/lib/git-store.mjs` and `IGNORE` / `withIgnore` in `govkit/bin/lib/install.mjs` to judge the deviation. The check flagged one thing: task 1 differs from the task in one assertion (the top-level `.gitignore` gains the kit's `/.govkit/` line). Proof and project check passed; no unnamed or unchanged files.

## Is each task delivered as planned?
Task 1, yes. 1.1: right after `git add -A`, `finish` lists with `ls-tree -r -z --name-only` what the default branch tracks under the old folders (`MOVED`), maps each to `history/…`, keeps those that exist in the worktree, and runs `git add -f --pathspec-from-file=- --pathspec-file-nul` with the paths on standard input and `GIT_LITERAL_PATHSPECS=1`. That is the exact set the plan names, read as literal paths, and it scales to thousands. `git()` passes `input` and merges `env` over `process.env`, so both arguments take effect. Untracked files are not in the list, so they stay out. The byte-for-byte comparison is unchanged, and its hint now names an ignore rule and `git check-ignore -v`. 1.2: the new test sets a top-level `history/` rule and a nested `*` rule with a file tracked by force. It puts an untracked ignored file into the worktree, finishes, and asserts every main-tracked `openspec/` blob arrives unchanged under `history/`, the untracked file is absent, the nested ignore file is byte-identical and the top-level one is main's content plus `/.govkit/`. The proof passed (1 test, exit 0, 1.6 s) and is small. The project check, `node --test tests/govkit/*.test.mjs`, also passed (283.5 s). The plan has no documents; the code comment and the refusal's hint match the new behaviour. The deviation is sound: `withIgnore` in install.mjs appends `/.govkit/` on every install, which R2 "Working files are ignored" requires. The project's own line is kept, so the scenario "the project's ignore rules are left as they are" holds. Not shown: that the test fails against the old code. Reading it, though, a top-level `history/` rule makes `git add -A` skip every moved file, so the old `finish` would have refused with history-changed.

## Did anything unplanned change?
No. Only the two planned files changed in code, plus the ledger entry the execute route commits. Every hunk is inside task 1.

## Was every action taken covered by an approval?
None taken. The evidence's "Actions that needed a yes" is none. The task's Actions line and the plan's section are both none. Nothing was pushed, installed or run on another project or a Windows host.

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
Yes. Both files are in Parts affected. The ratings still hold: one helper that ships in no release, a guarded comparison before any commit, and two files. Only paths main already tracks under the old folders are forced, so no other file is taken in. The install's `/.govkit/` line is existing behaviour (R2), not a new change, and no other R5 scenario or other requirement is touched. Spec reading, grouping, branches and the line-ending check are unchanged.

## Is each scenario shown by evidence?
Scenario "Moved files a project's ignore rules match": shown. The test's top-level `history/` rule and nested `*` rule both hide tracked files, finish commits each with its blob unchanged, and the ignore rules keep their lines: the nested file is byte-identical, and the top-level one only gains the kit's own `/.govkit/` line from install. The scenario "History is kept" is still shown by the existing finish tests in the passing project check. The item's "You will see: the dagster-etl move finishes with all 4,376 history files" is not shown here. The plan says the redo of that move is a separate step after the merge, asked on its own.
To check: after the merge, redo the dagster-etl move (separately approved); finish should commit, and the move branch should hold all 4,376 files under history/.

## What could be improved
- `finish` skips a moved path when `existsSync` is false, which follows symlinks, so a tracked dangling symlink in the old folders would not be force-added and the move would stop with history-changed instead of carrying it · why: the comparison then names an ignore or line-ending rule that is not the cause · seen: move.mjs finish, the `forced` filter · for: distribution

## Findings
- [note] The test asserts that the top-level ignore file is main's content plus `/.govkit/` rather than unchanged, because install adds that line (R2); the project's own rules are kept, which is what the scenario asks · evidence: evidence entry 2 "Differs from the task"; govkit/bin/lib/install.mjs `withIgnore`
- [note] The dagster-etl move (item's "You will see") is not shown by this delivery; the plan leaves it to a separate step after the merge · evidence: plan "Actions that need a yes"

---

entry: 4
kind: completion
record: plan-ledger
plan: move-keeps-ignored-files
action: completion
route: accepted
date: 2026-12-08
session: 01a253d9-deb3-7229-aeb3-acea6359ccb8
authority: approve.
base: 1ccb50199
summary: accepted on the owner's yes at the plan: move-keeps-ignored-files
outcome: accepted

## Scenarios
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · Changes in flight: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · A branch that holds nothing: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · A branch that holds work: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · Specs become capabilities: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · A divider line in a spec: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · Specs that are better regrouped: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · A spec that looks out of date: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · History is kept: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · Moved files a project's ignore rules match: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · Unfinished wants: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · The old kit is replaced: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · Places that call the old kit: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · The report: accepted on the delivery review: its check judged the scenario shown by evidence
- move-keeps-ignored-files · A project on the old kit can be moved to govkit · A finish that fails part-way: accepted on the delivery review: its check judged the scenario shown by evidence

## Waived
none

## Follow-ups raised
- when-an-item-changes-a-requirement-the-t-20261208 · open · for owner-approvals · When an item changes a requirement, the text shown to the owner gives only the scenarios that are new or changed, not the whole requirement
- finish-skips-a-moved-path-when-existssyn-20261208 · offered · for distribution · `finish` skips a moved path when `existsSync` is false, which follows symlinks, so a tracked dangling symlink in the old folders would not be force-added and the move would stop with history-changed instead of carrying it

## Not accepted
none

## Integrated
- Merged: 1ccb50199 (change/move-keeps-ignored-files) into main
- distribution: changed R5 · A project on the old kit can be moved to govkit
- Items delivered: move-keeps-ignored-files

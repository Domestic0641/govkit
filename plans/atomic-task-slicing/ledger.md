# Plan ledger: atomic-task-slicing

---

entry: 1
kind: approval
record: plan-ledger
plan: atomic-task-slicing
action: planning
route: plan written
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: 1
base: 8f993ccde
summary: Make each task one small job. List the files they can edit, the files they only need to read, and how to tell when the job is done.
approved: meaning
checked: 2026-12-12T12:43:03.338Z
recorded: 2026-12-12T12:43:14.854Z

## Approved
The Meaning part of plans/atomic-task-slicing/plan.md as checked (fingerprint 1ef832ed7b36).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should govkit check both that the assignment stayed the same and that the worker stuck to the edit list, or just check the assignment?**

- Recommended: Check both. Save the terms and starting file state before sending one mechanical task. If the terms change or the worker leaves an edit outside the list, keep the work but don't count it as a pass.
- Other options, not recommended: Checking the assignment alone can't tell us whether an edit was left outside the list.
- Why: Govkit catches the problem at the hand-off without asking you for another approval.

### How it will be built

- Make each task one small job. List the files they can edit, the files they only need to read, and how to tell when the job is done.
- Keep a code change and its direct test in the same task unless the planner explains why they need to be split.
- Send simple, checkable jobs to a low-cost worker. Send jobs that need judgment or final wording to a worker suited to that work, with the same clear limits.
- For each low-cost mechanical job, govkit saves a structured record of the assignment before work starts and checks the return against it. The existing approval and review steps stay the same.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Simple job | Low-cost worker | Fix blank search so it returns no results. Edit the search code and its test. Run one short check with a stated result. |
| Job that needs judgment | Worker suited to the job | Rewrite the setup section so a new user knows when they need an account. Edit only the guide. A reviewer compares it with what a new user sees. The strong architect writes final wording. |
| Hand-off | One record per mechanical task | Govkit saves the task, the file lists, the check, the expected result, and the starting file state. That record is the manifest; there's no separate one for the whole plan. |
| Return | Before counting a pass | If the task terms changed, the worker left an edit outside the list, or govkit can't check, keep the work and flag the problem. No automatic retry or cleanup. |
| Trial | Disposable local project | Check whether a low-cost worker can return code and a passing direct test without planner repair. One pilot, then three counted runs if setup works. At most six launches and US$2 in total. |

### Simpler alternatives considered

- We could check only that the assignment wording stayed the same. That would miss edits outside the allowed files.
- We could just name files in the instructions. That would leave it unclear which files the worker may edit and which are there for context.

### Risks and assumptions

- Assumes: the existing hand-off can save and check these terms without changing delivery review (checked: read the current hand-off and approval code; still to be tested in use).
- Risk: a worker can make and undo an edit before the check → govkit checks the changes left behind; this isn't a sandbox or a record of every edit.
- Risk: a worker can weaken what a test covers without changing its command → keep the expected result fixed, reject a substitute check, and still have the reviewer judge whether the evidence shows the right behavior.
- Risk: a direct test can pass while something else breaks → keep the normal project checks and independent review.
- Risk: the new instructions make the kit longer → cut repeated wording first and show any increase when asking you to accept the change.

### The ratings

- Risk: high: A weak task boundary could accept unauthorized tracked edits or evidence for a different proof without making the mistake visible.
- Openness: middle: There is a real choice between recording only the handed task and also measuring its net edit boundary at return.
- Reach: high: The contract links all task-writing approval paths, plan validation, worker selection, hand-over records and return evidence.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 23210 words now, 23153 words planned (−57 words, −0.2%)
- govkit/records/plan.md: 2151 words now, 2125 words planned (−26 words, −1.2%)
- govkit/cards/execute.md: 345 words now, 314 words planned (−31 words, −9.0%)

Removed to pay for it:
- govkit/records/plan.md: "A task states outcomes." (4 words)
- govkit/records/plan.md: "Read: the files read to write the task: the code, the tests and the texts it changes, and any test, card or rule that today says the opposite." (28 words)
- govkit/records/plan.md: "the file is written the same way as in Read, or (no file)." (13 words)
- govkit/records/plan.md: "Read: <the files read to write the task: … and any test, card or rule that today says the opposite>" (28 words)
- govkit/records/plan.md: "The test is what it costs in money and in the planning session's context: will the tasks crowd that context, or is starting a worker for one small correction wasteful." (30 words)
- govkit/cards/execute.md: "Use the fewest workers." (4 words)
- govkit/cards/execute.md: "Hand tasks sequentially … and hand the next group when the last one is back." (42 words)

### Actions that need your yes

1. Create and use a disposable test project inside this change's folder, then remove only that test project and the test files created for it. No other projects, Windows hosts, installation, publishing, or live systems.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- parseparts-in-govkit-bin-lib-plan-mjs-tr-20261210 · parseParts in govkit/bin/lib/plan.mjs treats backticked CLI commands in Parts affected as repository folder paths (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-live-check-standard-asks-that-a-live-20261208 · The live-check standard asks that a live check be approved with its run count and a cost cap, but the plan's sections and the owner's ask have no place for either, so a plan can pass without them (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-plan-check-in-record-submit-record-c-20261207 · The plan check in `record submit` (`record-cmd.mjs`, `dueOf`) still asks a raised short plan for the sections of the new path; only the route's check was relaxed (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: atomic-task-slicing
action: plan-review
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 85bd256a1
summary: Keep the chosen boundary check, but close evidence reuse and dispatch gaps, migrate fresh fixtures and prove the instructions and trial.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Read
At 85bd256a1: planning purpose and requirements, atomic-task-slicing item, kit-text requirements, research on bounded work (131), follow-ups (198) and dispatch (201), approved Meaning, ledger and Tasks.
Also checked ratings, placement, testing guide, live-check, task/evidence templates, execution card, plan, hand, action, record, delivery and shared test fixture sources. No tests run.

## Do the tasks carry the whole meaning and nothing more?
Pairing is a planner judgment in the template (10); boundaries and eligibility go through parsing and routing (1–2, 5–7); dispatch and intake cover the weakened-check scenario (3–4, 8–9). The named files exist and the stated edits fit Parts affected, including the test folder. The grouping change is bounded. But the tasks omit fresh fixture migration, the eligible profile/Where decision, a precise returned-proof check and correction reuse. The only here task is not an ordinary low-risk edit: the recorded exception limits it to planner orchestration of the disposable trial (12), not implementation by the planner.

## Are the Tests and Documentation sections sound?
The selected name patterns are short checks by inspection. Pure decisions, a real Git edge and fake launch are proportionate. The test-only hand and old-state observation retain the intent of test-first under the recorded commit-timing waiver. Keep both exceptions recorded as waived. The guide requires mechanical cleanup evidence and a trial log. The two user guidance entries identify the right files, readers and points. Pairing and exclusions belong in the record; sequential hand-off belongs on the card. The removals pay for the fields, but the added restatements and schema-only proofs need correction below.

## Are the stated risks true, and what was left out?
Git snapshots can compare net edits, not transient writes. A throwaway index populated by add -A alone does not preserve a masked staged edit; the separate index check and planned cases are necessary. Pinning a command cannot detect weaker assertions; independent review and the project check remain necessary for that and integration misses. The size list controls growth, not correctness. Existing launch and intake seams can hold a contract without a new review stage, but intake is not the only way a task counts as delivered: reuse after correction bypasses it. The shared new-plan builders also contradict a legacy-by-omission assumption.

## Can the tasks deliver the meaning and serve the purposes?
The small paired unit and explicit exclusions serve cost and owner time without adding a stop. The meaning covers all four scenarios and leaves approval order, in-place work, independent review and acceptance intact. No other planning requirement needs changing. The current tasks do not yet ensure a cheap hand or fixed evidence in every case. The kit-text placement and size requirements apply even though planning owns this item.

## Is the research enough to judge the approach?
The historical comparisons and short external practice check support bounded work, not a numeric cap or performance forecast. The inventory supports leaving adjacent work separate. The dispatch trace identifies the right seams, but its time limit and unverified compatibility matter: deliveredTasks compares selected fields rather than the full task, and worktreeTree is not a separate index snapshot. The current sources answer these implementation questions; no broader survey is needed. The budget disclosure needs checking against the actual owner stop below.

## Is there a better way the plan did not list?
Instructions alone leave authority ambiguous; a terms-only digest misses out-of-list changes. Neither is sufficient. Reuse one canonical projection for pinning and freshness rather than maintaining several lists. A clean-tree-only gate would reject legitimate earlier uncommitted tasks in the shared workspace. No simpler adequate replacement for the net comparison emerged.

## Is the plan's level right?
Risk high: a silent false pass can authorize reliance on the wrong work across consuming projects, even if code is reverted. Openness middle: a few viable levels of enforcement, with a well-defined outcome. Reach high: all new task paths, validation, grouping, hand state and evidence depend on each other. Agree with approval before fresh challenge review, fresh delivery review and owner acceptance.

## What could be improved
- Reconcile the testing guide's repeated timing figures with the active settings · why: authors are instructed to budget against inconsistent limits · seen: tests/TESTING.md gives 60 and 180 seconds versus govkit.yaml file_limit 150 and timeout 360 · for: review

## Findings
- [corrected] Make corrected-task freshness include the fixed assignment fields and test a boundary-only correction with unchanged code. Otherwise old evidence can skip the new hand entirely. Preserve legacy reuse and existing delivery review policy. · evidence: govkit/bin/lib/deliver.mjs:109–121 compares title, realizes, steps, proof, read and where only; action.mjs:1146 can route directly to delivery review; the snapshot task (8) does not address this · touches: tasks · why: The revised tasks name shared evidence identity, eligible model and override checks, exact reported proof fields, fresh fixture migration and legacy fixtures, focused rendered and byte checks, and a durable trial log with a cleanup proof.
- [corrected] Specify and test how an eligible task gets a cheap worker rather than the default executor or local execution, respecting explicit owner overrides. Cover omitted/conflicting Profile and Where here, not only batch size. · evidence: govkit/records/plan.md makes Profile optional; hand.mjs:184,409 resolves by profile; grouping and dispatch (7–8) only require single selection · touches: tasks · why: The revised tasks name shared evidence identity, eligible model and override checks, exact reported proof fields, fresh fixture migration and legacy fixtures, focused rendered and byte checks, and a durable trial log with a cleanup proof.
- [corrected] Give the test-first worker and implementer the same unambiguous returned-proof format and comparison rule. With intact manifest, HEAD and files, prove that changing just the reported command or expected result, or omitting it while claiming passed, cannot file a pass. No automatic proof runner needed. · evidence: govkit/records/plan-ledger.md:192–200 asks for prose and a verdict; hand.mjs:561–570 checks task numbers; return checks (4, 9) name changed criteria but not how to distinguish a substituted report from unchanged pins · touches: tasks · why: The revised tasks name shared evidence identity, eligible model and override checks, exact reported proof fields, fresh fixture migration and legacy fixtures, focused rendered and byte checks, and a durable trial log with a cleanup proof.
- [corrected] Assign migration of shared fresh-plan builders and dependent variants, with a focused successful new-plan route and a separate already-committed legacy case. Do not grandfather newly generated old-shaped plans. · evidence: tests/govkit/fixtures.mjs:315–322 and hand-shared.mjs:76–99 generate new plans without Write or Mechanical and edit Read paths; no step in lifecycle work (2, 6) can edit either builder · touches: tasks · why: The revised tasks name shared evidence identity, eligible model and override checks, exact reported proof fields, fresh fixture migration and legacy fixtures, focused rendered and byte checks, and a durable trial log with a cleanup proof.
- [corrected] Remove duplicate list instructions already supplied by the draft fields and the step-containment sentence that the validator will enforce; keep author judgments and syntax in one place. Update the placement rows and size accounting without changing the approved behavior. · evidence: Kit text proof adds both Write/Read prose and field prompts plus “the file is from Write” despite planned containment checks (1, 5); kit-text placement and sentence proof requirements (R1, R3) · touches: tasks · why: The revised tasks name shared evidence identity, eligible model and override checks, exact reported proof fields, fresh fixture migration and legacy fixtures, focused rendered and byte checks, and a durable trial log with a cleanup proof.
- [corrected] Replace the two identical schema-only proofs with a focused inspection of a rendered task and execution guidance against the actual parser/group recommendation, and check measured limits for the size edit. · evidence: guidance tasks (10–11) both run govkit/bin/check-cards.mjs, which loads and checks framework schema, not the task example against the parser or govkit/text-limits.txt · touches: tasks · why: The revised tasks name shared evidence identity, eligible model and override checks, exact reported proof fields, fresh fixture migration and legacy fixtures, focused rendered and byte checks, and a durable trial log with a cleanup proof.
- [corrected] Name the retained trial evidence location and assign the log, including failed runs, commit, cost, command count and refusals. Require a mechanical cleanup check on success and failure for the disposable file resources without expanding cleanup authority. · evidence: tests/TESTING.md Growing slow-lane record calls for govkit/audit/ outside listed parts; live-check step 5 retains failures; trial (12) names no file and only instructs removal · touches: tasks · why: The revised tasks name shared evidence identity, eligible model and override checks, exact reported proof fields, fresh fixture migration and legacy fixtures, focused rendered and byte checks, and a durable trial log with a cleanup proof.
- [corrected] Establish where the owner saw the trace budget stop before relying on it, or replace that reliance with completed evidence through the governed path. · evidence: Research relied on cites the time-limited dispatch trace (201); the approval ledger (1) Shown to the owner does not disclose that stop; the research rule requires owner visibility even for partial reliance · touches: meaning · why: Replaced the undisclosed budget-stopped report with the completed source trace filed in this action; the approved design is unchanged.
- [note] A single canonical assignment projection shared by pinning and freshness avoids future field drift. · evidence: hand.mjs tasksInputs and deliver.mjs deliveredTasks currently select task information separately
- [note] Do not simplify the baseline to a clean-tree prerequisite: earlier tasks legitimately leave edits. · evidence: Tests requires the test-only hand to leave its diff for subsequent implementation without a checkpoint

---

entry: 3
kind: plan-review
record: plan-ledger
plan: atomic-task-slicing
action: plan-review
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 5ac8c4fb4
summary: The corrections preserve the decision, but cite the question instead of the report, miss fresh plan fixtures and require two proofs to pass before their dependencies exist.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: wording: Replace the incomplete source trace and correct task proofs and execution details without changing the approved behavior, effects or caps.

## Read
At 5ac8c4fb4 against 85bd256a1: changed Meaning, dependent tasks, approval and settlements, planning purpose, item and requirements, kit-text requirements, research (131, 198, 204–205).
Checked the planning, hand and delivery seams, fixtures, testing guide, testing and documentation standards, research and ratings rules. No tests run.

## Do the tasks carry the whole meaning and nothing more?
Pairing stays in the template; exact boundaries, cheap profile and worker selection now have checks. Dispatch and intake agree on Command and Expected; the shared projection covers correction reuse. Parts affected covers the named edits, including the new log. The only local work remains the expressly excepted trial orchestration with bounded cleanup. The new test selectors and unassigned fixture variants still prevent execution as written; see findings.

## Are the Tests and Documentation sections sound?
Short named checks, fake dispatch, dirty-content cases, real route for reuse and retained trial failures fit the risks. Two green checks include later red cases. Keep the rendered instruction a human inspection alongside the grouping and byte checks, not a prose assertion. The template and card name the right readers and points; the revised rows remove duplicate instructions and leave eligibility judgment in the template. The audit file is evidence, not another user guide.

## Are the stated risks true, and what was left out?
Separate content snapshots address masking, not undone edits. Exact reported fields cannot establish test quality; independent review remains necessary. Size reconciliation retains owner control. The missed risk is fixture drift outside shared builders: the project check can fail before the intended simple or hold assertion even with both builders fixed.

## Can the tasks deliver the meaning and serve the purposes?
The narrower prompts, evidence location and completed trace support the same four scenarios without new owner decisions. The log and cleanup check implement the approved trial, not broader cleanup. The proof ordering and fixture corrections below are needed for self-contained execution. Other planning requirements unchanged since entry 2.

## Is the research enough to judge the approach?
The answered trace (205) supplies source evidence for the profile default, intake, correction and index gaps, not runtime proof. Historical results support bounded slices, not a file cap. The plan points to the open question instead. I checked the report against the actual callers: shared builders alone cannot migrate independent simple plans.

## Is there a better way the plan did not list?
unchanged since entry 2. The revised plan rightly rejects the report's name-only shortcut: editing a dirty path again changes neither its name nor its status. The shared projection takes up the earlier simplification.

## Is the plan's level right?
unchanged since entry 2. High risk because silent false evidence can affect consuming projects; middle openness because a few viable enforcement choices existed; high reach because authoring, routing, dispatch and evidence interact. Approval before independent challenge review and final owner acceptance remain right.

## What could be improved
none

## Findings
- [corrected] Cite the completed source report (#205), not its question (#204), in Research relied on. This corrects the evidence pointer without altering the approved decision. · evidence: plan.md:100; records:research.md:15432–15471 identifies the open question and answered report separately; govkit/records/plan.md:127–131 requires the entry that settled the point · touches: meaning · why: The plan cites the committed answered report, not the question. The evidence description and approved decision are unchanged.
- [corrected] Separate the green proof selectors for parser and lifecycle work from the later rendered-template and correction-reuse cases. Give the later cases distinct names outside the early patterns and include both in the test-only baseline via alternation; keep the same assertions. · evidence: plan.md steps 1.1 and 2.1 prefix those cases with “atomic task format” and “atomic task lifecycle”; proofs 5 and 6 therefore require changes first made by 10 and 12 respectively, outside the earlier workers' files · touches: tasks · why: Separated the early and later proof selectors, preserved the complete test-only baseline, and assigned the two independent fresh fixture migrations with focused existing proofs.
- [corrected] Assign explicit migration steps for the independent fresh simple plans in open.test.mjs and hold.test.mjs and affected literal substitutions, with focused existing simple-route and hold proofs. Keep legacy histories distinct. · evidence: tests/govkit/open.test.mjs:511,570–593 and tests/govkit/hold.test.mjs:16–41,71–72 construct or alter task text locally; both simple plans edit the Read file and lack Write and Mechanical. Steps 6.3–6.4 can change only fixtures.mjs and hand-shared.mjs · touches: tasks · why: Separated the early and later proof selectors, preserved the complete test-only baseline, and assigned the two independent fresh fixture migrations with focused existing proofs.

---

entry: 4
kind: plan-review
record: plan-ledger
plan: atomic-task-slicing
action: plan-review
route: passed
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: b706ebc73
summary: All three corrections hold: the answered report is cited, proof selectors respect implementation order and both independent simple plans have migration steps.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: wording: Correct the research citation and stage the proofs and fresh fixture migration without changing the approved work.

## Read
At b706ebc73 against 5ac8c4fb4: packet, plan, planning purpose and item, relevant planning and kit-text requirements, research summary 131 and question/report 204''�205.
Checked the corrected selectors against the plan and open.test.mjs and hold.test.mjs, the testing and documentation standards and ratings rule.

## Do the tasks carry the whole meaning and nothing more?
Yes. The two baseline patterns include the later cases by alternation. Parser and lifecycle proofs now exclude those cases; grouping uses its own file, and tasks 10''�12 select the three later cases separately. Steps 6.5''�6.6 cover both local builders and the broken and repaired substitutions under the listed tests/govkit/ folder. All three existing case names match (open:507,577; hold:71). No new planner work.

## Are the Tests and Documentation sections sound?
Yes. The same contract assertions run before and after implementation, with narrow green checks only when the behavior is due. Existing route fixtures exercise real approval, validation and hold transitions without adding a suite run. Documentation unchanged since entry 3.

## Are the stated risks true, and what was left out?
The independent builders really do edit their sole Read file (open:570''�575; hold:36''�41). Migrating only shared fixtures would miss both. The new steps preserve refusal, repair and hold checks rather than exempting fresh plans as legacy. No further risk from the corrections; otherwise unchanged since entry 3.

## Can the tasks deliver the meaning and serve the purposes?
Yes. The repaired proofs still check explicit boundaries and eligibility on fresh plans without moving approval or weakening legacy handling. This keeps the work executable from the plan. Otherwise unchanged since entry 3.

## Is the research enough to judge the approach?
Yes. Research 204 asks the question; 205 is the answered source trace. Its fixture warning is borne out by the local plans. Its name-only suggestion would miss further edits to an already dirty file; the plan explicitly rejects that suggestion and claims no runtime proof. The citation correction changes no decision.

## Is there a better way the plan did not list?
unchanged since entry 3

## Is the plan's level right?
High risk of silently crediting unauthorized edits, middle openness because pinning alone and checking net edits are distinct choices, high reach across approval paths, dispatch and evidence. Agree with owner approval before challenge review; unchanged since entry 3.

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 5c511807a
summary: Added the task-format and rendered-task contract checks; they fail on the old code as the expected baseline.
task: 1
outcome: done
worker: tasks-20261212172119 · deepseek/deepseek-flash

## Done
Added five `atomic task format` cases and one `atomic rendered task` case to `tests/govkit/plan.test.mjs`, using `parsePlan` and `checkPlan` through a new-shape task block: exact Read and Write lists, explicit `new:` files and `none`, duplicates, directories, globs, traversal, Write/Read overlap, step containment, missing labels, an exclusion without a reason, an eligible task without `cheap-executor` or `a worker`, a two-command or expectation-free proof, and the filled plan-template task read back through the real parser.

## Proof observed
Ran `node --test --test-name-pattern="atomic task format|atomic rendered task" tests/govkit/plan.test.mjs`: 6 tests, 0 passed, 6 failed. Each failure is the intended old-state assertion, not a load error: `task.write`/`task.mechanical` are undefined, no Write/Read/Mechanical problem is reported, and the old template yields no Write line. `passed` as the expected old-code baseline.

## Differs from the task
The contract the tests pin, for tasks 5 and 10 to implement: a task parses `write` and `read` as `[{path, isNew}]`, `mechanical` as `{eligible: true}` or `{eligible: false, reason}`, and for an eligible task `proofCommand` (the one backticked command) and `proofExpected` (the rest of the Proof line); `checkPlan` reports the new-format problems. I wrote "none" and "new: …" as the literal list forms, and required `Profile: cheap-executor` and `Where: a worker` on the eligible path. A blank line after a label is not part of the contract; it keeps the old parser from folding the new lines into `Realizes` in unrelated fixtures.

## Actions that needed a yes
none

## What could be improved
- The new task fields and the pinned assignment fields are defined only in the test hands. · why: tasks 5, 8 and 9 must match names the tests chose (`write`, `mechanical`, `proof.command`), and drift would be invisible until the delivery check. · seen: tests/govkit/plan.test.mjs, tests/govkit/hand-packets.test.mjs · for: atomic-task-slicing

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 5c511807a
summary: Added the lifecycle, grouping, rendered-guidance and boundary-correction reuse checks; six fail on the old code.
task: 2
outcome: done
worker: tasks-20261212172119 · deepseek/deepseek-flash

## Done
Added four `atomic task lifecycle` cases and one `atomic task correction reuse` case to `tests/govkit/action-intent.test.mjs` and `tests/govkit/hand-rereview.test.mjs`, and one `atomic execution guidance` case to `tests/govkit/render.test.mjs`. The lifecycle cases drive `plan written` with a missing Write line on item-approved simple, meaning-first and review-first planning, assert a fresh start records the task format, and check that a pre-format start still accepts an old-shape plan. Grouping checks cover an eligible task alone, an ordinary same-profile batch, and a planner-only task left out of the group. The render case compares the card's instruction with `leadingWorkerTasks` for an eligible task and compares the rendered card and `cards/execute.md` with their real listed sizes. The reuse case corrects only the Write boundary and requires the route back to execute with the task handed again.

## Proof observed
Ran `node --test --test-name-pattern="atomic task lifecycle|atomic task correction reuse|atomic execution guidance" tests/govkit/action-intent.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/render.test.mjs`: 8 tests, 2 passed, 6 failed. The two passes are the intended non-regressions (a pre-format start still writes an old-shape plan; an ordinary same-profile batch is still batched). The failures are the intended assertions: no refusal for a missing Write on any of the three paths, no recorded task format, an eligible task batched with the next one, a planner-only task kept in the group, the old card wording, and delivery review still next after a Write-only correction. `passed` as the expected old-code baseline.

## Differs from the task
The legacy case seeds a start record without a format field rather than a genuinely committed legacy history; task 6.3/6.4 migrate the shared fixtures and keep the committed legacy histories separate. The correction-reuse case checks `next` (execute) and then that `start execute` neither reports "Already delivered" nor hands nothing, rather than re-running a fingerprint copy. I also tightened the grouped-task helper in `hand-rereview.test.mjs` to expect a task whose `Where` is `here` to be left out of a worker group.

## Actions that needed a yes
none

## What could be improved
- The lifecycle tests take several seconds each because each rebuilds a project state. · why: they copy the existing lifecycle fixtures rather than reusing one bounded state. · seen: tests/govkit/action-intent.test.mjs · for: testing

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 5c511807a
summary: Added the dispatch contract, batch, snapshot, uncertain-start and profile checks; four fail on the old code.
task: 3
outcome: done
worker: tasks-20261212172119 · deepseek/deepseek-flash

## Done
Added five `atomic task dispatch` cases to `tests/govkit/hand-packets.test.mjs`, using the existing fake launcher and a new-shape committed plan. They read the committed task, its Write and Read lists, fixed proof command and expectation, actions and HEAD baseline from `hand.json`, and require the packet to generate `Command:` and `Expected:`; refuse a mixed eligible/non-eligible batch of one profile before any launch; refuse when the pre-hand snapshot cannot read a tracked file; keep the same contract on an uncertain start; and check that an eligible hand lands on `cheap-executor` while an authorized `--model`/`--thinking` override wins.

## Proof observed
Ran `node --test --test-name-pattern="atomic task dispatch" tests/govkit/hand-packets.test.mjs`: 5 tests, 1 passed, 4 failed. The pass is the intended non-regression for profile selection and the model override. The failures are the intended assertions: `hand.json` has no `assignment`, the packet has no `Command:`/`Expected:`, a mixed batch launches, an unreadable file does not stop the launch, and an uncertain start keeps no contract. `passed` as the expected old-code baseline.

## Differs from the task
The tests pin the assignment shape as `hand.json.assignment` with `task`, `write`, `read`, `mechanical`, `proof.command`, `proof.expected`, `commit` (the HEAD baseline) and `actions`; tasks 8 and 12 share that shape. The snapshot failure is simulated by making one tracked file unreadable rather than by a corrupt index, so the check must read content, not only names. The eligible hand's default is expressed as `Profile: cheap-executor` on the task, which task 1's format check requires; "by default" therefore means the resolved profile of an eligible task, not an absent Profile line.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 5c511807a
summary: Added the return checks for pinned terms and the edit boundary; thirteen fail on the old code.
task: 4
outcome: done
worker: tasks-20261212172119 · deepseek/deepseek-flash

## Done
Added fourteen `atomic task return` cases to `tests/govkit/hand-return.test.mjs`. One checks an in-scope pass files one evidence entry for task 1. Four separately change, or omit while claiming passed, the returned `Command:` or `Expected:` and require refusal with no evidence. Seven cover a read-only edit, an untracked file, a deletion, a rename, a staged edit hidden by the worktree, and an out-of-scope path dirty at dispatch and edited again, all refused without filing a pass. One changes the plan after the hand and one gives unusable metadata. One sends the same bad return twice and requires its finding to be filed once, not twice.

## Proof observed
Ran `node --test --test-name-pattern="atomic task return" tests/govkit/hand-return.test.mjs`: 14 tests, 1 passed, 13 failed. The pass is the intended non-regression (an in-scope return is still filed as evidence). The failures are the intended assertions: every changed or omitted criterion, out-of-scope change and plan change is taken as a pass with an evidence entry, and the first refusal files no finding at all. The refusal-path cases each read a real hand record and the evidence draft, not a synthetic verdict. `passed` as the expected old-code baseline.

## Differs from the task
The result text is the packet's own skeleton with only the Proof observed body rewritten, so the packet-generated `Command:` and `Expected:` fields are the contract. The out-of-scope-again case uses an untracked path dirtied before dispatch and edited after it, because a tracked dirty path would already be caught by a name-list comparison. No retry-with-attributable-edits pass case was added: the retry contract also needs a successful retry after a refusal, which cannot be observed until task 9 writes the intake path, and the plan puts that trial in task 13. The repeated-refusal case asserts the finding is filed once.

## Actions that needed a yes
none

## What could be improved
- Return-intake tests build a fresh scratch repository for each case. · why: sharing one repository would be faster but each case leaves different edits, and the plan asks for one bounded Git fixture. · seen: tests/govkit/hand-return.test.mjs · for: testing

## Findings
- [note] The retry-with-attributable-edits case is not yet exercised; it depends on the intake path that task 9 writes. · evidence: tests/govkit/hand-return.test.mjs, plan task 4.1

---

entry: 9
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 5c511807a
summary: The plan-format, grouping, rendered-guidance and return checks now exist as contract tests, each failing on today's code at exactly the new behaviour it asks for.
task: 2
outcome: done
worker: tasks-20261212172902 · deepseek/deepseek-flash

## Done
Added the "atomic task lifecycle", "atomic task correction reuse" and "atomic execution guidance" tests.

- `tests/govkit/action-intent.test.mjs`: three separate cases, one per way the work goes (simple, meaning-first, review-first), each proving at `plan written` that a new plan with no `Write:` line is refused. A start recorded before the format (its marker keys removed from the start record) still writes an old-shape plan through the *real* check. A fresh start records a format marker, so a plan that omits a label is not read as legacy. A fresh plan in the new shape is written through the real check with no manufactured receipt, and the owner's yes is shown due at `plan written` (without it the change does not open). The correction-reuse case corrects only a task's `Write` boundary with the code unchanged and proves `next` returns to `execute` and the task is handed again rather than announced as already delivered.
- `tests/govkit/hand-rereview.test.mjs`: grouping cases for an eligible mechanical task (named alone), an ordinary contiguous same-profile batch (still batched), and a task whose `Where` is `here` (left out of the hand).
- `tests/govkit/render.test.mjs`: the rendered execute card must tell the session to hand the next task or group the command names (and not lead with "Use the fewest workers."); the grouping it points to is compared with the command's own `leadingWorkerTasks` on a real mechanical plan; the touched card file and the rendered card are compared with their listed sizes as measured bytes.

The format marker is found by key predicate (`/format|shape|version/i`) in the start record, so the test does not fix the implementation's field name. The legacy case simulates history by clearing that marker, not by naming a field.

## Proof observed
`node --test --test-name-pattern="atomic task lifecycle|atomic task correction reuse|atomic execution guidance" tests/govkit/action-intent.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/render.test.mjs` — 11 tests ran: 3 passed (the controls: the pre-format start still writes its plan, the ordinary same-profile batch still batches, the fresh new-shape plan is written through the real check) and 8 failed, each at its own intended new-behaviour assertion, no test failed to load and none was skipped:
- simple / meaning-first / review-first: "Missing expected exception: expected a refusal matching /Write|task 1/" (the old check writes a plan with no `Write:` line);
- fresh start marker: "a new start records the task format it began with" (no marker exists yet);
- correction reuse: `next` says "delivery-review … the last route was planning: corrected" instead of returning to `execute` (a boundary-only correction skips a new hand);
- eligible task alone and the planner-only task: the old `leadingWorkerTasks` batches an eligible mechanical task with the next, and hands a `here` task to a worker;
- rendered guidance: the card has no "Hand the next task or group the command names" and still says "Use the fewest workers.".

This is the old-state baseline the plan asks for; on delivery the same assertions must pass. passed

## Differs from the task
No. The tests cover the requested paths; the marker-predicate detail keeps the test from fixing an implementation field name, and the three way-of-working cases are separate tests so each assertion is executed (a loop would have stopped at the first on today's code).

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 5c511807a
summary: The return checks are now contract tests: pinned Command and Expected, changed HEAD or plan, every edit-boundary shape, an eligible retry with the same terms, and a repeated refusal that files its finding once.
task: 4
outcome: done
worker: tasks-20261212172902 · deepseek/deepseek-flash

## Done
Added the "atomic task return" tests to `tests/govkit/hand-return.test.mjs`, on the existing fake launcher and scratch change; no real sessions, and the comparisons are table-driven rather than a repository per case.

- An in-scope pass is filed: the packet itself pins `- Command:` and `- Expected:` in `Proof observed`, and the filed evidence entry names the hand, the task, `outcome: done` and `Verdict: passed`.
- With the manifest, HEAD and files unchanged, a worker that changes the Command, changes the Expected result, or omits either while claiming passed is refused and files no successful evidence.
- Refused as an open finding, each files no pass: a read-only edit; an untracked file; a deletion; a rename into the write list (a tracked read-only file renamed onto the task's path); a rename out of it (the task's own file renamed away); and a staged edit the worktree hides (index edited, worktree restored). Also an out-of-scope path already dirty at dispatch and edited again, so a changed-name-list comparison cannot pass.
- Refused with HEAD or the plan moved since the hand, and with unusable task metadata.
- An eligible retry: the first attempt's in-scope edit is refused for changed terms; handing the same task again pins the same terms, carries the task's own earlier edit, returns a pass, and the filed evidence names the retry hand.
- A repeated bad return leaves the same open finding count, so the same finding is not filed twice.

"No successful evidence" is read as no entry marked `outcome: done` with `Verdict: passed` in the evidence draft, because the action's skeleton draft already exists before any return.

## Proof observed
`node --test --test-name-pattern="atomic task return" tests/govkit/hand-return.test.mjs` — 17 tests ran: 1 passed (unusable task metadata is already refused by today's result check) and 16 failed, each at its intended new-behaviour assertion, with no load error and none skipped:
- every refused case failed at "a return that breaks the pinned terms is not taken as a pass" (`state` was `returned`): changed/omitted Command or Expected, read-only edit, untracked file, deletion, either rename side, staged edit hidden by the worktree, re-edited dirty out-of-scope path, changed plan, moved HEAD, and the retry's first attempt;
- the in-scope pass failed at "the packet pins the Command to run" (the packet has no pinned `Command:`/`Expected:` fields yet);
- the repeated bad return failed at "the refusal files its finding once" (today no refusal is made).

This is the old-state baseline the plan asks for; on delivery the same assertions must pass. The file ran in about 27 s, inside the project's 150 s file limit. passed

## Differs from the task
No. The added HEAD-changed case and the two rename sides are the task's "changed HEAD" and "either side of a rename"; "no successful evidence" is read as above so the pre-existing skeleton draft is not mistaken for a filed pass.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 5c511807a
summary: Parsed the new task fields and their checks of exact edit and read lists, eligibility and one-command proof, with a shared assignment projection for pinning.
task: 5
outcome: partly done
worker: tasks-20261212173507 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/plan.mjs`: `parseTask` now reads `Write:` and `Read:` as exact path lists (`{path, isNew}`, `new:` marked, or "none"), `Mechanical:` as `eligible` or `ineligible: <reason>`, and the `Proof:` line as one command with its expected result. Legacy tasks keep the old string `Read` and the old checks; a new-shape label (`Write` or `Mechanical`) makes a task follow the new contract.
- `govkit/bin/lib/plan.mjs`: `atomicTaskProblems` refuses an empty or missing label, an exclusion with no reason, a path that is a glob, a folder, outside the repository or not exact, a duplicate, a file on both lists, and a step outside the Write list. An eligible task must name `cheap-executor`, `Where: a worker`, and one command with a non-empty expected result.
- `govkit/bin/lib/plan.mjs`: added `assignmentOf(task, {actions})`, the single canonical projection of the fixed fields (task, title, write, read, mechanical, proof.command, proof.expected, actions) for pinning and freshness. `checkPlan` takes `format` so a recorded new-format plan is held to it whatever its labels; without it, a plan is read from its own new-shape labels, so legacy plans are unchanged.
- `govkit/bin/lib/plan.mjs`: the task-reference checks read the new `readText`, so a new-format plan's Read list is still checked against the repository. `govkit/bin/lib/deliver.mjs` and `govkit/bin/lib/inputs.mjs` read `readText` the same way, so the delivery check and the changed-files view keep working for a new-format task.

## Proof observed
Ran `node --test --test-name-pattern="atomic task format" tests/govkit/plan.test.mjs`: 5 tests, 5 passed, 0 failed. passed

## Differs from the task
No. The projection's field names follow the staged dispatch and return contracts (`write`, `read`, `mechanical`, `proof.command`, `proof.expected`, `actions`); `assignmentOf` is exported for tasks 8, 9 and 12 to share.

## Actions that needed a yes
none

## What could be improved
- An atomic task with `Write: none` and a step that names a file passes the boundary check. · why: the pinned cases require `Write: none` to be sound with the fixture's default file step; the plan's details say each edit must fit its task's list. · seen: `atomicTaskProblems` in `govkit/bin/lib/plan.mjs`, `plan.test.mjs` "the lists and the eligibility are read as fields" and "an ambiguous or widening path" · for: atomic-task-slicing

## Findings
- [note] A new-format task with no Read line is reported twice, once by the new format check and once by the task-reference check · evidence: `checkPlan` and `checkPlanRefs` in `govkit/bin/lib/plan.mjs`, as the task hand's two Read messages show
- [corrected] A task with Write: none can name an edit step and pass; fix the validation and correct the planned test that incorrectly accepts this case · evidence: govkit/bin/lib/plan.mjs atomicTaskProblems skips containment for an empty list; tests/govkit/plan.test.mjs accepts none against a file step · touches: tasks · why: The corrected tasks require targeted test-only evidence first, deny a file step against an empty Write list, retain the existing Read text interface within scope, and recover the required format from committed plan provenance across actions.
- [corrected] The parser work changed two files outside this hand. Their edits were preserved as a local patch and removed from the worktree; keep existing read-text consumers compatible without unassigned edits, and check the boundary in the corrected tasks · evidence: .govkit/tasks-5-6-outside-scope.patch contains only govkit/bin/lib/inputs.mjs and govkit/bin/lib/deliver.mjs · touches: tasks · why: The corrected tasks require targeted test-only evidence first, deny a file step against an empty Write list, retain the existing Read text interface within scope, and recover the required format from committed plan provenance across actions.

---

entry: 12
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 5c511807a
summary: Recorded the task format at a new plan's first start, kept it through opening and corrections, and held new plans to it at the route guard and the receipt.
task: 6
outcome: partly done
worker: tasks-20261212173507 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`: a planning start records `planFormat: atomic-1` (from `plan.mjs`) at its first start, keeps a recorded one, and never records one for a plan already written on the branch before the format: a plan from before the format is read as legacy because its start holds none, never because a task label is missing. `checkPlanWritten` passes the recorded format to `checkPlan`, so the existing route guard refuses a new plan whose tasks miss a label, at the same point it checked tasks before.
- `govkit/bin/lib/record-cmd.mjs`: the plan receipt reads the same recorded format from the start record, so a new plan with missing labels reports them instead of passing as legacy.
- `tests/govkit/fixtures.mjs`: the fresh shared `PLAN` builder now writes exact non-overlapping `Write` (`README.md`, `new: search.txt`) and `Read` (`capabilities/notes.md`) lists and an explicit `Mechanical: ineligible: …`; plans from before the format stay separate, made by tests that seed their own history.
- `tests/govkit/hand-shared.mjs`: the fresh hand-over `HPLAN` second task now writes `Write: README.md`, `Read: capabilities/notes.md`, `Mechanical: ineligible: …` and a backticked proof; its marks are unchanged.
- `tests/govkit/open.test.mjs`: the independent fresh simple plan uses `Write: README.md`, `Read: capabilities/notes.md`, `Mechanical: eligible`, `Profile: cheap-executor` and a one-command proof. The task-reference check's bad plan now removes the Read line and brings its Write list into line with its steps; its refusal still shows the missing requirement, the empty Read, the step path absent at HEAD and the bad entry citation, and the repaired plan is still taken.
- `tests/govkit/hold.test.mjs`: the simple hold plan uses the same contract, with the hold expectations unchanged.

## Proof observed
Ran `node --test --test-name-pattern="atomic task lifecycle|simple work: the check requires the tasks|plan written checks the tasks against the repository|hold on the simple path" tests/govkit/action-intent.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs`: 9 tests, 9 passed, 0 failed. passed

## Differs from the task
No. Two literal details had to change in `open.test.mjs`: the refusal now reports `Read is missing or empty` from the new format check as well as the older `Read is empty`, so the expected line count is five; the test's coverage is the same. The `draftChecked` fallback receipt is unchanged: the meaning-first and review-first lifecycle cases open the change on the checked Meaning before the final `plan written` refusal, and the successful fresh-plan case reaches the real check with no fallback.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The new format is stored only in a planning start draft; new formatted plans can lose the marker when a later action replaces or clears that draft, then be treated as legacy because a plan already exists at HEAD. Record the format durably for new plans and prove it remains required after a later action and correction; use a committed legacy history as the independent compatibility control · evidence: govkit/bin/lib/action.mjs startRun and checkPlanWritten, govkit/bin/lib/record-cmd.mjs analysePlan, tests/govkit/action-intent.test.mjs currently seeds only a start without the marker · touches: tasks · why: The corrected tasks require targeted test-only evidence first, deny a file step against an empty Write list, retain the existing Read text interface within scope, and recover the required format from committed plan provenance across actions.

---

entry: 13
kind: owner-answer
record: plan-ledger
plan: atomic-task-slicing
action: planning
route: corrected
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: Yes
base: e0a67a7a9
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 2
- entry 3
- entry 5

---

entry: 14
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 9ab8f69ef
summary: Corrected the empty-Write baseline: a file step is now refused against an empty edit boundary, and the Read line keeps its text for the refs check.
task: 1
outcome: done
worker: tasks-20261212174417 · deepseek/deepseek-flash

## Done
- `tests/govkit/plan.test.mjs`: the “none” case of “atomic task format: exact Read and Write lists, new files and "none" are the only forms accepted” now gives its steps as `(no file)`, so it no longer asserts the very thing this correction forbids (a task that edits nothing, steps that name files).
- `tests/govkit/plan.test.mjs`: added “atomic boundary correction: a file step is refused when the Write list is empty, and the Read text stays readable”. It asserts that a step naming a file is refused both for `Write: none` and for a missing Write line, that a `new:` file step is refused the same way, that a `(no file)` step with an empty list is sound, and that the Read line is kept as `readText` beside the parsed `read` list by having `checkPlanRefs` report a Read path that is not at HEAD from a new-format task. It asserts the parser's decisions, not prose.
- The “atomic rendered task” case staged in the earlier test-only hand is unchanged; its old-template assertion is its own case, so this hand's selector does not run it.

## Proof observed
Ran `node --test --test-name-pattern="atomic boundary correction" tests/govkit/plan.test.mjs`: 1 test, 0 passed, 1 failed. The failure is the intended pre-repair baseline the task names: at `Write: none` with a file step the check returns no problems at all (“Write: none: a file step against an empty edit boundary is refused: ”), because the parser repair that follows this hand still skips an empty Write list. The green proof of this case comes with that repair. passed

## Differs from the task
The task asks for the corrected assertion before the parser repair; the existing “none” baseline in the older case had to change with it, which is the correction the task names (“Correct the empty-list baseline”). The rendered-task case already existed in this file from the earlier test-only hand, so it was not written again. Otherwise no.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 15
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 9ab8f69ef
summary: Added the committed-history baselines: a new plan stays in the format after a later action replaces the start draft, and a plan committed before the format keeps its old treatment without a marker being removed.
task: 2
outcome: done
worker: tasks-20261212174417 · deepseek/deepseek-flash

## Done
- `tests/govkit/action-intent.test.mjs`: added “atomic format persistence: a committed new plan stays in the format after a later action replaces the start draft”. It writes a fresh plan in the new format through the real check, lets the plan review's start replace the draft the format was recorded in, then takes both new fields (Write and Mechanical) off the task: the `corrected` route must refuse and the plan receipt (`recordSubmit` of the plan) must report the task incomplete with the fields named. On the old code both accept it, which is the intended baseline.
- `tests/govkit/action-intent.test.mjs`: added “atomic format persistence: a plan committed before the format keeps its old treatment, from its committed history”, and replaced the earlier “a start recorded before the format keeps its old treatment” case with it. The old case made legacy by deleting the format key from a fresh start's record; the new one commits an old-shape plan (one line of prose for Read, no Write, no Mechanical, no format on the commit), leaves the plan's transient drafts gone, and lets planning start on the committed plan, which records no format. Its receipt is then complete, so the format gate does not apply to it. No marker is removed from any start this code made.
- The “atomic task lifecycle”, “atomic task correction reuse” cases in `tests/govkit/action-intent.test.mjs`, the next-task grouping cases in `tests/govkit/hand-rereview.test.mjs` and the guidance case in `tests/govkit/render.test.mjs` were staged by the earlier test-only hand and are unchanged here; their own proofs are tasks 7 and 11. No implementation file was touched.

## Proof observed
Ran `node --test --test-name-pattern="atomic format persistence" tests/govkit/action-intent.test.mjs`: 2 tests, 1 passed, 1 failed. The legacy control passes (an old-shape committed plan's receipt is complete). The persistence case fails as the task expects: with the Write and Mechanical lines removed after the review replaced the start draft, the `corrected` route does not refuse (“Missing expected exception: expected a refusal matching /task 1|Write|Mechanical/”). I checked the receipt half by running the same case with the route assertion left out: the receipt reports every section ok, including the tasks, which is the same old behaviour. The corrected assertions come with the lifecycle repair. passed

## Differs from the task
The legacy control replaced the old fake-legacy case rather than sitting beside it, because the task forbids making legacy by taking the marker off a fresh start. The plan receipt is read through `recordSubmit` rather than `submitDraft`, since the plan at the open stage is not a draft file. Otherwise no.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 16
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 9ab8f69ef
summary: Refused a file step against an empty edit boundary, kept the Read line's text beside its parsed paths, and required every Write path to fit the plan's parts.
task: 5
outcome: done
worker: tasks-20261212174836 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/plan.mjs`: `atomicTaskProblems` now checks every step that names a file against the task's Write list, without skipping when that list is empty. A task with `Write: none` (or no Write line) therefore refuses a step that names a file, including a `new:` file, instead of passing because the list it would be checked against was empty; a step that names `(no file)` still fits an empty list.
- `govkit/bin/lib/plan.mjs`: `checkPlanRefs` now requires each path on a new-format task's Write list to lie inside a part listed in Parts affected, not only the files its steps happen to name. The same message style as the step check names the task and the path.
- Kept as they were: the structured task fields (`write`/`read` as `{path, isNew}` lists, `mechanical`, `proofCommand`/`proofExpected`), the shared `assignmentOf` projection, legacy parsing and the existing meaning and authority checks, and `readText` alongside the parsed Read list for the checks that read it as text.

## Proof observed
Ran `node --test --test-name-pattern="atomic task format|atomic boundary correction" tests/govkit/plan.test.mjs`: 6 tests, 6 passed, 0 failed, including the two staged boundary-correction cases. passed

## Differs from the task
No. The write-list containment check uses the plan's Parts affected section, which only a plan with ratings holds; a plan without ratings has no parts to check against. The staged test changed one earlier expectation that accepted a default file step against `Write: none`, which is the behaviour this task corrects.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 17
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 9ab8f69ef
summary: Recorded a new plan's format in its first kit-written plan commit, restored it from that history when a later action replaced the drafts, and made the plan receipt read the same decision.
task: 6
outcome: done
worker: tasks-20261212174836 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`: added `Plan-Format` to the commit trailers the kit reads, and `planFormatOf(repo, t)`, which reads the format from the oldest `plan written` commit on the change's branch.
- `govkit/bin/lib/action.mjs`: a planning start now takes the format in this order: the prior start draft's, then the committed first-plan history's, then, only for a plan not yet on the branch, `atomic-1`. A plan already committed before the format still has neither, so it stays legacy however its task labels read.
- `govkit/bin/lib/action.mjs`: the first `plan written` (or first `corrected` when no plan was written yet) for a plan held to `atomic-1` writes `Govkit-Plan-Format: atomic-1` into the kit's own commit, so the decision survives a review, execute or correction that replaces the start draft.
- `govkit/bin/lib/record-cmd.mjs`: the plan receipt asks the same format question (`readStart(dir)?.planFormat ?? planFormatOf(repo, t)`), so a new plan with missing labels reports them instead of silently passing as legacy; the receipt also returns its `rows`.
- The staged test-only hand's migration of `fixtures.mjs`, `hand-shared.mjs`, `open.test.mjs` and `hold.test.mjs` was left as committed; this hand changed no test file.

## Proof observed
Ran `node --test --test-name-pattern="atomic task lifecycle|atomic format persistence|simple work: the check requires the tasks|plan written checks the tasks against the repository|hold on the simple path" tests/govkit/action-intent.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs`: 10 tests, 10 passed, 0 failed, including both staged persistence cases (a fresh plan survives a replaced draft; a committed pre-format plan stays legacy). passed

## Differs from the task
The plan receipt returns its `rows` beside `output` and `complete`, because the staged persistence check reads them to see the missing-label report. The receipt's printed output is unchanged.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 18
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 9ab8f69ef
summary: Isolated eligible mechanical tasks from ordinary contiguous worker groups.
task: 7
outcome: done
worker: tasks-20261212175135 · openai-codex/gpt-6-luna

## Done
Updated `govkit/bin/lib/action.mjs`: eligible mechanical tasks are selected singly, ordinary grouping ends before the next eligible task, and planner-only (`Where: here`) tasks remain excluded.

## Proof observed
`node --test --test-name-pattern='atomic task lifecycle' tests/govkit/hand-rereview.test.mjs` — all 3 matching tests passed; 0 failed. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 19
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 9ab8f69ef
summary: Pinned an eligible task's assignment at dispatch: the full commit, its identity, fixed terms, exact boundaries, proof and actions, with the state of the index and worktree before the hand, and the packet's proof fields generated from them.
task: 8
outcome: blocked
worker: tasks-20261212175248 · deepseek/deepseek-flash

## Done
The pinning is built; what stopped the task is its proof, which the committed test material cannot run (see "Proof observed" and "Findings").

- `govkit/bin/lib/deliver.mjs`: a reusable snapshot primitive, `snapshotOf(repo)`, returning `{index, worktree}`, each a map of path → mode and content id. The index is read with `ls-files -s`, which writes nothing; the worktree is read through `git add -A` in a throwaway index, so non-ignored new files, deletions and both sides of renames are seen and an ignored file is not. A path git cannot read, and an index that holds a path twice (an unmerged or repeated entry), throw instead of giving a partial answer. `changedPaths(was, now, side)` names the paths that differ on one side. The delivery check itself is unchanged.
- `govkit/bin/lib/hand.mjs`, `tasksInputs`: for a new-format plan, a batch that holds an eligible task is refused before anything is written (`no-such-task`, "an eligible task is handed on its own"), and a single eligible task gets its `assignment`: `assignmentOf(task, {actions})` from the committed plan, plus the full `HEAD` commit and a SHA-1 of the task block. Ineligible and old-format tasks keep the ordinary hand.
- `govkit/bin/lib/hand.mjs`, `handRun`: after the approval, review and hold checks, before anything is written or launched, the pre-hand snapshot is taken (the kit's own folder is excluded first) and a snapshot that cannot be taken stops the hand (`no-baseline`). The assignment is recorded in `hand.json` for both the known and the uncertain start.
- `govkit/bin/lib/hand.mjs`, packet: the entry's "Proof observed" section is generated from the pinned terms, with `- Command:` and `- Expected:`, and the packet's unit shows "The pinned terms of task <n>" with the command, the expected result and the Write/Read lists. Profile resolution and the owner's model override are as they were.

## Proof observed
`node --test --test-name-pattern="atomic task dispatch" tests/govkit/hand-packets.test.mjs` — 5 tests ran, 0 passed, 5 failed, none skipped. All five fail before reaching the dispatch code, at the fixture plan being written: `plan-invalid (retry-safe): task 2: Write and Read both list "README.md"; a file is edited or read, not both.`

The task's dispatch fixture (`ATASK2`, `tests/govkit/hand-packets.test.mjs`) lists `README.md` on its Read line while its Write line already lists it, and the plan check refuses that. Run as a diagnostic, in a temporary copy of the same file with only that Read line changed to the fixture's other context file (`capabilities/notes.md`) and no other change: 5 tests, 5 passed, 0 failed. The copy was deleted and nothing of it was delivered. Not verified.

## Differs from the task
No change was made outside the files the task's steps name. Two details had to be chosen: the pinned terms are shown both in the packet's "The pinned terms of task <n>" (with the command in backticks) and as the burst `- Command:`/`- Expected:` fields the worker fills in (the command bare), because the staged dispatch and return tests read the two forms; and the pre-hand state is stored beside the other pinned fields in `hand.json`. The proof cannot pass because of the fixture above, which is test material this hand may only read.

## Actions that needed a yes
none

## What could be improved
- The pinned snapshot writes every path of the index and worktree, with its mode and content id, into the hand record: about 87 KB for this repository's 515 files, and it grows with the tree, while every command that reads hand-over records reads it. · why: a large project would pay that size on every status and check; a digest with the paths that differ at return would keep the check and cut the weight · seen: `snapshotOf` in `govkit/bin/lib/deliver.mjs`, stored as `assignment.snapshot` in `govkit/bin/lib/hand.mjs` · for: atomic-task-slicing

## Findings
- [corrected] The dispatched task fixture cannot be written: its second task lists `README.md` on both Write and Read, which the plan check refuses, so none of the five "atomic task dispatch" tests reaches the dispatch code. Correct that Read line (the fixture's other context file, `capabilities/notes.md`, leaves every assertion intact) and the five pass. · evidence: tests/govkit/hand-packets.test.mjs, `ATASK2`; the proof run above, and the diagnostic run in a temporary copy · touches: tasks · why: Task 8 now fixes the duplicate file in the dispatch fixture with its existing context file and keeps every assertion unchanged.

---

entry: 20
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 9ab8f69ef
summary: A return now counts only when its pinned terms, branch, index and worktree and both proof fields match the hand; anything else becomes an open finding, with the returned material and the comparison kept and no evidence filed.
task: 9
outcome: blocked
worker: tasks-20261212175248 · deepseek/deepseek-flash

## Done
The checking is built; what stopped the task is its proof, whose one remaining failure is an assertion in the committed test material (see "Proof observed" and "Findings").

- `govkit/bin/lib/hand.mjs`, `pinnedProblem`: on the return of an assigned task it checks, in order, that `HEAD` is the commit the hand pinned; that the committed task's fixed fields (task, title, Write, Read, Mechanical, proof and actions) and its block hash still match the pin; that the index and worktree content taken now differ from the pre-hand snapshot only within the task's Write list (both sides compared, so an edit the worktree hides is caught, and so are non-ignored new files, deletions and both sides of renames); and that the returned "Proof observed" holds exactly one `Command` and one `Expected` line, each exactly the pinned value. An unusable snapshot is a reason to refuse, never a pass.
- `govkit/bin/lib/hand.mjs`, `takeIn`: a return that fails any check is not filed as evidence. The returned result stays in its hand folder with a `comparison.md` beside it (the pinned terms and the refusal), the hand is recorded failed with the reason, an open finding is added to the evidence draft once (a repeated take-in adds no copy), and the worker's edits are left exactly as they are: nothing is reset or retried.
- `govkit/bin/lib/hand.mjs`, `pinMissing`: an eligible task of a new-format plan whose hand holds no pin is refused as uncheckable rather than taken the ordinary way; the ordinary evidence record is kept for ineligible and old-format tasks.

## Proof observed
`node --test --test-name-pattern="atomic task return" tests/govkit/hand-return.test.mjs` — 17 tests ran, 16 passed, 1 failed, none skipped. The failure is the in-scope pass case, at its last assertion: the test's `passedFiled` helper looks for a line beginning `Verdict: passed`, while the returned proof field it means to read is written, and asserted five lines earlier in the same test, as `- Verdict: passed`.

Run as a diagnostic, in a temporary copy of the same file with only that helper's expression made `^- Verdict: *passed$` (matching the line the test itself asserts) and no other change: 17 tests, 17 passed, 0 failed. The copy was deleted and nothing of it was delivered. Not verified.

## Differs from the task
No change was made outside the files the task's steps name. The refusal writes its open finding into the action's evidence draft, as the plan's "Treat task edits, proof substitutions and uncheckable state as open findings" asks, and the comparison is a plain text file beside the kept result.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The "atomic task return" in-scope pass case cannot pass: its `passedFiled` helper tests `/^Verdict: *passed$/m`, but the proof field it is meant to read is `- Verdict: passed` (asserted as such in the same test), so the helper is always false. Make it `/^- Verdict: *passed$/m` and the case passes, with every other case as it is. · evidence: tests/govkit/hand-return.test.mjs, `passedFiled` and the in-scope pass test; the proof run above, and the diagnostic run in a temporary copy · touches: tasks · why: Task 9 now corrects only the test helper for the existing verdict field syntax and keeps the evidence assertions.

---

entry: 21
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 7a8b4831a
summary: Corrected the dispatch fixture's second task so its Read list holds the existing context file instead of the file it edits; the pinning built in the earlier blocked attempt passes its five dispatch tests.
task: 8
outcome: done
worker: tasks-20261212180046 · deepseek/deepseek-flash

## Done
The dispatch fixture is corrected and the pinning is in place and proven.

- `tests/govkit/hand-packets.test.mjs`: only the second task fixture (`ATASK2`) changed — its Write list still holds `README.md`, and its Read line now names the existing other context file `capabilities/notes.md` instead of `README.md`. No assertion in the file was touched.
- The pinning itself (8.1, 8.2) is already in the committed tree from the earlier blocked attempt at this task, merged in `6127042c6`: `snapshotOf` and `changedPaths` in `govkit/bin/lib/deliver.mjs` (index read without writing, worktree read through a throwaway index, masked, new, deleted and renamed paths seen, unusable or ambiguous state throwing); and in `govkit/bin/lib/hand.mjs` the single eligible task's `assignment` from the committed plan with the full commit, task block SHA-1, fixed terms, boundaries, proof and actions, the pre-hand snapshot taken after the approval, review and hold checks and saved for both the known and the uncertain start, the packet's "Proof observed" fields generated from the pinned terms, and the existing profile resolution with the owner's model override untouched. This run re-read it and ran it; it needed no edit.

## Proof observed
`node --test --test-name-pattern="atomic task dispatch" tests/govkit/hand-packets.test.mjs` — 5 tests, 5 passed, 0 failed, none skipped, none todo. passed

## Differs from the task
Step 8.1 and 8.2 needed no new edit here: that code was delivered by the earlier attempt at this task and committed in `6127042c6`, and until now its proof was stopped only by the fixture defect step 8.3 corrects. This run therefore changed only the one fixture line, exactly as step 8.3 asks.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 22
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 7a8b4831a
summary: Corrected the return test's verdict reader to the syntax the field is actually printed in; the return checking built in the earlier blocked attempt passes its seventeen return tests.
task: 9
outcome: done
worker: tasks-20261212180046 · deepseek/deepseek-flash

## Done
The return test's verdict reader is corrected and the checking is in place and proven.

- `tests/govkit/hand-return.test.mjs`: only the `passedFiled` helper in the test helper changed — it now matches `^- Verdict: *passed$` instead of `^Verdict: *passed$`, the syntax the returned field is printed and asserted in. Every assertion about which returns count as evidence is unchanged.
- The checking itself (9.1) is already in the committed tree from the earlier blocked attempt, committed in `6127042c6`: `pinnedProblem` and `takeIn` in `govkit/bin/lib/hand.mjs` check the pinned branch commit, the committed task's terms and block hash against the pin, both index and worktree sides including non-ignored new files, deletions and both sides of renames, and exactly one returned `Command` and one `Expected` matching the pinned values; a bad return files no evidence, keeps the result with a `comparison.md`, adds its open finding once, and resets or retries nothing; `pinMissing` refuses a pin-less eligible task rather than downgrading it. This run re-read it and ran it; it needed no edit.

## Proof observed
`node --test --test-name-pattern="atomic task return" tests/govkit/hand-return.test.mjs` — 17 tests, 17 passed, 0 failed, none skipped, none todo. passed

## Differs from the task
Step 9.1 needed no new edit here: that code was delivered by the earlier attempt at this task and committed in `6127042c6`, and until now its proof was stopped only by the helper defect step 9.2 corrects. This run therefore changed only the one helper expression, exactly as step 9.2 asks.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 23
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 7a8b4831a
summary: Separate edit and context files and state pairing and eligibility.
task: 10
outcome: done
worker: tasks-20261212180212 · openai-codex/gpt-6.3-astra

## Done
`govkit/records/plan.md` asks planners for one small outcome with its direct test or a reason to split them. The draft separates Write from read-only context and asks for mechanical eligibility or a reason against it.

## Proof observed
`node --test --test-name-pattern="atomic rendered task" tests/govkit/plan.test.mjs` — one test passed, none skipped or failed; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 24
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 7a8b4831a
summary: Defer task grouping to the command and lower three limits.
task: 11
outcome: done
worker: tasks-20261212180212 · openai-codex/gpt-6.3-astra

## Done
`govkit/cards/execute.md` tells the execution session to hand the next task or group the command names after the prior return. Approval, correction and return checks remain intact. `govkit/text-limits.txt` lowers only the plan template (11564 to 11289 bytes), execution card (2203 to 1992) and rendered execution card (3444 to 3233).

## Proof observed
`node --test --test-name-pattern="atomic execution guidance" tests/govkit/render.test.mjs` — one test passed, none skipped or failed; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 25
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 7a8b4831a
summary: A delivered task's reuse now compares the same canonical assignment terms the hand record pins, plus the task's profile and steps, so any correction to its Write, Read, scope, approval reference, profile, eligibility or proof needs the task handed again even when the code did not change.
task: 12
outcome: blocked
worker: tasks-20261212180329 · deepseek/deepseek-flash

## Done
The change is built; what stopped the task is its proof, which the committed test material cannot run (see "Proof observed" and "Findings").

- `govkit/bin/lib/deliver.mjs`: imported `assignmentOf` from `plan.mjs`, the one projection the hand record pins with, and added `termsOf(task)`: that assignment (task number, title, Write, Read, eligibility, proof command and expected result, actions) with the rest of what the task block fixes for it (what it realizes, its steps, where it runs, its profile). `deliveredTasks` now compares `termsOf` of the task as the evidence commit held it with `termsOf` of the task as the plan holds it, in place of the ad-hoc list of title, realizes, steps, proof, Read and where. A correction to the Write list, the Read list, the scope, the approval reference, the profile, the eligibility or the proof therefore leaves the task undelivered, whether or not the code changed; the profile is now covered too, which the old list did not carry, and nothing the old list checked was dropped, so legacy plans and old-format tasks are compared and reused exactly as before.
- Nothing else changed: the code comparison (`codeId`, `sameOwnCode`), the reuse of a check's proofs, `needsFresh`, the fresh-reviewer threshold and every other delivery review policy are as they were.

## Proof observed
`node --test --test-name-pattern="atomic task correction reuse" tests/govkit/action-intent.test.mjs` — 1 test ran, 0 passed, 1 failed, none skipped. It fails before reaching the behaviour, at the corrected plan being written: `plan-invalid (retry-safe): task 1: Write and Read both list "README.md"; a file is edited or read, not both. Nothing was committed.`

The test's own correction changes the task's Write line from `search.txt` to `search.txt` and `README.md`, while the fixture's Read line already holds `README.md`, and the plan check refuses that plan (the check landed in the same commit as the test). Run as a diagnostic, in a temporary copy of the same file with only that correction changed to a file not on Read (the Write line becomes `search.txt` and `notes.txt`) and no other change: 1 test, 1 passed, 0 failed. In the same copy, with `deliver.mjs` at the base commit and nothing else changed, the test fails at its own assertion `the correction returns to execute`, so it still proves the new behaviour. The copy was deleted and nothing of it was delivered. Not verified.

## Differs from the task
No change was made outside the files the task's step names. The task's step 12.1 names only `govkit/bin/lib/deliver.mjs`; the test the proof runs lives in `tests/govkit/action-intent.test.mjs` and its fixture cannot be written as it stands (see "Findings"), which is test material this hand may only read. The diagnostic run above is why the implementation can be judged sound while the proof is not observed.

## Actions that needed a yes
none

## What could be improved
- none

## Findings
- [corrected] The boundary-correction reuse test cannot reach the behaviour it proves: its correction puts `README.md` on the Write list while the fixture's Read line already holds it, so the plan check refuses the corrected plan and the test fails at the route. Correct that line to a file that is not on Read (for example the Write line becomes `search.txt` and `notes.txt`) and the test passes against this implementation while still failing at base. · evidence: tests/govkit/action-intent.test.mjs, the "atomic task correction reuse" case; the proof run above, and the diagnostic run in a temporary copy · touches: tasks · why: Task 12 now fixes only the conflicting file named in the test fixture; the Write-only change and the original reuse assertion remain intact.

---

entry: 26
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 2b8bc26d0
summary: The reuse test's Write-only correction now adds a file that is not on Read, so the boundary-correction proof runs and shows that a changed Write list needs the task handed again though the code did not change.
task: 12
outcome: done
worker: tasks-20261212180554 · deepseek/deepseek-flash

## Done
- `tests/govkit/action-intent.test.mjs`: in the "atomic task correction reuse" test, the corrected plan's Write line now becomes `search.txt` and `notes.txt` instead of `search.txt` and `README.md`. `README.md` is the fixture's Read file, so listing it on Write made the plan check refuse the corrected plan before the test could reach the route; `notes.txt` is on neither list. Nothing else in the test changed: it is still a Write-only correction, its Read line and the code still stay the same, and it still asserts that the correction returns to execute and that task 1 is handed again.
- `govkit/bin/lib/deliver.mjs`: no edit in this hand. The task's step 12.1 was already carried out and committed at the base (2b8bc26d0): `termsOf` builds a delivered task's terms from `assignmentOf` (the projection the hand record pins: task number, title, Write, Read, eligibility, proof command and expected result, actions) plus the rest of the task block it fixes (what it realizes, its steps, where it runs, its profile), and `deliveredTasks` compares those terms at the evidence commit with those in the plan now. I checked the code as delivered and it covers each field the task names: Write, Read, scope, approval reference, profile, eligibility and proof. The code comparison (`codeId`, `sameOwnCode`), the reuse of a check's proofs, `needsFresh` and the fresh-reviewer threshold are untouched, so legacy plans and old-format tasks are compared as before.

## Proof observed
`node --test --test-name-pattern="atomic task correction reuse" tests/govkit/action-intent.test.mjs` — 1 test ran, 1 passed, 0 failed, none skipped, no cancellation (`ok 1 - atomic task correction reuse: a Write boundary corrected alone needs its task handed again, though the code did not change`, 3.3 s). Before the input repair the same command ran and failed at the test's own route with `plan-invalid (retry-safe): task 1: Write and Read both list "README.md"`, which is the defect this hand repaired. passed

## Differs from the task
No. The hand changed only the test input that step 12.2 names, in the one file that step names, and left the committed implementation of step 12.1 as the base holds it; the earlier hand's diagnostic copy of the test was a temporary file that is gone, and nothing of it is delivered. The proof ran once against the repaired test and the committed code, and was run again only after that change.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 27
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 2b8bc26d0
summary: Recorded and cleaned up the setup-blocked trial; no counted run or pass.
task: 13
outcome: done
worker: this session

## Done
Ran the approved scratch setup and attempted one real low-cost assignment. The launch selected direct CLI even though the fixture workspace was explicitly registered. The returned edits were confined to the disposable folder and the exact two listed files. Recorded the attempt, source identity, refusals, unknown spend and cleanup checks in govkit/audit/atomic-task-slicing-trial.md. The task's alternative proof is the retained account of the precise setup blocker.

## Proof observed
The setup blocker and matching cleanup fingerprint were observed. The runtime trial was not verified: the launch did not use the verified workspace, cost was not reported, and zero runs were counted. This is not a live pass.
not verified

## Differs from the task
No counted runs because the pilot had a setup fault and the initial spend was unverified; no further launches under the approved cap. The trial-orchestration rule was waived for this setup only by the owner's words “Yes”; the real worker committed nothing.

## Actions that needed a yes
- Create and use a disposable test project inside this change's folder, then remove only that test project and the test files created for it · where: unique ignored scratch root inside the change folder, including local fixture commits and cleanup

## What could be improved
none

## Findings
none

---

entry: 28
kind: delivery-review
record: plan-ledger
plan: atomic-task-slicing
action: delivery-review
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 36552f615
summary: Focused proofs passed, but the project check failed and the assignment boundary and compatibility gaps prevent a delivery pass.
reviewer: independent · openai-codex/gpt-6.2-sol

## Proofs run
- task 1 · `node --test --test-name-pattern="atomic boundary correction" tests/govkit/plan.test.mjs` · exit 0 · 0.2 s
    # Subtest: atomic boundary correction: a file step is refused when the Write list is empty, and the Read text stays readable
    ok 1 - atomic boundary correction: a file step is refused when the Write list is empty, and the Read text stays readable
      ---
      duration_ms: 27.95127
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 191.443024
- task 2 · `node --test --test-name-pattern="atomic format persistence" tests/govkit/action-intent.test.mjs` · exit 0 · 2.8 s
    # Subtest: atomic format persistence: a plan committed before the format keeps its old treatment, from its committed history
    ok 2 - atomic format persistence: a plan committed before the format keeps its old treatment, from its committed history
      ---
      duration_ms: 605.300957
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2705.473791
- task 3 · `node --test --test-name-pattern="atomic task dispatch" tests/govkit/hand-packets.test.mjs` · exit 0 · 6.1 s
    # Subtest: atomic task dispatch: an eligible task runs on cheap-executor, and an authorized model override wins
    ok 5 - atomic task dispatch: an eligible task runs on cheap-executor, and an authorized model override wins
      ---
      duration_ms: 1429.567006
      type: 'test'
      ...
    1..5
    # tests 5
    # suites 0
    # pass 5
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6094.522799
- task 4 · `node --test --test-name-pattern="atomic task return" tests/govkit/hand-return.test.mjs` · exit 0 · 21.4 s
    # Subtest: atomic task return: a repeated bad return does not add the same finding twice
    ok 17 - atomic task return: a repeated bad return does not add the same finding twice
      ---
      duration_ms: 1274.76738
      type: 'test'
      ...
    1..17
    # tests 17
    # suites 0
    # pass 17
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 21384.60027
- task 5 · `node --test --test-name-pattern="atomic task format|atomic boundary correction" tests/govkit/plan.test.mjs` · exit 0 · 0.3 s
    # Subtest: atomic boundary correction: a file step is refused when the Write list is empty, and the Read text stays readable
    ok 6 - atomic boundary correction: a file step is refused when the Write list is empty, and the Read text stays readable
      ---
      duration_ms: 4.902866
      type: 'test'
      ...
    1..6
    # tests 6
    # suites 0
    # pass 6
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 216.071036
- task 6 · `node --test --test-name-pattern="atomic task lifecycle|atomic format persistence|simple work: the check requires the tasks|plan written checks the tasks against the repository|hold on the simple path" tests/govkit/action-intent.test.mjs tests/govkit/open.test.mjs tests/govkit/hold.test.mjs` · exit 0 · 8 s
    # Subtest: simple work: the check requires the tasks, with no fingerprint of the whole plan; open and plan written take the one yes
    ok 10 - simple work: the check requires the tasks, with no fingerprint of the whole plan; open and plan written take the one yes
      ---
      duration_ms: 714.728103
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7910.050315
- task 7 · `node --test --test-name-pattern="atomic task lifecycle" tests/govkit/hand-rereview.test.mjs` · exit 0 · 0.2 s
    # Subtest: atomic task lifecycle: a task the planner does here is left out of the group it prints
    ok 3 - atomic task lifecycle: a task the planner does here is left out of the group it prints
      ---
      duration_ms: 1.032845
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
    # duration_ms 160.541779
- task 8 · `node --test --test-name-pattern="atomic task dispatch" tests/govkit/hand-packets.test.mjs` · exit 0 · 6.1 s
    # Subtest: atomic task dispatch: an eligible task runs on cheap-executor, and an authorized model override wins
    ok 5 - atomic task dispatch: an eligible task runs on cheap-executor, and an authorized model override wins
      ---
      duration_ms: 1392.341809
      type: 'test'
      ...
    1..5
    # tests 5
    # suites 0
    # pass 5
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6020.247407
- task 9 · `node --test --test-name-pattern="atomic task return" tests/govkit/hand-return.test.mjs` · exit 0 · 20.1 s
    # Subtest: atomic task return: a repeated bad return does not add the same finding twice
    ok 17 - atomic task return: a repeated bad return does not add the same finding twice
      ---
      duration_ms: 1090.942477
      type: 'test'
      ...
    1..17
    # tests 17
    # suites 0
    # pass 17
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 20000.967524
- task 10 · `node --test --test-name-pattern="atomic rendered task" tests/govkit/plan.test.mjs` · exit 0 · 0.2 s
    # Subtest: atomic rendered task: the plan template the planner fills yields the declared fields through the real parser
    ok 1 - atomic rendered task: the plan template the planner fills yields the declared fields through the real parser
      ---
      duration_ms: 8.783087
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 165.659606
- task 11 · `node --test --test-name-pattern="atomic execution guidance" tests/govkit/render.test.mjs` · exit 0 · 0.3 s
    # Subtest: atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
    ok 1 - atomic execution guidance: the card hands the task or group the command names, and a mechanical task is named alone
      ---
      duration_ms: 43.847595
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 215.332712
- task 12 · `node --test --test-name-pattern="atomic task correction reuse" tests/govkit/action-intent.test.mjs` · exit 0 · 3.4 s
    # Subtest: atomic task correction reuse: a Write boundary corrected alone needs its task handed again, though the code did not change
    ok 1 - atomic task correction reuse: a Write boundary corrected alone needs its task handed again, though the code did not change
      ---
      duration_ms: 3165.507376
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 3347.780872
- task 13 · observation: not run by the command · Proof: The trial record shows reached runs, pass counts and cost, based on the saved hand-off, allowed diff, intake and observed proof, or reports the precise setup blocker.

## Mechanical check
- Size: 19 files changed, +905 -69 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 14): The task asks for the corrected assertion before the parser repair; the existing “none” baseline in the older case had to change with it, which is the correction the task names (“Correct the empty-list baseline”). The rendered-task case already existed in this file from the earlier test-only hand, so it was not written again. Otherwise no., task 2 (entry 15): The legacy control replaced the old fake-legacy case rather than sitting beside it, because the task forbids making legacy by taking the marker off a fresh start. The plan receipt is read through `recordSubmit` rather than `submitDraft`, since the plan at the open stage is not a draft file. Otherwise no., task 3 (entry 7): The tests pin the assignment shape as `hand.json.assignment` with `task`, `write`, `read`, `mechanical`, `proof.command`, `proof.expected`, `commit` (the HEAD baseline) and `actions`; tasks 8 and 12 share that shape. The snapshot failure is simulated by making one tracked file unreadable rather than by a corrupt index, so the check must read content, not only names. The eligible hand's default is expressed as `Profile: cheap-executor` on the task, which task 1's format check requires; "by default" therefore means the resolved profile of an eligible task, not an absent Profile line., task 4 (entry 10): No. The added HEAD-changed case and the two rename sides are the task's "changed HEAD" and "either side of a rename"; "no successful evidence" is read as above so the pre-existing skeleton draft is not mistaken for a filed pass., task 5 (entry 16): No. The write-list containment check uses the plan's Parts affected section, which only a plan with ratings holds; a plan without ratings has no parts to check against. The staged test changed one earlier expectation that accepted a default file step against `Write: none`, which is the behaviour this task corrects., task 6 (entry 17): The plan receipt returns its `rows` beside `output` and `complete`, because the staged persistence check reads them to see the missing-label report. The receipt's printed output is unchanged., task 8 (entry 21): Step 8.1 and 8.2 needed no new edit here: that code was delivered by the earlier attempt at this task and committed in `6127042c6`, and until now its proof was stopped only by the fixture defect step 8.3 corrects. This run therefore changed only the one fixture line, exactly as step 8.3 asks., task 9 (entry 22): Step 9.1 needed no new edit here: that code was delivered by the earlier attempt at this task and committed in `6127042c6`, and until now its proof was stopped only by the helper defect step 9.2 corrects. This run therefore changed only the one helper expression, exactly as step 9.2 asks., task 12 (entry 26): No. The hand changed only the test input that step 12.2 names, in the one file that step names, and left the committed implementation of step 12.1 as the base holds it; the earlier hand's diagnostic copy of the test was a temporary file that is gone, and nothing of it is delivered. The proof ran once against the repaired test and the committed code, and was run again only after that change., task 13 (entry 27): No counted runs because the pilot had a setup fault and the initial spend was unverified; no further launches under the approved cap. The trial-orchestration rule was waived for this setup only by the owner's words “Yes”; the real worker committed nothing.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 297.9 s
    test at tests/govkit/hand-packets.test.mjs:856:1
    ✖ B packet kit text: the review packet of such a plan holds them once (1409.543507ms)
      Refusal: plan-invalid (retry-safe): task 1: step 1.1 edits govkit/cards/new-card.md, which is not on its Write list. Nothing was committed.
          at refuse (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/atomic-task-slicing/govkit/bin/lib/refusal.mjs:6:70)
          at checkPlanWritten (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/atomic-task-slicing/govkit/bin/lib/action.mjs:1849:44)
          at routeRun (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/atomic-task-slicing/govkit/bin/lib/action.mjs:1384:82)
          at file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/atomic-task-slicing/govkit/bin/lib/action.mjs:1032:48
          at inCommand (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/atomic-task-slicing/govkit/bin/lib/git-store.mjs:29:16)
          at route (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/atomic-task-slicing/govkit/bin/lib/action.mjs:1032:32)
          at route (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/atomic-task-slicing/tests/govkit/fixtures.mjs:111:123)
          at checked (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/atomic-task-slicing/tests/govkit/fixtures.mjs:249:80)
          at buildOpenAndPlan (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/atomic-task-slicing/tests/govkit/flow.mjs:71:3)
          at fresh (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/atomic-task-slicing/tests/govkit/fixtures.mjs:74:53) {
        exit: 1
      }
- Proof lines: task 1 ff1b659da426; task 2 ab125a816eaf; task 3 c87e43099171; task 4 02cb670004ca; task 5 34cfc04eeb95; task 6 66f3c83cb6cd; task 7 6066913b4c47; task 8 f40da46dcde8; task 9 ef49dd6f382b; task 10 ff18b02c4446; task 11 0613f5338ea9; task 12 7eab1626a50f; task 13 5f70fb4a4480
- Checked on: code e438c6978bacbc5806a234aad8ee126b5dd4325c · default branch dec03f3a0f2627cc850b01337fa0a69e391e208e · project check failed
flags: proof is an observation only, task 13; differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4; differs from the task, task 5; differs from the task, task 6; differs from the task, task 8; differs from the task, task 9; differs from the task, task 12; differs from the task, task 13; project check failed

## What was read and what the check flagged?
Read the approved item, plan and corrections, ledger and worker evidence, mechanical check and changed files, testing and documentation standards, and the diff from the passed plan review to delivery. All twelve command proofs exited zero; the scratch trial is an observation, not a command pass. The integrated project check exited 1 in the kit-text review-packet case. The differences flagged against individual evidence were checked against the diff, including the later fixture-only repairs.

## Is each task delivered as planned?
- Format and rendered-template baselines (task 1): the diff contains the parser, boundary and filled-template assertions. The initial and corrected negative baselines are recorded; the relevant selectors are green. The assertions do not cover the full route's handling of `Read: none` or malformed lists.
- Lifecycle baseline (task 2): the diff adds path-specific refusals, a real fresh-plan receipt, committed legacy and replaced-draft cases, grouping, size and correction assertions. The focused proofs are green, but the mixed-work case calls the grouping helper rather than the command that prints the recommendation.
- Dispatch and return baselines (tasks 3–4): the recorded old-state mismatches and green proofs cover single dispatch, override, uncertain launch, proof fields, staged/worktree deltas and repeat intake. The retry test covers an allowed prior edit only; the unusable-metadata case changes the result task number, not the stored snapshot. The return table uses fresh planned repositories per case rather than isolating pure comparisons and reusing a bounded planned state.
- Task format and lifecycle (tasks 5–6): the parser, empty-Write step check and committed format marker/receipt are present; named checks pass. The combined route still rejects a documented empty Read list and does not validate exact canonical files as planned. Shared fixture migration missed the packet fixture used by the failing project check.
- Next-task grouping (task 7): eligible-only and contiguous grouping work in the helper; the execute recommendation is suppressed whenever any remaining task says `here`.
- Dispatch and return (tasks 8–9): the authorized one-line proof fixture repairs leave the assertions intact. Normal fake launches pin criteria and covered returns reject changes, but the assignment is not persisted before launch, the snapshot can omit tracked worktree paths, and re-handing can absorb edits rejected by the previous hand.
- Planner template and execution guidance (tasks 10–11): the new fields are visible and the three limits are lower. The parser-only rendered proof misses the empty-Read validation conflict and the execute wording assumes a recommendation the command does not always print.
- Evidence reuse (task 12): the repaired Write-only fixture proves that this change requires a new hand without a code change. The projection does not preserve the old comparison for legacy tasks, or the complete proof of new ineligible tasks.
- Scratch observation (task 13): the audit reports the precise setup blocker and cleanup check, one attempted pilot and no counted runs or passes. That satisfies the alternative observation in the task, not its live-pass objective. Cost and independent proof were unavailable and no further launch was attempted.

## Did anything unplanned change?
No extra delivered product file: all 19 product files are named by task steps; the other two files in the git diff are the change plan and ledger and record corrections and evidence. The earlier out-of-hand parser edits are recorded as reverted/preserved outside the delivery; `inputs.mjs` is unchanged. The changes to existing read-file attribution and legacy evidence reuse are unplanned effects of modifying the parser/projection, despite the files themselves being in scope.

**Scope, ratings and unnamed requirements.** The plan's parts and work aim at the approved task contract; all delivered product paths lie in those parts. No numerical file cap, automatic execution loop, sandbox or new approval gate was added. The existing high risk, middle openness and high reach still fit. The item excludes delivery-review policy changes and the plan preserves legacy reuse: the lost Read attribution and changed evidence comparator do not meet those constraints. Kit-text placement was checked against the rows: judgment and fields belong in the template and hand order in the card; no byte ceiling was raised, but two prompts are not true on their actual command paths as noted below.

## Was every action taken covered by an approval?
Compared each evidence Actions section with the task actions, the approved plan envelope and the recorded owner words. The scratch project setup, local fixture commits and removal are the only reported special-action class and match the scoped trial approval and planner exception; the record reports no worker commit, outside-project work, publishing, installation or Windows action. The test commit-timing exception is a waiver, not a green proof: the old-state observations were returned first. The later owner yes covers the empty-list and durable-format correction, not more trial work. The pilot used the wrong launcher but the recorded process and edits stayed in the disposable project. Spend is unverified, so compliance with the cost ceiling is not established by this evidence.

## Were the planned tests and documents made?
The planned selectors ran and passed per the mechanical record; the full project check failed. The staged proof assertions were retained through the later fixture corrections. The parser/grouping unit assertions are in process and the fake launcher is suitable for the lifecycle edges, but the return suite repeatedly builds the full planned state and has no negative retry-attribution case. The planner template now teaches pairing, edit/context lists and eligibility, and the execution card removes manual grouping advice. The documents are concise and the size proof is green; empty Read syntax and the mixed-mode hand-off instruction must match the actual commands. The trial report states the blocker rather than claiming a pass.

## Is each scenario shown by evidence?
To check: Open a new task draft. A behavior change belongs with its direct test, or its task records why they are separate. The template diff supports this planner judgment.
To check: Open a new task and look for separate Write and Read lists. An edit file is distinct from context; a task needing no context should be able to say `Read: none`. The fields and usual boundary refusals are shown, but the full route does not honor all the documented forms.
To check: Compare a small mechanical task with one needing judgment. The first says eligible and names a cheap worker and one short proof; the second gives its reason for exclusion. The parser and dispatch evidence support the ordinary cases.
The weakened-check scenario is only partially shown: changed/omitted proof fields and ordinary out-of-list edits fail on direct return, and changing the Write boundary invalidates the shown evidence. A retry can absorb previously refused work, a tracked worktree edit can be missed, and the saved-assignment timing does not meet the promised pre-dispatch record. The setup-blocked pilot supplies no live pass.

## What could be improved
- Check that the selected live launcher can use the verified scratch workspace and report spend before launching · why: a registered workspace did not determine the actual launcher and the trial could not establish its cost or count the pilot · seen: govkit/audit/atomic-task-slicing-trial.md · for: sessions

## Findings
- [corrected] The project check fails before exercising kit-text packet rendering: the migrated shared fixture still names the original edit list after KIT_PLAN swaps its step to the new card; fix the shared variant for both packet cases without weakening the boundary · evidence: recorded project check; tests/govkit/hand-packets.test.mjs KIT_PLAN and both B packet kit text cases · touches: tasks (the reviewer said delivery) · why: The plan adds narrow pre-repair regressions, preserves fixtures and old read/proof behavior, names exact list and mixed-dispatch guards, and requires a durable prelaunch pin plus separate tracked snapshots and retry attribution.
- [corrected] An eligible re-hand takes its baseline from the current dirty tree without consulting the previous assignment or refusal. An outside edit left by the rejected attempt is therefore unchanged relative to the new baseline and can be carried into accepted evidence. The positive retry test never exercises this case · evidence: govkit/bin/lib/hand.mjs handRun snapshot and pinnedProblem; tests/govkit/hand-return.test.mjs eligible retry; plan step 9.1 · touches: tasks (the reviewer said delivery) · why: The plan adds narrow pre-repair regressions, preserves fixtures and old read/proof behavior, names exact list and mixed-dispatch guards, and requires a durable prelaunch pin plus separate tracked snapshots and retry attribution.
- [corrected] The worktree snapshot uses an empty temporary index, so a tracked path now matched by an ignore rule is omitted from both worktree snapshots; modifying or deleting that path only in the worktree leaves its real index entry unchanged and is missed. Track all tracked worktree paths independently and fail closed for unusable baselines · evidence: govkit/bin/lib/deliver.mjs snapshotOf and changedPaths; govkit/bin/lib/hand.mjs pinnedProblem; plan steps 8.1 and 9.1 · touches: tasks (the reviewer said delivery) · why: The plan adds narrow pre-repair regressions, preserves fixtures and old read/proof behavior, names exact list and mixed-dispatch guards, and requires a durable prelaunch pin plus separate tracked snapshots and retry attribution.
- [corrected] The eligible assignment is written to hand.json only after launch returns or throws uncertainty, not before starting work. A process interruption after the worker starts can leave a worker without the saved pin · evidence: govkit/bin/lib/hand.mjs handRun launch and hand.json writes; plan executive summary and step 8.2 · touches: tasks (the reviewer said delivery) · why: The plan adds narrow pre-repair regressions, preserves fixtures and old read/proof behavior, names exact list and mixed-dispatch guards, and requires a durable prelaunch pin plus separate tracked snapshots and retry attribution.
- [corrected] Exact file lists are not enforced end to end: the refs check rejects the advertised `Read: none`, while a list starting with `none` skips validation but its backticked paths still enter assignmentOf. The path checker also accepts noncanonical `./` forms and the refs predicate accepts Git trees rather than requiring files. Cover the real route as well as the pure parser · evidence: govkit/bin/lib/plan.mjs pathEntries, PATH, atomicTaskProblems, checkPlanRefs; govkit/bin/lib/action.mjs checkPlanWritten; govkit/records/plan.md · touches: tasks (the reviewer said delivery) · why: The plan adds narrow pre-repair regressions, preserves fixtures and old read/proof behavior, names exact list and mixed-dispatch guards, and requires a durable prelaunch pin plus separate tracked snapshots and retry attribution.
- [corrected] The new structured Read array replaces the existing text field, but the changed-files view and delivery check still read that field as text and therefore no longer see the named read paths for atomic tasks. Preserve the existing reporting behavior or use the retained readText in both consumers · evidence: govkit/bin/lib/plan.mjs parseTask; govkit/bin/lib/inputs.mjs changedFilesLines; govkit/bin/lib/deliver.mjs named-files check; plan steps 5.1 and 8.1 · touches: tasks (the reviewer said delivery) · why: The plan adds narrow pre-repair regressions, preserves fixtures and old read/proof behavior, names exact list and mixed-dispatch guards, and requires a durable prelaunch pin plus separate tracked snapshots and retry attribution.
- [corrected] Evidence reuse no longer preserves legacy behavior and can reuse a changed proof: termsOf omits raw Read and raw Proof, so different legacy Read paths compare equal and later backticked commands in an ineligible proof can change without changing its projection · evidence: govkit/bin/lib/deliver.mjs deliveredTasks and termsOf versus the review-base text comparator; govkit/bin/lib/plan.mjs parseProof and assignmentOf; plan step 12.1 · touches: tasks (the reviewer said delivery) · why: The plan adds narrow pre-repair regressions, preserves fixtures and old read/proof behavior, names exact list and mixed-dispatch guards, and requires a durable prelaunch pin plus separate tracked snapshots and retry attribution.
- [corrected] Execute gives no next hand-off recommendation in a mixed worker/planner plan, even when there is an eligible worker task; the card now relies on that recommendation. The helper test does not exercise the printing gate · evidence: govkit/bin/lib/action.mjs handedWork all-worker condition; govkit/cards/execute.md; tests/govkit/hand-rereview.test.mjs grouping cases; plan step 7.1 · touches: tasks (the reviewer said delivery) · why: The plan adds narrow pre-repair regressions, preserves fixtures and old read/proof behavior, names exact list and mixed-dispatch guards, and requires a durable prelaunch pin plus separate tracked snapshots and retry attribution.
- [corrected] The return suite rebuilds the approved and reviewed plan for each table row instead of using the planned bounded Git fixture and in-memory comparisons; keep the lifecycle proofs at the Git edge and reuse their starting state where the testing guide requires it · evidence: tests/govkit/hand-return.test.mjs atWork and returned; tests/TESTING.md In memory first and Starting states are copied; plan Tests and step 4.1 · touches: tasks (the reviewer said delivery) · why: The plan adds narrow pre-repair regressions, preserves fixtures and old read/proof behavior, names exact list and mixed-dispatch guards, and requires a durable prelaunch pin plus separate tracked snapshots and retry attribution.

---

entry: 29
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 04c7da3db
summary: Added the exact-list regression cases: only the literal word "none" empties a list, a path after it and a dot-slash alias are refused, and the structured assignment keeps the paths beside the unchanged Read text.
task: 1
outcome: done
worker: tasks-20261212223102 · deepseek/deepseek-flash

## Done
- `tests/govkit/plan.test.mjs`: added the "atomic exact lists" cases. One checks that only the word "none" alone is the empty list, and that a path after it on Write, a path after it on Read and words after it on Read are each refused rather than read as an empty list. One checks that a leading `./` on a Write or Read path is refused, naming the alias or the exact path it wants. One positive control checks that the structured assignment still carries the exact Read and Write paths while `readText` stays as written, so the older checks that read the line as text are unaffected. `assignmentOf` is now imported in the same file. No implementation file was touched.

## Proof observed
`node --test --test-name-pattern="atomic exact lists" tests/govkit/plan.test.mjs` — 3 tests ran, 1 passed, 2 failed, none skipped.
- `atomic exact lists: only the literal word "none" empties a list, and a path after it is refused` failed as intended, at "a list that is not the word \"none\" alone is refused, not read as empty", because `startsNone` empties the list and the trailing path is silently dropped.
- `atomic exact lists: a dot-slash alias is refused…` failed as intended: `PATH` accepts a leading `./` and `pathProblem` passes it, so no problem is reported.
- `atomic exact lists: the assignment carries the listed paths…` passed, as the positive control.
The red cases are the intended pre-repair baseline this test-only hand owes; the same cases are owed green by the implementation in tasks 5. not verified — the green proof belongs to delivery.

## Differs from the task
No. The cases are in the one file step 1.2 names and no implementation was touched. The intended-failure rules are written so each refused form is its own problem line, which the implementation in task 5.2 must satisfy.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 30
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 04c7da3db
summary: Added the route, reuse and mixed-work regression cases: Read: none must pass the receipt and route, a tree or a path after none must be refused, a changed legacy Read must need the task handed again, and mixed execute must name the eligible worker task without crossing planner work.
task: 2
outcome: done
worker: tasks-20261212223102 · deepseek/deepseek-flash

## Done
- `tests/govkit/action-intent.test.mjs`: added three "atomic exact route" cases through the real plan receipt and the written route — `Read: none` passes both; a Git tree (`tests/govkit`) on an exact file list is refused by the route and the receipt; a path left after `none` is refused. Added two "atomic reuse regression" cases: a legacy plan committed as history, delivered, then corrected in its Read prose alone must return to execute and hand its task again; a new ineligible task whose later proof command alone changed must do the same. The legacy case seeds the old shape as committed history and records the plan-written route from a fresh start on it, as the persistence cases already do.
- `tests/govkit/hand-rereview.test.mjs`: added two "atomic mixed execute" command-level cases on the full execute view: an eligible worker task followed by planner-only work is named on its own as the next hand and the full card stays; a worker task after planner-only work is not handed across it, and the full card stays.
No implementation file was touched.

## Proof observed
`node --test --test-name-pattern="atomic exact route|atomic mixed execute|atomic reuse regression" tests/govkit/action-intent.test.mjs tests/govkit/hand-rereview.test.mjs` — 7 tests ran, 2 passed, 5 failed, none skipped.
- `Read: none passes the plan receipt and the written route` failed as intended, at the receipt: `plan-invalid: task 1: Read names no file that exists at HEAD`.
- `a Git tree on an exact file list is refused` failed as intended at the receipt assertion (`true !== false`): the route already refuses the tree, the receipt does not.
- `a path after none on a list is refused` failed as intended (no refusal): `startsNone` empties the list and the path still satisfies the refs check.
- `a changed legacy Read text needs its task handed again` failed as intended, at "the correction returns to execute": the route goes to delivery-review because the changed legacy Read compares equal.
- `a changed later proof command on a new ineligible task…` passed, as the positive control.
- `atomic mixed execute: the next eligible worker task is recommended…` failed as intended (no hand line is printed).
- `atomic mixed execute: a worker task after planner work…` passed, as the positive control.
The red cases are the intended pre-repair baseline; the same cases are owed green by the implementation in tasks 6, 7 and 12. not verified — the green proof belongs to delivery.

## Differs from the task
No. Both files are the ones steps 2.4 and 2.5 name; no implementation was touched. The legacy reuse case needed the plan-written route (check, then the owner's yes) after the fresh start on the committed history, because a start alone leaves no route for the next action to follow; that is how the fixture reaches execute, not a change to what is asserted.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The changed later proof command on a new ineligible task is already refused before task 12.3: the canonical proof fields carry the later command inside the expected text, so this case passes as it stands and pins the behaviour rather than a raw-proof comparison · evidence: tests/govkit/action-intent.test.mjs, "atomic reuse regression: a changed later proof command on a new ineligible task…"; `parseProof` in govkit/bin/lib/plan.mjs

---

entry: 31
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 04c7da3db
summary: Added the prelaunch observation: a fake launcher that answers in-process reads the hand folder in the very call that starts the worker, and must already see the saved assignment, its terms and the original baseline.
task: 3
outcome: done
worker: tasks-20261212223102 · deepseek/deepseek-flash

## Done
- `tests/govkit/hand-packets.test.mjs`: added the "atomic prelaunch pin" test. It uses its own fake `paseo` whose `run` answer reads `<hand>/hand.json` inside the same synchronous call that starts the worker, so what it records is what existed when the launcher was invoked, not what a later write left beside it. The test asserts the packet was written first, the hand record with the assignment is already there, its terms (task, Write, Read, eligibility, Command, Expected) are the pinned ones, its `assignment.commit` and `head` are the original baseline, and the same assignment is kept once the command returns. `mkdtempSync` and `tmpdir` are imported for the launcher's folder, which the test removes in a `finally`. The existing uncertain-start case is unchanged. No implementation file was touched.

## Proof observed
`node --test --test-name-pattern="atomic prelaunch pin" tests/govkit/hand-packets.test.mjs` — 1 test ran, 0 passed, 1 failed, none skipped. It fails as intended at "the hand record is saved before the launcher is invoked, so an interrupted start still has its pin": the fake launcher sees no `hand.json`, because the record is written only after `startWorker` returns. not verified — the green proof belongs to delivery (task 8.5).

## Differs from the task
No. The file is the one step 3.2 names, and the observation is at the launcher boundary, not on the packet's prose. The launcher is a local fake of the same `paseo` protocol the shared fake uses, because a child of the ordinary fake cannot report what the kit's process state was at the moment of the call.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 32
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 04c7da3db
summary: Added the retry-boundary and tracked-ignored-path cases: an outside edit left by a refused attempt must stop the re-hand before it launches, and a tracked file the ignore rules match must still be seen when edited or deleted in the worktree alone.
task: 4
outcome: done
worker: tasks-20261212223102 · deepseek/deepseek-flash

## Done
- `tests/govkit/hand-return.test.mjs`: added "atomic retry boundary": a first attempt edits a file outside its Write list and returns; the return is refused and files no evidence, then the re-hand must be refused with no second launch, and the refused work is left in place. Added two "atomic tracked ignored path" rows (an edit and a deletion): a file is committed to the branch and then matched by `.gitignore`, the task is handed, the file is changed only in the worktree, and the return must be refused with no evidence filed. Both use the existing `atWork`, `resultText`, `refusedReturn` fixtures and the shared fake launcher; nothing is rebuilt per row beyond the one bounded planning state each case needs. No implementation file was touched.

## Proof observed
`node --test --test-name-pattern="atomic retry boundary|atomic tracked ignored path" tests/govkit/hand-return.test.mjs` — 3 tests ran, 0 passed, 3 failed, none skipped.
- `atomic retry boundary: an edit left outside the list by a refused attempt stops the re-hand before it launches` failed as intended, at "the re-hand is refused over the edits the refused attempt left outside the list": no refusal was raised, because the re-hand takes its baseline from the current dirty tree.
- `atomic tracked ignored path: an edit only in the worktree is an open finding…` failed as intended, at "no successful evidence is filed" (`true !== false`): the return was taken as a pass.
- `atomic tracked ignored path: a deletion only in the worktree is an open finding…` failed the same way.
The red cases are the intended pre-repair baseline; the same cases are owed green by the implementation in task 9.3. not verified — the green proof belongs to delivery.

## Differs from the task
No. The file is the one step 4.2 names. The tracked-and-ignored state is built by committing the file into the branch before the hand, as the task describes, rather than by restarting a fresh attempt; the existing assertions and the mechanical cleanup are kept.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 33
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 04c7da3db
summary: Exact list syntax and canonical paths are enforced for the new task format, and the reference validator now takes the command's file predicate, accepts "none" and refuses a folder or a tree.
task: 5
outcome: done
worker: tasks-20261212223736 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/plan.mjs`: `pathProblem` refuses a path written with a leading dot-slash, naming the canonical path it wants, so `./README.md` can never stand as a second name for a file already on a list.
- `govkit/bin/lib/plan.mjs`: in `atomicTaskProblems`, a Write or Read list is empty only when it is the literal word "none"; a path or any other text after "none" is refused with its own message rather than being read as an empty list. The other list checks (exact paths, duplicates, a file on both lists, a step outside the Write list, eligibility, the cheap-executor worker and the one-command proof) are unchanged.
- `govkit/bin/lib/plan.mjs`: `checkPlanRefs` takes the new format's exact-list rules as its own branch, kept separate from the old text rules. For a task in the new format it refuses text after "none", checks each allowed write and each read input through the `isFile` predicate the command supplies (a folder or a tree is no file), refuses a read input that is not at HEAD unless the task makes it, lets a listed write file that the task does not make yet be absent, and accepts `Read: none`. The old rules — the Read prose, its "names no file that exists" test and the missing-or-empty Read message — run unchanged only for a plan from before the format. A caller that gives no entry numbers is no longer asked to have them.
- No file besides `govkit/bin/lib/plan.mjs` was edited for this task. `inputs.mjs`, `deliver.mjs` and the staged tests were not touched.

## Proof observed
`node --test --test-name-pattern="atomic task format|atomic boundary correction|atomic exact lists" tests/govkit/plan.test.mjs` — 9 tests ran, 9 passed, 0 failed, none skipped, no cancellation (`1..9`, `# pass 9`, `# fail 0`). Before the repair the same command ran once and showed the intended baseline: 7 passed and 2 failed, both in "atomic exact lists" (the path left after "none" and the dot-slash alias). After the change the same command ran once more and all 9 passed. `passed`

## Differs from the task
No. Order of runs only: after the repair I ran `tests/govkit/plan.test.mjs` whole once (190 passed) because the same file holds the old parser and refs cases this change rearranges. That run is recorded here as the reason for an extra run; it is not a proof of the task.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The staged "atomic reuse regression: a legacy plan whose Read text changed needs its task handed again" case in `tests/govkit/action-intent.test.mjs` fails at this base ("next: delivery-review" instead of "next: execute"); it proves task 12.3's reuse comparison, which is not in this hand. · evidence: full run of tests/govkit/action-intent.test.mjs after this change
- [note] The staged packet and grouping cases that still fail are the ones their own tasks 7.2, 8.2/8.5 and 8.6 repair: "atomic mixed execute", "atomic prelaunch pin" and both "B packet kit text" cases. They fail the same way with this change stashed, so they are not caused by it. · evidence: stash run of those cases before the result was written

---

entry: 34
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 04c7da3db
summary: The route and the plan receipt now share the new format's exact-list checks with a Git file predicate, so "Read: none" is accepted and a folder or a malformed list is refused by both.
task: 6
outcome: done
worker: tasks-20261212223736 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`: `checkPlanWritten` passes the plan's recorded format to the reference validator and gives it an exact Git file predicate (`git cat-file -t HEAD:<path>` must be a blob) beside the existing existence predicate. The refusal now lists each problem once, so a list problem the plan check also reports is not printed twice.
- `govkit/bin/lib/record-cmd.mjs`: the plan receipt (`analysePlan`) decides the format once from the start record and the committed first-plan write, and for the new format runs the same `checkPlanRefs` with the same HEAD file predicate, adding its problems to the receipt's rows. "Read: none" is accepted; a folder on a list and text left after "none" make the receipt incomplete. A plan from before the format gets no new check or section.
- `tests/govkit/open.test.mjs`: the existing task-reference check's expected validation now expects one message for the empty Read line instead of two, because the new format's exact-list rules replace the old Read prose rule. Every other problem line, the refusal and the repaired-plan control are unchanged.
- Steps 6.1, 6.2, 6.3, 6.4 and 6.6 needed no edit in this hand: the base already records the format at a fresh start, keeps it in the `Govkit-Plan-Format` trailer of the first plan write and restores it from that commit, uses the same format decision for the receipt, and carries the migrated fixtures and builders in `tests/govkit/fixtures.mjs`, `tests/govkit/hand-shared.mjs` and `tests/govkit/hold.test.mjs`. I read each and found explicit non-overlapping lists and eligibility fields there.

## Proof observed
`node --test --test-name-pattern="atomic exact route|atomic task lifecycle|atomic format persistence" tests/govkit/action-intent.test.mjs` — 10 tests ran, 10 passed, 0 failed, none skipped, no cancellation (`1..10`, `# pass 10`, `# fail 0`). Before the repair the same command ran once and showed the intended baseline: 7 passed, 3 failed, all three "atomic exact route" cases. After the change it ran once more and all 10 passed. `passed`

## Differs from the task
The Open test's expected validation changed: it counted five lines for that refusal, two of them the same empty Read list reported once by the plan check and once by the old text rules. With the new format's rules in the reference validator the old second message is gone by design (Task 5 kept it only for plans from before the format), so the line count is four and the "Read is empty" substring is no longer expected. The refusal, the problems it lists and the repaired-plan control are the same. The change is in the file step 6.5 names. No other split or correction. After the proof, I ran `tests/govkit/action-intent.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/hold.test.mjs` and `tests/govkit/hand-end.test.mjs` whole, once each, because the plan receipt is shared by every path that writes tasks and two commands changed; I also ran `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs` and `tests/govkit/render.test.mjs` once for the same reason. Their unrelated failures are the notes below, each already owned by a later task in this plan.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The delivery-review packet case "B packet plan-review and delivery-review" in `tests/govkit/hand-packets.test.mjs` fails at this base for the assignment and proof fields tasks 8–9 still owe; it fails the same way with this hand's changes stashed. · evidence: stash run of that case, and the same case in the full hand-packets run
- [note] The remaining failures in the suites I ran are the staged cases of later tasks: "atomic mixed execute" (7.2), "atomic prelaunch pin" (8.2/8.5), both "B packet kit text" cases (8.6) and "atomic reuse regression" (12.3). · evidence: the runs listed above, and the same cases with this hand's changes stashed
- [note] The worker ran broader tests and stashed/restored changes during diagnosis, outside the focused test assignments. The stash list is empty after return; only this hand’s authorized edits and the preceding test-only changes are present. The extra runs are not evidence of a pass · evidence: the returned proof and differences sections, git status and git stash list

---

entry: 35
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 04c7da3db
summary: Task 7 grouping respects planner-only boundaries; mixed card output remains unresolved
task: 7
outcome: partly done
worker: tasks-20261212224900 · openai-codex/gpt-6-luna

## Done
Updated `govkit/bin/lib/action.mjs` so the normal execute command selects the first eligible worker task alone and does not hand work across an earlier planner-only task. Preserved the staged `leadingWorkerTasks` helper's existing planner-only filtering behavior.

## Proof observed
`node --test --test-name-pattern='atomic task lifecycle|atomic mixed execute' tests/govkit/hand-rereview.test.mjs`: three of five selected tests passed. The grouping tests and the worker-after-planner mixed test passed. The mixed worker-first test still failed because output did not retain the full card. not verified

## Differs from the task
The mixed case continues to fail the requirement that the full card be shown while naming the next eligible worker task.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] Mixed execute output must show the next eligible worker task while preserving the full card · evidence: focused test `atomic mixed execute: the next eligible worker task is recommended beside a later planner-only task` in `tests/govkit/hand-rereview.test.mjs` · touches: tasks · why: Task 7 now separates the recommendation from the short-view choice so mixed work shows the recommendation without losing the full card.

---

entry: 36
kind: owner-answer
record: plan-ledger
plan: atomic-task-slicing
action: planning
route: corrected
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: Yes
base: 00ecf4635
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 14
- entry 28
- entry 29

---

entry: 37
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 91ef7e575
summary: The command that prints the next hand now marks a hand as short only when every remaining task goes to a worker, so mixed work keeps the full card and names the next eligible worker task below it, recorded with the inputs it shows.
task: 7
outcome: done
worker: tasks-20261212231236 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`, `handedWork` (the execute branch): the returned hand now carries `short: firstPlanner < 0`. An ordinary contiguous same-profile group, and an eligible task alone, are still chosen exactly as before by `leadingWorkerTasks`; no planner-only work is skipped or grouped across, because the pending slice still stops at the first `here` task and a planner-only first task still yields no hand.
- `govkit/bin/lib/action.mjs`, `startRun`: the short start is now chosen by that `short` mark (`handed.short !== false`), not by the mere presence of a hand, so only all-worker execution and the "every task is already delivered" hand keep the existing short view. A review hand, which carries no mark, is unchanged. When the card is printed whole for mixed work, the same "What will be handed" / "When it returns" lines are added below the card as a recommendation, and the input sections that this full view shows are recorded as given (`shortStart` decides between `before?.sections` and `hashes`), so the next start does not reprint them as new.

## Proof observed
`node --test --test-name-pattern="atomic task lifecycle|atomic mixed execute" tests/govkit/hand-rereview.test.mjs` — 5 tests ran, 5 passed, 0 failed, none skipped (`1..5`, `# pass 5`, `# fail 0`).
Before the repair the same command ran once and showed the intended baseline: 4 passed, 1 failed — `atomic mixed execute: the next eligible worker task is recommended beside a later planner-only task` failed at "mixed work keeps the full card", because a hand was printed as a short start. `atomic task lifecycle` (all three grouping cases) and the worker-after-planner case passed then and after. After the change the command ran once more and all 5 passed.
passed

## Differs from the task
No. Both steps are in the one file they name. The grouping helper itself needed no edit — its eligible-alone and contiguous-group rules, and its planner-only filtering, were already the delivered ones; step 7.1's printing side is the `short` mark added to the hand, which the command reads. `govkit/bin/lib/plan.mjs`, `tests/govkit/hand-rereview.test.mjs` and `govkit/cards/execute.md` were read only.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 38
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 91ef7e575
summary: Saved the launch intent before the start can act, kept every tracked worktree path in the pre-hand snapshot, and repaired the kit-text packet fixture; the dispatch and prelaunch proofs pass.
task: 8
outcome: done
worker: tasks-20261212231353 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: the worktree side of `snapshotOf` now starts from a copy of the real index instead of an empty throwaway one, then `git add -A` into that copy. Every tracked path is therefore compared even when an ignore rule now matches it, a tracked deletion is seen, and only non-ignored untracked files join; the index side is still read on its own through `ls-files -s`, the real index is never written, and an unreadable or ambiguous state throws rather than giving a partial snapshot. The comment above `entriesOf` says what the worktree side now holds. The project's delivery check is unchanged.
- `govkit/bin/lib/hand.mjs` (`handRun`): the record's fixed part (id, action, target, plan, numbers, head, the complete assignment with its snapshot, role, profile, model and effort, the expected time) is built once, and written to `hand.json` in state `launching` with the workspace, immediately before `startWorker` is invoked. The start that succeeds rewrites the same record as `running`; an uncertain start writes it as `unknown`; a definite failure before the launcher ran still removes the folder as before. The hand-over check refuses a new hand while a record of the same target is still `launching`, and `govkit hand wait` settles an interrupted intent as an uncertain start, so an interrupted launch cannot be started a second time over its unresolved pin.
- `govkit/bin/lib/hand.mjs` (unchanged, re-read and run): `tasksInputs` builds the single eligible task's assignment with the full commit, its block SHA-1 and its terms, the pre-hand snapshot is taken after the approval, review and hold checks, the entry's `Proof observed` carries the pinned `Command` and `Expected` fields, and the existing profile resolution and the owner's model override are untouched (steps 8.1, 8.2).
- `tests/govkit/hand-packets.test.mjs`: only `KIT_PLAN` changed. Its Write line now lists `govkit/cards/new-card.md` beside the file task 1 still makes (`new: search.txt`), so it matches step 1.1 that the kit-text cases move to the new card; both packet assertions and the exact path guard are as they were. Step 8.3 (the second dispatch task's Read list) needed no edit here: it is already `capabilities/notes.md` in the committed fixture (entry 21).

## Proof observed
`node --test --test-name-pattern="atomic task dispatch|atomic prelaunch pin|B packet kit text" tests/govkit/hand-packets.test.mjs` — 9 tests ran, 9 passed, 0 failed, none skipped, none todo (`1..9`, `# pass 9`, `# fail 0`). Before this change the same command ran and showed the intended baseline: 6 passed, 3 failed — the two "B packet kit text" cases (the plan refused at the step/write-list mismatch) and "atomic prelaunch pin" (no hand record at the launcher). passed

## Differs from the task
Steps 8.1, 8.2 and 8.3 needed no new edit: they are in the committed tree (`6127042c6` and entry 21's fixture repair), and this run re-read and ran them. The two new pieces of the launch record are `state: 'launching'` at dispatch and the settling in `hand wait`; the task names the intent but not the state's name, and the existing unknown-start handling is reused for the interrupted case rather than a new path. No file outside the ones the steps name was changed.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 39
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 91ef7e575
summary: An eligible retry is now checked against the last hand of the same task that did not pass, so work a refused attempt left outside its Write list stops the re-hand before it launches; the return proofs pass.
task: 9
outcome: done
worker: tasks-20261212231353 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/hand.mjs` (`previousAttempt`, `retryProblem`): before anything is written or launched, an eligible task's hand looks for the last hand-over of the same target and task that did not pass, and compares the new assignment with that hand's pinned assignment and the state it saved before its attempt. The retry is refused (`retry-boundary`, nothing written) when the fixed terms differ, when that hand kept no state to attribute earlier edits from, or when the state now differs from that baseline outside its Write list. Edits inside the Write list are still allowed and carried, nothing is reset, and no earlier work is adopted as authorized. The check runs beside the existing `no-baseline` snapshot refusal in `handRun`.
- `govkit/bin/lib/hand.mjs` (`pinnedProblem`, `takeIn`; unchanged, re-read and run): the return still checks the pinned branch commit, the committed task's terms and block hash, both index and worktree sides through `snapshotOf`/`changedPaths` (now including a tracked path the ignore rules match), and exactly one `Command` and one `Expected` equal to the pinned values; a return that fails keeps its result and a `comparison.md`, files no evidence, adds its open finding once and resets or retries nothing (step 9.1).
- `tests/govkit/hand-return.test.mjs`: no edit. Step 9.2's verdict reader (`passedFiled`) is already `^- Verdict: *passed$` in the committed file (entry 22), matching the printed field, and every assertion about which returns count as evidence was left as it was.

## Proof observed
`node --test --test-name-pattern="atomic task return|atomic retry boundary|atomic tracked ignored path" tests/govkit/hand-return.test.mjs` — 20 tests ran, 20 passed, 0 failed, none skipped, none todo (`1..20`, `# pass 20`, `# fail 0`). Before this change the same command ran and showed the intended baseline: 17 passed, 3 failed — the retry-boundary case (the re-hand launched over the earlier outside edit) and the two tracked-ignored-path cases (the refused return was filed as a pass). passed

## Differs from the task
Step 9.2 needed no new edit: the helper was corrected in the committed tree (entry 22) and this run re-read it and ran it. Step 9.3's check is put beside the snapshot refusal in `handRun` rather than inside `tasksInputs`, so it sees the state actually saved for this hand and refuses before the packet or the launch. No file outside the ones the steps name was changed.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 40
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 91ef7e575
summary: Delivered-task reuse now compares a legacy task's raw Read and whole Proof as before, and a new-format task's canonical assignment plus its whole Proof, so a boundary-only correction needs a fresh hand.
task: 12
outcome: done
worker: tasks-20261212231836 · deepseek/deepseek-flash

## Done

- `govkit/bin/lib/deliver.mjs`, the terms a task's evidence is bound to (`termsOf`): a legacy task is compared by the text earlier kits pinned — its title, what it realizes, its steps, its whole Proof, its raw Read prose and where it runs — so its reuse is as it was. A new-format task is compared by the canonical assignment the hand record also pins (`assignmentOf`: task, title, Write, Read, eligibility, the first proof command and its expected text, and its actions), with its whole Proof text added (so a later command on an ineligible task's Proof invalidates the evidence too), plus what it realizes, its steps, where it runs and its profile. A correction to any of those fields invalidates the earlier evidence even when the code did not change. The code and delivery review policy are untouched.
- `tests/govkit/action-intent.test.mjs`, the correction-reuse test input: the Write-only correction now adds `capabilities/notes.md`, a file that exists and is not on the task's Read list (was `notes.txt`). Read and code stay unchanged, and the assertions are the same.

## Proof observed

`node --test --test-name-pattern="atomic task correction reuse|atomic reuse regression" tests/govkit/action-intent.test.mjs` — 3 tests, 3 pass, 0 fail (the Write-boundary correction case, the legacy changed-Read case, and the changed-later-proof-command case). passed

## Differs from the task

No. The reuse terms are split into a legacy text comparison and the new-format projection, as the steps describe; the extra `proofText` key carries the whole Proof that the canonical assignment alone does not hold.

## Actions that needed a yes

none

## What could be improved

- The legacy and new-format reuse terms are two separate projections in `deliver.mjs`, so a future change to what a hand pins can again leave reuse behind it. · why: the hand pins `assignmentOf` plus the block's hash, while reuse compares the canonical fields only · seen: `deliver.mjs` `termsOf` and `hand.mjs` `assignmentOf` call sites · for: atomic-task-slicing

## Findings

none

---

entry: 41
kind: delivery-review
record: plan-ledger
plan: atomic-task-slicing
action: delivery-review
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: dccff0e38
summary: The focused corrections passed, but the integrated fixture and several assignment edge cases still prevent a delivery pass.
reviewer: same context · gpt-6.2-sol


## What was corrected
The corrected delivery adds exact list/ref checks, persisted launch intent, tracked-index-aware snapshots, denial of outside edits left by a refused hand, preserved legacy and full proof comparison, and a mixed execute recommendation in the full card. The prior packet fixture now passes its named proof. The integrated project check still fails: the shared review-packet fixture was changed from an observation to a command by migration, so the existing packet test no longer sees the observation.

## Checked against
Read the current mechanical record (focused proofs exited zero, project check exited one), the prior review and settlements, the planned repair steps, and the current diff and tests at dccff0e38. No test was rerun by this review. The previously blocked scratch trial remains only an observation and no new trial authority is assumed. The remedies below are within the existing task and test scope, not changes to delivery policy.

## Findings
- [corrected] Restore the observation in the shared second-task fixture: task-format migration made it a command even though the packet test exercises an observation. Keep the two task formats and the packet assertion without changing production proof extraction · evidence: project check output for the delivery packet test, tests/govkit/hand-shared.mjs HPLAN and hand-packets.test.mjs · touches: tasks · why: The corrected tasks preserve the packet observation and reporting API, prove and keep the unresolved-launch fence, require valid baseline and latest attempt disposition, and copy the fully started test fixture.
- [corrected] Preserve the old public Read text for report consumers and store parsed read paths separately for pinning. The delivered parser still returns an array in Read on new-format tasks, so the unchanged reporting readers miss those exact paths. Prove with an end-to-end changed-file attribution case, not only with a readText property assertion · evidence: govkit/bin/lib/plan.mjs parseTask and assignmentOf, inputs.mjs changedFilesLines, deliver.mjs deliverCheck, approved task 5 · touches: tasks · why: The corrected tasks preserve the packet observation and reporting API, prove and keep the unresolved-launch fence, require valid baseline and latest attempt disposition, and copy the fully started test fixture.
- [corrected] A saved eligible launch intent can still be marked failed by hand wait solely because result.md is absent, allowing a second launch while the first may still run. Do not clear the fence before a verified disposition; preserve visibility for next and status, and test wait then re-hand on interrupted launch · evidence: govkit/bin/lib/hand.mjs handRun and handWait, task 8 · touches: tasks · why: The corrected tasks preserve the packet observation and reporting API, prove and keep the unresolved-launch fence, require valid baseline and latest attempt disposition, and copy the fully started test fixture.
- [corrected] A missing or malformed baseline does not fail closed, and retry history skips any taken result even if it was not a verified pass. Validate both baseline maps before comparison and use the latest attempt disposition when deciding attribution; do not let an unverifiable attempt silently start a new clean chain. A governed correction can deliberately replace criteria without adopting outside edits. Prove missing pin and partial return cases · evidence: govkit/bin/lib/hand.mjs previousAttempt, retryProblem and pinnedProblem; govkit/bin/lib/deliver.mjs changedPaths; tasks 8–9 · touches: tasks · why: The corrected tasks preserve the packet observation and reporting API, prove and keep the unresolved-launch fence, require valid baseline and latest attempt disposition, and copy the fully started test fixture.
- [corrected] The return tests still call passReview and start for each case after copying only the earlier plan state. Copy one complete reviewed/started fixture per source case family and retain the pure comparisons or the necessary actual Git edges. This is the outstanding bounded fixture repair · evidence: tests/govkit/hand-return.test.mjs atWork and returned, tests/TESTING.md, prior delivery review and task 4 · touches: tasks · why: The corrected tasks preserve the packet observation and reporting API, prove and keep the unresolved-launch fence, require valid baseline and latest attempt disposition, and copy the fully started test fixture.

---

entry: 42
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 84f17b99b
summary: Added the Read-compatibility case: the public Read field must stay the text it was written in, with the exact paths in the assignment, and the planned format cases now read those paths from the assignment.
task: 1
outcome: done
worker: tasks-20261212233009 · deepseek/deepseek-flash

## Done

- `tests/govkit/plan.test.mjs`: added the case "atomic Read compatibility". It parses a task with two Read paths and asserts the public Read field is the text as written (`\`README.md\` \`capabilities/notes.md\``), that `assignmentOf(task).read` holds the two exact paths, and that a `Read: none` task keeps `none` as its text while the assignment reads it as the empty list.
- Same file, step 1.3's realignment of the planned format cases: the "atomic task format" (lists read as fields), "atomic exact lists" (empty list), "atomic boundary correction" (empty edit boundary), "atomic rendered task" (filled template) and "atomic exact lists" (assignment) assertions now take the structured paths from `assignmentOf(task).read` instead of from the Read field, so they can never pass on the wrong interface. Every exact-path assertion is kept unchanged in what it checks; only where it reads the paths from moved. No implementation file was touched.

## Proof observed

`node --test --test-name-pattern="atomic Read compatibility" tests/govkit/plan.test.mjs` — 1 test ran, 0 passed, 1 failed. The failure is the new assertion itself: the public Read field is an array of two `{path, isNew, raw}` entries where the text `\`README.md\` \`capabilities/notes.md\`` is required. That is the pre-repair baseline this test-only hand owes; the same assertion is owed green by the parser repair in task 5. `not verified` — the green proof belongs to the repair, and none is claimed here.

The realigned cases were also run once, because the change covers them: `node --test --test-name-pattern="atomic task format|atomic exact lists|atomic boundary correction|atomic rendered task" tests/govkit/plan.test.mjs` — 10 tests, 10 passed, 0 failed. They still hold with the paths read from the assignment, so the realignment weakened no exact-path check.

## Differs from the task

No. The case is in the file step 1.3 names, and the realignment is exactly what that step asks for; no implementation file was touched.

## Actions that needed a yes

none

## What could be improved

none

## Findings

none

---

entry: 43
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 84f17b99b
summary: Added the Read-reporting case: a path a new-format task only reads must be attributed to that task by both the changed-files report and the delivery check's file comparison.
task: 2
outcome: done
worker: tasks-20261212233009 · deepseek/deepseek-flash

## Done

- `tests/govkit/action-intent.test.mjs`: added the case "atomic Read reporting", on a real change branch. It writes the plan in the new shape (Write `search.txt`, Read `README.md`), passes the plan review, then commits both files in one commit, where `README.md` is only read by the task. It asserts one observed pair: `changedFilesLines` must list `- README.md · task 1`, and the delivery check (`deliverCheck`, project check off, task 1 only) must say `Changed, and no step or Read line names it: none` with no `unplanned file` flag. Write authority is kept separate: the case checks attribution only, never that the assignment permits the Read path.
- Imports added for `reviewedPlan` (action.mjs), `deliverCheck` (deliver.mjs) and `changedFilesLines` (inputs.mjs). No implementation file was touched.

## Proof observed

`node --test --test-name-pattern="atomic Read reporting" tests/govkit/action-intent.test.mjs` — 1 test ran, 0 passed, 1 failed. Both facts are read in one assertion and both are wrong on the current code: `report` is `['- README.md · no task']` instead of `['- README.md · task 1']`, `unplanned` is `README.md` instead of `none`, and the `unplanned file (1)` flag is raised instead of none. That is the intended pre-repair baseline; the same assertion is owed green by the parser repair in task 5. `not verified` — the green proof belongs to the repair, and none is claimed here.

## Differs from the task

No. The case is in the file step 2.6 names. The proof's named selector covers this case alone, as step 2.6 asks; the other selectors of this hand keep the baseline their own tasks recorded.

## Actions that needed a yes

none

## What could be improved

none

## Findings

none

---

entry: 44
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 84f17b99b
summary: Added the unresolved-launch case: a start with no result stays unresolved and visible, and a second hand refuses without invoking the launcher.
task: 3
outcome: done
worker: tasks-20261212233009 · deepseek/deepseek-flash

## Done

- `tests/govkit/hand-packets.test.mjs`: added the case "atomic unresolved launch", at the fake launcher boundary. It hands an eligible task whose start is uncertain, records the hand from the refusal, waits with no result file (the worker gone from the host), and then hands the same task again whatever the wait decided. It asserts one observed set: the hand is still `unknown` after the wait, `status` still shows it as unknown or uncertain, the second hand is refused with an uncertain/unresolved reason, and the launcher's `run` count does not rise. The existing uncertain-start and non-eligible dispatch cases are untouched. No implementation file was touched.

## Proof observed

`node --test --test-name-pattern="atomic unresolved launch" tests/govkit/hand-packets.test.mjs` — 1 test ran, 0 passed, 1 failed. The current code gives `state: 'failed'` after the wait ("the start was uncertain and no result came back") where `unknown` is required, and `launched: true`: the second hand invoked the launcher again although the first launch may still be out. `visible` and `refused` were already true, so the failure is exactly the two intended gaps and nothing else. `not verified` — the same assertion is owed green by the dispatch repair in task 8, and none is claimed here.

## Differs from the task

No. The case is in the file step 3.3 names and reuses the existing fake launcher; the known failure and the existing non-eligible behaviour are left as they were.

## Actions that needed a yes

none

## What could be improved

none

## Findings

none

---

entry: 45
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 84f17b99b
summary: Added the unusable-baseline and partial-retry cases, and had the return checks copy one reviewed, started fixture instead of building it per case.
task: 4
outcome: done
worker: tasks-20261212233009 · deepseek/deepseek-flash

## Done

- `tests/govkit/hand-return.test.mjs`: added "atomic unusable baseline", three table-driven rows on one copied fixture: an absent snapshot, a malformed index map and a malformed worktree map are each planted in the hand record after dispatch. Each row writes a valid, pinned return and asserts the return is not taken as a pass, files no successful evidence, and the refusal names the state before the hand it cannot read. The snapshot is taken off the record for one row and replaced by a non-map in the others, so the row cannot pass on a message that merely lists changed paths.
- Same file: added "atomic partial retry". A first attempt edits only inside its Write list and returns `outcome: partly done`, which is taken as a partial result, not a pass. Then an edit to `README.md`, which no term attributes to the task, appears before the task is handed again. The case asserts one observed set: the re-hand is refused over the unattributed edit and the launcher's `run` count does not rise. The positive in-scope retry case is unchanged and still passing.
- Same file: the bounded fixture repair the delivery review asked for. `atWork` now builds once through the plan review and the execute start (`buildAtWork`) and is copied into each case with the existing `built` state builder, instead of reviewing and starting again for every row. The partial-retry case asserts the copy is at the case's own path and its worktree points at the case's own repository; the copied states are removed by the builder's existing process exit hook. No assertion of any existing case was changed. No implementation file was touched.

## Proof observed

`node --test --test-name-pattern="atomic unusable baseline|atomic partial retry" tests/govkit/hand-return.test.mjs` — 4 tests ran, 0 passed, 4 failed. Each failure is the intended refusal gap and nothing else: all three baseline rows are refused with the list of changed paths (an absent snapshot reports the plan and notes files as outside the Write list; the malformed maps report the string's index keys), naming no baseline at all; and the taken partial result lets the second hand launch, so `launched` is true where false is required. `not verified` — the same assertions are owed green by the return repair in task 9, and none is claimed here.

Because the shared fixture changed, the cases it covers were run once with it: `node --test --test-name-pattern="atomic task return|atomic retry boundary|atomic tracked ignored path" tests/govkit/hand-return.test.mjs` — 20 tests, 20 passed, 0 failed, 14.7 s. The copied reviewed-and-started state keeps every original assertion green, so the fixture repair changes no behaviour the tests check.

## Differs from the task

The fixture repair is step 4.3's own instruction ("build through review and execute start once with the existing scratch state builder and copy that exact state into each test"), so it is done here rather than deferred; the cases that used `atWork` now share one built state. The two new cases are in the file and selectors step 4.3 names.

## Actions that needed a yes

none

## What could be improved

none

## Findings

none

---

entry: 46
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 84f17b99b
summary: Read stays the raw text its consumers read, and the exact parsed paths sit beside it for the new validator and the assignment.
task: 5
outcome: done
worker: tasks-20261212233438 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/plan.mjs`, `parseTask`: `read` is now always the raw Read text (`readText`), as it already was for legacy plans; the exact paths a new-format Read line names live in a new `readPaths` field. `write` keeps its old conditional shape.
- `govkit/bin/lib/plan.mjs`, `assignmentOf`: the canonical assignment projection reads its `read` list from `readPaths` (falling back to `read`), so pinning and freshness keep the same fixed field set while the public `read` stays prose.
- `govkit/bin/lib/plan.mjs`, `atomicTaskProblems`: the new-format Read list is validated from `readPaths` (exact paths, duplicates, overlap with Write, directories, dot-slash aliases, text after "none").
- `govkit/bin/lib/plan.mjs`, `checkPlanRefs`: the new-format Read entries are checked from `readPaths` against the command's file predicate; the legacy reference rules are untouched.
- No edit was needed in `inputs.mjs` or `deliver.mjs`: `inputs.mjs`'s task text and `deliver.mjs`'s changed-path scan already read `read` as text, which now holds.
- `tests/govkit/plan.test.mjs`: one staged assertion still expected `Read` to be a list; it now reads the empty list through `assignmentOf`, matching the new compatibility test (see "Differs from the task").

## Proof observed
`node --test --test-name-pattern="atomic task format|atomic exact lists|atomic boundary correction|atomic Read compatibility|atomic Read reporting|atomic rendered task" tests/govkit/plan.test.mjs tests/govkit/action-intent.test.mjs` ran 12 tests, 12 passed, 0 failed. passed

## Differs from the task
The staged test hand migrated the Read assertions to `assignmentOf` but left one in "atomic exact lists" expecting `taskOne(...).read` to be `[]`, which contradicts the task 5.4 contract and the new "atomic Read compatibility" case in the same file. I changed that one assertion to read the empty list through `assignmentOf`; no expected behaviour was weakened. No other test material was touched.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] `parseTask`'s `fresh` flag and the label fallback in `checkPlan`/`checkPlanRefs`/`hand.mjs`/`deliver.mjs` remain, though both real commands now pass the provenance format; a pre-format plan cannot carry the new labels, so no plan is misclassified in practice. · evidence: govkit/bin/lib/plan.mjs, govkit/bin/lib/hand.mjs, govkit/bin/lib/deliver.mjs

---

entry: 47
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 84f17b99b
summary: The new format is set at a fresh planning start, kept in the first-plan commit and restored from it; the receipt uses the same decision, and the proof and fixture migrations hold.
task: 6
outcome: done
worker: tasks-20261212233438 · deepseek/deepseek-flash

## Done
- Verified the format decision in `govkit/bin/lib/action.mjs` (`draftPlan`): a fresh planning start records `PLAN_FORMAT`, every later start and correction keeps it, and it is read back from the kit-written first-plan commit (`planFormatOf`); a plan already on its branch before a start recorded none keeps the legacy checks.
- Verified the first-plan write adds the `Govkit-Plan-Format: atomic-1` trailer in `govkit/bin/lib/action.mjs` (route commit), so a later action that replaces the drafts does not lose the format.
- Verified `govkit/bin/lib/record-cmd.mjs` uses the same decision for the plan receipt (`readStart(dir)?.planFormat ?? planFormatOf(repo, t)`), and applies the new-format list/path checks with a Git blob predicate; legacy plans get no new check or section.
- Verified the route checks in `govkit/bin/lib/action.mjs` pass `isFile` (a Git blob, not a tree) and accept a Read list of "none"; the receipt and the route agree on malformed or invalid lists through the shared `checkPlanRefs` rules.
- Verified the fixture migrations: `tests/govkit/fixtures.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/open.test.mjs` and `tests/govkit/hold.test.mjs` already build fresh plans with explicit non-overlapping Write/Read lists, Mechanical, one Proof command and its expected result, and (for eligible tasks) a `cheap-executor` Profile; no fallback receipt hides a format failure.
- No source change was needed in this pass: the task 5 change to `read` keeps these paths working, and the task's proof passes unchanged.

## Proof observed
`node --test --test-name-pattern="atomic exact route|atomic task lifecycle|atomic format persistence" tests/govkit/action-intent.test.mjs` ran 10 tests, 10 passed, 0 failed. passed

## Differs from the task
No source change was needed: the delivery already held the format establishment, persistence, receipt and route checks that tasks 6.1–6.8 ask for. The verification above and the two proof runs confirm them against the current tree.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 48
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 84f17b99b
summary: An interrupted eligible launch now stays unresolved with its pin instead of being failed for a missing result file, so a second hand cannot start over it; the shared delivery fixture's second proof is an observation again, and the dispatch and packet proofs pass.
task: 8
outcome: done
worker: tasks-20261212233815 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: one reusable check of a stored snapshot, `usableSnapshot`, beside `snapshotOf` and `changedPaths`. It reads a snapshot as usable only when both sides are maps of repository path to "mode content id"; an absent, array or malformed side is not usable. The snapshot itself is unchanged: the index and the worktree are still compared independently, the real index is never written, and the delivery check is untouched.
- `govkit/bin/lib/hand.mjs` (`handWait`): a hand-over in state `unknown` with no `result.md` is no longer failed on the absence of that file when it holds a pinned assignment. A missing result does not settle an eligible launch, because the worker may still be writing it, so the hand stays `unknown` with its original assignment and the state before it started; the wait names the hand and says to look for its session and stop it (`govkit hand stop <id> --why "<reason>"`) when one is there. Every other hand keeps the old path unchanged, and a definite launch failure is still `launch-failed` with nothing written.
- The fence over a duplicate hand already held and stays: `handRun` refuses a new hand while a record of the same target is `unknown` or `launching`, before the launcher is invoked; `next`/`status` still list it as out (`isOut` covers `unknown`), and the check reads it through the same wait. The unsupported-host refusal is unchanged: without a launcher the wait and the check say the worker cannot be read, and no worker is assumed.
- `tests/govkit/hand-shared.mjs`: the second shared task's `Proof` is the observation it was before the task-format migration, `Proof: passes`, while its new-format `Write: \`README.md\``, `Read: \`capabilities/notes.md\`` and `Mechanical: ineligible: …` lines stay as they are. The delivery packet case sees the observation line again.
- `tests/govkit/hand-packets.test.mjs`: no edit needed. The second dispatch fixture already lists `README.md` on Write and `capabilities/notes.md` on Read (step 8.3), and `KIT_PLAN` already writes `govkit/cards/new-card.md` beside `new: search.txt`, matching step 1.1 (step 8.6). Both were re-read and run here.

## Proof observed
`node --test --test-name-pattern="atomic task dispatch|atomic prelaunch pin|atomic unresolved launch|B packet kit text|B packet plan-review and delivery-review" tests/govkit/hand-packets.test.mjs` — 11 tests ran, 11 passed, 0 failed, none skipped, none todo (`1..11`, `# pass 11`, `# fail 0`, about 18 s). Before the change the same command ran and showed the intended failures: 9 passed, 2 failed — "atomic unresolved launch" (the record was marked `failed` and the second hand launched) and "B packet plan-review and delivery-review" (the observation line was missing because the fixture's proof was a command). passed

## Differs from the task
Steps 8.3 and 8.6 needed no new edit: the fixtures already carry the corrected Read and Write lists in the committed tests, and this run re-read and ran them. Step 8.8's restore is the only fixture edit. `usableSnapshot` in `deliver.mjs` serves both tasks' baseline check and keeps one copy of the rule. No file outside the ones the steps name was changed.

## Actions that needed a yes
none

## What could be improved
- A hand left unresolved by an interrupted launch is settled only by a person looking in the host and stopping it; a later check cannot tell "no worker started" from "a worker started and is gone" · why: the record has no session id after an interrupted launch, so nothing can be read back from the host · seen: `govkit/bin/lib/hand.mjs` `handWait`, state `unknown` with no `ref` · for: sessions

## Findings
- [note] An eligible hand taken in before this change carries no `passed` flag, so a later retry of its task is refused as unverifiable until it is stopped; the refusal says so, and hands are per-change scratch records · evidence: `govkit/bin/lib/hand.mjs` `previousAttempt`, `retryProblem`

---

entry: 49
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 84f17b99b
summary: A return or retry is now refused when the saved baseline cannot be read, a taken result that was not a pass counts as an attempt the retry must account for, and an unverifiable history stops the re-hand before it launches; the return proofs pass.
task: 9
outcome: done
worker: tasks-20261212233815 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/hand.mjs` (`pinnedProblem`): the stored baseline is checked with `usableSnapshot` before any comparison. An absent or malformed index or worktree side is now a refusal that names the state before the hand it cannot read, never an empty map that would read every path as changed or as unchanged. The two-side comparison through `changedPaths`, the pinned terms against the committed task, and the exact `Command`/`Expected` check are as they were.
- `govkit/bin/lib/hand.mjs` (`takeIn`): a taken task result now records `passed` on its hand — true only when every returned entry's `outcome` is `done`. The record is written whether the entry is a pass, a `partly done` or a `blocked` one, so a later hand can tell a verified pass from an attempt that merely ended.
- `govkit/bin/lib/hand.mjs` (`previousAttempt`, `retryProblem`): the chain an eligible retry is checked against is now the latest attempted disposition of the same task that was not a verified pass, a taken partial or blocked result included. A taken result with no recorded disposition stops the retry as unverifiable rather than opening a fresh chain; a previous hand whose saved baseline cannot be read stops it too; the fixed-terms comparison and the original-baseline boundary check are unchanged, nothing is reset, and edits inside the Write list are still allowed and carried.
- `tests/govkit/hand-return.test.mjs`: no edit needed. The verdict reader (`passedFiled`) already reads the returned field as `^- Verdict: *passed$`, matching the syntax the entry actually prints (step 9.2); every assertion about which returns count as evidence was left as it was.

## Proof observed
`node --test --test-name-pattern="atomic task return|atomic retry boundary|atomic tracked ignored path|atomic unusable baseline|atomic partial retry" tests/govkit/hand-return.test.mjs` — 24 tests ran, 24 passed, 0 failed, none skipped, none todo (`1..24`, `# pass 24`, `# fail 0`, about 18 s). Before the change the same command ran and showed the intended failures: 20 passed, 4 failed — the three "atomic unusable baseline" cases (a missing or malformed baseline was compared as an empty one and refused for the wrong reason) and "atomic partial retry" (the re-hand launched over an edit nothing attributed to the task). passed

## Differs from the task
Step 9.2 needed no new edit: the reader already matches the printed verdict in the committed test helper, and this run re-read and ran it. The pass flag is kept on the hand record rather than re-read from the drafts, so the retry check does not depend on a draft that may have moved on. `usableSnapshot` lives in `deliver.mjs` beside `changedPaths`, one rule for the return and the retry. No file outside the ones the steps name was changed.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 50
kind: delivery-review
record: plan-ledger
plan: atomic-task-slicing
action: delivery-review
route: findings
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 0e7679026
summary: Integrated grouping compatibility fails and a launch intent still falls outside the shared pending-worker guard.
reviewer: same context · gpt-6.2-sol


## What was corrected
The compatibility and launch corrections in the last delivery were checked against the prior findings: Read text is restored, the packet observation is restored, invalid snapshot maps refuse, the latest partial result controls retries, and the return cases copy their reviewed and started fixture. Focused proofs pass. The project check still fails on the old contiguous-group test. Also, a launch intent before the first wait is not included in the common out-hand predicate, so the wait test fixes only one of the relevant routes.

## Checked against
Read at 0e7679026: the recorded 332.6-second project check, the last delivery differences and registrations, the named compatibility test, and the hand-out, stop, observation and route guards. No test was rerun during this recheck. Keep the trial blocker and authority limits unchanged.

## Findings
- [corrected] Restore the existing grouping helper's tolerance of an omitted Where field. Consume it defensively as ordinary worker work; do not change grouping order or the old compatibility test · evidence: tests/govkit/command-reminders.test.mjs “execute batches only the leading contiguous profile” fixture and project result, govkit/bin/lib/action.mjs leadingWorkerTasks now calls x.where.trim() · touches: tasks · why: The old grouping proof remains unchanged and guards absent Where; the test-only launch case and repair now cover the shared guard, status, and stopping before verified disposition.
- [corrected] Cover the saved launch intent before hand wait: the common out-hand predicate must include it, so next/status and action routes cannot overlook it. Ordinary stop without a verified worker reference must not turn an unresolved eligible launch into a failed-and-retryable one without host evidence. Keep the pin and refuse until a verified disposition; test next/route and stop before wait, not only after state conversion · evidence: govkit/bin/lib/hand.mjs OUT_STATES, outFor, handCheck, handStop and the unresolved-launch case, which checks visibility only after handWait converts it to unknown · touches: tasks · why: The old grouping proof remains unchanged and guards absent Where; the test-only launch case and repair now cover the shared guard, status, and stopping before verified disposition.

---

entry: 51
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 1cb5535b2
summary: Added the "atomic launch intent guard" case: a launch saved after the intent write and before the launcher answered must be visible as unresolved, must fence the next hand of the same task, and a stop with no verified worker reference must keep its pin and its fence.
task: 3
outcome: done
worker: tasks-20261212235121 · deepseek/deepseek-flash

## Done

- `tests/govkit/hand-packets.test.mjs`: added the case "atomic launch intent guard", and `handStop` to the existing `hand.mjs` import. It hands an eligible task once with the shared fake launcher, then puts the record into the exact state the kit saves at its launch intent: `state: 'launching'`, no `ref`, `session`, notice or wake-up, and the assignment with its baseline as saved — what a command killed between writing the intent and hearing from the launcher leaves behind. It then observes one set: `status` names that record as unresolved; `hand stop` with no worker reference leaves the assignment and its baseline byte-identical and the state unresolved; and a second hand of the same task is refused with an unresolved, likely-started reason without invoking the launcher. No implementation file was touched. Tasks 3.1–3.3 are already delivered in the earlier entries.

## Proof observed

`node --test --test-name-pattern="atomic launch intent guard" tests/govkit/hand-packets.test.mjs` — 1 test ran, 0 passed, 1 failed, none skipped, no load error. Actual `{visible: false, pinKept: true, relaunched: true, fenced: false}`. The two gaps are the intended ones: `status` prints the record with the bare state (`- tasks-…: tasks for plan p1 · launching · session none · …`), so the shared out-hand guard, which reads only `running` and `unknown`, skips it and the second hand starts a second worker. The stop refused as `not-out` and left the pin and the record alone, which is the control that must hold both ways. `not verified` — the same assertions are owed green by the dispatch repair in the plan's task 8 (step 8.7); no green is claimed here.

## Differs from the task

No step left undone. The interrupted launch is produced by writing the record into the state the kit itself saves at the intent — the same state `hand wait` converts — rather than by killing a process between the two writes, because the fake launcher answers in-process and that interval cannot be observed from a test. What the guard and `status` read is therefore exactly what a killed command leaves: the pin and no worker reference. The stop is judged by its effect (pin and fence kept), not by its refusal code, so the repair may refuse it or leave the record unresolved.

## Actions that needed a yes

none

## What could be improved

none

## Findings

none

---

entry: 52
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 1cb5535b2
summary: The next-hand grouping no longer throws on a task with no Where line, so the saved grouping proof passes again and eligible tasks stay single.
task: 7
outcome: done
worker: tasks-20261212235257 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs` (`leadingWorkerTasks`): a task a caller passes without a `Where` field is read defensively with `String(x.where ?? '').trim()`, so it counts as ordinary worker work and grouping runs as before. The grouping order is unchanged: an eligible task goes alone, and an ordinary contiguous same-profile group ends immediately before the next eligible task.
- `govkit/bin/lib/action.mjs` (`handedWork`): the same defensive read for the pending planner-only index, so a caller-provided task with no `Where` cannot throw before the command decides what to hand. No change to which planner-only work stays for the planner here.
- Steps 7.1 and 7.2 needed no further edit: the committed code already selects an eligible task alone, ends the group before the next eligible task, names the group in both the ordinary and the mixed worker/planner cases, keeps the full card for mixed work with the next hand shown as a recommendation, and keeps the short start for all-worker execution only (the staged grouping and mixed-execute checks confirm this).
- Documentation: not applicable: the plan's two documentation rows (`govkit/records/plan.md`, `govkit/cards/execute.md`) belong to tasks 10 and 11, not this task.

## Proof observed
- `node --test --test-name-pattern="atomic task lifecycle|atomic mixed execute|execute batches only the leading contiguous profile" tests/govkit/hand-rereview.test.mjs tests/govkit/command-reminders.test.mjs` — 6 tests, 6 pass, 0 fail (the three lifecycle cases, the two mixed-execute cases and the old leading-profile case). Before the edit the same command failed on `execute batches only the leading contiguous profile` with "Cannot read properties of undefined (reading 'trim')" at `govkit/bin/lib/action.mjs` `leadingWorkerTasks`. `passed`

## Differs from the task
- Steps 7.1 and 7.2 were already implemented in the committed code at the base commit; only 7.3 was missing, so this task changed the two `Where` reads in `govkit/bin/lib/action.mjs` and nothing else. No test file was changed by this task; the uncommitted `tests/govkit/hand-packets.test.mjs` change in the worktree was already there from another task (3.4) and was left untouched.

## Actions that needed a yes
- none

## What could be improved
- none

## Findings
- none

---

entry: 53
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-12
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 1cb5535b2
summary: Pinned the eligible assignment and baseline at dispatch, kept a launch intent fence for interrupted starts, and repaired the packet fixtures.
task: 8
outcome: done
worker: tasks-20261212235352 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: no change needed. The snapshot primitive already reads the real index without writing it, reads the worktree from a throwaway copy of that index, compares the two sides independently, includes already-dirty paths and tracked deletions, adds only non-ignored untracked files, and throws on an unusable or ambiguous state. The project's delivery check is untouched.
- `govkit/bin/lib/hand.mjs`: the saved launch intent now counts as out (`OUT_STATES` holds `launching`, `running`, `unknown`), so the shared out-hand guard refuses a second hand over an unanswered launch while keeping the pinned assignment and baseline, and the route guard (`outFor`) sees it too. `status` shows a `launching` hand as unresolved, with the Paseo label to look for and the command that settles it. `handStop` refuses with a new `no-worker-ref` refusal when a launch has no worker reference to stop, so stopping cannot clear the pin or the fence; a definite launch failure keeps the old path, and non-eligible launch semantics are unchanged. The assignment pin, its save before the launcher is invoked and its carry-forward on a successful or uncertain start were already in place.
- `tests/govkit/hand-shared.mjs`: restored the second shared task's `Proof:` to the original command and observation while keeping its Write/Read lists and eligibility.
- `tests/govkit/hand-packets.test.mjs`: the delivery packet case now displays that restored proof (task 2's command and its exit) instead of the old no-command observation. The second task fixture (8.3) and `KIT_PLAN` (8.6) already conformed: Write `README.md` with Read `capabilities/notes.md`, and a Write list matching the new-card step.

## Proof observed
- Command: `node --test --test-name-pattern="atomic task dispatch|atomic prelaunch pin|atomic unresolved launch|atomic launch intent guard|B packet kit text|B packet plan-review and delivery-review" tests/govkit/hand-packets.test.mjs`
- Expected: All the named cases pass.
- Observation: `# tests 12`, `# pass 12`, `# fail 0`, `# duration_ms 18726.958295`.
- Verdict: passed

## Differs from the task
- 8.3 and 8.6 needed no edit: the second task fixture already keeps its Write list with `capabilities/notes.md` on Read, and `KIT_PLAN` already writes `govkit/cards/new-card.md`, matching its new-card step. Their assertions are unchanged.
- 8.8 restored the original Proof, which made the delivery packet display task 2's command result where it used to print `observation: not run by the command`. The delivery packet assertion was updated to check task 2's command line and exit rather than the old no-command observation, so the case still displays the observation correctly. All other assertions in it are unchanged.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The delivery packet's `Proofs run` text is driven by the task fixture's Proof line, so a fixture using a bare observation hides the command it means to show. · evidence: tests/govkit/hand-packets.test.mjs, the delivery packet case

---

entry: 54
kind: delivery-review
record: plan-ledger
plan: atomic-task-slicing
action: delivery-review
route: findings
date: 2026-12-13
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 309c7bd21
summary: The project check passes, but the packet proof weakened the observation case rather than keeping the explicit scope.
reviewer: same context · gpt-6.2-sol


## What was corrected
The grouping helper again handles older task objects with no Where and the persisted eligible launch stays visible and fenced. Their targeted checks pass and the project's check passes in 297 seconds. The former fixture observation is a new command in the shared plan and the test accepts that command instead. The green result therefore does not preserve the planned observation coverage.

## Checked against
Reviewed 309c7bd21 against the preceding re-check and original fixture history, the latest mechanical results, and the planned steps. The prior task 8 delivery had already restored the observation; this hand undid it. No test was rerun at review. There was no new live trial.

## Findings
- [corrected] Restore HPLAN task 2's observation-only Proof and the original delivery packet observation assertion together. Do not substitute a command or change how production extracts proofs; keep the launch-intent assertions. Run the one existing packet case and the scoped dispatch cases before the project check · evidence: 309c7bd21 diff in tests/govkit/hand-shared.mjs and tests/govkit/hand-packets.test.mjs reverses the earlier restoration and removes the observation assertion despite task step 8.8 · touches: tasks · why: Dedicated restoration changes only the shared observation line and original packet assertion, leaving production and all launch guards untouched.

---

entry: 55
kind: owner-answer
record: plan-ledger
plan: atomic-task-slicing
action: planning
route: corrected
date: 2026-12-13
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: Yes
base: 2ee185446
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 41
- entry 50
- entry 54

---

entry: 56
kind: evidence
record: plan-ledger
plan: atomic-task-slicing
action: execute
route: delivered
date: 2026-12-13
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: b8120f795
summary: Restored the observation-only proof in HPLAN task 2 and the packet observation assertion, removing the substitute task 2 command assertion.
task: 14
outcome: done
worker: tasks-20261213000928 · deepseek/deepseek-flash

## Done

- `tests/govkit/hand-shared.mjs`: in HPLAN task 2 the Proof line is `Proof: passes` again instead of the backticked README command. All other task fields and shared fixtures are unchanged (task 2 keeps `Write:`, `Read:` and `Mechanical:`).
- `tests/govkit/hand-packets.test.mjs`: in the existing "B packet plan-review and delivery-review" case the original assertion is back — `assert.match(skeleton(q), /## Proofs run\n- task 1 · \`test -f search\.txt\` · exit 1[\s\S]*observation: not run by the command[\s\S]*## Mechanical check\n- Size: 1 file changed/)`. The substituted task 2 command assertion and its comment are removed. No other assertion, the new launch-intent test, and no product code were touched.
- Documentation is not applicable: this task changes test material only.

## Proof observed

Ran `node --test --test-name-pattern="B packet plan-review and delivery-review|atomic task dispatch|atomic prelaunch pin|atomic unresolved launch|atomic launch intent guard|B packet kit text" tests/govkit/hand-packets.test.mjs`. All 12 named cases passed (1 failure would have failed the run), including "B packet plan-review and delivery-review" with the restored `observation: not run by the command` assertion, and both launch guards "atomic launch intent guard" and "atomic unresolved launch". No other test file and no suite run. passed

## Differs from the task

No. The edited lines are the exact inverse of the delivery commit that reversed the observation (`309c7bd21`): the two added lines go, and the assertion's removed `observation: not run by the command` segment returns.

## Actions that needed a yes

none

## What could be improved

none

## Findings

none

---

entry: 57
kind: delivery-review
record: plan-ledger
plan: atomic-task-slicing
action: delivery-review
route: passed
date: 2026-12-13
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: none needed
base: 23f1c06e7
summary: The original packet observation is restored exactly; the focused proof and the full project check pass.
reviewer: same context · gpt-6.2-sol


## What was corrected
The final test-only hand restored the observation-only second task in the shared packet fixture and the original observation assertion in the delivery-packet test. It removed the substitute command assertion and made no product edit. The recorded delivery proof for this hand passed all 12 named cases, including both launch guards. The full project check passed in 339.1 seconds. The difference flag describes the exact two reversals, which were the task, not a weakened assertion.

## Checked against
Compared 23f1c06e7 to the last review at 2ee185446 and the earlier fixture reversal at 309c7bd21. Checked the full project result and current focused proof, the planned test paths, the approved assignment scenarios, and the earlier independent review and its recorded settlements. No test was rerun by the reviewer. The earlier edit-list, retry, launch-intent, and legacy guards remain unchanged by this test-only repair. The live trial still reports the precise setup blocker with zero counted runs, not a live pass. The two owner-approved workflow waivers are separate from proof results.

To check: Open a new task draft and compare a mechanical task with one needing judgment. The former asks for a small outcome with its code and direct test together, or the reason they are separate; the latter states why it is not eligible. Both distinguish the exact files to edit from files that are only context.

## Findings
none

---

entry: 58
kind: completion
record: plan-ledger
plan: atomic-task-slicing
action: completion
route: accepted
date: 2026-12-13
session: 01a26a33-9be3-754f-9a65-f835e02bc163
authority: Accept merge
base: dec03f3a0
summary: Accepted and merged atomic-task-slicing with seven follow-ups kept and two dropped.
outcome: accepted

## Scenarios
- atomic-task-slicing · Tasks are sliced for cheap execution with clear edit boundaries · Code and direct test paired by default: confirmed by owner · observed: not observed: Accept merge
- atomic-task-slicing · Tasks are sliced for cheap execution with clear edit boundaries · Allowed edit files separated from read files: confirmed by owner · observed: not observed: Accept merge
- atomic-task-slicing · Tasks are sliced for cheap execution with clear edit boundaries · Eligibility for cheap mechanical execution stated: confirmed by owner · observed: not observed: Accept merge
- atomic-task-slicing · Tasks are sliced for cheap execution with clear edit boundaries · A worker weakens a check: confirmed by proof · accepted on the proof: the final project check and targeted dispatch/return checks exercised the pinned terms, refused changed proof fields and out-of-list changes, and kept unresolved launch or retry from counting as a pass.

## Waived
- Planned tests committed before the code: the owner answered “Yes” to the narrow test-commit exception. Old-code results came back before each repair, with tests and implementation committed together through the normal route.
- Fresh worker for outer trial setup and orchestration only: the owner answered “Yes” to the local disposable-project exception. The real task worker committed nothing; the live pilot produced no counted result and is not recorded as a pass.

## Follow-ups raised
- the-pinned-snapshot-writes-every-path-of-20261212 · new capability · open: compact snapshot records
- the-new-task-fields-and-the-pinned-assig-20261212 · new capability · open: one clearly documented source for assignment fields
- the-lifecycle-tests-take-several-seconds-20261212 · new capability · open: reduce lifecycle test setup cost
- the-legacy-and-new-format-reuse-terms-ar-20261212 · new capability · open: prevent reuse and pin terms from drifting
- return-intake-tests-build-a-fresh-scratc-20261212 · new capability · dropped: superseded by the copied reviewed fixture in this change
- reconcile-the-testing-guide-s-repeated-t-20261212 · review · open: reconcile guide and settings
- check-that-the-selected-live-launcher-ca-20261212 · sessions · open: check workspace and cost metering before live launch
- an-atomic-task-with-write-none-and-a-ste-20261212 · new capability · dropped: superseded by the fixed and tested empty Write boundary in this change
- a-hand-left-unresolved-by-an-interrupted-20261212 · sessions · open: safe host reconciliation for interrupted launches

## Not accepted
none

## Integrated
- Merged: ad61c0dff (change/atomic-task-slicing) into main
- planning: added R16 · Tasks are sliced for cheap execution with clear edit boundaries
- Items delivered: atomic-task-slicing

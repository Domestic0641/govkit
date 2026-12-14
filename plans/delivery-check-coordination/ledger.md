# Plan ledger: delivery-check-coordination

---

entry: 1
kind: approval
record: plan-ledger
plan: delivery-check-coordination
action: planning
route: plan written
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: Please proceed as you recommend, but make sure that the principles for how code and tests are structured are reflected and that this is the simplest possible solution.
base: c1d6325a5
summary: First Meaning approval: one trustworthy check before fresh review, explicit opt-in folder boundary and one test-only checkpoint
approved: meaning
checked: 2026-12-14T03:44:32.738Z
recorded: 2026-12-14T03:44:47.645Z

## Approved
The Meaning part of plans/delivery-check-coordination/plan.md as checked (fingerprint 6f8e4b3c64d4).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. May a task grant writes to a whole named folder and its descendants, including new files there, only when that folder is expressly named in the approved task?**

- Recommended: Yes: exact files remain the default. Enable this wider grant only for explicit folder entries, with the same boundary validated in planning, pinned and displayed at hand-over, and checked by the loop and delivery. Existing exact-file tasks grant nothing more.
- Other options, not recommended: Exact files only: narrower, but it requires revising the wanted item before this plan proceeds.
- Why: This delivers the wanted folder-or-file wording without silently treating an exact path, a read-only path or a matching basename as permission.

**2. May the planner make one local test-only checkpoint after plan review and before runtime changes?**

- Recommended: Yes: one checkpoint on this change branch, containing only the reviewed regression tests. The worker does not commit and nothing is pushed.
- Other options, not recommended: One combined delivery commit; it cannot establish which tests came first.
- Why: This proves the tests were fixed before the behavior they judge, without the test-order waiver the landed loop change needed.

### How it will be built

- Run the mechanical check once for unchanged relevant inputs, and choose or launch a fresh reviewer only when its packet can include the completed current result and all doubts.
- Report whether the background check is running, stopped or still uncertain, and retry cleanup once its stop is known.
- Reuse only verified evidence, avoid running work the project check already proves, and keep the timing and exact file attribution that justify the result.
- Keep a passing independent review through a hold and release when nothing reviewed has changed.
- Keep exact-file writes as the default and allow a subtree only where the approved task expressly names it as writable.

### What changes where

| Part | Where | What changes |
|---|---|---|
| One current check | Manual check, delivery start, route and direct reviewer hand | Attach to a current in-flight check or take its authenticated terminal result; do not select or start a fresh reviewer from pending or uncertain evidence. Prove one actual check across repeated unchanged requests and inspect the completed result, run identity and doubts in the launched packet. A current terminal failure may be reviewed as a failure, never as success. The same proof covers the later early-packet follow-up. |
| Current evidence | Delivery, hold and release, and completion coverage | Match the effective snapshot, trusted default base and settings, checker identity, proof terms and covered scope; validate the recorded result itself. Changed inputs invalidate affected evidence; unknown inputs, unclear status or untrustworthy results cannot admit a packet as current or clear a verdict. Hold and release alone do not invalidate a passing review; show that a substantive change does. Check the actual candidate at merge when it differs; a narrowed result is not a full pass for a different scope. |
| Background lifecycle | Status, timeout, notices and cleanup | Check launch, state and stop share one process reference. Prove running, completed and stopped states with a controlled child; exercise invalid, permission-denied, lost and uncertain references without calling them stopped or killing a process not proved to belong to the run. Check-specific wake-ups follow observed durations and the configured limits; terminal cleanup removes the wake-up and retries any deferred run cleanup without removing possibly live storage. |
| Scope and cost | Snapshot proofs and project check | Reuse independent proof of the same command and inputs, or exact equivalent project-check evidence with the same selection and expected result. Credit full paths only, exclude incomplete outcomes, and retain deliberate pre-implementation red evidence only with its original terms, provenance and independently proven final behavior. Preserve same-run per-file timings through reuse; absent or untrusted timings remain unknown. Narrow the project check only on trustworthy coverage demonstrated against real affected paths; skip test execution only when that evidence establishes none can be affected. Otherwise run the configured check in full. |
| Worker write scope | Plan validation, frozen hand, loop, and delivery attribution | A file entry stays one file. An explicit folder entry is a named subtree grant, including new files, and is pinned without widening it at hand-over or return. One rule matches path components across stages; demonstrate a valid child, a sibling or lookalike refused, and an exact file that does not turn into a folder grant. Unsafe or ambiguous targets and read/write overlap cannot expand authority. |

### Simpler alternatives considered

- Keep exact-file writes only: simpler and narrower, but it leaves explicit folder targets undelivered and would need revising the wanted item. The recommended choice keeps them opt-in instead.
- Wait only before the delivery verdict: cheaper to code but still spends a fresh review on a packet with missing proof, as the landed loop ledger shows.
- Key everything on the latest commit or always run the full check again: easy to explain but repeats work on hold, release and records-only commits and does not distinguish a changed merge candidate from the same check.

### Risks and assumptions

- Assumes: the execution loop dependency and its hand/loop matcher landed (checked: `c1d6325a5` and the execution-loop-fixes review ledger).
- Assumes: the existing expected-time scheme for task hands is not proof that mechanical-check wake-ups are correctly timed (checked: the follow-up reports premature wakes, and check and hand paths differ).
- Risk: a stale or forged pass could clear a delivery or merge in every hosted project → require authenticated current evidence, prove the mismatch and uncertainty paths, and retain the merge guard for different candidate inputs.
- Risk: test selection can miss indirect readers → use full checks when coverage is not established for the exact candidate, including uncertain changes to tests, check settings or dependencies; do not turn the general suite optimization into this work.
- Risk: folder scope can permit unwanted writes or be bypassed with similarly named paths, traversal, symlinks or ambiguity → keep exact paths default, validate/pin the explicit subtree, enforce the same boundary at each stage and prove denial at its edges.

### The ratings

- Risk: high: A stale or forged check pass can silently clear delivery or a merge for hosted projects; a wrongly widened worker boundary can authorize unintended edits.
- Openness: middle: There are a few workable choices for precise folder authority and for carrying a terminal check into review and merge; the owner’s outcome is already fixed.
- Reach: high: The parts list spans plan validation, hand-over, the execution boundary, check lifecycle, review admission and verdict, and completion coverage used across governed deliveries.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### Actions that need your yes

1. One local test-only checkpoint after plan review and before runtime changes on change/delivery-check-coordination, committed by the planner from the reviewed worker-written tests only, so independent review can see the original regression tests predate the fix. No worker commits, history rewriting or push.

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
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- main-session-did-not-use-govkit-planning-20261214 · Main session did not use govkit planning and research hand-over for audit leading to proposed items (open when the Meaning was checked)
- allow-govkit-follow-up-merge-to-merge-a-20261214 · Allow govkit follow-up merge to merge a duplicate into a taken follow-up (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- git-apply-of-a-patch-kept-under-govkit-i-20261213 · `git apply` of a patch kept under `.govkit/` is a manual step a planner could avoid by committing the test-only correction through a worker's own diff (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- automatically-start-independent-intake-f-20261212 · Automatically start independent intake from any session or workspace without the owner switching (open when the Meaning was checked)
- correct-the-separate-branch-created-noti-20261211 · Correct the separate branch-created notices that still say no commit precedes plan approval (open when the Meaning was checked)
- when-main-moves-while-the-project-s-chec-20261209 · When main moves while the project's check runs, done in place throws away a passing check and runs the whole suite again, though the new main only touched other files (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-route-not-accepted-wrote-none-under-20261209 · The route 'not accepted' wrote 'none' under Not accepted, dropping the [open] reason written in the completion draft, so the owner's reason is no finding (open when the Meaning was checked)
- the-ask-to-accept-a-change-is-written-by-20261209 · The ask to accept a change is written by the agent and its text is recorded nowhere, unlike the asks about what is wanted and on the plan (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- sessions-put-an-offer-of-a-cheaper-or-st-20261209 · Sessions put an offer of a cheaper or stronger model in the same ask as the work in nearly every run (open when the Meaning was checked)
- choose-the-tests-a-change-runs-from-the-20261209 · Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none (open when the Meaning was checked)
- a-trial-harness-script-that-makes-the-pr-20261209 · A trial harness script that makes the project, sets each moment's starting state with the kit's commands and a Paseo stub, and starts or answers a run (open when the Meaning was checked)
- a-route-done-in-place-that-is-killed-dur-20261209 · A route done in place that is killed during its check leaves its commit on the change's branch; govkit next then says a rating was raised and sends the work to a plan review, and the route refuses not-in-place (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- when-an-item-changes-a-requirement-the-t-20261208 · When an item changes a requirement, the text shown to the owner gives only the scenarios that are new or changed, not the whole requirement (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- completion-s-record-can-say-follow-ups-r-20261207 · Completion's record can say 'Follow-ups raised: none' when the change raised one, and a follow-up named to the owner can be missing from the list (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-host-level-publication-setting-that-pr-20261207 · A host-level publication setting that projects inherit, so each project need not set its own (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: delivery-check-coordination
action: plan-review
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 1e792d914
summary: Correct the conflicting regressions, baseline proof scope, task trace and reachable check selection before building.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Read
At 1e792d914 I read the approval in the ledger, the wanted delivery-check-coordination item, purposes and requirements for review, execution, owner-approvals, planning, sessions and completion, research 208, 212, 222, 226, 249–251, 254, 257–258, Meaning and Tasks.
I checked the ratings rule, packet standards, tests/TESTING.md, govkit.yaml, check configuration, plan, loop, hand, delivery, verification, action and next paths, relevant tests and command guide. No tests run.

## Do the tasks carry the whole meaning and nothing more?
All listed task paths exist and the writes fit Parts affected. The checkpoint alone belongs here: inspecting and committing the named test diff locally is bounded, reversible and specifically authorized. Test-first separation explains pairing; explicit grants, frozen terms and eligibility have corresponding work or existing guards. The focused runtime filters and guide inspection are short, but the two baseline assignments do not each give one short proof. The shared Realizes line obscures the actual obligations. Two existing tests require behavior the change must remove.

## Are the Tests and Documentation sections sound?
The guide edit names the command user, file and decisions needed to use snapshot checks, wait and grant scope. In-memory policies, fake time, one real process for host agreement and small repositories for actual hand, ledger and merge boundaries are justified. Keep the single checkpoint after all baseline returns. Replace contradictory assertions there rather than adding parallel claims. A passing pure selector table cannot show that a real check can be narrowed. The Growing guide requires actual changed-path evidence before relying on selection.

## Are the stated risks true, and what was left out?
The landed loop matcher is shared by hand and loop, but planning still requires exact step membership. A hand estimate is not a check estimate: the detached host and verification record have their own wake and liveness paths. The pid: versus pid- mismatch is real; ownership must be observed separately. Matching current inputs and authenticated results plus retaining the candidate guard limit false passes. Unknown readers require full fallback. Component matching alone cannot stop symlink escape; the planned repository checks and denial cases matter. The omitted risk is that old tests positively require pending packets and implicit folder authority, so the new focused filters could pass while everyday verification fails.

## Can the tasks deliver the meaning and serve the purposes?
The approved opt-in grant changes only the intended planning scenario. Waiting before launch is compatible with optional overlapping reading; retain automatic dispatch on terminal recovery, not a requirement for the owner to hand again. Hold continuity must still validate the returned independent draft and approval. Outcome filtering, timing provenance, bounded recovery and guarded cleanup support the other purposes without changing acceptance or re-review policy. The selection promise is not demonstrated end to end, and the planned proof and task boundaries need correction below.

## Is the research enough to judge the approach?
Enough for the architecture, not the positive selection path. The historical adoption reports and landed delta distinguish reattachment from a different merge candidate. Input-keyed caching and process error semantics support conservative reuse, not identity by PID alone. The inventory missed the old pending-packet assertion and did not establish a source of trusted reader coverage. The repository declares a command and bounds, not a reader map. Resolve the coverage question below before assuming the savings.

## Is there a better way the plan did not list?
Exact-only grants miss the item; verdict-only waiting still wastes review; HEAD-only reuse repeats work while assuming identical merge trees risks a false pass. Keep one decision per boundary and the current run store. The cheaper alternative is to convert the existing pending-packet test into the controlled admission proof, retaining its generation and record assertions, rather than keep a sleeping fixture alongside another routed proof. The loop policy can likewise be pinned in its existing table. No additional real agent, scheduler or suite run is needed.

## Is the plan's level right?
High risk: silent false passes or widened writes can affect other projects despite reversible code. Middle openness: a fixed outcome leaves a few credible grant and result-transfer choices. High reach: many dependent planning, execution, review and completion paths consume the decisions. I agree with all three and the beyond-simple choice route, approval before independent challenge review and owner acceptance after delivery.

## What could be improved
none

## Findings
- [corrected] Replace the pending-packet expectation in the test checkpoint and consolidate the admission proof: use controlled pending then terminal state, retaining one generation, record-only reads and exactly one due hand after completion. Include the changed case in the focused green proof. · evidence: tests/govkit/delivery-run.test.mjs:337–358 sleeps and demands a hand id and unfinished packet; steps 1.2 and 7.3 instead refuse that hand and the admission proof selects only hand-rereview.test.mjs · touches: tasks · why: Replace the sleeping pending-packet test with one controlled pending-to-terminal admission proof, include the existing loop boundary table in the checkpoint and green scope proof, make each baseline one named bounded command, and trace each runtime task in its steps to the unchanged requirement it serves; the Realizes field accepts only the changed planning requirement
- [corrected] Add the existing loop boundary table to the test writer’s Write list, checkpoint and scope proof. Distinguish an exact bare path from an explicitly approved folder for both dirty ownership and return, retaining the lookalike refusals. · evidence: tests/govkit/loop.test.mjs:203–216 grants descendants for bare src and src/ without type evidence; steps 2.2 and 4.3 change this contract but no task may edit that file · touches: tasks · why: Replace the sleeping pending-packet test with one controlled pending-to-terminal admission proof, include the existing loop boundary table in the checkpoint and green scope proof, make each baseline one named bounded command, and trace each runtime task in its steps to the unchanged requirement it serves; the Realizes field accepts only the changed planning requirement
- [corrected] What existing trusted input proves a real nonempty narrowed selection and an empty one? Name its production path and prove both through the check runner with counted invocations and a changed indirect reader forcing full fallback. If no such source exists, resolve the scope gap rather than passing synthetic coverage into an otherwise unreachable branch. · evidence: steps 2.3 and 11.2; govkit/bin/lib/config.mjs:125 provides command and bounds, tests/TESTING.md:68–69 disclaims selection, and deliver.mjs:590–656 runs proofs before the project command; research 257 identifies no positive contract · touches: meaning (the reviewer said tasks) · why: The owner said Yes to leaving file-based test selection out and revising the plan; the wanted item and Meaning now keep full configured checks on changed inputs, preserve trustworthy reuse, and leave the path-selection follow-up separate without changing its status
- [corrected] Give each baseline assignment one bounded named check with an explicit filter and files, splitting by behavior as needed while keeping one planner checkpoint. Require selected cases and intended assertion failures, not zero matches or setup failures. · evidence: tasks 1 and 2 each request one run per affected proof group across unrelated behaviors without a named baseline command; planning R11 and R16 require a small proof and one small behavior per task · touches: tasks · why: Replace the sleeping pending-packet test with one controlled pending-to-terminal admission proof, include the existing loop boundary table in the checkpoint and green scope proof, make each baseline one named bounded command, and trace each runtime task in its steps to the unchanged requirement it serves; the Realizes field accepts only the changed planning requirement
- [corrected] Trace each task to the requirement it actually delivers, retaining the explicit boundary scenario for scope work. · evidence: every Realizes line repeats planning R16, including terminal admission (review R4), wake and recovery (sessions R12), hold continuity (owner-approvals R10) and timing (review R9); planning R11 requires the requirement the task makes true · touches: tasks · why: Replace the sleeping pending-packet test with one controlled pending-to-terminal admission proof, include the existing loop boundary table in the checkpoint and green scope proof, make each baseline one named bounded command, and trace each runtime task in its steps to the unchanged requirement it serves; the Realizes field accepts only the changed planning requirement

---

entry: 3
kind: approval
record: plan-ledger
plan: delivery-check-coordination
action: planning
route: plan written
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: Mark it as a follow up and please continue w rhe plan
base: f0a2ac125
summary: Run the mechanical check once for unchanged relevant inputs, and choose or launch a fresh reviewer only when its packet can include the completed current result
approved: revised meaning
re-check: in context: the kit measures 8 changed lines out of 81 in protected Meaning, and the scope removal and task corrections answer Astra’s findings.
checked: 2026-12-14T03:59:03.062Z
recorded: 2026-12-14T03:59:12.857Z

## Approved
The Meaning part of plans/delivery-check-coordination/plan.md as checked (fingerprint 46677bda147b).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Keep the full configured project check when relevant inputs change, rather than adding a way to skip tests based on changed files now?**

- Recommended: Keep file-based selection out of this change. Still reuse a trustworthy result for unchanged inputs, and do not run a separate task proof when independent evidence already proves it.
- Other options, not recommended: Add a new way for projects to declare and prove affected test coverage now; that is a larger change and its safety is not yet shown.
- Why: The kit has no trusted source for which tests read a file, directly or indirectly. The owner said “Yes” to leaving that work out and revising the plan.

**2. May a task grant writes to a whole named folder and its descendants, including new files there, only when that folder is expressly named in the approved task?**

- Recommended: Yes: exact files remain the default. Enable this wider grant only for explicit folder entries, with the same boundary validated in planning, pinned and displayed at hand-over, and checked by the loop and delivery. Existing exact-file tasks grant nothing more.
- Other options, not recommended: Exact files only: narrower, but it requires revising the wanted item before this plan proceeds.
- Why: This delivers the wanted folder-or-file wording without silently treating an exact path, a read-only path or a matching basename as permission.

**3. May the planner make one local test-only checkpoint after plan review and before runtime changes?**

- Recommended: Yes: one checkpoint on this change branch, containing only the reviewed regression tests. The worker does not commit and nothing is pushed.
- Other options, not recommended: One combined delivery commit; it cannot establish which tests came first.
- Why: This proves the tests were fixed before the behavior they judge, without the test-order waiver the landed loop change needed.

### How it will be built

- Run the mechanical check once for unchanged relevant inputs, and choose or launch a fresh reviewer only when its packet can include the completed current result and all doubts.
- Report whether the background check is running, stopped or still uncertain, and retry cleanup once its stop is known.
- Reuse only verified evidence, avoid running work the project check already proves, and keep the timing and exact file attribution that justify the result.
- Keep a passing independent review through a hold and release when nothing reviewed has changed.
- Keep exact-file writes as the default and allow a subtree only where the approved task expressly names it as writable.

### What changes where

| Part | Where | What changes |
|---|---|---|
| One current check | Manual check, delivery start, route and direct reviewer hand | Attach to a current in-flight check or take its authenticated terminal result; do not select or start a fresh reviewer from pending or uncertain evidence. Prove one actual check across repeated unchanged requests and inspect the completed result, run identity and doubts in the launched packet. A current terminal failure may be reviewed as a failure, never as success. The same proof covers the later early-packet follow-up. |
| Current evidence | Delivery, hold and release, and completion coverage | Match the effective snapshot, trusted default base and settings, checker identity, proof terms and covered scope; validate the recorded result itself. Changed inputs invalidate affected evidence; unknown inputs, unclear status or untrustworthy results cannot admit a packet as current or clear a verdict. Hold and release alone do not invalidate a passing review; show that a substantive change does. Check the actual candidate at merge when it differs; a narrowed result is not a full pass for a different scope. |
| Background lifecycle | Status, timeout, notices and cleanup | Check launch, state and stop share one process reference. Prove running, completed and stopped states with a controlled child; exercise invalid, permission-denied, lost and uncertain references without calling them stopped or killing a process not proved to belong to the run. Check-specific wake-ups follow observed durations and the configured limits; terminal cleanup removes the wake-up and retries any deferred run cleanup without removing possibly live storage. |
| Scope and cost | Snapshot proofs and project check | Reuse independent proof of the same command and inputs, or exact equivalent project-check evidence with the same selection and expected result. Credit full paths only, exclude incomplete outcomes, and retain deliberate pre-implementation red evidence only with its original terms, provenance and independently proven final behavior. Preserve same-run per-file timings through reuse; absent or untrusted timings remain unknown. Run the full configured project check when its relevant inputs change or prior coverage cannot be trusted. Do not select or skip project tests by changed path. |
| Worker write scope | Plan validation, frozen hand, loop, and delivery attribution | A file entry stays one file. An explicit folder entry is a named subtree grant, including new files, and is pinned without widening it at hand-over or return. One rule matches path components across stages; demonstrate a valid child, a sibling or lookalike refused, and an exact file that does not turn into a folder grant. Unsafe or ambiguous targets and read/write overlap cannot expand authority. |

### Simpler alternatives considered

- Keep exact-file writes only: simpler and narrower, but it leaves explicit folder targets undelivered and would need revising the wanted item. The recommended choice keeps them opt-in instead.
- Wait only before the delivery verdict: cheaper to code but still spends a fresh review on a packet with missing proof, as the landed loop ledger shows.
- Key everything on the latest commit or always run the full check again: easy to explain but repeats work on hold, release and records-only commits and does not distinguish a changed merge candidate from the same check.

### Risks and assumptions

- Assumes: the execution loop dependency and its hand/loop matcher landed (checked: `c1d6325a5` and the execution-loop-fixes review ledger).
- Assumes: the existing expected-time scheme for task hands is not proof that mechanical-check wake-ups are correctly timed (checked: the follow-up reports premature wakes, and check and hand paths differ).
- Risk: a stale or forged pass could clear a delivery or merge in every hosted project → require authenticated current evidence, prove the mismatch and uncertainty paths, and retain the merge guard for different candidate inputs.
- Risk: looking at changed paths can miss indirect readers → keep the full configured check for changed or unknown inputs and leave path-based selection out.
- Risk: folder scope can permit unwanted writes or be bypassed with similarly named paths, traversal, symlinks or ambiguity → keep exact paths default, validate/pin the explicit subtree, enforce the same boundary at each stage and prove denial at its edges.

### The ratings

- Risk: high: A stale or forged check pass can silently clear delivery or a merge for hosted projects; a wrongly widened worker boundary can authorize unintended edits.
- Openness: middle: There are a few workable choices for precise folder authority and for carrying a terminal check into review and merge; the owner’s outcome is already fixed.
- Reach: high: The parts list spans plan validation, hand-over, the execution boundary, check lifecycle, review admission and verdict, and completion coverage used across governed deliveries.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

### Actions that need your yes

1. One local test-only checkpoint after plan review and before runtime changes on change/delivery-check-coordination, committed by the planner from the reviewed worker-written tests only, so independent review can see the original regression tests predate the fix. No worker commits, history rewriting or push.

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
revised meaning; changed since the last approval: What changes where, Decisions, Risks and assumptions, Not included
## Follow-ups read
- use-one-enforced-decision-for-fresh-plan-20261214 · Use one enforced decision for fresh plan re-review at approval, hand-over and verdict (open when the Meaning was checked)
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- main-session-did-not-use-govkit-planning-20261214 · Main session did not use govkit planning and research hand-over for audit leading to proposed items (open when the Meaning was checked)
- allow-govkit-follow-up-merge-to-merge-a-20261214 · Allow govkit follow-up merge to merge a duplicate into a taken follow-up (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- git-apply-of-a-patch-kept-under-govkit-i-20261213 · `git apply` of a patch kept under `.govkit/` is a manual step a planner could avoid by committing the test-only correction through a worker's own diff (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- automatically-start-independent-intake-f-20261212 · Automatically start independent intake from any session or workspace without the owner switching (open when the Meaning was checked)
- correct-the-separate-branch-created-noti-20261211 · Correct the separate branch-created notices that still say no commit precedes plan approval (open when the Meaning was checked)
- when-main-moves-while-the-project-s-chec-20261209 · When main moves while the project's check runs, done in place throws away a passing check and runs the whole suite again, though the new main only touched other files (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-route-not-accepted-wrote-none-under-20261209 · The route 'not accepted' wrote 'none' under Not accepted, dropping the [open] reason written in the completion draft, so the owner's reason is no finding (open when the Meaning was checked)
- the-ask-to-accept-a-change-is-written-by-20261209 · The ask to accept a change is written by the agent and its text is recorded nowhere, unlike the asks about what is wanted and on the plan (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- sessions-put-an-offer-of-a-cheaper-or-st-20261209 · Sessions put an offer of a cheaper or stronger model in the same ask as the work in nearly every run (open when the Meaning was checked)
- choose-the-tests-a-change-runs-from-the-20261209 · Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none (open when the Meaning was checked)
- a-trial-harness-script-that-makes-the-pr-20261209 · A trial harness script that makes the project, sets each moment's starting state with the kit's commands and a Paseo stub, and starts or answers a run (open when the Meaning was checked)
- a-route-done-in-place-that-is-killed-dur-20261209 · A route done in place that is killed during its check leaves its commit on the change's branch; govkit next then says a rating was raised and sends the work to a plan review, and the route refuses not-in-place (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- when-an-item-changes-a-requirement-the-t-20261208 · When an item changes a requirement, the text shown to the owner gives only the scenarios that are new or changed, not the whole requirement (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- each-task-s-proof-covers-only-its-own-fi-20261208 · Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- the-one-ask-for-simple-work-is-long-for-20261207 · The one ask for simple work is long for a small fix and says some things twice (open when the Meaning was checked)
- stale-texts-after-levels-the-where-here-20261207 · Stale texts after levels: the Where here line of the plan template, the capability count in AGENTS.md, the reviewer-model line in the ratings rule, and at any level in review R2 (open when the Meaning was checked)
- make-the-record-check-s-rows-plangap-ana-20261207 · Make the record check's rows (`planGap`, `analysePlan` in record-cmd.mjs) name the Risk, Openness and Reach lines for a plan with ratings (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- completion-s-record-can-say-follow-ups-r-20261207 · Completion's record can say 'Follow-ups raised: none' when the change raised one, and a follow-up named to the owner can be missing from the list (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item is the first section of its plan for all work, not a separate record: a wanted thing not yet planned is a plan with only that section written (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · A plan's scenario table needs a row for every unchanged scenario of a requirement the item changes (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- a-host-level-publication-setting-that-pr-20261207 · A host-level publication setting that projects inherit, so each project need not set its own (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)
- a-change-to-the-constitution-that-the-re-20261205 · A change to the constitution that the request did not name is its own line in the ask, and what the owner proposes is filed with their words, not offered back. (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: delivery-check-coordination
action: plan-review
route: passed
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: c1d6325a5
summary: Revised scope and focused regression plan answer all five independent findings; no second independent review needed
reviewer: same context · gpt-6.2-sol
level: challenge
meaning-unchanged: yes


## What was corrected
- Early reviewer admission (2.1): replaced the sleeping pending-packet expectation with one controlled pending-to-terminal admission case in `tests/govkit/delivery-run.test.mjs`; the green command selects it and the hold continuity cases. It counts the check, denies the early hand, and checks the completed packet and automatic terminal admission.
- Write-boundary table (2.2): the existing `tests/govkit/loop.test.mjs` is in the test assignment, checkpoint and final scope proof; bare exact paths, explicit children, lookalikes and governed hand returns are distinguished.
- Reachable check selection (2.3): the owner approved leaving path-based selection out. The revised item, Meaning and tasks keep the configured full check when inputs change or prior evidence cannot be trusted. Do not build a selector or count the old path-selection follow-up as delivered.
- Baseline proofs (2.4): each of the ten test-writing assignments has an explicit filtered command, a time bound, selected-case requirements and the intended pre-fix observation; one planner checkpoint precedes every runtime task. Final check commands are separate from baseline observations.
- Requirement trace (2.5): the task steps and baseline proofs give their specific existing requirements and the scope task names the changed planning scenarios. The kit's `Realizes` field only accepts changed item requirements; the explicit trace does not change specs or pretend otherwise.

## Checked against
Read the revised plan and the checked approval at 0a9057df8, the revised wanted item on records at eea87fe46, the original independent review in entry 2 against 1e792d914, the settled findings, and the affected plan and test surfaces. The kit's protected Meaning comparison is 8 changed lines out of 81; the scope removal and implementation-list changes answer that review and do not warrant a new fresh context. The unchanged design judgments and ratings stand. The focused judgments use in-memory inputs and fake time; the named existing fixtures are kept for live process or persisted Git/hand boundaries only. The biggest savings are one authenticated current check and avoiding independently proved overlaps, with no suite or budget changes. Checked affected paths, proof filters, the test-only checkpoint boundary, and the existing parser's requirement-name constraint. No implementation or tests run.

## Findings
none

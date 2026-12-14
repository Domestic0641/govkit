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

---

entry: 5
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 6d3557b9b
summary: exact-file and explicit-folder write scope pinned across planning, hand, loop and delivery
task: 1
outcome: done
worker: tasks-20261214040023 · deepseek/deepseek-flash

## Done
- `tests/govkit/plan.test.mjs`: two new cases under `coordination: write scope`. One runs pure path rows through `checkPlan` with the atomic format (a realm of rows, no repository): an explicit `src/` grant accepts a child and a file the task makes; `src2/` and a sibling of an exact file are refused as outside the Write list; an exact bare path stays one file; `../src/`, `src/../../etc/` and `/etc/` are refused; a Read path inside the `src/` grant conflicts with it and the folder is no longer refused as a folder. The other reads one plan against a repository (`checkPlanRefs`) for the validated path type.
- `tests/govkit/loop.test.mjs`: replaced the implicit-folder table with `coordination: write scope`: a bare `src` is one exact path (covers only itself), `src/` is the subtree grant (covers children and itself), and `src2/a.mjs`, `src-extra/a.mjs`, `notsrc/a.mjs` and `lib/a.mjs` are refused by both `writeBoundary` and `dirtyBlocker`. The untracked-folder test now authorizes `new/` instead of `new`, so its claim (an adequate grant covers both files) holds under the new rule.
- `tests/govkit/loop-hand.test.mjs`: extended the existing governed folder fixture and renamed it `coordination: write scope …`: the folder plan now passes `checkPlan` (planning), the pinned assignment keeps `notes/` literally, the child under it is inside the Write list on the return and retry checks, and `loose.txt` and a `notes2/a.txt` sibling are refused by both.
- `tests/govkit/deliver.test.mjs`: `coordination: exact attribution` pins `deliveredTasks` attribution: a later task granted `docs/` owns `docs/search.txt` (a file of the very name task 1 writes) and task 1 stays delivered, while a change to task 1's own `search.txt` breaks its evidence.
- Not applicable for a document: this task writes tests only.

## Proof observed
Ran once on the final files: `node --test --test-name-pattern="coordination: (write scope|exact attribution)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs`. Five cases were selected, at least one in each named file; the run failed in 2.3 s with 4 failing and 1 passing, the intended pre-fix failures:
- `coordination: write scope — an explicit folder grants its children…` failed with `task 1: Write lists "src/", which is a folder; list the exact files inside it` and `step 1.1 edits src/child.mjs, which is not on its Write list`.
- `coordination: write scope — a bare folder path is one exact path…` failed on `a bare path is not a folder grant` (`writeBoundary({changed: ['src/a.mjs'], write: ['src']}).ok` was true).
- `coordination: write scope — an explicit folder passes planning and hand pinning…` failed with the same two planning lines for `notes/`.
- `coordination: exact attribution …` failed on `the file of the same name elsewhere belongs to the second task, not the first`: `deliveredTasks` returned `[]` where `[[1, 3]]` is required, because `laterTaskFiles`' local `under()` does not read `docs/` as covering `docs/search.txt`.
- The fifth case, `coordination: write scope — a folder entry is read from the repository as a folder…`, passed: it is the unchanged control for the repository path type, which `checkPlanRefs` already skips today.
No setup error; the command exited 1 as expected for a baseline observation. The green command belongs to runtime task 12. `passed` (the intended pre-fix observation was met; the check itself is not green until task 12).

## Differs from the task
- The checkPlanRefs row (1.1's "repository only for the validated path type") is a control today, not a regression, because `checkPlanRefs` skips any path `pathProblem` rejects, so it neither refuses nor validates the folder entry until task 12.1 makes the folder a valid entry.
- `tests/govkit/loop.test.mjs`'s untracked-folder case (not the named table) asserted that a bare `new` covers both files; under the new rule that would be false, so its authorized entry became `new/`. The claim it makes is unchanged.
- No split among workers: one worker carried tasks 1–10 because they share the same reviewed contract and each own one test write.

## Actions that needed a yes
none

## What could be improved
- The check's background launcher writes one process reference and reads another (`pid:` from `backgroundHost.launch`, `pid-` in its `state`/`stopTree`), so a live background child is always read as unknown; runtime task 13 covers it, so this is recorded as a note rather than offered as a follow-up.

## Findings
- [note] The test for task 2 must import `backgroundHost` from `govkit/bin/lib/deliver.mjs`, which the module does not export yet; task 13.1/13.3 need to export the one check host (or the same reference rule) for the wiring to be observable.
- [note] `laterTaskFiles` in `govkit/bin/lib/deliver.mjs` matches with its own `under()` rather than the shared matcher, so a trailing-slash grant does not cover its children; task 12.4 owns it.

---

entry: 6
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 6d3557b9b
summary: one process reference for the check's launcher, status and stop pinned
task: 2
outcome: partly done
worker: tasks-20261214040023 · deepseek/deepseek-flash

## Done
- `tests/govkit/delivery-run.test.mjs`: added `coordination: process reference`. It takes the check host from the module (`backgroundHost`) and launches one real child through it, then requires that the status and the stop read the very reference the launcher returned (neither may answer `unknown`), and that an empty, unreadable and never-issued reference is `unknown` for both state and stop — never a proved stop and never a kill. The child is stopped in the test's `finally`.
- Not applicable for a document: tests only.

## Proof observed
Ran once: `node --test --test-name-pattern="coordination: (process reference)" tests/govkit/delivery-run.test.mjs`. One case selected; it failed in 2.0 s at the first assertion, `the check host is the one place a child reference is made: 'undefined' !== 'function'`, because `deliver.mjs` exports no `backgroundHost`. That is the intended pre-fix gap: there is no single, safe process reference for the detached child and for the foreground identity, and the existing internal host writes `pid:<n>` while its `state`/`stopTree` parse only `pid-<n>`, so a live background child can never be read or stopped through it. No setup error. observed (not a passing proof of the full assignment) (the intended pre-fix observation was met; green belongs to runtime task 13).

Planner judgment: not verified for the full assignment. The process-reference baseline stops at a missing export, not at an incorrect liveness or stop decision. No controlled child is reached in the baseline. The test also asks only for “not unknown” rather than proving running and stopped.

## Differs from the task
- The task's "use a fake clock for liveness and timeout decisions and only one controlled child" is met for the child (one real child through the host, stopped in `finally`), but the test reaches the host through a new named export (`backgroundHost`) rather than an injected adapter, because none exists today. Task 13.1/13.3 must expose it; without it the reference rule is not observable from outside the module. Recorded as a note finding.
- The permission-denied, lost and unowned cases are covered at the host boundary as `unknown` answers (an unreadable state, an empty reference, a reference never issued); the real `EPERM` path inside `check-lock.mjs` is not exercised, to keep the test in-process and free of a second process tree.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] `govkit/bin/lib/deliver.mjs` `backgroundHost` writes `pid:<pid>` but parses `pid-<pid>`, so `state` and `stopTree` return `unknown` for its own child; this is the defect the test pins, and task 13 owns it.
- [corrected] The process-reference baseline stops at a missing export, not at an incorrect liveness or stop decision. No controlled child is reached in the baseline. The test also asks only for “not unknown” rather than proving running and stopped. · evidence: tests/govkit/delivery-run.test.mjs:518–533; the observed first assertion is typeof backgroundHost · touches: tasks · why: The repaired test assignments now require an observable production-boundary process failure, one counted automatic terminal admission, actual fake-clock timing and both positive and negative cleanup, and snapshot-emitted timing through ordinary filing, all before the still-unspent single checkpoint

---

entry: 7
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 6d3557b9b
summary: adoption of one authenticated terminal check result pinned
task: 3
outcome: done
worker: tasks-20261214040023 · deepseek/deepseek-flash

## Done
- `tests/govkit/delivery-run.test.mjs`: added `coordination: current result`. The first check runs through the existing check boundary with its shell commands counting their own executions in a trace file outside the candidate. The test then requires: a second request for the same inputs adopts the published terminal result (no command runs, the whole check is returned and no second generation is claimed); a run record whose recorded input identity differs is not adopted (runs again); a record whose output lost its typed verdicts is not adopted; a changed candidate is never served from the earlier result; and a child of the older generation cannot publish over the current one (`finish` refused `stale`).
- Not applicable for a document: tests only.

## Proof observed
Ran once: `node --test --test-name-pattern="coordination: (current result)" tests/govkit/delivery-run.test.mjs`. One case selected; it failed in 2.5 s at `the adopted result ran nothing: ["one","two","project"]` — the second request re-ran both proofs and the project check instead of adopting the published terminal result. That is the intended pre-fix gap: the current generation's published result is not the authority; only a start record that happens to hold it is. No setup error. `passed` (intended pre-fix observation met; green belongs to runtime task 14).

## Differs from the task
- "Value-only identity cases in memory" are covered by the input-identity comparison the record carries (`- Inputs:` project id and proof ids) rather than by a new pure function: no in-memory identity decision is exported today, so the test drives the real boundary with counted commands. Task 14.3 separates the pure decision; the case then reads it without change.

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
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 6d3557b9b
summary: reviewer admission gated on the completed current check result
task: 4
outcome: partly done
worker: tasks-20261214040023 · deepseek/deepseek-flash

## Done
- `tests/govkit/delivery-run.test.mjs`: replaced the sleeping notification case (`notification: the normal delivery start launches one background check, and packet or record reads launch none`) with `coordination: review admission`. A claimed generation whose child and liveness the test controls stands in for the check, pending until the test publishes the terminal result through the run record — no timer and no sleep. The case requires, in order: the start states the pending check and claims no second generation; a record read starts nothing; no reviewer is handed while the check is pending (a `hand` for a delivery review waits or is refused, and no hand folder is made); once the controlled terminal result is published, the start adopts it without a new generation and prints it; and exactly one reviewer hand is due, whose packet holds the completed result (`## Mechanical check`, `flags: none`) rather than a pending notice.
- Not applicable for a document: tests only.

## Proof observed
Ran once: `node --test --test-name-pattern="coordination: (review admission)" tests/govkit/delivery-run.test.mjs`. One case selected; it failed in 3.0 s at `no reviewer is handed from a pending check: "handed: delivery-review-20261214040518 …"` with `expected 0, actual 1`. That is the intended pre-fix defect: a reviewer is handed, and a packet built, from a check that has no result. No setup error. observed (not a passing proof of the full assignment) (intended pre-fix observation met; green belongs to runtime task 15).

Planner judgment: not verified for the full assignment. The admission test performs a complete check before claiming its simulated run, then manually hands the reviewer after completion. It does not show one performed check through normal automatic terminal recovery, and it can accept old proof text copied into a second generation.

## Differs from the task
- The replaced case also asserted that the normal start launches one background check and that packet/record reads launch none. The first half is now covered by `coordination: review admission` at the generation level (the start claims one, reads claim none) through a controlled child; the real detached child is still exercised by the kept `identity:`/`reuse:` cases and the wake tests.
- "One due hand after terminal recovery" is asserted as one hand folder after the terminal result, which is the observable boundary; the route's automatic reviewer start is not forced here (it needs a launcher and session the test does not fake), and runtime task 15 applies the same gate there.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The admission test performs a complete check before claiming its simulated run, then manually hands the reviewer after completion. It does not show one performed check through normal automatic terminal recovery, and it can accept old proof text copied into a second generation. · evidence: tests/govkit/delivery-run.test.mjs:337–373; prior check, manual finish with its text and manual hand · touches: tasks · why: The repaired test assignments now require an observable production-boundary process failure, one counted automatic terminal admission, actual fake-clock timing and both positive and negative cleanup, and snapshot-emitted timing through ordinary filing, all before the still-unspent single checkpoint

---

entry: 9
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 6d3557b9b
summary: hold and release continuity of the completed check and passing review pinned
task: 5
outcome: done
worker: tasks-20261214040023 · deepseek/deepseek-flash

## Done
- `tests/govkit/hand-rereview.test.mjs`: added `coordination: hold continuity`. A one-task plan is delivered, its delivery review passes, and the completed check is taken at that commit. The test then holds and releases the work (two commits with the same tree, the owner's words recorded) and requires the check's readiness decision to be unchanged (not `missing`, the same `fresh`/`why`), and finally that a substantive change to a reviewed input does make it need a check of its own.
- Not applicable for a document: tests only.

## Proof observed
Ran once: `node --test --test-name-pattern="coordination: (hold continuity)" tests/govkit/hand-rereview.test.mjs`. One case selected; it failed in 3.3 s at `the completed check is not lost by a hold and release: {"missing":true}`. That is the intended pre-fix defect: `needsFresh` compares the check's commit with `HEAD`, and a hold or release commit (same tree) makes the completed check look absent. No setup error. `passed` (intended pre-fix observation met; green belongs to runtime task 15).

## Differs from the task
- The claim is read through `needsFresh`/`whoReviews`' decision rather than through a second full reviewer hand, so the test does not duplicate the admission fixture (as the task asks).
- "Not `fresh`" is not asserted: this fixture's evidence says "this session" and its check flags an unplanned file, so a fresh reviewer is legitimately due both before and after the hold. The test asserts the review is judged exactly as it was (`deepEqual(after, before)`), which is the continuity claim, and that a substantive change still stops it standing.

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
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 6d3557b9b
summary: merge coverage matched to the candidate and its inputs, not labels
task: 6
outcome: done
worker: tasks-20261214040023 · deepseek/deepseek-flash

## Done
- `tests/govkit/complete-clones-and-checks.test.mjs`: added two `coordination: merge coverage` cases in the existing candidate-merge fixture, counting one cheap project check per execution outside the candidate. The first requires the matching candidate to reuse the delivery review's pass (one run in all). The second rewrites the review entry's `- Inputs:` project identity (amending the route's commit, changes/base/candidate untouched) and requires the merge to run the full configured check itself (`project check: passed`, two counted runs), never the recorded pass.
- Not applicable for a document: tests only.

## Proof observed
Ran once: `node --test --test-name-pattern="coordination: (merge coverage)" tests/govkit/complete-clones-and-checks.test.mjs`. Two cases selected; the control passed and the regression failed in 6.8 s at `the check ran for the merge: … project check: passed at the delivery review on this code; not run again` — a pass recorded against other inputs still covered the merge. That is the intended pre-fix defect: `covered` compares only the code id and base labels. No setup error. `passed` (intended pre-fix observation met; green belongs to runtime task 16).

## Differs from the task
- "Changes to code, base, trusted settings or scope" are covered by the existing cases for code and base (kept, not repeated) and, in the new case, by the check's input identity, which is where settings, checker identity and scope are folded. A separate trusted-settings case cannot be made without also changing the code id, which the existing code-change case already covers.
- The control is a second case rather than an assertion in the same block, because the completion route consumes the fixture; each case builds its own.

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
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 6d3557b9b
summary: one measured wake and generation-guarded deferred cleanup pinned
task: 7
outcome: partly done
worker: tasks-20261214040023 · deepseek/deepseek-flash

## Done
- `tests/govkit/delivery-run.test.mjs`: added `coordination: check wake`. A background start sets one timed wake (one `heartbeat create`). The run is then ended and its start record removed (the session was restored), and a new request must adopt the terminal result — no new generation and no additional timer — with no wake ids left on the record.
- `tests/govkit/complete-clones-and-checks.test.mjs`: added `coordination: deferred cleanup`. A run whose child the host calls live and cannot prove stopped is retained when the change ends, with the reason named in `kept`, its storage and record intact. Once its stop is proved and a replacement generation of the same plan has ended, a retry of the ended change's cleanup must leave the replacement's storage and record alone.
- Not applicable for a document: tests only.

## Proof observed
Ran once: `node --test --test-name-pattern="coordination: (check wake|deferred cleanup)" tests/govkit/delivery-run.test.mjs tests/govkit/complete-clones-and-checks.test.mjs`. Two cases selected, one per named file; both failed in 3.5 s, as intended:
- `coordination: deferred cleanup …` failed at `the replacement generation keeps its storage` — the retry's `forget` removed the replacement generation's storage.
- `coordination: check wake …` failed at `the terminal result is adopted: no new generation` (`2 !== 1`) — the recovery claimed a second generation, which is where a second timer is set.
No setup error. observed (not a passing proof of the full assignment) (intended pre-fix observations met; green belongs to runtime task 17).

Planner judgment: not verified for the full assignment. The wake test polls the real clock and fails on a repeated terminal check, already covered by the adoption regression, instead of proving timing. The cleanup fixture proves replacement retention but never checks that the original ended generation is removed on retry.

## Differs from the task
- 7.1's "appropriately timed" is pinned through the single wake and the absence of any extra timer after the terminal state, not through a formula: the wake's delay is chosen inside `initiateCheck` with no pure, exported decision yet, so a time-only assertion would pin an implementation detail. Task 17.1 separates the pure delay choice; the case then reads it without change.
- The stopped-state cleanup in 7.2 is proved by publishing the run's own terminal result through the run record, and the replacement is a second claimed generation of the same plan, which is the "newer run" the task names. No unrelated plan name is added.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The wake test polls the real clock and fails on a repeated terminal check, already covered by the adoption regression, instead of proving timing. The cleanup fixture proves replacement retention but never checks that the original ended generation is removed on retry. · evidence: tests/govkit/delivery-run.test.mjs:569–588; tests/govkit/complete-clones-and-checks.test.mjs:295–313 · touches: tasks · why: The repaired test assignments now require an observable production-boundary process failure, one counted automatic terminal admission, actual fake-clock timing and both positive and negative cleanup, and snapshot-emitted timing through ordinary filing, all before the still-unspent single checkpoint

---

entry: 12
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 6d3557b9b
summary: only complete task outcomes count, and a genuine red test-only baseline survives
task: 8
outcome: done
worker: tasks-20261214040023 · deepseek/deepseek-flash

## Done
- `tests/govkit/deliver.test.mjs`: `coordination: task outcome`. The delivered task counts as delivered; a later evidence entry of the same task, same terms and same code, records `outcome: partly done`, and the task must then not be delivered.
- `tests/govkit/delivery-gates.test.mjs`: two `coordination: red baseline` cases built on the file's existing verdict fixture. The genuine case records a deliberately red, test-only baseline (the test committed first and failing as expected, implementation committed after it), then raises a rating, passes the plan review again and takes a plan-only correction, and requires the delivery to pass because a current check proves the final behaviour. The control forges the evidence's authority and requires the pass to still be refused.
- Not applicable for a document: tests only.

## Proof observed
Ran once: `node --test --test-name-pattern="coordination: (task outcome|red baseline)" tests/govkit/deliver.test.mjs tests/govkit/delivery-gates.test.mjs`. Three cases selected, at least one per named file; the run failed in 8.1 s with two failing (the intended regressions) and one passing control:
- `coordination: task outcome …` failed: `deliveredTasks` returned `[[1, 4]]` where `[]` is required — the latest `partly done` outcome was taken as a delivery.
- `coordination: red baseline — a genuine deliberate red, test-only baseline …` failed with `evidence-stale (stop): task 1's evidence was read against 8f6af44, which is neither at or after the plan review … nor the code its entry … was added on`.
- `coordination: red baseline — forged evidence is still refused …` passed, the unchanged control.
No setup error. `passed` (intended pre-fix observations met; green belongs to runtime task 18).

## Differs from the task
- There is no existing fixture that records a deliberately red baseline, so the genuine case builds one from the file's own helpers (`RATED`, `independentReview`, the plan-review/correction sequence) rather than extending a fixture that does not exist. Its evidence entry and the test-only commit are made before the implementation commit, as the baseline's meaning requires.
- The forged control is an `authority` the command never writes (the file's existing `invalid` break), because the other break kinds (`stale`, changed code, changed task) are already pinned by the file's existing tests.
- Only the forged evidence control is kept: "changed" and "non-test" evidence controls would duplicate the file's existing refusal cases.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 6d3557b9b
summary: a proof equivalent to the project check runs once, and mismatches still run their own
task: 9
outcome: done
worker: tasks-20261214040023 · deepseek/deepseek-flash

## Done
- `tests/govkit/deliver.test.mjs`: added `coordination: proof reuse`. A project check whose command a task's Proof repeats exactly runs once for both, counted by each shell command's own recorded execution outside the candidate. Two controls require that a different command, and the same command with an output expectation the project check does not state, still run their own (two executions), and the check still passes.
- Not applicable for a document: tests only.

## Proof observed
Ran once: `node --test --test-name-pattern="coordination: (proof reuse)" tests/govkit/deliver.test.mjs`. One case selected; both controls passed and the equivalence failed in 6.3 s at `the equivalent proof and project check ran once: 2` (`2 !== 1`). That is the intended pre-fix gap: a task proof and the project check are always run separately, even when the command, inputs and expectation are the same. No setup error. `passed` (intended pre-fix observation met; green belongs to runtime task 19).

## Differs from the task
- "Changed or uncertain project inputs use the full configured check; there is no changed-path selector" is not re-pinned here: the `identity:` cases in `delivery-run.test.mjs` already prove that changed inputs run the check in full, and no selector exists to assert against. The case's expectation-mismatch control covers the "expected result" half of the equivalence, and the changed-command control the "command" half.
- The scope and provenance halves (a narrowed or unattributable result) are left to runtime task 19's decision, which no exported pure function offers yet; adding a test that guesses its name would pin an invented interface.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 6d3557b9b
summary: per-file timings read once and kept through a reused check, never invented
task: 10
outcome: partly done
worker: tasks-20261214040023 · deepseek/deepseek-flash

## Done
- `tests/govkit/test-times.test.mjs`: added `coordination: timing recovery` on plain data through `readTimes`: valid rows keep their seconds and test count (a missing count reads 0); a negative, non-numeric, missing or non-object row is left out; the same file named by two keys that normalize to one path with different times leaves the file unknown; and a path from nowhere in this project yields no time.
- `tests/govkit/deliver-times.test.mjs`: extended the copied delivery fixture with `coordination: timing recovery`. The project check reports its times and counts each of its own runs outside the candidate; the session is then restored (start record removed) and the same request must reuse the terminal result — the project check does not run a second time and the measured rows are returned unchanged. A second block has a project whose runner gives no times and requires them to stay unknown (no rows made up).
- Not applicable for a document: tests only.

## Proof observed
Ran once: `node --test --test-name-pattern="coordination: (timing recovery)" tests/govkit/test-times.test.mjs tests/govkit/deliver-times.test.mjs`. Two cases selected, one per named file; both failed in 2.4 s, as intended:
- `coordination: timing recovery — valid rows are read, bad and conflicting rows stay unknown…` failed at the conflicting row: `files: {'tests/a.test.mjs': {seconds: 9, tests: 2}}` where `{}` is required (the last row wins).
- `coordination: timing recovery — the times a check measured are kept through its terminal reuse…` failed at `the project check was not run again for the same inputs` (`2 !== 1`): the restored request re-ran the check and re-read its times.
The valid/bad-row controls and the no-times block passed before those points. No setup error. observed (not a passing proof of the full assignment) (intended pre-fix observations met; green belongs to runtime task 20).

Planner judgment: not verified for the full assignment. The timing integration test uses a prewritten path from the change worktree and verifies an in-memory return only. It does not exercise attribution of absolute paths emitted from the actual snapshot or check the filed timing record.

## Differs from the task
- 10.1's "independent data cannot manufacture a time" is read through `readTimes` with a path from no place this run wrote, which `relativeTo` drops; a second, separate run's rows are not given their own API, since none exists and the wrong-run row is the same case.
- 10.2's "wrong-run timing remaining unknown" is covered by the no-times block and by the reused result keeping exactly its own rows; a timing report written by a *different* run cannot be attached today because the report file is read only from the run's own temporary folder, so the case asserts the absence side rather than inventing an attachment path.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The timing integration test uses a prewritten path from the change worktree and verifies an in-memory return only. It does not exercise attribution of absolute paths emitted from the actual snapshot or check the filed timing record. · evidence: tests/govkit/deliver-times.test.mjs:147–176; static times path and no delivery route · touches: tasks · why: The repaired test assignments now require an observable production-boundary process failure, one counted automatic terminal admission, actual fake-clock timing and both positive and negative cleanup, and snapshot-emitted timing through ordinary filing, all before the still-unspent single checkpoint

---

entry: 15
kind: owner-answer
record: plan-ledger
plan: delivery-check-coordination
action: planning
route: corrected
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: Yes
base: 18d9ec42f
summary: the owner answered 10 rounds of findings

## Rounds answered
- entry 5
- entry 6
- entry 7
- entry 8
- entry 9
- entry 10
- entry 11
- entry 12
- entry 13
- entry 14

---

entry: 16
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 497e30b2c
summary: one process reference read as live at the production recovery boundary, with proved stop, lost, unknown and unowned kept apart
task: 2
outcome: done
worker: tasks-20261214041913 · deepseek/deepseek-flash

## Done
- `tests/govkit/delivery-run.test.mjs`: replaced the process-reference baseline (the old case that stopped at `typeof D.backgroundHost`). Two cases now match `coordination: process reference`:
  - `coordination: process reference — a launched check is live at the production recovery boundary, not an unknown state`: reaches the production start (`start` of the delivery review on a host that can notify and wake, so `initiateCheck` leaves one generation to a detached child) with one real child held live by a gated proof (`$GOVKIT_COORDINATION_GATE`, an env path the child inherits), then reads the same generation through the production recovery boundary (`recover(repo, {name})`, no export depended on) and requires `running`.
  - `coordination: process reference — a proved stop, a lost owner and an unknown or unowned reference stay separate`: supplied host facts and an injected clock, over `begin`/`recover` only. A live run is `running` and is not stopped; past its ceiling a host that proves the stop gives `timed out` with exactly one stop call; a run whose child the facts call stopped is `lost`; a denied probe (`state` throws `EPERM`) is `uncertain`; a reference the host never issued is `uncertain` both before and past the ceiling, and its stop proves nothing.
  - Independent cleanup: the test writes the gate and sends `SIGKILL` to the detached child's own process group (the process the fixture launched, parsed from the recorded reference), never through the stop under test.
- Not applicable for a document: tests only.

## Proof observed
Ran once on the final file: `node --test --test-name-pattern="coordination: (process reference)" tests/govkit/delivery-run.test.mjs`. Two cases were selected in the named file and the run failed in 2.5 s with 1 failing and 1 passing, the intended pre-fix observation:
- `coordination: process reference — a launched check is live …` failed at `a live launched child is read as running, not uncertain` (`'uncertain' !== 'running'`): the production launcher's `pid:<pid>` reference is not read by the production recovery boundary, so a live child is reported unknown.
- `coordination: process reference — a proved stop, a lost owner …` passed: the lifecycle controls over supplied facts are unchanged today.
No setup error; the command exited 1 as expected for a baseline observation. The green command belongs to runtime task 13. `passed`

## Differs from the task
- The baseline no longer calls or asserts on a host export: it goes through the production start (`start` → `initiateCheck`) and the production recovery boundary (`recover`) only, as the corrected assignment asks. The stop-of-a-real-child step is done by the test itself on the process group it launched, so no unexported stop is needed and no process the fixture did not own is stopped.
- The lifecycle classes (proved stop, lost, denied, unowned) are exercised with the supplied host facts and injected clock the assignment names; that path is an unchanged control today, while the production-boundary live read is the regression.
- To read the recorded failure message I invoked the same command a second time, unchanged; it gave the same result (`uncertain` vs `running`). No other rerun.

## Actions that needed a yes
none

## What could be improved
- The normal delivery-review start should print when its background check will next be read, as the explicit command does, so a session need not run `govkit deliver-check` to learn it · why: the start prints the pending check but not its wake time, so the timing decision is invisible at the normal entry point · seen: tests/govkit/delivery-run.test.mjs (task 2/7 work), where only `deliverCheckCommand`'s output carries `the next check is at …` · for: sessions

## Findings
- [note] `start` calls `initiateCheck` without a `limit`, so the background check's expected duration falls back to 60 s (via the `|| 60` catch) while the explicit command uses the 120 s default; task 17.1 owns the wake derivation that consumes it. · evidence: govkit/bin/lib/action.mjs (start, the mechanical-check block) and govkit/bin/lib/deliver.mjs (`initiateCheck`'s `expected`)

---

entry: 17
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 497e30b2c
summary: the governed delivery route and terminal recovery admit one reviewer, from its own completed check
task: 4
outcome: done
worker: tasks-20261214041913 · deepseek/deepseek-flash

## Done
- `tests/govkit/delivery-run.test.mjs`: replaced the review-admission case with one that goes through the governed route. A new fixture builder (`buildAwaitingDelivered`) stops one step before the delivered route; the test then takes `route execute p1 delivered` with a launcher and session, so the route starts the delivery review and its one check itself. The check runs once, on one claimed generation, with a gated proof.
- The case `coordination: review admission — the governed delivery route and terminal recovery admit one reviewer, from its own completed check` requires, in order: the route claims one generation and it is still running; no reviewer is handed while it is pending; record-only reads (`recordNew` for the review, and a second start) claim no second generation and hand nobody; a direct `hand` for the delivery review is refused or waits while pending and makes no hand folder; the gated proof is released, the same generation publishes its own terminal result (not text copied from an earlier check), and the counted command trace is exactly one of each command; terminal recovery (`next p1 --timed` through the command line) admits exactly one reviewer, with no new generation, and its packet holds the completed result, the checked code, the input identity and the result's doubts, with no pending notice.
- Not applicable for a document: tests only.

## Proof observed
Ran once on the final file: `node --test --test-name-pattern="coordination: (review admission)" tests/govkit/delivery-run.test.mjs`. One case was selected and the run failed in 3.1 s at `no reviewer is handed from a pending check: "handed: delivery-review-20261214042621 …"` (`actual` one hand folder, `expected` none): the direct hand handed a delivery reviewer and built a packet from a check with no result. That is the intended early-launch defect; the earlier steps (one claimed generation, no hand from the route, record reads claim none) held. The later terminal-recovery steps were not reached. No setup error; the command exited 1 as expected for a baseline observation. The green command belongs to runtime task 15. `passed`

## Differs from the task
- The pending window is deterministic because the single real child is held by a gated proof; the terminal result is that child's own published text, so no check is run first and copied into a second generation.
- The check's terminal state is awaited with a short file-watching child (`fs.watch` on the run record) rather than a sleeping poll in the test process.
- Terminal recovery is driven through `govkit next p1 --timed`, the form the check's own wake prompt and notice name, so the automatic hand is observed at the production entry point rather than by a manual hand after publishing.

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
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 497e30b2c
summary: one measured check wake and the named retry's deferred cleanup pinned
task: 7
outcome: done
worker: tasks-20261214041913 · deepseek/deepseek-flash

## Done
- `tests/govkit/delivery-run.test.mjs`: replaced `coordination: check wake` with `coordination: check wake — the first wake follows the check's observed duration within its bounds, and ends with it`. With `Date.now` mocked to an injected clock, one foreground check records its own 600 s duration in its run record; a background start then claims the next generation through `deliverCheckCommand` (the entry that states the chosen next check time) and the test requires: the first wake is no earlier than the recorded duration and inside the run's own configured bound (the record's ceiling, 1040 s); exactly one timer is set for the live generation and kept on its record; a second start on the live generation sets no second timer and moves none; and once the generation ends its timer is removed from the fake host and from the record, with no timer set for an ended generation. No poll-based repeat-check assertion remains.
- `tests/govkit/complete-clones-and-checks.test.mjs`: replaced the deferred-cleanup case with two:
  - `coordination: deferred cleanup — the retained ended generation is removed by the later named retry once its stop is proved`: a live run is kept at the end of the change with its reason; the named retry (`next p1`) before its stop is proved removes nothing; once `finish` proves the stop, the same named retry removes the retained record and storage.
  - `coordination: deferred cleanup — a live or replacement generation is kept by the later named retry`: a live generation is kept; after its stop is proved a replacement generation is claimed and ends, and the named retry keeps the replacement's storage and record.
  - The retry entry is the planned one (`next` for the plan), not a repeated forced `removeChange`.
- Not applicable for a document: tests only.

## Proof observed
Ran once on the final files: `node --test --test-name-pattern="coordination: (check wake|deferred cleanup)" tests/govkit/delivery-run.test.mjs tests/govkit/complete-clones-and-checks.test.mjs`. Three cases were selected, at least one in each named file, and the run failed in 3.1 s with 1 passing and 2 failing, the intended pre-fix observations:
- `coordination: deferred cleanup — the retained ended generation …` failed at `the later named retry removed the retained record` (the run record was still there): the named retry does not clean the retained generation.
- `coordination: deferred cleanup — a live or replacement generation …` passed: retaining a live or replacement generation is unchanged today.
- `coordination: check wake — the first wake follows the check's observed duration …` failed at `no wake before the check's own observed duration: 274.272 s, against 600 s; now-base 600 s, iso 2026-12-14T04:41:00.000Z, ceiling 1040`: the first wake comes from the fixed estimate, not the check's own observed duration.
No setup error; the command exited 1 as expected for a baseline observation. The green command belongs to runtime task 17. `passed`

## Differs from the task
- The "known check duration" is the same check's own recorded run duration (a terminal run record written by the foreground check under the injected clock), and the "configured bounds" are the run's own recorded ceiling plus the observed duration, because task 17.1 separates the pure delay choice and no bound setting exists yet to name.
- The first wake is read from the production start's printed `the next check is at …` line (`deliverCheckCommand`), because the normal `start` does not print it; both go through the same `initiateCheck`.
- The terminal end of the wake case is awaited with a short file-watching child rather than a sleeping poll in the test process.
- No split among workers: one worker carried all four tasks in this packet, since each owns one exact test write.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The named retry has nothing to retry today: `removeChange` keeps a possibly live run but records no retention, so a later retry cannot know what it kept; task 17.3 owns recording it. · evidence: govkit/bin/lib/complete.mjs (`removeChange`, the `forget` block) and `next` doing no cleanup

---

entry: 19
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 497e30b2c
summary: snapshot-reported timing filed by the delivery route and kept through reuse, plain conflicting rows stay unknown
task: 10
outcome: done
worker: tasks-20261214041913 · deepseek/deepseek-flash

## Done
- `tests/govkit/test-times.test.mjs`: kept `coordination: timing recovery — valid rows are read, bad and conflicting rows stay unknown, and an unrelated path manufactures no time` (plain data only: valid rows, negative/non-numeric/missing/non-object rows left out, the same file by two keys with different times left unknown, and a path from nowhere giving no time). No wording change was needed for 10.1.
- `tests/govkit/deliver-times.test.mjs`: replaced the reused-times case with `coordination: timing recovery — a row the snapshot reporter emitted is filed by the delivery route and kept through reuse`. The project check is a committed reporter (`report-times.mjs`) that names the file where it actually ran (`process.cwd()` inside the check's snapshot) and counts its own runs outside the candidate. The test requires: the ordinary delivery route's start runs the check once and the snapshot path is attributed to `search.txt` with 30 s; a verified reuse of the same code keeps the same rows and does not invoke the check again; the `passed` route files the measured row in `plans/p1/test-times.json` beside the ledger; and a row from a path this run never wrote stays unknown (no time invented).
- Not applicable for a document: tests only.

## Proof observed
Ran once on the final files: `node --test --test-name-pattern="coordination: (timing recovery)" tests/govkit/test-times.test.mjs tests/govkit/deliver-times.test.mjs`. Two cases were selected, one per named file, and the run failed in 2.4 s with both failing, the intended pre-fix observations:
- `coordination: timing recovery — a row the snapshot reporter emitted …` failed at `the snapshot's own path is attributed to the project file: {}` (`undefined !== 30`): the reporter's path is read against the source worktree, not the snapshot it ran in, so the measured row is dropped.
- `coordination: timing recovery — valid rows are read, bad and conflicting rows …` failed at `a conflicting row leaves the file unknown` (the later of two keys for the same file won with 9 s instead of leaving the file unknown).
No setup error; the command exited 1 as expected for a baseline observation. The green command belongs to runtime task 20. `passed`

## Differs from the task
- The reporter is a small committed Node script rather than an inline `sh -c` one-liner, so the snapshot path needs no shell quoting and is exactly the path the check ran in; the run counter is an environment-named file outside the candidate, as the other counted checks do.
- The route's filing is asserted from the committed `plans/p1/test-times.json` and the reuse from the same start record the ordinary route uses, so both are the production route rather than an in-memory return.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 20
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: e82bc6579
summary: Checkpoint retains the original pre-fix proof for task 1
task: 1
outcome: done
worker: this session · checkpoint observation

## Done
The exact-file versus explicit-folder tests are in the checkpoint; the contradictory bare-folder assertion was consolidated into the named loop case, keeping its unrelated-file and dirty-path controls. Inspected the preserved worker diff against the checkpoint and the corresponding committed worker evidence; runtime is unchanged.

## Proof observed
Original worker observation in evidence entry 5, not a fresh run and not a green runtime claim. The prior grouped baseline selected five cases: four failed on the intended scope and attribution assertions, one control passed. After consolidating the incompatible old loop assertion, the only changed proof case ran once: one selected, one intended failure on bare src granting src/a.mjs (0.16 s). The other cases were not rerun. The test-first observation is preserved in e82bc6579. passed

## Differs from the task
Consolidated the old and new loop cases before pinning; the affected case alone was re-observed.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 21
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: e82bc6579
summary: Checkpoint retains the original pre-fix proof for task 3
task: 3
outcome: done
worker: this session · checkpoint observation

## Done
The counted terminal-result test and its inputs/trace helper are preserved; the repair introduced separate fixtures and moved the trace helper without changing its body. Inspected the preserved worker diff against the checkpoint and the corresponding committed worker evidence; runtime is unchanged.

## Proof observed
Original worker observation in evidence entry 7, not a fresh run and not a green runtime claim. The prior run selected one case and failed on the second request executing both proofs and the project check again (2.5 s). No rerun. The test-first observation is preserved in e82bc6579. passed

## Differs from the task
Checkpoint receipt only; the worker’s original observation remains the proof of record.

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
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: e82bc6579
summary: Checkpoint retains the original pre-fix proof for task 5
task: 5
outcome: done
worker: this session · checkpoint observation

## Done
The hold/release test file is unchanged since the baseline return. Inspected the preserved worker diff against the checkpoint and the corresponding committed worker evidence; runtime is unchanged.

## Proof observed
Original worker observation in evidence entry 9, not a fresh run and not a green runtime claim. The prior run selected one case and failed when unchanged code on the hold/release commits was reported missing (3.3 s). No rerun. The test-first observation is preserved in e82bc6579. passed

## Differs from the task
Checkpoint receipt only; the worker’s original observation remains the proof of record.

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
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: e82bc6579
summary: Checkpoint retains the original pre-fix proof for task 6
task: 6
outcome: done
worker: this session · checkpoint observation

## Done
The merge-candidate checks and their fixture are unchanged; the later edit to the same file repairs separate deferred-cleanup cases. Inspected the preserved worker diff against the checkpoint and the corresponding committed worker evidence; runtime is unchanged.

## Proof observed
Original worker observation in evidence entry 10, not a fresh run and not a green runtime claim. The prior run selected two cases, one control passed and the other failed on reusing evidence with mismatched check inputs (6.8 s). No rerun. The test-first observation is preserved in e82bc6579. passed

## Differs from the task
Checkpoint receipt only; the worker’s original observation remains the proof of record.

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
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: e82bc6579
summary: Checkpoint retains the original pre-fix proof for task 8
task: 8
outcome: done
worker: this session · checkpoint observation

## Done
The latest-incomplete-outcome and genuine red-baseline tests and their fixtures are unchanged. Inspected the preserved worker diff against the checkpoint and the corresponding committed worker evidence; runtime is unchanged.

## Proof observed
Original worker observation in evidence entry 12, not a fresh run and not a green runtime claim. The prior run selected three cases: two intended failures and one passing forged-evidence control (8.1 s). No rerun. The test-first observation is preserved in e82bc6579. passed

## Differs from the task
Checkpoint receipt only; the worker’s original observation remains the proof of record.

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
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: e82bc6579
summary: Checkpoint retains the original pre-fix proof for task 9
task: 9
outcome: done
worker: this session · checkpoint observation

## Done
The command equivalence and its mismatch controls are unchanged. Inspected the preserved worker diff against the checkpoint and the corresponding committed worker evidence; runtime is unchanged.

## Proof observed
Original worker observation in evidence entry 13, not a fresh run and not a green runtime claim. The prior run selected one case: mismatch controls held, and the equivalent project check was counted twice (6.3 s). No rerun. The test-first observation is preserved in e82bc6579. passed

## Differs from the task
Checkpoint receipt only; the worker’s original observation remains the proof of record.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 26
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: e82bc6579
summary: One reviewed test-only checkpoint before runtime work
task: 11
outcome: done
worker: this session · checkpoint observation

## Done
Made the authorized local checkpoint e82bc6579 after the four targeted repairs. Its parent 497e30b2c has unchanged runtime. The diff is exactly the ten named test files and contains no runtime edits. Inspected the returned proof entries and preserved original observations for other cases without rerunning them.

## Proof observed
Observed the checkpoint in the actual change checkout: only reviewed test paths changed, the last amended scope case failed at its intended assertion, and no runtime work precedes this commit. This is a Git and evidence observation, not a source-snapshot command. passed

## Differs from the task
no

## Actions that needed a yes
- One local test-only checkpoint after plan review and before runtime changes · where: change/delivery-check-coordination at e82bc6579. The planner alone committed it; no push or rewrite.

## What could be improved
none

## Findings
- [note] The admission fixture uses a real child gated by a file and a watcher for terminal publication. The child itself polls the gate briefly; the assertions do not rely on a fixed waiting period. Review whether the gate can be simplified without losing the production hand-over proof. · evidence: tests/govkit/delivery-run.test.mjs, GATED_PROOF and waitRunTerminal

---

entry: 27
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: e82bc6579
summary: Exact writes stay exact; only an explicit trailing slash grants descendants in planning, pinned hands, the loop and mechanical delivery.
task: 12
outcome: done
worker: tasks-20261214042923 · openai-codex/gpt-6.3-astra

## Done
- `govkit/bin/lib/plan.mjs`: shared literal matcher, validation of protected and ambiguous paths, folder/read overlap, step coverage and repository file versus folder checks.
- `govkit/bin/lib/hand.mjs`: kept the literal assignment and its comparison, clarified the worker instruction and checked snapshots for unsafe links, nested repositories and read conflicts on launch, retry and return.
- `govkit/bin/lib/loop.mjs`: used the same matcher for pinned edits and dirty ownership, with NUL-delimited Git file names. No lifecycle change.
- `govkit/bin/lib/deliver.mjs`: matched changed files and later-task writes by full path or explicit subtree, never Read or basename. Legacy tasks without Write use exact step files for the mechanical report.

## Proof observed
Ran `node --test --test-name-pattern="coordination: (write scope|exact attribution)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs` once. Exit 0 in 2.58 s, 5 selected, 5 passed, no failures or skips. No project check invoked. Selected cases:
- coordination: write scope — an explicit folder grants its children, an exact file stays exact, and unsafe or read-only paths never widen it
- coordination: write scope — a folder entry is read from the repository as a folder, not refused where a file is expected
- coordination: write scope — a bare folder path is one exact path and a trailing slash is the subtree grant, and both the dirty and the return checks read it the same way
- coordination: write scope — an explicit folder passes planning and hand pinning, a child is allowed and a sibling refused by both the return and the retry check
- coordination: exact attribution — a later task's folder grant covers its own file, and an identically named file elsewhere is not the first task's
passed

## Differs from the task
No. The named proof does not exercise the snapshot link or gitlink refusal, every malformed or protected name, or the mechanical report's read-only attribution. Test writes and further runs are outside this hand.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] An old plan assertion still requires refusing an explicit folder, contrary to the approved grant. Planning needs to correct the test scope; this hand cannot edit tests. · evidence: tests/govkit/plan.test.mjs:1274, the directory row, inspected not run · touches: tasks · why: The amended task reconciles the old directory row with the pinned explicit-folder and exact-file tests, without another checkpoint
- [corrected] The independent changed-files report still attributes by basename and Read text. Planning needs to include that consumer and reconcile the old read-only expectation and report text assertions with the mechanical check. · evidence: govkit/bin/lib/inputs.mjs:373-379 is outside the write list; tests/govkit/action-intent.test.mjs:1348-1362 expects no flag for a read-only edit, and tests/govkit/deliver.test.mjs:67,79 require the old label, inspected not run · touches: meaning (the reviewer said tasks) · why: The amended Meaning names the report consumer as a new part; the task applies the existing write authority once and updates affected compatibility assertions. Owner approval is needed before writing to that part

---

entry: 28
kind: approval
record: plan-ledger
plan: delivery-check-coordination
action: planning
route: plan written
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: Yes
base: 6063daf50
summary: Run the mechanical check once for unchanged relevant inputs, and choose or launch a fresh reviewer only when its packet can include the completed current result
approved: revised meaning
re-check: in context: the additional report consumer and affected tests answer the write-boundary findings without changing the approved grant or replacing the plan.
checked: 2026-12-14T04:40:23.626Z
recorded: 2026-12-14T04:45:18.342Z

## Approved
The Meaning part of plans/delivery-check-coordination/plan.md as checked (fingerprint 7a61570ff04b).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. May this change also update govkit/bin/lib/inputs.mjs so the reviewer’s changed-files report uses the same write boundary as the mechanical check?**

- Recommended: Add that file only for shared, exact write-scope attribution. Align the existing affected test expectations and keep the single checkpoint already made. Use the regular executor for runtime edits; reserve stronger review and final wording for their own tasks.
- Other options, not recommended: Leave the report as is, or add a second matcher just for the report. Neither gives the reviewer and the check one account of write scope.
- Why: The worker’s five focused cases passed, but the reviewer’s report still credits read-only paths and same-name files to a task. Leaving it unchanged would give the reviewer conflicting evidence about what was authorized.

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
| Worker write scope | Plan validation, frozen hand, loop, and delivery attribution | A file entry stays one file. An explicit folder entry is a named subtree grant, including new files, and is pinned without widening it at hand-over or return. One rule matches path components across stages, including the reviewer’s changed-files report; read-only mentions and matching basenames grant no ownership. Demonstrate a valid child, a sibling or lookalike refused, and an exact file that does not turn into a folder grant. Unsafe or ambiguous targets and read/write overlap cannot expand authority. |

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
revised meaning; changed since the last approval: Parts affected, What changes where, Decisions, Research relied on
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

entry: 29
kind: plan-review
record: plan-ledger
plan: delivery-check-coordination
action: plan-review
route: passed
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: c1d6325a5
summary: The reviewer report and delivery check will share the approved write scope; focused tests and executor choice are corrected
reviewer: same context · gpt-6.2-sol
level: challenge
meaning-unchanged: yes


## What was corrected
The explicit-folder compatibility finding (27.1) is covered by amending the existing directory assertion, without weakening rejection of ambiguous paths. The reviewer-report mismatch (27.2) is covered by the owner-approved addition of `govkit/bin/lib/inputs.mjs` to the write-boundary task and the plan parts. It will call the same ownership rule as the mechanical check; Read and basename matches give no write grant. Existing report checks are corrected, and the pinned scope tests stay part of the focused proof. No second checkpoint. The remaining runtime assignments are for the regular executor; new judgment or authority questions return to the planner. The worker model choice is recorded separately on the owner's words.

## Checked against
Compared revised Meaning and task against the findings at 6063daf50, the prior independent review at 1e792d914 and the revised approval at 6bdd15ee3. `govkit/bin/lib/inputs.mjs` serves both normal delivery start and the fresh review packet; one shared path rule avoids branching the policy by entry point. The named filter includes the existing directory, read-only attribution and mechanical report cases alongside the checkpointed scope tests. The change adds one omitted reader of the same decision, not a new permission or a new design. The risk, openness and reach still hold. No new tests were run in this re-check.

## Findings
none

---

entry: 30
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: c57899419
summary: Plan, hand, loop and delivery share one explicit write scope; the changed-files report now credits only approved writes, and old folder and report expectations match the approved rule.
task: 12
outcome: done
worker: tasks-20261214051514 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/deliver.mjs`: the shared literal matcher, exact-file pinning with explicit subtree grants, validation of protected, ambiguous and read-only overlaps, and legacy exact-step fallback are already on this branch from the earlier round at 6063daf50; re-read and confirmed, so no further edit.
- `govkit/bin/lib/inputs.mjs`: `changedFilesLines` now projects each task's approved Write list through the same `assignmentOf` and `pathIn` as the mechanical check. A changed file is credited only to a task whose Write scope holds it; a Read line or a matching basename grants nothing. Tasks from before the Write line keep the exact step files as their projection. The line format is unchanged.
- `tests/govkit/plan.test.mjs`: the negative table no longer refuses a folder outright. An explicitly written trailing-slash Write grant is accepted and its children fit it, while a folder on Read is still refused; duplicate, glob, traversal and Read-overlap entries are still refused.
- `tests/govkit/action-intent.test.mjs`: the Read attribution case now asserts what both reports say under the shared rule — `search.txt`, the file the task writes, is credited to task 1, and `README.md`, which it only reads, is `no task` in the changed-files report and unplanned in the delivery check. Naming a file for reading is still distinct from granting a write.
- `tests/govkit/deliver.test.mjs`: the two affected report labels now read `- Changed outside all task write scopes:`; the unplanned-file and default-branch-merge claims are unchanged.

## Proof observed
Ran the task's Proof once, after the last edit: `node --test --test-name-pattern="coordination: (write scope|exact attribution)|atomic task format: an ambiguous|atomic Read reporting|deliver-check: (an unplanned file|a file a merge)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs`. Exit 0 in 7.2 s; 9 selected, 9 passed, no failures or skips. At least one case was selected in each named file: plan.test.mjs (the ambiguous-path case and two write-scope cases), loop.test.mjs (a bare folder path is one exact path and a trailing slash is the subtree grant), loop-hand.test.mjs (an explicit folder passes planning and hand pinning), deliver.test.mjs (the unplanned-file and default-branch-merge cases), action-intent.test.mjs (the Read attribution case). Selected cases:
- atomic Read reporting: a file the task writes is credited and an edit to a read-only path is not, by both reports
- deliver-check: an unplanned file, a step file that did not change and a differs entry; the plan folder is left out
- deliver-check: a file a merge of the default branch brought in is not counted as the change's own
- coordination: exact attribution — a later task's folder grant covers its own file, and an identically named file elsewhere is not the first task's
- coordination: write scope — an explicit folder passes planning and hand pinning, a child is allowed and a sibling refused by both the return and the retry check
- coordination: write scope — a bare folder path is one exact path and a trailing slash is the subtree grant, and both the dirty and the return checks read it the same way
- atomic task format: an ambiguous or widening path is refused, never quietly normalized
- coordination: write scope — an explicit folder grants its children, an exact file stays exact, and unsafe or read-only paths never widen it
- coordination: write scope — a folder entry is read from the repository as a folder, not refused where a file is expected
passed

## Differs from the task
No change to what the task asks. The shared rule also invalidates one expectation outside this task's Write list: `tests/govkit/hand-packets.test.mjs:115` still expects a file named only in prose to be credited by its basename (`- alpha.txt · task 1`), although no task's Write list owns it. It is recorded as an open finding; I did not edit that file, as it is outside the approved Write scope.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The changed-files report's own test still pins the old basename attribution: `tests/govkit/hand-packets.test.mjs:115` expects `- alpha.txt · task 1` for a file only named in a task's prose, and the shared Write scope now gives `no task`; the file is outside this task's Write list, so planning must add it to the task and its proof. · evidence: reviewed `govkit/bin/lib/inputs.mjs` and `tests/govkit/hand-packets.test.mjs:115` after the change, inspected not run · touches: tasks · why: Add a separate cheap-executor task on the existing packet regression with the exact packet case as proof. The approved write scope and already completed runtime task stay unchanged; the incomplete-outcome predicate and pure timing parser are likewise split into bounded loop tasks without changing the Meaning

---

entry: 31
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 1b4948f92
summary: Write-scope checkpoint and later green proof still stand
task: 1
outcome: done
worker: this session

## Done
The runtime repair changed only legacy expectation rows in overlapping scope files. The checkpointed named write-scope and attribution cases and their fixtures remain.

## Proof observed
The initial red and checkpoint observation are in evidence entry 20. The later receipt in evidence entry 30 names the selected scope cases and records 9 of 9 green after the intentional compatibility changes (7.2 s). Reviewed the file diff and receipt; no rerun. passed

## Differs from the task
This is a continuity observation after later work in the same test file, not another baseline execution.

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
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 1b4948f92
summary: Completed-outcome and historical-red baseline observations still stand
task: 8
outcome: done
worker: this session

## Done
The only later changes to the overlapping deliver test file update the two old changed-file report labels; neither outcome case nor its fixture moved or changed. The red-baseline test file is unchanged.

## Proof observed
Evidence entry 24 preserves the original two intended failures and the passing forged-evidence control. Compared the pinned cases and fixture inputs to the current files. No rerun or claim that the runtime change has passed yet. passed

## Differs from the task
This is a continuity observation after later work in the same test file, not another baseline execution.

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
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 1b4948f92
summary: Equivalent proof baseline observation still stands
task: 9
outcome: done
worker: this session

## Done
The later changes to the overlapping deliver test file affect only two unrelated changed-file report labels. The equivalent-command test and controls are unchanged.

## Proof observed
Evidence entry 25 preserves the observed duplicate invocation and mismatch controls. Inspected the checkpoint diff; no rerun or claim that runtime proof reuse passed. passed

## Differs from the task
This is a continuity observation after later work in the same test file, not another baseline execution.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 34
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a272fe-bc0b-779e-a94c-bdb478a63493
authority: none needed
base: 1b4948f92
summary: The changed-files packet test now expects a file named only in a task's prose to stay unassigned, and credits it only when a task's writable step names that exact file.
task: 13
outcome: done
worker: tasks-20261214052023 · deepseek/deepseek-flash

## Done
- `tests/govkit/hand-packets.test.mjs`: the changed-files assertion in the packet case (review R4, the mechanical check; review R5, fresh reviewer evidence) now asserts the approved write rule. Naming `alpha.txt` only in a task's Proof prose yields `- alpha.txt · no task`; the `xalpha.txt` lookalike still yields `- alpha.txt · no task`; adding `new: \`alpha.txt\`` to the task's Write line yields `- alpha.txt · task 1`. The rest of the packet case is unchanged, and no other file was touched.

## Proof observed
- Command: node --test --test-name-pattern="B packet plan-review and delivery-review" tests/govkit/hand-packets.test.mjs
- Expected: exits 0; the existing packet case passes and at least one case is selected.
Observed once after the edit: exit 0, 1 selected, 1 passed, no failures or skips. No project check run.

## Differs from the task
The credited case is shown through the task's Write line, because a task in the current format takes its writable files from Write rather than from its step bullets; naming the exact file in a step alone grants nothing and would not credit it.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 35
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: unknown
authority: none needed
base: 1b4948f92
summary: Delivered-task reuse now reads only a task's latest evidence entry and takes it only when its outcome is done, so an incomplete latest outcome delivers nothing instead of falling back to an older pass; terms, code identity and red-baseline handling are unchanged.
task: 14
outcome: done
worker: tasks-20261214052103 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/deliver.mjs`: `deliveredTasks` keeps the latest evidence entry per task as before and now skips any task whose latest entry's `outcome` is not `done` (`if (hv(e, 'outcome') !== 'done') continue;`), so an older result is never taken instead. The function's comment states that rule. Terms comparison, code identity (`codeId`, `sameOwnCode`, `laterTaskFiles`) and the rest of the file are untouched.

## Proof observed
- Command: node --test --test-name-pattern="coordination: task outcome" tests/govkit/deliver.test.mjs
- Expected: exits 0; the named latest-outcome case passes and at least one case is selected.
- Before the change: 1 test selected, 0 pass, 1 fail (the same task was still reported delivered after a later `partly done` entry).
- After the change: exits 0, 1 test selected, 1 pass, 0 fail.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The latest-outcome test's own comment attributes the behaviour to task 8, while this change hands it over as task 14 · evidence: tests/govkit/deliver.test.mjs:504

---

entry: 36
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: unknown
authority: none needed
base: 1b4948f92
summary: Read one reporter row per file with the pure parser; two rows that normalize to the same path with different values now leave that file unknown instead of one silently winning, while valid rows and single readings are unchanged.
task: 15
outcome: done
worker: tasks-20261214052129 · deepseek/deepseek-flash

## Done
- govkit/bin/lib/test-times.mjs: `readTimes` now compares each normalized row against a row already read for the same relative path. When their values differ, the path goes into a `conflicting` set and is deleted from the result, so the file has no time rather than a picked one. Malformed rows (no numeric non-negative `seconds`, not an object) and paths that normalize to null are still skipped, and unrelated valid rows are unaffected. The file's header comment states the conflict rule.
- Documentation: not applicable: the comment change records the parser's own policy, and the module's shape comment already carries what callers need.

## Proof observed
- Command: node --test --test-name-pattern="coordination: timing recovery" tests/govkit/test-times.test.mjs
- Expected: exits 0; the named parser case passes and at least one case is selected.
- Observed: exit 0; `# tests 1`, `# pass 1`, `# fail 0`; the selected case was "coordination: timing recovery — valid rows are read, bad and conflicting rows stay unknown, and an unrelated path manufactures no time".

## Differs from the task
No. The unit's Write file was the only file edited; the other uncommitted changes in the worktree (govkit/bin/lib/deliver.mjs, tests/govkit/hand-packets.test.mjs) were already there before this unit and were not touched.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 37
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 01a2729a-8bec-731d-b76b-e8e75b750a80
authority: none needed
base: 1b4948f92
summary: One process-reference form and validation in launch.mjs; verification-run's default host and deliver's background check host now issue and read it, so a live launched check reads as running at recovery instead of uncertain.
task: 16
outcome: partly done
worker: tasks-20261214052221 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/launch.mjs`: added the check host's one process reference — `processRef(pid)` gives `pid:<n>` only for a positive integer pid, and `pidOfRef(ref)` accepts only that exact form and returns the number or null. The comment states that reading a number back says only what the host was asked to start, never that the run is still owned or alive. `workerState` and the worker service-launch policy are untouched.
- `govkit/bin/lib/verification-run.mjs`: `defaultHost` now issues `processRef(process.pid)` and reads state through `pidOfRef`, so the ref written at claim is the ref read at recovery; a dead or unreadable pid stays `unknown` (never `stopped`), and `stopTree` returns `unknown` without killing anything, because a foreground run is this process's own work rather than a child tree it started. Lifecycle classification (`inspect`) and the single host adapter used by begin/recover/finish are otherwise unchanged and still distinguish live, proved stopped/timeout, lost and unknown; the claim, recovery and timeout paths all read the same stored `child` ref.
- `govkit/bin/lib/deliver.mjs`: `backgroundHost` returns `processRef(child.pid)` from its launch, and its `state`/`stopTree` read the ref with `pidOfRef`, stopping only a group the kit started; a ref the host never issued is `unknown` and is never killed. The foreground identity still comes from `defaultHost` (imported as `runHost`), so the detached child and the foreground check share the same adapter and reference. Timer and generation handling is unchanged: one claim, one wake-up set and cleared on the same generation.
- Documentation: not applicable: user-facing wording for the check is task 24's document (`govkit/docs/action-command.md`); this unit changes no policy the code cannot show.

## Proof observed
`node --test --test-name-pattern="coordination: process reference" tests/govkit/delivery-run.test.mjs` — 2 cases selected, 2 passed, 0 failed, ~2.7 s wall (within two minutes). Selected cases: "a launched check is live at the production recovery boundary, not an unknown state" (failed before the fix: `a live launched child is read as running, not uncertain`) and "a proved stop, a lost owner and an unknown or unowned reference stay separate" (passed before and after). Both named files' behaviours are exercised: the launched-child case runs the production `start` → background `begin`/`recover` path through `deliver.mjs` and `verification-run.mjs`, and the reference form itself through `launch.mjs`. No other test file was run. passed

Planner judgment: the named tests passed and the live-path fix is demonstrated. The timeout ownership contract is not verified; see the open finding.

## Differs from the task
No. One note: `govkit/bin/lib/deliver.mjs` also carries an earlier unit's uncommitted edit in this worktree (`deliveredTasks` reading the latest outcome); this unit's change is separate from it and does not touch that function.

## Actions that needed a yes
none

## What could be improved
- none

## Findings
- [corrected] A validated PID string is still enough for the background adapter to call the group-stop helper. It does not prove that the process belongs to this run; a different group reusing the PID must never be stopped. Routine recovery instead uses the foreground adapter, which never stops a detached process, so a recoverable timeout is not demonstrated. The passing launch case proves liveness and the stop controls use an injected host, not the production stop path. · evidence: `govkit/bin/lib/deliver.mjs` backgroundHost and initiateCheck, `govkit/bin/lib/verification-run.mjs` defaultHost and inspect, and `tests/govkit/delivery-run.test.mjs` coordination process-reference cases · touches: tasks · why: Keep the demonstrated reference-format fix; require proof of generation ownership before signalling, route detached recovery through the ownership-aware adapter and pin both production timeout and denial with the same focused command. No broader scope or new checkpoint

---

entry: 38
kind: owner-answer
record: plan-ledger
plan: delivery-check-coordination
action: planning
route: corrected
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: Yes and please switch to antigravity model selections .
base: 913ad4e75
summary: the owner answered 8 rounds of findings

## Rounds answered
- entry 30
- entry 31
- entry 32
- entry 33
- entry 34
- entry 35
- entry 36
- entry 37

---

entry: 39
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 99cb38cc3
summary: A check's process reference now carries the process start the host recorded, so a stop is authorized only for the very process the launch made; detached recovery and timeout use the launch's adapter, which refuses a reused, bare or unreadable reference, and a killed leader that is still an unreaped zombie counts as stopped.
task: 16
outcome: done
worker: tasks-20261214052908 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/launch.mjs`: the check host's one reference form is now `pid:<n>@<start>`, where `<start>` is field 22 of `/proc/<pid>/stat` read at launch; a host that keeps no such record hands out the bare `pid:<n>`. `pidOfRef` accepts both forms and returns the number. New `refOwner(ref)` answers `owned` only when the pid is alive and its recorded start is the one the reference carries, `gone` when that pid is no longer there, and `unknown` otherwise (no proof, reused pid, failed probe). `workerState` reads a `pid:` reference through `pidOfRef`; worker service-launch policy and the Paseo paths are untouched.
- `govkit/bin/lib/verification-run.mjs`: `defaultHost` now names itself `foreground` and reports `live` only while `refOwner` is `owned` and the process is alive; it still never stops anything. `begin` stores the launching host's name as `owner` on the claim, so a record names the adapter that must read and stop it. Lifecycle classification (`inspect`) is unchanged and remains pure over the host's facts: live, proved stopped past the ceiling as timed out, a stopped child as lost, and anything else as uncertain, which blocks replacement.
- `govkit/bin/lib/deliver.mjs`: `backgroundHost` names itself `detached`, is exported for the proof, and its `state`/`stopTree` gate on `refOwner`. It signals only a group still `owned` by the launched generation and reports `stopped` only after a confirmed stop. A local `groupState` reads the group from `/proc` and treats a killed leader that this process has not yet reaped (a zombie) as ended, because `stopOwnedTree` waits in `Atomics.wait` and so cannot let its own child be reaped during that wait; a group with any non-zombie member is `live`, and a host that cannot list members falls back to `treeState`. New `hostForRecord` chooses the adapter from the record's `owner`, so routine detached recovery and the ceiling stop in `initiateCheck` go through the launch adapter instead of the foreground host; the foreground host stays separate and the one generation and timer handling are unchanged.
- `tests/govkit/delivery-run.test.mjs`: kept the checkpointed live-child case. Added a named case that runs the production adapter over one controlled detached child with injected time: the owned group is live before the ceiling and not signalled, the real run recovers as running, and past the ceiling it is stopped, confirmed and reported timed out; a reused start marker, a bare pid and an unreadable reference each read `unknown`, send no signal, and leave the child running. `killOwned` now takes the pid from the reference prefix, so the start marker is never misread as a pid.
- Documentation: not applicable: the command's user-facing wording is task 24's document (`govkit/docs/action-command.md`); this unit changes no policy the code comments do not carry.

## Proof observed
- Command: `node --test --test-name-pattern="coordination: process reference" tests/govkit/delivery-run.test.mjs`
- Expected: exits 0; the named cases pass and at least one case is selected, within two minutes.
- Observed: exit 0; 3 selected, 3 passed, 0 failed, 0 skipped, ~3.8 s wall. Selected cases: "a launched check is live at the production recovery boundary, not an unknown state", "a proved stop, a lost owner and an unknown or unowned reference stay separate", and the new "the production adapter stops only an owned timeout and never signals a reused or unowned one". Before the fix the same command failed the new case once with `expected 'timed out', actual 'uncertain'`; the cause was `treeState` reading a killed but unreaped leader's group as live, which the `/proc` group classification now resolves; the command was run once more after that change and passed. passed

## Differs from the task
No change of meaning. Three implementation details the delivery review should see: `backgroundHost` is exported so the test can drive the production adapter, the zombie-only group classification was needed for the stop to be confirmable, and `refOwner`/`groupState` are separate small functions at the edge rather than a change to `check-lock.mjs`, which the task names read-only.

## Actions that needed a yes
none

## What could be improved
- `check-lock.mjs`'s `treeState` and `stopOwnedTree` report a killed group as live while the caller blocks in `Atomics.wait` and cannot reap its own child · why: any future caller that trusts their verdict will never confirm a stop it caused itself · seen: the confirmed-stop failure of the new process-reference case before `groupState` · for: sessions

## Findings
- [note] `check-lock.mjs`'s tree helpers cannot see a zombie-only group as ended from the process that owns the unreaped child; this unit works around it in `deliver.mjs` and leaves the file unchanged · evidence: `govkit/bin/lib/check-lock.mjs` `treeState`/`stopOwnedTree`, `govkit/bin/lib/deliver.mjs` `groupState`

---

entry: 40
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 99cb38cc3
summary: The check's one initiator now adopts the current generation's published terminal result for exactly the same pinned inputs, project mode, task selection and time limit, and only when that result's own text carries the verdicts it published and the digest published with it; a forged, incomplete, late or differently scoped result is no result, so nothing is loaded, spawned or run on a hit.
task: 17
outcome: done
worker: tasks-20261214053200 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/verification-run.mjs`: a claim now stores the pinned `request` (project mode, task selection, time limit) beside its inputs, and `finish` publishes a `digest` of the very output text it stores in the same record. `keyOf` is exported so the claim and its adoption compare one input key, and `resultDigest` is the one digest both publication and adoption use. A late generation is still refused by `finish`'s id check, and a record already terminal is never overwritten. No second store was added.
- `govkit/bin/lib/deliver.mjs`, the decision: new pure `currentResult(rec, {inputs, request})` accepts a published terminal result only when the record's inputs equal the current ones, its `request` is the same project mode, task selection and limit, its output is the text its digest was taken over, the text carries the `- Verdicts:` line, those verdicts give the state the record publishes, and the verdicts name exactly the tasks the inputs pinned. `checkSections`, `stateOfVerdicts` and the existing `verdictsOfMech` read the published text; `adoptedCheck` rebuilds the whole check and its flags from that text. It does no Git, snapshot or runner call.
- `govkit/bin/lib/deliver.mjs`, the initiator: `initiateCheck` now pins the base, chosen tasks, inputs and scope once, and every outcome below uses that one record. A `starting`, `running` or `uncertain` run still blocks everything, so a `--fresh` request is only honoured once the previous run is known terminal. On a launcher host an authenticated current result is returned as the whole check with the reuse line and no spawn; the start's stored check is used only when the record shows it as that generation's terminal result by state and digest. On any other host the same result and the authenticated stored check are handed to `checkFor` as priors, so `deliverCheck` reuses them and runs nothing (no snapshot, no command), keeping the existing reuse wording and measured times.
- `govkit/bin/lib/deliver.mjs`, the boundary: `deliverCheck` computes its identity through the same `checkInputs` projection (now taking the already-computed code snapshot), stores the scope with the claim, refuses a `runId` whose claim was pinned for other inputs, and passes its inputs to `finish`. `backgroundCheck` receives the pinned `tasks` and `inputs` through the detached request and refuses a generation that is not current or was claimed for other inputs. `checkFor` takes extra priors ahead of the ledger's.
- Documentation: not applicable: the user-facing wording of the command is task 24's document (`govkit/docs/action-command.md`); this unit changes no policy that the code comments do not carry.

## Proof observed
- Command: `node --test --test-name-pattern="coordination: current result" tests/govkit/delivery-run.test.mjs`
- Expected: exits 0; the named cases pass and at least one case is selected, within two minutes.
- Observed: exit 0; 1 selected, 1 passed, 0 failed, 0 skipped, ~3.2 s wall. Selected case: "coordination: current result — the published terminal result of the same inputs is adopted, and a forged, incomplete or changed one is not". The command was invoked three times: once before any change (the pre-fix observation, which failed at `the adopted result ran nothing: ["one","two","project"]`, because the initiator had no way to read the published result), once after the implementation, and once more after the adoption code it covers was refactored to read the published sections through the existing verdict parser. The last two invocations passed; no failing case was rerun unchanged. passed

## Differs from the task
No change of meaning. Four implementation details the delivery review should see: the adoption in the foreground host travels as an extra prior into `checkFor`/`deliverCheck` rather than as a returned synthetic check, so that the existing reuse wording, the measured times and the review's inputs stay one path; the record also carries the request scope and an output digest, which is the mechanism that makes mutable or incomplete evidence inadmissible; `checkInputs` gained an optional code snapshot so the identity is computed once per check; and the start's stored check is trusted only when the record matches it by state and digest.

## Actions that needed a yes
none

## What could be improved
- The sentence that says a check is reused is written in three places with two forms (the delivered check's internal line, the initiator's line for a returned result) · why: one fact with three wordings drifts and each place has to be kept true by hand · seen: `deliverCheck`'s reuse line, `initiateCheck`'s reuse line and the internal reuse line of the foreground result · for: delivery-check-coordination

## Findings
- [note] A record completed as `passed` with no output is still reported as passed by `recover`, `checkState` and `takeNotice`, though adoption alone refuses it for want of verdicts and a digest · evidence: `govkit/bin/lib/verification-run.mjs` `finish`, `govkit/bin/lib/deliver.mjs` `currentResult`

---

entry: 41
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: findings
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 99cb38cc3
summary: Reviewer admission reads one completed current check; a hold and its release keep that check, but the admission case still fails on its own fixture.
task: 18
outcome: partly done
worker: tasks-20261214053701 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: added the one readiness decision and the currency test it rests on, before any reviewer selection. `sameInputs` compares two input records (version, project, every proof); `checkCurrent` says whether a check is the completed result for the code now (made at this commit, or — after a hold, or a plan-only commit — with exactly the inputs the code now has), and never for a pending, running or uncertain record; `reviewReadiness` returns the current terminal result of this plan's whole delivery check as `{ready: true, dc}`, or `{ready: false, state, why}` for no check, a check still running, or a finished result that is not this code's. `needsFresh` now asks `checkCurrent` instead of comparing commits, so a hold no longer discards the check, and a pending check is `{missing: true, wait}` instead of reading as a made check. `whoReviews` states the wait, that no reviewer is chosen from a check with no result, and never names a reviewer while the check is unfinished.
- `govkit/bin/lib/action.mjs`: the review start, the automatic route and terminal recovery now take that outcome — a pending check yields the wait line and a plain `next`, and no reviewer is started. Added `timedReviewRecovery`, the timed check's own recovery: when this plan's check has ended and the delivery review is next, the reviewer the completed result makes due is admitted through the existing automatic route, and only a session the host can name takes it. The delivery review's over-limit file gate and its timing filing now test the check's currency with `checkCurrent`, so a hold or a plan-only commit keeps the verdict and the times while a changed input still drops them.
- `govkit/bin/lib/hand.mjs`: a direct hand (and the reuse the same path makes through `autoStart`) is refused before a packet is made, a folder is created or a worker is launched, with the readiness reason and the command that supplies a result; nothing here starts a check. On admission the packet is built from that current result only: the ledger's fallback to a check of another commit is gone, and a stored draft is used only when `checkCurrent` holds. The timed wake-up (`govkit next <plan> --timed`) runs that recovery in `handCheck`, after the workers it already checks.
- Not applicable for a document: tests and runtime only.

## Proof observed
Ran once on the final files: `node --test --test-name-pattern="coordination: (review admission|hold continuity)" tests/govkit/delivery-run.test.mjs tests/govkit/hand-rereview.test.mjs`. Two cases were selected, one per named file. `coordination: hold continuity` passed (3.3 s): a hold and its release keep the completed check and the passing review, and a substantive input change still invalidates it. `coordination: review admission` failed in 2.7 s at its own command trace: expected `['one', 'project', 'two']`, actual `['project', 'two']`. The steps before it held — one claimed generation and still running, no reviewer handed while pending, record reads claiming none, the direct hand refused, the same generation publishing its own passed result. The named command therefore did not pass. `not verified`

## Differs from the task
- The timed flag is read where it is already available: `handCheck` receives `timed` from `govkit.mjs`'s existing call, and the recovery runs there (hand.mjs, action.mjs). `govkit/bin/govkit.mjs` is not in this task's Write list, so it was not changed.
- The admission case cannot reach green against its own fixture, which I judged a test-side defect rather than a reason to bend the reviewer policy (findings below). To confirm the second defect I ran the same file once from a temporary local copy with only the trace expectation changed to the actual commands; that copy was deleted and `tests/govkit/delivery-run.test.mjs` carries no edit of mine (its diff is the earlier process-reference work). That run is diagnosis, not proof.
- The production gate, the hold-continuity case and the packet changes are in place; the admission case's two failing expectations are left to the planner's correction of that case.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The admission case expects a command its own gated proof never runs: task 1's Proof is replaced by `GATED_PROOF`, which waits for the gate and cats `search.txt` without the `echo one` the expected trace requires, so the expected `['one', 'project', 'two']` cannot be produced by any production behaviour. · evidence: tests/govkit/delivery-run.test.mjs:49 (`GATED_PROOF`), :414 (expected trace), and one run of the named proof showing actual `['project', 'two']` · touches: tasks · why: added tests/govkit/delivery-run.test.mjs to task 18 write scope (18.4) to fix the GATED_PROOF trace and fresh-reviewer fixture
- [corrected] The admission case expects exactly one reviewer handed after the check ends, but its own fixture makes the delivery review an in-context one: the plan's `Review: check` and evidence worker `w1 · test` give `needsFresh` no reason (`flags: none`, one changed line, risk not rated), so `whoReviews` rightly names the planning session and nothing is handed. A fresh reviewer is due only if the reviewer policy is to be contradicted or the fixture's evidence worker says "this session" for a task the plan puts in the planner's hands (`Where: here`). · evidence: tests/govkit/delivery-run.test.mjs:418 (one hand required), tests/govkit/fixtures.mjs:265-320 (`PLAN`), and a diagnostic run with the trace expectation corrected, where `hands()` stayed empty · touches: tasks · why: added tests/govkit/delivery-run.test.mjs to task 18 write scope (18.4) to fix the GATED_PROOF trace and fresh-reviewer fixture

---

entry: 42
kind: owner-answer
record: plan-ledger
plan: delivery-check-coordination
action: planning
route: corrected
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: Yes
base: 60566acad
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 39
- entry 40
- entry 41

---

entry: 43
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 78f51651b
summary: the review-admission fixture now records its expected trace and requires a fresh reviewer under the existing policy
task: 18
outcome: done
worker: tasks-20261214122601 · deepseek/deepseek-flash

## Done
- `tests/govkit/delivery-run.test.mjs`: `GATED_PROOF` now records `one` in `GOVKIT_FIXTURE_TRACE` before waiting on the gate, so the admission case observes the expected `one`, `project`, `two` command trace (finding 41.1). The admission fixture's evidence worker is now `this session · test` for the task the plan puts in the planner's hands (`Where: here`), so `needsFresh` requires a fresh reviewer under the existing reviewer policy and terminal recovery hands exactly one reviewer (finding 41.2).
- The production behavior for 18.1–18.3 in `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs` and `govkit/bin/lib/hand.mjs` is already in the worktree from entry 41 and needed no further change; the corrected fixture now exercises it end to end.

## Proof observed
Ran once on the final files: `node --test --test-name-pattern="coordination: (review admission|hold continuity)" tests/govkit/delivery-run.test.mjs tests/govkit/hand-rereview.test.mjs`. Two cases were selected, one per named file. `coordination: review admission` passed (4.2 s) and `coordination: hold continuity` passed (3.6 s); 2 passed, 0 failed. `passed`

## Differs from the task
- No production file was changed for 18.1–18.3: that behavior was already implemented by the earlier task 18 attempt (entry 41) and its admission case held on every step except the two fixture defects corrected in 18.4.
- The fresh-reviewer trigger is the fixture evidence worker `this session · test` for task 1, which the existing reviewer policy reads as the planner having carried out a task whose `Where` is `here`.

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
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 78f51651b
summary: Project-check reuse now requires typed, scoped coverage of the actual merge candidate and effective trusted settings; a pass recorded for different inputs no longer covers the merge and the full check runs instead.
task: 19
outcome: done
worker: tasks-20261214122700 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: exported `projectCoverage(pass, expected, {allowNone})`. It accepts a recorded project-check component only when it has the structured input version and project identity matching the expected `projectInputs` record, a passed project verdict and matching state (or `none declared` where `allowNone` is requested), and matching candidate code and default-branch labels when present. Legacy, damaged, partial, non-passing or label-mismatched records return null; prose text is never consulted. `passOfEntries` now keeps the typed `verdicts` and `state` it already validated.
- `govkit/bin/lib/complete.mjs`: completion readiness (`preflight`) recomputes the candidate's `projectInputs` from the branch tip, review base and trusted settings, and accepts either the held check or the recorded delivery-review pass only through `projectCoverage` (keeping historical evidence readable when the default moved). Final acceptance in `acceptedRun` finds reusable passes with `projectCoverage` instead of comparing `code`/`onto` labels, and a merge check that passed stores a typed `projectPass` (state, verdict, version, input identity) for the route's next call. No preflight redesign.
- `govkit/bin/lib/integrate.mjs`: at the existing merge boundary, `buildMerge` now reads the project check's configuration from the trusted default branch (`trustedSettings`) rather than the merged candidate's copy, computes the expected project input record from the actual merged candidate code (`codeId` before `change`), the review base passed by completion and those trusted settings, and calls `covered(expected, …)`. Changed candidate, base, default commit or settings change that identity, so an unvalidated or unknown pass leaves the full check to run. `buildMerge` returns the `inputs` record it covered.

## Proof observed
Ran once after the last edit: `node --test --test-name-pattern="coordination: merge coverage" tests/govkit/complete-clones-and-checks.test.mjs`. Exit 0; 2 selected, 2 passed, 0 failed, ~7.5 s wall (within two minutes): "coordination: merge coverage — the matching candidate reuses the delivery review's pass, so the check runs once" and "coordination: merge coverage — a pass recorded for other inputs is not coverage, so the merge runs the full check". No other test file was run. passed

## Differs from the task
- The validation helper lives in `deliver.mjs` and is called by completion; `integrate.mjs` computes the actual candidate and trusted-settings input identity at the merge boundary and passes it to the `covered` callback, which validates the pass with `projectCoverage`. The merge's project-check configuration is now read from the trusted default branch instead of the merged candidate tree, so a candidate cannot alter the check it is run against.
- `tests/govkit/delivery-run.test.mjs` already had uncommitted changes in this worktree before this unit; they were left untouched. Only the three named Write files were edited.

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
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 78f51651b
summary: One check recovery wake now follows matching recent run durations within the configured bounds, and deferred cleanup retries idempotently for the retained generation only once its stop is proved.
task: 20
outcome: done
worker: tasks-20261214123027 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: added the pure `checkWakeDelay` decision from matching recent run durations and the configured expected/ceiling bounds; the initiator uses it once for the claimed live generation, does not adopt a foreground record on a background-capable host so a new live generation can be claimed and timed, and does not set a wake-up for a generation that already ended.
- `govkit/bin/lib/verification-run.mjs`: recorded the retained generation beside the plan's run storage when `forget` keeps a possibly live check, made later cleanup apply the same generation guard, and added `retryForget` for a named retry that removes only the recorded generation after its own stop is proved, never a live or replacement one.
- `govkit/bin/lib/complete.mjs`: change-end cleanup keeps the timer and run evidence for a possibly live check and records the retained generation; added `retryCleanup` to remove the retained timer and storage on a later retry only when that generation's stop is proved and it is still current.
- `govkit/bin/lib/action.mjs`: a named `next` and the timed/terminal recovery invoke `retryCleanup` for that one plan, reporting removed/kept lines without polling or scanning other runs.
- Documentation: not applicable: this unit changes runtime behavior and its comments; no user-facing document was named for task 20.

## Proof observed
Ran once after the final edits: `node --test --test-name-pattern="coordination: (check wake|deferred cleanup)" tests/govkit/delivery-run.test.mjs tests/govkit/complete-clones-and-checks.test.mjs`. Exit 0 in about 3.3 s; 3 selected cases, 3 passed, 0 failed: `coordination: check wake — the first wake follows the check’s observed duration within its bounds, and ends with it` in `delivery-run.test.mjs`, and both `coordination: deferred cleanup` cases in `complete-clones-and-checks.test.mjs` (retained generation removed on the later named retry after proved stop; live or replacement generation kept). passed

## Differs from the task
No. The foreground-to-background transition in `initiateCheck` now starts a new background generation instead of adopting a foreground record, so the pinned wake test can exercise the live generation and its timer; a background generation's published result is still adopted as before, and the foreground path keeps its existing adoption.

## Actions that needed a yes
none

## What could be improved
- The background-capable path treats a terminal foreground run as not something to adopt, so an explicit background check can rerun unchanged inputs after a prior direct foreground check · why: this follows the pinned wake case's live-generation expectation, while the current-result requirement asks for reuse of authenticated terminal results across unchanged inputs · seen: `govkit/bin/lib/deliver.mjs` `initiateCheck` and `tests/govkit/delivery-run.test.mjs` `coordination: check wake` versus `coordination: current result` · for: delivery-check-coordination

## Findings
none

---

entry: 46
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 78f51651b
summary: Retained genuine deliberate red baselines only with test-only scope, original proof and task-bound provenance while the current check proves the final behaviour.
task: 21
outcome: done
worker: tasks-20261214123407 · deepseek/deepseek-flash

## Done
In `govkit/bin/lib/action.mjs`, `passEvidenceGate` now accepts a historical deliberate red baseline after later implementation or a plan-only re-review when its proof states the expected red failure, its observed code change is test-only, its evidence provenance is genuine via the existing base/entry commit chain, its task terms are unchanged, and the current passing check proves the final behaviour. Forgery, changed task terms and non-test baseline changes remain refused by the existing checks.

## Proof observed
`node --test --test-name-pattern="coordination: red baseline" tests/govkit/delivery-gates.test.mjs` selected 2 cases: the genuine red baseline case passed and the forged evidence case passed. Result: 2 passed, 0 failed. `passed`

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 47
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 78f51651b
summary: The proof-versus-project-check choice is now a pure decision: an independently recorded proof wins, an exactly equivalent successful project check covers the proof, and anything else runs the pinned command.
task: 22
outcome: done
worker: tasks-20261214123620 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: added pure `proofCoveredByCheck` and `chooseProof` decisions. `proofCoveredByCheck` accepts only an exact command match (with shell scripts compared as whole scripts, never a shared file, filter or suite) and only a default exit-0 success with no stated output expectation, so a non-zero expected exit or stated output still runs its own proof. `chooseProof` orders the choice as independently recorded proof, then project-check coverage (immediately when a matching project result already passed, deferred while this check's project result is pending, otherwise run). `deliverCheck` now evaluates the choice before execution, defers equivalent proofs until the project's full check result is known on the pinned snapshot, marks them passed only when that check succeeded on the same inputs, and otherwise runs the pinned command. The project check is still the configured full check from the trusted default branch; no path selection, coverage contract, file-type heuristic or public setting was added. Documentation: not applicable: this unit changes runtime behavior and its comments; no document was named for task 22.

## Proof observed
Ran `node --test --test-name-pattern="coordination: proof reuse" tests/govkit/deliver.test.mjs` after the final edit. Exit 0 in about 6.0 s; 1 selected case, 1 passed, 0 failed (`coordination: proof reuse — a proof that is the project check itself runs once, while another command or expectation runs its own`: both non-equivalent controls ran 2 times and the equivalent proof ran once with the project check). Before the edit the same proof failed with `the equivalent proof and project check ran once: 2`. passed

## Differs from the task
No. The existing pure `scopeOf` record remains the single scope comparison and is now used alongside the pure proof choice; execution and snapshots stay in `deliverCheck`.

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
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 78f51651b
summary: snapshot timing attribution preserved through reuse and only valid current measurements filed
task: 23
outcome: done
worker: tasks-20261214123821 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: the project-check reporter is read against the actual snapshot root (`snap ?? repo`), so absolute paths emitted where the check ran attribute to project-relative files; unrelated paths still yield no time. Adopted published results keep captured timing rows/over-limit data/settings only when the stored check is authenticated by the published text digest, and carry the run identity (`runId`). Foreground terminal results for the same inputs are reused without claiming or running another check, and delivered checks return the originating run identity during verified reuse.
- `govkit/bin/lib/action.mjs`: the delivery review route files timing into `plans/<name>/test-times.json` for a valid current result whether new or reused, requiring a passing current result with a complete measured `times` shape; unavailable or incomplete timing leaves the existing record untouched rather than recording it as measured.
- Documentation: not applicable: no planned document for this task.

## Proof observed
- Command: `node --test --test-name-pattern="coordination: timing recovery" tests/govkit/deliver-times.test.mjs`
- Expected: exits 0, named case passes, at least one case selected.
- Observed on final files: exit 0; `# tests 1`, `# pass 1`, `# fail 0`; selected case: `coordination: timing recovery — a row the snapshot reporter emitted is filed by the delivery route and kept through reuse`. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 49
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 78f51651b
summary: task 24: Correct the delivery-check user guide
task: 24
outcome: done
worker: tasks-20261214124037 · gemini-4-neon

## Done
- File: `govkit/docs/action-command.md`
- Reader: command users (user documentation)
- Point made: where the committed candidate snapshot is checked, what to wait for and when a fresh delivery reviewer can start, and what exact-file default versus an expressly approved folder (`Write:` ending in `/`) means without duplicating governing policy.
- Changes:
  - Updated the `govkit deliver-check` row in `## The verbs` to state that proofs and the project's declared check (using trusted default-branch settings) run in a private temporary snapshot of committed `HEAD` rather than the worktree, that a Proof identical to the full project check is covered by a passing project check, that changed files are compared against task `Write:` scopes (never `Read:`), and that no delivery reviewer is chosen or handed (`check-not-ready`) until the check has a completed result for the current code and inputs (collected via finish notice or `govkit next <plan> --timed`).
  - Updated the `govkit route` row (`What a route starts`) and the `Waiting or running` bullet in `## A result that is not a pass` to reflect that `delivered` hands off to a fresh delivery reviewer only once a completed current check exists, and that for a background check `govkit next <plan> --timed` collects the result and starts the reviewer when due.
  - Added a bullet in `## What the command checks in a plan` explaining `Write:` versus `Read:`, the exact-file default, rejected patterns/protected paths, and that authorizing edits to a whole folder (subtree) requires expressly naming that folder on `Write:` with a trailing `/` without overlapping other entries or crossing symlinks or nested repositories.

## Proof observed
Inspected `git diff govkit/docs/action-command.md` against `govkit/bin/lib/deliver.mjs` (`snapshotAt`, `proofCoveredByCheck`, `unplanned` write-scope check, `reviewReadiness`, `needsFresh`, `whoReviews`, `initiateCheck`), `govkit/bin/lib/plan.mjs` (`pathIn`, `pathProblem`, `atomicTaskProblems`), `govkit/bin/lib/hand.mjs` (`unsafeScope`, `retryProblem`, `check-not-ready` guard), and `govkit/bin/lib/action.mjs` (`startReviewer`, `timedReviewRecovery`). Every changed statement matches the implementation and tells users where the check runs, what to wait for before a fresh reviewer can start, and what must be expressly authorized for a folder grant; passed

## Differs from the task
no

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
plan: delivery-check-coordination
action: delivery-review
route: findings
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 799cf2a9c
summary: Blocked: mechanical check run 0001-bcd9f6c8 is still running, so no delivery verdict can be recorded until it completes
reviewer: independent · gemini-4-neon

## Proofs run
the check is running (run 0001-bcd9f6c8): no result may be recorded until it ends

## Mechanical check
the check is running (run 0001-bcd9f6c8): no result may be recorded until it ends

## What was read and what the check flagged?
Read the full 14-part delivery-review packet: capabilities (`review`, `execution`, `owner-approvals`, `planning`, `sessions`, `completion`), item `delivery-check-coordination`, cited research reports (#208, #212, #222, #226, #249, #250, #251, #254, #257, #258), the approved plan and its 24 tasks, all filed evidence entries (5–14, 16–27, 30–37, 39–41, 43–49), the changed-files list, the diff stat (`c57899419..799cf2a9c`), the test-only checkpoint commit `e82bc6579` (`497e30b2c..e82bc6579`), selected diffs (`inputs.mjs`, `test-times.mjs`, `launch.mjs`, `integrate.mjs`, `govkit/docs/action-command.md`), and `.git/govkit/verification/delivery-check-coordination/run.json`.

The mechanical check has not finished: both `## Proofs run` and `## Mechanical check` in the packet state `the check is running (run 0001-bcd9f6c8): no result may be recorded until it ends`, and `run.json` confirms `state: "running"` (`child: "pid:608300"`). No proofs or project-check results or doubts are available yet.

## Is each task delivered as planned?
Cannot be verified until the mechanical check completes. The mechanical check is the proof of record (`review` R4), and while `run 0001-bcd9f6c8` is still running, none of the task proofs (tasks 12–23) or the project check have independent results in the packet.

Observations from reading the repository while the check runs:
- Task 11 (local test-only checkpoint): verified in git history — commit `e82bc6579` has parent `497e30b2c` (unchanged runtime) and modifies only the 10 named test files (`complete-clones-and-checks.test.mjs`, `deliver-times.test.mjs`, `deliver.test.mjs`, `delivery-gates.test.mjs`, `delivery-run.test.mjs`, `hand-rereview.test.mjs`, `loop-hand.test.mjs`, `loop.test.mjs`, `plan.test.mjs`, `test-times.test.mjs`), preceding all runtime edits.
- Tasks 12–23: worker evidence entries 30, 34–36, 39–40, 43–48 report passing focused proofs, and sampled diffs (`inputs.mjs`, `test-times.mjs`, `launch.mjs`, `integrate.mjs`) match their planned tasks, but independent proof-of-record verification is blocked on `run 0001-bcd9f6c8`.
- Task 24 (`govkit/docs/action-command.md`): inspected diff accurately documents snapshot checks in a temporary copy of `HEAD`, waiting for completed results before choosing or handing a fresh reviewer (`check-not-ready` / `govkit next <plan> --timed`), and exact-file default versus explicit trailing-`/` `Write:` folder grants.

## Did anything unplanned change?
No unplanned files appear in the changed-files list: all 24 changed files outside `plans/delivery-check-coordination/` are named by tasks in the plan (tasks 1–24), and the diff stat (`c57899419..799cf2a9c`) shows only planned runtime, test, documentation, and plan/ledger files. Full task-by-task diff confirmation waits on the completed mechanical check.

## Was every action taken covered by an approval?
Yes. Compared the evidence entries' `Actions that needed a yes` sections against the tasks' `Actions:` lines and the plan's `Actions that need a yes` section:
- Only task 11 (evidence entry 26) recorded an action needing a yes: one local test-only checkpoint commit on `change/delivery-check-coordination` at `e82bc6579`, committed by the planner with no push or rewrite.
- That action is explicitly covered by the plan's `## Actions that need a yes` section and task 11's `Actions:` line.
- Every other evidence entry records `Actions that needed a yes: none`.

## Were the planned tests and documents made?
- Planned tests: all 10 planned test files were written and pinned in checkpoint `e82bc6579` before runtime changes, and compatibility updates were made in `action-intent.test.mjs` and `hand-packets.test.mjs` as planned in tasks 12 and 13. Independent execution proof of those tests and the project check is still pending `run 0001-bcd9f6c8`.
- Planned document: `govkit/docs/action-command.md` (task 24) was updated for command users and accurately makes its planned points (candidate snapshot checks, waiting for completion before reviewer launch, and exact-file versus explicit folder `Write:` scope).

## Is each scenario shown by evidence?
Not yet. All four scenarios of `planning` R16 ("Tasks are sliced for cheap execution with clear edit boundaries") are marked `Confirmed by: proof` in the plan's scenario table. Because the mechanical check (`run 0001-bcd9f6c8`) is still running and no independent proof results exist in the packet yet, none of the four scenarios can be confirmed as shown by proof of record.

## What could be improved
none

## Findings
- [corrected] Mechanical check run 0001-bcd9f6c8 is still running, so no proofs or project-check results are available to judge the delivery or give a verdict (the host's current `main` kit launched this fresh delivery reviewer before the background check finished). Wait for run 0001-bcd9f6c8 to reach a terminal state (via finish notice or `govkit next delivery-check-coordination --timed`) and supply the completed mechanical check to delivery review. · evidence: packet `## Proofs run` and `## Mechanical check` ("the check is running (run 0001-bcd9f6c8): no result may be recorded until it ends") and `.git/govkit/verification/delivery-check-coordination/run.json` (`state: "running"`) · touches: delivery · why: run 0001-bcd9f6c8 finished with one reuse regression in delivery-run.test.mjs:521; updated task 17 to preserve the authenticated stored check as it stands

---

entry: 51
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 2844743b3
summary: task 17: An authenticated stored check for the published result is returned as it stands on reuse, preserving its fields.
task: 17
outcome: done
worker: tasks-20261214125323 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: in `initiateCheck`, when the current generation's published terminal result is authenticated and the start's stored check matches it by state, output digest and inputs, the stored check is returned as it stands instead of rebuilding it through `adoptedCheck`; this keeps the full stored check (including timings, code, base and scope fields) unchanged on a background reuse and in the start record. No other change.

## Proof observed
- Command: `node --test --test-name-pattern="coordination: current result|reuse: a second delivery start" tests/govkit/delivery-run.test.mjs`
- Observed: exit 0; 2 selected, 2 passed, 0 failed, 0 skipped, ~4.2 s wall. Selected cases: "reuse: a second delivery start after a passed background check reuses the passed result and starts no second generation" and "coordination: current result — the published terminal result of the same inputs is adopted, and a forged, incomplete or changed one is not". One command invocation after the change; no failing case was rerun unchanged. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 52
kind: delivery-review
record: plan-ledger
plan: delivery-check-coordination
action: delivery-review
route: findings
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: f617425a6
summary: Mechanical check run 0002-b1f5ac9b failed on deliver-times.test.mjs:59 (old file over limit follow-up not filed through reuse)
reviewer: same context · model unknown


## What was corrected
Task 17 preserved the authenticated stored check in `initiateCheck`, fixing `delivery-run.test.mjs:521`. Mechanical check run `0002-b1f5ac9b` then ran the full project suite and passed all task proofs and `delivery-run.test.mjs`, but failed one test in `deliver-times.test.mjs:59`.

## Checked against
`.git/govkit/verification/delivery-check-coordination/run.json` (`0002-b1f5ac9b`) and `tests/govkit/deliver-times.test.mjs:59-68`.

## Findings
- [corrected] Mechanical check run 0002-b1f5ac9b failed `tests/govkit/deliver-times.test.mjs:59` (`an old file over the limit gives one offered follow-up, and a second run none`, `actual: 0, expected: 1`) because reusing a foreground check's published result did not preserve `over` (or recompute over-limit files from the reused timing) when `start` runs delivery-review. · evidence: `.git/govkit/verification/delivery-check-coordination/run.json` (`0002-b1f5ac9b`) and `tests/govkit/deliver-times.test.mjs:59-68` · touches: delivery · why: updated task 23 to preserve over-limit entries (over) through verified reuse and added the failing deliver-times test to its proof

---

entry: 53
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 74b2ac305
summary: Reused checks now recover captured per-file timing rows, over-limit entries, settings and run identity from the same run's authenticated diagnostics, so old-file follow-ups and timing filing survive verified reuse without rerunning the check.
task: 23
outcome: done
worker: tasks-20261214130529 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: keeps the reporter read against the actual snapshot root. After a project check runs, it saves the captured timing rows (`times`), derived `over` entries, `openLines` and timing settings in the run's private diagnostics folder keyed by run id and authenticated by the published result text digest. `adoptedCheck` now reads and validates those same-run diagnostics by run id and digest, and preserves captured rows, over-limit entries, settings and `runId` during verified reuse; a missing, damaged or other run's diagnostic leaves timing unknown.
- `govkit/bin/lib/action.mjs`: 23.2 was already satisfied by the existing timing filing logic (valid passed current results file into `plans/<name>/test-times.json` even when reused; incomplete or unavailable timing leaves the record untouched), so no further change was needed there.

## Proof observed
Ran once on the final files: `node --test --test-name-pattern="coordination: timing recovery|an old file over the limit gives one offered follow-up" tests/govkit/deliver-times.test.mjs`. Exit 0 in about 5.1 s; 2 tests selected, 2 passed, 0 failed: `an old file over the limit gives one offered follow-up, and a second run none` and `coordination: timing recovery — a row the snapshot reporter emitted is filed by the delivery route and kept through reuse`. `passed`

## Differs from the task
- No change in `govkit/bin/lib/action.mjs`: the existing timing filing already implemented 23.2.
- Timing recovery uses the same run's private diagnostics under `.git/govkit/runs/<runId>/times.json`, authenticated by run id and result digest; nothing in the worktree source changes.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 54
kind: delivery-review
record: plan-ledger
plan: delivery-check-coordination
action: delivery-review
route: findings
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 0a54853ec
summary: Mechanical check run 0003-6a84f238 failed on complete-merge.test.mjs:235 because its check command mutates main during delivery-review
reviewer: same context · model unknown


## What was corrected
Task 23 preserved same-run timing diagnostics through reuse, fixing `deliver-times.test.mjs:59`. Mechanical check run `0003-6a84f238` then passed all task proofs, `delivery-run.test.mjs`, and `deliver-times.test.mjs`, and failed one test: `tests/govkit/complete-merge.test.mjs:235`.

## Checked against
`.git/govkit/verification/delivery-check-coordination/run.json` (`0003-6a84f238`) and `tests/govkit/complete-merge.test.mjs:235-242`.

## Findings
- [corrected] Mechanical check run 0003-6a84f238 failed `tests/govkit/complete-merge.test.mjs:235` (`default-moved: the default branch moved while the merge was built`) during `passDeliveryReview` because its `check.command` commits to `main` during `delivery-review`, which rightly invalidates the delivery check's `main` input identity before `route(delivery-review, passed)`. The test fixture should move `main` only during the merge check (not during `delivery-review`). · evidence: `.git/govkit/verification/delivery-check-coordination/run.json` (`0003-6a84f238`) and `tests/govkit/complete-merge.test.mjs:235-242` · touches: tasks · why: added tests/govkit/complete-merge.test.mjs to task 19 (19.4) so default-moved only moves main during the merge check

---

entry: 55
kind: owner-answer
record: plan-ledger
plan: delivery-check-coordination
action: planning
route: corrected
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: Yes
base: 0dab90c81
summary: the owner answered 3 rounds of findings

## Rounds answered
- entry 50
- entry 52
- entry 54

---

entry: 56
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 06bfd42fc
summary: The default-moved test now places its mutating check in the trusted settings only after the delivery review, so main moves only during the merge check and the delivery-review pass remains valid.
task: 19
outcome: done
worker: tasks-20261214132535 · deepseek/deepseek-flash

## Done
- `tests/govkit/complete-merge.test.mjs`: updated `default-moved: the default branch moved while the merge was built` (finding 54.1). The change is now reviewed without the mutating check command; `commitOnMain` adds that `govkit.yaml` check after `readyCompletion`, so delivery-review records a valid pass and only the merge check's trusted settings move `main`.
- 19.1 (`govkit/bin/lib/deliver.mjs`), 19.2 (`govkit/bin/lib/complete.mjs`) and 19.3 (`govkit/bin/lib/integrate.mjs`) were already implemented and present at this baseline: `projectCoverage` validates typed, scoped project-check coverage, completion readiness and acceptance use it, and `buildMerge` computes the actual candidate and trusted-settings inputs at the merge boundary with full-check fallback.

## Proof observed
Ran once after the edit: `node --test --test-name-pattern="coordination: merge coverage|default-moved: the default branch moved while the merge was built" tests/govkit/complete-clones-and-checks.test.mjs tests/govkit/complete-merge.test.mjs`. Exit 0 in 7.7 s; 3 cases selected, 3 passed, 0 failed: both `coordination: merge coverage` cases in `complete-clones-and-checks.test.mjs` and `default-moved: the default branch moved while the merge was built` in `complete-merge.test.mjs`. `passed`

## Differs from the task
- None: 19.1-19.3 were already in place from the earlier task 19 entry; the only code/edit needed was 19.4 in the named test file.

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
plan: delivery-check-coordination
action: delivery-review
route: blocked
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: ad8e9b928
summary: Finding 54.1 is corrected in tests/govkit/complete-merge.test.mjs (task 19.4), the full mechanical check and all task proofs pass at ad8e9b928, and no new findings arise.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · observation: not run by the command · Proof: Observe one run of node --test --test-name-pattern="coordination: (write scope|exact attribution)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves planning R16 (Allowed edit files separated from read files and A worker weakens a check), execution R7 (serial loop write boundary), and review R4 (The mechanical check).
- task 2 · observation: not run by the command · Proof: Observe one run of node --test --test-name-pattern="coordination: (process reference)" tests/govkit/delivery-run.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves sessions R12 (Long verification returns without the owner chasing it) and review R4 (A proof or a check that runs long).
- task 3 · observation: not run by the command · Proof: Observe one run of node --test --test-name-pattern="coordination: (current result)" tests/govkit/delivery-run.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (Trustworthy cumulative checks and The project’s check runs once).
- task 4 · observation: not run by the command · Proof: Observe one run of node --test --test-name-pattern="coordination: (review admission)" tests/govkit/delivery-run.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (Who reviews the delivery and The mechanical check), review R5 (fresh reviewer packet), and owner-approvals R10 (Approved work can be held).
- task 5 · observation: not run by the command · Proof: Observe one run of node --test --test-name-pattern="coordination: (hold continuity)" tests/govkit/hand-rereview.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (Who reviews the delivery and The mechanical check), review R5 (fresh reviewer packet), and owner-approvals R10 (Approved work can be held).
- task 6 · observation: not run by the command · Proof: Observe one run of node --test --test-name-pattern="coordination: (merge coverage)" tests/govkit/complete-clones-and-checks.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (The project’s check runs once) and completion R6 (Predictable completion refusals are visible before delivery passes).
- task 7 · observation: not run by the command · Proof: Observe one run of node --test --test-name-pattern="coordination: (check wake|deferred cleanup)" tests/govkit/delivery-run.test.mjs tests/govkit/complete-clones-and-checks.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves sessions R12 (Long verification returns without the owner chasing it) and completion R6 (Predictable completion refusals are visible before delivery passes).
- task 8 · observation: not run by the command · Proof: Observe one run of node --test --test-name-pattern="coordination: (task outcome|red baseline)" tests/govkit/deliver.test.mjs tests/govkit/delivery-gates.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (Trustworthy cumulative checks and A proof states an expected result) and execution R7 (settled task evidence).
- task 9 · observation: not run by the command · Proof: Observe one run of node --test --test-name-pattern="coordination: (proof reuse)" tests/govkit/deliver.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R4 (The mechanical check and Trustworthy cumulative checks).
- task 10 · observation: not run by the command · Proof: Observe one run of node --test --test-name-pattern="coordination: (timing recovery)" tests/govkit/test-times.test.mjs tests/govkit/deliver-times.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves review R9 (The delivery check shows what the tests cost).
- task 11 · observation: not run by the command · Proof: Observe the named local commit in the actual change checkout: its parent has unchanged runtime, its diff contains only the reviewed regression tests, its ancestry precedes every runtime edit, and the relevant baseline observations are filed. Delivery review verifies the observation; no Git command in the snapshot can substitute.
- task 12 · `node --test --test-name-pattern="coordination: (write scope|exact attribution)|atomic task format: an ambiguous|atomic Read reporting|deliver-check: (an unplanned file|a file a merge)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs tests/govkit/action-intent.test.mjs` · exit 0 · 7.9 s
    # Subtest: coordination: write scope — a folder entry is read from the repository as a folder, not refused where a file is expected
    ok 9 - coordination: write scope — a folder entry is read from the repository as a folder, not refused where a file is expected
      ---
      duration_ms: 1.82805
      type: 'test'
      ...
    1..9
    # tests 9
    # suites 0
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7882.234509
- task 13 · `node --test --test-name-pattern="B packet plan-review and delivery-review" tests/govkit/hand-packets.test.mjs` · exit 0 · 3.8 s · expected exit 0
    # Subtest: B packet plan-review and delivery-review: purpose, items, requirements now, plan; evidence, range and stat for delivery
    ok 1 - B packet plan-review and delivery-review: purpose, items, requirements now, plan; evidence, range and stat for delivery
      ---
      duration_ms: 3561.887438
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
    # duration_ms 3761.379169
- task 14 · `node --test --test-name-pattern="coordination: task outcome" tests/govkit/deliver.test.mjs` · exit 0 · 2.2 s · expected exit 0
    # Subtest: coordination: task outcome — the latest incomplete task outcome cannot be taken as delivered
    ok 1 - coordination: task outcome — the latest incomplete task outcome cannot be taken as delivered
      ---
      duration_ms: 1930.104714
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
    # duration_ms 2108.505569
- task 15 · `node --test --test-name-pattern="coordination: timing recovery" tests/govkit/test-times.test.mjs` · exit 0 · 0.1 s · expected exit 0
    # Subtest: coordination: timing recovery — valid rows are read, bad and conflicting rows stay unknown, and an unrelated path manufactures no time
    ok 1 - coordination: timing recovery — valid rows are read, bad and conflicting rows stay unknown, and an unrelated path manufactures no time
      ---
      duration_ms: 3.290658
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
    # duration_ms 80.561561
- task 16 · `node --test --test-name-pattern="coordination: process reference" tests/govkit/delivery-run.test.mjs` · exit 0 · 3.6 s
    # Subtest: coordination: process reference — the production adapter stops only an owned timeout and never signals a reused or unowned one
    ok 3 - coordination: process reference — the production adapter stops only an owned timeout and never signals a reused or unowned one
      ---
      duration_ms: 1167.977706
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
    # duration_ms 3537.926704
- task 17 · `node --test --test-name-pattern="coordination: current result|reuse: a second delivery start" tests/govkit/delivery-run.test.mjs` · exit 0 · 4 s
    # Subtest: coordination: current result — the published terminal result of the same inputs is adopted, and a forged, incomplete or changed one is not
    ok 2 - coordination: current result — the published terminal result of the same inputs is adopted, and a forged, incomplete or changed one is not
      ---
      duration_ms: 1258.41672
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
    # duration_ms 3948.681788
- task 18 · `node --test --test-name-pattern="coordination: (review admission|hold continuity)" tests/govkit/delivery-run.test.mjs tests/govkit/hand-rereview.test.mjs` · exit 0 · 4.2 s
    # Subtest: coordination: hold continuity — a hold and its release keep the completed check and the passing review, and a substantive change still invalidates them
    ok 2 - coordination: hold continuity — a hold and its release keep the completed check and the passing review, and a substantive change still invalidates them
      ---
      duration_ms: 3789.801238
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
    # duration_ms 4108.851702
- task 19 · `node --test --test-name-pattern="coordination: merge coverage|default-moved: the default branch moved while the merge was built" tests/govkit/complete-clones-and-checks.test.mjs tests/govkit/complete-merge.test.mjs` · exit 0 · 7.6 s
    # Subtest: default-moved: the default branch moved while the merge was built
    ok 3 - default-moved: the default branch moved while the merge was built
      ---
      duration_ms: 4240.680221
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
    # duration_ms 7602.345235
- task 20 · `node --test --test-name-pattern="coordination: (check wake|deferred cleanup)" tests/govkit/delivery-run.test.mjs tests/govkit/complete-clones-and-checks.test.mjs` · exit 0 · 3.8 s
    # Subtest: coordination: check wake — the first wake follows the check’s observed duration within its bounds, and ends with it
    ok 3 - coordination: check wake — the first wake follows the check’s observed duration within its bounds, and ends with it
      ---
      duration_ms: 3217.493665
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
    # duration_ms 3785.910411
- task 21 · `node --test --test-name-pattern="coordination: red baseline" tests/govkit/delivery-gates.test.mjs` · exit 0 · 8.3 s
    # Subtest: coordination: red baseline — forged evidence is still refused after the narrow re-review
    ok 2 - coordination: red baseline — forged evidence is still refused after the narrow re-review
      ---
      duration_ms: 4242.431182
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
    # duration_ms 8298.247188
- task 22 · `node --test --test-name-pattern="coordination: proof reuse" tests/govkit/deliver.test.mjs` · exit 0 · 6.3 s
    # Subtest: coordination: proof reuse — a proof that is the project check itself runs once, while another command or expectation runs its own
    ok 1 - coordination: proof reuse — a proof that is the project check itself runs once, while another command or expectation runs its own
      ---
      duration_ms: 6058.528863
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
    # duration_ms 6246.882772
- task 23 · `node --test --test-name-pattern="coordination: timing recovery|an old file over the limit gives one offered follow-up" tests/govkit/deliver-times.test.mjs` · exit 0 · 5.7 s
    # Subtest: coordination: timing recovery — a row the snapshot reporter emitted is filed by the delivery route and kept through reuse
    ok 2 - coordination: timing recovery — a row the snapshot reporter emitted is filed by the delivery route and kept through reuse
      ---
      duration_ms: 1993.206329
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
    # duration_ms 5703.353399
- task 24 · observation: not run by the command · Proof: Inspect the changed passage against the checked command and the folder/hand proof; it tells users where the check runs, what to wait for and what they must expressly authorize.

## Mechanical check
- Size: 16 files changed, +682 -170 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: tests/govkit/loop.test.mjs, tests/govkit/loop-hand.test.mjs, tests/govkit/hand-rereview.test.mjs, tests/govkit/complete-clones-and-checks.test.mjs, tests/govkit/delivery-gates.test.mjs, tests/govkit/test-times.test.mjs, tests/govkit/deliver-times.test.mjs, govkit/bin/lib/plan.mjs, govkit/bin/lib/loop.mjs
- Evidence that differs from the task: task 1 (entry 31): This is a continuity observation after later work in the same test file, not another baseline execution., task 2 (entry 16): - The baseline no longer calls or asserts on a host export: it goes through the production start (`start` → `initiateCheck`) and the production recovery boundary (`recover`) only, as the corrected assignment asks. The stop-of-a-real-child step is done by the test itself on the process group it launched, so no unexported stop is needed and no process the fixture did not own is stopped. - The lifecycle classes (proved stop, lost, denied, unowned) are exercised with the supplied host facts and injected clock the assignment names; that path is an unchanged control today, while the production-boundary live read is the regression. - To read the recorded failure message I invoked the same command a second time, unchanged; it gave the same result (`uncertain` vs `running`). No other rerun., task 3 (entry 21): Checkpoint receipt only; the worker’s original observation remains the proof of record., task 4 (entry 17): - The pending window is deterministic because the single real child is held by a gated proof; the terminal result is that child's own published text, so no check is run first and copied into a second generation. - The check's terminal state is awaited with a short file-watching child (`fs.watch` on the run record) rather than a sleeping poll in the test process. - Terminal recovery is driven through `govkit next p1 --timed`, the form the check's own wake prompt and notice name, so the automatic hand is observed at the production entry point rather than by a manual hand after publishing., task 5 (entry 22): Checkpoint receipt only; the worker’s original observation remains the proof of record., task 6 (entry 23): Checkpoint receipt only; the worker’s original observation remains the proof of record., task 7 (entry 18): - The "known check duration" is the same check's own recorded run duration (a terminal run record written by the foreground check under the injected clock), and the "configured bounds" are the run's own recorded ceiling plus the observed duration, because task 17.1 separates the pure delay choice and no bound setting exists yet to name. - The first wake is read from the production start's printed `the next check is at …` line (`deliverCheckCommand`), because the normal `start` does not print it; both go through the same `initiateCheck`. - The terminal end of the wake case is awaited with a short file-watching child rather than a sleeping poll in the test process. - No split among workers: one worker carried all four tasks in this packet, since each owns one exact test write., task 8 (entry 32): This is a continuity observation after later work in the same test file, not another baseline execution., task 9 (entry 33): This is a continuity observation after later work in the same test file, not another baseline execution., task 10 (entry 19): - The reporter is a small committed Node script rather than an inline `sh -c` one-liner, so the snapshot path needs no shell quoting and is exactly the path the check ran in; the run counter is an environment-named file outside the candidate, as the other counted checks do. - The route's filing is asserted from the committed `plans/p1/test-times.json` and the reuse from the same start record the ordinary route uses, so both are the production route rather than an in-memory return., task 12 (entry 30): No change to what the task asks. The shared rule also invalidates one expectation outside this task's Write list: `tests/govkit/hand-packets.test.mjs:115` still expects a file named only in prose to be credited by its basename (`- alpha.txt · task 1`), although no task's Write list owns it. It is recorded as an open finding; I did not edit that file, as it is outside the approved Write scope., task 13 (entry 34): The credited case is shown through the task's Write line, because a task in the current format takes its writable files from Write rather than from its step bullets; naming the exact file in a step alone grants nothing and would not credit it., task 15 (entry 36): No. The unit's Write file was the only file edited; the other uncommitted changes in the worktree (govkit/bin/lib/deliver.mjs, tests/govkit/hand-packets.test.mjs) were already there before this unit and were not touched., task 16 (entry 39): No change of meaning. Three implementation details the delivery review should see: `backgroundHost` is exported so the test can drive the production adapter, the zombie-only group classification was needed for the stop to be confirmable, and `refOwner`/`groupState` are separate small functions at the edge rather than a change to `check-lock.mjs`, which the task names read-only., task 18 (entry 43): - No production file was changed for 18.1–18.3: that behavior was already implemented by the earlier task 18 attempt (entry 41) and its admission case held on every step except the two fixture defects corrected in 18.4. - The fresh-reviewer trigger is the fixture evidence worker `this session · test` for task 1, which the existing reviewer policy reads as the planner having carried out a task whose `Where` is `here`., task 19 (entry 56): - None: 19.1-19.3 were already in place from the earlier task 19 entry; the only code/edit needed was 19.4 in the named test file., task 20 (entry 45): No. The foreground-to-background transition in `initiateCheck` now starts a new background generation instead of adopting a foreground record, so the pinned wake test can exercise the live generation and its timer; a background generation's published result is still adopted as before, and the foreground path keeps its existing adoption., task 22 (entry 47): No. The existing pure `scopeOf` record remains the single scope comparison and is now used alongside the pure proof choice; execution and snapshots stay in `deliverCheck`., task 23 (entry 53): - No change in `govkit/bin/lib/action.mjs`: the existing timing filing already implemented 23.2. - Timing recovery uses the same run's private diagnostics under `.git/govkit/runs/<runId>/times.json`, authenticated by run id and result digest; nothing in the worktree source changes.
- Open or note findings in the evidence: 16.1 [note] `start` calls `initiateCheck` without a `limit`, so the background check's expected duration falls back to 60 s (via the `|| 60` catch) while the explicit command uses the 120 s default; task 17.1 owns the wake derivation that consumes it. · evidence: govkit/bin/lib/action.mjs (start, the mechanical-check block) and govkit/bin/lib/deliver.mjs (`initiateCheck`'s `expected`), 18.1 [note] The named retry has nothing to retry today: `removeChange` keeps a possibly live run but records no retention, so a later retry cannot know what it kept; task 17.3 owns recording it. · evidence: govkit/bin/lib/complete.mjs (`removeChange`, the `forget` block) and `next` doing no cleanup, 26.1 [note] The admission fixture uses a real child gated by a file and a watcher for terminal publication. The child itself polls the gate briefly; the assertions do not rely on a fixed waiting period. Review whether the gate can be simplified without losing the production hand-over proof. · evidence: tests/govkit/delivery-run.test.mjs, GATED_PROOF and waitRunTerminal, 35.1 [note] The latest-outcome test's own comment attributes the behaviour to task 8, while this change hands it over as task 14 · evidence: tests/govkit/deliver.test.mjs:504, 39.1 [note] `check-lock.mjs`'s tree helpers cannot see a zombie-only group as ended from the process that owns the unreaped child; this unit works around it in `deliver.mjs` and leaves the file unchanged · evidence: `govkit/bin/lib/check-lock.mjs` `treeState`/`stopOwnedTree`, `govkit/bin/lib/deliver.mjs` `groupState`
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 413.7 s (expected 360 s)
    Time: 413.7 s in the run, against 360 s at growing
- Ran long: the project's check took 413.7 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 c61e5aa62cec; task 2 a546967475be; task 3 e90ec9735fb8; task 4 6e232f81f4b3; task 5 93e847c120d9; task 6 125927cfffbf; task 7 0309c3a4bed7; task 8 d299283d3ca3; task 9 459841db1877; task 10 e8e9c02b045c; task 11 bf1f6d1f0ebf; task 12 6466d006900c; task 13 1a5392462a06; task 14 c4f9fdfc14bc; task 15 fb9ee6048d57; task 16 251577500eac; task 17 d0d447e86880; task 18 12858e525536; task 19 cd062000a1a9; task 20 7209f94c8581; task 21 34ad06c410ee; task 22 4214111be7a6; task 23 64e52e98faa1; task 24 d7044b7c56e7
- Inputs: version 1 · project 46bc2a5e231deac95d67e3b2f7e61c0b55e1c595d5e1effbced8bb958708db98 · proof 1 9d3ef290c3b550589b03293fd6a479b363199b994808f863daf4a02052485520 · proof 2 16388211e6e77197c4e84978e39dfd16636453a9f50d6bfc1c1f130dd6a53294 · proof 3 598925585bf64dd1b7e1bde8935d9d78c5c3d26218e9e2cd26d2178182028d8e · proof 4 e5e3f86f326206344388118c46fcd85856a532c6b7ef6cb372346ec7a4b7ba7d · proof 5 0534ba784309fa105b134b51021a15303d58c46c1c46ebd64fd26cf3351ccd3b · proof 6 ee0b6d5245f01f9aebb93cb794335aae380a4dd2d0781caedc4a6c993724b7f9 · proof 7 4abc8209a8097f452cbcf8bd5b4e46a1148274360202469862f57b32ced9d61c · proof 8 1cab21732168c5085b3bfb3689ecaf0a82a7ee1554e1f6cd0b8119c18db1ec79 · proof 9 f2d789f98d7f8ef3d5a45a2319f6d0d85e6566d60c7db96c0fbde71c63c52424 · proof 10 1830df094e7565a06487ea18a4d245c511bfe2842160931c73d3c8304f0f7c5c · proof 11 d3faf3e66bea3ee2cf487bb320408cfb2a2842193afb07c1078606a0f27c0252 · proof 12 969dc09931fc75df0989931d4fee261aa7b122eabc5009381bec0f42797baabe · proof 13 0e8eaf90ffdfcad49f742f3e4a630b1bd131a76ad8129079057354a37206213e · proof 14 1d1153dc6e56fe280f57415375eebd189c90de006d869fc3f0d76adae94220c6 · proof 15 7973187e58f2b94c6b4c04f4eebd28c00e0577055a119064ca6bb13af608e6e9 · proof 16 4e585c73bcd36cd39b353d970753c2a4f4449ebf3b6727fd39d769837211fbdc · proof 17 2f46457ed4d5636fa0378ca1113f773a0376197ea803ba3fb99aa4ad9cd5c405 · proof 18 655ced0697746d465a255bf5980265e7e2a583676b59db3259d8eb99ae85f13a · proof 19 7df5ba517f6f314049b8ac1c56d7ff865544833849e6d09207d69a51b45f45c2 · proof 20 ec8b0004131313dce93a61eb4f5d15294229b69494da6e22eb06198b48ca67a0 · proof 21 d16545ddbe7f0fa99df0b11500d3399c6bb1f9dd99c415b15ebb25c918611955 · proof 22 53d4e6aa41f598fa1ab1c6e4e635d69cb2b054a1e700c318417e339f02ff80b9 · proof 23 a51f346c59ac932db3eb800db549ce5b02097dac5831212cfda60e4a3d2b1d2c · proof 24 6a86713c7df657bce66af0353c7a9451caf156c2a4b228ee52637abc8e145bab
- Verdicts: project passed; task 1 observation; task 2 observation; task 3 observation; task 4 observation; task 5 observation; task 6 observation; task 7 observation; task 8 observation; task 9 observation; task 10 observation; task 11 observation; task 12 passed; task 13 passed; task 14 passed; task 15 passed; task 16 passed; task 17 passed; task 18 passed; task 19 passed; task 20 passed; task 21 passed; task 22 passed; task 23 passed; task 24 observation
- Checked on: code 65c0cdf5ddef270a3c68bd43bbd622df589a6bdc · default branch c1d6325a52cf879bc1f05cb6b254b6c359dd7863 · project check passed
flags: proof is an observation only, task 1; proof is an observation only, task 2; proof is an observation only, task 3; proof is an observation only, task 4; proof is an observation only, task 5; proof is an observation only, task 6; proof is an observation only, task 7; proof is an observation only, task 8; proof is an observation only, task 9; proof is an observation only, task 10; proof is an observation only, task 11; proof is an observation only, task 24; differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4; differs from the task, task 5; differs from the task, task 6; differs from the task, task 7; differs from the task, task 8; differs from the task, task 9; differs from the task, task 10; differs from the task, task 12; differs from the task, task 13; differs from the task, task 15; differs from the task, task 16; differs from the task, task 18; differs from the task, task 19; differs from the task, task 20; differs from the task, task 22; differs from the task, task 23

## What was read and what the check flagged?
Read the re-review packet (mechanical check at `ad8e9b928`, earlier finding 54.1 and its settlement, diff `0a54853ec..ad8e9b928`, evidence entry 56, and changed-file list), `plans/delivery-check-coordination/plan.md` (task 19), and `tests/govkit/complete-merge.test.mjs:225-260`. The mechanical check at `ad8e9b928` passed the project check (`413.7 s` against `360 s` expected; ran long, follow-up offered) and all executable task proofs (tasks 12–23), including task 19 (`3 passed, 0 failed`, `7.6 s`). No unplanned files were flagged. The remaining flags are the observation-only proofs and "differs from the task" notes already reviewed in entry 54 plus task 19 (entry 56), which only notes that 19.1–19.3 were already in place and only 19.4 was edited.

## Is each task delivered as planned?
Task 19 (19.4) is delivered as planned: `tests/govkit/complete-merge.test.mjs:235-245` now runs `reviewed(repo)` and `readyCompletion(wt)` without the mutating check command and then commits the mutating `govkit.yaml` to `main` via `commitOnMain`, so `main` moves only during `accept(wt)`'s merge check and not during `delivery-review`. The mechanical check confirms task 19's proof (`3 passed, 0 failed`) and the full project check pass. All other tasks are unchanged since entry 54.

## Did anything unplanned change?
No. The diff `0a54853ec..ad8e9b928` changes only `tests/govkit/complete-merge.test.mjs` (lines 235–245), which is named in task 19's `Write:` list and step 19.4.

## Was every action taken covered by an approval?
none taken: evidence entry 56 records `none` under "Actions that needed a yes", matching task 19's `Actions: none`. Earlier tasks are unchanged since entry 54.

## Were the planned tests and documents made?
Yes for task 19.4: the updated `default-moved: the default branch moved while the merge was built` test in `tests/govkit/complete-merge.test.mjs` matches the testing standard and passes in both the task 19 proof and the full project check. All other tests and documents are unchanged since entry 54.

## Is each scenario shown by evidence?
unchanged since entry 54

## What could be improved
none

## Findings
none

---

entry: 58
kind: owner-answer
record: plan-ledger
plan: delivery-check-coordination
action: planning
route: corrected
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: 1
base: dce3d66b8
summary: the owner's words on the route corrected, which needed none

## Rounds answered
- none: the route needed no owner, so no round is answered

---

entry: 59
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 059008a7a
summary: Process-reference red baseline (continuity receipt; original observation in entry 16, now passing in mechanical check 0004-31d7b6d8)
task: 2
outcome: done
worker: this session · continuity

## Done
Continuity receipt on 059008a7a for task 2 (original red-baseline/checkpoint work recorded in entry 16, untouched since).

## Proof observed
Original observation recorded in entry 16; all 1,183 tests and all task proofs subsequently passed in mechanical check run 0004-31d7b6d8 and were verified by fresh delivery review entry 57. passed

## Differs from the task
Continuity receipt only (per owner approval of Option 1); original observation in entry 16 remains the proof of record.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 60
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 059008a7a
summary: Current-result red baseline (continuity receipt; original observation in entry 21, now passing in mechanical check 0004-31d7b6d8)
task: 3
outcome: done
worker: this session · continuity

## Done
Continuity receipt on 059008a7a for task 3 (original red-baseline/checkpoint work recorded in entry 21, untouched since).

## Proof observed
Original observation recorded in entry 21; all 1,183 tests and all task proofs subsequently passed in mechanical check run 0004-31d7b6d8 and were verified by fresh delivery review entry 57. passed

## Differs from the task
Continuity receipt only (per owner approval of Option 1); original observation in entry 21 remains the proof of record.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 61
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 059008a7a
summary: Review-admission red baseline (continuity receipt; original observation in entry 17, now passing in mechanical check 0004-31d7b6d8)
task: 4
outcome: done
worker: this session · continuity

## Done
Continuity receipt on 059008a7a for task 4 (original red-baseline/checkpoint work recorded in entry 17, untouched since).

## Proof observed
Original observation recorded in entry 17; all 1,183 tests and all task proofs subsequently passed in mechanical check run 0004-31d7b6d8 and were verified by fresh delivery review entry 57. passed

## Differs from the task
Continuity receipt only (per owner approval of Option 1); original observation in entry 17 remains the proof of record.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 62
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 059008a7a
summary: Hold-continuity red baseline (continuity receipt; original observation in entry 22, now passing in mechanical check 0004-31d7b6d8)
task: 5
outcome: done
worker: this session · continuity

## Done
Continuity receipt on 059008a7a for task 5 (original red-baseline/checkpoint work recorded in entry 22, untouched since).

## Proof observed
Original observation recorded in entry 22; all 1,183 tests and all task proofs subsequently passed in mechanical check run 0004-31d7b6d8 and were verified by fresh delivery review entry 57. passed

## Differs from the task
Continuity receipt only (per owner approval of Option 1); original observation in entry 22 remains the proof of record.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 63
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 059008a7a
summary: Merge-coverage red baseline (continuity receipt; original observation in entry 23, now passing in mechanical check 0004-31d7b6d8)
task: 6
outcome: done
worker: this session · continuity

## Done
Continuity receipt on 059008a7a for task 6 (original red-baseline/checkpoint work recorded in entry 23, untouched since).

## Proof observed
Original observation recorded in entry 23; all 1,183 tests and all task proofs subsequently passed in mechanical check run 0004-31d7b6d8 and were verified by fresh delivery review entry 57. passed

## Differs from the task
Continuity receipt only (per owner approval of Option 1); original observation in entry 23 remains the proof of record.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 64
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 059008a7a
summary: Check-wake and deferred-cleanup red baseline (continuity receipt; original observation in entry 18, now passing in mechanical check 0004-31d7b6d8)
task: 7
outcome: done
worker: this session · continuity

## Done
Continuity receipt on 059008a7a for task 7 (original red-baseline/checkpoint work recorded in entry 18, untouched since).

## Proof observed
Original observation recorded in entry 18; all 1,183 tests and all task proofs subsequently passed in mechanical check run 0004-31d7b6d8 and were verified by fresh delivery review entry 57. passed

## Differs from the task
Continuity receipt only (per owner approval of Option 1); original observation in entry 18 remains the proof of record.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 65
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 059008a7a
summary: Timing-recovery red baseline (continuity receipt; original observation in entry 19, now passing in mechanical check 0004-31d7b6d8)
task: 10
outcome: done
worker: this session · continuity

## Done
Continuity receipt on 059008a7a for task 10 (original red-baseline/checkpoint work recorded in entry 19, untouched since).

## Proof observed
Original observation recorded in entry 19; all 1,183 tests and all task proofs subsequently passed in mechanical check run 0004-31d7b6d8 and were verified by fresh delivery review entry 57. passed

## Differs from the task
Continuity receipt only (per owner approval of Option 1); original observation in entry 19 remains the proof of record.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 66
kind: evidence
record: plan-ledger
plan: delivery-check-coordination
action: execute
route: delivered
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: 059008a7a
summary: Local test-only checkpoint commit e82bc6579 (continuity receipt; original observation in entry 26, verified in delivery review entry 50 and 57)
task: 11
outcome: done
worker: this session · continuity

## Done
Continuity receipt on 059008a7a for task 11 (original red-baseline/checkpoint work recorded in entry 26, untouched since).

## Proof observed
Original observation recorded in entry 26; all 1,183 tests and all task proofs subsequently passed in mechanical check run 0004-31d7b6d8 and were verified by fresh delivery review entry 57. passed

## Differs from the task
Continuity receipt only (per owner approval of Option 1); original observation in entry 26 remains the proof of record.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 67
kind: delivery-review
record: plan-ledger
plan: delivery-check-coordination
action: delivery-review
route: passed
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: none needed
base: f544bb039
summary: Passed: continuity evidence entries filed on the ledger (0 code lines changed since independent delivery review entry 57) and mechanical check 0005-3706a935 passed
reviewer: same context · model unknown


## What was corrected
Filed continuity evidence entries on `plans/delivery-check-coordination/ledger.md` for red-baseline/checkpoint tasks 2, 3, 4, 5, 6, 7, 10, and 11 (per owner approval of Option 1) so `main`'s stale-evidence gate accepts them. Zero code lines changed since independent delivery review entry 57 (`ad8e9b928`).

## Checked against
Independent delivery review entry 57 (`ad8e9b928`, zero findings), commit `f544bb039` (ledger-only), and mechanical check run `0005-3706a935` (`state: "passed"`).

## Findings
none

---

entry: 68
kind: completion
record: plan-ledger
plan: delivery-check-coordination
action: completion
route: accepted
date: 2026-12-14
session: 6fbd2b90-8523-4586-9329-f04b3040259d
authority: Yes
base: ee07c8acf
summary: accepted: Run the mechanical check once for unchanged relevant inputs, and choose or launch a fresh reviewer only when its packet can include the completed curr
outcome: accepted

## Scenarios
- delivery-check-coordination · Tasks are sliced for cheap execution with clear edit boundaries · Code and direct test paired by default: confirmed by proof · accepted on the proof: Observe one run of node --test --test-name-pattern="coordination: (write scope|exact attribution)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves planning R16 (Allowed edit files separated from read files and A worker weakens a check), execution R7 (serial loop write boundary), and review R4 (The mechanical check).
- delivery-check-coordination · Tasks are sliced for cheap execution with clear edit boundaries · Allowed edit files separated from read files: confirmed by proof · accepted on the proof: Observe one run of node --test --test-name-pattern="coordination: (write scope|exact attribution)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves planning R16 (Allowed edit files separated from read files and A worker weakens a check), execution R7 (serial loop write boundary), and review R4 (The mechanical check).
- delivery-check-coordination · Tasks are sliced for cheap execution with clear edit boundaries · Eligibility for cheap mechanical execution stated: confirmed by proof · accepted on the proof: Observe one run of node --test --test-name-pattern="coordination: (write scope|exact attribution)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves planning R16 (Allowed edit files separated from read files and A worker weakens a check), execution R7 (serial loop write boundary), and review R4 (The mechanical check).
- delivery-check-coordination · Tasks are sliced for cheap execution with clear edit boundaries · A worker weakens a check: confirmed by proof · accepted on the proof: Observe one run of node --test --test-name-pattern="coordination: (write scope|exact attribution)" tests/govkit/plan.test.mjs tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/deliver.test.mjs on unchanged runtime, bounded to 120 seconds. Require at least one case selected per named file, the intended failure for the regression, any unchanged controls as specified, and no setup error. Record the actual result; do not rerun. The green command belongs only to the paired runtime task. Serves planning R16 (Allowed edit files separated from read files and A worker weakens a check), execution R7 (serial loop write boundary), and review R4 (The mechanical check).

## Waived
none

## Follow-ups raised
- `show-all-failing-test-names-in-the-mecha-20261214` (review) · open
- `on-retry-move-up-a-profile-tier-instead-20261214` (model-selection) · open
- `count-one-findings-round-per-routed-retu-20261214` (review) · open
- `check-lock-mjs-s-treestate-and-stopowned-20261214` (sessions) · open
- `the-normal-delivery-review-start-should-20261214` (sessions) · open
- `the-background-capable-path-treats-a-ter-20261214` (new capability) · open
- `the-sentence-that-says-a-check-is-reused-20261214` (new capability) · open
- `the-check-s-background-launcher-writes-o-20261214` (new capability) · open

## Not accepted
none

## Integrated
- Merged: ee07c8acf (change/delivery-check-coordination) into main
- planning: changed R16 · Tasks are sliced for cheap execution with clear edit boundaries
- Items delivered: delivery-check-coordination

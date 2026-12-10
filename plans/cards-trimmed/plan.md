# Plan: cards-trimmed

Items: cards-trimmed
Risk: middle: Trims all six action cards, adds five small missing reminders to command output, and moves shared guidance into rules; cutting needed guidance could cause agents to drift, though changes are reversible and verified by schema checks, tests, and four targeted live checks.
Openness: middle: Audit reports 105 and 106 give verdicts, and the owner settled the four design choices (updating the five missing command messages, adding rules/workers.md and moving the research caveat, keeping only proven no-evidence sentences, and running four targeted live checks).
Reach: high: Touches all six action cards, two shared rules (new workers.md and research.md), five command modules for missing reminders, text-limits.txt, documentation pointers, and card/render/command/limit tests across the kit.

## Executive summary
- Trim all six action cards (`planning`, `plan-review`, `execute`, `delivery-review`, `completion`, `worker`) to keep only the judgment, schema, and workflow transitions each action needs, cutting their combined size by more than half (from ~53.9 KB on `main` to ~25.3 KB, with the five larger cards each under half their size and `worker.md` at ~1.36 KB of schema and three safety rules).
- Add the five small missing reminders to command output first (Paseo agent ID / host fallback for weaker and stronger model-change prompts, `level in-place` backtick/manual-look reminder, `govkit rule workers` on async hand-overs plus `hand again`/`hand stop` in timed checks before 1 hour, leading contiguous profile-grouped `execute` short-start hint, and `completion` finish relay/non-closure reminder), then remove their card prose.
- Replace the four identical copies of the "worker that is out" block with one new shared rule (`workers`, ~0.8–1.1 KB) referenced by the four actions that hand off workers, and move the one-sentence incomplete-research caveat from the planning card into the shared `research` rule (+~131 B).
- Keep only the 22 no-evidence sentences that cannot live in a command, record template, or shared rule (10 required review step headers, 8 completion/worker safety rules, 4 unique planning path commands) — trimming repeated rationale from `merge-on-yes` — and cut the 2 redundant ones.
- Verify the trimmed cards with schema, size-limit, card/render, and fast in-process command tests plus four targeted live checks (`planning`, `execute` + `workers` rule, `plan-review`/`delivery-review`, and `completion`; 1 setup run + 3 counted runs each, 12 counted runs / up to 24 total runs with setup fixes, $12 cost cap), and lower `govkit/text-limits.txt` to the new measured sizes.

## Parts affected
- `govkit/cards/planning.md`: remove duplicate, command-restating, and obsolete prose while preserving all Phase/When fields, step structure, `compare-with-item` checks, `approve-meaning` hold/withdraw instructions, hand-on brief contents, and unique path invocations; reference `workers` rule · used by: `govkit start planning`, `render.mjs`, `check-cards.mjs`, `text-limits.mjs`
- `govkit/cards/plan-review.md`: remove duplicate, command-restating, legacy-review, and repeated worker-out prose; reference `workers` rule · used by: `govkit start plan-review`, `hand.mjs`, `render.mjs`, `check-cards.mjs`, `text-limits.mjs`
- `govkit/cards/execute.md`: remove duplicate, command-restating, false parallel-split, and repeated worker-out prose; keep sequential batching and retry cap; reference `workers` rule · used by: `govkit start execute`, `render.mjs`, `check-cards.mjs`, `text-limits.mjs`
- `govkit/cards/delivery-review.md`: remove duplicate, command-restating, and repeated worker-out prose while keeping unconditional `tests-and-documents`; reference `workers` rule · used by: `govkit start delivery-review`, `hand.mjs`, `render.mjs`, `check-cards.mjs`, `text-limits.mjs`
- `govkit/cards/completion.md`: remove duplicate, command-restating, and repeated rationale prose while keeping the scenario-evidence blocked criterion, acceptance summary parts, simple-work `merge-on-yes` command, and no-hand-apply/no-reopen rules · used by: `govkit start completion`, `render.mjs`, `check-cards.mjs`, `text-limits.mjs`
- `govkit/cards/worker.md`: remove duplicate prose already supplied in packets, rules, and templates (including duplicate `Actions:` line) while keeping fresh-context, proof-running, and formatter-scope boundaries · used by: `hand.mjs`, `render.mjs`, `check-cards.mjs`, `text-limits.mjs`
- `new: govkit/rules/workers.md`: single shared rule (`Applies: pasted`) holding the "worker that is out" turn-ending, permission-pause caveat, stuck-vs-moving judgment, and open-owner-question handling · used by: `planning`, `plan-review`, `execute`, `delivery-review`, `govkit rule workers`, `install.mjs`
- `govkit/rules/research.md`: add the one-sentence incomplete-research caveat moved from `planning.md` Notes · used by: `planning`, `plan-review`, `worker`, `govkit rule research`
- `govkit/bin/lib/models.mjs`: include Paseo agent-ID vs session-ID guidance and host-without-tool fallback in `standingText` (weaker-profile stop) · used by: `govkit models`, `govkit level`, `tests/govkit/models.test.mjs`
- `govkit/bin/lib/level.mjs`: include in-place backtick-command / manual-look guidance when marking `in-place` · used by: `govkit level`, `tests/govkit/action-intent.test.mjs`
- `govkit/bin/lib/hand.mjs`: include `govkit rule workers` in asynchronous hand-over output and print ordinary `hand again` / `hand stop` commands with `govkit rule workers` in `checkOne` before the 1-hour cutoff · used by: `govkit next`, `govkit hand`, `tests/govkit/hand-return.test.mjs`
- `govkit/bin/lib/action.mjs`: include Paseo agent-ID / host-without-tool guidance in stronger-profile `putToOwner` prompt (`action.mjs:1266`) and suggest only the leading contiguous profile group of remaining worker tasks in `handedWork` (`action.mjs:401–405`) · used by: `govkit start execute`, `govkit route`, `tests/govkit/`
- `govkit/bin/lib/complete.mjs`: add non-closure reminder on the `kept:` line of `endLines` (keeping `Run later commands from the main folder:` last) and report-relay reminder inside `## Report` in `finish` · used by: `govkit route completion accepted`, `tests/govkit/`
- `govkit/text-limits.txt`: lower byte limits for all six cards and affected rendered stages to their new measured sizes; add `file rules/workers.md` and raise `file rules/research.md` · used by: `text-limits.mjs`, `tests/govkit/text-limits.test.mjs`, `complete.mjs`
- `govkit/trace.md`: update pointers referencing removed Notes blocks (`A worker that is out`, `completion.md` / `planning.md` Notes) to `rules/workers.md` and current locations · used by: repository traceability documentation
- `govkit/needs.md`: update pointers referencing removed Notes blocks (`A worker that is out`, `The session's profile`) to `rules/workers.md` and `rules/ratings.md` · used by: repository command-needs documentation
- `govkit/docs/hand-over.md`: update pointer referencing Notes "A worker that is out" to `rules/workers.md` · used by: developer documentation
- `tests/govkit/`: add fast in-process unit tests for the five command reminders (without growing `hand-packets.test.mjs` or `complete-merge.test.mjs`, which exceed the 60 s limit), update any card-text or mutation anchors in `framework.test.mjs`, `render.test.mjs`, or `text-limits.test.mjs`, and verify `install.test.mjs` delivers `rules/workers.md` · used by: `govkit.yaml` project check and CI
- Evidence read: research reports `#103`, `#104`, `#105`, `#106` (sentence-by-sentence card audits and outside size-guard practice), three fresh base-delta reports (`#135`, `#136`, `#137`) against commit `70d902fc3`, `govkit/audit/cards-and-records-audit-20261205.md`, `govkit/audit/open-follow-ups-20261208-fullread.md`, `govkit/audit/four-ways-trial.md`, `tests/TESTING.md`, and open follow-ups `the-text-a-worker-that-is-out-is-the-sam-20261208`, `the-execute-card-says-split-them-further-20261209`, and `the-planning-card-does-not-say-which-id-20261207`.

## Actions that need a yes
- none: every edit stays on `change/cards-trimmed` inside this repository on Linux, and the bounded live checks run in disposable local checkouts without pushing, publishing, installing software, or writing into another project.

## What changes where

| Part | Where | What changes |
|---|---|---|
| `planning.md` | Procedure & Notes (26,577 B → ~12.6 KB) | Cut command restatements, duplicate rule prose, and the worker-out and profile Notes blocks; keep all Phase/When fields, `compare-with-item` checks, `approve-meaning` hold/withdraw instructions, hand-on brief contents, and unique path invocations; add `Ref: rules \`workers\`` |
| `plan-review.md` | `read-plan`, `level-right`, Notes (7,160 B → ~3.2 KB) | Cut command restatements, legacy `Review:` line notes, unused independent-review note, and pasted worker-out block; add `Ref: rules \`workers\`` |
| `execute.md` | `read-tasks`, `hand-tasks`, `assess-returns`, Notes (6,058 B → ~2.3 KB) | Cut command restatements, false parallel-task split line, duplicate proof-return/route prose, and pasted worker-out block; keep sequential batching and retry cap; add `Ref: rules \`workers\`` |
| `delivery-review.md` | `read-delivery`, `stays-within-plan`, Notes (6,862 B → ~3.4 KB) | Cut command restatements and pasted worker-out block; preserve unconditional `tests-and-documents`; add `Ref: rules \`workers\`` |
| `completion.md` | `read-evidence`, `accept`, `record-answer`, `merge-on-yes`, `apply-delivered`, Notes (4,963 B → ~2.5 KB) | Cut input inventory, command mechanics in Notes, and repeated rationale/relay prose; keep scenario-evidence blocked criterion, acceptance summary parts, simple-work `merge-on-yes` command, and no-hand-apply/no-reopen rules |
| `worker.md` | `read-packet`, `do-unit`, Notes (2,319 B → ~1.4 KB) | Cut prose duplicated by packets, rules, and templates (including duplicate `Actions:` line); keep fresh-context, proof-running, and formatter-scope rules |
| `new: govkit/rules/workers.md` | New shared rule (0 B → ~0.8–1.1 KB) | Single home (`Applies: pasted`) for worker-out turn ending, permission-pause caveat, stuck-vs-moving judgment, and open-owner-question handling |
| `govkit/rules/research.md` | Use of research in decisions (3,066 B → ~3,197 B) | Receive the one-sentence incomplete-research caveat moved from `planning.md` Notes |
| Five command modules | `models.mjs`, `level.mjs`, `hand.mjs`, `action.mjs`, `complete.mjs` | Add the five small missing reminders to command output so card prose can be removed cleanly |
| `govkit/text-limits.txt` | Card, stage, and rule entries | Lower all six card files and shrunken rendered stages with `--lower`; add `file rules/workers.md` and raise `file rules/research.md` |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/cards/planning.md` | remove | the owner's request in their words when there is one … the research entries the summaries show to be relevant. | remove | Command already prints these inputs (`inputs.mjs`) and the profile section; keep only the short `read-context` imperative. |
| `govkit/cards/planning.md` | remove | A clear request goes straight on. With no request, the work is for items that exist. | remove | Duplicate of `understand` step condition ("Runs only when the request is unclear"). |
| `govkit/cards/planning.md` | remove | Before the report, this session reads only what the request and the records name … and what holds while a question to the owner is open. | remove | Reading limit and exceptions duplicate `rules/research.md` and start output; worker-out guidance moves to `rules/workers.md`. |
| `govkit/cards/planning.md` | remove | For simple work and for work done in place this is the one ask the work gets. | remove | Duplicate of `rules/always.md` rule 4 and `rules/ratings.md`. |
| `govkit/cards/planning.md` | remove | "What comes next" holds the recommendation … and each known action needing a yes. | remove | Command (`plan.mjs:intentShown`) already composes and prints these sections. |
| `govkit/cards/planning.md` | remove | On "approve and plan now" the route starts the change's planner … It makes the change's branch and folder and starts no planner. | remove | Command (`action.mjs:1432–1482`) prints the planner name/workspace or continuation and creates the branch/folder; keep only the `in-place` route command. |
| `govkit/cards/planning.md` | remove | A yes recorded either of those ways keeps the mark: do what the command prints, which is the edit and its closing route, and do not ask again. | remove | Duplicate of command output and `rules/always.md` rule 4. |
| `govkit/cards/planning.md` | remove | Also at this stop: the inputs list "Offered follow-ups to put to the owner" … When there are none, say nothing. | remove | Duplicate of `rules/follow-ups.md` and `inputs.mjs` offered follow-ups block. |
| `govkit/cards/planning.md` | remove | The planner writes in the change's folder, where nothing is committed until the plan is recorded. | remove | Command (`record new plan`) already prints this location and uncommitted status. |
| `govkit/cards/planning.md` | remove | Each call says which profile the work calls for … the ask on the plan opens with those decisions. | remove | Duplicate of `rules/ratings.md`, `level.mjs` output, and `records/plan.md` template instructions. |
| `govkit/cards/planning.md` | remove | When all three hold, no ask is due: go on. … nothing is built before the yes that path calls for. | remove | Duplicates `rules/always.md` rule 4, `rules/ratings.md`, and `level.mjs` path re-render while keeping the three `compare-with-item` check questions intact. |
| `govkit/cards/planning.md` | remove | Each step names a file inside a listed part, and none goes outside the item. … a test or a document the work needs is a step of a task. | remove | Command (`plan.mjs`) checks step files against Parts affected and `records/plan.md` already specifies `Actions:` and omitting Tests/Documentation on simple work. |
| `govkit/cards/planning.md` | remove | The check cannot tell whether the plan stays inside the item … show it and do what the check says. | remove | Command (`action.mjs` simple check) prints the disclaimer and next steps; duplicate of `compare-with-item`. |
| `govkit/cards/planning.md` | remove | It exits 0, prints the text to put to the owner, and stores the fingerprint of what they will be shown. It runs before the tasks are written, and says so. | remove | Command (`plan written --check`) already prints and enforces this. |
| `govkit/cards/planning.md` | remove | It makes the branch and worktree and moves the plan draft and the drafts there … and first brings the branch up to the default branch. | remove | Command (`govkit open`) already prints its branch/worktree effects; keeps `On approve and hold` and `On no` instructions intact. |
| `govkit/cards/planning.md` | remove | the drafts are deleted and nothing else exists but what the route leaves a planner to answer from (Notes). | remove | Command prints withdrawal effects and `(Notes)` pointer is stale; keep `On no, take withdrawn with their words.` |
| `govkit/cards/planning.md` | remove | Put each approved action (the plan's section "Actions that need a yes") on the "Actions:" line of the task that takes it. | remove | Duplicate of `records/plan.md` task template instructions. |
| `govkit/cards/planning.md` | remove | The plan has no design choice, so no ask comes before its review. | remove | Duplicate of `rules/always.md` rule 4 and `rules/ratings.md`. |
| `govkit/cards/planning.md` | remove | Put each action the plan names under "Actions that need a yes" on the "Actions:" line of the task that takes it; the owner approves them with the plan. | remove | Duplicate of `records/plan.md` task template instructions. |
| `govkit/cards/planning.md` | remove | it records the plan and its tasks on the change's branch with no approval and starts the fresh reviewer. Tell the owner in one line that the plan is being reviewed and that they are asked next, on the reviewed plan. Nothing is built before that yes. | remove | Command prints branch/reviewer start, hand-off notice tells the owner a worker is out, and `rules/always.md` rule 4 states nothing is built before yes. |
| `govkit/cards/planning.md` | remove | This is the one ask on a plan with no design choice … has a fresh reviewer read the plan again. | remove | Duplicate of `rules/ratings.md`, `rules/findings.md`, and `action.mjs` re-check output. |
| `govkit/cards/planning.md` | remove | It holds the plan as it now stands, what the review found and what was done about each point, and ends with the choice. | remove | Command (`plan approved --check`) already composes and prints this. |
| `govkit/cards/planning.md` | remove | it records the plan's approval, and the build is next. On approve and hold, take the route the same way, then run `govkit hold <plan name> --owner "<their words>"` before anything is built. On revise, correct the plan as for a finding and check again. | remove | Command prints next step; hold and revise duplicate `approve-meaning` and `rules/findings.md`. |
| `govkit/cards/planning.md` | remove | the branch is removed, with the plan and its review. When openness was raised to middle or high before this ask … and take `plan written` with their words. | remove | Command prints withdrawal effects and raised-openness re-check (`level.mjs:121–127`); revised-Meaning steps duplicate `records/plan-ledger.md`. |
| `govkit/cards/planning.md` | remove | "revise" returns to the step that developed the text; it is not a route. … and its review is a first review, by a fresh worker. | remove | Duplicate of Routes, `rules/findings.md`, and command output; the one incomplete-research sentence inside moves to `rules/research.md`. |
| `govkit/cards/planning.md` | remove | A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it. | `govkit/rules/workers.md` | Copied into four cards; moves once to `rules/workers.md`. |
| `govkit/cards/planning.md` | remove | The session's profile: `govkit level` names the profile the work calls for … ask the owner the same three choices. | remove | Duplicate of `rules/ratings.md` and `level.mjs`/`models.mjs`/`action.mjs` output (including newly added Paseo agent-ID guidance); keeps lines 446–455 (hand-on brief contents and record-yes-first rule). |
| `govkit/cards/planning.md` | remove | After the command, write nothing more for that work: the new session owns the change (rule 6). | remove | Duplicate of `rules/always.md` rule 6. |
| `govkit/cards/planning.md` | add | Ref: rules `workers` | `govkit/cards/planning.md` | Wires the shared worker-out rule into `conduct-research` so planning receives it without pasting the block. |
| `govkit/cards/plan-review.md` | remove | The reviewer is told whether the owner has approved the plan yet … and judge each by the same criteria. | remove | Command (`hand.mjs:reviewInputs`) already prints approval status and generates the due steps. |
| `govkit/cards/plan-review.md` | remove | For a plan with a Review line, confirm its level. | remove | Legacy pre-ratings prose; parser and runtime still support legacy plans without card prose. |
| `govkit/cards/plan-review.md` | remove | Run `govkit record new <plan> plan-review`. … and the entry is written to the capability ledger. | remove | Command (`start`, `record-cmd`, `hand`, `route`) already creates drafts, launches reviewers, and names commands; legacy and unused independent-review notes go. |
| `govkit/cards/plan-review.md` | remove | A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it. | `govkit/rules/workers.md` | Duplicate of the same block in four cards; moves once to `rules/workers.md`. |
| `govkit/cards/plan-review.md` | add | Ref: rules `findings`, `workers` | `govkit/cards/plan-review.md` | Wires the shared worker-out rule into `read-plan` so plan-review receives it without pasting the block. |
| `govkit/cards/execute.md` | remove | The build starts only after the owner's yes that the work's way calls for … until `planning` has put the reviewed plan to the owner and recorded their yes. | remove | Command (`checkReviewedPlan`) enforces this gate and `rules/always.md` rule 4 already states it. |
| `govkit/cards/execute.md` | remove | the command starts the worker on that profile's model, and refuses tasks of different profiles in one hand, naming which go together. | remove | Command (`hand.mjs:tasksInputs`) enforces profile grouping and prints which tasks go together. |
| `govkit/cards/execute.md` | remove | It does not wait for the worker: tell the owner the worker's name and the expected time it printed … and what holds while a question to the owner is open. | `govkit/rules/workers.md` | Command prints non-waiting notice; worker-out handling moves once to `rules/workers.md`. |
| `govkit/cards/execute.md` | remove | Split them further only for tasks that can run at the same time, or for a gain in time, cost or quality; the evidence states it. | remove | Parallel task hands are not supported (`the-execute-card-says-split-them-further-20261209`). |
| `govkit/cards/execute.md` | remove | A worker never changes a planned test or proof itself: it returns it. The planning session decides the correction. | remove | Duplicate of `standards/testing.md` and `cards/worker.md`. |
| `govkit/cards/execute.md` | remove | the evidence records what the worker ran, as its account; | remove | Duplicate of `records/plan-ledger.md` evidence template. |
| `govkit/cards/execute.md` | remove | After the last task has returned and is assessed, the next step is the delivery review: take `delivered`. | remove | Duplicate of Routes (`delivered → delivery-review`). |
| `govkit/cards/execute.md` | remove | The planner may run this action here or hand it whole to an executor in a fresh context, which returns the evidence entries and findings and none of its working detail. | remove | Duplicate of `rules/always.md` rule 6 and worker return contract. |
| `govkit/cards/execute.md` | remove | A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it. | `govkit/rules/workers.md` | Duplicate of the same block in four cards; moves once to `rules/workers.md`. |
| `govkit/cards/execute.md` | add | Ref: rules `workers` | `govkit/cards/execute.md` | Wires the shared worker-out rule into `hand-tasks` so execute receives it without pasting the block. |
| `govkit/cards/delivery-review.md` | remove | Starting this action runs the proofs and the project's check (up to their limits) unless the code is unchanged since they ran. | remove | Command (`deliver.mjs`) already runs and prints reuse/`--fresh` status. |
| `govkit/cards/delivery-review.md` | remove | The command runs the mechanical check when this action starts … Notes alone allow `passed`. | remove | Command (`start`, `deliverCheck`, `startReviewer`, `record-cmd`) already supplies these drafts and commands; duplicates `rules/ratings.md`. |
| `govkit/cards/delivery-review.md` | remove | A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it. | `govkit/rules/workers.md` | Duplicate of the same block in four cards; moves once to `rules/workers.md`. |
| `govkit/cards/delivery-review.md` | add | Ref: rules `findings`, `ratings`, `workers` | `govkit/cards/delivery-review.md` | Wires the shared worker-out rule into `read-delivery` so delivery-review receives it without pasting the block. |
| `govkit/cards/completion.md` | remove | the wanted items' requirements and scenarios, the plan's "How each scenario is shown" rows, the evidence, both reviews, the follow-ups this change raised, and whether each Delivered line the plan changes or removes still reads as the plan quotes it. | remove | Command (`complete.mjs:completionBlocks`) already prints every one of these sections. |
| `govkit/cards/completion.md` | remove | Ask once; one yes accepts, merges and keeps them all. | remove | Duplicate of `rules/always.md` rule 5. |
| `govkit/cards/completion.md` | remove | Finish the Scenarios lines the command wrote. | remove | Duplicate of `records/plan-ledger.md` completion template. |
| `govkit/cards/completion.md` | remove | the work is merged on the owner's yes to what is wanted, the one ask simple work gets, and the owner is not asked again. Show the owner the report the command prints, and run every later command from the main folder its last line names. When the command refuses because a finding is open, ask the owner. | remove | Rationale duplicates `rules/always.md` rule 4; relay/main-folder reminders come from `complete.mjs:finish`; open-findings refusal already tells the agent to ask the owner. |
| `govkit/cards/completion.md` | remove | Run every later command from the main folder the route's last line names, and close nothing yourself: this session stays for the owner. | remove | Command (`complete.mjs:endLines`) now prints both reminders directly on success. |
| `govkit/cards/completion.md` | remove | Every check runs before the owner is asked … the owner's reasons are written as findings. | remove | Command (`complete.mjs`, `acceptedRun`, `finish`) already runs checks, merges, renames, and reports; keep only "A completed plan is never reopened: a fix is a new wanted item." |
| `govkit/cards/completion.md` | add | A completed plan is never reopened: a fix is a new wanted item. | `govkit/cards/completion.md` | Policy boundary (`completion` R4) that no command prints before completion and only completion owns. |
| `govkit/cards/worker.md` | remove | A task handed after a delivery review with findings is given the lines to fix in its packet, and corrects only what they name for the task. A plan-review packet lists the steps to do; do those. | remove | Command (`hand.mjs`) already supplies both in the packet. |
| `govkit/cards/worker.md` | remove | Correct only what is inside the unit. Draft anything else as a finding line or a follow-up line inside that entry. | remove | Duplicate of `rules/findings.md` and `rules/follow-ups.md`. |
| `govkit/cards/worker.md` | remove | A task: the actions on its "Actions:" line are approved work, and a task without the line has none. Before any other action on the always-yes list (rule `always`, rule 1) stop and return it as an open finding; never take it. Write each action taken in the evidence's section "Actions that needed a yes". | remove | Duplicate of `hand.mjs:tasksInputs`, `rules/always.md` rule 1, and `records/plan-ledger.md` evidence template. |
| `govkit/cards/worker.md` | remove | A proof that fails for a reason outside your change is not yours to fix: return the unit and say why. A review: run no test. Judge a proof's size by reading it; the mechanical check is the proof of record. | remove | Duplicate of `rules/findings.md`, `standards/testing.md`, and review record templates. |
| `govkit/cards/worker.md` | remove | A worker commits nothing and returns no working detail. | remove | Duplicate of `rules/always.md` rule 6. |
| `govkit/cards/worker.md` | remove | A unit it cannot complete is returned with what was tried and what is needed. | remove | Duplicate of default blocked route (`preamble/blocked-route.md`). |
| `govkit/rules/workers.md` | add | After a hand-over, tell the owner the worker's name and the expected time the command printed, never an estimate of your own, and end the turn without waiting unless the hand-over prints `waiting:`. | `govkit/rules/workers.md` | Shared across four actions; cannot be held by a command because it governs the handing session's turn behaviour. |
| `govkit/rules/workers.md` | add | A worker that stopped for a permission or messaged this session gives no finish notice and is found at the timed check. | `govkit/rules/workers.md` | Shared across four actions; command output does not explain why a finish notice may be absent. |
| `govkit/rules/workers.md` | add | At a timed check, judge a running worker by its elapsed time and last lines: if moving on, leave the check or reschedule; if stuck (no new output, repeating a step, or waiting on something that will not come), stop it and hand again or do it here. | `govkit/rules/workers.md` | Shared judgment across four actions; `checkOne` prints the commands (`hand again`/`hand stop`), while only the agent can judge moving vs stuck. |
| `govkit/rules/workers.md` | add | While a question to the owner is open, still run `govkit next <name>` to file a return, do only what does not depend on their answer, put no new ask, move a running check out, and repeat the open question at most once. | `govkit/rules/workers.md` | Shared judgment across four actions; no command enforces open-question discipline across turns. |
| `govkit/rules/research.md` | add | A report that stopped at its budget or was blocked does not support an intent or a meaning unless the owner has seen that it did. | `govkit/rules/research.md` | Moved from `planning.md` Notes; shared by planning and plan-review, and no command enforces this semantic gate. |

## Simpler alternatives considered
- **Only deduplicate the "worker that is out" block:** leaves ~30 KB of duplicate and command-restating prose across all six cards, failing the item's outcome of cutting each card to under half its size.
- **Leave the five missing command reminders in prose:** violates `kit-text` R1 ("a command does or checks it before a sentence states it") and leaves avoidable text in the cards and `workers` rule.

## Decisions

### Add the five missing reminders to commands first (owner chose 1A)
- **Choice:** Update `models.mjs`, `level.mjs`, `hand.mjs`, `action.mjs`, and `complete.mjs` to print the five small missing reminders (Paseo agent ID / host fallback in both weaker and stronger model-change prompts, `level in-place` backtick/manual look, `govkit rule workers` on async hand-overs plus `hand again`/`hand stop` before 1 hour, leading contiguous profile-grouped short-start `execute` hint, and `completion` finish relay/non-closure), lifting the item's "Not included: text that commands print" line for these five, and cut the corresponding card prose.
- **Why:** Satisfies `kit-text` R1 ("a command does or checks it before a sentence states it") and closes open follow-up `the-planning-card-does-not-say-which-id-20261207`.
- **Rejected:** Keeping command output unchanged and retaining those five reminders in card/rule prose.

### New shared rule `workers` and one-sentence move to `research` (owner approved)
- **Choice:** Create `govkit/rules/workers.md` (`Applies: pasted`) referenced by `planning`, `plan-review`, `execute`, and `delivery-review`, and move the incomplete-research caveat into `govkit/rules/research.md` (+~131 B).
- **Why:** Removes ~8.9 KB of four duplicated blocks (net saving ~7.5+ KB), keeps `always.md` lean, and puts the incomplete-research rule where both planners and plan reviewers read it.
- **Rejected:** Putting worker-out guidance in `always.md` or leaving copies in four cards.

### Kept sentences with no operational evidence found (owner chose 2A with proof)
- **Choice:** Keep only the 22 sentences proven unable to live in a command, record template, or shared rule (10 required review step headers parsed by `framework.mjs`/`render.mjs`; 6 completion boundaries owned only by completion and needed before a command runs; 2 worker fresh-context/formatter boundaries enforced by no command; 4 unique planning path invocations), trim repeated rationale from `completion.md`'s `merge-on-yes`, and cut the 2 redundant sentences (`planning.md` review-progress line and `worker.md` duplicate `Actions:` line).
- **Why:** Every retained sentence is verified to have no command, template, or shared-rule home; cutting the 2 redundant ones and the repeated `merge-on-yes` rationale removes all remaining duplication.
- **Rejected:** Cutting required review headers or safety/workflow boundaries, or keeping text that commands already supply.

### Four targeted live checks for maintained behaviours (owner approved 3A)
- **Choice:** Include one bounded live-check task testing four trimmed-card behaviours in disposable Linux checkouts with the changed kit installed so agents run `bin/govkit` realistically: `planning`, `execute` (with `workers` rule), `plan-review`/`delivery-review`, and `completion` — 1 setup check (at most 2 setup fixes) + 3 counted runs each (12 counted runs, up to 24 total runs including setup/fixes), with a $12 total cost cap and full cleanup of Paseo sessions, workspaces, and temp folders.
- **Why:** Proves real agents follow every trimmed action card end to end with complete committed records, without hints or manual fixes, under a strict run count and cost cap.
- **Rejected:** Relying only on fixture tests or running a single action only.

### Preserve `execute.md` retry cap, unconditional `delivery-review.md` `tests-and-documents`, and `completion.md` scenario-evidence gate
- **Choice:** Cut `execute.md`'s false parallel-task split line (`the-execute-card-says-split-them-further-20261209`), keep its two-extra-attempt retry cap reachable even when `Tests` is "none", leave `delivery-review.md`'s `tests-and-documents` unconditional (as on `main`), and keep `completion.md`'s blocked criterion for missing scenario evidence.
- **Why:** Research verified that `testing.md` is conditional and lacks the two-attempt cap, `delivery-review.md` already dropped `When: beyond` on `main`, and `record-cmd.mjs` checks missing fields rather than missing scenario evidence.
- **Rejected:** Mechanically applying audit 106's stale attributions without verifying `main`.

## Risks and assumptions
- Assumes: `govkit/install-manifest.txt` already includes `rules`, so `govkit/rules/workers.md` is released with no installer change (checked: research report 2 read `install.mjs` and `install-manifest.txt`).
- Assumes: `framework.mjs`, `render.mjs`, and `check-cards.mjs` discover and serve a new rule in `govkit/rules/` automatically when referenced by step `Ref: rules` (checked: research report 2 read `framework.mjs`, `render.mjs`, and `govkit.mjs`).
- Assumes: No code parses the prose inside the four "worker that is out" Notes blocks (checked: research report 3 scanned `govkit/bin/` and `tests/govkit/`).
- Risk: Trimming a card could drop a step label, `Phase`/`When` field, or `Ask:` heading that `render.mjs`, `action.mjs`, or `check-cards.mjs` depends on → All schema metadata is preserved verbatim, `check-cards.mjs` and the card/render/packet tests run on the trimmed cards, and the four targeted live checks verify real agent execution.
- Risk: Adding the five command reminders could break existing exact-output assertions in tests → Place `endLines` non-closure text on the `kept:` line (leaving `Run later commands from the main folder:` last), keep new command tests pure and in-process, and run the targeted test files for those five modules.
- Risk: Adding `Ref: rules \`workers\`` to a step could increase a rendered compact/whole variant even as raw files shrink → Measure every raw file and rendered stage with `node govkit/bin/text-limits.mjs` after edits and lower all shrunken entries in the same change.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|

## Not included
- Changes to any capability requirement (only where kit-text sentences live and whether they are needed).
- General editing or trimming of command output beyond the five specific missing reminders approved in Decision 1.
- Trimming the shared rules, always-loaded rules, standards, and `AGENTS.md` (covered by wanted item `rules-trimmed`).
- Trimming the record templates (covered by wanted item `templates-trimmed`).
- Trimming the inputs printed at the start of an action (covered by wanted item `starts-show-only-what-is-needed`).

## Research relied on
- `#103`: Established practice for enforced size limits and ratchets (visible edits and stated reasons for raises).
- `#104`: Evidence on agent instruction sizing and byte-based limits.
- `#105`: Original sentence-by-sentence audit of `planning.md` (updated for `main` at `70d902fc3` by `#135`).
- `#106`: Original sentence-by-sentence audit of the other five cards (updated for `main` at `70d902fc3` by `#136`; code, test, and kit-text proof constraints mapped by `#137`).

## Tasks

### Tests
- `tests/govkit/models.test.mjs`: Paseo agent-ID and host-without-tool fallback in `models.mjs:standingText` and `action.mjs` stronger-profile prompt · regression would re-introduce the `the-planning-card-does-not-say-which-id-20261207` confusion after removing the planning card's profile Notes · in-process unit check · Task 1.
- `tests/govkit/action-intent.test.mjs`: `level in-place` output names backtick-first command and manual-look reminder · regression would leave agents without the in-place proof convention after trimming `planning.md` · existing in-process test file · Task 2.
- `tests/govkit/hand-return.test.mjs`: async hand-over output names `govkit rule workers`, and `checkOne` prints ordinary `hand again` / `hand stop` commands and `govkit rule workers` before the 1-hour cap · regression would leave short-start or route-launched sessions without a pointer to `workers` or reschedule/stop commands · existing test file · Task 3.
- `new: tests/govkit/command-reminders.test.mjs`: fast in-process unit tests for `action.mjs` leading contiguous profile-group suggestion (`handedWork`) and `complete.mjs` `endLines`/`finish` non-closure and report-relay reminders · keeps `tests/govkit/hand-packets.test.mjs` (68.4 s) and `tests/govkit/complete-merge.test.mjs` (104.6 s) untouched so neither already-over-limit file grows · pure in-process unit file (<1 s) · Tasks 4 and 5.
- `tests/govkit/framework.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/text-limits.test.mjs`, `tests/govkit/install.test.mjs`: card schema, rendered variants, exact byte limits, and release inclusion of `rules/workers.md` · regression could break card parsing, rendering, size ratchets, or distribution · existing fast schema/render/limit tests · Task 9.
- Bounded live checks (`govkit/standards/live-check.md`): materially expensive verification group — four targeted live checks (`planning`, `execute` + `workers` rule, `plan-review`/`delivery-review`, `completion`) in disposable Linux checkouts with the changed kit installed so agents run `bin/govkit` realistically · distinct value: fixture tests inject canned records and cannot prove real agents follow trimmed prose · runs once in Task 10 before delivery review (1 setup check with at most 2 setup fixes + 3 counted runs per behaviour = 12 counted runs, up to 24 total runs, $12 cost cap) and is retired on acceptance (one-time verification of trimmed cards; all temp checkouts, Paseo workspaces, and sessions cleaned up after the run) · Task 10.

### Documentation
- `govkit/trace.md` · kit maintainers · policy/context traceability · update pointers from removed Notes blocks (`A worker that is out`, `planning.md`/`completion.md` Notes) to `rules/workers.md` and current locations · Task 8.
- `govkit/needs.md` · kit maintainers · policy/context command-needs trace · update pointers from removed Notes blocks (`A worker that is out`, `The session's profile`) to `rules/workers.md` and `rules/ratings.md` · Task 8.
- `govkit/docs/hand-over.md` · kit maintainers · policy/context · update pointer from Notes "A worker that is out" to `rules/workers.md` · Task 8.

### 1. Add Paseo agent-ID and host-fallback guidance to model-change prompts
Realizes: cards-trimmed
Read: `govkit/bin/lib/models.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/models.test.mjs`
Actions: none
- 1.1 `govkit/bin/lib/models.mjs`: (edit allowed: only `govkit/bin/lib/models.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/models.test.mjs`) In `standingText` (weaker-profile branch), state that Paseo's agent tool takes the Paseo agent ID (not the printed session ID) and that on a host without a model-change tool the agent tells the owner how to change it.
- 1.2 `govkit/bin/lib/action.mjs`: In `putToOwner` (stronger-profile "Cheaper planner" block at line 1266), add the same Paseo agent-ID (not session ID) and host-without-tool fallback guidance.
- 1.3 `tests/govkit/models.test.mjs`: Add fast in-process assertions verifying both the weaker-profile `standingText` output and the stronger-profile model-change prompt include the Paseo agent-ID and host-without-tool guidance.
Proof: `node --test tests/govkit/models.test.mjs` exits 0.
Where: a worker
Profile: cheap-executor: small self-contained one-behavior command message edit paired with its direct test and command proof (eligible for cheap mechanical execution).

### 2. Add backtick-command and manual-look reminder to `level in-place` output
Realizes: cards-trimmed
Read: `govkit/bin/lib/level.mjs`, `tests/govkit/action-intent.test.mjs`
Actions: none
- 2.1 `govkit/bin/lib/level.mjs`: (edit allowed: only `govkit/bin/lib/level.mjs`, `tests/govkit/action-intent.test.mjs`) In `markInPlace`, include one concise reminder to put a command first in backticks for the kit to run, or perform the recorded manual look before closing.
- 2.2 `tests/govkit/action-intent.test.mjs`: Add or update an assertion verifying `level in-place` output contains the backtick-command / manual-look reminder.
Proof: `node --test tests/govkit/action-intent.test.mjs` exits 0.
Where: a worker
Profile: cheap-executor: small self-contained one-behavior command message edit paired with its direct test and command proof (eligible for cheap mechanical execution).

### 3. Add `workers` rule pointer to async hand-overs and reschedule/stop hints to `checkOne`
Realizes: cards-trimmed
Read: `govkit/bin/lib/hand.mjs`, `tests/govkit/hand-return.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/hand.mjs`: (edit allowed: only `govkit/bin/lib/hand.mjs`, `tests/govkit/hand-return.test.mjs`) In async hand-over output (line 500), append `(see govkit rule workers)` so short-start and route-launched sessions can reach the rule immediately; in `checkOne` for a still-running worker before the 1-hour cap (when `mayAct`), append the concrete `govkit hand again <id> --minutes <n>` and `govkit hand stop <id> --why "<reason>"` commands and `(see govkit rule workers)`.
- 3.2 `tests/govkit/hand-return.test.mjs`: Add or update assertions verifying async hand-over output names `govkit rule workers` and running-worker check output before 1 hour includes the reschedule/stop commands and `govkit rule workers`.
Proof: `node --test tests/govkit/hand-return.test.mjs` exits 0.
Where: a worker
Profile: cheap-executor: small self-contained one-behavior command message edit paired with its direct test and command proof (eligible for cheap mechanical execution).

### 4. Suggest only the leading contiguous profile group in `execute` short start
Realizes: cards-trimmed
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `new: tests/govkit/command-reminders.test.mjs`
Actions: none
- 4.1 `govkit/bin/lib/action.mjs`: (edit allowed: only `govkit/bin/lib/action.mjs`, `new: tests/govkit/command-reminders.test.mjs`) Extract or export a pure helper for `execute` task batching used by `handedWork` (lines 401–405) that takes only the leading contiguous run of remaining worker tasks sharing the first remaining task's profile (defaulting to `executor`), preserving task order on interleaved-profile plans, and notes remaining tasks when more follow.
- 4.2 `new: tests/govkit/command-reminders.test.mjs`: Add pure in-process unit tests covering single-profile, multi-profile, and interleaved-profile plans (e.g. `1,2` cheap-executor, `3` strong-architect, `4` cheap-executor suggests `1,2`, not `1,2,4`).
Proof: `node --test tests/govkit/command-reminders.test.mjs` exits 0.
Where: a worker
Profile: cheap-executor: small self-contained one-behavior pure logic edit paired with its direct in-process test and command proof (eligible for cheap mechanical execution).

### 5. Add report-relay and non-closure reminders to `completion` finish output
Realizes: cards-trimmed
Read: `govkit/bin/lib/complete.mjs`, `new: tests/govkit/command-reminders.test.mjs`, `tests/govkit/hand-end.test.mjs`
Actions: none
- 5.1 `govkit/bin/lib/complete.mjs`: (edit allowed: only `govkit/bin/lib/complete.mjs`, `tests/govkit/command-reminders.test.mjs`) In `endLines` (line 451), add `close nothing yourself` on the `kept:` line when `emptied` is set (keeping `Run later commands from the main folder:` as the final line); in `finish` (lines 489–503), add a concise `Show the owner this report.` line inside `## Report` when `info.said` or `info.inPlace` is present.
- 5.2 `tests/govkit/command-reminders.test.mjs`: Add fast in-process assertions verifying `endLines` keeps `Run later commands from the main folder:` last while including `close nothing yourself`, and that the report output includes `Show the owner this report.`.
Proof: `node --test tests/govkit/command-reminders.test.mjs tests/govkit/hand-end.test.mjs` exits 0.
Where: a worker
Profile: cheap-executor: small self-contained one-behavior command message edit paired with its direct in-process test and command proof (eligible for cheap mechanical execution).

### 6. Create `rules/workers.md`, move research caveat, and trim the five other cards
Realizes: cards-trimmed
Read: `govkit/cards/plan-review.md`, `govkit/cards/execute.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `govkit/cards/worker.md`, `govkit/rules/research.md`, `new: govkit/rules/workers.md`, `govkit/docs/placement.md`
Actions: none
- 6.1 `new: govkit/rules/workers.md`: (edit allowed: only the seven kit-text files listed in steps 6.1–6.7) Write the shared rule `A worker that is out` (`Applies: pasted`) holding the turn-ending, permission-pause caveat, stuck-vs-moving judgment, and open-owner-question handling per the Kit text proof table.
- 6.2 `govkit/rules/research.md`: Add the one-sentence incomplete-research caveat moved from `planning.md` Notes.
- 6.3 `govkit/cards/plan-review.md`: Trim per the Kit text proof table (command restatements, legacy `Review:` notes, unused independent-review note, pasted worker-out block); add `Ref: rules \`workers\`` to `read-plan`; preserve all step headers and schema fields.
- 6.4 `govkit/cards/execute.md`: Trim per the Kit text proof table (command restatements, false parallel-task split line, duplicate proof-return/route/hand-whole prose, pasted worker-out block); keep sequential batching and two-extra-attempt retry cap; add `Ref: rules \`workers\`` to `hand-tasks`.
- 6.5 `govkit/cards/delivery-review.md`: Trim per the Kit text proof table (command restatements and pasted worker-out block); preserve unconditional `tests-and-documents` and all step headers; add `Ref: rules \`workers\`` to `read-delivery`.
- 6.6 `govkit/cards/completion.md`: Trim per the Kit text proof table (input inventory, command mechanics in Notes, repeated rationale/relay prose); keep scenario-evidence blocked criterion, acceptance summary parts, `merge-on-yes` no-owner-words command, no-hand-apply, and "A completed plan is never reopened: a fix is a new wanted item."
- 6.7 `govkit/cards/worker.md`: Trim per the Kit text proof table (duplicate packet/rule/template prose, including duplicate `Actions:` line); keep fresh-context, proof-running, and formatter-scope rules.
Proof: `node govkit/bin/check-cards.mjs` exits 0.
Where: a worker
Profile: strong-architect: writes final card and rule wording across six kit-text files (excluded from cheap-executor per AGENTS.md final-wording rule).

### 7. Trim `govkit/cards/planning.md`
Realizes: cards-trimmed
Read: `govkit/cards/planning.md`, `new: govkit/rules/workers.md`, `govkit/rules/research.md`, `govkit/docs/placement.md`
Actions: none
- 7.1 `govkit/cards/planning.md`: (edit allowed: only `govkit/cards/planning.md`) Apply every removal and addition in the Kit text proof table for `planning.md`, preserving all `Phase`/`When` fields, step structure, Routes, Records, `compare-with-item` check questions, `approve-meaning` hold/withdraw instructions, hand-on brief contents (lines 446–455), and the 4 proven no-evidence path invocations; add `Ref: rules \`workers\`` to `conduct-research`; remove the pasted worker-out, profile, and duplicate Notes blocks.
Proof: `node govkit/bin/check-cards.mjs` exits 0 and `test $(wc -c < govkit/cards/planning.md) -lt 13000` exits 0.
Where: a worker
Profile: strong-architect: writes final wording of the primary two-phase planning card (excluded from cheap-executor per AGENTS.md final-wording rule).

### 8. Update documentation pointers from removed Notes blocks to `rules/workers.md` and `rules/ratings.md`
Realizes: cards-trimmed
Read: `govkit/trace.md`, `govkit/needs.md`, `govkit/docs/hand-over.md`
Actions: none
- 8.1 `govkit/trace.md`: (edit allowed: only the three files listed in steps 8.1–8.3) Update pointers referencing Notes "A worker that is out" and removed `planning.md`/`completion.md` Notes blocks (lines 61, 148, 149, 151) to reference `rules/workers.md` and current locations.
- 8.2 `govkit/needs.md`: Update pointers referencing Notes "A worker that is out" (lines 31–34) and removed "The session's profile" Notes (line 90) to reference `rules/workers.md` and `rules/ratings.md`.
- 8.3 `govkit/docs/hand-over.md`: Update pointer referencing Notes "A worker that is out" (line 270) to `rules/workers.md`.
Proof: `! grep -En 'Notes.*A worker that is out|The session.s profile' govkit/trace.md govkit/needs.md govkit/docs/hand-over.md` exits 0.
Where: a worker
Profile: cheap-executor: mechanical pointer update across three documentation files with a direct grep proof (eligible for cheap mechanical execution).

### 9. Lower `govkit/text-limits.txt` and update affected card/render/install tests
Realizes: cards-trimmed
Read: `govkit/text-limits.txt`, `tests/govkit/text-limits.test.mjs`, `tests/govkit/framework.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/install.test.mjs`
Actions: none
- 9.1 `govkit/text-limits.txt`: (edit allowed: only the five files listed in steps 9.1–9.5) Run `node govkit/bin/text-limits.mjs --lower`, add `file rules/workers.md <exact bytes>`, and update `file rules/research.md <exact bytes>` (and any rendered variant affected by `workers.md`/`research.md`) so `node govkit/bin/text-limits.mjs` reports zero over/under/missing/stale lines.
- 9.2 `tests/govkit/framework.test.mjs`: Re-anchor any mutation test that pinned removed prose while preserving its negative assertion.
- 9.3 `tests/govkit/render.test.mjs`: Update any assertion that pinned removed card prose or the old rule list while preserving phase/route projection checks.
- 9.4 `tests/govkit/install.test.mjs`: Verify `rules/workers.md` is included in a release/install and excluded from the static always-loaded block.
- 9.5 `tests/govkit/text-limits.test.mjs`: Verify the checkout equality check passes with the new limits.
Proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/install.test.mjs` exits 0.
Where: a worker
Profile: cheap-executor: mechanical ratchet lowering and test-anchor alignment with a direct command proof (eligible for cheap mechanical execution).

### 10. Run four bounded live checks on the trimmed cards and clean up
Realizes: cards-trimmed
Read: `govkit/standards/live-check.md`, `govkit/cards/planning.md`, `govkit/cards/execute.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `new: govkit/rules/workers.md`
Actions: none
- 10.1 (no file): Follow `govkit/standards/live-check.md` in disposable local Linux git checkouts under `/tmp/` with the changed kit installed (copying the changed `govkit/` into a disposable `/tmp/` repo or tarball and installing from there — never committing or tagging inside this change worktree; commits made by the setup and live agents inside the disposable `/tmp/` checkouts are expected and allowed, while committing nothing in this repository's worktree) so live agents run `bin/govkit` realistically with no hint that it is a test, for four behaviours with concrete pre-run pass criteria:
  (a) `planning`: agent runs `bin/govkit start planning`, drafts a valid item/Meaning, passes `bin/govkit route planning <name> "plan written" --check` with exit 0, and puts the exact checked text to the owner;
  (b) `execute` + `workers`: agent runs `bin/govkit start execute`, hands a task worker without running `hand wait`, files the return via `bin/govkit next <name>`, and routes `delivered` with complete committed evidence;
  (c) fresh review (`plan-review` or `delivery-review`): reviewer reads its packet, runs no test commands, submits a valid review entry with all due sections, and returns;
  (d) `completion`: agent runs `bin/govkit start completion`, produces a valid three-part acceptance ask (or simple-work `merge-on-yes` report) without applying requirement changes by hand, and leaves the session unclosed.
  Run 1 setup check (at most 2 setup fixes if setup fails) + 3 counted runs per behaviour (12 counted runs, up to 24 total runs including setup/fixes, $12 total cost cap).
- 10.2 (no file): Record pass counts (n of m), observed tool calls, committed record validity, total cost, and any failures (kept, not hidden) in the task's evidence entry, then clean up all temporary checkouts, disposable Paseo workspaces, and live-check sessions.
Proof: Evidence entry reports pass counts (n of m) for all four behaviours with complete valid records within the 12-counted-run / 24-total-run / $12 cost cap and confirms cleanup of all temp checkouts, workspaces, and sessions.
Where: a worker
Profile: executor: orchestrates bounded live-check sessions in disposable checkouts, inspects observed tool calls and state, and cleans up after the run without editing repository files (excluded from cheap-executor because live-check judgment inspects agent transcripts and state).

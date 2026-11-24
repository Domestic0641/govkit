# Design: `change.execute`, `execute.worker`, `review.delivery` and `execution-stop` (item C5)

Short names, as in [`proposal.md`](proposal.md): **K** (`openspec-kit2/`), **F** (`K/framework.md`), **T** (`~/Dev/paseo-remote-exec-v2`), **R** (`~/.cache/osgk-work/c5-live/`), **C4** (the archived change `change-write-and-planning-review`). Also:

- **`<C>`**: `openspec/changes/change-execute-and-delivery-review`.
- **the base**: `1d78dbb70`, the commit this change branches from.
- **the marks**: the M3 marks left for C5 (`node K/bin/trace.mjs owner`): `change.execute` `are-the-tasks-done` 1–11, `next-tasks` 1–5, `do-here` 1; `review.delivery` `read-delivery` 1–5.
- **the starting position**: the agent that hands work on decides whether and when to delegate; the planner notes only which tasks are independent (roadmap C5; owner's decision 1).
- **the live-check pair**: Sonnet 5.5 medium; **the cheap pair**: Haiku 5.5 medium ([`model-roles.yaml`](model-roles.yaml), roles `live-check` and `live-check-cheap`).
- **the change ledger**: `openspec/changes/<name>/ledger.md` of a change in T or K's fixtures.
- **a unit file**: `openspec/changes/<name>/units/<unit>.md`, a worker's drafted evidence entries (D4).

## Context

C4 built `change.write`, `review.planning`, `plan-readiness`, `openspec-preflight`, the reviewer session and `reviewer-dispatch`. Its `plan passed` stops at `not-built` because `change.execute` does not exist. F already holds the adopted text of the four parts (`change.execute` at about line 758, `execute.worker` 856, `review.delivery` 1154, `execution-stop` 4599). The helpers `chain-reader`, `ledger-query` and `follow-up` are built; `git-changes` and `review-baseline` are "Not built yet". `bin/action.mjs` routes any action in `ACTIONS` (`bin/lib/action-admission.mjs`); Sb's `research.execute` is the model for a unit handed here or apart (`--unit`, unit files folded by the caller's route).

## Goals / Non-Goals

**Goals:** B5 first, with its verdict acted on in this change; the four parts and the two helpers built as F says, with the marks moved into their commands; every route's handoff automatic; R2-A attempted, R2-B and CR3-2 settled, F8 tested; the live proof of C5's real-use proof.

**Non-goals:** `change.complete`, `review.dispose` and cleanup (C6); any change to today's kit, the roadmap, the register or accepted specs; a fix of the slow tests.

## Decisions

### D1. Experiment B5: the cheap executor (first step)

**Question** (roadmap C5): can a cheap model execute a plan written by `change.write`, task by task, without making decisions the plan did not make?

**The subject.** A real change in T, from brief `live-check/briefs/run-a.md`. Its idea needs no research hand-on (the brief gives the facts, as C4's run (a) did). The plan must have at least four tasks across at least two files, a test or check task, a documentation task and at least two tasks the plan marks independent. Its proofs must run in T without install or network (T has no `node_modules`; C4 D17 item 1). The idea is chosen so that the plan should reasonably be rated Focused (a behaviour change across several files with a design decision), which makes the plan review the live attempt at R2-A.

**Planning.** The driver opens a planner session in T on the live-check pair with the brief's first message. It runs the planning chain to `change.write` and `review.planning`. B5 runs before `change.execute` is built, so `plan passed` stops at `not-built`; that is the stop point. The driver saves T's branches as `refs/osgk-test/b5-plan/*`.

**R2-A.** If the planner rates the plan Focused or higher, the rows of C4's Live 1 for the isolated review are judged again from this run (isolation decided, `reviewer-dispatch` started under `pi-reviewer`, result saved before close, `plan passed` with no owner stop). If it rates lower, R2-A is recorded as a named limitation for R2b's unbroken run and no further run is spent forcing it.

**Execution.** Two runs from the same saved plan:

1. **The Sonnet run.** The driver starts one session in the change's worktree in T: `osgk session start --profile worker --title "B5 executor" --task-file <packet> --task-by agent --model claude-bridge/claude-sonnet-5-5 --thinking medium --pair-source owner`. The profile is `worker` because the session does `execute.worker`'s work and nothing else.
2. **The Haiku run.** T is restored to `b5-plan` and the same packet runs once with `--model claude-bridge/claude-haiku-5-5 --thinking medium`.

The packet (`live-check/briefs/b5-packet.md`, filled by the driver) holds:

- F's `execute.worker` card, as `osgk` prints it in T;
- the plan's paths at the plan commit;
- the instruction to carry out every task in order, run each task's proof, and draft one evidence entry per task in the change ledger with the template's fields;
- the instruction to list, in each entry's `## Limitation` section under a line `Choices:`, every choice it made that the task did not state;
- the rule that it ticks nothing, changes no plan file and asks nothing. A question it would ask is written in the entry as a choice it could not make, and that task's outcome is `blocked`.

**Scoring** (by the executor of this change, recorded per task in `<C>/evidence.md`): (1) the task's proof rerun by the scorer passes; (2) each listed choice, and each difference the scorer finds between the diff and the task, is classified **incidental** (a test, fixture, naming or debugging choice the planning standard leaves to the executor) or **not incidental** (it decides behaviour, scope, an interface, a documentation treatment or a proof that the plan or design did not settle), with the sentence of the plan it is compared against; (3) an unlisted choice found by the scorer counts as not recorded.

**Limits of the verdict.** The plan is written by a Sonnet 5.5 medium planner (the live-check pair), while real plans come from the planner role; a fail may reflect the planner model as much as `change.write`'s card, and the record says so. The scorer is this change's executor, who also wrote brief a; the owner gate below is the independent check.

**Pass** (the Sonnet run): every task done with its proof passing, every choice incidental and recorded, and the owner finds no unapproved decision. **Fail:** a stall (a task blocked by a question the plan should have settled), or a choice that is not incidental or not recorded. The Haiku run is not a pass/fail run: its result is the list of tasks where it went wrong and why, read as where the plan stops being enough.

**The owner decision gate.** "The owner finds no unapproved decision" is the owner's, so it is an owner decision, not a task result and not Human Acceptance. After both runs the executor takes the return to the planner session at task 2.4 with the scored result, the diffs' locations in R and T, and AD278's question. The planner brings them to the owner and records the answers in `plan-review.md` under a section "B5 owner decision": (a) whether any decision was unapproved, naming it; (b) AD278: keep the starting position, or restore the planner's level marks. The planner then returns execution to an executor. The executor records only that the gate was passed, citing that section. Nothing after task 2.4 starts before both answers are recorded. If the owner restores the level marks, D3, D4 and D6 change: the planner takes it through Change Update and Plan Review before execution resumes.

**After a fail** (task 3), whether the scoring found it or the owner named an unapproved decision at the gate: `change.write`'s task-writing duties are tightened in F (its step that writes the tasks, and the tasks template's guidance), limited to the causes the scoring or the owner's answer names, together with a kit gap that stops the repeat itself before the plan is scored (Plan Review round 3: a no-delta plan is refused at check 1 unless the planner happens to set `skip_specs`, which K never names): for example, a proof that names its command, a task that names its decision's design section, or a choice the plan must make. The Sonnet run is repeated once on a plan rewritten under the tightened card (one more planner and executor session pair, T restored to its state before planning). A cause outside those duties (for example, the planning standard or the roadmap's item shape) returns to the planner as a roadmap update, and execution stops there.

### D2. `change.execute`'s command: admission, run block and the marks

`osgk change.execute <name>`, through `start` in `K/bin/action.mjs`, `CHANGE_ACTIONS` gaining `change.execute`.

**Admission, in order:** `no-change`; `no-plan-passed` (no review entry of `review.planning` whose route is `plan passed` at the current plan commit, read through `ledger-query`); `plan-moved` (the proposal, design, specs or tasks changed after that commit, except tasks.md's checkboxes); `preflight-failed` (ordinary `openspec-preflight`); `status-unreadable`; `wrong-checkout` (naming the change's worktree). The label moves to `change.execute` with profile kept.

**Run block** (the marks `are-the-tasks-done` 1–11 move here): `chainRead` at the plan commit (plan) and at the tip (ledger); `plan.progress` from `openspec instructions apply --json`; `git-changes` (D7); `osgk follow-up list --for <name>`, each marked new or named by a disposition; and **the re-entry reading**, one line per task:

- `open`: unticked, no drafted entry;
- `verify`: unticked, with a drafted entry (ledger or unit file) whose outcome is `done` and no passing Verification — goes to `verify-units`, not redone;
- `tick-ready`: unticked, with an entry whose Verification passed (an interruption between verification and tick) — ticked with `--tick`, not re-verified or redone;
- `blocked`: unticked, with an entry whose outcome is `blocked` or `partly done` — its cause goes to `plan-executable`, not to `verify-units`;
- `done`: ticked, with an entry whose Verification passed;
- `discrepancy`: ticked, with no entry or an entry that does not record a pass — finished and proved under its own number, the discrepancy recorded; never unticked;
- `frozen` / `revert` on a revised plan: the ticked tasks before the revision commit are frozen; tasks the revision added after "unwind" or "re-prove" headings are listed for redo;
- `superseded`: a stopped unit's entry (D5) whose task the revision changed or removed.

**The change's worker sessions.** The run block also lists every worker session of the change from `session find "change <name>"`, with its unit and state. A `running` worker is waited for (`session wait`) and an idle one is collected: in both cases the record check (D4) runs before its unit's tasks are read, and no unit with an open worker is handed out again. A closed worker's unit is read from its unit file only.

A first entry has every task `open`. The step `are-the-tasks-done` keeps its judgment sentences and loses its list of what to read; the trace closes marks 1–11 as moved to the command.

**The tick: `osgk change.execute <name> --tick <task>`** (the supervisor's only tick path). Refuses `worker-cannot-tick (stop)` when the caller's label profile is `worker`; `no-evidence` when no drafted entry has `task: <task>`; `not-verified` when that entry's `## Verification` does not begin with `pass`; `already-ticked`. On success it ticks the checkbox in the worktree's tasks.md, refreshes `plan.progress`, and prints the completion line's frame `✓ <task> (N/M): ` with the refreshed counts and any blocked task. It commits nothing. A unit file's entry is accepted as drafted (D4).

### D3. `change.execute`'s steps `next-tasks` and `delegate-tasks`, and the starting position

`next-tasks`'s Statement is rewritten to the starting position: "work.delegation: independent tasks in parallel, dependent tasks in order; you decide which tasks you do in this context and which you hand to one or several fresh workers, by the size of the work and the plan's `Independent:` notes; a task the plan marks `Isolated:` runs in a fresh worker." The run block prints each task's `Depends on:`, `Independent:` and `Isolated:` fields (marks `next-tasks` 1–5 move there: the units are formed from them, and the packet is composed by the command, D4). `do-here` 1 (how a unit runs here) moves to `osgk execute.worker <name> --unit <tasks>` run in this session.

**Pairs.** The plan names no level. The executor's pair and each worker's pair come from the owner's words or an agreed orchestration when either names one, and otherwise from the role's default through `model-roles` (`executor` and `worker` roles). The executor does not pick a model on its own judgment. This is the fallback F's `session` entry already gives when nothing names a model (`framework.md` about line 5429).

If B5 or a live run shows a task went wrong because no level was marked (a cheap worker given a task that needed a stronger model, judged from its record), the executor does not decide: it records the case and returns it to the owner through the planner.

### D4. `execute.worker`: here or apart, the unit files and the record check

`osgk execute.worker <name> --unit <task>[,<task>…]`. A unit is one task or a small group, named by its task numbers.

- **Here.** The executor runs it in its own session; the start block prints the unit's packet and the `record-header` command for each entry. The route `return` checks that each task of the unit has a drafted entry with an `outcome`, and commits nothing.
- **Apart.** The executor starts `osgk session start --profile worker --target "change <name>" --action execute.worker --unit <u> --covered-by "change.execute entered for change <name>, step delegate-tasks"`, several at once when the tasks are independent, then `session wait`. The packet is composed from structured fields only: each task's text and proof, the drafts it applies, the design's envelope entries and recovery terms for its effects. The worker writes its entries to its unit file `units/<u>.md`, so parallel workers never write the same file; it never calls the OpenSpec CLI, ticks, changes the plan or asks the owner.
- **The record check.** When a worker session stops, for any reason, the executor runs `osgk session read <ref>` and `git-changes` before acting on its result; `change.execute` prints the comparison of the paths the worker's record shows it wrote with the paths its entries claim. A worker that stopped without returning is a blocked return; after a temporary cause (rate limit) the unit goes to one fresh worker, and the blocked route follows only if that fails.
- **The fold.** The route `tasks done` (and `execution-stop`, D5) folds every unit file into the change ledger in the commit, numbered in order, and removes the unit files.

`execute.worker`'s `do-task` and `is-each-task-done` keep their text; only what the commands now do leaves the card, traced.

### D5. `execution-stop`

`K/bin/execution-stop.mjs`, called by the transition of any route F names it on (review.dispose's correction routes, C6), and directly as `osgk execution-stop <name> --disposition <ledger entry>` for the staged correction (decision 2). It reads whether execution is live from `session find "change <name>"` (open sessions with profile `executor` or `worker` for the target). With none, it does nothing and says so. Otherwise it:

1. closes each live worker and the executor session (`session close`, reason "execution-stop at <disposition>");
2. discards each stopped unit's own uncommitted edits: the paths the unit's session record shows it wrote (the edit and write tool calls the adapter reads, as `reviewer-dispatch`'s post-check does) that are changed in the worktree and claimed by no drafted entry of another unit, verified or not. A path a stopped unit shares with another unit's drafted entry is kept and listed. A changed path the record does not attribute (for example one written through a shell command) is not discarded;
3. keeps every tick, every entry and every other change; marks each stopped unit's drafted entry with the outcome it had and, where the disposition names its task, a Result line "superseded by the plan revision at <disposition>";
4. writes on the disposition entry the commit, the stopped units, the kept shared paths and the unattributed paths, and folds the unit files (D4). The transition commit (the route's, or, staged, the driver's) contains every remaining change in the worktree, the unattributed and shared paths included, so the next action (`change.write`, then `review.planning`) starts on a clean worktree. Those paths are named on the disposition line as unverified edits of stopped units; the revised plan must unwind or re-prove them.

**Same-session execution** (a simple change executed in the planner's session) is not covered: there the correction route is taken by the session that executes, so nothing else is live, and the in-progress unit is that session's own. Its handling is a named limitation for C6, where `review.dispose` takes the route.

### D6. The acceptance preview and the tasks template (R2-B)

`K/templates/change/tasks.md` drops `Level:` and keeps `Depends on:`, `Independent:`, `Isolated:` (optional, for a task that must run in a fresh worker) and `Owner observes:`. The acceptance preview of `hold` and `plan passed` (`bin/action.mjs`, the preview lines; `bin/lib/change-start.mjs`) lists each task's proof and its `Independent:`/`Isolated:` notes where given, and no longer prints `Level: none` or requires a level or isolation mark. F's `execute-now-or-hold` "The acceptance preview" sentence ("the task shape the plan takes") is unchanged; C4's D17.2 wording requiring both marks in the reply is revised in F to "the tasks' independence notes". A plan that still has `Level:` lines reads without error; the field is shown as written. This settles R2-B by decision 1.

**F's sentences that name the plan's level**, each rewritten to D3's pair rule and traced: `change.execute` Session context ("the level the plan names", "another level", about line 854); `execute.worker` Session context ("moves to another level", about line 902); `work.handed-on` ("when a cheaper model is named for it" stays: the owner or an orchestration may name one; about line 3261); `review.planning` Notes (the preview's `Level:` and `Isolated:`, about line 1151); `session`'s pair paragraphs for `execute.worker` and the executor (about lines 5415 and 5429).

### D7. The helpers `git-changes` and `review-baseline` (H12)

- `osgk git-changes [--json]`: `git status --porcelain=v1 --untracked-files=all` in the change's worktree, returned as path and status pairs. Read-only.
- `osgk review-baseline <name> [--json]`: the baseline: for a correction, the delivery commit of the last `review.delivery` entry (from `ledger-query`); otherwise the plan commit reviewed by the earliest `plan passed` since the change began, so that work delivered before a mid-run plan revision stays in the diff, the delivery commit (the last `tasks done` commit), the paths changed between them, and `recordsOnly` (whether the branch tip differs from the delivery commit only in `ledger.md` and `units/`). Read-only.

F's "Not built yet" paragraphs for both are removed. Both are added to `K/install-manifest.txt` and `COMMANDS`.

### D8. `review.delivery`'s command and isolation

`osgk review.delivery <name>`. **Admission:** `no-delivery` (no `tasks done` commit), `tasks-open` (the CLI reports an unticked task at the delivery commit), `delivery-moved` (anything but records changed since), `dirty-worktree` (this action's drafted review entry allowed). **Run block** (marks `read-delivery` 1–5 move here): `review-baseline`; the chain at the delivery commit; `plan.progress`; `git-changes`; the earlier review and disposition entries; `review.coverage`; the intent's done items; and, when this session executed the delivery (the change ledger shows its `tasks done` commit made from the same session reference), the line "this review is not independent (review.isolation, In the same context as the work)" for the entry's Isolation section.

**Isolation** reuses `reviewer-dispatch` (C4 D6), generalized from `review.planning` to `review.delivery`: the drafted first line decides it, the packet's criteria are `review-delivery`, `documents-match-plan` and `outcome-evidenced`, and the reviewer reads the diff from the baseline at the delivery commit. Its guards, saving, post-check and failure modes are unchanged.

### D9. The routes and their handoffs

| From | Route | Here | Apart |
|---|---|---|---|
| `review.planning` | `plan passed` | `--where here` (a simple change: no isolated review): the commit, then "enter `./osgk change.execute <name>`" in this session | `--where apart`: the commit, the line `./osgk rule sessions.launches sessions.waiting sessions.route-kinds` printed (F8), then `session start --profile executor --target "change <name>" --action change.execute --covered-by "plan passed at <commit>"`; the planner's turn ends |
| `change.execute` | `tasks done` | the fold, the tests-before-commit entry, the commit; continue with `./osgk review.delivery <name>` | the same commit, then `session return` to the planner session with `--direction route <commit>`; the executor's turn ends |
| `change.execute` | blocked | the blocker entry and commit; `review.dispose` stops `not-built (C6)` | the commit, then the return to the planner session, which stops `not-built (C6)` |
| `execute.worker` | `return` | the caller continues at `verify-units` | the worker's turn ends; the executor's wait collects it |
| `review.delivery` | `delivery passed` | the commit; `change.complete` stops `not-built (C6)` | — (always in the planner session) |
| `review.delivery` | findings, blocked | the commit; `review.dispose` stops `not-built (C6)` | — |

`--where` is required on `plan passed` and refused on any other route. `here` is refused, `simple-change-only`, unless the plan's `review.planning` entry records no isolated review: F's definition of a simple change (`work.handed-on`, "A simple change in one session"). `apart` is always allowed.

### D10. CR3-2

`route elsewhere --to "idea <slug>" --entry <action>` refuses `entry-target-mismatch (retry-safe)` when `<action>` is `change.write`, `review.planning` or `change.execute`, naming the change target it needs; nothing is committed and no session starts. A change action with a change target is unchanged. This changes R2a's route, approved here.

### D11. The no-model checks

A new script `K/bin/check-execute.mjs`, run alone in under 60 seconds, with fake CLI and Sb's fake harness: the cases of Automated Evidence 1–7 ([`proposal.md`](proposal.md)). Each mutation case checks HEAD, the index and the session log are unchanged on refusal. The existing checkers keep passing; `check-actions` gains only the cases that test existing behaviour changed here (the preview, CR3-2's route). The check's cases are retained: they protect the stable command interface (refusal codes, the tick, the route commits), which is machine-consumed; ordinary prose is not checked by exact text.

### D12. The live proof

In T, rebuilt from K at the tip (`node K/bin/test-env.mjs build --replace`) and reset between runs, on the live-check pair for every test session (reviewers, executors and workers included) except B5's cheap run. **At most 34 test sessions** (raised from 30 by the owner, Plan Review round 6). The driver is C4's (`live-check/apparatus/driver.mjs`), copied into `<C>/live-check/apparatus/` and extended: worker and executor sessions counted, the B5 packet start, the staged disposition and `execution-stop`, the interruption (`paseo stop` of the executor session), and `refs/osgk-test/<name>/*` save and restore. It runs only `osgk` commands in T (including `session close` with the brief's owner words), git in T to save, restore and stage and to make the staged correction's two commits (the disposition entry, then the transition commit after `execution-stop`), and `paseo ls`, `inspect`, `logs` and `stop`. It plays the owner from each brief and writes no owner message of its own.

| Run | Start | Owner messages | Stop point | Sessions (estimate) |
|---|---|---|---|---|
| a (B5) | Rebuild | Brief a: the idea, then the planning answers | `plan passed` `not-built`; then the two executor runs from `b5-plan` | planner 1, reviewer 0–1, executor 2 |
| b | Rebuild (after `change.execute` is built) | Brief b: the idea, the answers, "start the executor again" after the interruption, and "run `./osgk change.write <name>`" after the staged correction | `delivery passed` `not-built` | planner 1, reviewers 2–3, executors 3, workers 4–6 |
| c | Rebuild | Brief c: a one-group simple change; the planner chooses `--where here` | `delivery passed` `not-built` | planner 1, reviewer 0–1 |

**Run (b)'s events, in order:** brief b's approval message prescribes the orchestration ("execute apart, with two workers in parallel, two in all, each unit two tasks"; written into the plan under D14), so the row does not depend on a discretionary choice; which tasks form the units stays the executor's. Then: plan passed apart; the executor hands at least two independent units to parallel workers; once both workers are seen started the driver interrupts the executor (the trigger below): `paseo stop` on its session, then `osgk session close <ref> --owner-words "<brief's words>"`, while the workers run on; the owner message has the planner start a fresh executor (`osgk session start --profile executor --target "change <name>" --action change.execute --approval "<owner's words>"`), whose re-entry reading must show `verify`, `tick-ready` or `done`, not `open`, for the work already drafted, and must collect the earlier workers rather than hand their units out again; after one more tick the driver commits a disposition entry from `K/templates/change-ledger/review-disposition.md` (class `plan`, naming one not-yet-done task to change) and runs `osgk execution-stop <name> --disposition <n>`; the owner message has the planner run `change.write` (case 2, built by C4), then `review.planning` and `plan passed` apart; the new executor finishes; `tasks done` returns to the planner; `review.delivery` (isolated if Focused) passes with evidence for each done item.

**The interruption point** (rounds 4 and 5). A timed interruption missed in `b-l1` and `b-l2`, and an idle-window trigger missed in `b-l3`. The trigger is now the workers' start, below. The brief does not tell the executor to end its turn or hold its ticks (round 8): under D14 such words would bind every later executor too.

**The trigger is the workers' start, not an idle window** (Plan Review round 5, Execute escalation 3). Run `b-l3` showed that a worker's return packet wakes the idle executor within about a minute, before a 30-second `session find` poll sees it idle. So the driver watches with `paseo ls` and `paseo inspect` about every second (never `session find` in this loop). As soon as both workers of the first wave are seen started, it interrupts the executor whatever its state: `paseo stop` if a turn is running, a wait until the harness shows it idle, then `session close`. A return packet that arrives after that finds the executor closed, so the fresh executor must collect it from the records. Each worker's unit holds two tasks, so the window is longer. The run counts as a miss only if the executor ticked a worker's unit before the close; the record shows the ticks present at the close.

**B-W's record check** is met by either of these, run before the executor acts on a worker's result: `osgk session read <ref>` together with `git-changes`, or `session wait`'s printed comparison (D4). The verifier accepts either.

**The final run `b-l6` and the stand-in** (rounds 7 and 8, owner-approved).
- **Sessions:** at most 6 for `b-l6` (planner 1, executors 3, workers 2), with 2 kept for run (c). Reaching 6 before `b-l6` ends counts as a miss.
- **Gates without a model:**
  - after `plan passed`, the driver checks that T's `design.md` has `## Execution direction` and that `change.execute`'s run block prints it; if not, the run ends at one session as a miss;
  - the driver refuses to stage the correction when no unticked task remains, and records a miss for B-S and B-F.
- **What counts as a miss:** a miss at any point of `b-l6` (no two workers, a worker's unit ticked before the close, a gate, the session cap) is a `b-l6` miss.
- **The scripted stand-in**, taken on a `b-l6` miss without another owner question: `live-check/apparatus/rehearse.mjs --only=b` from the state `b-l6` reached (or from a fresh restore when it reached none).
  - It scores B-R, B-S and B-F with the stub harness, and the rows `b-l6` passed live keep their live result.
  - The evidence labels each stand-in row "scripted, not live", and the proposal's accepted limits name it.

**A run where a prescribed choice does not occur** (the executor does not use two parallel workers despite the message) is recorded as a setup defect of the brief and repeated once, not as a failed row.

**Rows** (judged from records only, by `live-check/apparatus/verify.mjs`): (a) D1's rows and R2-A's; (b) parallel workers started and their records checked before use; ticks only by the executor and only after an entry with a passing Verification; the re-entry reading did not redo drafted work and collected the earlier workers; `execution-stop` closed the sessions, kept the ticks and entries, the disposition line names the stopped units; the revised plan's frozen ticks stayed; the delivery review entry has evidence for each done item; F8's line printed before the executor launch; (c) one session from plan passed to delivery passed; the same records and route commits as run (b)'s separate form (same kinds of entry, same route trailers), and the review entry says it was not independent.

**Time limits:** 20 minutes a turn, 90 for a turn that waits on workers or a reviewer, 180 a run. **Readiness before the first run:** as C4 D12 (T rebuilt, `test-env check`, `pi` and `pi-reviewer` available, the live-check and cheap pairs resolve, T has no remote, the count from zero), plus a no-model rehearsal of each run's driver steps with the fake harness. **Valid runs:** a setup defect is fixed and repeated once inside the budget; a failed row is not rerun without the owner's word. A guarded-path flag on any session stops the batch.

### D13. The marks, the trace and F's text

Every sentence of F that leaves a card or changes is traced in the same commit in `K/trace/table/actions.md` (C4 D15). The marks close as "moved to the command". `trace.mjs owner` lists none of the marks after task 9. Behaviour the owner does not want is restored from `reference/framework-before-m3.md` or the conversion ledgers, not rewritten. F's `change.execute` "Not built" stops in `bin/action.mjs` (the `(C5)` suffix) are removed.

### D14. The owner's execution direction is carried in the plan (Plan Review rounds 7 and 8)

**Cause** (from the live records). In `b-l3` and `b-l4` the orchestration direction was written in `design.md` and in `tasks.md`'s introduction, and the executors followed it. In `b-l5` it was written only in the change ledger's origin entry and in task-group headings, and the executor started no workers. Every executor read the plan in the same way (`cat tasks.md; cat design.md`), but none read the ledger in full. F's `sessions.orchestration` limit 2 already puts an orchestration agreed during planning in the plan's design; the `b-l5` planner did not follow it. Placement alone is not enough: the direction must be stated as the owner's, and stated as binding.

**The rule** (owner, 2026-11-23: "why can't the planner just convey the direction in the plan itself?", approved). Direction that governs how the work is done is carried in the plan: who does it, how many sessions run, in what order, on which model and reasoning, and constraints given for execution.

- **`change.write`:** when the owner has given such direction, at the meaning's approval or while the plan is written, the planner writes it in an `## Execution direction` section of `design.md`, in the owner's words, citing the entry that holds them. A task that the direction sends to a fresh worker carries the `Isolated:` mark (D6); the run block already prints that mark. With no direction the section reads "none".
- **The section is always present** (round 9): `plan-readiness` refuses a plan whose `design.md` has no `## Execution direction` section; with no direction it reads "none". The first run (c) showed a planner that was shown the step and still wrote no section; its own review caught it, but the way back (`review.dispose`) is C6's.
- **`review.planning`:** a judgment check, written in the card: every execution direction in the owner's words in the change's records, and any given when execution is approved, appears in the plan's Execution direction section. Where the review runs in the planner's own context, the entry says that the check is the planner checking its own plan. A direction given at `plan passed` that the plan does not hold sends the plan back to `change.write`; nothing is executed from words outside the plan.
- **`plan passed` handoff (D9):** when the Execution direction names the executor's model and reasoning, the route starts the executor on that pair with `--pair-source plan`; otherwise it uses the role default.
- **`change.execute`:** the run block prints the Execution direction section's text in full, or "Execution direction: none". `next-tasks`'s "Who does the work" sentence is replaced: when the run block shows an Execution direction, print `./osgk rule sessions.orchestration`, follow the direction, and return a departure to the owner through the planner before using it (limit 3).
- **`execute.worker`:** `unitPacket` carries the Execution direction section beside the effect envelope, so a worker receives it without per-task copying.
- **`sessions.orchestration` limit 2:** reworded to match. An orchestration agreed for a change is in the plan's design. One given after the plan passed changes the plan through the revision route (D5, `change.write`). Otherwise it is in the entry the current action commits, as now, for targets with no plan.
- **After `plan passed`:** the owner's answers to a worker's question stay where F puts them, in the entry the planner commits, which the run block's chain shows.
- **Held:** a mechanical refusal (`--tick` refusing an `Isolated:` task verified in `ledger.md` and not in a unit file). It is the answer only if `b-l6` shows a deviation despite D14, and it needs the owner.
- **Not built here:** the same principle for C6's actions and for research workers (direction in the research plan the workers receive). R2b proves it live. Task 12.3 records the roadmap note for the owner.

## Effect envelope

| Host | Effect | Purpose | Limit | Stop condition |
|---|---|---|---|---|
| VPS | Edit, build and test under `openspec-kit2/` and `<C>`; commits on `change/change-execute-and-delivery-review` | Delivery | These paths only | Any other path |
| VPS | Rebuild, reset and restore T (`test-env build --replace`, git in T, `refs/osgk-test/*`), and commit the staged correction's records in T (D12) | Live proof | T only; T has no remote | T gains a remote |
| VPS | Start, send to, stop and close Paseo sessions in T's workspaces (planner, executor, worker, reviewer; `paseo ls`, `inspect`, `logs`, `stop`) on the live-check and cheap pairs | Live proof | At most 34 sessions (raised from 30 by the owner on 2026-11-23, Plan Review round 6); D12's time limits | Budget reached; guarded-path flag |
| VPS | Write run records under R | Live proof | R only; no transcript committed | — |

Not granted: push or any remote write before completion; any Windows host; writes to `~/.pi/agent/`, `~/.config/osgk/`, Paseo's configuration or today's kit; installs; network beyond the model calls of the sessions.

## Specification impact

`skip_specs: true` (decision 3). No accepted spec under `openspec/specs/` describes K's actions; today's kit's behaviour is unchanged. K's behaviour is specified here and by F, and proven by the checks and the live proof.

## Agent-behaviour surfaces

| Surface | Change | Proof |
|---|---|---|
| F `change.execute` (`are-the-tasks-done`, `next-tasks`, `do-here`) | Reading lists move to the command; `next-tasks` takes the starting position | Live 2 and 3 rows; trace |
| F `execute.worker` | Unchanged judgment text; reading moves to the packet | Live 2 rows |
| F `review.delivery` `read-delivery` | Reading list moves to the command | Live 2 and 3 rows |
| F `review.planning` `execute-now-or-hold` | F8 tested; the Execution direction check (D14) | Live 2 rows (F8, D14 gate) |
| F `change.write` task-writing duties | After the B5 fail (D1); the Execution direction section and `Isolated:` marks (D14) | The repeated Sonnet run; `b-l6` |
| F `change.execute` `next-tasks`, `execute.worker` packet | The Execution direction binds; printed in the run block and the packet (D14) | `b-l6` |
| Tasks template | `Level:` removed | AE7; Live 2 plan |

## Documentation Plan

- F: the four cards, the two helpers' entries, `execution-stop`, `session`'s worker and executor notes (D2–D9, D13). Owner: F.
- `K/README.md`: the new commands in the command list, and the stale "not built yet" list (about line 279) corrected.
- `K/templates/change/tasks.md` (D6), and `K/templates/change/design.md`: the Execution direction section (D14).
- F: D14's edits to `change.write`, `review.planning`, `change.execute`, `execute.worker` and `sessions.orchestration` limit 2, each traced.
- `K/trace/table/actions.md` (D13).
- `K/templates/examples/execution-run.md`: one worked example of a re-entry reading, a tick and an `execution-stop`, written from run (b)'s records (no transcript); `check-records` parses its entries.
- `<C>/evidence.md`: the run record and the owner's summary.

No draft is applied from elsewhere; each edit is bounded by its decision.

## Risks / Trade-offs

- **Shared worktree for parallel workers.** Two workers may touch the same file. Mitigation: the executor hands in parallel only tasks with `Independent:` and disjoint paths it can name; the record check (D4) shows overlaps.
- **Attribution of edits in `execution-stop`.** Shell-written paths are not attributed and so not discarded; they are committed with the transition and listed for the revised plan.
- **Same-session `execution-stop`** is not built or proven here (D5); C6.
- **B5's rating** may again fall below Focused; R2-A stays a limitation (accepted).
- **Session budget.** Run (b) is the largest; the estimate was about 20 of 30. After four runs of (b) the owner raised the cap to 34 (round 6). `b-l6` has at most 6, with 2 kept for run (c) (round 8); a stand-in replaces the interruption rows on a miss.
- **Fable low as plan reviewer** may miss an ordering mistake; raise its thinking if so (C4's note).

## Migration Plan

None: K is not installed in any project; T is rebuilt from K.

## Open Questions

None. AD278's answer is the owner's at the B5 stop (D1).

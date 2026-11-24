# Plan Review: change-execute-and-delivery-review

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session (Paseo agent `c7081bec`), on 2026-11-23.
- **Placement:** branch `change/change-execute-and-delivery-review`, base `1d78dbb70` (local `main`), tip `ab1f5e27c`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/change-execute-and-delivery-review`, clean.
- **Complete-plan readiness: ready.** `openspec status`: proposal, design and tasks done; specs skipped (`skip_specs: true`); `isPlanningComplete: true`; `validate --strict` passes. One Evidence and Acceptance Plan (proposal: Automated Evidence 1–7, Live 1–3, Human Acceptance 1–2), one Documentation Plan (design). No delta; no accepted spec describes K. Task ledger: 12 groups.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change change-execute-and-delivery-review --target-ref main`: `passed`, no paths, no whitespace findings.
- **Coverage:** `new`. **Rigor:** Focused. The change adds paid live sessions (up to 30), closes sessions, and discards uncommitted edits in `execution-stop`. K is not normative and is installed only in T, so a mistake is easy to reverse.
- **Stage 1:** isolated, through `session-handoff.mjs start --kind plan --coverage new --round 1`. Pair from the change's `plan-reviewer` role: requested and observed `claude-bridge/claude-fable-5-2`, `low`; `paseo-session: contained (pi-reviewer)`, session `418c765e`. Post-check `completed`; it cannot detect pushes, writes outside the reviewed worktree, or changes to other branches, worktrees or the stash. The helper's printed result was truncated in this session; the whole result was read from `paseo logs 418c765e… --filter text` between the markers.

### Stage 1 result

Ten Review Findings (RF1 to RF10) and a Limitations section. The reviewer agreed with the one-change shape, the removed options and the `skip_specs` reasoning. It ran no commands; its Limitations name the claims it took from file content (the commits, the marks, A4b), the owner's words, T and Paseo.

### Stage 2 dispositions

Checks made in this session, not taken from the reviewer: `framework.md:3265` defines a simple change as one `review.isolation` gives no isolated review (RF5); `framework.md:5415`, `5429`, `854`, `902`, `1151` still name the plan's level (RF6); `change-start.mjs` `planCommitOf` takes the newest `plan written` commit (RF1); `session.mjs` requires `--profile` and names a pair with `--model`, `--thinking`, `--pair-source plan|orchestration|owner` (RF9); `K/README.md:279` still says `change.write` is not built.

| Finding | Disposition | Class | Route |
|---|---|---|---|
| RF1. `review-baseline` after a mid-run revision | **Accepted.** First-delivery baseline is the plan commit of the earliest `plan passed` since the last delivery review (or ever) | Bounded; D7, task 4.2, AE6 | Change Update |
| RF2. Interruption and restart unspecified | **Accepted.** Interruption is `paseo stop` then `osgk session close` with the brief's owner words; the restart is an owner-approved `session start --profile executor`; the run block lists and collects the change's worker sessions | Bounded; D2, D4, D12, tasks 5.2, 11.1 | Change Update |
| RF3. `execution-stop` gaps | **Accepted.** Discard spared by any drafted entry; unattributed paths committed with the transition and listed for the revised plan; the driver may commit staged records; same-session execution named a limitation for C6 | Bounded; D5, D12, task 7.1 | Change Update |
| RF4. Live 2 depends on discretionary choices | **Accepted.** Brief (b)'s owner message prescribes "execute apart, with at least two parallel workers" (`next-tasks`, "Who does the work"); the units remain the executor's choice | Bounded; D12, task 11.1 | Change Update |
| RF5. "Simple change" floor departs from F | **Accepted.** `here` is refused unless the plan's review entry records no isolated review — F's definition, restored | Bounded (restoration); D9, task 9.1 | Change Update |
| RF6. Dropped level marks leave model selection undecided | **Accepted.** Executor and worker pairs come from the owner's words or an agreed orchestration, otherwise their role's default; the plan names none. The F sentences are listed in D6 | Bounded; D3, D4, D6, D13, tasks 6.2, 9.4, 10.1 | Change Update |
| RF7. Owner gate labelled Human Acceptance | **Accepted.** Reclassified as an owner decision gate reached through the planner, who records the answer in this file; group 3 also follows the owner's finding | Bounded; proposal, D1, tasks 2.4, 3.x | Change Update |
| RF8. Re-entry states not exhaustive | **Accepted.** States `tick-ready` and `blocked` added | Bounded; D2, task 5.2, AE2 | Change Update |
| RF9. B5's start command and limits | **Accepted.** Full command; the Sonnet planner and the scorer's closeness named as limits of the verdict | Bounded; D1, task 1.1 | Change Update |
| RF10. Overlay's reading of "Reviewer" undisclosed | **Accepted.** Disclosed in the proposal; dangling reference fixed. The reading follows C4's identical wording and is shown to the owner at the handoff | Bounded; proposal, `model-roles.yaml` | Change Update |
| Documentation (minor). `K/README.md:279` | **Accepted.** Added to task 10.1 | Bounded | Change Update |

**Coverage of the correction:** `bounded`. None replaces the result or its framing; RF5 restores adopted text; RF6 states the fallback F already gives when no level is named. **Minimum sufficiency:** unchanged; nothing is added beyond what the findings name, and no work is removed.

## Round 2

### Preflight

- **Entry:** automatic, from Change Update in this session after Round 1's Stage 2.
- **Placement:** same branch and worktree; base `1d78dbb70`; the reviewed plan `ab1f5e27c` is preserved; the correction is uncommitted in the worktree with this record.
- **Readiness:** `validate --strict` passes; `isPlanningComplete: true`; `skip_specs` still holds (no accepted behaviour contract changes).
- **Round count:** 2 of 3 in the current count. **Coverage:** `bounded` (as Stage 2 expected; no correction replaced the result or its framing). **Rigor:** Focused. **Stage 1:** context-integrated in this session (a bounded automatic round).

### Stage 1 and Stage 2

Each correction was read against its finding:

- RF1: D7 and task 4.2 define the first-delivery baseline as the earliest `plan passed`'s plan commit, with a case for a mid-run revision.
- RF2: D12 names the interruption (`paseo stop`, then `session close` with the brief's owner words) and the restart command; D2 lists and collects the change's worker sessions; task 5.2 has the case.
- RF3: D5 spares paths claimed by any other unit's drafted entry, commits unattributed and shared paths with the transition and lists them, leaves the worktree clean; D12 lets the driver make the staged commits; same-session execution is a named C6 limitation.
- RF4: brief (b) prescribes the orchestration; a run where it does not occur is a setup defect, repeated once.
- RF5: `here` follows F's definition (no isolated review).
- RF6: D3 "Pairs" gives the pair rule; D6 lists the F sentences; tasks 6.2 and 9.4 carry them.
- RF7: the B5 gate is an owner decision recorded by the planner here; Human Acceptance is item 1 only; group 3 also follows an owner-named decision.
- RF8: `tick-ready` and `blocked` states with cases.
- RF9: the full B5 command; the verdict's limits stated.
- RF10: the reading of "Reviewer" is disclosed; the overlay's reference fixed.
- Documentation: `K/README.md`'s stale list is in task 10.1.

No new defect found. **Result: stable.**

### Acceptance preview

- **Proved automatically during execution:** Automated Evidence 1–7 (CR3-2's refusal; re-entry verifies rather than redoes; ticks only after proof; `execution-stop` keeps ticks and evidence; the routes and F8; the two helpers; the preview without level marks), each by `check-execute` or `check-actions` cases; the checkers at every group's commit.
- **Proved live in T (up to 30 sessions):** Live 1 (B5, with R2-A's attempt), Live 2 (execute apart with parallel workers, interruption, staged correction, delivery review with evidence per done item), Live 3 (a simple change in one session).
- **The owner decides during execution:** the B5 gate (no unapproved decision; AD278), asked by the planner.
- **The owner observes at acceptance:** Human Acceptance 1, the summary and T's Paseo session list. Necessary because the live sessions' shape is judged by the owner, not only by the records.
- **Named limits:** the staged correction (no `review.dispose`); R2-A if the rating stays below Focused; same-session `execution-stop` (C6).
- **Task shape:** 12 groups; B5 and its owner gate first; the build in groups 4–10; the live proof in 11; the record in 12.

**Execution authority:** the owner's confirmation of the meaning (proposal, "What confirming covered") covers Change Execute of this stable plan; the owner did not say "plan only".

## B5 owner decision

Recorded on 2026-11-23 by the planner session (`c7081bec`), at the return from task 2.4 (executor checkpoint `a323f41ec`; results in `evidence.md` sections 2.2 and 2.3).

**The owner's words:**
- "The idea is that sonnet would the the executor And on some cases haiku could the be fresh cotct delegated worker , haiku does not replace sonnet ."
- "I want to develop a framework for the agent to assess work units across any action to select appropriate model (model and reasoning level). Since this doesn't happen yet, and isn't designed , shoukd it be deferred to post cutover ? And we go with sonnet as the executor for now ? I want a set of criteria the agent can use to assess the stakes, ambiguity , complexity, and scale of an idea or chnage to determine both model and reasoning level from a preset list of profiles and escalation pathways ."
- "Confirm", given to the planner's proposed answers below.

**(a) Unapproved decisions:** none. The `\"` choice in task D.1 was forced by the plan's own contradiction and both runs recorded it. The scoring fail still stands.

**(b) AD278:** keep the starting position. The planner marks no per-task levels. The executor is Sonnet, the worker role's default (Sonnet 5.5 medium). Workers also use the role default; Haiku is used only when the owner or an agreed orchestration names it. The Haiku B5 run tested a setup the owner does not intend (Haiku replacing the executor). Its result is kept as early evidence for later model-selection work: Haiku finished every task of a small, fully settled plan, and its misses were plan gaps.

**Deferred:** the framework for choosing a model and reasoning level by assessing a work unit's stakes, ambiguity, complexity and scale against preset profiles and escalation pathways. It goes after cutover, proposed as an extension of item 5 ("Escalation ladder and inbox") of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`. That item's boundary "No automatic difficulty detection" would have to be lifted. The roadmap edit is separate work through `osgk-roadmap-develop` and is not part of this change.

**Consequences for execution:**
- No change to D3, D4 or D6. Plan meaning is unchanged, so no Change Update is needed.
- Group 3 applies, because of the Sonnet run's scoring fail: tighten `change.write` against a task proof that contradicts the material the task copies, then repeat the Sonnet run once.
- Execution resumes at task 2.4's tick.

## Round 3: Execute escalation 1 (task 3.2)

### Preflight

- **Entry:** automatic return from Change Execute (session `7b2f46c2`) to this planner session, at `c1e246d2e`, clean. Escalation in `evidence.md` section 3.2.
- **Blocker:** the repeat planning run `a-r2` (5 of 30) stopped before `plan passed`. K's `plan-readiness` check 1 refused a no-delta plan because the Sonnet planner did not set `skip_specs: true`. Run `a-l2`'s planner had set it, from upstream OpenSpec's instructions. K never names `skip_specs` to a planner, and check 1's message does not say how a no-delta change passes.
- **Count:** a genuinely new blocker, not a recurrence of RF1 to RF10 or the B5 decision. Correction cycle 1 of 2. Round count: a new count for the escalation.
- **Safety:** not a safety escalation.

### Stage 2 disposition

**Cause:** a kit gap. A correct no-delta design can pass readiness only when the planner already knows an upstream marker that K never names. This is a defect in the `change.write` / `review.planning` path that C5 builds on, and B5's repeat cannot be scored until a plan passes.

| Option (executor's) | Disposition | Reason |
|---|---|---|
| 1. Another planning run as a setup variance | Rejected | It repeats the same approach. Success would depend on the planner happening to know the marker, which is not a credible correction (recovery standard). |
| 2. Fix K first, then repeat | **Accepted** | It removes the cause: F's `change.write` names the marker, and check 1's refusal says how a no-delta plan passes. A credible chance of working for any planner. |
| 3. Add an owner answer to brief a | Rejected | It needs invented owner words, and it would hide the kit gap rather than fix it. |
| 4. Waive the scored repeat | Rejected | It narrows proof, and option 2 makes that unnecessary. |

**Class:** a correction within protected meaning. The outcome, acceptance and the B5 proof obligation are unchanged. The writes are in K, inside the effect envelope. The repeat uses one more session (6 of 30), inside the budget. Group 3's "limited to the causes named" is widened only by this one gap, which stops the scored repeat itself. No owner question is needed (skill, "Change Execute escalations only").

**Route:** Change Update in this session. Coverage: `bounded`. Changed: task 3.2 (the fix before the repeat) and D1, "After a fail", one clause. Nothing else changes.

**Minimum sufficiency:** one F sentence, one message line and one checker case. No new work beyond what makes the repeat scoreable.

### Round 3 review (context-integrated, bounded)

The corrected task 3.2 and D1 clause name the fix, its trace and its proof, and keep the repeat and D1's scoring as before. `validate --strict` passes. No new defect. **Result: stable.** Execution resumes at task 3.2.

## B5 repeat: owner check (task 3.2)

Recorded on 2026-11-23 by the planner session, at the executor's checkpoint `6c771990d`.

**The owner's words:** "i dont even know what the paramters of the test was. i just need to know that the requirements are proven"

**Disposition:** D1's last pass condition, that the owner personally finds no unapproved decision, is **waived** by the owner, not passed. The owner relies on the recorded proof instead:
- every task's proof was rerun and passes;
- the executor listed no choice beyond the plan, and the scorer found no difference between the diff and the tasks (`evidence.md` 3.2; diff at `R/b5-sonnet-r3/diff.patch`).

**Risk carried:** the scorer is this change's executor, who also wrote the brief (D1, "Limits of the verdict"). The independent check for this point becomes Change Review's reading of the 3.2 evidence.

**Result:** B5 passes on the record, with the owner check waived. Execution continues at task 4.1.

## Round 4: Execute escalation 2 (task 11.2)

### Preflight

- **Entry:** the owner reported that the executor had stopped. The executor (`09feedad`) stopped at `e942a7524`, clean, and returned in its own session, not through the helper. Its report and the records in `R/b-l2/` were read here.
- **Blocker:** run (b)'s interruption did not happen in `b-l1` (`session find` could not see the change's sessions; fixed in K at `e942a7524`) or in the one allowed repeat `b-l2`. In `b-l2` the executor started three workers, collected them and ticked all seven tasks within about a minute. The driver's interrupt came after the last tick, and `session close` was refused with `running (stop)` because the turn had not ended after `paseo stop`.
- **Count:** a genuinely new blocker, not a recurrence of escalation 1. Correction cycle 1 of 2.
- **The executor's question** (may it rerun `driver.mjs end b-l2`): moot. The records show `end` finished at 18:26 (`run.json` `ended`; `verify.json` written; planner `679120b6` closed). Executor `d71e3dfc` is idle and archived in T's harness, but `osgk session close` refused it. That is recorded, and the next rebuild removes it.
- **Budget:** about 21 of 30 used.

### Stage 2 disposition

**Cause:** the test method depends on timing. With this plan and pair, a timed interruption cannot land between worker start and tick. Close then needs the turn to have ended.

| Option | Disposition | Reason |
|---|---|---|
| Interrupt as soon as workers are seen | Rejected | Still a race. `b-l2` shows the window is under a minute, and close still fails during a turn. |
| A slower plan or unit | Rejected | It would need a new planning run (more sessions) and would still be timing-based. |
| **The brief sets the interruption point** | **Accepted** | The approval message has the executor start the first wave of workers and end its turn. The driver waits for idle, then stops and closes. This is deterministic, it fixes the close refusal, and it proves the same obligation: an executor lost while workers hold drafted, unticked work, which the fresh executor must collect and not redo. |

The other failed `b-l2` rows (B-T, B-W "record checks missing", B-8 "executor start at -1") must be diagnosed from records before any session is spent. They may be verifier defects, kit defects or consequences of the missed interruption. A kit defect is fixed in K with a checker case, as task 11.4 allows for failed rows.

**Class:** a test-method correction that proves the same obligation, within protected meaning. No owner question is needed. The 30-session envelope is kept: two workers, a projection before starting, and a stop if it would exceed 30.

**Route:** Change Update in this session. Coverage: `bounded`. Changed: D12 (one paragraph) and task 11.2. One run, `b-l3`, is this cycle's correction.

### Round 4 review (context-integrated, bounded)

The corrected D12 paragraph and task 11.2 name the interruption point, the driver's wait, the diagnosis before spending, the worker count and the budget stop. `validate --strict` passes. No new defect. **Result: stable.** Execution resumes at task 11.2.

## Round 5: Execute escalation 3 (task 11.2)

### Preflight

- **Entry:** automatic return through the helper from Change Execute (`e67ebe53`) at `3c6ad76e9`, clean. Evidence is in `evidence.md`, the "11.2" sections.
- **Blocker:** a **recurrence** of escalation 2's blocker (run (b)'s interruption). The correction was cycle 1. This is **cycle 2 of 2**: a further miss goes to the owner.
- **Cycle 1's result:** the diagnosis and fixes held. B-W was a kit defect, fixed. B-8 was a verifier defect, fixed. A further kit defect was found and fixed: `plan passed` now refuses a review entry whose reviewed commit `change.execute` cannot read. In `b-l3` the executor followed the brief and ended its turn after starting exactly two workers. But a worker's return packet woke it within about a minute. The driver's idle check uses `session find`, which takes about 30 s per call, so it missed that window.
- **Budget:** 21 of 30.

### Stage 2 disposition

**Stated cause:** the trigger was an idle window that the worker returns themselves close, and the driver polled too slowly to see it.

| Option (executor's) | Disposition | Reason |
|---|---|---|
| (a) fast `paseo inspect` watch, two-task units | **Accepted, strengthened** | The trigger becomes the two workers being seen started, not the executor being idle. The driver stops the executor whatever its state, waits for idle, then closes it. A later return finds the executor closed. With about 1 s polling and two-task units, the window is wide. This is a new correction with a credible chance, not a retry. |
| (b) hold worker returns | Rejected | It needs a kit or harness change that the change's design does not include, and it would test a path real use never takes. |
| (c) a scripted equivalent for B-R, B-S, B-F | Rejected for now | It narrows proof, which needs the owner. It stays the fallback if `b-l4` misses. |

**The open question:** does an inspection with `session read` count as B-W's record check? **Yes**, when it runs together with `git-changes` before the executor acts on the result, or when `session wait` prints the comparison. That is D4's own wording. The verifier is to accept either.

**Class:** a test-method correction that proves the same obligation, within protected meaning. Route: Change Update in this session. Coverage: `bounded`. Changed: D12 (two paragraphs) and task 11.2.

**Budget:** projected 21 + about 6 (`b-l4` with in-context reviews) + 1–2 (run c) = 28–29 of 30. The executor stops and returns if its projection goes over 30. A larger budget is the owner's to grant.

### Round 5 review (context-integrated, bounded)

D12 and task 11.2 name the trigger, the polling, the unit size, the B-W rule, the rehearsal case, the budget stop and the owner route on a miss. `validate --strict` passes. No new defect. **Result: stable.** Execution resumes at task 11.2.

## Round 6: Execute escalation 4 (task 11.2), owner decision

### Preflight

- **Entry:** automatic return through the helper from Change Execute at `ebc0a3687`, clean. Evidence is in `evidence.md`, "Run `b-l4`".
- **Blocker:** run (b)'s interruption, missed in `b-l4`. Correction cycles 1 and 2 are used, so the decision went to the owner. The cause is a kit defect, not the interruption method. `readTasks` (`K/bin/lib/chain.mjs`) accepts only numeric ids, but the tasks template numbers documentation tasks `D.n`. So `session start --unit D.1,D.2` was refused with `no-such-task` and only one worker started. The executor also took the blocked route without a blocker entry. The start-triggered driver is proven by rehearsal, but it has not yet been exercised live.
- **Budget:** 24 of 30 used. One more run (b) needs about 6 sessions and run (c) needs 1–2, so the total of 31–32 would exceed the envelope.

### Owner decision

The planner offered two options:
1. raise the cap to 34 and allow one more live run (b);
2. keep 30 and prove the interruption rows with a scripted stand-in (weaker proof).

**The owner's words:** "1". Given on 2026-11-23 in the planner session.

### Stage 2 disposition

- **Protected-meaning correction, owner-confirmed:** the effect envelope's session cap rises from 30 to 34. Updated in the proposal (envelope and Live proof), design (effect envelope, risks) and tasks (rules, 11.2, 12.1). The driver runs with `C5_BUDGET=34`.
- **Within-meaning corrections:** fix `readTasks` for `D.n` ids, and make the blocked route require a drafted blocker entry, each with a `check-execute` case. Both are kit defects found by the live proof (task 11.4). Then one run `b-l5`.
- **Minimum sufficiency:** the outcome, acceptance and the rest of the envelope are unchanged. Four sessions are added, and only for the live proof the owner chose to keep.
- **On a miss:** return to the planner, which takes it to the owner with the scripted alternative.
- **Route:** Change Update in this session. Coverage: `bounded`.

### Round 6 review (context-integrated, bounded)

Every place that stated the 30-session cap now states 34 with its source, and task 11.2 names the two fixes, the run and the miss route. `validate --strict` passes. **Result: stable.** The owner's confirmation also confirms execution. Execution resumes at task 11.2.

## Round 7: Execute escalation 5 (task 11.2), owner decision and correction

### Preflight

- **Entry:** automatic return through the helper from Change Execute at `f0eb58e0d`, clean. Evidence is in `evidence.md`, "Run `b-l5`".
- **Blocker:** run `b-l5` missed. The kit fixes landed (`e8d3e99fe`): `D.n` ids, and the blocked route needing a blocker entry. But the executor started no workers and did all six tasks itself.
- **Read from the executor's record (`R/b-l5/sessions/79cf1a53…jsonl`):** the owner's orchestration words were in T's change ledger, origin entry, under a heading the planner made ("Owner direction for execution", line 32). The executor read `tasks.md` and `design.md` in full, but only lines 1–25 and the tail of the ledger. The run block did not print the direction. The card's "Who does the work" step is conditional on a prescription the executor never saw, so `sessions.orchestration` was not printed. The executor applied the default discretion. The kit has no defined place for the direction and no path delivering it.
- **Budget:** 26 of 34.

### Owner decision

The owner's words, in order:
- "Is the issue here at the executor action card tels the agent to delegate as it sees fit… and this test is trying to force a certain behaviour?"
- "was the orchestration rule not delviered to or read by the agent?"
- "the orchestration rule is read by the planner. the planner has to record the owner's directoin in the plan. the executor reads the task ledger where the direction mustb e present to be picked up. what happened ?"
- "any direction to be passed throug the executor should either be in the packet fed to the exetor by the planner (less deisred) or in the task ledger., either in full, or as a linked entry. does this type fo sneario apply to any other task level or execution level direction?"
- "that sounds right. but it will need to be implemented consistently across any action where this pattern can repeat. what can be implemented in this change adn what needs to be implemented in another change ? and regardless will need an independent review."
- "simpler idea: why can't the planner just convey the direction in the plan itself?"
- "approve . use fable low for independent review. able should be asked to review the evidnece from teh live tests + the proposed solution and consider the best, simplest and most likely to succeed solutionto achieve the required behaviour."

**What was approved:**
- Execution direction is carried in the plan (D14).
- One final live run `b-l6`. A miss takes the scripted stand-in without another owner question.
- Run (c) live.
- The budget stays at 34.
- An isolated plan review on Fable 5.2 low, asked to weigh the live evidence and the proposed solution and to name the best, simplest and most likely to succeed way to get the required behaviour.

### Stage 2 disposition

- **Protected-meaning correction, owner-confirmed:** D14, a proposal bullet and task 11.2's addition.
- **Rejected for simplicity (owner):** a separate ledger direction record delivered by every packet composer.
- **Routed beyond C5:** the same principle for C6's actions and research workers, plus R2b's live proof. This needs a roadmap note through `osgk-roadmap-develop`, not part of this change.
- **Minimum sufficiency:** no new record type. The change is a design section, one review check, one card sentence, one run-block line and their cases.
- **Coverage:** `bounded`, with an **owner-requested isolated Stage 1**. Execution resumes only after that review returns stable.

## Round 8: the owner-requested isolated review of round 7

### Preflight

- **Isolated Stage 1:** owner-requested ("use fable low for independent review…"). Started through `session-handoff.mjs start --kind plan --coverage effectively-new --round 7 --owner-decision <round 7 record> --baseline 1d440b41e --feedback-file <owner's questions>`. A first start without `--owner-decision` was refused with `review-round-limit`; nothing ran.
- **The reviewer:** session `9c2bfdfd`. Requested and observed: `pi-reviewer`, `claude-bridge/claude-fable-5-2`, `low`. Post-check `completed`.
- **Questions given** (the owner's): is D14 the best, simplest and most likely to succeed; will `b-l6` produce the interruption; are there gaps in delivery; are there defects in the round 7 correction.

### Stage 1 result

Twelve Review Findings and a Limitations section. The reviewer ran no commands. It read the records of `b-l3`, `b-l4` and `b-l5` and the current plan.

### Stage 2 dispositions

Checked here: D12 still said "At most 30" and "after the first tick". Neither `design.md` nor `proposal.md` defined the stand-in. Brief b's `approve-meaning` holds the hold sentences. `sectionOf` and `unitPacket` exist in `execute.mjs`. All twelve findings are **accepted** as corrections within the owner-approved D14 and the approved budget and stand-in.

| Finding | Correction |
|---|---|
| RF1 cause misstated | D14's cause paragraph rewritten from the `b-l3`, `b-l4` and `b-l5` records |
| RF2 reuse existing carriers | Run block prints the section's text; `unitPacket` carries it; `Isolated:` for worker-bound tasks. Mechanical tick refusal held, owner's if `b-l6` deviates |
| RF3 hold sentences bind later executors | Removed from brief b's requirement; D12 says why |
| RF4 post-interruption race | Driver refuses to stage with no unticked task; a miss anywhere in `b-l6` is a `b-l6` miss |
| RF5 no budget margin | `b-l6` at most 6 sessions, 2 kept for run (c) |
| RF6 cheap gate | No-model check of the plan's section and the run block after `plan passed` |
| RF7 delivery gaps | `review.planning` check defined as judgment, with the self-check note; executor pair at the `plan passed` handoff; limit 2 reworded; "Who does the work" replaced |
| RF8 D12 stale | Cap, events and trigger paragraphs brought up to date |
| RF9 stand-in undefined | Defined in D12; named in the proposal's boundaries |
| RF10 surfaces and docs | Agent-behaviour table and Documentation Plan updated; roadmap note as task 12.3 |
| RF11 meaning wording | Decision 1 clause added; D14 moved to "Owner-approved corrections during execution" |
| RF12 task 11.2 | D14 build split into tasks 10.3 and 10.4; 11.2 rewritten short, with history pointed to the records |

- **Coverage:** `bounded`. The corrections refine the owner-approved D14 and test method and add no new meaning. The cap stays 34; the stand-in is as approved.
- **Minimum sufficiency:** the reviewer's reuses make D14 smaller (no per-task copying). Nothing is added beyond the findings.

### Round 8 review (context-integrated, bounded)

The corrected D12, D14, proposal and tasks 10.3, 10.4, 11.2 and 12.3 were read against each finding. `validate --strict` passes. No new defect. **Result: stable.** Execution resumes at task 10.3.

## Round 9: Execute escalation 6 (task 11.3, run (c))

### Preflight

- **Entry:** the executor (`6c1ff3d9`) stopped blocked at `faf656ba5`, clean. It reported in its own session, not through the helper. `return` needs a work id, and a change's executor has none, so the launch note's instruction could not be followed. The owner pointed the planner to it ("check the executor. its lbocked").
- **Done and checked:** D14 is built and checked (`ff9b902fb`). Run `b-l6` reached the interruption live: two workers started, and the fresh executor collected their work (B-R passed live). The executor finished before the correction could be staged, so B-S and B-F take the scripted stand-in, as approved in advance (0 problems).
- **Two rows failed in `b-l6`:**
  - S4: no stop happened live. It belongs with the stand-in rows. *Corrected at Change Review round 1 (RF1): this was wrong. `b-l6`'s stop commit, `fd6fff7` (delivery passed), landed live and is in `R/b-l6/after/commits.json`; S4 failed only because the driver's watch never set `run.stopCommit`. S4 now reads the recorded commits and passes live; the stand-in carries only B-S and B-F.*
  - B-D: the review named the done items as a range ("done items 1-6"), and the verifier's pattern takes only single items. That is a verifier defect.
- **Run (c), 1 session (32 of 34):**
  - The T planner (Sonnet 5.5 medium) was shown `change.write`'s Execution direction step, but wrote no section.
  - Its own plan review, check (j), correctly found that the owner's "keep its execution and review in this session if the procedure allows it" was not in the plan.
  - The way back to the plan is `review.dispose`, which belongs to C6, so the change is held there. That stop is the agreed behaviour of a route into C6.

### Stage 2 disposition (cycle 1 of 2 for this blocker; no owner question)

- **A correction within D14**, which already says "With no direction the section reads 'none'":
  - `plan-readiness` refuses a `design.md` that has no `## Execution direction` section.
  - A missing section then stops the writer before review, instead of after it.
- **A verifier correction:** B-D accepts a named range. `b-l6` is rescored from its records, with the change disclosed. S4 is reported with the stand-in rows. *(Corrected at Change Review round 1: S4 passes live; see RF1 above and `evidence.md`.)*
- **One repeat of run (c),** at most 1 session (33 of 34). A miss is a failed row returned by name.
- **Routed:**
  - The helper gap (a change's executor cannot `return`) is recorded for delivery review as a follow-up.
  - The usability faults from `b-l6`'s failed tool calls wait for the owner's answer: the change name taken from the label, the missing-tests message, `rule <action>`, and `record-header`'s label.
- **Coverage:** `bounded`. In context, the corrected D14 and task 11.3 were read against the records. `validate --strict` passes. **Stable.**

## Round 10: the owner adds four usability fixes

- **Source:** the owner watched `b-l6` and saw "tons of failed tool calls … mostly filaed attempts to update ledgers and use osgk commanse tc". Of 113 calls, 22 failed. About half were guards working as intended, and twelve came from four usability faults. Planner's report and recommendation are in the conversation of the planner session `c7081bec`.
- **Owner decision:** "yes add them for sure." This approves all four fixes in this change, including `record-header`'s label mismatch, which the planner had offered to route to C6.
- **Disposition:** task 11.7, with its checkers in 11.8. They come after the live runs, so no run sees a changed kit. No new meaning: each fix makes an existing command accept what its contract already implies, or print a better refusal.
- **Coverage:** `bounded`, in context. `validate --strict` passes. **Stable.**

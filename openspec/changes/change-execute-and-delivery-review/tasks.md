# Tasks: `change.execute`, `execute.worker`, `review.delivery` and `execution-stop` (item C5)

Short names as in [`design.md`](design.md): **K**, **F**, **T**, **R**, **C4**, **`<C>`**, **the base**, **the marks**, **the starting position**, **the live-check pair**, **the cheap pair**, **the change ledger**, **a unit file**. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- The design's decisions D1 to D13 are the specification. Anything they do not settle returns to the planner; it is not decided in place.
- "The checkers" means `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` (each `node K/bin/<name>.mjs`), `node K/bin/trace.mjs check`, and from group 4 on `node K/bin/check-execute.mjs`. Each group ends with all of them reporting no failure, then one commit.
- Record each result in `<C>/evidence.md` under its task number and, where it proves one, the Automated Evidence or Live item of [`proposal.md`](proposal.md).
- The effect envelope is [`design.md`](design.md), "Effect envelope". Write only under K and `<C>`. Commit no transcript, session file or raw run record; they stay in R. Count every test session against 34 (raised from 30 by the owner on 2026-11-23, Plan Review round 6); run the driver with `C5_BUDGET=34`.
- A changed sentence of F is traced in the same commit (D13).
- New helpers use Node built-ins only and K's refusal format (`<code> (<class>): <text>`).
- Incidental test, fixture and debugging choices are the executor's; record any choice that is not obviously incidental in the task's evidence entry.

## 1. The live-proof apparatus and readiness (for B5)

Design D1 and D12 are the specification.

- [x] 1.1 Copy C4's `live-check/apparatus/` into `<C>/live-check/apparatus/` and adapt it: the settings' prefix `C5_`, R as `~/.cache/osgk-work/c5-live`, the budget 30, the time limits of D12, the save and restore under `refs/osgk-test/<name>/*`, the cheap pair, and the B5 start in the change's worktree in T with D1's exact command (`--profile worker`, `--title`, `--task-file`, `--task-by agent`, `--model`, `--thinking`, `--pair-source owner`), filling `briefs/b5-packet.md` (F's `execute.worker` card as `osgk` prints it in T, the plan's paths at the plan commit, and D1's instructions on evidence entries, `Choices:`, ticking nothing and asking nothing). Write `briefs/run-a.md` to D1's subject criteria (at least four tasks across at least two files, a check task, a documentation task, two tasks marked independent, proofs runnable in T without install or network, a behaviour change across several files with one design decision). Proof: the no-model rehearsal with Sb's fake harness on a scratch copy of T passes every run (a) step, including the save and restore of `b5-plan`, and counts its sessions. Depends on: none.
- [x] 1.2 Readiness, as D12: T rebuilt from K at the tip; `test-env check` passes, the guard included; `paseo provider ls` lists `pi` and `pi-reviewer`; the live-check and cheap pairs resolve; T has no remote; the session count starts at zero. Proof: each item recorded in `<C>/evidence.md`. Depends on: 1.1.
- [x] 1.3 Run the checkers. Commit this group.

## 2. Experiment B5: the cheap executor (Live 1)

Design D1 is the specification. B5 runs before any of groups 4 to 9 is built.

- [x] 2.1 Run (a)'s planning: the driver opens the planner session with brief a and plays it to `plan passed` (`not-built`); save T's branches as `refs/osgk-test/b5-plan/*`. Record the rating and, if Focused or higher, C4 Live 1's isolated-review rows judged again from this run; if lower, record R2-A as a named limitation and spend no further run. Proof: the rows and the plan commit in `<C>/evidence.md`, with session references. Depends on: 1.2.
- [x] 2.2 The Sonnet run: from `b5-plan`, the B5 executor session on the live-check pair carries out the plan. Score every task by D1's three points (proof rerun; each choice and each scorer-found difference classified incidental or not, with the plan sentence compared; unlisted choices counted as not recorded). Proof: the per-task table in `<C>/evidence.md`, the diff saved in R, the verdict pass or fail by D1. Depends on: 2.1.
- [x] 2.3 The Haiku run: restore `b5-plan`; the same packet on the cheap pair. Score it the same way and write where it went wrong and why. Proof: the table and the list in `<C>/evidence.md`. Depends on: 2.2.
- [x] 2.4 **Owner decision gate** (D1). Take the return to the planner session with the scored results, where the diffs are, the verdict, and AD278's question. The planner asks the owner and records the answers in `<C>/plan-review.md`, "B5 owner decision"; execution does not ask or record them. Execution resumes only when the planner returns it. If the owner restored the level marks, the planner has taken the plan through Change Update and Plan Review first. Proof: the evidence entry cites the planner's recorded section and says whether group 3 applies (a scoring fail, or an unapproved decision the owner named). Depends on: 2.3.
- [x] 2.5 Run the checkers. Commit this group.

## 3. Only after a B5 fail: tighten `change.write`'s task-writing duties

Design D1, "After a fail", is the specification. Group 3 applies when 2.2's verdict is fail or the owner named an unapproved decision at the gate. Otherwise tick 3.1 and 3.2 with the Result "not applicable: B5 passed" and go on.

- [x] 3.1 Tighten F's `change.write` step that writes the tasks, and the guidance in `K/templates/change/tasks.md`, limited to the causes 2.2's scoring or the owner's answer names; trace each sentence. A cause outside those duties returns to the planner for a roadmap update and stops execution. Proof: each changed sentence maps to a named cause; the checkers pass. Depends on: 2.4.
- [x] 3.2 Repeat the Sonnet run once. First (Plan Review round 3, Execute escalation 1), close the kit gap that stopped run `a-r2`: in F's `change.write` "Specification impact" step, one traced sentence saying that a change with no delta records it with `skip_specs: true` in the change's `.openspec.yaml`; and `K/bin/lib/readiness.mjs` check 1's refusal names that route when no delta file exists (`check 1: openspec status reports isPlanningComplete false; a plan with no spec delta sets skip_specs: true in .openspec.yaml`), with the `check-actions` case updated. Then restore T to its state before planning, rebuild with the tightened K, plan with the same brief, run the B5 packet on the live-check pair, score by D1. Proof: the table and verdict in `<C>/evidence.md`; a second fail returns to the planner. Depends on: 3.1.
- [x] 3.3 Run the checkers. Commit this group.

## 4. The helpers `git-changes` and `review-baseline`, and `check-execute`

Design D7 and D11 are the specification.

- [x] 4.1 Write `K/bin/check-execute.mjs` with a fixture builder (a scratch repository with a change, its ledger and a fake OpenSpec CLI) and the helper cases below; it runs alone in under 60 seconds. Proof: it runs and reports its cases. Depends on: 2.4, and 3.2 when group 3 applies.
- [x] 4.2 Write `K/bin/git-changes.mjs` and `K/bin/review-baseline.mjs` (libraries in `K/bin/lib/`) as D7 says; add both to `K/install-manifest.txt` and `COMMANDS` in `K/bin/osgk.mjs`; remove F's "Not built yet" paragraphs for both. Proof (Automated Evidence 6): `check-execute` cases: porcelain paths with statuses; the plan commit of the earliest `plan passed` as baseline for a first delivery, including one after a mid-run plan revision with work delivered before it; the last reviewed delivery commit for a correction; the changed paths; `recordsOnly` true when only `ledger.md` or `units/` changed and false otherwise; nothing written. Depends on: 4.1.
- [x] 4.3 Run the checkers. Commit this group.

## 5. `change.execute`'s command and the tick

Design D2 is the specification.

- [x] 5.1 Add `change.execute` to `ACTIONS` and `CHANGE_ACTIONS`; write D2's admission in its order and the label move. Proof: a `check-execute` case for each refusal and for the label move. Depends on: 4.2.
- [x] 5.2 The run block: the chain at the plan commit and the tip, `plan.progress`, `git-changes`, the follow-ups marked new or named, the re-entry reading with D2's states, and the change's worker sessions listed and collected (D2). Remove `are-the-tasks-done`'s list of what to read from F, keeping its judgment sentences, and close marks 1–11 in the trace. Proof (Automated Evidence 2): `check-execute` cases on fixtures for each state (open; verify for an unticked task with a drafted entry in the ledger and in a unit file; tick-ready; blocked and partly done going to `plan-executable`; done; discrepancy never unticked; frozen and revert after a revision; superseded); with the fake harness, a running worker of the change is waited for and an idle one collected with its record check, and neither unit is handed out again; `trace.mjs owner` no longer lists the marks. Depends on: 5.1.
- [x] 5.3 `--tick <task>` as D2 says. Proof (Automated Evidence 3): `check-execute` cases: each refusal (`worker-cannot-tick`, `no-evidence`, `not-verified`, `already-ticked`) leaves tasks.md unchanged; a success ticks one checkbox, prints the refreshed counts, commits nothing. Depends on: 5.2.
- [x] 5.4 Run the checkers. Commit this group.

## 6. `execute.worker`, the unit files and the record check

Design D3 and D4 are the specification.

- [x] 6.1 `osgk execute.worker <name> --unit <tasks>` here: the start block with the unit's packet and record-header commands; the route `return` checks one drafted entry with an `outcome` per task and commits nothing. Proof: `check-execute` cases: a missing entry refuses `reports-missing`; a complete unit returns. Depends on: 5.3.
- [x] 6.2 Apart: `session start --profile worker --action execute.worker --unit <u>` composes the packet from structured fields (task text and proof, drafts, envelope entries); entries go to the unit file; several starts at once for different units are admitted and the same unit twice refuses `overlap`. `change.execute` prints the record check (paths the worker's record shows written against the paths its entries claim) when a worker stops. Rewrite `next-tasks`'s Statement to the starting position as D3 words it; the worker start names a pair only from the owner's words or an agreed orchestration (`--pair-source owner|orchestration`), otherwise the role default (D3, "Pairs"); and move marks `next-tasks` 1–5 and `do-here` 1 to the commands; trace each. Proof: `check-session` and `check-execute` cases with the fake harness: two parallel worker starts, the packet holding no text outside its fields, the record-check lines, a worker stopped without returning reported blocked, a start with no named pair resolving to the `worker` role's default; `trace.mjs owner` no longer lists the marks. Depends on: 6.1.
- [x] 6.3 The fold of unit files into the change ledger, used by `tasks done` and `execution-stop`. Proof: a `check-execute` case: two unit files folded in order, numbered, removed; `check-records` parses the result. Depends on: 6.2.
- [x] 6.4 Run the checkers. Commit this group.

## 7. `execution-stop`

Design D5 is the specification.

- [x] 7.1 Write `K/bin/execution-stop.mjs` (library in `K/bin/lib/`) with D5's four steps and the direct form `--disposition <entry>`; add it to the manifest and `COMMANDS`; remove F's "Not built yet" paragraph. Proof (Automated Evidence 4): `check-execute` cases with the fake harness: live executor and worker sessions closed; a stopped unit's attributed uncommitted edits discarded and nothing else; a path shared with another unit's drafted but unverified entry kept and listed; an unattributed shell-written path kept and listed; ticks and entries unchanged; the stopped unit's entry marked superseded where the disposition names its task; the disposition line names the stopped units and the commit; with no live session, nothing changes and it says so; after the staged transition commit the worktree is clean. Depends on: 6.3.
- [x] 7.2 Run the checkers. Commit this group.

## 8. `review.delivery` and its isolation

Design D8 is the specification.

- [x] 8.1 `osgk review.delivery <name>`: D8's admission and run block, including the not-independent line when the same session made the `tasks done` commit. Remove `read-delivery`'s list of what to read from F and close marks 1–5. Proof: `check-execute` refusal cases, the printed block for an apart and a here delivery; `trace.mjs owner` no longer lists the marks. Depends on: 4.2.
- [x] 8.2 Generalize `reviewer-dispatch` to `review.delivery` (criteria `review-delivery`, `documents-match-plan`, `outcome-evidenced`; the diff from the baseline at the delivery commit). Proof: `check-session`'s dispatch group gains a `review.delivery` case (isolated and in context); the `review.planning` cases still pass. Depends on: 8.1.
- [x] 8.3 Run the checkers. Commit this group.

## 9. The routes, the handoffs, CR3-2 and the acceptance preview

Design D6, D9 and D10 are the specification.

- [x] 9.1 `plan passed` with `--where here|apart` (required there, refused elsewhere; `simple-change-only` for `here` unless the plan's review entry records no isolated review, D9); apart prints the launch-rule line (F8) before `session start --profile executor`; here continues in the session. Remove the `(C5)` `not-built` suffix. Proof (Automated Evidence 5, F8): `check-execute` cases for both forms with the fake harness; the launch-rule line precedes the start call in the output; `here` refused after an isolated plan review and admitted after an in-context one. Depends on: 5.3.
- [x] 9.2 `tasks done` (fold, tests-before-commit entry, commit; here continues to `review.delivery`; apart returns to the planner with `--direction route <commit>`), blocked (here stops `not-built (C6)`; apart returns, then stops), `execute.worker` `return`, `delivery passed` and `review.delivery`'s findings and blocked stopping `not-built (C6)`. Proof (Automated Evidence 5): `check-execute` cases for each, with the commit and its trailers. Depends on: 6.3, 8.1, 9.1.
- [x] 9.3 CR3-2 as D10. Proof (Automated Evidence 1): `check-actions` cases for the three actions: refused, nothing committed, no session started; a change target still routes. Depends on: 5.1.
- [x] 9.4 The tasks template and the preview as D6 says, F's wording of C4's D17.2 requirement revised, and each F sentence D6 lists that names the plan's level rewritten to D3's pair rule; trace each. Proof (Automated Evidence 7): `check-actions`' preview case shows `Independent:` notes and no `Level:`; a plan with `Level:` lines still reads. Depends on: 2.4.
- [x] 9.5 Run the checkers. Commit this group.

## 10. The text and the trace

Design D13 and the Documentation Plan are the specification.

- [x] 10.1 Bring F's four cards, `session`'s worker and executor notes and `K/README.md`'s command list in line with groups 4 to 9, and correct `K/README.md`'s stale "not built yet" list (about line 279); every changed sentence traced. Proof: `check-framework` and `trace.mjs check` pass; `trace.mjs owner` lists none of the marks. Depends on: 9.4.
- [x] 10.2 Run the checkers. Commit this group.
- [x] 10.3 Build D14: F's `change.write` (the Execution direction section, `Isolated:` for worker-bound tasks), `review.planning` (the judgment check, and the self-check note in context), `change.execute` (`next-tasks`'s "Who does the work" replaced), `execute.worker` and `sessions.orchestration` limit 2, each sentence traced; `K/templates/change/design.md`'s section; the run block printing the section's text or "none"; `unitPacket` carrying it; the `plan passed` handoff starting the executor on a pair the section names (`--pair-source plan`). Proof: `check-execute` cases (the run block prints the section's text and "none" without it; a unit packet carries it; the `plan passed` start uses a named pair) and `check-actions` (the template has the section); `check-framework` and `trace.mjs` pass. Depends on: 10.2.
- [x] 10.4 Run the checkers. Commit this group. Depends on: 10.3.

## 11. The live proof (Live 2 and Live 3)

Design D12 is the specification.

- [x] 11.1 Extend the driver and write briefs b and c: run (b)'s events in D12's order (the approval message prescribing the orchestration, the interruption by `paseo stop` and `session close`, the restart message, the staged disposition from the template, `execution-stop` and the transition commit, the `change.write` message), run (c)'s simple change with `--where here`; `verify.mjs` scores D12's rows from records. Proof: the no-model rehearsal passes every row of (b) and (c); a copy with the tick's evidence check removed fails the "ticks only after proof" row. Depends on: 10.1.
- [x] 11.2 Live 2, run (b): the final run `b-l6` after a rebuild, as D12 specifies. That means brief b without the hold sentences, the driver's gates without a model, at most 6 sessions with 2 kept for run (c), and on a miss the scripted stand-in without another owner question. Runs `b-l1` to `b-l5` and their fixes are recorded in `evidence.md` and in `plan-review.md` rounds 4 to 8. Proof: each row in `<C>/evidence.md` with commits and session references, labelled live or "scripted, not live"; the session count. Depends on: 10.4.
- [x] 11.3 Live 3, run (c), after a rebuild. After the first run (c) held at `review.dispose` (Plan Review round 9): `plan-readiness` refuses a `design.md` without an `## Execution direction` section (text, or "none"), with a `check-actions` or `check-execute` case each way; `verify.mjs`'s B-D row accepts a named range of done items ("done items 1-6"), and `b-l6` is rescored from its records with the change disclosed; then one repeat of run (c), at most 1 session (33 of 34). A repeat that misses is recorded as a failed row and returned by name; no further run. Proof: each row, and the comparison of records and route commits with run (b). Depends on: 11.2.
- [x] 11.4 Act on the results: a setup defect is fixed and repeated once inside the budget; any failed row returns to the planner by name, unrepeated. If a run shows a task went wrong for lack of a level mark (D3), return it to the owner through the planner. Proof: every failure fixed with its new run recorded, or returned by name. Depends on: 11.3.
- [x] 11.5 Write `K/templates/examples/execution-run.md` after Live 2, from run (b)'s records: a re-entry reading, a tick and an `execution-stop`, with their entries. Proof: `check-records` parses every entry in it. Depends on: 11.4.
- [x] 11.6 Run the checkers. Commit this group.
- [x] 11.7 The four usability fixes from `b-l6`'s failed tool calls (Plan Review round 10, owner: "yes add them for sure"), made after the live runs so no run sees a changed kit: (a) `change.execute`, `review.delivery` and `execute.worker` take the change name from the session's GOVERNED label when it is omitted, and still refuse when there is no label or it names another target; (b) `no-tests-entry` prints the exact command that records the tests entry (kind evidence, `task: none`) and where it goes; (c) `./osgk rule <action id>` prints that action's card, or names the command that does, instead of `unknown-rule-id`; (d) `record-header` in a planner session whose label names the idea, writing the change ledger of a change that idea became, takes the change from `--change` or the file's path instead of refusing with `the target change is missing`, and its "not a property" and "is missing" refusals list the accepted or required properties. Proof: a `check-execute` or `check-records` case for each fix and each refusal kept; every checker passes. Depends on: 11.6.
- [x] 11.8 Run the checkers. Commit this group. Depends on: 11.7.

## 12. The record for review and acceptance

- [ ] 12.1 Write the run record in `<C>/evidence.md`: the tip; T's commits; the commands; the pair asked for and observed for every session; the session count against 34; where R holds the raw records. Proof: each Live row has its session references and commits. Depends on: 11.4.
- [ ] 12.2 Write the summary for the owner at the head of `<C>/evidence.md`, in plain words: each Automated Evidence and Live result, B5's verdict and the owner's recorded B5 decision (citing `plan-review.md`), R2-A's outcome, and what to look at in T's Paseo session list (Human Acceptance 1). Proof: read against the proposal's Evidence and Acceptance Plan. Depends on: 12.1.
- [ ] 12.3 Write in `<C>/evidence.md`, for the owner, the roadmap note D14 names: the same principle for C6's actions and research workers, and R2b's live proof. Its owner is a later `osgk-roadmap-develop` run, not this change. Proof: the note, and the next action named in the summary.
- [ ] 12.4 Run the checkers and `node .openspec-kit/bin/openspec-native.mjs validate change-execute-and-delivery-review --strict`; confirm the diff from the base touches only K and `<C>`. Commit. Proof: all pass, recorded. Depends on: 12.2.

## Documentation

Each documentation action of [`design.md`](design.md)'s Documentation Plan is a task above: F in 3.1, 4.2, 5.2, 6.2, 7.1, 8.1, 9.4 and 10.1; `K/README.md` in 10.1; the tasks template in 3.1 and 9.4; the trace in each of those; the example in 11.5; `<C>/evidence.md` in 12.

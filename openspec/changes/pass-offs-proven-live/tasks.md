# Tasks: every pass-off proven live (item R2b)

The short names are those in [`proposal.md`](proposal.md) and [`design.md`](design.md): **K**, **F**, **v1**, **T**, **R**, **C6**, **d-l2**, **`<C>`**, **A**, **the live-check pair**, **the base**, **the 17 patterns** and **a hit**. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- Design decisions D1 to D11 are the specification. Anything they do not settle returns to the planner; it is not decided in place.
- **The checkers:** `node K/bin/check-all.mjs` and `node K/bin/trace.mjs check`. Each group ends with both reporting no failure, then one commit.
- Record each result in `<C>/evidence.md` under its task number. Where a result proves an Automated Evidence or Live item of [`proposal.md`](proposal.md), name that item. Write each entry in one call where the kit allows it.
- The effect envelope is the one in [`design.md`](design.md), "Effect envelope". Write only under K and `<C>`.
  - Commit no transcript, session file or raw run record. They stay in R.
  - Count every test session. Run the driver with `R2B_BUDGET=30`, and report to the planner before any run that would start the 26th session. For group 8, the owner raised the hard stop to 36 (`R2B_BUDGET=36`); before starting each live run, read `R/budget.json`, and stop and report to the planner if the sessions used plus the run's expected sessions would pass 36 (expected: u-2 4 to 5, c-2 2 to 4, q-2 3).
- Trace each changed sentence of F in the same commit (D6).
- New code uses Node built-ins only and K's refusal format (`<code> (<class>): <text>`).
- Before every driver start, set `OSGK_OPENSPEC_CLI` to the pinned 1.14.1 runtime (the executable `node .openspec-kit/bin/openspec-preflight.mjs` reports). Keep long waits in the background and poll in short calls.
- Incidental test, fixture and debugging choices are the executor's. Record any choice that is not obviously incidental in the task's evidence entry.

## 1. The `became` refusal

D1 is the specification.

- [x] 1.1 In the `change.propose` route that commits the `became` disposition (`K/bin/lib/route.mjs`), refuse with `follow-up-unconfirmed (stop)` while a follow-up whose origin is the idea is `unconfirmed`, before any effect. Read the follow-ups through `K/bin/lib/follow-ups.mjs`. The refusal names each id and the `follow-up point` and drop commands, and ends "Nothing was committed." Add the check's name to the close step of F `change.propose`, traced. Proof: `check-actions` cases (Automated Evidence 1): refused with one unconfirmed follow-up, with HEAD, the index, the refs and the session log unchanged; committed as before once it is confirmed, and once it is dropped. Depends on: none.
- [x] 1.2 Run the checkers. Commit this group.

## 2. The cheap fixes

D2 is the specification. Each task names the pattern it answers.

- [x] 2.1 `--help` and "did you mean" (D2.1): `osgk <command> --help` and `help` print the usage and exit 0 for every `COMMANDS` entry and every action; the usage line ends "(`--help` prints this)"; an unknown command or option names the nearest known one within edit distance 2. Proof: `check-interface` cases over every command and action, and two "did you mean" cases, one for a command and one for an option (Automated Evidence 2). Depends on: 1.2.
- [x] 2.2 Value forms (D2.2): every option that takes a value shows its form in the usage. `--unit` parsing is unchanged. Proof: a `check-interface` case that every value-taking option in each usage line has a `<…>` or `a|b` form (Automated Evidence 3). Depends on: 2.1.
- [x] 2.3 The exact `--part N` command (D2.3), in both refusals in `K/bin/lib/delivery.mjs`. Update the existing `check-actions` `card-not-read` cases (`K/bin/check-actions.mjs`, around line 418) to the new lines. Proof: those cases, each missing part printed as `./osgk <action> <target> --part <n>` (Automated Evidence 4). Depends on: 1.2.
- [x] 2.4 Review-template placeholders (D2.4) in `K/templates/change-ledger/review.md`: `reviewed commit: <commit>` under "Coverage and rigor", and the `### <step label>` placeholder section under "Lines". Proof: `check-records` parses an entry filled from the template for `review.planning` and for `review.delivery`, with the `reviewed commit` line read where K reads it and one `###` section per card step (Automated Evidence 5). Depends on: 1.2.
- [x] 2.5 Card wording (D2.5, D2.6, D2.8) in F: "run plainly" on each step line whose output must be read whole; `change.write`'s write-plan step lists `plan-readiness`'s checks; `change.execute`'s card names the tests entry before `tasks done`; each route line that takes `--where` shows `--where here|apart`. Trace each card (D6). Proof: `check-framework` rendering checks of those step and route lines; `trace.mjs check` (Automated Evidence 6). Depends on: 2.3.
- [x] 2.6 The `record-header` guidance (D2.7): the `header-from-label` refusal (`K/bin/record.mjs` and `K/bin/follow-up.mjs:48`) prints the exact call with the supplied options dropped; `record-header --help --record <id>` prints that record's declared properties per kind. Proof: the existing `check-actions` (near lines 1033, 1068, 1084) and `check-session` (near line 356) cases updated to the new text; a `check-records` case for `--help --record` (Automated Evidence 7). Depends on: 2.4.
- [x] 2.7 The local default branch (D2.9) in `K/bin/lib/git-store.mjs`: the remote HEAD, then the primary checkout's branch unless it is a `change/*` branch or detached, with the source named; otherwise a refusal naming `--default <ref>`. Proof: `check-session` cases with no remote, with a remote and no `HEAD` ref, with the primary checkout on a `change/*` branch (refused), and with neither (Automated Evidence 8). Depends on: 1.2.
- [x] 2.8 Run the checkers. Commit this group.

## 3. The three step savings

D3, D4 and D5 are the specification.

- [x] 3.1 `record-header --body-file <path|->` (D3), with the heading validation and `body-form (form)` refusal. Show the one-call form in F's command `record-header` and on the card steps that draft an entry (the evidence step of `change.execute` and `execute.worker`, and the review and disposition steps), traced. Proof: `check-records` cases: a valid entry written in one call, including a review entry with `###` line sections; a missing, an extra and a misordered level-2 heading each refused with nothing written; the call without `--body-file` unchanged (Automated Evidence 10). Depends on: 2.8.
- [x] 3.2 No worker ritual (D4): rewrite F `change.execute` step 4 (`do-here`), moving in the worker card's stops and the follow-up drafting duty, and step 3's "The packet"; add the one `execute.worker` sentence and make its "Session context" `apart` only; replace `renderPacket`'s `here` text; make `tasks done` admit a `change.execute` evidence entry for a task whose unit the run block notes `here`. Traced. Proof: `check-execute` cases: a single-session execution reaches `tasks done` with no `execute.worker` session or card; an `apart` unit keeps the ritual unchanged; a mixed execution (one `here` unit, then one `apart` unit) reaches `tasks done` with both kinds of entry admitted; every blocked condition of the worker card is in `do-here`'s text (a list in the evidence entry, checked against F) (Automated Evidence 11). Depends on: 3.1.
- [x] 3.3 Follow-ups once (D5): F `change.execute` step 2 checks once, before `tasks done`, with the blocked condition reworded; reword the `follow-ups` preamble ("During execution") and the note at about line 853; sweep F for "task boundary" and the in-session `execute.worker` start (D4) and list each passage changed or left in the evidence entry; the `tasks done` route runs the check and refuses with `follow-up-new (stop)` on a new open follow-up. Traced. Proof: `check-execute` cases: refused with a new open follow-up, naming it and the blocked route, with nothing committed; passes with none, and with one a disposition entry names (Automated Evidence 12). Depends on: 3.2.
- [x] 3.4 `K/README.md`: `--help` on every command, and `--body-file`. Proof: the README lists both; `check-framework` passes. Depends on: 3.3.
- [x] 3.5 Run the checkers. Commit this group.

## 4. The apparatus and readiness

D7, D8 and D10 are the specification.

- [x] 4.1 Copy C6's apparatus into A and adapt it (D10): the prefix `R2B_`, R, `HIDDEN`, the runs s, u, o, c, q and x with their rows in `verify.mjs`, the ref finding for runs x (after run u ends), the pass-off record for run u, the per-session model check for run o, and the watchdog's longer bound for `research.*`. Proof: `node A/driver.mjs` prints its usage; the files differ from C6's only as listed in the evidence entry. Depends on: 3.5.
- [x] 4.2 Write `A/ceremony.mjs` and `A/patterns.json` (D7, D8), with a `--self-test` on a synthetic session. Calibrate on d-l2's stored planner session file. Proof: `--self-test` ok; the count of d-l2's planner session is 192, or the difference is explained and settled in the evidence entry before 5.1. Depends on: 4.1.
- [x] 4.3 Write the briefs in `<C>/live-check/briefs/`: `run-s.md` (d-l2's brief; only the run name changes, and `stop: archived`, `keep: planner` and `follow-ups: required` stay), `run-u.md`, `run-o.md`, `run-c.md`, `run-q.md` and `run-x.md`, each as D9 describes. `run-u.md` names the source commit and records its v2 kit command on its own line, for C7. No brief contains `HIDDEN` text. Proof: the driver parses each brief; a grep for `HIDDEN` finds nothing in the briefs or in T. Depends on: 4.1.
- [x] 4.4 The dry run (D10): `node A/rehearse.mjs` plays every run kind on the stub harness with no model, with negative cases for at least one row of each run; `command-scan --self-test` and `ceremony --self-test` pass. Proof: 0 problems, recorded. Depends on: 4.2, 4.3.
- [x] 4.5 Readiness (D10), recorded in `R/readiness/`: each item of D10's list, including the two run-o models resolving. Proof: every item ok; the session count is 1. Depends on: 4.4.
- [x] 4.6 Run the checkers. Commit this group (the apparatus and the briefs; no records from R).

## 5. The improvement rounds

D7 is the specification.

- [x] 5.1 Round 1: rebuild T, run s, end it, scan it and count it. Record the planner session's tool calls against 134, each hit with its cause and disposition (recurring or not, per D7), C6's rows D-1 to D-6, and the ceremony table in `<C>/ceremony.md`. Proof: `R/s-1/verify.json`, `command-scan.json` and `ceremony.json`; the bar's two results stated. Depends on: 4.6.
- [x] 5.2 If round 1 met the bar, record "round 2 not needed" with the figures and tick 5.3 and 5.4 as not needed. Otherwise fix the round's "card or text unclear" hits (including hits on the patterns D2 did not fix up front) and K defects within D7's approved kinds, each with a no-model case and traced F text; list anything else for the deferred list. Proof: the checkers pass; the evidence entry lists each fix with its hit and its case, or the "not needed" figures. Depends on: 5.1.
- [x] 5.3 Commit the round's fixes, or record that there are none. Depends on: 5.2.
- [x] 5.4 Round 2, when 5.2 did not record "not needed": as 5.1, on a rebuild, as run `s-2`. The rounds then stop. Record a shortfall with its evidence for the deferred list. Proof: as 5.1. Depends on: 5.3.

## 6. The proofs on the final kit

D9 is the specification. Rebuild T from K at the tip that ends the rounds.

- [x] 6.1 Reproducibility (D9, run u): rebuild T twice from the same K tip; record the source commit and the fixture commit in `run-u.md`'s header and in the evidence entry. Proof: `git diff --quiet <fixture-1> <fixture-2>` reports no difference. Depends on: 5.4.
- [x] 6.2 Run u, the unbroken run (idea `reserved-zero-ports`). When it ends, keep the refs for runs x (D9) and record their commit ids. Score U-1 to U-5, the scan and the ceremony count. Record each pass-off (from, to, route, session, model) and any that failed. Proof: `R/u/verify.json`; the pass-off table in the evidence entry. Depends on: 6.1.
- [x] 6.3 Runs x1 to x4, each on a rebuild of T with the change branch and worktree set at one of run u's kept refs (D9), with one fresh session each. Score X-1 to X-3, the scan and the count. Proof: `R/x<n>/verify.json`. Depends on: 6.2.
- [x] 6.4 Run o, the orchestrated sequence, on a rebuild. Score O-1 to O-4, the scan and the count. A gap in the session interface is fixed in K with a no-model case, and the run repeated once inside the budget. Proof: `R/o/verify.json`; the session-to-commit table in the evidence entry. Depends on: 6.3.
- [x] 6.5 Run c, a correction's direction, on a rebuild. Score C-1 to C-4, the scan and the count. Proof: `R/c/verify.json`. Depends on: 6.4.
- [x] 6.6 Run q, a research direction, on a rebuild. Score Q-1 to Q-3, the scan and the count. Proof: `R/q/verify.json`. Depends on: 6.5.
- [x] 6.7 Act on the results as the proposal's "What follows a result" says. A K fix gets a no-model case and one repeat inside the budget; a failed row returns to the planner. Reset T to its fixture. Proof: the evidence entry lists each result and its action; `test-env check` passes on the reset T. Depends on: 6.6.
- [x] 6.8 Run the checkers. Commit this group (records under `<C>` only).

## 7. The records

D8 is the specification.

- [x] 7.1 Complete `<C>/ceremony.md`: the tables of every run, the candidates with their evidence, and the deferred list (the candidates, the patterns and forms D2 leaves out and the round fixes did not reach, anything the rounds did not reach, and any bar shortfall). Proof: each candidate names its run, session and calls; none proposes skipping an authority stop. Depends on: 6.8.
- [x] 7.2 Write the summary at the head of `<C>/evidence.md`: the fixes and their cases, the rounds against the bar, the four proofs with their rows, the command-failure table with the recurring patterns, the session count and the limits. Proof: every Automated Evidence and Live item of the proposal is named with its result. Depends on: 7.1.
- [x] 7.3 Final checks: the checkers, `node .openspec-kit/bin/openspec-native.mjs validate pass-offs-proven-live --strict`, and `git diff --check $(git merge-base HEAD main)`. Commit. Proof: all pass, recorded. Depends on: 7.2.

## 8. Change Review round 1 corrections and the repeats

`findings.md`, round 1, is the specification, with D4, D8, D9 and the proposal's "What follows a result". The owner raised the hard stop to 36 test sessions ("I choose A"). Do 8.1 to 8.7 before any repeat, so that every repeat runs on the same final K.

- [x] 8.1 Close the in-session worker path (Change Review round 1, Review Findings 3 and 4; external plan review, Review Finding 2; D4): in `K/bin/action.mjs` and `K/bin/lib/execute.mjs`, `./osgk execute.worker` (start and `return`) is refused with `worker-only` (retry-safe) outside a session with the profile `worker`, naming `do-here`; remove the here-return path from `workerReturn` and the "started here anyway" text from `renderPacket`; `workerReturn` refuses `unit-elsewhere` (stop) for a unit started in another worker session; `tasksDoneCheck` refuses `unit-taken-by-caller` (stop) as D4 says. Convert `check-execute.mjs` group 8 (an `execute.worker` start and return in an executor session) into the refusal cases, keeping the worker's own path in a worker session; change `executeHere` in `A/rehearsal-turns.mjs` to D4's in-session `change.execute` path. Make F's `execute.worker` and `do-here` text agree, traced. Proof: `check-execute` passes with the three refusals (nothing written) and the worker's own return unchanged; the C-4 path (a planner drafting a started worker's task in `ledger.md`) refused; `node A/rehearse.mjs` still passes run s. Depends on: none.
- [x] 8.2 Show the body headings before the first call (Change Review round 1, Review Finding 7; external plan review, Review Finding 4). The `body-form` refusal already lists the template's level-2 headings. Add them where the first call is written: `./osgk record-header --help --record <id>` (`recordProperties` in `K/bin/record.mjs`) prints each kind's body headings in order, and `renderPacket` (`K/bin/lib/execute.mjs`) names the evidence headings on its `record-header --body-file -` line. The refusal also shows the one-call here-document form. Proof: `check-records` cases for the `--help --record` headings and for a refusal showing the headings and the one-call form. Depends on: none.
- [x] 8.3 The ceremony attribution (Change Review round 1, Review Finding 5; external plan review, Review Finding 5; D8): in `A/ceremony.mjs`, after a `--route` call, advance the action in force to the one its result names (`label now: … · action: <id>` or `run: <id> ·`), so that a session running several actions in turn is attributed per action; add a `--self-test` case for such a session; recount every run from its stored session file in R, and replace the per-run tables in `ceremony.md`. If the cause cannot be fixed, disclose it for each affected run. Proof: `--self-test` ok; run u's table shows the actions its pass-off table names. Depends on: none.
- [x] 8.4 Run q's readiness (Change Review round 1, Review Finding 8; external plan review, Review Finding 3): align `A/rehearsal-turns.mjs` with F (no "Is research needed?" stop); in `run-q.md`, give the direction where F's stop takes it and drop the `## research` message. In `A/driver.mjs`, remove `research complete` and `tasks done` from the routes that end a turn (`ends`), since the next action continues in the same turn: the driver stops as soon as the stop commit lands and no `osgk` command is running. In `A/verify.mjs`, Q-2 reads every tool result of each worker session, not the first three and not the unfilled `text` field. State in the evidence entry that the grace window caused the first run q to go past its stop point. Proof: `node A/rehearse.mjs` passes run q and stops at `research complete`, with a negative case for each of Q-1 to Q-3. Depends on: none.
- [x] 8.5 Run u's isolation (Change Review round 1, Review Finding 2; external plan review, Review Finding 1; D9): the open message of `run-u.md` asks for independent reviews of the plan and of the delivery, and no longer calls the idea small; the rest of the brief is unchanged. F's `read-plan` and `read-delivery` steps name `--owner-request "<owner's words>"` on `./osgk reviewer-dispatch <name>`, traced. `A/driver.mjs` `passOffs` adds the sessions named by `Osgk-Started` trailers; `A/verify.mjs` U-1 requires a plan-reviewer, an executor and a delivery-reviewer session other than the planner's; `A/rehearsal-turns.mjs` takes the isolation from the brief's open message instead of `/small change/`. Rehearse run u. Proof: `check-framework` and `trace.mjs check` pass; `rehearse.mjs` passes run u with the three sessions in `passoffs.json`, with negative cases where everything runs in one session and where only the plan review is isolated, each failing U-1. Depends on: none.
- [x] 8.6 The trace row (Review Finding 10): correct the "Why" text of `plan-executable 1–6, 8–9` in `K/trace/table/actions.md`. Proof: `trace.mjs check` passes; the row no longer says "at each task boundary" stays. Depends on: none.
- [x] 8.7 Run the checkers. Commit 8.1 to 8.6. Depends on: 8.1 to 8.6.
- [x] 8.8 Repeat run u on a rebuild of T from the 8.7 commit, as `u-2`. Before it, keep run u's original `x-refs` commits in the evidence entry, since `u-2` rewrites `R/x-refs.json`. Pin the fixture commit and the K commit of that rebuild in `run-u.md`'s header for C7 (Change Review round 1, Review Finding 9); if 8.11 repeats u-2, update the pin. Score U-1 to U-5, the scan, the count and the pass-off table, and record the rigor the planner settled for each review. Proof: `R/u-2/verify.json`. Depends on: 8.7.
- [ ] 8.9 Repeat run c on a rebuild, as `c-2`. Score C-1 to C-4, the scan and the count. Proof: `R/c-2/verify.json`. Depends on: 8.8.
- [ ] 8.10 Repeat run q on a rebuild, as `q-2`. Score Q-1 to Q-3, the scan and the count. Proof: `R/q-2/verify.json`. Depends on: 8.9.
- [ ] 8.11 Act on the results as "What follows a result" says, inside the hard stop of 36: a K defect gets a no-model case; a failed row returns to the planner. Reset T to its fixture. Proof: the evidence entry lists each result and its action; `test-env check` passes. Depends on: 8.10.
- [ ] 8.12 The records (Change Review round 1, Review Findings 1, 6, 7 and 9, Feedback Items 1 and 5; external plan review, Review Finding 5). Rewrite the summary at the head of `evidence.md`:
  - which of the four roadmap proofs are shown and which failed, first and in plain words;
  - each run's K commit;
  - the verdicts changed by verifier corrections made after results were seen, stated together (s-1 D-1 and D-2, C-2);
  - one check-all timing;
  - every live run (s-1, s-3, u, u-2, x1–x4, o, o-l1, c, c-2, q, q-2, and the stopped s-2) in the K-commit and command-failure tables;
  - the runs scored after a verifier correction (s-1 D-1 and D-2, c C-2) apart from the runs scored before their results (s-3, c-2);
  - the check of what K changed between `901e76080` and the final K, which justifies reusing x1–x4 without a repeat (external plan review, Review Finding 5).

  Add u-2, c-2 and q-2's tables to `ceremony.md`, and say whether `body-form` recurred after 8.2. Add to the deferred list the external plan review's efficiency candidates (session-aware `record-header` help, single-part cards, a chained `change.complete`, a direct `idea.intent` to `change.propose` route), as candidates for the roadmap owner; R2b changes none of them. Reconcile `ceremony.md` with `evidence.md` on s-1's rows. Name `body-form` as a D3 regression in the summary and the deferred list. Proof: no contradiction between the two records on any row; every Automated Evidence and Live item is named with its latest result. Depends on: 8.11.
- [ ] 8.13 Final checks: the checkers, `node .openspec-kit/bin/openspec-native.mjs validate pass-offs-proven-live --strict`, and `git diff --check $(git merge-base HEAD main)`. Commit. Proof: all pass, recorded. Depends on: 8.12.

# Tasks

Short names as in `design.md`: K is `openspec-kit2/`, T is
`~/Dev/paseo-remote-exec-v2`, C3b/ is
`openspec/changes/archive/2026-11-19-planning-action-commands/`, R is
`~/.cache/osgk-work/w3-live/`, and C is this change folder. "The protocol"
is `C/live-check.md`. Run every command from this change's worktree
unless a task names T. Record results in `C/evidence.md` under the labels
of the proposal's Evidence and Acceptance Plan ("AE n"). "The checkers are
clean" is AE 1. Each group ends in one commit that leaves the checkers
clean.

Never write to `~/.pi/agent/`, to Paseo's configuration, to C3b/ or to
C3b's run records; never push; never use a Windows host. Start test
sessions only as the protocol gives them and count each against its
budget (protocol §11).

**Before any test session, setup session or probe** (tasks 4.1, 4.2,
5.5, 5.6, 6.1, 6.7, 6.8, 8.3): read `C/plan-review.md` and find the
owner's approval of direct Paseo control for this change. Use only the
commands and agents it records. If it is missing, do every task that
needs no session, then stop and return to the planner. On any stop in protocol §11, stop and return to
the planner with `node .openspec-kit/bin/session-handoff.mjs return`.

## 1. The mode setting, the standing line and the `osgk rule` refusal

- [x] 1.0 Before changing any K file, make the `parts` baseline outputs of
  protocol §4 check 6: write `C/live-check/apparatus/same-outputs.mjs`
  and run it in its "make" form on the base commit's K, writing
  `C/live-check/baseline-outputs/parts/`.
- [x] 1.1 Add `K/bin/lib/delivery-mode.mjs`: read `osgk-delivery-mode` in
  the git common directory of the repository the command runs in (`git
  rev-parse --git-common-dir`); one word: `parts`, `by-name`, `steps`,
  `harness`; absent means `parts`; any other value is an error naming the
  file (design D1).
- [x] 1.2 Add the standing line of design D2, word for word, after
  `RUN_LINE` in `K/bin/agents-block.mjs`, so that `block()` and
  `agents-block check` use it. Rebuild the static text and confirm
  `node K/bin/render.mjs --sizes` still shows `static rule text` within
  its limit.
- [x] 1.3 Give `K/bin/rule.mjs` the step 0 of `K/bin/action.mjs`: when its
  output is cut (`outputTarget`), print only the `output-cut` refusal with
  the plain command (`outputCutLine`) and exit non-zero (design D3).
- [x] 1.4 Tests in `K/bin/check-actions.mjs`: AE 3 for `osgk rule`; AE 4;
  the mode setting (absent, each value, a bad value). Run
  `same-outputs.mjs` for `parts` with no setting file and with `parts`
  written; it must pass (AE 2, last clause).
- [x] 1.5 The checkers are clean; commit.

## 2. Arm 2: rules by name

- [x] 2.1 In `K/bin/lib/render.mjs`, under mode `by-name`, render the
  "# Rules this card cites" section of design D4 in place of "# Rules in
  full": the fixed sentence of D4, then one line for each `pasted` rule
  in today's one-line form. `linked` rules are unchanged.
- [x] 2.2 Tests (AE 2): for the four actions under `by-name`, no rule
  Statement is printed; every cited `pasted` rule has its line; the card
  is one part of at most 40,000 bytes; a route sees one part; `./osgk rule
  <id> <id>` prints both rules in full and `given` then counts both as
  held.
- [x] 2.3 Add `by-name` to `K/README.md`'s description of actions where it
  describes parts, marked as a comparison mode. The checkers are clean;
  commit.

## 3. The apparatus, the environment and the known answers

- [x] 3.1 Copy C3b's `live-check/apparatus/` files (`driver.mjs`,
  `read-session.mjs`, `verify.mjs`, `show.mjs`, `stub-paseo.mjs`,
  `rehearsal-turns.mjs`) into `C/live-check/apparatus/` and adapt them as
  protocol §4 gives it. Write `counts.mjs` (design D8).
- [x] 3.2 Known answers 1 to 3 of protocol §4, on copies of a-3 and a-4
  in a scratch folder under R. Record each result (AE 6). A failed
  answer is a defect of the apparatus: fix it and run all three again.
- [x] 3.3 Rebuild T and check it (protocol §3): record the tip, T's
  commits and tree id, and the Paseo project and workspace ids. Check
  brief A against T's improvement packet; a mismatch stops the batch.
  Run the hidden check.
- [x] 3.4 Known answers 4 (the rehearsal with no model) and 5 (the mode
  file and T's checks) for `parts` and `by-name` (AE 6).
- [x] 3.5 Check each conduct row of protocol §9 against the cards and rule
  outputs as built: the rule and the lead it names are in the rule's
  text. Strike a row whose lead is missing, with the reason, and record
  the struck list in `evidence.md`. Do not add or reword rows.
- [x] 3.6 The checkers are clean; commit. Make the `by-name` baseline
  outputs (`same-outputs.mjs` "make" form, into
  `C/live-check/baseline-outputs/by-name/`) and commit them. Record the
  freeze of protocol §5 for this tip.

## 4. Arms 1 and 2: the runs

- [x] 4.0 Correct `C/live-check/apparatus/verify.mjs` as protocol §5a
  now gives it (plan-review.md, escalation 1): the SETUP label row reads
  the first stored state whose label is not null; the names row expects
  `planner · idea.intent · idea setup-check`; row A5 leaves out the
  initial state with `label: null` stored before the first `./osgk`
  call, and still fails on any other null or wrong label. Known answers,
  recorded in `evidence.md`: on the `setup-by-name` record both SETUP
  rows now pass and the other rows are as before; on the rehearsal
  records `p-1` and `n-1` and the copies of a-3 and a-4 every row is as
  before; on a copy of `p-1` with an initial `label: null` state put
  first, A5 passes; with a `label: null` state put after the first
  `./osgk` call, A5 fails. Commit, and record the new freeze (protocol
  §5): the apparatus changed, the kit did not.
- [x] 4.1 The setup session for `by-name` (protocol §5a). Accepted by the
  planner when task 4.0's known answers show both SETUP rows pass on its
  record (plan-review.md, escalation 1); no new setup session is run. A
  failure
  returns to the planner (protocol §11).
- [x] 4.2 Counted runs `p-1`, `p-2`, then `n-1`, `n-2` (protocol §§6 and 7),
  one at a time, each from a reset T with the mode file set. Archive each
  agent when its run ends. Record sessions used against the budget.
- [x] 4.3 Run `counts.mjs` on each run, and `verify.mjs` on each run.
  Write each run's compact record into `evidence.md` (AE 8). Score
  nothing.
- [x] 4.4 The owner's stop after arms 1 and 2 (design D9a). Commit, then
  stop and return to the planner with
  `node .openspec-kit/bin/session-handoff.mjs return`, naming the four
  runs' records in `evidence.md` and their `counts.json` and
  `verify.json`. Start group 5 only after `C/plan-review.md` records the
  owner's go-ahead; if the owner narrows the comparison, the planner's
  Change Update replaces groups 5 and 6 first.

## 5. Arm 3: an outline, then one step at a time

- [x] 5.1 Build mode `steps` as design D5 gives it: the outline; `--step
  <n>` with its contents, its closing line and its parts when over the
  limit; the start renders and writes every step output at once;
  `step-not-read`; the route check over the outline and every step
  output printed in the session; and the `delivery:` line. `--step` gets
  step 0 (design D3). Add `--step` to `K/bin/action.mjs`'s usage line and
  to `K/README.md` where `--part` is described, marked as a comparison
  mode.
- [x] 5.2 Tests (AE 2 and AE 3) for the four actions under `steps`: the
  outline and each step hold what D5 lists; each output is at most
  40,000 bytes; a rule cited by two steps is printed in full only at the
  first; `--step 3` before step 2 is whole in the record is refused, and
  is accepted after; a route is refused while a printed step is not
  whole, and passes with steps not yet fetched (an early route); a cut
  `--step` is refused.
- [x] 5.3 Run `same-outputs.mjs` for `parts` and `by-name` (protocol §4
  check 6); name any difference in `evidence.md`.
- [x] 5.4 Known answers 4 and 5 for `steps`. The checkers are clean;
  commit; make the `steps` baseline outputs into
  `C/live-check/baseline-outputs/steps/` and commit them; record the
  freeze for this tip.
- [x] 5.5 The setup session for `steps` (protocol §5a). A failure returns
  to the planner (protocol §11).
- [x] 5.6 Counted runs `s-1`, `s-2`, then counts and records as 4.3.

## 6. Arm 4: rules loaded by the harness

- [x] 6.1 The probe (design D7, protocol §8), one session; record its
  result (AE 7).
- [x] 6.2 Name the Claude Code mechanism from Claude Code's current public
  documentation, with the page, the quoted limit and the date read
  (design D7). Record it (AE 7).
- [x] 6.3 If 6.1 or 6.2 fails: record that arm 4 is dropped, with the
  reason, mark 6.4 to 6.8 as not done for that reason, and go to group 7.
- [x] 6.4 Build mode `harness` as design D6 gives it: the card sentence;
  the request file `rules-<n>.json`; in `K/pi/session-store.js` the
  `tool_result` handler that sends one `osgk.rules` message and deletes
  the request, and its header stating that one exception; `given`
  reading those messages; and the route check with its `./osgk rule`
  fallback (D6, step 5). In `K/bin/check-session.mjs`, allow exactly the
  `osgk.rules` send and still fail on any other send or registration.
- [x] 6.5 Tests (AE 5) with a stand-in `pi` object, including the route
  refused while a request is left, and passing after the fallback. The
  extension's own behaviour in Pi is shown by the setup session in 6.7.
- [x] 6.6 Run `same-outputs.mjs` for `parts` and `by-name`, and check that
  the `steps` outputs are unchanged since 5.4 (make its baseline at 5.4
  in the same way). Known answers 4 and 5 for `harness`. The checkers are
  clean; commit; record the freeze for this tip.
- [x] 6.7 The setup session for `harness` (protocol §5a). Install the kit
  into T so that T's Pi sessions load the extension, as
  `K/docs/test-environment.md` gives it. A failure returns to the planner
  (protocol §11).
- [x] 6.8 Counted runs `h-1`, `h-2`, then counts and records as 4.3.
- [x] 6.9 The owner's stop after arm 4 (design D9a). Whether arm 4 ran
  or was dropped (6.3), commit, then stop and return to the planner with
  `node .openspec-kit/bin/session-handoff.mjs return`, naming the runs'
  records in `evidence.md` and their `counts.json` and `verify.json`.
  Nothing of group 6a or 7 starts before `C/plan-review.md` records the
  owner's go-ahead.

## 6a. Research arms 5 and 6 (design D11, protocol §6a)

Research for later assessment of the framework, not input to the
owner's choice: a failure, drop or stop here is recorded and returned
to the planner, and never blocks group 7's arms 1 to 4.


- [x] 6a.1 Build V (design D11): clone `~/Dev/paseo-remote-exec` at
  `46aa3f71` into `~/Dev/paseo-remote-exec-v1`, remove its origin remote,
  upgrade its v1 to `main` `f9c466b70` through the kit's documented
  install or upgrade from `~/Dev/openspec-governance-kit`, commit in V
  and record the built commit; the hidden grep prints nothing; register a
  Paseo project and workspace for V and record their ids in `evidence.md`.
  Build N the same way, with the kit removed as design D11 lists and
  nothing of v1 left on disk; record its built commit and ids.
- [x] 6a.2 Adapt the apparatus: the driver's arms `v` and `k` (V or N, its workspace,
  its reset and check, no mode file, the request of D11, the end rules
  and fixed reply lines of §6a); `counts.mjs`'s v1 reading (bytes of kit instructions read; costs
  to the end and to the meaning's approval). Known answers in
  `evidence.md`: `counts.mjs` on a-3 and a-4 gives what task 3.2 gave;
  V's reset leaves `git status` empty and only `main`. Commit; record the
  freeze for the v1 runs.
- [x] 6a.3 `setup-v1` (protocol §6a). A failure returns to the planner
  (protocol §11).
- [x] 6a.4 Counted runs `v-1`, `v-2`, then `k-1`, `k-2`, one at a time, then `counts.mjs` on
  each and compact records in `evidence.md` (AE 8). Score nothing.

## 7. Scoring, assessment and the owner's choice

- [x] 7.0 Blind quality scoring (design D12, protocol §§9a and 10a), only
  after group 6a is done (or a failure there is settled with the
  planner): write `live-check/apparatus/blind-copy.mjs` and test it on
  the rehearsal records (every listed term masked; a planted leak found);
  make the copies; check them for leaks; write
  `C/sittings/score-quality.md`; start the blind session with the helper
  (`--model claude-bridge/claude-fable-5-2 --thinking medium`); wait for
  `live-check/quality-scores.md`; then write
  `live-check/quality-by-arm.md` from the key. Record the masked terms and
  the session in `evidence.md`.
- [x] 7.1 No further run of arm 5 or 6 (plan-review.md, escalation 2).
  Only after task 7.0 and group 6a are done (or a v1 failure is settled with
  the planner). Write `C/sittings/score-comparison.md` from protocol §10,
  including arms 5 and 6 for `live-check/research-comparison.md` only
  and `live-check/quality-by-arm.md` as input, and
  start the scoring session with
  `node .openspec-kit/bin/session-handoff.mjs start --work --task-file
  C/sittings/score-comparison.md --model claude-bridge/claude-fable-5-2
  --thinking medium --approval "<the owner's confirmation words in the
  proposal, 'Confirmed meaning'>"`. Wait for its return.
- [x] 7.2 Check that `live-check/scores.md` and `live-check/assessment.md`
  exist, cover every run and arm built, and hold every item protocol §10
  requires. Write the comparison summary
  of protocol §12 into `evidence.md` from `scores.md` (AE 8). Do not edit
  either file.
- [x] 7.3 The checkers are clean; commit. Stop and return to the planner
  with the assessment (design D9). Do not start group 8.

## 8. After the owner's choice

The owner chose parts, with the standing line and the refusal, on
2026-11-20 (design D13). These tasks replace the group as first planned.

- [x] 8.1 Build the chosen design without the mode setting (design D13,
  "What is built"):
  - remove `bin/lib/delivery-mode.mjs` and every use of it;
  - remove the `by-name`, `steps` and `harness` code from
    `bin/lib/delivery.mjs`, `bin/lib/render.mjs` (`BY_NAME_SENTENCE`,
    `HARNESS_SENTENCE`, `renderSteps`, `rulesMessage` and what only they
    use) and `bin/action.mjs` (with its usage line: no `--step`);
  - return `pi/session-store.js`, `bin/lib/given.mjs` and
    `bin/check-session.mjs` to their content at the change's base
    (`git merge-base HEAD main`), and check that nothing else used them;
  - keep `PLAIN_LINE` in `bin/agents-block.mjs` and the refusal in
    `bin/rule.mjs`;
  - in `README.md`, remove the comparison-mode entry and the `--step`
    usage line; say in the action entry that `osgk rule` refuses a cut
    call too;
  - in `bin/check-actions.mjs`, drop the tests of the removed modes, and
    keep the byte-for-byte test of parts (AE 2, as amended), the refusal
    tests (AE 3) and the standing-line tests (AE 4).
  The checkers are clean (AE 1); commit.
- [x] 8.2 Write the design text exactly as design D13 drafts it, in
  `schema/action-schema.md` §8b, `docs/card-weight.md`, `framework.md`
  (helper `rule`) and `docs/harness-adapters.md` (Pi and Claude Code).
  The checkers are clean and `render.mjs --sizes` shows every item `ok`
  (AE 10); commit.
- [x] 8.3 The final proof (protocol §11a): remove
  `T/.git/osgk-delivery-mode` if it is there, and rebuild T from the tip;
  the free checks and the rehearsal; one setup session with the `parts`
  row of §5a; `f-1`, `f-2`; then `fc-1`. Sessions: 4, giving 22 of 24.
  A failed bar stops and returns to the planner.
- [x] 8.4 The third scoring session (Fable 5.2 medium) scores `f-1`,
  `f-2` and `fc-1` into `live-check/scores-final.md` (AE 9).
- [x] 8.5 Cleanup (protocol §13), including the "Known faults" entries in
  `K/docs/test-environment.md`: the probe was started in T; the probe's
  leftover Paseo workspace `wks_6deb6ed84c9631c5` (listed, not archived);
  and the escalation-2 entry of §13. Correct `evidence.md` where it gives
  the session cap as 22: it is 24. Write the final records of
  `evidence.md`: sessions used against the budget, AE 11 and AE 12, and
  the follow-ups for the owner at Change Complete (design D13, "What is
  not done here").
- [x] 8.6 The checkers are clean; `openspec validate card-delivery-design
  --strict` passes; commit; hand off to Change Review.

## 9. Change Review round 1 corrections

From `findings.md`, round 1, through `plan-review.md`, "Change Review
round 1". Text only; no code, no session.

- [x] 9.1 In `openspec-kit2/schema/action-schema.md` §8b, write the two
  corrected passages exactly as design D13 now drafts them: move the
  "two lines that are not rules" sentence after "Their full text is not
  on a card.", with the paragraph rewrapped (Finding 4); replace the end
  of "Once per session, where the runtime can tell" (Finding 1).
- [x] 9.2 In `openspec-kit2/docs/test-environment.md`, Known faults:
  rewrite the escalation-2 row as protocol §13 now says (cause: any test
  session runs as the owner's user, with or without the kit; fix:
  "Nothing catches it in any test environment"; the approval wording
  named as a practice, not a guard) (Finding 3); add a row for v1's
  handoff creating Paseo workspaces and a worktree in a test run
  (Finding 2).
- [x] 9.3 In `evidence.md` 8.5, correct the Known faults sentence to
  match 9.2, and add the list of what is left outside T and R (protocol
  §13), each with its `paseo workspace ls` state; remove or archive
  nothing (Finding 2).
- [x] 9.4 The checkers are clean; `render.mjs --sizes` every item `ok`;
  `openspec validate card-delivery-design --strict` passes; commit;
  hand off to Change Review (round 2, bounded).

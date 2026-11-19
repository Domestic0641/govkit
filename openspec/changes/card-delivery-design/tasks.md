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
budget (protocol §11). On any stop in protocol §11, stop and return to
the planner with `node .openspec-kit/bin/session-handoff.mjs return`.

## 1. The mode setting, the standing line and the `osgk rule` refusal

- [ ] 1.1 Add `K/bin/lib/delivery-mode.mjs`: read `K/config/delivery-mode`
  (one word: `parts`, `by-name`, `steps`, `harness`); absent means
  `parts`; any other value is an error naming the file (design D1). Do
  not add the file to the repository.
- [ ] 1.2 Add the standing line of design D2, word for word, after
  `RUN_LINE` in `K/bin/agents-block.mjs`, so that `block()` and
  `agents-block check` use it. Rebuild the static text and confirm
  `node K/bin/render.mjs --sizes` still shows `static rule text` within
  its limit.
- [ ] 1.3 Give `K/bin/rule.mjs` the step 0 of `K/bin/action.mjs`: when its
  output is cut (`outputTarget`), print only the `output-cut` refusal with
  the plain command (`outputCutLine`) and exit non-zero (design D3).
- [ ] 1.4 Tests in `K/bin/check-actions.mjs`: AE 3 for `osgk rule`; AE 4;
  and for each action with no setting file, its start and part outputs
  byte for byte the same as before this change, rendered with fixed slots
  (AE 2, last clause). Keep the expected outputs as test fixtures made
  from the base commit.
- [ ] 1.5 The checkers are clean; commit.

## 2. Arm 2: rules by name

- [ ] 2.1 In `K/bin/lib/render.mjs`, under mode `by-name`, render the
  "# Rules this card cites" section of design D4 in place of "# Rules in
  full": the fixed sentence of D4, then one line for each `pasted` rule
  in today's one-line form. `linked` rules are unchanged.
- [ ] 2.2 Tests (AE 2): for the four actions under `by-name`, no rule
  Statement is printed; every cited `pasted` rule has its line; the card
  is one part of at most 40,000 bytes; a route sees one part; `./osgk rule
  <id> <id>` prints both rules in full and `given` then counts both as
  held.
- [ ] 2.3 The checkers are clean; commit.

## 3. The apparatus, the environment and the known answers

- [ ] 3.1 Copy C3b's `live-check/apparatus/` files (`driver.mjs`,
  `read-session.mjs`, `verify.mjs`, `show.mjs`, `stub-paseo.mjs`,
  `rehearsal-turns.mjs`) into `C/live-check/apparatus/` and adapt them as
  protocol §4 gives it. Write `counts.mjs` (design D8).
- [ ] 3.2 Known answers 1 to 3 of protocol §4, on copies of a-3 and a-4
  in a scratch folder under R. Record each result (AE 6). A failed
  answer is a defect of the apparatus: fix it and run all three again.
- [ ] 3.3 Rebuild T and check it (protocol §3): record the tip, T's
  commits and tree id, and the Paseo project and workspace ids. Check
  brief A against T's improvement packet; a mismatch stops the batch.
  Run the hidden check.
- [ ] 3.4 Known answer 4 (the rehearsal with no model) for `parts` and
  `by-name` (AE 6).
- [ ] 3.5 Check each conduct row of protocol §9 against the cards and rule
  outputs as built: the rule and the lead it names are in the rule's
  text. Strike a row whose lead is missing, with the reason, and record
  the struck list in `evidence.md`. Do not add or reword rows.
- [ ] 3.6 The checkers are clean; commit. Record the freeze of protocol §5
  for this tip.

## 4. Arms 1 and 2: the runs

- [ ] 4.1 The setup session for `by-name` (protocol §5, rung 3). A failure
  stops the arm and returns to the planner.
- [ ] 4.2 Counted runs `p-1`, `p-2`, then `n-1`, `n-2` (protocol §§6 and 7),
  one at a time, each from a reset T with the mode file set. Archive each
  agent when its run ends. Record sessions used against the budget.
- [ ] 4.3 Run `counts.mjs` on each run, and `verify.mjs` on each run.
  Write each run's compact record into `evidence.md` (AE 8). Score
  nothing.

## 5. Arm 3: an outline, then one step at a time

- [ ] 5.1 Build mode `steps` as design D5 gives it: the outline; `--step
  <n>` with its contents, its closing line and its parts when over the
  limit; the start renders and writes every step output at once;
  `step-not-read`; the route check over the outline and every step; and
  the `delivery:` line. `--step` gets step 0 (design D3).
- [ ] 5.2 Tests (AE 2 and AE 3) for the four actions under `steps`: the
  outline and each step hold what D5 lists; each output is at most
  40,000 bytes; a rule cited by two steps is printed in full only at the
  first; `--step 3` before step 2 is whole in the record is refused, and
  is accepted after; a route is refused until every step is whole; a cut
  `--step` is refused.
- [ ] 5.3 Show that `parts` and `by-name` outputs are byte for byte the
  same as on the tip frozen in 3.6 (protocol §5, rung 4); name any
  difference in `evidence.md`.
- [ ] 5.4 Known answer 4 for `steps`. The checkers are clean; commit;
  record the freeze for this tip.
- [ ] 5.5 The setup session for `steps`. A failure stops the arm and
  returns to the planner.
- [ ] 5.6 Counted runs `s-1`, `s-2`, then counts and records as 4.3.

## 6. Arm 4: rules loaded by the harness

- [ ] 6.1 The probe (design D7, protocol §8), one session; record its
  result (AE 7).
- [ ] 6.2 Name the Claude Code mechanism from Claude Code's current public
  documentation, with the page, the quoted limit and the date read
  (design D7). Record it (AE 7).
- [ ] 6.3 If 6.1 or 6.2 fails: record that arm 4 is dropped, with the
  reason, mark 6.4 to 6.8 as not done for that reason, and go to group 7.
- [ ] 6.4 Build mode `harness` as design D6 gives it: the card sentence;
  the request file `rules-<n>.json`; in `K/pi/session-store.js` the
  `tool_result` handler that sends one `osgk.rules` message and deletes
  the request; and `given` reading those messages.
- [ ] 6.5 Tests (AE 5) with a stand-in `pi` object. The extension's own
  behaviour in Pi is shown by the setup session in 6.7.
- [ ] 6.6 Show `parts`, `by-name` and `steps` unchanged as 5.3. The
  checkers are clean; commit; record the freeze for this tip.
- [ ] 6.7 The setup session for `harness`. Install the kit into T so that
  T's Pi sessions load the extension, as `K/docs/test-environment.md`
  gives it. A failure stops the arm and returns to the planner.
- [ ] 6.8 Counted runs `h-1`, `h-2`, then counts and records as 4.3.

## 7. Scoring, assessment and the owner's choice

- [ ] 7.1 Write `C/sittings/score-comparison.md` from protocol §10 and
  start the scoring session with
  `node .openspec-kit/bin/session-handoff.mjs start --work --task-file
  C/sittings/score-comparison.md --model claude-bridge/claude-fable-5-2
  --thinking medium --approval "<the owner's confirmation words in the
  proposal, 'Confirmed meaning'>"`. Wait for its return.
- [ ] 7.2 Check that `live-check/scores.md` and `live-check/assessment.md`
  exist and cover every run and arm built. Write the comparison summary
  of protocol §12 into `evidence.md` from `scores.md` (AE 8). Do not edit
  either file.
- [ ] 7.3 The checkers are clean; commit. Stop and return to the planner
  with the assessment (design D9). Do not start group 8.

## 8. After the owner's choice

The planner's Change Update (design D9) replaces this group's tasks with
exact ones before execution resumes. As planned now:

- [ ] 8.1 Build the chosen design without the mode setting: remove
  `delivery-mode.mjs`, the setting and the unused modes; keep or remove
  the standing line as chosen; adapt the checkers and tests.
- [ ] 8.2 Edit the design text as the Change Update drafts it (AE 10).
- [ ] 8.3 The final proof (protocol §11a): free checks and the
  rehearsal; one setup session; `f-1`, `f-2`; `fc-1` only if reprinting
  is kept.
- [ ] 8.4 The second scoring session scores the final proof into
  `live-check/scores-final.md` (AE 9).
- [ ] 8.5 Cleanup (protocol §13). Write the final records of `evidence.md`:
  sessions used against the budget, AE 11 and AE 12.
- [ ] 8.6 The checkers are clean; `openspec validate card-delivery-design
  --strict` passes; commit; hand off to Change Review.

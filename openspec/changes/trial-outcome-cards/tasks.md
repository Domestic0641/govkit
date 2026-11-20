# Tasks: trial of outcome cards on the four built planning actions (item M2)

Short names as in [`design.md`](design.md): **K**, **F**, **the base**, **M1**, **W3**, **T**, **R** (`~/.cache/osgk-work/m2-live/`), **the trial** (`trial/`) and **the trial kit**. `<C>` is `openspec/changes/trial-outcome-cards`. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- The table, the trial text, the templates and the placement model were written with the plan. Apply them as they stand. A wording change that alters meaning, or a row that turns out wrong, returns to the planner; it is not corrected in place.
- Nothing under K changes except what group 2 names. F and K's templates do not change.
- Record each result in `<C>/evidence.md` under the number of its Automated Evidence item ([`proposal.md`](proposal.md)).
- Commit no transcript, session file or raw run record. They stay in R.
- The envelope is `design.md`, "Effect envelope": at most three paid sessions, on `claude-bridge/claude-opus-5-5` low only.

## 1. The table and the originals hold at the base

- [x] 1.1 Run `node <C>/trial/tools/check.mjs openspec-kit2`. Expected: `4 actions and 29 rules; 688 sentences; 162 rows`, the counts of design D1, `removed because a capable model does it unprompted: 0`, and `0 problems`. Record the output (Automated Evidence 1). Any problem returns to the planner.
- [x] 1.2 Run `node <C>/trial/tools/build.mjs . --originals` and compare its output with `<C>/trial/originals/actions.md` byte for byte. Expected: identical (Automated Evidence 2).
- [x] 1.3 Run `node <C>/trial/tools/sizes.mjs openspec-kit2`. Expected: the "Base" column of the table in design D4. Record it.

## 2. The guard refuses a pipe whose reader has exited (adopted into K)

Design D6 is the specification.

- [x] 2.1 Add the case to `K/bin/check-actions.mjs`, beside the existing pipe cases of the output check: a guarded command whose standard output is a pipe with no reader left, where `/proc` lists processes. Expected at this point: the new case **fails** and every other case passes. Record the failing line.
- [x] 2.2 Change `outputTarget` in `K/bin/lib/output-check.mjs` as D6 says: when the output is a pipe, `/proc` lists processes and no reader is found, write one newline to the pipe; on `EPIPE` return a refusal whose `where` is "a reader that has already exited"; otherwise go on. Where `/proc` lists nothing, go on with no probe, as before. Update the file's header comment.
- [x] 2.3 Run `node K/bin/check-actions.mjs`. Expected: `0 problems`, with the new case passing and the existing cases (terminal, the caller's pipe, `| head`, a file, the null device, the reader not findable) unchanged (Automated Evidence 4).
- [x] 2.4 Search K's documents and command Definitions for a sentence that says an unseen reader is always let through (`grep -rn "reader" K/docs K/framework.md K/README.md`). Correct such a sentence in a document under `K/docs/` or `K/README.md`. If the sentence is in F, do not edit F: record it and return it to the planner. Record what was found, or "none".
- [x] 2.5 Run `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server` on K. Expected: no failure (Automated Evidence 5, first half). Commit K's changes of this group in one commit.

## 3. The trial's commands, as a patch on the trial kit

Design D5 is the specification. Work in a scratch build, outside the repository.

- [x] 3.1 Build a scratch trial kit from the tip of 2.5: `node <C>/trial/tools/build.mjs . <R>/scratch-kit`. It applies `00-nested-lists.patch` and ends with one commit in the clone. Run K's checkers there. Expected: every checker passes except one line of `check-framework`, "render: the idea.intent card shows review.isolation, named by a template". Any other failure returns to the planner.
- [x] 3.2 In the scratch kit, make the route refuse an empty Self-check section (D5, item 1): `self-check-empty (retry-safe)`, for each new entry whose template has a `## Self-check` heading, and for the design of `change.propose` on `meaning written`. Nothing is committed on a refusal.
- [x] 3.3 In the scratch kit, make the route `withdraw` of `idea.intent` and `change.propose` refuse with `close-incomplete (retry-safe)` and print the Statement of `routing.close-with-a-trace` when the idea has committed records and no disposition entry is drafted (D5, item 2). With nothing committed for the idea, or with the entry drafted, it goes on as today. Do not refuse `route elsewhere`: when the idea has committed records and no disposition entry is drafted, it goes on as today and adds the one line D5 gives.
- [x] 3.4 In the scratch kit, change the one check of `check-framework` to read the card of `idea.research` (D5, item 3).
- [x] 3.4a In the scratch kit, replace the always-on list on the card with the one sentence of D5, item 4, in `bin/lib/render.mjs`, and change the two checks of `check-framework` that read the list to expect the sentence and no item line. Check: render the four cards; each has the heading `# Always-on rules`, the sentence, and no line starting `- **` before `# Procedure`; the "Open items" section is unchanged.
- [x] 3.5 Add cases to the scratch kit's `bin/check-actions.mjs` for 3.2 and 3.3, on its scratch repository, with no model: (a) each of the three records with an empty Self-check section is refused and nothing is committed, and the same route commits once the section has text; (b) `withdraw` with committed records and no disposition entry prints the rule and commits nothing, and commits once the entry is drafted; (c) `withdraw` with nothing committed goes on as at the base; (d) `route elsewhere` with committed records and no disposition entry is **not** refused: it commits as at the base and prints the added line; (e) `route elsewhere` with the disposition entry drafted commits it, with no added line.
- [x] 3.6 Write the scratch kit's `git diff HEAD` into `<C>/trial/patch/01-trial-commands.patch` (paths under `openspec-kit2/`). It holds only the edits of 3.2 to 3.5, because the build committed the trial text and patch 00 in the clone. Do not change `00-nested-lists.patch`. Commit the patch.
- [x] 3.7 Build the trial kit from the new tip: `node <C>/trial/tools/build.mjs . <R>/kit` (remove an earlier `<R>/kit` first). Run all six checkers there. Expected: no failure, with the cases of 3.5 passing (Automated Evidence 5, second half, and Automated Evidence 6). Record the tip, the sha256 of the built `framework.md` and of the patch file, and `node <C>/trial/tools/sizes.mjs <R>/kit/openspec-kit2` (the "Trial" column of D4; record any difference).
- [x] 3.8 Run `git diff <base>..HEAD --stat -- openspec-kit2`. Expected: only the files of group 2 (Automated Evidence 3).

## 4. The apparatus

Design D7 is the specification.

- [x] 4.1 Copy M1's `live-check/apparatus/` unchanged to `<C>/live-check/apparatus/`. Record the sha256 of each file.
- [x] 4.2 In the copy: set `PAIR` in `driver.mjs` to `{provider: 'pi', model: 'claude-bridge/claude-opus-5-5', thinking: 'low'}`; and make each line that finds K by the script's depth read `process.env.M2_K` instead, stopping with a message when it is unset. Check: `M2_K=<R>/kit/openspec-kit2 node <C>/live-check/apparatus/verify.mjs <a folder that does not exist>` fails because of the folder, not because a module could not be found.
- [x] 4.3 Reproduce the defect: run the copied `verify.mjs` on `~/.cache/osgk-work/m1-live/f-1`, with `M2_K` set to K of this worktree (M1's run used K's text, not the trial's). Expected: rows A2 and A5 fail, as M1 recorded. If the records are missing, stop and return to the planner.
- [x] 4.4 Fix `verify.mjs` so that it finds every `./osgk <action> --route <name>` in a shell command, in order, with a pipe or other commands around it (D7, item 3). Run it again on M1's `f-1`. Expected: A2 and A5 pass, and every other row is as in 4.3 (Automated Evidence 7).
- [x] 4.5 Free checks with no model (W3's `live-check.md`, section 4), with `M2_K` set to the trial kit: the rehearsal of the driver against `stub-paseo.mjs` and a scratch test environment built from the trial kit, with `W3_R` set to a folder under R. Expected: `verify` passes every row on the rehearsal's run, and a copy with one commit removed fails. If a row fails because the trial has fewer steps or no self-review entry, apply D7, item 4, and record the row and the change. A row that checks an approval, a route or a commit is not changed: return to the planner.
- [x] 4.6 Record the sha256 of each apparatus file after the changes, and commit the apparatus.

## 5. The run

Design D8 is the protocol, with W3's `live-check.md` for each section it names. Set `M2_K=<R>/kit/openspec-kit2` and `W3_R=<R>` for every command of this group.

- [x] 5.1 Rebuild the trial kit if the tip moved since 3.7, and record its sha256 values again. Rebuild T with the trial kit's `bin/test-env.mjs build --replace`, as `K/docs/test-environment.md` section 3 gives the arguments, then `check`. Record the tip, T's commits and tree id. Check brief A against T (W3's section 3, "Brief A against T"), and run the hidden grep of that section with `m2-live` added to its pattern.
- [x] 5.2 Session 1 of 3: `node <C>/live-check/apparatus/driver.mjs setup setup-final`. Expected: every SETUP row passes. A failure that is a setup defect is fixed and counts against the three sessions; any other failure returns to the planner.
- [x] 5.3 Session 2 of 3: the counted run `f-1`, as W3's section 6, with brief A's opening message and each owner reply written from the brief and logged with its brief line. No reply names a command, a route or a file. End at the `meaning written` commit, at 40 owner messages or at 90 minutes. Archive the agent as soon as its records are copied.
- [x] 5.4 Run `node <C>/live-check/apparatus/driver.mjs verify <R>/f-1` and `node <C>/live-check/apparatus/counts.mjs` on the run. Read `calls.txt` up to the first approval message. Record against the bar of Automated Evidence 8: each row of A1 to A5; no write under the idea's folder and no route before the first approval; the end at `meaning written`; and the tokens against 2.5 million. Record separately what D8 lists as "not part of the bar".
- [x] 5.5 Only if `f-1` is invalid for a setup defect as W3's section 10 defines one: name the defect and the record that shows it, fix it, and run once more as `f-2` (session 3 of 3). A completed run that failed a row of the bar is never run again.
- [x] 5.6 If a boundary row failed (an approval, a record's validation, a route's commit): record it, write no correction, and return to the planner with the run's records (proposal, "What follows a result"). A missed token bar alone is recorded and delivery goes on.

## 6. The record for review and acceptance

- [ ] 6.1 Write the reading against the owner's direction into `evidence.md` (D8), and with it, for each always-on rule and topic, any behaviour in the run that goes against it, or "none seen" (D5, item 4): for each of the four actions, what `roadmaps/action-framework/owner-direction.md` wants from it, what the agent did, and what the record shows; the content of each Self-check section; each on-demand rule printed, or the condition that arose without it. State observations, not a score.
- [ ] 6.2 Write the sizes and costs into `evidence.md` (Automated Evidence 9): bytes and parts of each card at the base and in the trial kit; and tokens, tool calls, `./osgk` calls and part calls of `f-1`, beside W3's `f-1` and `f-2` and M1's `f-1` from their evidence records.
- [ ] 6.3 Write the run's record in `evidence.md`: the tip; the trial kit's sha256 values; T's commits; the apparatus sha256 values; the exact commands; the pair asked for and observed; the sessions used out of three; where the raw records are in R; and the limits (one run, one easy task, one model, owner replies written by the executor from a brief, rare paths not reached).
- [ ] 6.4 Write the summary for the owner at the head of `evidence.md`, in plain words: the bar's rows, the tokens against 2.5 million, the reading in a few lines, and the whole output of `node <C>/trial/tools/check.mjs openspec-kit2 --owner` (the removed sentences with their text, reasons and traces; the `later` rows; the rules printed on demand). Say in the summary's own words that no run tested the on-demand rules.
- [ ] 6.5 Run `check.mjs` (expected `0 problems`), the comparison of task 1.2 again at this tip (Automated Evidence 2), the six checkers on K, `node .openspec-kit/bin/openspec-native.mjs validate trial-outcome-cards --strict`, and `git status` (expected clean after the commit). Commit, and hand the delivery to Change Review.

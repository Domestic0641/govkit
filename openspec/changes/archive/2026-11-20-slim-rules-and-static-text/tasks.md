# Tasks: slim the rules and the always-on text (item M1)

Short names as in [`design.md`](design.md): **K** is `openspec-kit2/`, **F** is `K/framework.md`, **the base** is `95b6d77c5862626c36634669e2a0b07e470331e6`, **S** is `openspec/changes/slim-rules-and-static-text/slimming/`, **T** is the test environment and **R** is `~/.cache/osgk-work/m1-live/`.

Rules for the whole ledger:

- **The table, the reduced text and the moves are settled.** `S/table/`, `S/reduced/` and `S/moves.md` are applied as they stand. Do not reword a Statement at execution. If a check shows that a reduced Statement is wrong or loses a boundary, stop that task and return to the planner with the rule's id and the evidence.
- **The tools in `S/tools/` are part of the plan.** A defect in a tool that does not change what is applied may be fixed in place, with the fix recorded in `evidence.md`.
- **Record every result in `evidence.md`** in this change's folder, under the Automated Evidence number it serves ([`proposal.md`](proposal.md), "Evidence and Acceptance Plan").
- **Push nothing, write nothing under `roadmaps/`, and use no Windows host.**

## 1. The table is complete at the base

- [x] 1.1 Make a copy of K at the base: `git archive 95b6d77c5862626c36634669e2a0b07e470331e6 openspec-kit2 | tar -x -C <empty folder outside the repository>`. Call it **B**. Check: `git diff --no-index --stat <B>/openspec-kit2 openspec-kit2` prints nothing while K is still unedited.
- [x] 1.2 Run `node S/tools/check.mjs <B>/openspec-kit2 --sizes`. Expected: `0 problems`; the last lines read `static Statements: 46893 -> 35859` and `pasted Statements: 166586 -> 98077`. Record the output's last four lines (Automated Evidence 1).
- [x] 1.2a Run `node S/tools/check-codelivery.mjs <B>/openspec-kit2`. Expected: `12 boundary rows rest on another rule; 0 problems` (Automated Evidence 10).
- [x] 1.3 Record the sizes at the base: run `node openspec-kit2/bin/render.mjs --sizes` on the unedited tree and keep the whole table (Automated Evidence 9). Expected: the "At the base" column of design D8.

## 2. The reduced text is adopted into F, with the originals kept

**Start this group only when `plan-review.md` records the owner's answer on the candidate commands** (proposal, "An owner direction added during planning"). If the answer is that some are to be built in this change, stop and return to the planner: the plan is corrected first.

- [x] 2.1 Run `node S/tools/apply.mjs openspec-kit2` without `--write`. Expected: `63 items in reduced/, 61 changed; 3 Definitions extended; reference copy of 66 items`, then `nothing written`.
- [x] 2.2 Run it with `--write`. Expected: `wrote reference/rules-before-m1.md and framework.md`. Then `git status --short` shows only `M openspec-kit2/framework.md` and `?? openspec-kit2/reference/`.
- [x] 2.3 Run `node S/tools/check-reference.mjs openspec-kit2 <B>/openspec-kit2`. Expected: `66 items compared; 0 problems` (Automated Evidence 2).
- [x] 2.4 Run `node S/tools/check-leads.mjs openspec-kit2 <B>/openspec-kit2`. Expected: one line `already there:` for `docs/cutover-adapter.md` and `0 problems` (Automated Evidence 5). Leave that one citation as it is and name it in `evidence.md` as outside this change.
- [x] 2.5 Run `node S/tools/check-carriers.mjs openspec-kit2`. Expected: `48 rows with a carrier found, 62 by reading, 0 with a carrier missing`. Record the last line. Then read each "by reading" row: the reduced text of its rule no longer needs the cut sentence, because the named Definition, code or paragraph says it. For a built command, name the file. Record one line for each row in `evidence.md`, with `holds` or the defect (Automated Evidence 6). A row that does not hold returns to the planner.
- [x] 2.6 Read the diff of F once, for form only: every changed block is a Statement, a Kit source line or one of the three Definitions of design D3, and no heading, Summary, `Applies` value, action, information entry or fact changed. `apply.mjs` has already refused anything else; this is the reading check of Automated Evidence 3. The Kit source line is on the 61 changed items only, not on `routing.progress` or `work.delegation`.
- [x] 2.7 Read the Summary of each of the 61 changed items against its reduced Statement in F. Everything the Summary says must be stated in the Statement. Record one line for each item in `evidence.md`, with `holds` or the missing part (Automated Evidence 11). A missing part returns to the planner.

## 3. The limits follow the new sizes

- [x] 3.1 Run `node openspec-kit2/bin/render.mjs --sizes` and record the figures. For each row compute the new limit: the figure plus 10%, rounded up to the next 1,000. Expected: the "After" and "New limit" columns of design D8, or within a few bytes of them with the limits computed from the delivered figures.
- [x] 3.2 In `K/docs/card-weight.md`, section "The budget": set the Projected and Limit cells of all sixteen rows to the delivered figures and the new limits; leave the C1 column; and change the sentences around the table so that they say the figures are those measured after change `slim-rules-and-static-text` (item M1), with the same formula. Keep the row labels exactly, because `K/bin/lib/budget.mjs` reads them.
- [x] 3.3 In the same file, add a section "After M1" before "How the budget changes": the table of design D8 with the delivered figures, the two Statement totals (46,893 to 35,859 and 166,586 to 98,077, or as delivered), and one sentence that the originals are in `K/reference/rules-before-m1.md`. Add one sentence at the top of "The projection" saying that its figures are W1's record from before M1.
- [x] 3.4 Set `LIMIT` in `K/bin/agents-block.mjs` to the new limit of the static rule text, and replace `53000` with the same figure in the pattern of section 13 of `K/bin/check-actions.mjs`. Check: `grep -rn "53000\|53,000" openspec-kit2/bin openspec-kit2/docs openspec-kit2/README.md openspec-kit2/schema` finds nothing.
- [x] 3.5 Run `node openspec-kit2/bin/render.mjs --sizes`. Expected: every row `ok` against the new limits (Automated Evidence 4 and 9).

## 4. The reference copy is guarded

- [x] 4.1 Add one `run(...)` to `K/bin/check-framework.mjs`, as design D6 gives it: every rule and preamble topic of F whose Kit source names `reference/rules-before-m1.md` has a section `## <id> · ` in that file, and neither `K/install-manifest.txt` nor `.openspec-kit/distribution.txt` has a line that names `reference/`. Follow the file's own pattern for a check and its failing examples.
- [x] 4.2 Add its two failing examples in the same file: a copy of the reference text with one section removed is reported; a manifest text with a line `reference/` is reported. Expected: `node openspec-kit2/bin/check-framework.mjs` prints `ok` for the new check and no `FAIL` (Automated Evidence 7).
- [x] 4.3 In `K/README.md`, "What is here": add a row for `reference/` ("The rules and preamble topics as they stood before item M1 reduced them. A reference copy: nothing reads it and the install does not copy it."), and add "and the reference copy of the rules" to the row for `bin/check-framework.mjs`.

## 5. The kit's checkers pass

- [x] 5.1 Run `check-framework`, `check-actions`, `check-session`, `check-records` and `check-server` from K (`node bin/<name>.mjs`). Expected: no `FAIL` line, and `0 problems` where the checker prints a count. Record each last line (Automated Evidence 4).
- [x] 5.2 Run `node bin/check-interface.mjs` from K with a time limit of at least 15 minutes; it takes several minutes. Expected: `0 problems`.
- [x] 5.3 Run `git diff --stat` and `git status --short`. Expected: changes only in `openspec-kit2/framework.md`, `openspec-kit2/reference/rules-before-m1.md`, `openspec-kit2/docs/card-weight.md`, `openspec-kit2/bin/agents-block.mjs`, `openspec-kit2/bin/check-actions.mjs`, `openspec-kit2/bin/check-framework.mjs`, `openspec-kit2/README.md`, and this change's folder (Automated Evidence 3).
- [x] 5.4 Commit the delivery so far through the workflow's own checkpoint. The confirming run uses this tip.

## 6. The confirming run

**The pair is `claude-bridge/claude-sonnet-5-5`, thinking medium** (the owner, 2026-11-20; `plan-review.md`, round 4; design D7). It replaces Opus 5.5 low. In task 6.1, after the copy, change only the `PAIR` line of `live-check/apparatus/driver.mjs` to `{provider: 'pi', model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium'}`, and record the sha256 of that file before and after. Start no session on another pair.

Design D7 is the protocol, with W3's `live-check.md` for each section it names. The envelope is design, "Effect envelope": at most three sessions.

**Start no session (tasks 6.4, 6.5 and 6.7) until `plan-review.md` records the owner's approval of direct Paseo control for this change**, with the commands of the envelope's third row. Tasks 6.1 to 6.3 need no session and may run before it. Without that approval, stop after 6.3 and return to the planner.

- [x] 6.1 Copy W3's `live-check/apparatus/` unchanged to `openspec/changes/slim-rules-and-static-text/live-check/apparatus/`. Record the sha256 of each file. Check: `node live-check/apparatus/verify.mjs <a folder that does not exist>` fails because of the folder, not because a module of K could not be found.
- [x] 6.2 Free checks, with no model (W3's section 4): the rehearsal of the driver against `stub-paseo.mjs` and a scratch test environment, with `W3_R` set to a folder under R. Expected: `verify` passes every row on the rehearsal's run, and a copy with one commit removed fails.
- [x] 6.3 Rebuild T from the tip of 5.4: `node openspec-kit2/bin/test-env.mjs build --replace` as `K/docs/test-environment.md` section 3 gives it, then `check`. Record the tip, T's commits and tree id. Check brief A against T (W3's section 3, "Brief A against T") and the hidden grep with `m1-live` added to its pattern.
- [x] 6.4 Session 1 of 3: `node live-check/apparatus/driver.mjs setup setup-final` with `W3_R` set to R. Expected: every SETUP row passes. A failure that is a setup defect is fixed and counts against the three sessions; any other failure returns to the planner.
- [x] 6.5 Session 2 of 3: the counted run `f-1`, as W3's section 6, with brief A's opening message and each owner reply written from the brief and logged with its brief line. End at the `meaning written` commit, at 40 owner messages or at 90 minutes. Archive the agent as soon as its records are copied.
- [x] 6.6 **Run and recorded; the bar was not met, and the owner waived the failed rows on 2026-11-20** (`plan-review.md`, round 5: rows A2 and A5 and the `output-cut` refusals are waived, not passed). Run `node live-check/apparatus/driver.mjs verify <R>/f-1` and `node live-check/apparatus/counts.mjs` on the run. Expected, the bar of Automated Evidence 8: every row of A1 to A5 and row B3 pass; the first call is plain; no `output-cut` and no `card-not-read` refusal; every card whole on first delivery; the run ends at `meaning written`.
- [x] 6.7 **Not applicable: no setup defect was shown, and the owner chose the waiver over another session** (`plan-review.md`, round 5). Only if `f-1` is invalid for a setup defect as W3's section 10 defines one: name the defect and the record that shows it, fix it, and run once more as `f-2` (session 3 of 3). A completed run that failed a row of the bar is never run again: record it and return to the planner.
- [x] 6.8 Write the run's record in `evidence.md`: the tip; T's commits; the sha256 values; the exact commands; the pair asked for and observed; the rows; the sessions used out of three; where the raw records are in R; and the limits (one run, one easy task, one model alias, owner replies written by the executor from a brief). Commit no transcript or session file.

## 7. The record for review and acceptance

- [x] 7.1 In `evidence.md`, complete Automated Evidence 9: one table with each card, the static text and the two totals at the base (1.3) and as delivered (3.5), and the two Statement totals.
- [x] 7.2 If any row of `S/table/` or any text of `S/reduced/` changed after a return to the planner, print `S/summary.md` again with `node S/tools/check.mjs <B>/openspec-kit2 --summary` under its existing introduction, and run tasks 1.2 and 2.3 to 2.5 again. Otherwise record that `S/summary.md` is as planned.
- [x] 7.3 Prepare the acceptance prompts for the owner, without asking them: for Human Acceptance 1, the path of `S/summary.md` and the delivered sizes; for Human Acceptance 2, the paths of `S/command-candidates.md` and `S/overlap.md` and the sentence that no command is built and no step is edited.

## 8. Corrections after Change Review round 1

`findings.md` round 1 and `plan-review.md` round 6 give the reasons. The reduced text in `S/reduced/` changed: boundary clauses were put back in most rules. The delivered F holds the earlier reduced text, so it is applied again from the base. Call the copy of K at the base **B**, as in task 1.1.

- [x] 8.1 Run `node S/tools/check.mjs <B>/openspec-kit2 --sizes` and `node S/tools/check-codelivery.mjs <B>/openspec-kit2`. Expected: `0 problems`; `static Statements: 46893 -> 37277`; `pasted Statements: 166586 -> 116503`; `12 boundary rows rest on another rule; 0 problems`.
- [x] 8.2 Put F back to the base and remove the reference copy, so that `apply.mjs` starts from the same state as in task 2.2: `git show 95b6d77c5862626c36634669e2a0b07e470331e6:openspec-kit2/framework.md > openspec-kit2/framework.md`, then `git rm -q openspec-kit2/reference/rules-before-m1.md`. Then run `node S/tools/apply.mjs openspec-kit2 --write`. Expected: `63 items in reduced/, 61 changed; 3 Definitions extended; reference copy of 66 items`, and `wrote reference/rules-before-m1.md and framework.md`. `git add` the reference file again. Check: `git diff --stat HEAD -- openspec-kit2/reference` prints nothing, because the reference copy is the same as before.
- [x] 8.3 Run tasks 2.3, 2.4 and 2.5's three commands again. Expected: `66 items compared; 0 problems`; `55 citations by lead checked; 0 problems` with the one `already there:` line; `49 rows with a carrier found, 61 by reading, 0 with a carrier missing`.
- [x] 8.4 In `evidence.md`, section "Automated Evidence 6", correct the record of the "by reading" rows: for each row whose carrier is a built command, name the file that holds the behaviour. For `sessions.launches` 15.4 the carrier is `bin/lib/session-ops.mjs`, where `start` refuses a primary checkout that is not on the default branch; the Definition's "What `start` checks first" does not state it. Do not repeat the table's reason as the result.
- [x] 8.5 Run `node openspec-kit2/bin/render.mjs --sizes`, and set the limits again as tasks 3.1 to 3.4 did: the budget table and the section "After M1" of `K/docs/card-weight.md` (figures and limits of design D8, Statement totals 46,893 to 37,277 and 166,586 to 116,503), and `LIMIT` in `K/bin/agents-block.mjs` and the figure in section 13 of `K/bin/check-actions.mjs`, both from 41000 to 42000. Check: `grep -rn "41000\|41,000" openspec-kit2/bin openspec-kit2/docs` finds nothing, and every row of `render.mjs --sizes` is `ok`.
- [x] 8.6 In `K/docs/card-weight.md`, "The budget": rename the column "Projected" to "Measured" and change the sentence under the table that defines "Projected" to say that the figures are measured after item M1. Leave "The projection" as W1's record. Check: `node openspec-kit2/bin/check-framework.mjs` still reads every limit (no "budget" FAIL).
- [x] 8.7 In `K/README.md`, row `reference/`: replace "nothing reads it" with "no command reads it for an agent; `check-framework` checks that it is complete".
- [x] 8.8 Run the kit's checkers as tasks 5.1 and 5.2 did: `check-framework`, `check-actions`, `check-records`, `check-session`, `check-server` and `check-interface`. Expected: no FAIL.
- [x] 8.9 Record the results of 8.1 to 8.8 in `evidence.md` under a new heading "Corrections after Change Review round 1", with the new sizes table, and commit through the workflow's checkpoint. Start no test session: the confirming run is not repeated unless `plan-review.md` records the owner's decision to repeat it.

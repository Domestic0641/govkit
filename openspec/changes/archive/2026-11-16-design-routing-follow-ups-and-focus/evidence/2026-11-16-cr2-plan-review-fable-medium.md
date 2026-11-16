# Stage 1 result: Plan Review of the CR-R2 correction

**Overall.** The corrected plan carries out decisions 1–6 in substance, and the byte-identity limit is workable. It is not yet executable as written, for four reasons:

- R2f cannot tell itself apart from R2.
- The proof claims "final text" checks that no sitting runs after R2f.
- D9 leaves several design choices to the drafter.
- The terminal rule gives no path for a failed byte-identity check.

All four are plan-level fixes to `design.md`, `tasks.md` and the two task files. None reopens the owner's decisions.

**Common to every item.**
- **Source:** Feedback Items carry the six checks in the supplied feedback. Review Findings are my own.
- **Target:** plan at `1b76ff9d`, baseline `ddc0fc68`. C is `openspec/changes/design-routing-follow-ups-and-focus/`; W is `roadmaps/action-framework-conversion/workspace/`.
- **Permission:** review only. Nothing here grants a correction, a waiver, a plan change or a launch.

## Feedback Items

### Feedback Item 1. Byte-identity limit: workable, with three Statement passages the drafter must build around

- **Claim:** no always-on Statement has to change for D9. I read all nine extracted parts in `C/live-check/apparatus/run-3/rules.md` against D9 items 1–11.
- **Mechanics:** `extract-rules.py` finds each element by its heading and field label, not by line number. Edits elsewhere in `W/drafts/routing.md` therefore do not disturb the check. The task's command matches the script's usage.
- **Passages that constrain D9 but need no change:**
  - `routing.primary-idea-first` › "The other sides" says the line is carried out "when the line reaches it (preamble `open-items`)". The new fact must therefore surface lines through `open-items`, or that citation goes stale. D9 lists "`open-items`" and "the new fact" as separate surfaces and does not say how they relate.
  - The same paragraph says "addressed to the idea it affects". Change destinations (item 7) must live entirely outside this Statement. This is compatible.
  - `routing.entry-action` › "Latest admitted action" says "an idea that became a change is routed as that change". D9 item 4 must agree with it (see Review Finding 3).
- **Checked and compatible:**
  - `routing.target` › "Overlapping targets" has the owner sequence, combine or separate; item 8 only adds the agent's recommendation.
  - `routing.working-mode` › OPERATE is what item 9 cites.
  - `routing.focus` › "No label" and "Switches" fit item 9's "with their yes".
- **Suggested remedy:** state in D9 item 3 that lines surface through preamble `open-items` and that the fact feeds it, or the reverse.
- **Confidence:** high on the reading, medium on the mechanics. I could not run the script.

### Feedback Item 2. Accepted points: covered except four

Covered: FI1, FI2, FI3, FI5, FI8, FI9, FI10, FI12, FI13, RF1, RF3 and RF4, plus RF2's surfaces in the workspace. Not fully covered:

- **FI4, second bullet.** Stage 2 accepted that replay (c) "leaves unstated where 'applied' is recorded".
  - D9 does not settle it. Item 6 says received lines "get an outcome there", but the route elsewhere route still writes only the disposition entry.
  - Item 6 also overlaps item 4, where a line naming a closed idea follows its disposition. D9 does not say which applies to a received line when its idea is absorbed.
  - S2r's replay (c) will meet this gap.
- **FI11, point 3 (which actions collect).** D9 item 3 says "each action on an idea or a change". The review's objection was that this includes the workers and `review.dispose`. D9 settles the plan-touching route and the `change.complete` guard, but not whether workers collect.
- **FI11, point 5 (unreachable lines).** D9 names where they are listed but not how one ends (Review Finding 2).
- **FI14 (before and after per clause).**
  - D9 says it changes "the parts of outcomes 2 and 5 named below", yet no item names an outcome 2 or outcome 5 clause.
  - Item 11 calls outcome 2's line format unchanged, while item 7 widens the destination to a change and item 9 changes outcome 2's outside-GOVERNED clause.
  - The proposal shows before and after for outcome 4 only. It is silent on the confirmed meaning's replay (a) wording, "a follow-up sent to an existing idea".
  - S2r part 6 ("each of its seven outcome parts, as D9 amends them") has to infer the amendments.
- **Suggested remedy:** add the missing statements to D9, and a short clause table for outcomes 2, 4 and 5 and replay (a).
- **Confidence:** high.

### Feedback Item 3. Fresh drafter: D9 leaves design choices open

A drafter cannot finish D9 without deciding these:

1. **What "later" means.**
   - Item 2 says the owner decides "at 'later or now?'", and item 11 keeps "later or now?" unchanged.
   - Today "later" means "wait for the next stop" (`follow-ups` › "Later or now").
   - D9 does not say whether "later" is now the decision *for its destination* (so the line is findable at once) or still a deferral. The two give different behaviour. S2r's replays list "the 'later or now?' step and the owner's decision" as separate things.
2. **The carrier outside GOVERNED.** Item 9 says "The drafter defines this carrier". That delegates a design choice explicitly. What is written in an existing idea when its `idea.intent` is entered for the item is undefined.
3. **Where item 8 lives.**
   - "Outside the always-on Statements" does not name a home.
   - `routing.md` line 9 puts only the Statements of always-on rules in the instruction file. Text placed in an Intent or in Notes of those rules may never reach the agent.
   - The same applies to item 11's general remedy, "changed outside them (Intent, Notes, other rules)".
4. **The fact's relation to `open-items`,** and its name (Feedback Item 1).
5. **The status of each owner question.** "Q3, Q5, Q7 and Q8 marked 'changed by CR-R2' or 'withdrawn'" does not say which. D9 states only Q8's result. Q7 is the sensitive one (Feedback Item 6).
6. **Record vocabulary.** `sent` is removed from `outcome`, but the property value that records *for its destination* and *create idea* is not given. The template is exact held text for A4b.
7. **The points in Feedback Item 2 and Review Findings 2 and 3.**

- **Suggested remedy:** decide each in D9. Where a point is truly the owner's, ask before execution rather than through `for-owner.md` after the last cycle.
- **Confidence:** high for 1, 2 and 5; medium for 3, 4 and 6.

### Feedback Item 4. Task ordering: 8.6 is right, but 8.4 and 8.5 claim proof that is not run

- **8.6 is correct for FI1.** Tick, commit, run the check, append to `C/evidence.md` only, confirm `matchesCheckpoint`. `matchesCheckpoint` excludes only `evidence.md`, so this order fixes CR5's cause.
- **Limitation of 8.6.** It ticks 8.7 before the handoff happens. A failed handoff leaves a false tick. Record that as accepted, or say what the orchestrator does then.
- **Defect in 8.4 and 8.5.** 8.5 says "Every check runs on the final text" and cites S2r's replays and S2r part 4 (locators). If R2f runs, S2r ran on the text before it, and "S2r does not run again" (8.4, D8).
  - The Evidence row says S2r's replays pass "on R2's final text (or R2f's)". That cannot be true for R2f's text.
  - After R2f only the path, ledger and byte-identity checks are repeated. Locators and replays are not.
- **Suggested remedy:** state in the Evidence row and in 8.5 that, when R2f runs, the replays on the final text are round 3's. Have the orchestrator repeat the mechanical locator check after R2f.
- **Confidence:** high.

### Feedback Item 5. Scope: proportionate

- **Sittings.** One redraft, one fresh audit and one conditional fix pass, with no live run, fit a rewrite of protected meaning across six workspace files. S2r overlaps round 3's replays, but it gives the only fix opportunity before the terminal round, which justifies it.
- **Simpler alternative.** I found none that is complete. The planner drafting in-session would lose the independence the review asked for in RF3.
- **Surfaces.** D9's list matches where "send" occurs in `W/drafts/routing.md`, `routing.mapping.md`, `complete.md` and `for-owner.md`. H-R9 to H-R12 do not hard-code the send mechanism, so leaving them out is right.
- **Minor:**
  - "The adapter items that name sending" matches no adapter item about follow-ups. Only A3's "sent to `review.dispose`" contains the word, and it is unrelated. Name the items or drop the bullet.
  - D6 lists seven parts for S2r, while the task file and task 8.3 have eight; "D9 coverage" is the extra one.
- **Confidence:** medium-high.

### Feedback Item 6. Changes beyond decisions 1–6: three to make explicit

- **Q7 becomes approved meaning without being named.**
  - D9 item 2 says "the stops of former D10 (Q7) keep listing undecided lines".
  - Q7 was an open owner question that `for-owner.md` calls "beyond the confirmed meaning", where "A no to Q7 removes the addition".
  - Approval model (a) implies those stops ("or at the next stop's list", FI13). The reading is reasonable, but the plan should say that decision 2 answers Q7 with a yes and mark Q7 accordingly.
- **The two owner choices in D8's terminal rule** (accept with the limitation, or hold the remainder) elaborate decision 5. They are acceptable as a presentation to the owner, but they are not the owner's own words.
- **The footer held item pre-selects a mechanism.** It names "a status line at the end of each reply … as v1's footer is" for A6b. The same item then says an agent-written line needs live proof and is held with H-A4b-3. Decision 3 was "not designed here", and the review separated three mechanisms. Make the held item mechanism-neutral, and say once which roadmap item holds what.
- **Not changed:** approval model (a), the closing rule, the preserved outcomes, the merge, and D2's review-poll note. The note matches `.openspec-kit/bin/session-handoff.mjs`.
- **Minor:** the proposal says *create idea* is decided "at the closing stop"; D9 adds "or earlier when the owner says 'now'".
- **Confidence:** medium. I did not see the six decisions as they were put to the owner, only their record in `C/findings.md`.

## Review Findings

### Review Finding 1. R2f cannot tell itself from R2 (material)

- **Claim:** R2f is launched with the same task file as R2 and nothing else, so a fresh session has no way to know that it should run only the fix pass.
- **Evidence:**
  - Sittings launch with `session-handoff.mjs start --work --task-file <f>` and an approval string (`C/evidence.md`, the S1 launch).
  - D2 forbids the orchestrator to edit a task file.
  - `r2-redraft.md` opens with "Work (R2)" and ends with "Fix pass (R2f, only when the orchestrator launches it)", with no test that the session can apply.
  - Task 8.4 says "its 'Fix pass' section", but that instruction reaches only the orchestrator.
- **Risk:** R2f redoes the redraft in the last permitted cycle.
- **Suggested remedy:** either a separate task file for R2f, or a state test at the top of the file: if the commit `R2 redraft` and the section "Audit after CR-R2" exist, do only the fix pass.
- **Confidence:** high.

### Review Finding 2. An unreachable line never ends (material)

- **Claim:** D9 item 4 lists unreachable lines at the start of `idea.intent` with a recommendation (a named idea, a new idea, or drop). It does not say where the owner's answer is recorded.
- **Evidence:**
  - The line cannot be edited (mapping departure D8).
  - The sender may be archived or closed, and "is not updated when the destination acts" (item 3).
  - Nothing in D9 says where a re-point or a drop is written, so the line is listed again at every `idea.intent` start.
  - The same holds for a declined new idea (item 5).
  - S2r's replay (d) stops at "it surfaces".
- **Suggested remedy:** name the record that ends an unreachable line and where it is written, and extend replay (d) to that step.
- **Confidence:** high that it is undefined; medium on severity.

### Review Finding 3. Item 4 omits two closing outcomes

- **Claim:** the idea ledger has five dispositions: withdrawn, became, absorbed, superseded and realized. Item 4 covers absorbed, superseded and withdrawn. A line naming an idea that *became* a change, or was *realized*, has no rule.
- **Evidence:**
  - `W/drafts/routing.md`, `idea-ledger` Write rules.
  - Audit item AR-8 raised the "became a change" case earlier.
  - The always-on Statement says such an idea "is routed as that change". That points to following the line to the change, and it cannot be contradicted.
- **Suggested remedy:** add both cases to item 4.
- **Confidence:** high.

### Review Finding 4. The byte-identity failure path conflicts with the terminal rule

- **Claim:** D8 says a failed byte-identity check "stops the run and returns to the planner". The same bullet says no further correction cycle runs, and the owner's two choices do not fit the case.
- **Evidence:**
  - Accepting a changed Statement untested contradicts decision 4.
  - R2 may not amend or reset, so a bad commit can only be undone by new work.
  - `r2-redraft.md` does not tell R2 to run the check itself before committing. Its read list does not include `rules.md` or the script, although S2r's does.
- **Suggested remedy:** have R2 and R2f run the extraction and compare before they commit. State what the planner may do on a failure, for example a verbatim restore of the Statement bytes as a bounded step that is not a new cycle, if the owner agrees.
- **Confidence:** high.

### Review Finding 5. Record inaccuracies (minor)

- `C/findings.md` (CR-R2 route) says "tasks 8.1 to 8.8" and "Task 8.7 ticks before it runs the check". The tasks are 8.1 to 8.7, and the checkpoint is 8.6. `C/plan-review.md` has it right.
- The `C/plan-review.md` preflight says "32 tasks: 30 done". I count 23 ticked and 7 open in `C/tasks.md`, 30 in all.
- `r2-redraft.md`'s read list names two sections of `C/findings.md`. CR4, CR6 and CR7, which its work cites, are defined in "Round 2", outside those sections.
- **Confidence:** high for the first and third; medium for the count, since I could not run `openspec`.

## Limitations

- **No command access.** I could not run:
  - `extract-rules.py`, so I could not confirm that the current `W/drafts/routing.md` extracts byte-identical to `run-3/rules.md`;
  - git, so I could not confirm the commits, the merge base, the merge's contents or that the worktree equals `1b76ff9d`;
  - `openspec validate`, the practice archive or the pre-integration check.
- **Partial reads.**
  - In `design.md` I read the diff hunks, D2 and D8 in full, and D1 in part. I did not reread D3–D7 or the Risks section.
  - In `W/drafts/routing.md` I read lines 1–94, 283–403 and 440–590, and took the always-on Statements from `rules.md`.
  - In the mapping and `for-owner.md` I read headings, Q3–Q8 and matched lines only. Long lines were truncated by the search tool.
  - I did not read `W/drafts/complete.md` beyond matched lines, or `held-rows.md`, `audit.md`, `progress.md`, `STATUS.md`, `C/evidence.md` beyond one launch record, `results.md`, the roadmap, or the kit standards the review instructions cite.
- **Owner's words.** I took decisions 1–6 from their record in `C/findings.md` and `C/plan-review.md`. I did not see the text that was put to the owner.
- **Real subjects.** I confirmed only that `openspec/changes/archive/2026-11-10-draft-complete-workflow/` exists. I did not check that suitable subjects exist for replays (a2), (c), (d) and (e).
- **Documentation review.** I assessed the planning artifacts for followability by a fresh session. I did not run a full check against the kit's Documentation requirements, which I did not read.
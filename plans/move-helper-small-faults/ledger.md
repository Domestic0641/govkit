# Plan ledger: move-helper-small-faults

---

entry: 1
kind: approval
record: plan-ledger
plan: move-helper-small-faults
action: planning
route: plan written
date: 2026-12-08
session: 01a256a3-4264-702e-be97-0c2f3f083619
authority: yes to all.
base: b59c31deb
summary: The move's guide will say that pushing anything a move made (the project's main branch or its records) needs your own words naming that push, each time.
approved: meaning
checked: 2026-12-08T17:19:27.907Z
recorded: 2026-12-08T20:09:55.040Z

## Approved
The Meaning part of plans/move-helper-small-faults/plan.md as checked (fingerprint 7a5aefdc4f8a).
## Shown to the owner
### How it will be built

- The move's guide will say that pushing anything a move made (the project's main branch or its records) needs your own words naming that push, each time.
- When the finish step of a move fails after it has changed something, it will say what it had already done and how to undo it, as the apply step does today.
- Follow-ups a move files will read "seen in move-from-old-kit" in place of "seen in direct work".
- The guide's table of refusals gets the missing ones (a change called finished that is still in flight, an unknown step, a finish that failed), and a check fails when the helper can give a refusal that has no row.
- A move already applied and not yet finished goes on as before: the finish step checks the same things and refuses nothing new. Only the label on its follow-ups and its message at a failure differ.
- Left out: picking a failed finish up where it stopped, any push by the helper, and relabelling follow-ups already filed.

### What changes where

| Part | Where | What changes |
|---|---|---|
| The guide | where it says nothing is merged or pushed, and at the step "The merge is a separate yes" | a push of the main branch or of the records made by a move needs the owner's words naming it, each push |
| The guide | the table of refusals | words for "called finished but still in flight" in the row for a refused proposal; a row for an unknown step; a row for a finish that failed, saying to undo and start again |
| The helper | the finish step | each change it makes is noted as it is made; a failure after the first change is reported as one refusal (`finish-failed`) that lists them and gives the undo commands |
| The helper | where it files follow-ups | the label is `move-from-old-kit` |
| The tests | the finish tests | one failing finish, the label, and the table compared with the helper's refusal codes |

### Simpler alternatives considered

- Guide text only for the failure account (tell the agent how to inspect the project after a broken finish): not chosen, because the helper is the only one that knows which step it reached, and the follow-up asks for what apply already does.
- Add only the "called finished" words to the table and no check: not chosen, because the research found one more refusal with no row, and without a check the table drifts again with the next helper change.
- For the label, this is the simplest way: one word changes.

### Risks and assumptions

- Assumes: a moving session runs the helper from this repository's files on disk, so the move of dagster-etl meets the new finish step as soon as this is merged (checked: the guide's run line and the helper's imports, research part 5; whether that move is between apply and finish now was not checked, as no other project is read)
- Assumes: text, the label and the failure message enter neither of the two fingerprints the finish step compares (checked: research part 5, read from the code, not run)
- Assumes: a finish can be made to fail after its commit in a test by a real fault, with no new option on the finish step; the task that writes the test settles it, and if it cannot, the test uses the smallest seam and the review sees it (not checked)
- Risk: the new handling hides or changes an error of the finish step in a project being moved → a successful finish runs the same steps in the same order, the existing finish tests must pass unchanged, and a fresh reviewer reads the delivery because risk is high.
- Risk: a move filed its follow-ups before the merge and others after, so one project shows both labels → only the label differs; nothing reads it to decide anything for a moved project.

### The ratings

- Risk: high: the finish step it edits commits, files records and deletes or renames branches in another project, and a move is in flight, so a mistake would land in that project
- Openness: low: each of the four faults has one obvious answer, and the follow-ups name it
- Reach: low: from the parts list: only the move skill, its tests and one scenario; nothing else in the kit depends on the skill

After your yes: the plan's tasks are written, a fresh reviewer reviews it, then it is built and checked by a fresh session, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
none open

---

entry: 2
kind: plan-review
record: plan-ledger
plan: move-helper-small-faults
action: plan-review
route: passed
date: 2026-12-08
session: 01a256a3-4264-702e-be97-0c2f3f083619
authority: none needed
base: c5c3da710
summary: The plan carries the item's whole meaning with two bounded tasks whose proofs are named tests; the ratings (risk high, openness low, reach low) are right; no open finding, four notes for the executor (the research is cited by the wrong entry numbers, the failing-finish fault must be set up before apply, the push sentence must not reach pushes the kit makes under the publishing setting, the label stretches the template's wording)
reviewer: independent · claude-bridge/claude-opus-5-5
level: review
meaning-unchanged: yes

## Read
- The packet whole: the distribution purpose, the item `move-helper-small-faults` with its R5 scenarios, distribution's requirements now, and the plan at c5c3da710. The packet's research #53 and #54 are about another change (card-lines-kept); this change's research is #55 (question) and #56 (report) on `records:research.md` (commit 91ba39730), read in full instead.
- The repository at c5c3da710: `.agents/skills/move-from-old-kit/move.mjs` (`stop`, `refused` :460, `apply` :542-597, `finish` :606-655, `main` and the command-line wrapper :688-697, `survey` :195-245, `problemsOf` :436-452), `SKILL.md` (:1-30, steps 5-8 :63-85, the table and the undo :232-264), `tests/govkit/move-from-old-kit.test.mjs` (:1-40, the finish suite :447-511), `govkit/bin/lib/git-store.mjs` `commitFiles` (:372-398), `store.mjs` `commitRecords`, `follow-up.mjs` `commitFollowUp`/`seenInOf`, `launch.mjs` (what `worker` can throw), `govkit/records/follow-ups.md:40`, the plan ledger's approval entry, and `git diff b59c31deb c5c3da710` for the skill, its test and the lib files it calls (unchanged).

## Do the tasks carry the whole meaning and nothing more?
- Each of the five meaning points has a task: the push sentence (task 2, Documentation), the failure account (task 1.2-1.3), the label (task 1.5), every refusal with a row plus a check (task 2.1-2.2), and "a move applied and not finished goes on as before" (task 1.4, held by the existing finish cases in task 1's proof). The new scenario "A finish that fails part-way" is delivered by task 1 and shown by its new test; the twelve unchanged scenarios are held by the existing tests. Nothing in the tasks goes beyond the item: no push by the helper, no resume, no relabelling, no new proposal problem or survey field.
- Parts affected lists every file the tasks change: SKILL.md, move.mjs, the move test, and `capabilities/distribution.md` (the scenario at acceptance). Nothing else is touched; `govkit/bin/lib/` is read only.
- The files and lines named exist at c5c3da710 (the skill, its test and the lib files are unchanged since the research's base b59c31deb): `apply`'s `done` and catch at :552/:592-595, `finish` at :606-655, the label literal at :629, `unknown-step` at :692, the table at :232-250, the `kit` seam at T:343-344.
- Proofs: task 1 runs three named tests of one file (the new case and the two existing finish cases); task 2 runs one named test. Both are short (the whole file is about 17 s). Each would show its claim: the failing case checks the code and the listed steps as machine-read lines; the table test compares fixed codes. Task 2's test is built after task 1, as its Read line says, so `finish-failed` is in both files when it runs.
- Where and Profile: both tasks go to a worker; task 1 on the normal planner (an edit to code that changes another project's branches and records), task 2 on the strong architect (guide wording). Right for the risk.
- The fault the failing test uses is real and fits (see note 2): `commitFiles` refuses a branch checked out in a worktree (git-store.mjs:376-377), and the purposes commit is the first step after the branch commit, so the case fails exactly after one change.

## Are the Tests and Documentation sections sound?
- Tests: each names the behaviour, the regression it guards, the method and the task. A bug fix is proven by tests that fail on the old code (no `finish-failed` today; no label assertion today; `unknown-step` and `finish-failed` have no row). The failing case uses a real fault, not a test-only option, and adds one worktree inside the existing scratch project, which the file's cleanup and guard already cover. The table check compares codes, not prose, which the standard allows for machine-matched tokens. The time budget (60 s alone, `tests/TESTING.md:30`) is named and kept.
- Documentation: one document, `SKILL.md`, its reader (the agent that runs a move), its kind (for users) and its points (the push sentence near the top and from the merge step; the check-refused row naming "called finished" and saying it lists examples; rows for `unknown-step` and `finish-failed`; the undo section for a part-way finish). Each point is checkable against what is built. See note 3 on the push sentence's scope.

## Are the stated risks true, and what was left out?
- "The helper runs from this repository's files on disk": true. `move.mjs` imports the kit by relative path (:16-23) and SKILL.md:14-17 says to run it from this repository; each step is a new process.
- "Text, the label and the failure message enter neither fingerprint": true. `finish` compares `sha(proposal text)` (:615) and `sha(JSON.stringify(S))` (:616); neither holds the label, the message or the guide. The label is written only into new follow-ups.
- "A finish can be made to fail after its commit by a real fault": true, with a condition the plan does not state (note 2). A records worktree made after `apply` would be in `S.worktrees` (:238), so `finish` would refuse `check-refused` (:446) or `survey-changed` (:616) before its commit. The worktree must be made before `check`/`apply` and left in the proposal's "## Worktrees" with owner words.
- "The new handling hides or changes an error": limited as claimed. Before the commit nothing changes (task 1.4), and the existing finish cases must pass unchanged. After the commit, refusals from `commitFollowUp`/`checkTarget` (`bad-summary`, `draft-invalid`, `no-capability`, `clash`) are folded into `finish-failed` with their first line kept. That is right: today they wrongly say "Nothing was written." after the branch commit and the purposes.
- Left out: the push sentence's scope (note 3). Read as "every push of the records branch, each time, needs words", it would cover pushes the kit itself makes later in the moved project under its publishing setting. Capability authority treats those as not needing words (`capabilities/authority.md:88-90`). The sentence should speak of the moving session's own pushes. A second gap is small: a catch that keeps only the first line of a `GitError` drops its stack. `apply` does the same, and the message names the cause, so it is acceptable.
- The research covers every surface the meaning touches. I checked it against the code above. The only gap is the worktree condition in note 2.

## Can the tasks deliver the meaning and serve the purposes?
- Yes. The account at a failure, the label and the table serve the distribution purpose: a move that breaks tells the owner where the project stands. The push sentence serves the Outcome objective and capability authority (R5: pushing needs the owner's words). The owner's time is served because nothing new is asked during a move.
- Every requirement of distribution stays true. R5 gains one scenario, and the others are unchanged in behaviour. Task 1.4 keeps the checks before the commit and the success path the same, so a move between `apply` and `finish` is not refused anew. Capability authority's "publishing setting" scenario stays true if note 3 is followed.

## Is the plan's level right?
- Risk: high. Agreed. The finish step commits, writes records and deletes or renames branches in another project, and a move is named as in flight; a wrong catch or account would land there.
- Openness: low. Agreed. Each fault has one answer that the follow-ups already name (apply's pattern for the account, the skill's name for the label, a code comparison for the table, one sentence for the push). Resume and an automatic undo are rightly left out.
- Reach: low. Agreed. Only the skill, its test and one scenario change. No release holds the skill and no other part of the kit imports it.
- The route follows: risk high gives the full path, with this plan review and a fresh delivery review. The review level `review` fits.

## What could be improved
- The record template's `seen-in` says "<plan, or "direct work">", but the move will store `move-from-old-kit`, which is neither in a moved project; the template (and `seenInOf`'s message) could name "or the process that filed it" · why: the stored label and the template's words disagree, so a reader cannot tell whether the label is valid · seen: govkit/records/follow-ups.md:40, follow-up.mjs:82 against the plan's label decision · for: records
- The two existing follow-ups `the-packet-of-a-plan-review-prints-the-r-20261208` and `a-plan-s-research-relied-on-can-cite-an-20261207` happened again here: the plan cites #53/#54, which became card-lines-kept's entries when that plan was committed first, and the packet printed them. No new follow-up; this is a further case for those two.

## Findings
- [note] The plan's "Research relied on" cites `#53` and `#54`, which are card-lines-kept's question and report; this change's are `#55` and `#56` (records:research.md, commit 91ba39730). Correct the numbers when the plan is next touched; the tasks do not depend on them · evidence: plans/move-helper-small-faults/plan.md "Research relied on"; records:research.md entries 53-56
- [note] For the failing-finish case, the records worktree (and a `records` branch, if the scratch project has none) must exist before `check`/`apply` and be left in the proposal's "## Worktrees" with owner words. Otherwise `finish` refuses `check-refused` or `survey-changed` before its commit and never reaches the fault · evidence: move.mjs:238, :444-449, :616; git-store.mjs:376-377
- [note] The push sentence in SKILL.md should speak of pushes the moving session makes (of `main` after the merge, of `records` after finish). It should not reach pushes the kit later makes in the moved project under its publishing setting, which capability authority does not put on the always-yes list · evidence: capabilities/authority.md:88-90; plan Documentation section
- [note] The label `move-from-old-kit` is accepted by the code but is neither a plan nor "direct work" as the follow-up template words it; harmless for this change (nothing reads it to decide), offered as a follow-up above · evidence: govkit/records/follow-ups.md:40; follow-up.mjs:79-84

---

entry: 3
kind: evidence
record: plan-ledger
plan: move-helper-small-faults
action: execute
route: delivered
date: 2026-12-08
session: 01a256a3-4264-702e-be97-0c2f3f083619
authority: none needed
base: b0e9e09ee
summary: A finish that fails after its commit now refuses finish-failed with what it did and how to undo it; its follow-ups are seen in move-from-old-kit
task: 1
outcome: done
worker: tasks-20261208201249 · claude-bridge/claude-opus-5-5

## Done
- `.agents/skills/move-from-old-kit/move.mjs`: from the commit on the move's branch onwards, `finish` runs inside one try and notes each change as it makes it (the commit with its short id, the purposes committed on the records branch, each follow-up by id, each deleted branch with its last commit, each rename with both names, the worktree removal). On any throw, a new `finishFailed` builds one Refusal `finish-failed (stop): <first line of cause>`, then "Done before it failed:" with one `  - <step>` line each (or `  nothing`), then "To undo it:" with one line each: worktree remove (only when it is still there), `branch -D move-to-govkit` (when committed), `branch -m` back for each rename, `branch <name> <sha>` for each deleted branch, and the records paths to drop from the records branch; then "Then start the move again from apply." It does not say nothing was written and undoes nothing. Everything before the commit (checks, order, refusals, survey, state file) is untouched; a successful finish makes the same changes in the same order and prints the same report.
- The `file` helper stores `seenIn: 'move-from-old-kit'` instead of `'direct work'`.
- `tests/govkit/move-from-old-kit.test.mjs`: new case "a finish that fails part-way …": a `records` branch checked out in a second worktree, left in the proposal's "## Worktrees" on owner words, so the records commit refuses after the move's commit; it reads the code, the done lines and the undo lines as separate parts, checks main is unchanged and the commit exists; the second worktree is removed in a `finally`. The existing successful finish case gains one assertion that every filed follow-up's stored seen-in is `move-from-old-kit`.

## Proof observed
`node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs`: tests 3, pass 3, fail 0 (about 6 s; the cleanup guard in `after` raised nothing). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: move-helper-small-faults
action: execute
route: delivered
date: 2026-12-08
session: 01a256a3-4264-702e-be97-0c2f3f083619
authority: none needed
base: b0e9e09ee
summary: The move's guide now says a push needs the owner's own words each time, its table of refusals has every refusal the helper can give, and a test fails when one has no row.
task: 2
outcome: done
worker: tasks-20261208201403 · claude-bridge/claude-fable-5-2

## Done
- `tests/govkit/move-from-old-kit.test.mjs`: one new case at the end of the file, "the guide's refusal table has a row for every refusal the helper can give". It reads `move.mjs` and `SKILL.md` in-process, collects every code given to `stop(` and every `…-failed (stop)` code built directly, and fails naming each code that does not stand in backticks in the first column of the table under "Refusals and what to do". It also fails if the source scan no longer finds `check-refused`, `apply-failed`, `finish-failed` or `unknown-step`, so it cannot pass by finding nothing.
- `.agents/skills/move-from-old-kit/SKILL.md` (reader: the agent that runs a move; kind: for users). Points made, each once:
  - near the top, a paragraph "A push needs the owner's own words, each time": the moving session pushes nothing the move made (the default branch after the merge, the records branch after `finish`) unless the owner's words name that push; neither the yes to the move nor the yes to the merge covers it. It speaks only of pushes by the moving session, as the plan review's note asked.
  - step 8 (the merge) points to that paragraph and does not restate it.
  - table of refusals: the `check-refused` row says the helper's message gives every problem and that the row's list is of examples, and adds a change called finished that the survey still shows in flight; a new row `unknown-step`; a new row `finish-failed` (read what was done, undo exactly that as the message says, start again from `apply`).
  - "Undoing a move": one sentence saying the same for a finish that failed part-way.
  No other passage of the guide changed. Checked against `move.mjs` as task 1 left it: `finishFailed` (the message's "Done before it failed" and "To undo it" parts, and "Then start the move again from apply"), `problemsOf` (the finished-but-in-flight problem), and the `unknown-step` stop.

## Proof observed
`node --test --test-name-pattern "refusal table" tests/govkit/move-from-old-kit.test.mjs`: before the guide was edited it failed, naming `finish-failed` and `unknown-step` as missing; after the edit, 1 passed, 0 failed. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The guide says a failed finish is undone "as it says", not "with the commands given", and says it fails "at its commit of the move's branch or at a later step": the helper's undo list can hold a line that is not a command ("drop from the records branch: …"), and a failure of the commit itself also gives `finish-failed`, with nothing listed as done · evidence: .agents/skills/move-from-old-kit/move.mjs `finishFailed` and the `try` in `finish`

---

entry: 5
kind: delivery-review
record: plan-ledger
plan: move-helper-small-faults
action: delivery-review
route: passed
date: 2026-12-08
session: 01a256a3-4264-702e-be97-0c2f3f083619
authority: none needed
base: 657926145
summary: Both tasks are delivered as planned and proven; the guide, helper and tests stay inside the parts listed; two notes (the plan cites the wrong research numbers, and a failed commit's undo list leaves out deleting the move's branch), no open finding
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 5.5 s
        1..3
    ok 1 - finish
      ---
      duration_ms: 4901.431084
      type: 'suite'
      ...
    1..1
    # tests 3
    # suites 1
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5443.672277
- task 2 · `node --test --test-name-pattern "refusal table" tests/govkit/move-from-old-kit.test.mjs` · exit 0 · 0.3 s
    # Subtest: the guide's refusal table has a row for every refusal the helper can give
    ok 1 - the guide's refusal table has a row for every refusal the helper can give
      ---
      duration_ms: 3.026496
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 301.017194

## Mechanical check
- Size: 3 files changed, +71 -9 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: none
- Open or note findings in the evidence: 4.1 [note] The guide says a failed finish is undone "as it says", not "with the commands given", and says it fails "at its commit of the move's branch or at a later step": the helper's undo list can hold a line that is not a command ("drop from the records branch: …"), and a failure of the commit itself also gives `finish-failed`, with nothing listed as done · evidence: .agents/skills/move-from-old-kit/move.mjs `finishFailed` and the `try` in `finish`
- Project check: `node --test tests/govkit/*.test.mjs` passed · 512.3 s (expected 300 s)
- Ran long: the project's check took 512.3 s (expected 300 s); it passed, and a follow-up is offered
- Proof lines: task 1 80d81ddcc93f; task 2 e0ea3b679ee0
- Checked on: code 9e7aeab2c5176fb39c422ddbb69c90fec495712e · default branch d01ba68fb92fdcb3246d993bf5e32858ca8d0336 · project check passed
flags: none

## What was read and what the check flagged?
The mechanical check (both proofs exit 0; size 3 files, +71 -9; no file changed outside a step or Read line; no named file left unchanged; no evidence differing from its task; the project check passed in 512.3 s against 300 s expected, flagged as long with a follow-up offered; one note finding, 4.1), the plan, evidence entries 3 and 4, the changed-file list, and the diff b0e9e09ee..657926145 of `SKILL.md`, `move.mjs` and `tests/govkit/move-from-old-kit.test.mjs`. The packet's research entries #53 and #54 are about another change (card-lines-kept); this change's research is #55 and #56 on the records branch, which I read for parts 2, 4 and 5 (see Findings).

## Is each task delivered as planned?
- Task 1 (a failed finish says what it did; the follow-ups name the move): yes. In `finish`, everything from the commit on the move's branch through the worktree removal sits in one `try`. Each change is noted as it is made: the commit with its short id, the purposes, each follow-up id, each deleted branch with its last commit, each rename, and the worktree removal. The `catch` throws one `finish-failed (stop)` Refusal built by `finishFailed`. It gives the cause's first line, "Done before it failed:" with one line per step, then "To undo it:" and "Then start the move again from apply." It does not say "Nothing was written" and undoes nothing itself (1.2, 1.3). The checks before the commit are untouched, so their order and refusals are unchanged, and no field was added to the survey or the state file. The successful path does the same git and record calls in the same order (1.4). `file` now stores `seenIn: 'move-from-old-kit'` (1.5). The proof ran in the mechanical check (3 pass, 0 fail) and covers the new "fails part-way" case and the two existing finish cases.
- Task 2 (the guide names the push; its table has every refusal): yes. The paragraph on pushing is near the top, and step 8 points to it. The table rows are as planned: `check-refused` widened, plus `unknown-step` and `finish-failed`. The undo section has its sentence. The "refusal table" test passed in the mechanical check (1 pass). The evidence says it failed before the guide was edited, naming the two missing codes.

## Did anything unplanned change?
Nothing. The diff stat also shows `plans/move-helper-small-faults/ledger.md`. That is this change's own ledger (evidence entries 3 and 4), a record and not a deliverable. Inside the three files, every hunk belongs to its task. The only other edit is the `let sha1` / hoisted `filed, renamed, deleted, empty` declarations, which the `try` needs so the report after it can read them.

Scope:
- Parts: every changed file is in Parts affected. The distribution scenario is planned for acceptance, and nothing under `govkit/bin/lib/` was touched.
- Ratings: risk stays high, with no new behaviour on success. Openness is still low. Reach is still low: only the skill and its test.
- Requirements the item did not name:
  - The authority requirement on pushing: the guide's new paragraph agrees with it.
  - The follow-ups rule on the "direct work" label: `move-from-old-kit` is a valid name, and the rule allows a named label for named work.
  - A move between apply and finish: nothing feeds the proposal hash or the survey fingerprint (research #56, part 5). The added "called finished" words are guide text only; `problemsOf` is unchanged.
  - No requirement is made untrue.

## Was every action taken covered by an approval?
Compared the evidence's "Actions that needed a yes" (entry 3: none; entry 4: none), the tasks' "Actions: none" lines, and the plan's "Actions that need a yes: none". None was taken. The diff writes into no other project, pushes nothing and installs nothing.

## Were the planned tests and documents made?
- Tests:
  - Failing finish: made with a real fault and no test-only option on `finish`. The records branch is checked out in a second worktree, left on the owner's words. The test checks the code, the one done line, the exact undo lines, the absence of "Nothing was written", that main is unchanged and that the commit exists. It removes the second worktree in `finally`.
  - Label: one `deepEqual` on the stored `seenIn` in the existing successful case.
  - Existing finish cases: unchanged apart from that one planned assertion.
  - Refusal table: compares the `stop('…')` codes and the `…-failed (stop)` codes with the backticked codes in the table's first column, and guards against an empty scan.
  - All were run by the mechanical check.
- The document (`SKILL.md`, for the agent running a move): makes each planned point once, and each is true of `move.mjs` as built. The `finish-failed` row's "undo exactly that as it says" covers the non-command line "drop from the records branch: …", as note 4.1 explains.

## Is each scenario shown by evidence?
- The twelve unchanged scenarios of the move requirement ("Changes in flight" through "The report"): shown by the project check passing on 9e7aeab2c. No existing test assertion changed except the planned label assertion.
- "A finish that fails part-way": shown by the new test, which passed in task 1's proof. The message lists the branch commit as done and gives the commands that undo it, and the default branch stays where it was.
To check: in the change's worktree, run `node --test --test-name-pattern "fails part-way" tests/govkit/move-from-old-kit.test.mjs`. It should pass. Then read the `finish-failed` row and the "A push needs the owner's own words" paragraph in `.agents/skills/move-from-old-kit/SKILL.md`.

## What could be improved
- The delivery-review packet gives the reviewer the research by the numbers the plan cites, so a wrong citation hands over another change's research with no warning · why: the reviewer reads the wrong evidence unless they check the records branch themselves · seen: this packet carried #53/#54 (card-lines-kept) for move-helper-small-faults, whose research is #55/#56 · for: research

## Findings
- [note] The plan's "Research relied on" cites `#53` and `#54`; this change's research is #55 (question) and #56 (report) on the records branch, and #53/#54 belong to card-lines-kept · evidence: plans/move-helper-small-faults/plan.md "Research relied on"; records:research.md entries 53-56
- [note] When the commit on the move's branch itself fails (for example, a project commit hook), the undo list gives only the worktree removal and not `git branch -D move-to-govkit`, though task 1.3 lists deleting the move's branch. Starting again from apply then refuses `branch-exists`, which prints both commands, so the move recovers · evidence: .agents/skills/move-from-old-kit/move.mjs `finishFailed` (`if (undo.committed)`); `branch-exists` at move.mjs:551
- [note] A deleted branch whose last commit could not be read (`lastCommit` returns `unknown`) would get the undo line `git branch <name> unknown` · evidence: .agents/skills/move-from-old-kit/move.mjs `lastCommit` (line 601) and `finishFailed`

---

entry: 6
kind: completion
record: plan-ledger
plan: move-helper-small-faults
action: completion
route: accepted
date: 2026-12-08
session: 01a256a3-4264-702e-be97-0c2f3f083619
authority: accept.
base: 99ce7654f
summary: accepted: The move's guide will say that pushing anything a move made (the project's main branch or its records) needs your own words naming that push, each tim
outcome: accepted

## Scenarios
- move-helper-small-faults · A project on the old kit can be moved to govkit · Changes in flight: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · A branch that holds nothing: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · A branch that holds work: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · Specs become capabilities: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · A divider line in a spec: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · Specs that are better regrouped: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · A spec that looks out of date: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · History is kept: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · Unfinished wants: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · The old kit is replaced: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · Places that call the old kit: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · The report: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases
- move-helper-small-faults · A project on the old kit can be moved to govkit · A finish that fails part-way: confirmed by proof · accepted on the proof: `node --test --test-name-pattern "fails part-way|commits the branch and the records|has changed since apply" tests/govkit/move-from-old-kit.test.mjs` passes: the new case and the two existing finish cases

## Waived
none

## Follow-ups raised
- the-project-s-check-ran-long-in-plan-mov-20261208 · open
- the-delivery-review-packet-gives-the-rev-20261208 · for research · open
- the follow-up template's seen-in line (for records) · open

## Not accepted
none

## Integrated
- Merged: 99ce7654f (change/move-helper-small-faults) into main
- distribution: changed R5 · A project on the old kit can be moved to govkit
- Items delivered: move-helper-small-faults

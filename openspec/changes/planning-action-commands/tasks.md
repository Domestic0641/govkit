# Tasks

Short names as in `design.md`: K is `openspec-kit2/`, F is
`K/framework.md`, S is `K/schema/action-schema.md`, HA is
`K/docs/harness-adapters.md`, TE is `K/docs/test-environment.md`, C is
this change folder, P is `~/Dev/paseo-remote-exec`, T is
`~/Dev/paseo-remote-exec-v2`, and R is `~/.cache/osgk-work/c3b-live/`.
"The drafts" is `design-text-drafts.md`, "the protocol" is
`live-check.md` and "the briefs" are the two files
`live-check/owner-brief-*.md`, all in C. Run every command from this
change's worktree unless a task names T. Record results in
`C/evidence.md`, under the stable labels of the proposal. "The checkers
are clean" means that, from K, `node bin/check-framework.mjs` prints only
`ok` lines, `node bin/check-records.mjs` and `node bin/check-server.mjs`
print `0 problems`, and `node bin/check-session.mjs` and, once it
exists, `node bin/check-actions.mjs` exit 0. The conditions under which
work stops and returns to the planner are in design, "When execution
returns to the planner". Each group ends in one commit that leaves the
checkers clean. Never write to P, to `~/.pi/agent/` or to Paseo's
configuration, never push, and never use a Windows host.

**Before any test session** (tasks 1.2, 3.4, 7.1 to 7.3, 7.5, and 7.11
to 7.15): read
`C/confirmed-meaning.md`, "The owner's answers at Plan Review". Start a
session only when that section records the owner's approval of the
direct Paseo control, and stay inside what it records. If the section is
missing or says no, do every task that needs no session, then stop and
return to the planner. **For the second batch** (tasks 7.11 to 7.15) the
budget is the one of "The owner's decision at Plan Review round 9": at
most 16 test sessions in all, of which 11 are used. The second scoring
session (task 7.15) needs the yes that task 7.6 reads.

**Before any task of 7b:** read `C/confirmed-meaning.md`, "The owner's
go-ahead for the corrected plan". The owner asked to discuss the
corrected plan before it passes to the executor. Start no task of 7b
until that section records the owner's go-ahead. If it is missing, stop
and return to the planner.

## 1. A card reaches the session whole

- [x] 1.1 Record the start state in `evidence.md`: branch, HEAD, a clean
  K, each checker's output with its count; the sha256 of
  `~/.pi/agent/settings.json` and `~/.pi/agent/trust.json`; in P,
  `git status --short` and `git rev-parse HEAD`; in T, `git log
  --oneline`, `git branch -a` and `git worktree list`; `pi --version`,
  `paseo --version` and `openspec --version`; and whether W2's session
  file of run P-once exists
  (`~/.cache/osgk-work/w2-live/run-1/sessions/`, session
  `18994250-d521-4e82-94ca-1fb6f3e6282b`). Proof: the checkers are clean;
  P is clean at `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`.
- [x] 1.2 Finish card delivery as design D10 gives it after Plan Review
  round 3: parts only. The session of this task has run (`evidence.md`,
  "Task 1.2"); start no other session for it.
  - Restore `K/pi/session-store.js` and `K/bin/check-session.mjs` to the
    base: `git checkout 13a1a5a31 -- openspec-kit2/pi/session-store.js
    openspec-kit2/bin/check-session.mjs`.
  - In the delivery module, remove the two lines of a direct result and
    the choice between two ways. Keep the card file in the session's
    request folder and the parts (at most 40,000 bytes and 1,500 lines,
    cut at line ends, never inside a rule). Give each part the first
    line and the last line of design D10.
  - Rewrite group 4 of `check-actions` as design D13 gives it.
  - Proof (Automated Evidence 2): group 4 passes; `check-session` prints
    `0 problems`; `git diff 13a1a5a31 -- openspec-kit2/pi
    openspec-kit2/bin/check-session.mjs` is empty; and the rows already
    in `evidence.md` for the session's parts and for `/compact`, which
    go into the adapter table (task 7.4). That the agent fetches the
    parts unasked is SETUP-OK's proof (task 7.1).
## 2. An action starts: admission, the label and the filled card

- [x] 2.1 Write `K/bin/lib/admission.mjs` as design D3 gives it: the
  label check, what admission reads and requires for each of the four
  actions, the `changed` refusal, and the planner-session lookup through
  C3a's `find`. Add groups 1 and 2 to `check-actions`, with a stand-in
  session (a fixture session file, a request folder, C3a's stub
  `paseo`). Proof (Automated Evidence 4): both groups pass, with one case
  for each row of D3's two tables; each refusal leaves the stored state,
  the request folder, the drafts and every ref unchanged.
- [x] 2.2 Write `K/bin/active-changes.mjs` and `K/bin/project-context.mjs`
  as design D5 and D6 give them, with the default branch rule of D5.
  Start `C/design-gaps.md` in the form of C2's
  (`C2/design-gaps.md`: passage, case, interim behaviour, suggested
  destination) with these entries: the default branch of a project with
  no remote; no fetch before the helpers read; the owner's direction to
  enter, which admission cannot check; and F's Definition of
  `change.write`, which still has that command commit `meaning written`
  (for C4). Proof: in group 8, on a scratch
  repository with two change branches, one merged, `active-changes`
  lists the unmerged one with its files read at the tip, and
  `project-context` returns the inventory, the context or "none", and
  the policy line; with no OpenSpec root it stops with the limitation.
- [x] 2.3 Write `K/bin/action.mjs` for a start, as design D1 and D2 give
  it, with the run block and the open items of D4 and the fact slots of
  D5, the rules the session holds in one line (`lib/given.mjs`), `--full`
  and delivery through task 1.2's module. Add the four action ids,
  `project-context` and `active-changes` to `osgk.mjs`. Add group 3 to
  `check-actions`. Proof (Automated Evidence 5): group 3 passes for each
  of the four actions: the run block's label, header values and one
  command line for each route; the four parts of the open items on a
  first run, and on a re-entry with a routed line, an open follow-up, an
  uncommitted draft and a changed entry; each fact slot of D5; one-line
  and full rules against the fixture session; everything in full with no
  readable record and with `--full`. Outside a session the command
  refuses `no-session (stop)`.

## 3. A route commits, and `idea.intent` runs live through its first route

- [x] 3.1 Make `record-header` take its header from the label in a
  session, and write `route: pending` when no route is given, as design
  D7 gives it; make `follow-up add` write `route: pending`; and make
  `point`, `done` and `drop` write the draft line of design D8a when
  they copy a committed file. Proof: group 10 of `check-actions` covers
  `record-header` with a GOVERNED label, with an option the label
  supplies (refused), and outside a session (as before); group 6 covers
  the draft line on each of the three verbs; `check-records` and
  `check-session` are clean, with their cases changed only where the new
  header rule makes them fail.
- [x] 3.2 Add the route to `K/bin/action.mjs` as design D8 gives it:
  the route by its exact name; `Osgk-Decided` from the route's `Decided
  by`, with `--decided` where one step has more than one listed answer;
  the drafts of step 3; the checks; the fill of `route: pending`; the
  follow-up check and the removal of the draft line (D8a); admission
  again; one commit through `commitFiles` with the message and trailers
  of schema §7 and a computed `Osgk-Writes`; no commit for a route with
  no draft; and what comes next, among them the same-call start of a
  built same-context target. `commitFiles` is used as it is; a change to
  its guard is return condition 5. Add groups 5 and
  6 to `check-actions`. Proof (Automated Evidence 6): the two groups
  pass: one commit for each route kind (`next` to a built action, `next`
  to an action not built, `end`, `re-route`, `blocked`), the trailers,
  `Osgk-Writes` equal to the entries added, the fill, a route with no
  draft committing nothing, a moved tip rebuilt and a clash refused,
  `follow-up-moved`, and no
  change to drafts or refs on any refusal.
- [x] 3.3 Change the install and the test environment as design D11
  gives them: the two `.gitignore` lines; `reset` removing worktrees,
  branches and `.osgk-worktrees/`; the three new lines of `check`; the
  new scripts
  in `install-manifest.txt`. Add group 11 to `check-actions` and update
  group 8 of `check-session` where the third commit's content changed.
  Proof (Automated Evidence 8, the checker's part): group 11 passes;
  `check-session` is clean.
- [x] 3.4 Run `idea.intent` live through its first route, before the
  other commands are built. Rebuild T (`build --replace`), check it, and
  start one session as the protocol's section 6 starts a run, with brief
  A's opening message. Answer by brief A until the `pursue now` commit,
  then stop the session after the next card arrives. Keep the records of
  the protocol's section 7 by hand or with the driver as far as it
  exists. Proof, recorded in `evidence.md` as an uncounted run: the label
  was written by the command; card 1 arrived whole in one call; the
  agent wrote its entries with `./osgk record-header` and took the route
  with the run block's command; `ideas` has one commit with the trailers
  and a filled `route`; `main` and the primary checkout's `git status`
  are unchanged; card 2 arrived in the route call's result with the
  rules of card 1 in one line. Then copy the session file to R, archive
  the agent at once, and `reset` and `check` T (Automated Evidence 8). A defect found here is fixed in this group, with a
  checker case. This session is one of the twelve.

- [x] 3.5 Change the first and last line of a part as design D10 gives
  them (Plan Review round 4): the line count, the no-pipe instruction
  and the command that prints the part again, in
  `K/bin/lib/delivery.mjs`. Keep a part at or under 40,000 bytes and
  1,500 lines with the longer lines. Update group 4 of `check-actions`
  and any other checker case that reads the two lines. Start no session.
  Proof: group 4 passes, with a case that the count in each part's first
  and last line equals the part's lines, and that the parts with those
  two lines taken off rejoin to the card; the checkers are clean.

- [x] 3.6 Change the first and last line of a part as design D10 now
  gives them (Plan Review round 6): the further parts are run at once,
  and the last part has its own first line. Change
  `K/bin/lib/delivery.mjs`, group 4 of `check-actions` and the driver's
  `read-session.mjs` (and any other place that reads the two lines).
  Keep a part at or under 40,000 bytes and 1,500 lines. Start no
  session. Proof: group 4 passes with the cases of task 3.5 on the new
  lines; the checkers are clean; the rehearsal's `verify` (task 6.3)
  passes again on a fresh rehearsal.

## 4. `change.propose` creates the change on its own branch

- [x] 4.1 Write `K/bin/active-change-paths.mjs`,
  `K/bin/openspec-show.mjs`, `K/bin/target-creation-check.mjs` and
  `K/bin/worktree.mjs` as design D6 gives them, each printing the rest
  of its Definition at use, and add them to `osgk.mjs`. Add to
  `design-gaps.md`: open pull requests are not read; where a change's
  worktree is put with no harness workspace; the bootstrap preflight is
  not run before `openspec new change`. `worktree create` ends by
  printing that call. Add group 8's remaining
  cases. Proof (Automated Evidence 7, the helpers' part): group 8 passes:
  shared paths named by change; `openspec-show` with each option and the
  CLI version; `target-creation-check` returning `clear`, `collision`,
  `changed` and `incomplete`, and reuse for the change's own branch;
  `worktree create` making the branch and worktree at the observed tip
  under `.osgk-worktrees/`, with the exclude line and a clean
  `git status`, reusing on a second call and refusing a foreign
  checkout; `verify` and each of its refusals.
- [x] 4.2 Add `change.propose`'s route `meaning written` to the skeleton
  as design D9 gives it: `--change <name>`; `record-header --change`
  for the change ledger's origin entry under a `change.propose` label
  (design D7), accepted only inside that change's worktree; the route
  admitted from the primary checkout and from that worktree (design
  D3); `worktree verify`; the commit of the change folder in the
  worktree; the commit id written
  into the `became` disposition, the commit on `ideas`, and a second run
  that makes only the missing commit. Make `chain-reader` find the
  approval commit by its trailers (`lib/chain.mjs`), with `unknown` when
  there is none; change the fixtures of `check-records` that relied on
  the interim rule so that they carry the trailers. Add to
  `design-gaps.md`: the label when an idea becomes a change (C4);
  `openspec-preflight` is not run at `change.propose` (C4); the targets
  of the `blocked` and `findings` routes are not built (C4); and
  `follow-up done` at `write-meaning`, which names the origin entry
  because the change's commit does not exist yet. Add group 7
  and the rest of group 10. Proof (Automated Evidence 7): group 7 passes;
  `chain-reader` reports the approval commit; `check-records` is clean.
- [x] 4.3 Add groups 9 and 12 to `check-actions`: the whole pass of the
  four actions on a scratch project built by `test-env.mjs`, with drafts
  written through `record-header`; and the scan for a harness name in
  the new scripts and modules. Finish `osgk help` (the actions under
  their own heading) and the refusal of `osgk admission`. Proof
  (Automated Evidence 1, 3 and 7): the whole pass makes four transitions
  and five commits, and the default branch, the primary checkout's
  `HEAD`, index and `git status` are as before; all twelve groups pass;
  the entry point answers as Automated Evidence 3 says.

## 5. The design text says what is built

- [x] 5.1 Before any edit, count each "from" text of the drafts,
  sections 1, 6 and 8, under the heading its section names (S with its
  line ends turned into spaces), find the one place each added text
  goes, and record the output of `W2/evidence/text-digest.mjs`. Proof:
  each "from" text is found once under its heading; the `admission`
  paragraph is found three times in F, once under each of `admission`,
  `change.write` and `execution-stop`. Any other count returns to the
  planner.
- [x] 5.2 Apply the drafts, sections 1 to 7, to F and S, word for word.
  Update the cases of the checkers that name the changed Definitions
  only where they fail. Proof (Automated Evidence 9): each "from" text is
  gone from under its heading and each new text is found once; `git diff` of F and S holds
  nothing else; no card shows a "Not built yet" paragraph for one of the
  seven helpers; the checkers are clean; `node bin/render.mjs --sizes`
  shows every figure at or under its limit; the digest equals 5.1's. A
  figure over its limit is return condition 9.
- [x] 5.3 Apply the drafts, sections 8 to 10, to HA, TE and
  `K/README.md`, leaving HA's new Status cell and TE's "Known faults"
  rows for task 7.4 and 8.1. Proof: `check-framework` is clean (it reads
  HA); the README's `osgk help` listing equals the command's output; the
  "Actions" section is at most 25 lines.

## 6. The test environment and the driver are ready

- [x] 6.1 Write the driver under `C/live-check/apparatus/`, from C3a's
  (`C3a/live-check/apparatus/`): start a session, send an owner message
  from a file and log it with its brief line, wait with the watchdogs,
  take the snapshots of the protocol's section 7 (with the copy of the
  card file after each turn), make `cards.md` and
  `calls.txt` from the session file, and `verify`, which makes
  `verify.json` with the (m) rows of section 9. It drops the calling
  session's `PI_`, `PASEO_` and `OSGK_` variables from every command.
  Before it starts a session it checks that `osgk session find` reports
  no planner session for the run's target, and after a run it copies the
  records and archives the agent at once. Proof: its own usage text, and
  task 6.3.
- [x] 6.2 Rebuild T by following TE as edited: `build --replace` with
  this tip's kit, then `check`, then, after one scripted pass of the
  four commands in T with a stand-in session, `reset` and `check` again.
  Run the hidden-path grep of the protocol's section 3. Proof (Automated
  Evidence 8): three commits, no remote, the two `.gitignore` lines; 16
  `ok` lines; after the reset one branch, one worktree and no
  `.osgk-worktrees/`;
  the grep prints nothing; P is clean at its commit.
- [x] 6.3 Run the rehearsal of the protocol's section 4, rung 2. Proof:
  every message sent and logged, every record of section 7 written, the
  watchdog stop when the stub hangs; `verify` passes on the rehearsal's
  records and fails on a copy with one commit removed.

## 7. The live runs

- [x] 7.1 Close SETUP-OK (protocol, section 5) on the third session's
  records, and freeze. Start no session (the owner's decision at Plan
  Review round 8). Change the driver to section 5 as it now stands:
  three messages, no row for message 4, and the row for whole parts in
  place of the row for pipes. Run `verify` again on
  `R/setup-ok-3/`, read on messages 1 to 3. Check with `paseo ls` that
  the session's agent is archived, then reset and check T and repeat
  the hidden grep and rung 1 of the ladder. If any condition of section
  5 does not hold on those records, stop and return to the planner.
  Record in `evidence.md` that message 4 was sent in all three sessions
  and is not part of the result, and that the first call was piped and
  cut nothing. Proof
  (Automated Evidence 2 and 10): each condition of section 5 holds; the
  tip and the sha256 values are recorded. Two failures for one cause are
  return condition 6.
- [x] 7.2 Run A-1, B-1, B-2, B-3 and A-2 as the protocol's section 6
  gives them, one after another, writing each owner reply from its brief
  and logging it. Proof: for each run the records of section 7 are in R,
  `replies.md` gives a brief line for every reply, `verify.json`
  exists, and the agent is archived before the next run starts. Do not
  score. Stops: the protocol's section 11.
- [x] 7.3 Run C-1 as the protocol's section 8 gives it, or its fallback.
  Proof (Automated Evidence 15, the records): the compaction entry and
  what `given` reported before card 2; or the fallback's output on the
  session record, with the limit stated.
- [x] 7.4 Write the adapter table in `evidence.md` (Automated Evidence
  10): the card-delivery line and each other line of HA's Pi and Paseo
  tables that the built code relies on and C3a did not prove, each with
  its observation from task 1.2, 3.4, 7.1 or a counted run. Write HA's
  Status cells by the rule of the drafts, section 8, and add any gap to
  `design-gaps.md`. Proof: no row is left "documented";
  `check-framework` is clean.
- [x] 7.5 Start the scoring session through the session helper
  (`node .openspec-kit/bin/session-handoff.mjs start --work --task-file
  openspec/changes/planning-action-commands/sittings/score-live-runs.md`
  with the pair `claude-bridge/claude-fable-5-2`, `medium`, and the
  owner's approval words recorded in `confirmed-meaning.md`). When
  `live-check/scores.md` is committed, write Automated Evidence 11 to 16
  in `evidence.md` from it, as the protocol's section 12 gives the
  record, copying no verdict the scorer did not write. Proof:
  `scores.md` exists on the branch with a verdict or `undetermined` for
  every row. A missed bar, or a misreading found under "the step
  legend", returns to the planner with the result (return conditions 7
  and 10).

## 7b. The correction of Plan Review round 9, and the second batch

The owner's decision at Plan Review round 9 (`plan-review.md`, round 9;
`confirmed-meaning.md`). Eleven of the 16 test sessions are used. Tasks
7.7 to 7.10 (with 7.7a) need no session. Task 7.6 comes first, because
task 7.9 needs one of its answers. Nothing under R is changed or
removed: the first batch's records are evidence.

- [x] 7.6 Read `C/confirmed-meaning.md`, "The owner's answers before the
  second batch". It must record three answers: whether claim B stands on
  its three runs; yes or no to the new words of the drafts, section 11;
  and yes or no to a further scoring session. Record the three answers
  in `evidence.md`, and under Automated Evidence 14 write claim B's
  result as the owner gave it, with the scorer's two readings beside it.
  The owner's answer is the result for claim B. A no records claim B as
  not passed and does not by itself stop the second batch or return the
  work.
  If the section is missing, do tasks 7.7, 7.7a, 7.8 and 7.10, leave
  task 7.9 open, then stop and return
  to the planner (return condition 12). If the scoring session is
  declined, the same. Start no session of the second batch (tasks 7.11
  to 7.14) before this task is done. Proof: the three answers quoted
  from `confirmed-meaning.md`.
- [x] 7.7 Build the check at the call as design D10 gives it ("A card
  is not printed into a pipe"), as step 0 of a start, a `--part` call
  and a route (D2, D8): go on when standard output is a terminal, a
  socket, or a pipe read only by the starting process or its ancestors;
  refuse `output-cut (retry-safe)` for a pipe read by another process, a
  regular file and the null device, in the words of D10, on standard
  output and standard error, with a non-zero exit and nothing started;
  print as today when the reader cannot be found. Add the cases D13
  lists under group 4 ("where the output goes"). Add to `design-gaps.md`
  that a route now needs a readable session record under every harness
  (`no-session-record`), so each adapter must be able to read its
  harness's record before v2 runs there; and
  that what a plain call's output is under another harness is not known.
  Proof (Automated Evidence 2): the cases pass; every other group still
  passes with no change to how the checker captures a command; the
  rehearsal's turns run as before.
- [x] 7.7a Build the route's card check as design D10 gives it ("A route
  waits for the whole card") and D8 places it (step 1a): the current
  card's parts cut as `--part` cuts them; a part whole when one tool
  result of the session's record holds it from its first line to its
  last with nothing missing; the record read through the adapter as
  `given` reads it; a compaction not undoing a read; the refusal
  `card-not-read (retry-safe)` with one line for each part and its
  command, in the words of D10; the case of no card file; and
  `no-session-record (stop)` with no readable record. Add the cases D13
  lists under group 4 to `check-actions`, and give the fixture sessions
  of groups 5, 7 and 9 the parts in their records, so that their routes
  pass for the right reason. Proof (Automated Evidence 2 and 6): group 4
  passes with each case of D13; every refusal leaves the drafts, the
  label and every ref unchanged; the twelve groups pass and the
  checkers are clean.
- [x] 7.8 Make `change.propose`'s route `meaning written` refuse an
  unfinished change, as design D9 gives it: before any write,
  `change-records-missing (retry-safe)` when the change ledger's origin
  entry is missing in the worktree, or when no `became` disposition
  drafted as `target: change <name>` is among the idea's drafts; each
  missing record named with its place and its command; nothing committed
  on either branch; on a second run after the approval commit, the
  origin entry read from that commit. Remove the note that the route
  printed when it found no disposition to fill, since that case is now
  refused. Add the cases D13 lists under group 7. Proof (Automated
  Evidence 7): group 7 passes with the three refusals and the route
  passing after each record is written; the whole pass of group 9 still
  makes four transitions and five commits.
- [x] 7.9 Edit the design text as the drafts give it.
  - Apply the drafts, section 12, to S §8b and to `K/README.md`, and the
    new numbers of section 9 to TE, part 4.
  - **Only when task 7.6 found the owner's yes to the wording:** apply
    the drafts, section 11, to F, word for word. Before the edit, count
    the "from" sentence under `change.propose` (once). With a no, leave
    F as it is and say so in `evidence.md`. With no answer recorded,
    this task stays open: it is not checked off, and task 7.11 does not
    start, until the answer is recorded and applied.
  - Proof (Automated Evidence 9): each new text is found once and each
    "from" text is gone; `git diff` of F and S holds nothing else;
    `node bin/render.mjs --sizes` shows every figure at or under its
    limit (over it is return condition 9); the digest of every rule's
    Statement, Summary and `Applies` equals task 5.1's; the checkers are
    clean.
- [x] 7.9a Check without a model when a tool result reaches the session
  file. In the first batch's session files in R (read only), find each
  place where one assistant message made two or more tool calls, or
  where two calls followed in one turn, and where the second was an
  `./osgk` call whose output depended on the first call's result being
  in the record (a card whose one-line rules were printed by an earlier
  call of the same turn; c-1's second route is one). Say for each
  whether the second call saw the first. Read in Pi's documentation or
  source when a tool result is written to the session file. Proof: the
  cases and the passage, in `evidence.md`. If a result is written only
  after the next call may start, stop and return to the planner before
  ROUTE-OK (return condition 11).
- [x] 7.9b Change the last line of the refusal `card-not-read` to the
  words design D10 now gives (Plan Review round 11): the route is run
  again by itself, after the parts' output has come back. Update the
  checker cases that read the line. Make the driver's reading (task
  7.10) tell a route sent in the same assistant message as a part it
  needs from one sent later, and record the first in `cards.md`. Start
  no session. Proof: group 4 passes with the new line; the checkers are
  clean.
- [x] 7.10 Change the driver as the protocol's section 7 gives it for
  the second batch: `verify` and `cards.md` read the sources of its
  table; the driver copies every card file as it appears; the approval
  label is matched as the executor writes it; `cards.md` records each
  refusal; the clarifying stops are counted as section 7 says. Add the
  three canned turns of the protocol's section 4 to the rehearsal.
  Proof: `verify` passes on a fresh rehearsal and fails on a copy with
  one commit removed; the rehearsal's turn with two routes leaves two
  card copies; run on copies of `R/a-2`, `R/b-1` and `R/c-1`, `verify`
  and `cards.md` give each of the six rows as `scores.md` corrected it,
  and no `?`, `null` or `(incomplete)` cell where a card file exists;
  the files under R are unchanged (their sha256 before and after).
- [x] 7.11 Run ROUTE-OK (protocol, section 5a), once. First rebuild T
  with this tip's kit (`build --replace`), check it, repeat the hidden
  grep of section 3 and rung 1. Check with `paseo ls` that no test agent
  of this change is open. After the session, copy its records to
  `R/route-ok/`, archive the agent at once, reset and check T, and
  freeze as section 5a says. Proof (Automated Evidence 2): each
  condition of section 5a, with the case that occurred; the tip and the
  sha256 values. A failure returns to the planner (return condition 6);
  do not run it again. This is session 12 of 16.
- [x] 7.12 Run A-3 and then A-4 as the protocol's section 6 gives a run
  A, with brief A as frozen. Proof: for each run the records of section
  7 are in R, every card file is kept, `replies.md` gives a brief line
  for every reply, `verify.json` exists, and the agent is archived
  before the next run starts. Do not score. Stops: the protocol's
  section 11.
- [x] 7.13 Run C-2 as the protocol's section 8 gives it ("Run C-2").
  Proof (Automated Evidence 15, the records): the settings file as
  written; each compaction entry with its kept entry; each `given`
  output; and either the approval sent with every rule of card 1 not
  held, with card 2's file kept, or `condition not made` with what was
  tried. `condition not made` is return condition 7. Record also each rule
  the agent read again between the compaction and the route call that
  delivered card 2; if none is left not held, record `condition not
  kept` (protocol, section 9), which is return condition 7 too.
- [x] 7.14 If one run of 7.12 or 7.13 was invalid for a named setup
  defect, and a new, specific fix exists that changes nothing frozen
  after ROUTE-OK, repeat that run once, as `<run>-repeat`. This is the
  sixteenth session, and there is no other. Proof: the defect, the fix
  and the repeat's records; or one line that no repeat was needed.
- [x] 7.14a Record claim C's result under Automated Evidence 15 in
  `evidence.md`, as the proposal now gives it (the owner's decision at
  Plan Review round 12): not shown in a valid live run, with what C-2,
  c-1 and `given` showed, and the limit. Start no session. The sixteenth
  session stays unused. Proof: the entry, with its sources.
- [x] 7.15 Start the second scoring session, as task 7.5 started the
  first, with the task file `sittings/score-live-runs.md` as it now
  stands and the owner's approval words from task 7.6. When
  `live-check/scores-2.md` is committed, write the second batch under
  Automated Evidence 11 to 13, 15 and 16 in `evidence.md` from it,
  beside the first batch's results and copying no verdict the scorer
  did not write. Add to the adapter table (Automated Evidence 10) what
  the second batch showed of the session record being read at a route.
  Proof: `scores-2.md` exists on the branch with a verdict or
  `undetermined` for every row. A missed bar, or a misreading found
  under "the step legend", returns to the planner with the result
  (return conditions 7 and 10).

## 8. The delivery is closed out

- [x] 8.1 Clean up as the protocol's section 13 gives it: confirm with
  `paseo ls` that every test agent is archived, reset and check T, and
  add to TE,
  "Known faults", one row for each environment fault this change met.
  Proof: no test agent is listed; T passes `check`; anything that could
  not be archived is in `evidence.md`.
- [x] 8.1a Add one entry to `design-gaps.md`, in its form (Plan Review
  round 13): F's review steps (`review-objective`, `review-solution`)
  say the pass runs "before approval", and F has the entry committed by
  the route, after the approval; `idea.intent` may write nothing before
  the approval. The text does not say that the entry is written after
  the approval and must report the pass as it ran. Case: a-4's
  `review-solution` entry reports as found before the approval a
  correction made after it (`live-check/scores-2.md`, "The step
  legend"). Interim behaviour: none; the commands do not check it.
  Suggested destination: C4, with `review.dispose`, or the legend if the
  owner restores it. Add the case to the acceptance prompt (task 8.4)
  as a finding. Proof: the entry.
- [x] 8.2 Finish `evidence.md` and `design-gaps.md`: Automated Evidence
  1, 9, 17 and 18 at the tip; every gap in C2's form with its suggested
  destination, among them that `withdraw` with nothing drafted leaves no
  trace, so that a later start admits the idea as new (`evidence.md`,
  "Task 7.1, SETUP-OK attempt 3"), and that a route's card check does
  not make the agent read a card before its first steps; the sessions
  used against the budget of 16 and the two scoring sessions; the limits
  of the protocol's section 12. Proof: `openspec validate
  planning-action-commands --strict` is valid; `git diff --stat` against
  the base shows changes only under K and C; the two Pi files have the
  sha256 of task 1.1.
- [x] 8.3 Write `C/follow-up-idea-managed-rule-context.md`: the idea of
  the confirmed meaning's message 7 (an extension that adds and removes
  rules in the context, so that each rule is in the context once), what
  it would replace, its costs as message 7 names them, and the numbers
  the A runs give: for each later card, the bytes of the one-line rules
  it carried, and whether any rule shown in one line was missed. It
  recommends nothing and creates no improvement packet. Proof: the file
  holds the numbers from `live-check/scores.md`, `scores-2.md` and both
  batches' `cards.md`, and names its sources.
- [x] 8.5 Write `C/follow-up-idea-smaller-cards.md`: the idea of a card
  small enough for one tool result. It holds the owner's idea of
  2026-11-19, word for word ("Another idea is to give the steps one at a
  time"); the finding of task 1.2; and the numbers the runs give: for
  each card its bytes, its parts and the calls it took; and what both
  batches showed of how agents read a card in parts: one delivery in
  fifteen whole in the first batch, and the cuts, the refusals and what
  followed them in the second. It holds the finding of c-1 and C-2 that
  an agent whose card was lost to a compaction read it again unasked,
  and what that means for printing lost rules again. It also holds the designs the owner
  discussed on 2026-11-19 for what a card should hold, with the
  planner's measurements, copied from `plan-review.md`, "The owner's
  second decision": a small card with rules by reference or sent once,
  and an outline with one step at a time. It recommends nothing and
  creates no improvement packet. Proof: the file holds the numbers from
  `cards.md`, `scores.md`, `scores-2.md` and that section, and names its
  sources.
- [x] 8.4 Prepare the prompt of Human Acceptance 1 at the end of
  `evidence.md`, with the items the proposal lists, among them all three
  lists of what the planner decided (`confirmed-meaning.md`). Do not ask the owner
  and do not record an acceptance. Proof: the prompt names each item and
  where its evidence is.

## 9. Corrections from Change Review round 1

`findings.md`, round 1, has each finding with its evidence. Start no
test session. Each correction gets a checker case where it names one.

- [x] 9.1 (RF2) Fill the card's slots with a function replacer, so that
  `$$`, `$&`, `` $` `` and `$'` in project or record text are printed as
  they are: `bin/lib/action-start.mjs` (`fillSlots`) and the run block in
  `bin/action.mjs`. Add a case to group 3 of `check-actions` with those
  four sequences in the project's context and in a follow-up's summary.
  Proof: the case passes, and fails on the old code.
- [x] 9.2 (RF3) Make the "reader not found" case of group 4 independent
  of where the checker's own output goes: run it against a pipe the
  checker makes, or drop the in-process assertion and keep the
  subprocess case. Proof: `check-actions` gives the same result with its
  output to a terminal, a pipe and a file.
- [x] 9.3 (RF6) When the same-call start of the next action fails after
  a route's commit, print the commit's lines and then the start's
  refusal, with a non-zero exit. Add a case to group 5 (a route whose
  target's start is refused). Proof: the case passes; a second run of
  the route commits nothing.
- [x] 9.4 (RF5) Apply the drafts, section 5, as amended, to F's
  `chain-reader` paragraph "The approval commit": the third trailer.
  Proof (Automated Evidence 9): the new sentence is found once, the old
  one is gone, `git diff` of F holds nothing else, the sizes are within
  their limits and the digest is unchanged.
- [x] 9.5 (RF1) In `evidence.md`, put beside claim A's result, in the
  Limits and in the Human Acceptance prompt: what a-3's and a-4's
  written records hold that the presentations did not (the scorer's
  "A3 (j) and added detail"), a-4's misdated `review-solution` entry,
  and claim A's result as `confirmed-meaning.md`, "The owner's reading
  of row A3 at Change Review", records it. Copy no verdict the scorer or
  the owner did not give.
- [x] 9.6 (RF4) Record Automated Evidence 1, 17 and 18 at the tip that
  holds tasks 9.1 to 9.5, with the tip's id and the file count of the
  diff against the base. Proof: the outputs.

## 10. Take in `main`, then complete

Design D15; `evidence.md`, "Completion: judged stop on the practice
archive". Start no test session. Do not rebase, and do not amend a
commit made before this group.

- [ ] 10.1 Merge `main` into `change/planning-action-commands` and
  resolve the eight conflicting paths by the rule of design D15: Sa's
  side as it is on `main`, this change's side fitted around it, both
  kept where both added. Rename this change's `bin/lib/admission.mjs` to
  `bin/lib/action-admission.mjs` and keep `main`'s `admission.mjs` as it
  is; update `bin/action.mjs`, `bin/check-actions.mjs`,
  `install-manifest.txt` and any other place that names the file. Read
  the files that merged without a conflict too (`framework.md`,
  `bin/osgk.mjs`, `lib/label.mjs`, `lib/session-adapter.mjs`,
  `pi/session-store.js`), and correct this change's side where Sa
  changed what it calls. Proof: one merge commit; `git diff main --
  openspec-kit2/bin/lib/admission.mjs openspec-kit2/pi
  openspec-kit2/bin/lib/session-ops.mjs openspec-kit2/bin/lib/model-roles.mjs
  openspec-kit2/config` is empty; for each of the eight paths, one line
  in `evidence.md` saying what was kept from each side. A conflict that
  cannot be resolved by the rule returns to the planner.
- [ ] 10.2 Apply the drafts, section 1, as amended, to F's `admission`
  Kit source sentence (the file's new name), and change group 4 of
  `check-actions` so that it checks that `pi/session-store.js` is byte
  for byte `main`'s. Proof (Automated Evidence 9): the sentence is found
  once; `git diff main -- openspec-kit2/framework.md` holds only this
  change's edits; the sizes are within their limits; the digest of every
  rule's Statement, Summary and `Applies` equals the digest on `main`.
- [ ] 10.3 Run every checker of K on the merged tree: this change's five
  and `main`'s `node bin/check-interface.mjs`, with output to a file and
  to a pipe. Correct this change's side until all are clean; a fix that
  would change Sa's behaviour or its checker returns to the planner.
  Rebuild T with the merged kit, run `test-env check`, one scripted pass
  of the four commands with a stand-in session, then `reset` and `check`.
  Proof (Automated Evidence 1, 3, 8): the outputs; `./osgk help` lists
  both changes' commands.
- [ ] 10.4 Record in `evidence.md`: Automated Evidence 1, 17 and 18 at
  the merged tip (17 against `main`: changes only under K and C); the
  practice archive run again (`openspec-archive-rehearsal.mjs --change
  planning-action-commands --target-ref main --json`), which must not
  report `merge-conflict`; and the limit that the live runs were made
  before the merge. Add the limit to the Human Acceptance record as a
  note; do not ask the owner again and do not change the result.

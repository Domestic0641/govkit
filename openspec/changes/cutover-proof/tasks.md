# Tasks: cutover proof (item C7a)

The short names are those in [`proposal.md`](proposal.md) and [`design.md`](design.md): **K**, **F**, **v1**, **T**, **V**, **R**, **R2b**, **C6**, **W1**, **`<C>`**, **A**, **the pair**, **the base**, **the source**, **the brief**, **P** and **G**. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- Design decisions D1 to D22 are the specification. Anything they do not settle returns to the planner; it is not decided in place.
- **The checkers:** `node K/bin/check-all.mjs` and `node K/bin/trace.mjs check`. Each group that changes K ends with both reporting no failure, then one commit. Every card stays within its W1 budget (K's budget check in `check-all`).
- Record each result in `<C>/evidence.md` under its task number. Where a result proves an Automated Evidence or Live proof item of [`proposal.md`](proposal.md), name that item. Write each entry in one call where the kit allows it.
- The effect envelope is the one in [`design.md`](design.md), "Effect envelope". Write only under K and `<C>`, and in the test folders it names.
  - Commit no transcript, session file or raw run record. They stay in R.
  - Count every test session. Run the driver with `C7A_BUDGET=24`. Before each live run, read `R/budget.json`, and stop and report to the planner if the sessions used plus the run's expected sessions would pass 24 (expected: each comparison run 4 to 8).
- Trace each changed sentence of F in the same commit (D21).
- New code uses Node built-ins only and K's refusal format (`<code> (<class>): <text>`).
- Before every driver start, set `OSGK_OPENSPEC_CLI` to the pinned 1.14.1 runtime (the executable `node .openspec-kit/bin/openspec-preflight.mjs` reports). Keep long waits in the background and poll in short calls.
- From task 7.6's commit until task 8.3 ends, K and the v1 bundle are not changed (D14). A K defect seen then is recorded and returned to the planner.
- Incidental test, fixture and debugging choices are the executor's. Record any choice that is not obviously incidental in the task's evidence entry.

## 1. The `2>&1` wording

D8 is the specification. Cards stay in parts: `delivery.mjs`, the part size and K's Pi extension are not changed.

- [x] 1.1 The `output-cut` text in `K/bin/lib/output-check.mjs` and the standing-line sentence of `K/schema/action-schema.md` §8b, traced (D8). Proof: `check-interface` cases: a plain `2>&1` passes; a pipe to another reader is still refused; the refusal names the plain `2>&1` form as allowed; the existing byte-for-byte parts test in `check-actions` passes unchanged; `trace.mjs check` (Automated Evidence 8). Depends on: none.
- [x] 1.2 Run the checkers. Commit this group.

## 2. The authority fixes

D1, D2 and D3 are the specification.

- [x] 2.1 The owner-message reader (D1, "The reader") in `K/bin/lib/session-adapter.mjs`: `ownerMessages({file, after})` and `quotes(words, messages)`. Proof: `check-session` cases on synthetic session files: only owner messages are returned, so the hold message, a message beginning `[osgk session ` and a notice carrying another session's reply are left out; with `after`, only messages after the given tool result; whitespace and quote forms treated alike; words under 12 characters never match. Depends on: 1.2.
- [x] 2.2 The round limit (D1, "`--continue`", "The `new count:` line", "No record") in `K/bin/lib/dispose.mjs`. Proof: `check-complete` cases (D20): `continue-unverified (owner-action)` for words in no later owner message, words only before the refusal, words found only in a packet or notice, and no readable record; the bound does not move for a later tool result that only mentions `round-limit`; passes for matching words; a `new count:` line opens a count only when its quote matches; HEAD, the index, the refs and the session log unchanged on refusal (Automated Evidence 1). Depends on: 2.1.
- [x] 2.3 The planner's self-close (D2) in `K/bin/session.mjs` `doClose`. Proof: `check-session` cases: a planner self-close refused `self-close-unverified (owner-action)` without `--owner-words`, with words in no owner message, with words found only in a kit-sent message that names the session, and with a quoted message that names no session; closed with a quote naming the reference, its first eight characters or the name; worker self-close, a close with a reference and `--replaces` unchanged; nothing marked on refusal (Automated Evidence 2). Depends on: 2.1.
- [x] 2.4 The `authority` line (D3) in `disposeCheck`, and F's `review.dispose` disposition step and "Record the answer in the owner's words", traced. Proof: cases beside 2.2's: `authority-not-quoted (form)` when Owner direction quotes words the `authority` line lacks; passes when it contains one; an entry with no owner direction unchanged; the card's step text names the quote (Automated Evidence 3). Depends on: 2.2.
- [x] 2.5 F's round-limit text (D1) and planner-close condition (D2), traced. Proof: `check-framework`; `trace.mjs check`. Depends on: 2.3, 2.4.
- [x] 2.6 Run the checkers. Commit this group.

## 3. Unit files and the `findings` fold

D4 and D5 are the specification.

- [x] 3.1 Removed unit files (D4) at `tasks done` and `execution-stop` (`K/bin/lib/execute.mjs` and its callers). Proof: `check-execute` cases: `unit-file-missing (stop)` for an `apart` unit with no file and no committed entries, and for a committed unit file deleted in the worktree, naming the restore command; nothing committed; R2b's `worker-only`, `unit-elsewhere` and `unit-taken-by-caller` cases still pass (Automated Evidence 4). F's `execution-stop` and `change.execute` `tasks done` text per the Documentation Plan, traced. Depends on: 2.6.
- [x] 3.2 The `findings` fold (D5) in the `findings` route. Proof: `check-actions` cases: with research unit files present, the route folds them into `research.md` in its own commit and re-routes with no `label-elsewhere` or `entry-elsewhere`; a stray unit file still refuses `unit-unknown` (Automated Evidence 5). F's `findings-route` text per the Documentation Plan, traced. Depends on: 2.6.
- [x] 3.3 Run the checkers. Commit this group.

## 4. The step savings

D7, D9 and D10 are the specification.

- [x] 4.1 `record-header` knows the session (D7) in `K/bin/record.mjs` and `K/bin/follow-up.mjs`. Proof: `check-records` cases in a labelled session: `--help` shows only the session form and each `--kind`'s required level-2 headings in order; a matching `--idea`, `--change` or `--action` is accepted with "ignored: matches the session's label"; a different value still refuses `header-from-label` with R2b's exact call; the existing `check-actions` and `check-session` `header-from-label` cases updated where their text changes (Automated Evidence 7). F's preamble `record-header` per the Documentation Plan, traced. Depends on: 3.3.
- [x] 4.2 Trailing whitespace (D9) in the plan-writing routes, `tasks done`, `--tick` and `--done`. Proof: `check-actions` cases: trailing spaces, tabs and extra final blank lines in the change's committed Markdown are removed and reported one line per file with its count; other files and other content untouched; `git diff --check` clean on the commit (Automated Evidence 9). F's `change.write` and `change.execute` text per the Documentation Plan, traced. Depends on: 3.3.
- [x] 4.3 `change.execute --done <task> --body-file <path|->` (D10), and its line on `change.execute`'s evidence step in F, traced. Proof: `check-execute` cases: one call writes one `evidence` entry with outcome `done` and ticks the task; a body failing `body-form`, a Verification not beginning "pass", and an `apart` unit's task are refused with nothing written and nothing ticked; `--tick` cases unchanged (Automated Evidence 10). Depends on: 4.2.
- [x] 4.4 `K/README.md`: `--done` (D21). Proof: `check-framework`'s link and section checks. Depends on: 4.3.
- [x] 4.5 Run the checkers. Commit this group.

## 5. The published mode, proven live

D11 and D12 are the specification.

- [x] 5.1 `branch-cleanup`'s published mode (D11) in `K/bin/lib/branch-cleanup.mjs`, called on integrate's publishing path; F's `branch-cleanup` Definition and Effects, traced. Proof: `check-complete` cases with a local bare remote: a merged remote `change/<name>` deleted and read back; a remote tip not in the remote default kept and reported; a withdrawn change's `archive/change/<name>` published and read back before its remote branch is deleted; an unreachable remote removes nothing remote; `--local-only` and `--dry-run` unchanged (Automated Evidence 11). Depends on: 4.5.
- [x] 5.2 Run the checkers. Commit this group.
- [x] 5.3 GitHub readiness: `gh auth status` shows Domestic0641 with the `repo` and `delete_repo` scopes, and `gh repo view Domestic0641/osgk-publish-check` fails. Proof: both outputs recorded. If either differs, stop and report to the planner. Depends on: 5.2.
- [x] 5.4 The live publishing run (D12, steps 1 to 7; Live proof, the live publishing run) on G with P under `R/publish/`. Proof: each step's command and read-back recorded; step 6's release recorded as labelled test input, not as an owner decision; G deleted and `gh repo view` failing at the end, whatever the earlier steps gave. Depends on: 5.3.

## 6. The comparison tooling, rehearsed

D6, D13, D16 and D17 are the specification.

- [x] 6.1 Copy R2b's `live-check/apparatus/` to A, with its budget renamed to `C7A_BUDGET` and its run records under R. Proof: `node A/rehearse.mjs` passes runs d, c and q unchanged on the stub harness; the run u and run o failures are recorded with their output and go to 6.7 (Plan Review round 4). Depends on: 5.2.
- [x] 6.2 The driver's stale-session refusal (D6) and `clean-stale`. Proof: rehearsal cases on the stub harness: `stale-sessions` names each open `osgk-*` labelled session the run did not start; start proceeds when none is listed; `clean-stale` archives exactly those (Automated Evidence 6). Depends on: 6.1.
- [x] 6.3 `A/v1-env.mjs` `build`, the overlay commit, the bare `origin`s, `snapshot`, `clean` and `reset` (D13). Proof: rehearsal cases with no model: two builds from the same commits give the same commits; snapshot then clean removes a created workspace and worktree and keeps a pre-existing one; reset restores the fixture; `--replace` refuses a folder without the marker. Depends on: 6.1.
- [x] 6.4 `A/measure.mjs` (D16, D22). Proof: `--self-test` passes D22's known-answer cases for the measurer, written first, with the expected figure in every class and each malformed input reported and kept out; calibration over R2b's stored u-2 session files, with the tool-call total compared with R2b's recorded count and any difference explained. Depends on: 6.1.
- [x] 6.5 `A/verify.mjs` rows K-1 to S (D17) for both kits' locators, R2b's command-failure scan on both, and the terminal state (D22). Proof: `--self-test` passes D22's known-answer cases for the verifier, written first. Depends on: 6.1.
- [x] 6.6 `K/docs/test-environment.md`: V, the bare origins, `snapshot` and `clean`, and the table row for the v1 leftovers (D21). Proof: `check-framework`'s link checks; the checkers pass. Commit this group. Depends on: 6.2 to 6.5.
- [x] 6.7 The run u and run o rehearsals (Plan Review round 4; D22, "Before scoring"). Find why run u fails D-5, U-1 and U-4 and run o fails D-5 on the stub harness, including why the `Osgk-Started` trailers and `passoffs.json` `started` are empty, by checking the same rehearsal against K at the base `042cc01b2` and at this branch. Proof: the cause recorded in `evidence.md` with the command and output that show it. Then one of the following. If the cause is in the apparatus (stale stub turns, or a fixture or reader that K's later changes outdated), repair it in A, and `node A/rehearse.mjs --only=u` and `--only=o` pass, with run o's O-2 still the declared known gap. If the cause is in K, stop and return it to the planner with the evidence, without changing K. Depends on: 6.1.
- [x] 6.8 The driver's v1 side (D15, "The v1 side"; Plan Review round 5) in `A/driver.mjs`. It starts the first session in V's primary checkout on the pair and sends the open message. It follows every session of V's Paseo project created after the run's start, sends to the one whose turn it is, applies the D15 key table at owner stops, and keeps the 20/90/240-minute limits. It writes `run.driverStarted`, `run.stoppedBy` and `run.openAtEnd` as the verifier's A-2, A-3 and terminal-state rows read them. Proof: rehearsal cases on the stub harness: a session V starts later is followed; each key-table row picks its key; each time limit stops the run with its `stoppedBy`; the three fields match what `A/verify.mjs`'s A-2, A-3 and terminal-state cases expect. Depends on: 6.2.
- [x] 6.9 The v1 K-3 locator (D17). Read the names v1 gives its plan-review and delivery-review sessions from v1's helpers at this branch (`.openspec-kit/bin/`). Proof: the source lines recorded in `evidence.md`; `A/verify.mjs`'s v1 K-3 pattern matches those names, with a known-answer case for each, and matches no planner or executor name. If v1 gives them no name the pattern can read, return to the planner. Recheck at 7.3 against the v1 at the sweep commit. Depends on: 6.5.

## 7. The comparison set up and frozen

D13, D14, D15, D22 and D23 are the specification. Group 7 starts only once K1 is accepted (D23). Check D22's "before building" list first, and stop if anything is missing.

- [x] 7.1 K1 accepted and merged (D23, "The wait"): K1's change is archived on `main`; merge `main` into `change/cutover-proof` (a merge commit, never a rebase), resolving conflicts within this plan's decisions. Proof: K1's archive path on `main` and the merge commit recorded; the checkers pass on the merge. If K1 is not yet accepted, stop here and report to the planner as blocked; if a conflict needs a design choice, return it to the planner. Depends on: 6.6.
- [x] 7.2 The final sweep (D23, "The sweep") in `<C>/v1-sweep.md`: every commit from K1's base to the `main` commit merged in 7.1 (the sweep commit) that changes v1, with one disposition each. Proof: the register's commit list equals the one `git log` gives for v1's paths in that range; every entry has a disposition and, for "not carried", its reason. If any entry needs carrying, stop and report it to the planner for a bounded follow-up to K1; after that follow-up is accepted, repeat 7.1 and sweep the new range. Depends on: 7.1.
- [x] 7.3 Build V from the source with `A/v1-env.mjs build`, installing v1 at the sweep commit (D23), and rebuild T from the source with an `origin`; apply the same overlay commit on both; create V's Paseo project and `local` workspace once. Proof: both markers recorded with the source, the sweep commit, the bundle's sha256 and the fixture commits; `git ls-remote origin` on each shows `main`; `./osgk model-roles` on T and v1's model-role lookup on V both give the pair for every role and tier. Depends on: 7.2.
- [x] 7.4 The briefs (D15): `<C>/live-check/briefs/run-u.md` and `run-u-v1.md`. Proof: a byte comparison with R2b's brief shows only the header changes and, for v1, the one sentence. Depends on: 7.3.
- [x] 7.4a Ledger routes checked against the commits (K1 item 5; D17). In `A/verify.mjs`, every row that reads a ledger `route:` or `action:` also reads the `Osgk-Route` and `Osgk-From` trailers of the commit that wrote that entry, on both sides. A mismatch fails the row, with both values in its detail. Proof: a `--self-test` known-answer case in which a ledger route has been rewritten after its commit fails the row; the unchanged fixture passes. Depends on: 6.5.
- [x] 7.4b Scoring stops at the archive commit (K1 item 6; D15, D17). The driver records the commit that archives the change on the checkout's default branch as `run.stopCommit`, and stops following sessions at that point. `A/verify.mjs` and `A/measure.mjs` read the records, and the session calls, up to that commit and its time. Later work is listed in the results and not scored. Proof: rehearsal and `--self-test` cases: an edit committed after the archive commit does not change any row or measure; `stopCommit` is recorded on both sides. Depends on: 6.8.
- [x] 7.4c Reads outside the checkouts are reported (K1 item 7; D17). `A/command-scan.mjs` lists every command in the test sessions that names a path outside the run's checkout, its worktrees and R, together with its session and call. It is reported in the results for the reviewer, and it is not a scored failure. Proof: `--self-test` cases: a `grep` in `~/Dev/openspec-governance-kit` is listed; a read inside T or V is not. Depends on: 6.5.
- [x] 7.5 A dry run of each side with no model (the stub harness): driver start, the D15 key table, the `before` and `after` snapshots and `clean`. Proof: each side ends with its snapshot equal to the `before` one. Depends on: 7.4, 7.4a, 7.4b, 7.4c, 6.7, 6.8 and 6.9.
- [x] 7.6 `<C>/comparison.md`'s frozen sections (D14): the claim, the setup (with the sweep commit both sides carry through, and the planned divergences: v2's removal of the recorded reason for a test over the review threshold, K1 design D10), the overlay, the measures, the rows with each locator, and the terminal states with D18's rule for a run that does not reach the archive. Commit it, and record the commit. Depends on: 7.5.

## 8. The two runs

D15 to D17 are the specification. A failed row is a result; a completed run is not repeated.

- [x] 8.1 The v1 run (D15, "The v1 side") from the open message to the archive, or to its time limit. Then `snapshot`, `clean`, `A/measure.mjs` and `A/verify.mjs cmp-v1`. Proof: the run's records under R, its terminal state and observed models (D22), its measures and rows, and the snapshot equal to the `before` one after `clean` (Live proof, the comparison). Depends on: 7.6.
- [x] 8.2 The v2 run (D15, "The v2 side"), the same way, with `A/verify.mjs cmp-v2`. Proof: as 8.1 (Live proof, the comparison). Depends on: 8.1. Round 8: the v2 run `u` stands as the v2 result (owner, "Approve"); it is not repeated. Its terminal state is `stopped-by-kit` (D22). Make the reading repairs the real v2 records need (K-3's reviewer names, A-2, `driverStarted` and `stoppedBy` on the v2 stop path), each with a `--self-test` case, scoring both runs with the same final files, and list them in the evidence as 8.1's were. Then `clean` and `reset` T.
- [ ] 8.3 The results section of `comparison.md` (D18): both runs side by side, each class's difference in figures and per cent, whether the promotion rule is met (or "not shown" under D18 when a side did not reach the archive), and a recommendation with its reasons. Proof: every figure names its `measure.json` and every row its locator. Commit. Depends on: 8.2.
- [ ] 8.4 The short default ref (Plan Review round 8; found in the v2 run). `qualifiedDefault` in `K/bin/lib/project.mjs` returns the full `refs/remotes/<remote>/<branch>` ref when `<remote>/HEAD` is set (it reads `symbolic-ref --short` today, giving `origin/main`), so `integrate` reads the right default branch. Proof: a `check-complete` case with `origin/HEAD` set on a local bare origin: `integrate` no longer refuses `default-unavailable` with `refs/heads/origin/main`, and with the `balanced` policy it reaches the GitHub policy read; the existing integrate cases pass; `check-all` and `trace.mjs check`. Done after 8.3, as D14's freeze ends there. Depends on: 8.3.

## 9. The migration rule and the records

D18 and D19 are the specification.

- [ ] 9.1 `<C>/migration-rule.md` (D19), marked as a draft for C7b. Proof: each kind of work in flight has its rule, inventory, default, owner choices and trace; it cites roadmap C7b, the comparison and `K/docs/cutover-adapter.md` where that applies. Depends on: 8.3.
- [ ] 9.2 The summary at the head of `<C>/evidence.md`: what each Automated Evidence and Live proof item showed, the sessions used against 24, G's deletion, and the comparison's recommendation. Proof: each proposal item cited once. Depends on: 9.1.
- [ ] 9.3 Run the checkers. Commit the records, and hand the delivery to Change Review.

## Workflow follow-up

- At Change Review's acceptance stop, the owner records the promotion decision (D18): promote; promote with a named premium, naming O1 and O2 as its paydown; or do not promote.
- Change Complete then archives this change. C7b starts only after that decision.

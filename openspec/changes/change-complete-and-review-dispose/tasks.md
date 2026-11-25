# Tasks: `change.complete`, `review.dispose` and cleanup (item C6)

The short names are those in [`design.md`](design.md): **K**, **F**, **v1**, **T**, **R**, **C5**, **`<C>`**, **the base**, **the review**, **the marks**, **the live-check pair**, **the checked tree**, **the practice result** and **the ledger**. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- Design decisions D1 to D12 are the specification. Anything they do not settle returns to the planner. It is not decided in place.
- **The checkers** are:
  - `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` and `check-execute` (each run as `node K/bin/<name>.mjs`);
  - `node K/bin/trace.mjs check`;
  - from group 1 on, `node K/bin/check-complete.mjs`.
  Each group ends with all of them reporting no failure, then one commit. If `speed-up-framework-test-scripts` has integrated into `main`, merge `main` first (never rebase) and run the checkers through its runner (D11).
- Record each result in `<C>/evidence.md` under its task number. Where a result proves an Automated Evidence or Live item of [`proposal.md`](proposal.md), name that item.
- The effect envelope is the one in [`design.md`](design.md), "Effect envelope". Write only under K and `<C>`.
  - Commit no transcript, session file or raw run record. They stay in R.
  - Count every test session against 30, and run the driver with `C6_BUDGET=30`.
- Trace each changed sentence of F in the same commit (D10). Remove each helper's "Not built yet" paragraph in the commit that builds the helper.
- New commands and helpers use Node built-ins only and K's refusal format (`<code> (<class>): <text>`). Add each to `COMMANDS` and `install-manifest.txt`.
- The build order is the review's (§5, item 9): every irreversible effect (merge, removal) is built after everything that guards it.
- Incidental test, fixture and debugging choices are the executor's. Record any choice that is not obviously incidental in the task's evidence entry.

## 1. `check-complete`, the integrated-tree builder, `integrate-paths` and the store

D2, D3 and D11 are the specification.

- [x] 1.1 Create `K/bin/check-complete.mjs`, with temporary Git repositories, K's fake CLI and Sb's fake harness, a `--only=<group>` option and a duration report. Write the three failing-first cases of D3 against a v1-shaped stand-in kept inside the script as a test double:
  - reuse refused when a path other than the ledger differs;
  - reuse decided on a built tree, with no merge commit and no new ref;
  - building the local-only merge changes no checkout's HEAD, index or worktree, and afterwards only the one clean checkout that holds the default is fast-forwarded.

  Proof: each case fails against the stand-in. Record the output in the evidence entry. Depends on: none.
- [x] 1.2 Build `K/bin/lib/integrated-tree.mjs` (`worktreeTree` and `integratedTree`, D3) and `K/bin/lib/practice-store.mjs` (`<git common dir>/osgk/complete/<name>/`, with `practice.json` and `links.json`, D3). Proof:
  - `check-complete` cases show that the real index is untouched, that an ancestor default returns the tree, that a merged tree is returned or the conflicted paths are listed, and that no ref names a new object;
  - cases show a store round trip, that only the last passing result is kept, and that the store is outside every tracked tree.

  Depends on: 1.1.
- [x] 1.3 Port `integrate-paths` (`K/bin/integrate-paths.mjs` and its library), adding `defaultTip`, `defaultIsAncestor` and `--since <tip>` (D2). Remove F's "Not built yet" paragraph. Proof: the carried path cases (both sides of renames and deletions, literal strings) and a spec-drift case. Depends on: 1.2.
- [x] 1.4 Run the checkers. Commit this group.

## 2. `integration-check`

D2 and D3 are the specification.

- [x] 2.1 Port `integration-check` into `K/bin/integration-check.mjs` and its library, with D2's three adaptations: the ledger-only reuse pattern, `decideReuse` on a default commit and a built tree, and `timed-out` mapped to `fail` with `timeout after <n> s` in the reason. Remove F's "Not built yet" paragraph. Proof:
  - failing-first cases 1 and 2 now pass against K;
  - the carried cases (Automated Evidence 2, `integration-check`) pass;
  - `reuse-practice-pass: false` turns reuse off.

  Depends on: 1.4.
- [x] 2.2 Run the checkers. Commit this group.

## 3. The rehearsal and spec restoration

D2 and D3 are the specification.

- [x] 3.1 Before porting, record `plan-readiness`'s output on every `check-actions` readiness fixture, so that the later comparison has a baseline. Proof: the outputs are saved in R and their digests are in the evidence entry. Depends on: 2.2.
- [x] 3.2 Port `openspec-archive-rehearsal` into `K/bin/lib/rehearsal.mjs`, with its command, without `--roadmap-file` and through K's `openspec.mjs` runner. The saved result says "ledger". It saves to the practice store. Its gate calls `integration-check` on the default merged with the change. Include spec restoration (`recovery.spec-restoration`). F's entry has no "Not built yet" paragraph: edit its Definition and Kit source where they say what K's helper does not do ("C5 and C6"), traced. Proof: the carried rehearsal cases pass (Automated Evidence 2), and so do a restoration case and a failed-restoration stop. Depends on: 3.1.
- [x] 3.3 Point `K/bin/lib/readiness.mjs` at the new library, so that one rehearsal implementation remains. Proof: `plan-readiness`'s outputs are byte-identical to 3.1's, and the captured-evidence refusal case still refuses. Depends on: 3.2.
- [x] 3.4 Run the checkers. Commit this group.

## 4. `openspec-archive` and `link-inventory`

D2 is the specification.

- [x] 4.1 Build `openspec-archive` (thin): preflight, one call, the four result classes, `already-archived (stop)`, no retry, and the two flags only when passed. Remove F's "Not built yet" paragraph. Proof: one case per result class, the refusal of a second archive, and no retry with wider flags. Depends on: 3.4.
- [x] 4.2 Build `link-inventory` with `--archived` and `--json` (D2): the scanner, the five classes, byte-span splices, incoming links and executable dependencies. Remove F's "Not built yet" paragraph. Proof:
  - one case per class;
  - round-trip splices that keep encoding, brackets, title, query and fragment;
  - fenced and inline code are skipped;
  - an uncertain destination is classed `unsupported or ambiguous`;
  - `--archived` verifies saved rewrites.

  Depends on: 4.1.
- [x] 4.3 Run the checkers. Commit this group.

## 5. `change.complete`'s command: admission, the start and the steps

D1 is the specification.

- [x] 5.1 Add `change.complete` to `ACTIONS`, `CHANGE_ACTIONS` and `LABEL_NAMED`, with the admission refusals in D1's order and the archived-change admission. Build the start (`owner-acceptance`): it reads only and prints D1's list, `osgk cleanup list --for <name>` included. Until group 7, the list is printed as "cleanup list: not yet built", and 7.3 replaces that line. Replace the checker cases D7 lists for `change.complete` with the test-only not-built action id. Proof: one case per refusal; the start writes nothing and prints each item; the replaced cases pass. Depends on: 4.3.
- [x] 5.2 Build the five `--step <id>` modes as D1's table says, with `step-order (retry-safe)`, results re-derived from Git, the records and the store, and the closing line naming the next command. Build the `archive-change` comparison and restoration, the links step's two refusals (before a passing comparison, and `inventory-changed (stop)`), the recomputed inventory when `links.json` is missing, and the drafted completion entry. Build the blocked route after `archive-change` (D1): it commits the action's own effects and refuses `scope (stop)` for any other dirty path. Proof: Automated Evidence 3, where every step reruns safely with nothing changed, plus a blocked-route case before and after the archive. Depends on: 5.1.
- [x] 5.3 Shrink F's six step texts by D1's criterion. Remove only a sentence whose trace row names the command output or effect that replaces it. Keep every judgment sentence, `Blocked if`, Ask and stop, and the wording F's Notes keep word for word. The marks `ready-to-archive` 1–3 close as "moved to the command". Proof: `check-framework` and `trace.mjs check` pass; `trace.mjs owner` no longer lists those marks; the evidence entry lists each removed sentence with its replacing output. Depends on: 5.2.
- [x] 5.4 Run the checkers. Commit this group.

## 6. The routes `archived` and `not accepted`, and `integrate` local-only

D1, D3 and D4 are the specification.

- [x] 6.1 Build `integrate` (`K/bin/integrate.mjs` and its library): the guards before any effect and the local-only path (D4). Until group 7 lands, `branch-cleanup` is called through a stub that reports "not run". Remove F's "Not built yet" paragraph, and change `check-framework`'s not-built command fixture from `integrate` to `kit-update` (D7). Proof:
  - failing-first case 3 passes against K;
  - the carried `integrate` cases (Automated Evidence 2) pass;
  - a moved default or a scope difference stops with nothing merged;
  - only the one clean checkout that holds the default branch is fast-forwarded, after the merge is built.

  Depends on: 5.4.
- [x] 6.2 Build the `archived` route as D1 orders it:
  - the target lock around it;
  - the refusals (`follow-up-open`, `target-busy`, `primary-dirty`, `scope`, `no-check-record`);
  - the one completion commit with its trailers;
  - the `ideas` commit of the follow-up files and, when confirmed, the realized disposition (`route.mjs` `prepare` and `commit`, `follow-up-moved`);
  - `integrate`, and the report;
  - the re-run after its commit (no second commit; `default-moved (stop)` naming the steps to the successor completion commit).

  Build the `not accepted` route with `no-open-line`. Close the marks `record-completion` 1–16 as "moved to the command", traced. Proof:
  - Automated Evidence 4's refusals, each with HEAD, the index, every ref and the session log unchanged;
  - one local-only integration with the follow-up answers on `ideas` afterwards;
  - a realized disposition for a last sequence item;
  - a `follow-up-moved` stop that keeps the completion commit, and its re-run;
  - a re-run on an unchanged default and on a moved default.

  Depends on: 6.1.
- [x] 6.3 Run the checkers. Commit this group.

## 7. Cleanup

D5 is the specification.

- [x] 7.1 Build `branch-cleanup`: v1's Git guards ported, the two releases rebuilt, and the session guard on K's session interface. Every git call runs with `-C <primary checkout>`. A worktree that is the completing session's place is kept and reported. Remove F's "Not built yet" paragraph. Proof:
  - the carried `branch-cleanup` cases (Automated Evidence 2) pass;
  - a session still in a turn keeps the worktree;
  - the completing session's own place is kept with D5's report line;
  - a worktree holding an uncommitted follow-up draft under its ignored path is kept and reported.

  Depends on: 6.3.
- [x] 7.2 Build the session part of cleanup, and wire `branch-cleanup` into `integrate` in place of 6.1's stub. Proof: Automated Evidence 4's cleanup half: finished sessions are closed, the planner is kept and listed, a worktree with an open session is kept, and the other leftovers are listed. Depends on: 7.1.
- [x] 7.3 Build `osgk cleanup list [--for <name>] [--json]` (read-only, D5) and print it from `change.complete`'s start and the route's report. Add the "On request" paragraph to F's `sessions.cleanup` exactly as D5 quotes it, traced in `rules.md` with the owner's confirmation as its source. Add a helper entry `cleanup` to F for `osgk cleanup list`. Proof: Automated Evidence 5: the four kinds, each with a recommendation and the exact applying command; no ref, file or session is changed. Depends on: 7.2.
- [x] 7.4 Run the checkers. Commit this group.

## 8. `review.dispose`

D6 and D8 are the specification.

- [x] 8.1 Add `review.dispose` to `ACTIONS`, with `no-open-lines` and the start (the mark `read-open-items` 1–2 moved and traced). Add the `## Owner direction` section to `K/templates/change-ledger/review-disposition.md`. Replace the checker cases D7 lists for `review.dispose` with the handoff assertions. Proof: the start prints the open lines with their source kept apart and their records; the template parses in `check-records`; the replaced cases pass. Depends on: 7.4.
- [x] 8.2 Build the seven routes:
  - `no-disposition`, and the reach check;
  - the round count as D6 says: `round-mismatch (form)`, `round-limit (owner-action)`, and `--continue` continuing the same count (the mark `correction-reach` 1–14 moved and traced);
  - `execution-stop` before the five routes to the plan or earlier, including same-session execution with the unit recorded as an unverified edit of a stopped unit;
  - the commit, and the handoff through `settleRoute`;
  - the label moves to the origin idea;
  - `rework --where here|apart` with `no-execution-approval`;
  - `resume` to the raising action.

  Build `rework`'s execution as D8 says: `change.execute` pastes the lines as open items, and `are-the-tasks-done` needs, for each line, a later evidence entry whose `source` names it. Add D8's sentence to `correction-reach`, traced. Proof:
  - Automated Evidence 6;
  - round cases: a new count after owner feedback, the third unattended round, the same finding returning, and `--continue`;
  - the no-model chain from `rework --where here` to `change.complete`'s start;
  - `trace.mjs owner` lists no C6 mark.

  Depends on: 8.1.
- [x] 8.3 Run the checkers. Commit this group.

## 9. The handoffs and the C5 returns

D7 and D9 are the specification.

- [x] 9.1 Remove the three `(C6)` stops (D7); any not-built assertion still left uses the test-only action id from 5.1. Proof: Automated Evidence 7; `grep -rn "(C6)" K/bin` is empty. Depends on: 8.3.
- [x] 9.2 Return 1: the executor restart under one `plan passed` (`--restart-reason`, `restart-reason-needed`, `executor-in-turn`, the closing of the earlier executor, the run block's restart lines). Add one traced sentence each to F's `plan passed` and `sessions.launches`. Proof: Automated Evidence 8, first item. Depends on: 9.1.
- [x] 9.3 Return 2: a `check-session` case shows that an executor's `return` and its blocked route reach the planner with no work id. Proof: Automated Evidence 8, second item. Depends on: 9.1.
- [x] 9.4 Return 3: `change.write`'s start prints the latest disposition's Owner direction. Change F's `write-plan` and `review.planning` (j), traced. Proof: Automated Evidence 8, third item. Depends on: 9.1.
- [x] 9.5 Return 4: add `## Execution direction` to `K/templates/research/plan.md`; make `packetOf` carry it; change F's `idea.research` text, traced. Proof: Automated Evidence 8, fourth item. Depends on: 9.1.
- [x] 9.6 Run the checkers. Commit this group.

## 10. The publishing path, the policy and the withdrawn-change branch

D2, D4 and D5 are the specification.

- [x] 10.1 Port `github-repository-policy` and build `checkpoint-publish` (publishing only). Add `integrate`'s publishing path, proven only against a local bare repository as the remote and a stubbed `gh`. Remove the two "Not built yet" paragraphs, and flip `check-records.mjs:811` to require the built-by sentence (D7). Proof: the policy's four routes, the guarded push with read-back, a reported failure resolved by reading it back, and `not-published: no remote`. Depends on: 9.6.
- [x] 10.2 Build the withdrawn-change branch of `branch-cleanup` (D5). If C6 runs long, return it to the planner instead, so that it can move to C7 with the owner's word, and record that. Proof: it force-deletes only with an archived change on the default and after the tip is kept on a named ref; otherwise it refuses. Depends on: 10.1.
- [x] 10.3 Run the checkers. Commit this group.

## 11. The text and the trace

D10 and the Documentation Plan are the specification.

- [x] 11.1 Bring F's two cards, `sessions.cleanup` and the nine helper entries into line with groups 1 to 10, with a "Built by change `change-complete-and-review-dispose`" sentence on each helper. Update `K/README.md`'s command list and its "not built yet" list, `K/trace/table/facts.md` (`:50`, `:364`) and `K/docs/rule-mechanics.md` (H14, H19). Proof: `check-framework` and `trace.mjs check` pass; `trace.mjs owner` lists no C6 mark; `grep -n "Not built yet" K/framework.md` shows none of the eight helpers that had it. Depends on: 10.3.
- [x] 11.2 Run the checkers. Commit this group.

## 12. The live apparatus, the command scan and readiness

D12 is the specification.

- [x] 12.1 Copy C5's `live-check/apparatus/` into `<C>/live-check/apparatus/` and adapt it as D12 says: the prefix `C6_`, R, the budget of 30, the time limits, the live-check pair, the acceptance and cleanup answers, the leftover branch `osgk-test/leftover`, the no-target session for (f), and the end-state check. Write briefs d, e and f. Make `verify.mjs` score rows D-1 to D-6, E-1 to E-5 and F-1 to F-3 from records. Proof: the no-model rehearsal of each run with the stub harness passes every row and counts its sessions. Depends on: 11.2.
- [x] 12.2 Write `command-scan.mjs` (D12's four kinds of hit) and its self-test against `~/.cache/osgk-work/c5-live/`. Proof: the self-test finds the known C5 failures (the `--unit D.1` refusal in `b-l5`, the `OSGK_OPENSPEC_CLI` refusals, and `b-l6`'s error results) and writes `command-scan.json`. Depends on: 12.1.
- [x] 12.3 Readiness, as D12 lists it. Proof: each item recorded in `<C>/evidence.md`. Depends on: 12.2.
- [x] 12.4 Run the checkers. Commit this group.

## 13. The live proof

D12 is the specification.

The live-check pair is `openrouter/deepseek/deepseek-v4.1-flash-1017` low (owner confirmation 5). Run (d)'s first attempt, on the earlier pair, was stopped by the owner's switch. It is kept in `<C>/evidence.md` as a stopped run, with its session count, and it gives no verdict. Before 13.1, repeat the readiness pair check on the new pair, which counts one session.

- [x] 13.1 Run (d) after a rebuild, then the scan. Proof: each row D-1 to D-6 in `<C>/evidence.md` with commits and session references, labelled live; the scan's table with a cause and a disposition for every hit; the session count. Depends on: 12.4.
- [x] 13.2 Run (f) on (d)'s end state, with no rebuild, then the scan. Proof: rows F-1 to F-3 and the scan table, as in 13.1. Depends on: 13.1.
- [x] 13.3 Run (e) after a rebuild, then the scan. Proof: rows E-1 to E-5 and the scan table, as in 13.1. Depends on: 13.2.
- [x] 13.4 Act on the results:
  - a setup defect is fixed and repeated once inside the budget;
  - a command failure caused by K is fixed with a no-model case, and the affected run is repeated once inside the budget, or returned to the planner if the budget does not allow it;
  - any other failed row returns to the planner by name, unrepeated;
  - if row D-1 shows that the planner did not choose `here`, the starting position returns to the owner through the planner (D8).

  Proof: every failure is fixed with its new run recorded, or returned by name; no hit is left without a cause and a disposition. Depends on: 13.3.
- [x] 13.5 Write `K/templates/examples/` worked examples of a completion entry and a disposition entry from run (d)'s records, with no transcript. Proof: `check-records` parses every entry. Depends on: 13.4.
- [x] 13.6 Run the checkers. Commit this group.

## 14. The record for review and acceptance

- [x] 14.1 Write the run record in `<C>/evidence.md`: the tip; T's commits; the commands; the pair asked for and observed for every session; the session count against 30; the command-scan totals per run; and where R holds the raw records. Proof: each Live row has its session references and commits. Depends on: 13.4.
- [x] 14.2 Write the summary for the owner at the head of `<C>/evidence.md`, in plain words. It gives each Automated Evidence and Live result, the command-failure table with its dispositions, the limits the owner accepted (the publishing path is not live, and whether the withdrawn-change branch was built), and what to look at in T's Paseo session list (Human Acceptance 1). Proof: read against the proposal's Evidence and Acceptance Plan. Depends on: 14.1.
- [x] 14.3 Run the checkers and `node .openspec-kit/bin/openspec-native.mjs validate change-complete-and-review-dispose --strict`. Confirm that the diff from the base touches only K and `<C>`. Commit. Proof: all pass, recorded. Depends on: 14.2.

## 15. Change Review round 1 corrections

Source: [`findings.md`](findings.md), Change Review round 1. Owner confirmation 6. Each item is closed with its finding id in `<C>/evidence.md`. The checkers rule of the earlier groups applies.

- [x] 15.1 FI2: add the `no-acceptance (retry-safe)` refusal to the `archived` route, and the same filter to `draftCompletion` (D1). Proof: no-model cases for no acceptance entry, an `approved: no` entry, a yes naming another delivery commit, and a yes before a later `not accepted`; each leaves HEAD, the index, refs and the session log unchanged.
- [x] 15.2 FI3, RF1, RF5, RF8, RF9:
  - a group 10 case drafts over an `approved: no` entry;
  - every `archived` refusal case uses `snapshot()` plus a session-log comparison;
  - default-update cases: all-whitespace conflicts are merged with the change's side kept, and a non-whitespace conflict refuses the update;
  - the test hook accepts only `test.` section ids;
  - the rework line match is a whole token.

  Proof: each case fails before its fix where it tests a fix.
- [x] 15.3 RF2: add `review.dispose` cases for `more research`, `revise sequence` (the label to the origin idea), `revise meaning`, `rework --where apart`, and round 4 needing its own `--continue`. Proof: AE6 covers all seven routes.
- [x] 15.4 FI4: on the publishing path, `integrate` keeps and reports the remote change branch. The withdrawn path refuses `published-branch (stop)` while a remote `change/<name>` exists. F's `branch-cleanup` Definition and Effects mark published mode as not built (C7), traced (D4, D5). Proof: no-model cases with a local bare remote.
- [x] 15.5 FI1, RF6, RF7: reword `correction-reach`'s sentence and the D-1 scorer to key on reach (D8). Add the `became` reopen exception to F (D6). Add the step commands to the four step cards (Documentation Plan). Proof: the trace check reports 0 problems; `verify.mjs` rescored on the kept records of d and d-l1 gives d-l1 D-1 as fail with the reason "reach meaning", unchanged.
- [x] 15.6 Run the checkers and the no-model rehearsal of the final apparatus (FI6). Commit this group.
- [x] 15.7 Run d-l2 (D12) after a rebuild, with the follow-up added to the brief, then the scan. Act on the result as 13.4 says. Proof: rows D-1 to D-6 and the scan table in `<C>/evidence.md`, and the session count against 30.
- [x] 15.8 FI5, RF3, RF4: in `<C>/evidence.md`:
  - correct 14.1's starter observation, and record the refused close of `e8acd24d` as unexplained;
  - commit the command-failure table, one row per hit (session, call, the command's first line, cause, disposition; no transcript), for every run with a verdict;
  - fix run (d)'s counts, and say that run (e)'s hits are undisposed as a stopped run;
  - update the summary: D-2 with its follow-up evidence from d-l2, D-4's fail in (d) and pass in d-l1, and d-l2's results;
  - reclassify recurring hits under D12's recurring-hits rule across d, d-l1, f, e-l1 and d-l2, and write the recurring-patterns table (pattern, runs and calls, suggested command fix).

  Run the checkers and `validate --strict`. Commit.

## 16. Change Review round 2 corrections

Source: [`findings.md`](findings.md), Change Review round 2. Owner: "Proceed as recommended".

- [x] 16.1 R2-4: `check-complete` counts its temporary folders in a private `TMPDIR` that the checker creates and removes, so a concurrent rehearsal elsewhere cannot fail group 6. Proof: group 6 passes while a folder named `osgk-archive-rehearsal-x` is planted in the host's shared temporary folder; `check-all` passes.
- [x] 16.2 R2-1: in `<C>/evidence.md`, record D-2 as a fail with both causes (the planner's premise error and the `change.propose` gap outside C6). Name the acceptance-stop half of D-2 as a limitation proven only without a model, with its cases. Update the summary. No new run. Run the checkers and `validate --strict`. Commit.

## Documentation

Each action of the Documentation Plan in [`design.md`](design.md) is a task above:

- **F:** 1.3, 2.1, 3.2, 4.1, 4.2, 5.3, 6.1, 6.2, 7.1, 7.3, 8.2, 9.2, 9.4, 9.5, 10.1, 11.1, 15.4 and 15.5;
- **`K/trace/table/facts.md` and `K/docs/rule-mechanics.md`:** 11.1;
- **the trace:** each of those;
- **the templates:** 8.1 and 9.5;
- **`K/README.md`:** 11.1;
- **the examples:** 13.5;
- **`<C>/evidence.md`:** groups 12 to 14.

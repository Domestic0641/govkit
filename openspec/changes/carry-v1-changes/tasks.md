# Tasks: carry v1's changes since the conversion (item K1)

The short names are those in [`design.md`](design.md): **v1**, **K**, **F**, **W**, **the range**, **the base**, **`<C>`**, **T** and **R**. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- Design decisions D1 to D9 are the specification. Anything they do not settle returns to the planner. It is not decided in place.
- **The checkers** are:
  - `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `check-execute` and `check-complete`, run together by `node K/bin/check-all.mjs`;
  - `node K/bin/trace.mjs check`;
  - from group 2 on, `node bin/check-mapping.mjs <ledger>` run from W, against D5's baselines (`check-ledger` cannot run in W; D5);
  - in group 1, `node W/bin/check-register.mjs --pending`; from task 2.4 on, `node W/bin/check-register.mjs` (D8).
  Each group ends with all of them reporting no failure beyond the recorded baselines, then one commit.
- Record each result in `<C>/evidence.md` under its task number. Where a result proves an Automated Evidence or Live item of [`proposal.md`](proposal.md), name that item (A1 to A6, L1 to L5).
- The effect envelope is the one in [`design.md`](design.md), "Effect envelope". Commit no transcript, session file or raw run record; they stay in R. Count every test session against 10.
- Trace each changed sentence of F in the same commit as the change (D6).
- Incidental test, fixture and debugging choices are the executor's. Record any choice that is not obviously incidental in the task's evidence entry.

## 1. The register

D1 and D2 are the specification.

- [x] 1.1 Write `W/bin/check-register.mjs`: it lists the range with D1's command and fails, naming each commit, when the register section lacks a row, has more than one disposition, or has no ledger rows and no `no ledger source`. With `--pending` it accepts `pending 2.x` in the ledger-row column. Write it failing first against the empty section. Proof: the failing run, recorded. Depends on: none.
- [x] 1.2 Check each provisional disposition against its commit's hunks. For `already covered`, write a per-hunk table: each v1 statement or behaviour the commit adds or changes, and the v2 place that holds it (card and step, rule, or helper and function, confirmed in K), or `gap`. For the pass-off changes this covers at least the deferred return, the fallback and the detached waiter. Cover at least: the queued delivery and one planner per target (`planner-return-delivery`); the executor's route when a plan says to ask or return to the owner (`executor-blockers-reach-planner`); the lock wait, 300 s and 600 s, and the `timeout after <n> s` reason (`timeout-excludes-lock-waits`); the linked-worktree check (`isolate-integration-check-git-env`); and `integrate`'s lack of a temporary worktree (`fix-temp-directory-leaks`). Proof: the tables, and for `not carried` the absent surface and reason, in evidence (A6). A `gap` is a disposition change. A disposition that needs a new action, step or route, or wording beyond D3 and D4, stops here and returns to the planner. Depends on: none.
- [x] 1.3 Write the register section (D2) with the 19 rows and the two notes (`timed-out`; the bash tool for C7b). Ledger-row columns may say `pending 2.x` until group 2 fills them. Proof: `check-register --pending` passes; the full pass is proved in 2.4 (A1). Depends on: 1.1, 1.2.

## 2. The ledger move

D5 is the specification.

- [x] 2.1 Record the `check-ledger` and `check-mapping` baselines at the base for every ledger, and `git diff --name-only 03d40b79 26f6c0f43 -- <sources>` for every `sources.txt`. Proof: the outputs in evidence, matching D5's numbers and source sets or with any difference explained; a ledger whose sources changed beyond D5's five returns to the planner. Depends on: none.
- [x] 2.2 Move `change`, `execute`, `review`, `complete` and `frame` by the checkpoint-move method: new rows with `T=26f6c0f43` Notes, superseded and removed markings, `review:` for unclear items, the header and `sources.txt` lines. The two contract rows that become kit duties (D4) get their v2 destinations. The `frame` not-in-ledger items get rows. Proof: each hunk of `git diff -U0 03d40b79 26f6c0f43 -- <sources>` is cited by a row or by the register, listed per ledger in evidence. Depends on: 1.2, 2.1.
- [x] 2.3 Give `planning` the header line only; leave `change-initiate` and `research` unchanged, with D5's reason in the register. Proof: their source diffs are empty (2.1) and their `check-mapping` results equal the baselines. Depends on: 2.1.
- [x] 2.4 Fill the register's ledger-row columns. Proof: `check-register` passes (A1); `check-ledger` and `check-mapping` report nothing beyond the baselines, and `frame` drops by at least two (A2); every new row has a destination or a reason. Depends on: 2.2, 2.3.

## 3. The carried text

D3, D4, D6, D7 and D8 are the specification.

- [x] 3.1 Write D8's `check-complete` case failing first: the Blocked-if condition on `ready-to-archive` as a field of the rendered card. No text-presence case is written for prose (D8). Proof: the case fails on the base. Depends on: none.
- [x] 3.2 Add D4's four statements to `verification.proportionate-tests`, with their trace rows and source-note sentence. Proof: `trace.mjs check` reports `0 problems`, each new row citing its ledger row; the static rule text is within its limit. Depends on: 2.4, 3.1.
- [x] 3.3 Add D3's and D4's lines to `review.planning`, `change.execute` and `review.delivery`, and the observation clause and Blocked-if condition to `change.complete`'s `ready-to-archive`, each with its trace rows and source-note sentence. Proof: the `check-complete` case passes; `check-all` passes; `check-server` reports 0 problems; `trace.mjs check` reports `0 problems`, and every new row cites a new ledger row (A3, A4). Depends on: 3.2.
- [x] 3.4 The budget check of D7: `render.mjs --sizes` on this branch, and on this branch merged with `change/cutover-proof` in a temporary export. Proof: both outputs in evidence, every element within its limit (A5). If any element is over, stop and return to the planner. Depends on: 3.3.

## 4. History and the walk guide

D6 is the specification.

- [x] 4.1 Add the "Added by carry-v1-changes" sections to the affected mapping files in `W/history/adopted-drafts/`. Proof: each new card line and rule statement is traced to its ledger row; `check-mapping` still reports nothing beyond the baselines. Depends on: 3.3.
- [x] 4.2 Add the `STATUS.md` decision-log entry and checkpoint sentence, and the `K/trace/README.md` paragraph. Proof: a walk from one superseded row and one v1 commit to the current v2 text, following only these files, recorded in evidence. Depends on: 4.1.

## 5. The live runs

D9 is the specification.

- [x] 5.1 Copy and adapt R2b's apparatus into `<C>/live-check/apparatus/` (D9's list, `patterns.json` included, without `ceremony.mjs` or the calibration read) and write the briefs `run-l1.md` to `run-l4.md`, each with its starting state and pass rows. Proof: `rehearse.mjs` plays every run on the stub harness with no model, and the scan's self-tests pass. Depends on: 3.3.
- [x] 5.2 Build T at `~/Dev/remote-exec-carry` with the fixture commit (sizes, the review threshold and its reason contents in the testing guidance, one allowed large test), create its Paseo project and workspace, and record readiness in `R/readiness/`. Proof: `test-env check` passes, Pi trust included (else stop, D9); the DeepSeek pair resolves and answers (else stop and ask the owner, D9); the readiness items of D9 hold; the budget count is zero. Depends on: 5.1.
- [x] 5.3 Run L4 and L3. Proof: each run's verdict from `verify.mjs`, with the sessions counted (L3, L4). Depends on: 5.2.
- [x] 5.4 Run L2 and L1. Proof: each run's verdict, with the sessions counted (L1, L2). Depends on: 5.2.
- [x] 5.5 For a failed run: correct the card wording, observation wording included (with its trace rows and checks, as in group 3), and repeat that run alone, at most twice in all. A third failure stops the work and returns to the planner. Proof: every run kept in R with its verdict; the final budget count, at most 10. Depends on: 5.3, 5.4.

- [x] 5.6 Close T's sessions, remove its Paseo workspace and project, and delete T (D9). Proof: `paseo` lists neither, and the folder is gone. Depends on: 5.5.

## 6. Delivery

- [x] 6.1 Merge `main` into the branch if it has moved (never a rebase) and rerun every checker and 3.4's budget check. Proof: all pass, recorded. Depends on: 4.2, 5.6.
- [x] 6.2 Complete `<C>/evidence.md`: A1 to A6 and L1 to L4 each with its result, and a note for the owner naming the two ordering actions (tell C7a's planner; Roadmap Develop for the roadmap line). Proof: every proposal item has an entry. Depends on: 6.1.

## 7. Change Review round 1 corrections

The owner chose option A (`findings.md`, round 1). D3, D4, D7 and D9 as corrected are the specification.

- [x] 7.1 Restore D4 statement 1's last sentence ("The project's review-threshold reason is the only per-test record.") in `verification.proportionate-tests`, with its trace line (RF7). Proof: `trace.mjs check` 0 problems; every citing card within its limit.
- [x] 7.2 Drop ", a review miss for `review.dispose`" from the new Blocked-if condition of `change.complete`'s `ready-to-archive`, and update its trace line if its wording is recorded (RF6). Proof: the `check-complete` case passes; `trace.mjs check` 0 problems.
- [x] 7.3 Correct `check-complete.mjs` group 21's comment and evidence 3.1 to say the case matches words inside the parsed Blocked-if field (RF8). Proof: the case passes; the text says what it checks.
- [x] 7.4 Replace the `do-here` line with D4's print line and add the same line to `execute.worker`'s "Carry it out" step, each with its trace line, its card's source-note sentence and a row in the `execute` mapping's "Added by carry-v1-changes" section citing its ledger rows (RF1, RF9). Proof: `check-all` and `check-server` pass; `trace.mjs check` and `check-mapping` at their 6.1 results; `render.mjs --sizes` within limits on this branch and merged with `change/cutover-proof` (as in 3.4). Depends on: 7.1.
- [x] 7.5 Adapt the apparatus for L5 (D9): a brief `run-l5.md`; a state from L3's with a task whose test is expected over the threshold; a whole-folder listing of T's temporary folder before and after the run, with no prefix filter; verify rows for the fresh worker session, its rule print, the reason, the threshold and no unplanned large test. Proof: `rehearse.mjs` plays L5 with no model, its negative cases fail their rows, and L1 to L4 still rehearse. Depends on: 7.4.
- [x] 7.6 Rebuild T and its Paseo project and workspace as in 5.2, record readiness, and run L5, counting every session in `R/budget.json` from its total of 6. Proof: readiness passes (else stop, D9); L5's verdict from `verify.mjs`; the count at most 9. A failed L5 is kept and returns to the planner (no repeat fits). Depends on: 7.5.
- [x] 7.7 Clean up T as in 5.6. Proof: as in 5.6. Depends on: 7.6.
- [x] 7.8 Merge `main` if it has moved, rerun every checker and the budget check, and update `<C>/evidence.md`: the corrections, L5, and the owner note (the L3 over-threshold reason now inconclusive and covered by L5). Proof: all pass; every proposal item, L5 included, has an entry. Depends on: 7.2, 7.3, 7.7.

## 8. The review threshold removed (D10)

Owner direction after Change Review round 2. No live run (waived by the owner).

- [ ] 8.1 Remove D10's sentences from `verification.proportionate-tests`, `review.planning` (k) and `review.delivery` (k), with their trace rows, and set the affected ledger rows' destinations to `out-of-scope` with D10 as the reason; update the register row for `ace1d384f`, the mapping sections and `STATUS.md`'s K1 entry. Leave everything else D10 names unchanged. Proof: `trace.mjs check` 0 problems; `check-mapping` at the 7.8 results or lower; `check-register` 0 problems; no other carried sentence changed (the `framework.md` diff).
- [ ] 8.2 Rerun `check-all`, `check-server` and `render.mjs --sizes` (this branch), and `openspec validate --strict`; record in `<C>/evidence.md` under 8.1 and 8.2, with "live proof waived by the owner (D10)". Proof: all pass. Depends on: 8.1.

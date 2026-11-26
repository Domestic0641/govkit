# Tasks: carry v1's changes since the conversion (item K1)

The short names are those in [`design.md`](design.md): **v1**, **K**, **F**, **W**, **the range**, **the base**, **`<C>`**, **T** and **R**. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- Design decisions D1 to D9 are the specification. Anything they do not settle returns to the planner. It is not decided in place.
- **The checkers** are:
  - `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server`, `check-execute` and `check-complete`, run together by `node K/bin/check-all.mjs`;
  - `node K/bin/trace.mjs check`;
  - from group 2 on, `node bin/check-ledger.mjs` and `node bin/check-mapping.mjs <ledger>` run from W, against D5's baselines;
  - from group 1 on, `node W/bin/check-register.mjs`.
  Each group ends with all of them reporting no failure beyond the recorded baselines, then one commit.
- Record each result in `<C>/evidence.md` under its task number. Where a result proves an Automated Evidence or Live item of [`proposal.md`](proposal.md), name that item (A1 to A6, L1 to L4).
- The effect envelope is the one in [`design.md`](design.md), "Effect envelope". Commit no transcript, session file or raw run record; they stay in R. Count every test session against 10.
- Trace each changed sentence of F in the same commit as the change (D6).
- Incidental test, fixture and debugging choices are the executor's. Record any choice that is not obviously incidental in the task's evidence entry.

## 1. The register

D1 and D2 are the specification.

- [ ] 1.1 Write `W/bin/check-register.mjs`: it lists the range with D1's command and fails, naming each commit, when the register section lacks a row, has more than one disposition, or has no ledger rows and no `no ledger source`. Write it failing first against the empty section. Proof: the failing run, recorded. Depends on: none.
- [ ] 1.2 Check each provisional disposition against its commit's hunks. For `already covered`, name the v2 place (card and step, rule, or helper and function) and confirm it in K. Cover at least: the queued delivery and one planner per target (`planner-return-delivery`); the executor's route when a plan says to ask or return to the owner (`executor-blockers-reach-planner`); the lock wait, 300 s and 600 s, and the `timeout after <n> s` reason (`timeout-excludes-lock-waits`); the linked-worktree check (`isolate-integration-check-git-env`); and `integrate`'s lack of a temporary worktree (`fix-temp-directory-leaks`). Proof: one evidence line per commit with the location or the absent surface (A6). A disposition that needs a new action, step or route, or wording beyond D3 and D4, stops here and returns to the planner. Depends on: none.
- [ ] 1.3 Write the register section (D2) with the 19 rows and the two notes (`timed-out`; the bash tool for C7b). Ledger-row columns may say `pending 2.x` until group 2 fills them. Proof: `check-register` passes on the disposition columns; the full pass is proved in 2.4 (A1). Depends on: 1.1, 1.2.

## 2. The ledger move

D5 is the specification.

- [ ] 2.1 Record the `check-ledger` and `check-mapping` baselines at the base for every ledger. Proof: the outputs in evidence, matching D5's numbers or with any difference explained. Depends on: none.
- [ ] 2.2 Move `change`, `execute`, `review`, `complete` and `frame` by the checkpoint-move method: new rows with `T=26f6c0f43` Notes, superseded and removed markings, `review:` for unclear items, the header and `sources.txt` lines. The two contract rows that become kit duties (D4) get their v2 destinations. The `frame` not-in-ledger items get rows. Proof: each hunk of `git diff -U0 03d40b79 26f6c0f43 -- <sources>` is cited by a row or by the register, listed per ledger in evidence. Depends on: 1.2, 2.1.
- [ ] 2.3 Give `planning` and `change-initiate` the header line only. Proof: their `check-mapping` results equal the baselines. Depends on: 2.1.
- [ ] 2.4 Fill the register's ledger-row columns. Proof: `check-register` passes (A1); `check-ledger` and `check-mapping` report nothing beyond the baselines, and `frame` drops by at least two (A2); every new row has a destination or a reason. Depends on: 2.2, 2.3.

## 3. The carried text

D3, D4, D6, D7 and D8 are the specification.

- [ ] 3.1 Write the no-model cases of D8 failing first: the criterion lines on `review.planning` (`plan-faithful`), `change.execute` (`do-here`) and `review.delivery` (`review-delivery`) in `check-framework`; the rule's three statements in `check-framework`; the Blocked-if condition on `ready-to-archive` in `check-complete`. Proof: each case fails on the base. Depends on: none.
- [ ] 3.2 Add D4's three statements to `verification.proportionate-tests`, with their trace rows and source-note sentence. Proof: the rule cases pass; `trace.mjs check` reports `0 problems`; the static rule text is within its limit. Depends on: 2.4, 3.1.
- [ ] 3.3 Add D3's and D4's lines to `review.planning`, `change.execute` and `review.delivery`, and the Blocked-if condition to `change.complete`'s `ready-to-archive`, each with its trace rows and source-note sentence. Proof: the card cases pass; `check-all` passes; `check-server` reports 0 problems; `trace.mjs check` reports `0 problems`, and every new row cites a new ledger row (A3, A4). Depends on: 3.2.
- [ ] 3.4 The budget check of D7: `render.mjs --sizes` on this branch, and on this branch merged with `change/cutover-proof` in a temporary export. Proof: both outputs in evidence, every element within its limit (A5). If any element is over, stop and return to the planner. Depends on: 3.3.

## 4. History and the walk guide

D6 is the specification.

- [ ] 4.1 Add the "Added by carry-v1-changes" sections to the affected mapping files in `W/history/adopted-drafts/`. Proof: each new card line and rule statement is traced to its ledger row; `check-mapping` still reports nothing beyond the baselines. Depends on: 3.3.
- [ ] 4.2 Add the `STATUS.md` decision-log entry and checkpoint sentence, and the `K/trace/README.md` paragraph. Proof: a walk from one superseded row and one v1 commit to the current v2 text, following only these files, recorded in evidence. Depends on: 4.1.

## 5. The live runs

D9 is the specification.

- [ ] 5.1 Copy and adapt R2b's apparatus into `<C>/live-check/apparatus/` and write the briefs `run-l1.md` to `run-l4.md`, each with its starting state and pass rows. Proof: `rehearse.mjs` plays every run on the stub harness with no model, and the scan's self-tests pass. Depends on: 3.3.
- [ ] 5.2 Build T with the fixture commit (sizes, the review threshold and its reason contents, one allowed large test) and record readiness in `R/readiness/`. Proof: T was confirmed not in use before the build (D9); `test-env check` passes; the readiness items of D9 hold; the budget count is zero. Depends on: 5.1.
- [ ] 5.3 Run L4 and L3. Proof: each run's verdict from `verify.mjs`, with the sessions counted (L3, L4). Depends on: 5.2.
- [ ] 5.4 Run L2 and L1. Proof: each run's verdict, with the sessions counted (L1, L2). Depends on: 5.2.
- [ ] 5.5 For a failed run: correct the card wording (with its trace rows and checks, as in group 3) and repeat that run alone, at most twice in all. A third failure stops the work and returns to the planner. Proof: every run kept in R with its verdict; the final budget count, at most 10. Depends on: 5.3, 5.4.

## 6. Delivery

- [ ] 6.1 Merge `main` into the branch if it has moved (never a rebase) and rerun every checker and 3.4's budget check. Proof: all pass, recorded. Depends on: 4.2, 5.5.
- [ ] 6.2 Complete `<C>/evidence.md`: A1 to A6 and L1 to L4 each with its result. Proof: every proposal item has an entry. Depends on: 6.1.

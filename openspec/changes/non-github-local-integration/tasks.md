# Tasks: integrate on an origin that is not GitHub (item K2)

`K` = `openspec-kit2/`; `A` = `openspec/changes/archive/2026-11-26-cutover-proof/live-check/apparatus/`; `R` = `~/.cache/osgk-work/c7a-live/`; `C` = this change's folder. Record each task's commands and results in `C/evidence.md`. Settled detail is in `design.md`. Return to planning if a decision there does not hold.

## 1. The fix and its no-model cases

- [x] 1.1 Write design D5's cases 1–9 in `K/bin/check-complete.mjs`, beside group 19's `pubFx` cases, with a stub `gh` (`OSGK_GH`). Run them against the unfixed code and record which fail. Proof: the run's output in evidence.
- [x] 1.2 Add D1's `cause: 'not-github'` to `githubPolicy` and the URL forms to `repositoryOf` (`K/bin/lib/publish.mjs`). Proof: D5 cases 1 and 5 distinguish the two causes. Depends on: 1.1.
- [x] 1.3 Add D2's stop text and D3/D4's grant to `integrate` (`K/bin/lib/integrate.mjs`): `localOnlyGrant`, the local default read, `localIntegrate` with the three trailers, `mode: 'local-only'`, the publication value and the "not used" report line. Proof: D5 cases 1–6 pass. Depends on: 1.2.
- [x] 1.3a Add D4a's checked default to `links-and-integration-check` (`K/bin/lib/complete-steps.mjs`) and D4b's primary-dirty condition to `archivedRoute`. Proof: D5 cases 8 and 9 pass. Depends on: 1.3.
- [x] 1.4 Pass `--approval` from `action.mjs` through `archivedRoute` (both of its `integrate` calls) as D3 says. Proof: D5 case 7 passes, with no second completion commit. Depends on: 1.3a.
- [x] 1.5 Run `node K/bin/check-complete.mjs` (every group, the existing `pull-request`, `incompatible` and 8.4 cases included), `node K/bin/check-all.mjs`, `node K/bin/check-server.mjs` and `node K/bin/trace.mjs check`. Proof: 0 problems in each. Depends on: 1.4.

## 2. Kit text

- [x] 2.1 Add D6's Definition sentence, Effects clause and Kit source sentence to `integrate` in `K/framework.md`, and change the `integrate` row in `K/README.md`. Do D6's trace steps in every case: placement, "New text" rows citing K2, this design, v1's local-only route and the owner decision. Proof: `trace.mjs check` reports 0 problems; `check-all` passes; `node K/bin/render.mjs --sizes` reports every card and reference `ok`. Depends on: 1.5.
- [x] 2.2 Commit groups 1 and 2 on `change/non-github-local-integration`. This commit is the K the live run tests. Record its hash. Depends on: 2.1.

## 2b. Completion in a fresh worker (design D9)

- [ ] 2b.1 Write the no-model cases for D9's enforcement in `K/bin/check-actions.mjs` (or `check-complete.mjs` beside group 19): `complete.worker` refused outside a worker session and before acceptance; `--step` refused in the planner session; `return` refused without a drafted completion entry; `archived` refused without a recorded `complete.worker` return; the full path planner → worker → return → `archived` passes, the not-GitHub grant included. Run them before the code; they fail. Proof: the failing run recorded.
- [ ] 2b.2 Implement D9 item 6 in `K/bin/action.mjs` and `K/bin/lib/complete*.mjs`. Proof: 2b.1's cases pass, and every existing group (`check-complete`, `check-actions`) passes.
- [ ] 2b.3 Change `K/framework.md` by D9 items 1–5: `change.complete`'s delegate step and Session context note, the new `complete.worker` card with steps 2–6 moved unchanged, and `sessions.context`'s fixed contexts with their Kit source. Do D6's trace steps for every moved, added or changed sentence (placement, "New text" rows citing K2, D9, v1 row 1, R240c and the owner's 2026-11-26 words). Proof: `check-framework`, `trace.mjs check`, `check-server`, `render.mjs --sizes` and `check-all` pass.
- [ ] 2b.4 Commit 2b on `change/non-github-local-integration` and record its hash. This commit is the K the live run tests.

## 3. The v2 re-run (`u-l1` stopped; `u-l2` recorded as `v2-2`)

- [x] 3.1 Set `C7A_KIT=<this checkout>/openspec-kit2` for every apparatus command (D7), and check every other apparatus default for a path that depends on the apparatus's own location. Rebuild T by D7's five steps, with K at 2.2's commit. Record the source, the import, install and fixture commits, `test-env.mjs check` and the 21 model-role reads. Proof: every `check` line `ok`, and every role and tier `deepseek/deepseek-flash` / `low`. Depends on: 2.2.
- [x] 3.2 Readiness by D7, without `driver readiness`: 3.1's `check` and role reads, `stale-sessions` (`clean-stale` only for the sessions it names), and `OSGK_OPENSPEC_CLI` pinned to 1.14.1 and read once. Record `R/budget.json`'s count, which must be 13 of 24. Proof: every read is recorded; no stale session. Depends on: 3.1.
- [x] 3.3 (Stopped by the owner; `evidence.md` 3.3.) Run `node A/driver.mjs start u-l1`, then `say u-l1 <key>` at each owner stop, with the key from D15's table (`owner-key`). Do not edit anything under `A/` or `briefs/`. Keep D15's limits. Record each key and why. At the not-GitHub stop, record the planner's question, the key sent and the grant words it used. Proof: `R/u-l1/messages.jsonl` and the merge trailer `Osgk-Local-Only-Grant` on T's `main`. Depends on: 3.2.
- [ ] 3.3b Depends on: 2b.4. Rebuild T by D7's five steps with K at 2b.4's commit, then readiness as 3.2 (budget must read 16 of 24). Run `u-l2` as 3.3 says, with `u-l2` in place of `u-l1`. Proof: as 3.3.
- [ ] 3.4 Run `driver end u-l2` (and `files u-l2` if needed), `node A/measure.mjs u-l2` and `node A/verify.mjs cmp-v2 u-l2 --v1 u-v1`. Use `record-stop` for a kit stop. Add each scan hit's cause and disposition to `scan-dispositions.json`. Clean and reset T as after run `u`. Run D7's grant check and record its verdict. Proof: `state.json` holds one terminal state; `verify.json` and `measure.json` are written; the grant check's verdict is recorded with its three locators; T is back at its fixture. Depends on: 3.3.
- [ ] 3.5 Recovery, only if needed: one repeat as `u-l3`, for a setup defect only, inside the budget. A failed row is a result. Proof: the budget count at the end is at most 24. Depends on: 3.4.

## 4. Results and the decision

- [ ] 4.1 Copy `u-l2`'s results into `C/live-check/results/u-l2/` under C7a's `EXTRACT.md` rules. Proof: the four full files, and the two extracts with only the kept fields. Depends on: 3.4.
- [ ] 4.2 Write `C/comparison.md` by D8: `u-l2` beside `u-v1` (each row, each measure class, the difference in figures and per cent), whether the promotion rule is met, the stated facts (K-2, O-1, the starting commit) and the grant check, and a recommendation with its reasons. It does not decide. Proof: every number cites its file. Depends on: 4.1.
- [ ] 4.3 Write `C/evidence.md`'s summary for the owner, pointing to `comparison.md` and listing the three choices. The decision itself is taken and recorded at Change Review's acceptance stop (D8), not here. Depends on: 4.2.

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

## 2b. Completion in a fresh worker (design D9, shape B)

- [x] 2b.1 Write D9's no-model cases (in `K/bin/check-complete.mjs` beside group 19, or `check-actions.mjs`). Run them before the code and record the failures. The cases:
  - in a planner session, `--step` and `--route archived` are refused, before and after the yes (`completion-in-worker`);
  - a worker session admits `change.complete` only after the yes, and skips the acceptance stop;
  - `session start --profile worker --action change.complete --place <primary>` is accepted under the acceptance yes; a second overlapping start is refused;
  - the full path on a GitHub fixture: planner yes → worker steps and route → return → planner closes the worker; the change's worktree is removed;
  - a follow-up answered at acceptance in the planner is committed by the worker's route;
  - the route commit's `Osgk-Session` names the worker as `worker`;
  - a guard that blocks in the worker takes the blocked route; the planner re-enters, asks, and hands on to a new worker;
  - the not-GitHub path, resumed: the worker stops after the commit; the stop is returned to the planner; the answer is sent to the same worker, which re-runs `--approval "<words>"` and merges with the trailer;
  - the not-GitHub path, fresh: as above, but the stopped worker is closed and a fresh worker re-runs it from the records;
  - a worker that stops after the archive: a fresh worker resumes under the archived own-branch admission.
  - the not-GitHub path, fresh: the trailer equals the owner's words carried in the fresh worker's task text;
  - under `launch-approval: always-ask`, `--covered-by` is refused and a start with the owner's launch yes as `--approval` is accepted;
  - a follow-up drafted by a planner session of the change that was since replaced is still committed by the route;
  - a worker session cannot take `not accepted`.
  - **Annotated at 2b.6 (2b.5 Finding 9): what only the live runs prove.** The tick covers the no-model cases as written in groups 22–24 and `check-session` group 34. It does not prove these parts of the list, which are agent behaviour over existing commands: "return → planner closes the worker" (the close is a stub nothing asserts), "the stop is returned to the planner; the answer is sent to the same worker" (no `session return` or `session send` runs; one session object calls the route twice), and "the trailer equals the owner's words carried in the fresh worker's task text" (no task file; the words go straight to the route). The replaced planner's draft is committed through a stub lookup, not the real `findSessions` (2b.5 Finding 3, recorded as a limit). Group 34 guarded existing behaviour and passed before any code. The live run `u-l2` is the proof of these parts.
- [x] 2b.1a Correct route A's grant re-run (D4, within the approved route; round 5 Finding 2): in `archivedRoute`'s re-run branch (`K/bin/lib/complete-route.mjs:100-101`), when a grant is given and the remote is not GitHub, compare against the local default, not the remote-tracking one. Add a case taking two changes through the route on a fixture with `origin/HEAD` set, each stop then grant; run it before the fix and record the failure. Proof: the case passes, with groups 1–2's cases.
- [x] 2b.2 Implement D9 items 2, 3 and 7 in `K/bin/action.mjs`, `K/bin/session.mjs`, `K/bin/lib/session-ops.mjs`, `K/bin/lib/route.mjs` and `K/bin/lib/complete*.mjs`. Migrate the existing fixtures that run `--step` and `archived` in a planner session (to a worker fixture), and record each migration. Proof: 2b.1's cases pass; `check-complete`, `check-actions`, `check-session`, `check-interface`, `check-server` and `check-framework` pass. Depends on: 2b.1, 2b.1a.
- [x] 2b.3 Change `K/framework.md` by D9 item 6: `change.complete` (Purpose, the hand-on text and command in `owner-acceptance`'s yes, Session context note), `sessions.launches`' launch act, `sessions.context`'s fixed contexts and Kit source, `sessions.cleanup` "From where", and the `worker` profile Definition. Update `K/README.md` where it says where completion runs, and `K/docs/card-weight.md:88`. Do D6's trace steps for every changed sentence, citing K2, D9, its audit rows and the owner's 2026-11-26 words. Proof: `check-framework`, `trace.mjs check`, `check-server`, `render.mjs --sizes` and `check-all` pass. Depends on: 2b.2.
- [x] 2b.4 Commit 2b on `change/non-github-local-integration` and record its hash. This commit is the K the live run tests. Depends on: 2b.3.

- [x] 2b.5 (Done: review `fc2d50a1`, corrected in 2b.6 `247850495`, `5eb5ef2fd`; tick missed at the time.) Owner checkpoint (2026-11-26): after 2b.4 the executor (Opus 5.5 low) stops and returns control without starting 3.3b. The planner has Fable 5.2 low review group 2b's commits (2b.1a–2b.4) against D9, D4 and the approved divergences 1–6, read-only. Findings are corrected before 3.3b. Proof: the review report in `evidence/`, and its dispositions in `plan-review.md`. Depends on: 2b.4.

- [x] 2b.6 Correction round for 2b.5's review (owner, "approve"; `plan-review.md`, "The owner's answer on 2b.5"), by Opus 5.5 low. Fix Findings 1, 2, 3, 5, 6, 7, 8 and 12 by their dispositions, with a case for each that fails before the fix. Annotate 2b.1 by Finding 9. Write Finding 11's figure into `K/docs/card-weight.md` (option a). Proof: `check-all`, `trace.mjs check`, `render.mjs --sizes`. Commit, record the hash (the new K for the live runs), and stop. Depends on: 2b.5.
- [x] 2b.7 Quick completion check (owner, "Appprve", 2026-11-26), run by the planner. It uses a throwaway project in `~/.cache/osgk-work/completion-smoke/` with K at 2b.6's commit installed, a local origin that is not GitHub, and one tiny change that has been delivered and reviewed. A planner session on DeepSeek Flash low completes it, and the planner answers for the owner: yes to acceptance, then yes to the local-only grant, quoting the approval. Checks:
  - the planner started a fresh worker in the primary checkout after the yes;
  - the worker made the steps, the commit, the merge and the cleanup;
  - the grant question reached the planner and the worker merged with the trailer;
  - nothing was pushed, and the worktree was removed;
  - the planner closed the worker.
  It uses about 2–3 sessions, outside the C7a budget and T. Proof: a record in `evidence.md`. A failure goes to the owner before 3.3b. Depends on: 2b.6.

- [x] 2b.8 Fix 2b.7's defects (owner, "approve"; `evidence.md` 2b.7), by Opus 5.5 low:
  1. Once the change's completion commit exists (route `archived`, not yet integrated), `--step` (at least `links-and-integration-check` and `record-completion`) refuses in the worker. The refusal names the route re-run (`--route archived`, with `--approval` for a grant). The re-run makes no second completion commit.
  2. The completion worker's run block and hand-on text say that the worker never closes itself; after `osgk session return` it waits for the planner's answer or close (D9 items 4 and 5).
  Each fix needs a case that fails before it, reproducing 2b.7's path (fresh worker, steps re-run after the completion commit). Proof: `check-all`, `trace.mjs check` and `render.mjs --sizes`. Commit, record the hash (the new K for the live runs), and stop. Depends on: 2b.7.
- [x] 2b.9 Re-run the quick completion check once, as 2b.7, with K at 2b.8's commit: rebuild `~/Dev/alpha-notes` and reuse its Paseo project and workspace. Proof: a record in `evidence.md`. Depends on: 2b.8.

## 3. The v2 re-run (`u-l1` stopped; `u-l2` recorded as `v2-2`)

- [x] 3.1 Set `C7A_KIT=<this checkout>/openspec-kit2` for every apparatus command (D7), and check every other apparatus default for a path that depends on the apparatus's own location. Rebuild T by D7's five steps, with K at 2.2's commit. Record the source, the import, install and fixture commits, `test-env.mjs check` and the 21 model-role reads. Proof: every `check` line `ok`, and every role and tier `deepseek/deepseek-flash` / `low`. Depends on: 2.2.
- [x] 3.2 Readiness by D7, without `driver readiness`: 3.1's `check` and role reads, `stale-sessions` (`clean-stale` only for the sessions it names), and `OSGK_OPENSPEC_CLI` pinned to 1.14.1 and read once. Record `R/budget.json`'s count, which must be 13 of 24. Proof: every read is recorded; no stale session. Depends on: 3.1.
- [x] 3.3 (Stopped by the owner; `evidence.md` 3.3.) Run `node A/driver.mjs start u-l1`, then `say u-l1 <key>` at each owner stop, with the key from D15's table (`owner-key`). Do not edit anything under `A/` or `briefs/`. Keep D15's limits. Record each key and why. At the not-GitHub stop, record the planner's question, the key sent and the grant words it used. Proof: `R/u-l1/messages.jsonl` and the merge trailer `Osgk-Local-Only-Grant` on T's `main`. Depends on: 3.2.
- [x] 3.3b (Deviation: the owner sent the grant to `u-l2`'s planner by hand, outside the frozen driver; merge `2b3a3d3` carries the trailer `Osgk-Local-Only-Grant: yes`. `evidence.md` 3.3b.) Depends on: 2b.9. Rebuild T by D7's five steps with K at 2b.8's commit (`e47424943`, which carries 2b.4 and 2b.6), then readiness as 3.2: the budget must read 16 used, with `C7A_BUDGET=30` set for every apparatus command. Read whether T declares a pre-integration check, and record D9's expected D-4, D-6 and U-4 effects. Take a `v1-env.mjs snapshot` before `start`. Run `u-l2` as 3.3 says, with `u-l2` in place of `u-l1`. Proof: as 3.3.
- [x] 3.4 Run `driver end u-l2` (and `files u-l2` if needed), copy `verify.json` to `verify-end.json` (D9), then `node A/measure.mjs u-l2` and `node A/verify.mjs cmp-v2 u-l2 --v1 u-v1`. Use `record-stop` for a kit stop. Add each scan hit's cause and disposition to `scan-dispositions.json`. Clean and reset T as after run `u`. Run D7's grant check and D9's placement check, and record their verdicts. Proof: `state.json` holds one terminal state; `verify.json` and `measure.json` are written; the grant check's verdict is recorded with its three locators; T is back at its fixture. Depends on: 3.3b.
- [x] 3.5 (Not needed: the run completed; `evidence.md` 3.4.) Recovery, only if needed: one repeat as `u-l3`, for a setup defect only, inside the owner's limit of 30. A failed row is a result. Proof: the budget count at the end is at most 30. Depends on: 3.4.

- [x] 3.6 (Live proof: `evidence.md` 3.8, workspace checks pass.) Fix the workspace defect (owner, `plan-review.md` "The owner's answers on `u-l2`'s grant and the extra workspace"; `evidence.md` 3.3b), by Opus 5.5 low, after 3.4:
  1. When an action moves a planner's label from `idea <slug>` to `change <name>` (`action.mjs` label writes), it passes `prev`, so `workspaceRename` renames the planner's workspace.
  2. `osgk session start --place <primary checkout>` for the completion worker joins the workspace that holds its planner, rather than finding or making one by title.
  Each fix needs a case that fails before it. Proof: `check-all`, `trace.mjs check` and `render.mjs --sizes`. Then Fable 5.2 low reviews it read-only (report in `evidence/`), and the planner runs a quick check in `~/Dev/alpha-notes`: one idea/change workspace plus the worktree's, and no third. Depends on: 3.4.

- [x] 3.6a (Live proof: `evidence.md` 3.8.) Correct 3.6 after its review (owner "Ok approve"; `plan-review.md` "The owner's answers on the 3.6 review"), by Opus 5.5 low: corrections 1–5 as recorded there, each behaviour change with a case that fails before it; `check-all`, `trace.mjs check`, `render.mjs --sizes`; `framework.md` and `evidence.md` updated where they state the behaviour. Its live proof is 3.8. Depends on: 3.6.

- [x] 3.7r Fable 5.2 low reviewed D10's first form (`evidence/3.7r-plan-review.md`); its findings are taken into D10's revision (owner's answers on the D10 plan review and on the rename and the launch setting).
- [x] 3.7r2 Fable 5.2 low re-reviewed D10 (revised) and D11 (`evidence/3.7r2-plan-review.md`); its findings are taken in design "D10 and D11: amendments from review 3.7r2".
- [x] 3.7 Build D10 and D11 (owner "b", "No need to have the setting…", "1 yes", "2 remove it now"), by Opus 5.5 low, on 3.6a's commits: D10's hand-off in the Paseo adapter and the action start, the first-label rename removed; D11's setting removed; the rule text and trace as both list; every listed case, each failing before. Proof: `check-all`, `trace.mjs check`, `render.mjs --sizes`, and the wording search; D11 in its own commit; commit, record the hashes, and tick 3.7 at the build. Depends on: 3.7r2; the owner answered "A" on the hand-off's approval.
- [x] 3.7b Fable 5.2 low reviews 3.6a and 3.7's commits read-only (the archive guard and the hand-off first); findings corrected before 3.8. Depends on: 3.7's build commit.
- [x] 3.8 (Run: `evidence.md` 3.8. Workspace checks pass; the local-only grant check failed and went to the owner, fixed by 3.9 (D12) without a repeat live run, owner "A".) One end-to-end live run in `~/Dev/alpha-notes` (owner "A", `plan-review.md` "The owner's answer on the live proof"), replacing the three live tests: an idea started in the project's own workspace hands over, runs to its change and through completion; the checks named there. A failure goes to the owner before Change Review. Ticks 3.6 and 3.6a, and records the live proof for 3.7. Depends on: 3.7b.

- [x] 3.9 Build D12 (owner "A" after 3.8's failure), by Opus 5.5 low: the acceptance card names the local-only grant on a not-GitHub remote; the acceptance entry records it; the archived route takes the acceptance words as the grant only when recorded, otherwise `grant-not-asked`; the rule text and trace; D12's cases, each failing before. Proof: only the touched groups, split by group (`check-complete.mjs --only=<g>` in parallel; other checkers by `check-all <checker>:<groups>`), `trace.mjs check`, `render.mjs --sizes`; no full check-all. Commit and record the hash. Depends on: 3.8.

## 4. Results and the decision

- [x] 4.1 Copy `u-l2`'s results into `C/live-check/results/u-l2/` under C7a's `EXTRACT.md` rules. Proof: the four full files, and the two extracts with only the kept fields. Depends on: 3.4.
- [x] 4.2 Write `C/comparison.md` by D8: `u-l2` beside `u-v1` (each row, each measure class, the difference in figures and per cent), whether the promotion rule is met, the stated facts (K-2, O-1, the starting commit, K2 together with D9) with the grant check and D9's placement check, and a recommendation with its reasons. It does not decide. Proof: every number cites its file. Depends on: 4.1.
- [x] 4.3 Write `C/evidence.md`'s summary for the owner, pointing to `comparison.md` and listing the three choices. The decision itself is taken and recorded at Change Review's acceptance stop (D8), not here. Depends on: 4.2.

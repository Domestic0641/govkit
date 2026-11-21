# Evidence: planner-return-delivery

## Task 1.1 pre-check (`paseo wait`, Paseo 0.11.2)

- `paseo wait --help` lists `--timeout <seconds>`. A real call against scratch agent `02e7ce97-686a-4812-8fa8-82e6200bea27` (busy on `sleep 45`) with `--timeout 3 --json` exited 0 with `"status": "timeout"` after 4 s.
- The same agent with `--timeout 86400 --json` returned `"status": "idle"` after 39 s, exit 0. So 86400 is accepted, and idle and timeout are told apart by the `status` field (exit code is 0 for both). A value of 999999999 fails (`WAIT_FAILED`, 32-bit timer overflow), so the waiter caps its limit at 86400.
- The scratch agent was stopped and archived.

## Implementation notes (inside the plan)

- Waiter outcome states are the result file's `status`: `waiting`, `returned`, `ambiguous`, `planner-wait-timeout`, `planner-wait-failed`, `planner-recheck-failed`; `reason` holds the detail. A change-route fallback launch runs only for the last three; a send failure (`ambiguous`) launches nothing, because the packet may have been delivered.
- After a send the waiter keeps the planner lock until `inspect` shows the planner running (up to 10 s), so the next waiter's recheck sees the delivered turn. This makes "one delivery at a time per planner" hold when `paseo send --no-wait` returns before the status changes.
- `mark-planner --work-id` refuses with `mark-planner-lookup-failed` when the planner lookup itself fails (a case the design did not name).

## E1–E4 (tasks 1.1–1.5, 2.1)

- Command: `node --test tests/session-handoff.test.mjs` → 155 pass, 0 fail (143 existing, with only the three busy-planner expectations changed, plus 12 new).
- E1 (both routes queue; waiter-start failure keeps `planner-busy`; approval before status): tests `E1: a busy planner queues…` and `E1: a busy work planner queues…`.
- E2 (waiter: one send, timeout, failure, six recheck failures, wait-again, send failure, two waiters with the lock, dead-pid lock, fallback launch spec, `OSGK_RETURN_FALLBACK`, prune, stub spawn, exec timeout of remaining + 60 s): five `E2:` tests.
- E3 (self return, both routes): `E3: a planner that is the sender…`. The change route's `deliverToPlanner` returns `planner-is-sender`; `startLifecycle` with `OSGK_RETURN_FALLBACK=planner-is-sender` launches with that `plannerFallback`.
- E4 (`work-planner-ambiguous`, none-registered regression, `mark-planner-other-planner`, `--replace` for both label styles, unconfirmed overwrite, parse refusal): three `E4:` tests.
- Changed existing cases: the busy cases in the change-route fallback loops and the work-route fallback loop were removed from those lists and covered by the new E1 tests, which assert `queued`.

## Task 3.1 documentation

- Edited only `.openspec-kit/standards/harness-workspaces.md`: "Return to the planner" (success paragraph, fallback reasons, new "Queued delivery" subsection) and "Work sessions" (`work-planner-ambiguous`, `mark-planner-other-planner` and `--replace`, queued delivery in the work route, `planner-is-sender`, replaced consumer-contract sentence).
- Same-context rewrite (execution-owned): targets were the new "Queued delivery" subsection and the revised Work-sessions sentences. The first draft was one dense paragraph; it was rewritten as four numbered steps plus short status and recovery paragraphs. Statuses, reasons, paths, modes, limits and the single-send rule are unchanged. No meaning change; nothing returns to Update.
- The unchanged operation-list paragraph (line ~757) still says `mark-planner` "labels only the calling agent", which `--replace` now qualifies. The design said to leave that paragraph unchanged; recorded as a limitation for review.

## E5 suites (task 4.1)

- `node --test tests/session-handoff.test.mjs` → 155 pass, 0 fail (36.7 s in the full run, within its 60 s file budget).
- `node scripts/test-rules.mjs --check` → static check passed.
- `./osgk-test --integration` (the full suite) → exit 1. The only failures are 12 `tests/agent-action-runtime*.test.mjs` files, each failing at import with `ERR_MODULE_NOT_FOUND: Cannot find package '@earendil-works/pi-coding-agent'` from `tests/support/native-fixture.mjs`. This worktree has no `node_modules`; none of those files or that fixture was touched by this change. Every other file passed, including the link and anchor tests. The lane took 173.1 s of its 120 s budget (over budget, under the 240 s timeout), and the run also printed over-budget notes for three tests in files this change did not touch. Not a pass for the full suite: limitation recorded; Change Complete's pre-integration check decides on a host where the package resolves.
- `openspec validate planner-return-delivery --strict` → valid.
- Staged whitespace check against `git merge-base HEAD main` → clean.

## E6 live check (task 4.2), 2026-11-21, one run, no retries needed

Scratch sessions (all stopped and archived; no other session addressed; no Windows host):

| Role | Session id | Notes |
| --- | --- | --- |
| Task 1.1 pre-check agent | `02e7ce97-686a-4812-8fa8-82e6200bea27` | `paseo wait` check above |
| Planner | `bf62870b-298e-4662-b1d4-9a82ba61c25d` | label `osgk-work-planner-prd-live=yes`; ran `sleep 140` (about 140 s, longer than the plan's 90 s example, to cover worker start-up) |
| Worker | `fa75627e-8c52-4ff6-a096-d2f191227db2` | ran the two returns through its own bash tool |

1. Step 3 (two returns, `OSGK_RETURN_WAIT_SECONDS=600`, packets `A` and `B` from `/tmp/prd-live/`): both reported `queued` / `planner-busy-delivery-queued`. Elapsed `real 0m5.089s` (A) and `real 0m5.745s` (B), each under the 10 s limit. Result files `r-XmAgcC` (A, waiter pid 3810656) and `r-siNRdR` (B, pid 3813015) under `~/.local/state/osgk/returns/`, both `waiting` when reported, directories mode 700, `result.json` mode 600.
2. Step 4: the planner was still running when the worker was stopped and archived at 05:49:09Z. Both waiters and their `paseo wait` children were still alive afterwards. Resident memory (`ps -o rss`): each waiter node process 54,320 and 54,352 kB; each of its `paseo wait` children 176,108 and 154,108 kB (173,160 kB afterwards). So one queued return costs about 210–230 MB while it waits, mostly the `paseo wait` child.
3. Step 5: both result files reached `returned` (`packet-delivered-to-planner`): B at 05:50:19Z and A at 05:50:29Z, 10 s apart (the lock serialized them). The planner log shows `Scratch packet A` once and `Scratch packet B` once, each in its own `[User]` turn, answered `RECEIVED-B` then `RECEIVED-A`. No packet was delivered twice. No waiter process remained, and `packet.txt` and `job.json` were gone from both directories.
4. Step 6: the planner was archived at 05:50:50Z. Final contents of both result files: `{ "status": "returned", "reason": "packet-delivered-to-planner", "plannerId": "bf62870b-…", "startedAt": …, "finishedAt": … }` (A: 05:48:37.692Z–05:50:29.806Z; B: 05:48:45.068Z–05:50:19.818Z).

Limitation: the live run covered the change-independent work route only. The change route shares `deliverToPlanner` and the same waiter; it is proved by the unit tests (E1, E2), not live. The real fallback launch (`defaultFallback` rerunning `session-handoff.mjs start`) is also proved only through the injected `runFallback`; it was not run live.

## Change Review round 1 corrections (tasks 5.1–5.5)

### Task 5.1 (finding 1): complete crash result

- `runDeferredReturn` now wraps everything after `job.json` is read in a `try`. A crash there goes through the normal `finish('planner-wait-failed', 'waiter-crashed', …)`. The result therefore has `plannerId`, `startedAt`, `deadline` and `manualHandoff` (re-read from `packet.txt` when the crash came before the packet was read), applies the change-route fallback launch, and removes `packet.txt` and `job.json`. The top-level handler remains only for a job that cannot be read at all.
- A comment records that a library caller without argv (`fallback: null`) gets no fallback launch (reviewer's minor observation).
- Test: `E2: a waiter that crashes after reading its job writes a complete result…` (change and work fallback kinds; a clock that throws once inside the wait loop). `node --test --test-name-pattern=E2 tests/session-handoff.test.mjs` → 7 pass, 0 fail.

### Task 5.2 (finding 2): operation-list paragraph

- `harness-workspaces.md` (operation list): `mark-planner` "labels only the calling agent, except that `--work-id <id> --replace` overwrites other planners' registrations for that id". One clause; it matches the delivered `markPlanner` and Decision 5.
- Same-context rewrite (execution-owned): the sentence was reread in its paragraph. The semicolon structure of the list is kept and no other term changed. No meaning change beyond the clause the Documentation Plan names.

### Task 5.3 (finding 3): stale-`waiting` recovery

- "Queued delivery" now says to relay the packet from `packet.txt` in the same directory as `result.json`, and that a `waiting` result carries no `manualHandoff`. (`packet.txt` survives while the result says `waiting`; the waiter removes it only on finish.)
- Same-context rewrite: the sentence was reread with its paragraph; no other statement changed.

### Task 5.4 (finding 4): E5 rerun where the package resolves

- Environment: the worktree has no `node_modules`. I linked the main checkout's ignored `node_modules` into it (`ln -s /home/ubuntu/Dev/openspec-governance-kit/node_modules node_modules`). `git check-ignore` confirms `node_modules` is ignored, so no tracked file changed. `@earendil-works/pi-coding-agent` resolves there.
- Command: `./osgk-test --integration` → **exit 0**, no failing file. The 12 `agent-action-runtime*` files that failed on import in the first run now pass.
- Lane time: 165.3 s of the 120 s budget (240 s timeout), still reported "over budget". One test over its own budget in a file this change did not touch: `agent-action-runtime-bash-interruption.test.mjs`, "inspection namespace help and parser refusals…", 10.2 s of 10 s. `tests/session-handoff.test.mjs` took 13.6 s of its 60 s file budget.
- Contribution of the new tests: the 17 `E1`–`E4` tests (13 new, 4 changed busy-case tests) sum to about 0.33 s of the 165.3 s lane. The lane overrun is therefore not caused by this change; I did not run the lane on `main`, because no failures remain to compare and the contribution is below 0.2 %.
- Task 4.1's E5 result is now: full suite passes (exit 0); lane over its time budget, not because of this change. The lane budget is for Change Complete's pre-integration check to judge.
- Reruns after the corrections: `node --test tests/session-handoff.test.mjs` → 156 pass, 0 fail (155 + the crash test). `node scripts/test-rules.mjs --check` → static check passed. `openspec validate planner-return-delivery --strict` → valid. Staged whitespace check (`git diff --cached --check $(git merge-base HEAD main)`) → clean.

### Task 5.5: finding 5 and minor observations

- Finding 5 (lock held until the send shows as a running turn): kept. Decision 2 requires one delivery at a time per planner. The hold is at most 10 s (20 polls of 500 ms) and also ends when `inspect` fails. Residual risk: if the planner does not show as running within 10 s, the next waiter may see it idle and send as well. The result is two turns queued in the planner, never a duplicate of one packet, and the single-send rule still holds per packet.
- Reviewer's minor observations: the recheck does not repeat the sender check (the sender check ran at start; nothing changes it during the wait); `EPERM` counts a lock holder as alive (the safe choice: the lock is never taken from a live process); the library caller without argv is now documented by a code comment (task 5.1). No other correction.

## Change Complete: practice archive and pre-integration check

- A = `5ae7659a42c7b874d3f263ba3a36ea4f357d98ea`; T = `270a938514ba99b17ece7b19a85904068748decd` (`origin/main`).
- Practice archive: `openspec-archive-rehearsal.mjs --change planner-return-delivery --target-ref <T> --run-integration-check --json` → `passed`; no whitespace findings. Saved outside the repository at `/tmp/osgk-prc/rehearsal.json`.
- integrationCheck: `pass`, checked tree `5ebd388ad47f870a4df90d12ba00886f5ac0d3fd`, T commit `270a93851…`, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a` (T's declaration), run 232.4 s, exit 0.
- Large tests: the change adds no test files; nothing to dispose of. Roadmap Status: standalone change; no-op.
- Link to rewrite: `improvements/archive/2026-11-21-kit-work-return-across-worktrees/disposition.md` links the active change path; it moves to the archive path.

## Change Complete: archive result

- Real archive: `openspec-native.mjs archive planner-return-delivery --json --yes` → archived as `openspec/changes/archive/2026-11-21-planner-return-delivery`; specs updated (1 added, 3 modified, 0 removed, 0 renamed in `governed-work`), no warnings.
- `--compare-synced` against the saved practice JSON → `passed`; no archive divergence.
- Link rewrites: `improvements/archive/2026-11-21-kit-work-return-across-worktrees/disposition.md` line 6 now points to the archived `proposal.md`; the archived `proposal.md` line 46 gains one `../` for its deeper location. Both targets verified to exist.
- Stale references left unchanged as the plan records: `roadmaps/action-framework-conversion/roadmap.md` line 738 (a later Roadmap Develop run owns it). No roadmap Status write (standalone).
- Paseo workspace `wks_752e0dd86eaa1257` is retained.
- Strategy reconciliation: no origin item; no material roadmap consequence beyond the D1 conflict already disclosed to the owner in the proposal (not recorded in the roadmap until a Roadmap Develop run takes it up).

## Change Complete: pre-integration check before integration

- X (practice checked tree) = `5ebd388ad47f870a4df90d12ba00886f5ac0d3fd`; I (integrated tree of T `270a93851` and C `22da9a2ba`) = `56f580434b858bc80b6b92905dfd1e30d59aa1a3`.
- `./osgk integration-check run --ref <throwaway two-parent commit of I> --practice <saved JSON>` → `pass`, exit 0, 148.7 s, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`. Reuse did not apply (`tree-differs: improvements/archive/2026-11-21-kit-work-return-across-worktrees/disposition.md`), so the check ran in full.
- Both runs passed; the earlier Change Review note that the integration lane ran over its 120 s budget was not caused by this change and did not fail the pre-integration check.

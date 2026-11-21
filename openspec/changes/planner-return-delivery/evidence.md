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

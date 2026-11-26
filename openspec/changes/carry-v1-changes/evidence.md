# Evidence: carry v1's changes since the conversion (item K1)

Short names are those of [`design.md`](design.md). Base `26f6c0f43`; plan commit `1a3a5709f`. Execution preflight (`openspec-preflight.mjs --change carry-v1-changes`): ready, OpenSpec 1.14.1.

## 1.1 `check-register.mjs`

`W/bin/check-register.mjs` (new). It lists the range with D1's command (19 commits), finds the register section, and reports each commit that has no row, more than one row, no or several dispositions, or no ledger rows and no `no ledger source`; `--pending` accepts `pending 2.x` in the ledger-row column. It also reports a row for a commit outside the range.

Failing first, against the register as it stands (no K1 section): `node W/bin/check-register.mjs --pending` printed `register: 19 commits in the range, 0 rows (--pending)`, one line per commit (`3c57469f6: the register has no section "Drift register: 03d40b79 → 26f6c0f43"` and 18 more), `19 problems`, exit 1.

## 1.2 Dispositions checked against the hunks (A6)

Every provisional disposition of the proposal was checked against `git diff -U0 03d40b79 26f6c0f43` and the commit's own diff. **No disposition changes category, and none needs a new action, step, route or wording beyond D3 and D4: nothing returns to the planner.** Two points of form, both inside D2:

- Three commits (`48d9a1978`, `f5d1108d4`, `a093c0ee7`) hold both the large-test rule and the lock-wait timeout. D2 allows one disposition per commit, so each row is `carried, adapted by owner decision`, and its reason names the lock-wait part as covered by C6 (table B).
- `3c57469f6`'s reason is the same as the proposal's, with the v2 location confirmed below (table E).

v2 places were confirmed in K (`framework.md` line numbers at the base of this branch, helper file and function).

### A. Deferred return, one planner, the executor's route (`6a1e3f979`, `68dae4314`, `22da9a2ba`, `01b95db65`, `9b2508101`): already covered

| v1 statement or behaviour (commit) | v2 place | Result |
|---|---|---|
| A busy planner gets the packet once it is next idle; the sender never waits (`6a1e3f979`; governed-work "Planner is busy") | `framework.md` helper `session`, operation `return`: result `queued`, "delivered when that turn ends, with no message from the owner" (line 5236); `bin/session.mjs` `returnTo` → `deliverOrQueue`; `bin/lib/session-adapter.mjs` `queueDelivery` (`deliver-<n>.json`); `pi/session-store.js` `agent_settled` delivers it | covered; different mechanism, no detached process |
| One detached waiter per queued return, up to 24 h, lock and recheck, at most one send (`6a1e3f979`, `68dae4314`; "A queued return is delivered once by a detached waiter") | The same queue: one delivery file per packet, taken and sent by the extension when the session settles; `deliverOrQueue` puts a packet back (`AD.putBack`) when the send fails, so each packet goes once. No waiter, no deadline and no result file exist in v2 | covered by design (a harness-side queue replaces the waiter) |
| Result file path in the sender's final report; `waiting`, `planner-wait-timeout`, `planner-wait-failed`, `planner-recheck-failed`, `manualHandoff` (same) | `return` result `left-in-records` with its reason, and the packet in the records; `framework.md` line 5240 | covered: the records hold what the result file held |
| Fallback after a failed queued return: rerun `start`, launch a fresh planner, report `plannerFallback` (same) | `return` result `started-fresh` when no planner session is open (`bringBack` → `fresh`, with `--action`), `reopened` for a closed one; a failed queued send stays queued (`session.mjs` lines 507-515) | covered |
| The only planner is the sender: `planner-is-sender` (same) | `return` result `self` (`framework.md`, `session`, `return`; `returnTo`) | covered |
| Exactly one planner per work or change; `work-planner-ambiguous`; `mark-planner` refuses another registered planner, `--replace` moves the role (same) | `claimPlanner` takes the target lock for the whole lookup (`session.mjs` lines 546-549); more than one open planner → `left-in-records` "more than one session claims <target>"; `sessions.planner-session` (finding, becoming and replacing the planner session) and `sessions.planner`; `session label` replaces a label (`bin/session-label.mjs`). v2 has no `--work-id` | covered: one planner per target |
| An executor's `return --work-id` with no work planner is refused with `return-from-change-executor`; the executor starts Plan Review for a blocker (`01b95db65`; "A change executor returns…") | v2 has no `--work-id` route. An executor never asks the owner and never returns up on its own: it takes the blocked route to `review.dispose` (`sessions.owner-questions` "A worker never asks the owner", line 1978; `change.execute` `plan-executable`, Blocked if, line 797) | covered; see the row below |
| Executor skill: when a plan, task or design says to stop for, ask or return to the owner, escalate to Plan Review, never a direct question; it may list an owner-run step the plan names, but any decision, waiver or option choice goes to Plan Review (`01b95db65`; change-execution scenario "Plan or owner wording directs a decision to the owner") | Lines 1978 and 1884: the session "writes its exact question into the records … takes the blocked route"; `change.execute` `plan-executable` "Everything else": the executor "records the difference in the evidence entry and takes the blocked route". Nothing in v2 forbids listing an owner-run step. The route is the blocked route by the same sentence whether the plan or the owner's words prompt it | covered; no `gap` |
| Docs and spec archive commits (`22da9a2ba`, `9b2508101`) | They move change folders and sync the `governed-work` and `change-execution` specifications; the statements are those above | covered |

### B. The lock wait, 300 s and 600 s, `timeout after <n> s` (`48d9a1978`, `f5d1108d4`, `a093c0ee7`; the lock-wait part): already covered

| v1 statement (hunk in `testing-and-evidence.md`, the skills, the specs) | v2 place | Result |
|---|---|---|
| `timeout` default `300`, maximum `600` | `bin/lib/integration-check.mjs` line 15: `DEFAULT_TIMEOUT_SECONDS = 300, MAXIMUM_TIMEOUT_SECONDS = 600` | covered |
| Above `600`: `invalid-declaration`, reason `timeout-above-ceiling` | same file, line 16 `CEILING_REASON` | covered |
| The command writes its host-lock wait to `OSGK_LOCK_WAIT_FILE`; the helper re-arms the timer by that wait; no polling; a missing or malformed file counts as no wait | same file, `readLockWaitSeconds` (lines 80-85) and `execute` (lines 90-110) | covered |
| The record holds `lockWaitSeconds` | same file, `runRecord` (line 113) and `result` (line 184) | covered |
| Running past the timeout is `timed-out`; `fail`, `timed-out`, `invalid-declaration` make no archive effect and route to Change Execute | v2 reports `fail` with the reason `timeout after <n> s` (+ the lock wait), line 117; five statuses unchanged (C6's decision, owner); `framework.md` line 4818 "a timeout … is `fail`"; the route is the `fail` route | covered, deliberate difference (register note) |
| Execute skill, Complete skill: `fail` or `timed-out` returns to Execute | `change.execute` `plan-executable` and `change.complete` use `fail` only | covered by the same difference |
| `.osgk/integration-check.yaml`, `scripts/host-test-lock.mjs`, `docs/testing.md` | project files, outside every `sources.txt` | `no ledger source` |

### C. Linked worktree and Git environment (`8b31629b0`, `cfd7238ee`, `6f670a46a`, `001383614`): already covered by design

| v1 statement or behaviour | v2 place | Result |
|---|---|---|
| For a tree held in a temporary object store, the check runs in a private temporary repository whose alternates reach the store; no object-store variable is in the command's environment (`8b31629b0`, `cfd7238ee`) | v2 holds no temporary store: `bin/lib/integrated-tree.mjs` writes the integrated tree into the real object store (`commit-tree`, `merge-tree --write-tree`, a temporary index only); `integration-check.mjs` lines 214-216 run the command in `git worktree add --detach` of the real repository with `read-tree`; the check "removes the worktree afterwards" (lines 227-229) | covered by design; a grep of `bin` and `framework.md` finds no `GIT_OBJECT_DIRECTORY` or `GIT_ALTERNATE_OBJECT_DIRECTORIES` |
| Documentation: the check's environment carries the quarantine variables and a project's check must keep or clear them (`001383614`) | The cause does not exist in v2. The remaining advice (do not rely on inherited `GIT_DIR`, `GIT_WORK_TREE`, `GIT_INDEX_FILE`, `GIT_COMMON_DIR`, `GIT_NAMESPACE`, `GIT_PREFIX`) is guidance to a project's own check; `pre-integration-check.md` is in no ledger's `sources.txt` (task 2.1) | covered; `no ledger source` |
| `project-integration-check` and `change-completion` spec edits (`6f670a46a`) | the same behaviour, in the specification text | covered |

### D. Cleanup: `integrate` and temporary folders (`203b6fcab`)

| v1 statement | v2 place | Result |
|---|---|---|
| `integrate` removes the temporary folder when `git worktree add` fails (`lib/integrate.mjs`) | v2's `bin/lib/integrate.mjs` and `integrated-tree.mjs` create no temporary worktree for the merge: `integrate` builds trees with `integrated-tree.mjs`, whose `worktreeTree` removes its temporary index folder in a `finally`. `grep` of `bin/lib/integrate.mjs` for `mkdtemp`, `tmpdir` and `worktree add` finds none | the helper fix has nothing to carry (not carried) |
| Each test removes every temporary folder, worktree or process it creates; a guard proves it (`testing-and-evidence.md`) | v2's testing rule `verification.proportionate-tests` has no such duty | gap: carried (D4 statement 3) |
| Test and runner fixes in this repository (`tests/`, `scripts/test-rules.mjs`, `docs/testing.md`) | this repository's own tests | `no ledger source` |

Disposition: `carried` (the testing rule). The helper hunk is recorded in the reason.

### E. Not carried (`3c57469f6`, `e9df4c493`, `690ae05a1`, `c963dc701`, `2dcb741e7`)

| v1 change | Absent surface in v2 | Reason |
|---|---|---|
| Target title and marker read: size limit raised from 128 KiB to 1 MiB (`3c57469f6`, `lib/agent-action-runtime/targets.mjs`) | `grep -rn -E "too-large|1048576|131072|\.size *>" openspec-kit2/bin` finds no file-size cap on a target read | the failure the limit fixed (`target-marker-too-large` on a roadmap over 128 KiB) cannot occur |
| The Pi extension's bash tool: description "calls run one at a time" (`e9df4c493`), timeout limit and source in the report (`690ae05a1`), regenerated action catalog (`c963dc701`), `agent-action-runtime` spec sync (`2dcb741e7`) | `openspec-kit2/pi/` holds only `session-store.js` and `test-guard.js`; `install-manifest.txt` lists no bash tool and `pi/` registers no tool | v2 installs no bash tool; recorded for the cutover (C7b), not decided here |

### F. Carried (`ace1d384f`, `48d9a1978`, `f5d1108d4`, `a093c0ee7`, `203b6fcab`)

| v1 statement | v2 place now | Result |
|---|---|---|
| Each test proves a named claim no other test proves, at the cheapest faithful level; the review-threshold reason is the only per-test record (`ace1d384f`) | `verification.proportionate-tests` has the proportionality sentence only | gap: carried (D4 statements 1 and 2) |
| Review threshold: the project's per-test time above which a test needs a reason, and what a reason holds (`ace1d384f`) | none | gap: carried (D4 statement 2); the contract text stays `left-to:project` |
| Plan Review, Change Execute and Change Review apply the project's per-test criteria; Review reads the project's check result for tests over the threshold (`ace1d384f`; three skills) | `review.planning`, `change.execute`, `review.delivery` have no such step | gap: carried (D4's three card lines) |
| Large-test disposal: Complete deletes each added large test the plan does not name with `Allowed large test: <path>` (`48d9a1978`, `f5d1108d4`, `a093c0ee7`; skill step 5, standard, specs) | none | gap: carried, adapted by owner decision (D3): a finding, never a deletion |
| Slow-lane result record and release rule; per-size floor | none | stay `left-to:project` (D4); the ledger rows keep their destination |

## 1.3 The register section

`W/conversion/drift/register.md` gains the section "Drift register: 03d40b79 → 26f6c0f43 (change carry-v1-changes, item K1)": 19 rows, the five columns of D2, and the three notes (`timed-out`, the marker limit, the bash tool for C7b). Dispositions: 5 `already covered` for the pass-offs (`6a1e3f979`, `68dae4314`, `22da9a2ba`, `01b95db65`, `9b2508101`), 5 `already covered` for the private repository and the Git-environment document (`8b31629b0`, `cfd7238ee`, `6f670a46a`, `001383614` and none other; four rows), 3 `carried, adapted by owner decision`, 2 `carried`, 5 `not carried`. Ledger-row columns say `pending 2.x` except `no ledger source` for `001383614`, `e9df4c493`, `690ae05a1`, `c963dc701` and `3c57469f6`.

`node W/bin/check-register.mjs --pending`: `register: 19 commits in the range, 19 rows (--pending)`, `0 problems`, exit 0. Without `--pending` it reports 14 problems (the `pending 2.x` cells), as expected until 2.4. Self-test: with one row deleted and one disposition doubled it reported `no row in the register section` and `more than one disposition`, then passed again after restoring the section.

## Group 1 end checks

`node openspec-kit2/bin/check-all.mjs`: all eight checkers `ok`, `total 464.2 s on 4 cores, no failures` (no K file changed in group 1, so this is also the base's baseline). `node openspec-kit2/bin/trace.mjs check`: `0 problems`. `check-register --pending`: `0 problems`. `openspec validate carry-v1-changes --strict` passes.

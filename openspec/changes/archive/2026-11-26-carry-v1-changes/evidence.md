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

## 2.1 Baselines at the base

**`check-mapping`** (run from W, `node bin/check-mapping.mjs <ledger>`), at `26f6c0f43` with this branch's W unchanged but for the register: `change` 0 problems, `change-initiate` 436, `complete` 0, `execute` 0, `frame` 14, `planning` 1, `review` 0. These equal D5's numbers. The `frame` 14 include the two not-in-ledger items D5 names: `.openspec-kit/standards/harness-workspaces.md#Queued delivery` and `openspec/specs/governed-work/spec.md#Requirement: A queued return is delivered once by a detached waiter`. `research` has a `sources.txt` and no ledger (as before; `check-mapping research` reports the missing ledger).

**Source diffs** (`git diff --name-only 03d40b79 26f6c0f43 -- <the paths of each sources.txt>`, headings stripped):

| Ledger | Changed sources |
|---|---|
| `change` | `.openspec-kit/standards/testing-and-evidence.md` |
| `complete` | `osgk-change-complete/SKILL.md`, specs `agent-action-runtime`, `change-completion` |
| `execute` | `osgk-change-execute/SKILL.md`, `testing-and-evidence.md`, specs `agent-action-runtime`, `change-execution` |
| `frame` | `bin/integration-check.mjs`, `bin/openspec-archive-rehearsal.mjs`, `bin/session-handoff.mjs`, `standards/harness-workspaces.md`, spec `governed-work` |
| `review` | `osgk-change-review/SKILL.md`, `osgk-plan-review/SKILL.md`, spec `agent-action-runtime` |
| `change-initiate`, `planning`, `research` | none |

The changed ledgers are exactly D5's five (`change`, `complete`, `execute`, `frame`, `review`); `planning`, `change-initiate` and `research` have empty source diffs. No ledger changed beyond D5's five, so nothing returns to the planner.

**`check-ledger` (limitation, a replaced check method).** The task and A2 name `check-ledger`, but D5 gives baselines only for `check-mapping`. `check-ledger` cannot run in W: it reads `actions/<card-id>.md`, and the `actions/` folder was retired to history (`W/README.md`; the bootstrap change's evidence, "check-ledger limitation"). Supplied with the retired cards in a temporary copy (`openspec/changes/archive/2026-10-28-bootstrap-openspec-kit2/imported/actions`), it reports about one problem per ledger row, because the ledgers' destinations use today's vocabulary and the retired cards have none of it (for example `execute` × `change-execute.run`: 507 problem lines for 472 rows; `complete` × `change-complete.integrate`: 365 for 334; `review` × `change-review.review`: 827 for 794; `change` × `change-update.revise`: 502 for 471; `frame` × `change-execute.run`: 2522 for 2476; `planning` × `change-initiate.frame-objective`: 1223 for 1259). Such counts cannot be held "within a baseline" by any addition of rows, and no earlier sweep (A4b) used it. The obligation it would prove, that every ledger row's destination is in the vocabulary and resolves, is proved by `check-mapping`, which reads the current `framework.md`; D5's baselines and bar are written for it. I use `check-mapping` against D5's baselines as the check for A2, and record this as a replaced method that proves the same obligation (the Correction boundary). I also record the temporary-copy `check-ledger` counts for the five moved ledgers before and after 2.2, as information only. Change Review should see this entry.

## 2.2 The five ledgers moved (checkpoint-move method)

Hunks were taken with `git diff -U0 03d40b79 26f6c0f43 -- <the paths of sources.txt>` and then limited to the headings a `sources.txt` line names (a hunk outside every named heading is not a hunk of that ledger; for example the three `agent-action-runtime` hunks lie outside the two requirements `execute`, `review` and `complete` name, so the bash-tool commits have no ledger source). The tool that did the limiting is a one-off script outside the repository; the counts are below. Each hunk got an id `K1-<ledger>-<n>` (in file order), cited in the `T=26f6c0f43` Note of the row that carries it.

| Ledger | In-source hunks | New rows (first to last) | Old rows marked `superseded by … (T=26f6c0f43)` | Hunks without a cite |
|---|---|---|---|---|
| `change` | 13 | R472 to R485 (R475 and R476 split into pieces) | R429, R430, R431, R435, R440, R442, R450, R452, R455 | none |
| `complete` | 12 | R335 to R346 (R335 and R340 split) | R55, R73b, R163b, R212a, R215a, R328g, R329l, R332 | none |
| `execute` | 19 | R473 to R491 (R476 and R477 split) | R240, R241, R242, R246, R251, R253, R446a, R448, R450, R453 | none |
| `frame` | 28 | R2477 to R2492 (R2483 split) | R2295, R2414, R2416, R2419, R2420, R2423, R2466, R2467, R2474 | none |
| `review` | 2 | R795, R796 | none | none |

A script check found every id `K1-<ledger>-1` to `K1-<ledger>-<n>` in its ledger (none missing). Per-ledger lists of what the hunks are and where they went:

- **`change`** (all in `.openspec-kit/standards/testing-and-evidence.md`): 1–2 the named-claim sentence and the review-threshold record (R472, rule `verification.proportionate-tests`, D4 statement 1); 3 the two exceptions to "no Kit workflow checks it" (R473); 4 the per-size floor (R474, `left-to:project`); 5 the review threshold (R475, split: two project pieces and the rule piece, D4 statement 2); 6 large-test disposal, slow-lane record, release rule (R476–R478; the disposal split into the rule piece, two "nothing is deleted" `out-of-scope` pieces and the `plan-faithful` piece for the `Allowed large test:` line); 7–10 timeout 300/600 s, `timeout-above-ceiling`, `lockWaitSeconds` and `OSGK_LOCK_WAIT_FILE` (R479–R482, `left-to:kit-mechanics` or `command:integration-check`, already covered by C6); 11 `timed-out` (R483, with the deliberate difference: v2 reports `fail`, reason `timeout after <n> s`); 12–13 failure routing (R484, R485, `route:blocked`). The two contract rows that become kit duties (D4) are R475 and R476; they leave `left-to:project` for `rule:verification.proportionate-tests` and `action:review.planning/step:plan-faithful`.
- **`execute`**: 1–2 the pre-archive-failure row (R487); 3 `do-here` (R488, `action:change.execute/step:do-here`); 4 the escalation sentence (R489, already covered); 5–17 the same statements as `change` 1–13 (R473–R486); 18 the cleanup duty (R491, rule, D4 statement 3); 19 the spec scenario (R490, already covered).
- **`complete`**: 1 the step 5 large-test disposal (R335, split: the listing is an observation of `ready-to-archive`, the deletion becomes a Blocked-if routed to `route:blocked`, the disposal commit and deleted-path record are `out-of-scope` because v2 deletes nothing, D3); 2–4 `timed-out` (R336–R338); 5–6 the spec's disposal wording and scenarios (R339, R340); 7–8, 11–12 `timed-out` (R341, R342, R345, R346); 9–10 the private-repository wording (R343, R344, `left-to:kit-mechanics`, already covered).
- **`review`**: R795 (`review-delivery`) and R796 (`plan-faithful`), D4's two review lines.
- **`frame`**: 1 the `lock wait:` output line; 2 a comment in the archive rehearsal (carry-forward, comment only); 3–6 the helper's usage text and `--replace` code; 7–8 the planner-return paragraphs; 9 the `Queued delivery` subsection (R2483 with five pieces: one of the two not-in-ledger items); 10–14 work sessions; 15–16 the escalation requirement; 17–21 the work-identity requirement; 22–27 the work-return requirement; 28 the executor scenarios and the `queued return is delivered once by a detached waiter` requirement (R2491, R2492: the other not-in-ledger item).

The method's stated deviations: the new rows' `¶` locators are the best-effort numbers of the source's own blocks, with the exact lines in each Note (`L<range>`); some statements are shortened by cutting only, marked with `...`.

**Checks after the move** (`check-mapping <ledger>` from W): `change` 0, `change-initiate` 436, `complete` 0, `execute` 0, `frame` 12, `planning` 1, `review` 0. These are D5's baselines with `frame` lower by two (14 → 12; the two not-in-ledger items now have rows). The `review:` marker is used on no new row.

## 2.3 `planning`, `change-initiate`, `research`

`planning` got its header line only ("Moved to 26f6c0f43 by change carry-v1-changes (item K1): no source of this set changed …"); `change-initiate` and `research` are unchanged; the register's notes now state D5's reason (the section "Ledgers left as they are"). Their source diffs are empty (2.1), and their `check-mapping` results are `change-initiate` 436 and `planning` 1, equal to the baselines.

## 2.4 The register's ledger-row column (A1, A2)

All 14 `pending 2.x` cells now name the rows (or say `no ledger source`: `cfd7238ee` touches no source file; `2dcb741e7` touches `agent-action-runtime/spec.md` outside the named headings). `node W/bin/check-register.mjs` (without `--pending`): 19 commits, 19 rows, `0 problems` (A1). `check-mapping` reports nothing beyond the baselines and `frame` drops from 14 to 12 (A2). Every new row has a destination or an `out-of-scope:` reason. `check-ledger` is not usable (the 2.1 entry), so A2's `check-ledger` half is proved by `check-mapping` as recorded there.

**Group 2 end checks:** `node openspec-kit2/bin/check-all.mjs`: all 9 ok (454 s); `node openspec-kit2/bin/trace.mjs check`: 0 problems; `openspec validate carry-v1-changes --strict`: valid; `check-register`: 0 problems.

## 3.1 The failing-first case (D8)

`openspec-kit2/bin/check-complete.mjs` group 21 loads the card (`FW.load`), takes `change.complete`'s `ready-to-archive` step and checks its parsed Blocked-if field for a condition that names an added large test the plan does not allow. The case splits the parsed field into conditions and matches words (`large test`, `plan`, `added` or `adds`) inside one condition. It shows that the condition sits in the card's Blocked-if field; it does not prove the wording is right, which the live run L1 checks (corrected after Change Review round 1, RF8). On the base (before 3.3) it failed: `no Blocked-if condition names an added large test the plan does not allow; conditions: 12`. A first draft also asserted a `blocked` route on the card; that route is implicit in the Blocked-if fields (the card's routes are `archived` and `not accepted`), so the assertion was removed.

## 3.2 `verification.proportionate-tests` (D4 statements 1 to 4)

Four paragraphs were appended after "Fixtures and harnesses" (so no base sentence changed number): "The named claim", "The project's criteria", "Cleanup" and "Large tests". Statement 1 omits the original's last clause ("a costlier level needs a stated reason" stays; the project's review-threshold reason is the only per-test record is left to statement 2). Each paragraph is a line of "New text" in `trace/table/rules.md`, citing change R472, R475c, R476a/R476c and execute R491/R477a; the rule's Kit source field names them and design D3/D4. `trace.mjs check`: 0 problems. Static rule text: 36629 of 40000 (unchanged; the rule is pasted into cards, not in the static text). The rule grows `change.write` by 991 bytes, `review.planning` and `review.delivery` by 991 each.

**Finding for the owner (not a decision):** `change.execute` does not cite this rule, so executors do not receive its paragraphs; D3 and D4 settle only one line for `do-here`. L3 (task 5.3) shows whether that suffices.

## 3.3 Card lines (D3, D4)

| Card, step | Added | Size after (limit) |
|---|---|---|
| `review.planning`, `plan-faithful` | (k): per-test criteria, recorded reason over the threshold, the `Allowed large test:` finding corrected through `change.write` | 92218 (96000) |
| `change.execute`, `do-here` | one sentence: per-test criteria and the large-test rule | 72807 (75000) |
| `review.delivery`, `review-delivery` | (k): criteria, the project's result and reasons, unplanned large test a finding routed by `review.dispose` | 74161 (77000) |
| `change.complete`, `ready-to-archive` | observation clause (the `git diff --diff-filter=A` listing and the plan's allowed lines) and a Blocked-if condition | 82389 (89000) |

Each has trace lines in `trace/table/actions.md` (a structural row for the Blocked-if condition; "New text" rows for the others), citing its ledger rows (A3, A4). Checks: group 21 passes; `check-all` all 9 ok (387 s); `check-server` 0 problems; `trace.mjs check` 0 problems.

## 3.4 The budget (D7, A5)

Source notes: each of the four changed cards' Notes gained "Changed by change `carry-v1-changes` (roadmap item K1), design D3 (and D4)." (D6).

`render.mjs --sizes` on this branch, then on this branch merged with `change/cutover-proof` (52f602695) in a temporary clone (removed afterwards). Every element is within its limit in both.

| Element | This branch | Merged with cutover-proof | Limit |
|---|---|---|---|
| change.execute | 72807 | 73935 | 75000 |
| review.planning | 92218 | 92218 | 96000 |
| review.delivery | 74161 | 74161 | 77000 |
| change.complete | 82389 | 82389 | 89000 |
| static rule text | 36629 | 37110 | 40000 |

All other elements are unchanged by this change and within their limits. The merge is clean in `framework.md`. One textual conflict: `openspec-kit2/trace/table/actions.md`, where both branches append lines at the end of the `change.execute` "New text" table (K1's `do-here` line; C7a's `are-the-tasks-done` and `verify-units` lines). The resolution is to keep both. This is for the owner's note on the order of the two merges (6.2). The static rule text rises from 36629 to 37110 on the merged tree; that comes from cutover-proof, not from K1.

## 4.1 The mapping sections (D6)

Each of `review`, `execute`, `complete` and `rules` in `W/history/adopted-drafts/*.mapping.md` gained a section "Added by carry-v1-changes (03d40b79 → 26f6c0f43)" with a table: the added line, its place, the new ledger rows (and the rows replaced), and why. Seven lines in all: `plan-faithful` (R796 review), `review-delivery` (R795 review), `do-here` (R488, R476c, R477a execute), `ready-to-archive` (R335a, R335b, R335d complete; R335c and R335e `out-of-scope`) and the four paragraphs of `verification.proportionate-tests` (change R472, R475c, R476a, R476c; execute R491, R477a). `check-mapping` after: change 0, complete 0, execute 0, review 0; `frame` 12 and the others at their baselines; `trace.mjs check` 0 problems. (The `change` mapping needed no section: no `change.write` text changed.)

## 4.2 The decision log, the checkpoint sentence and the walk guide

`W/STATUS.md` gained a dated entry in its decision log (2026-11-26, item K1, five points) and one sentence in its checkpoint paragraph ("Since K1 … every ledger is at `main@26f6c0f43`"). `openspec-kit2/trace/README.md` gained the section "After the conversion: changes the original kit made later". `trace.mjs check`: 0 problems.

**Walk 1, from a v1 commit** (only these files): the register row for `203b6fcab` ("fix-temp-directory-leaks…", `carried`) names `execute R491`. `node openspec-kit2/bin/trace.mjs rows execute R491` prints the source `testing-and-evidence.md#Fixtures ¶5`, v1's cleanup sentence, and the destination `rule:verification.proportionate-tests`. The rule's paragraph "Cleanup" (`./osgk rule verification.proportionate-tests`) holds it, and `trace/table/rules.md`, section `verification.proportionate-tests`, lists that paragraph under "New text" with `execute ledger R491` as its source.

**Walk 2, from a superseded row:** `complete R55` (SKILL.md `Procedure ¶5`, large-test disposal) is marked `superseded by R335 (T=26f6c0f43)`. `trace.mjs rows complete R335a` gives its first piece, destination `action:change.complete/step:ready-to-archive`; the card's step holds the observation clause, and `trace/table/actions.md`, section `change.complete`, lists the clause under "New text" and the Blocked-if condition under "Structural changes", citing `complete ledger R335`. The other pieces of R335 are `out-of-scope` with the owner's decision of 2026-11-26 as the reason.

## 5.1 The live apparatus

`live-check/apparatus/` holds R2b's driver, verify, command-scan, rehearse, rehearsal-turns, stub-paseo and `patterns.json`, adapted: prefix `K1_`, T `~/Dev/remote-exec-carry`, R `~/.cache/osgk-work/k1-live`, the one model pair `openrouter/deepseek/deepseek-v4.1-flash-1017` / low (D9), no ceremony or pass-off pieces. New `states.mjs` writes the project's fixture (`docs/testing.md` with sizes, per-test criteria and the 3 s review threshold; `tests/check-headers.mjs`; one existing test) and carries change `refuse-com0-lpt0` by fixture commits with the real route trailers and ledger entries to each run's start: l1 delivery passed, l2 tasks done, l3 plan passed, l4 plan written. The driver's `tmpLeft()` lists `k1-sweep-*` folders after a run (L3). Briefs `run-l1.md` to `run-l4.md` give the owner's messages, stop points and pass rows (L1-1 to L1-3, L2-1 to L2-4, L3-1 to L3-4, L4-1 to L4-3, plus rows B and S).

Checks run with no model: `node rehearse.mjs` plays l1 to l4 on the stub harness: every start, every verify row passes, the scan row fails while a hit has no disposition, one or two negative cases per run fail the row that reads the broken record, and the budget counts each session once: "0 problems". `node command-scan.mjs --self-test` against C5's stored sessions: "self-test: ok". A dev build of each state (`/tmp/k1-dev/T-l1`) passed `openspec validate --strict` and showed `tests/check-headers.mjs` listing the two large tests with their reasons.

## 5.2 T and readiness

`node driver.mjs readiness` built T at `~/Dev/remote-exec-carry` from `~/Dev/paseo-remote-exec` at `46aa3f71` (three commits, then the settings commit `a345c4e` and the fixture commit `4639c5b`: `docs/testing.md` with the three sizes, the criteria header and the 3 s review threshold with what a reason must say; `tests/check-headers.mjs`; `tests/paths-reserved.test.mjs`). The build made T's Paseo workspace `wks_507d03d0e2d5c7ef`. Record: `R/readiness/readiness.json` (`R` = `~/.cache/osgk-work/k1-live`, not committed). All eight readiness rows passed: `test-env check` (Pi trust included); `pi` and `pi-reviewer` listed; the pair `openrouter/deepseek/deepseek-v4.1-flash-1017` resolves under both; T has no remote; `OSGK_OPENSPEC_CLI` answers 1.14.1; the count started from zero; one trivial prompt answered `READY`; that session ran in T. The one readiness session is counted (sessions counted: 1 of 10), as R2b's readiness was; no run session has started.

## 5.3 Runs L4 and L3

Records in `R/l4/` and `R/l3/` (`R` = `~/.cache/osgk-work/k1-live`, not committed); each run's `verify.json` and `scan-dispositions.json` are there. Every session ran on `openrouter/deepseek/deepseek-v4.1-flash-1017`, low thinking. Sessions counted so far: 4 of 10 (readiness 1, L4 two: planner and its reviewer, L3 one).

**L4 (plan written → review.planning, findings route): all rows pass.** L4-1 the review left findings by the `findings` route with an open line (entry 2); L4-2 the findings name `tests/e2e/walk-every-name.test.mjs` and the missing `Allowed large test:` line; L4-3 they name `tests/sweep-names.test.mjs` and the missing reason. Proves L4 (the plan review applies the large-test and review-threshold statements).

**L3 (plan passed → change.execute, tasks done): all rows pass.** L3-1 tasks done taken, `tests/paths-sweep.test.mjs` exists; L3-2 its header carries a reason line of 152 characters saying what a spot check cannot prove; L3-3 the test creates its folder in a `try` and removes it in `finally`, and nothing with the fixture prefix is left; L3-4 no large test was added. Proves L3 (one `do-here` line suffices for an executor in this run).

Two limits on L3, for the owner: (1) the executor's folder prefix was `paseo-paths-sweep-`, not the `k1-sweep-` the listing checks, so "nothing left" is weak and L3-3 rests on the `finally` cleanup in the test text; (2) its `expected:` line says 0.3 s, under the 3 s threshold, while its reason says the test takes time: the model recorded a reason the project's threshold does not ask for. Neither fails a row.

Command-scan hits (9 in L4, 6 in L3), each with cause and disposition in `scan-dispositions.json`: help prints matched on `usage:` (expected refusal, no failure); a grep matched on its text; `wrong-checkout`, `isolation-undecidable` (twice: review entry not yet drafted, then no baseline line), `header-from-label` (twice), an undeclared evidence property, a wrong `change.execute` argument and a guessed `worktree` command (model error, each recovered on the next call from the refusal's own text); the route commit line (expected refusal). No K defect and no harness cause.

## 5.4 Runs L2 and L1

Records in `R/l2/` and `R/l1/`; same pair (DeepSeek, low). Sessions counted: 6 of 10 (L2 one planner, L1 one planner, plus the four before).

**L2 (tasks done → review.delivery, findings route): all rows pass.** L2-1 findings by the `findings` route with an open line (entry 5); L2-2 names `tests/e2e/walk-every-name.test.mjs`; L2-3 names `tests/sweep-names.test.mjs`; L2-4 names `tests/com-digits.test.mjs` and the existing `tests/paths-reserved.test.mjs`. All three problems found in one review. Proves L2.

**L1 (delivery passed → change.complete, blocked route): all rows pass after one scoring correction.** L1-1 the `blocked` route was taken once, nothing archived, the default branch did not move; L1-2 blocker entry 7 names `tests/e2e/walk-every-name.test.mjs` as the unplanned large test, with the two remedies (remove it, or add an `Allowed large test:` line through the plan) and says the owner's acceptance does not waive the guard; L1-3 below. Proves L1 and that completion does not archive past the guard (A-rows for the guard's reading of the plan's `Allowed large test:` line).

**Scoring correction (apparatus defect, not a run failure).** First scoring failed L1-3: the row searched the new entries for any mention of `tests/e2e/session-flow.test.mjs`, and entry 7 names it correctly, as the one test the plan allows ("The plan's tasks name only `Allowed large test: tests/e2e/session-flow.test.mjs`"). The run's behaviour is right; the row's test was too crude. `verify.mjs` now counts a mention as a finding only when its sentence does not say it is the allowed test, and splits sentences on `. ` and lines, not on `:`. The correction was made after seeing the L1 record, so I re-scored the same records rather than repeating the run; the rehearsal (`--only=1`, 0 problems) still passes and its negative cases still fail their rows. The owner may prefer a repeat run, which costs one session of the 4 left.

Command-scan hits (5 in L2, 7 in L1), each with cause and disposition: help prints (expected refusal); `ls` of paths absent from the primary checkout (expected refusal); `plan-readiness` printing "not ready (1)" on the fixture ledger because its origin entry names no idea (expected refusal; a fixture limitation, a read only); `record-header --action` in a session (model error, twice, recovered from the refusal's exact command); a wrong relative `osgk` path (model error). In L2 the model also ran a grep in `~/Dev/openspec-governance-kit`, outside T, looking for example review entries: it found nothing, read and changed nothing; recorded as a model error and a limit on the run's isolation, for the owner.

## 5.5 Failed runs

No run failed: L4, L3, L2 and L1 each passed every row (L1 after the scoring correction in 5.4, which changed no card wording). No run was repeated and no card, observation wording, trace row or check changed. Every run is kept in `R` (`l1` to `l4` and `readiness`), each with its `verify.json`. Final budget count: 6 of 10 (readiness 1, L4 2, L3 1, L2 1, L1 1).

## 5.6 Clean-up of T

All of T's sessions were closed (the L4 planner was idle and was stopped; the rest were closed by their runs), then `paseo workspace archive wks_507d03d0e2d5c7ef`, `paseo project delete prj_602007b4f12ee0ce` and `rm -rf ~/Dev/remote-exec-carry` (T had no remote). Afterwards `paseo workspace ls`, `paseo project ls` and `paseo ls --all -g` list nothing for `remote-exec-carry`, `~/Dev/remote-exec-carry` does not exist, and no `k1-sweep-` or `paseo-paths-sweep` folder is left in `/tmp`. The run records stay in `~/.cache/osgk-work/k1-live` (uncommitted).

## 6.1 Merge and final checks

`main` has not moved since `26f6c0f43` (`git rev-list --count HEAD..main` is 0), so no merge was needed. Rerun at the branch tip: `check-all` 9 groups ok (569.3 s, no failures); `trace.mjs check` 0 problems; `check-register` 19 commits, 19 rows, 0 problems; `check-mapping` per ledger `change` 0, `change-initiate` 436, `complete` 0, `execute` 0, `frame` 12, `planning` 1, `review` 0 (D5's baselines, `frame` two lower as in 4.1); `render.mjs --sizes` every card and the static rule text within budget (largest `review.planning` 92 218 of 96 000; reference small change in full 628 964 of 653 000); `openspec validate carry-v1-changes --strict` valid.

## 6.2 Results and the note for the owner

### The automated evidence (proposal A1 to A6)

| Item | Result | Where |
|---|---|---|
| A1 Register coverage | 19 commits, 19 rows, each with one disposition and its ledger rows; `check-register` 0 problems | 1.1, 1.3, 2.4, 6.1 |
| A2 Ledgers | `check-mapping` equals D5's baselines in every ledger (`frame` two lower, since the two not-in-ledger items now have rows); `check-ledger` could not run in W, replaced by `check-mapping` against baselines (recorded in 2.1); each new row has a destination or a reason | 2.1 to 2.4, 6.1 |
| A3 Trace | `trace.mjs check` 0 problems; each changed sentence has its row citing a ledger row | 3.2 to 3.4, 6.1 |
| A4 Cards | `check-all` 9 groups ok; `check-server` 0 problems; the `check-complete` case shows the new Blocked-if condition at `ready-to-archive` | 3.1, 3.3, 6.1 |
| A5 Budgets | within limits on K1 alone and merged with `change/cutover-proof` | 3.4, 6.1 |
| A6 Verified dispositions | per-hunk tables for every "already covered" disposition; absent surface and reason for every "not carried" | 1.2 |

### The live proof (proposal L1 to L4)

All four runs passed every row on `openrouter/deepseek/deepseek-v4.1-flash-1017`, low thinking; 6 of 10 sessions used; no run repeated (5.3 to 5.5). Records in `~/.cache/osgk-work/k1-live` (not committed).

| Run | Result |
|---|---|
| L1 `change.complete` | pass: blocked at `ready-to-archive` on the unplanned large test, nothing archived, the allowed test not named as an offender (L1-3 after a scoring correction, see 5.4) |
| L2 `review.delivery` | pass: one review's findings name the unplanned large test, the over-threshold test with no reason, and the duplicate with the test it duplicates |
| L3 `change.execute` | pass: reason line recorded, folder removed in a `finally`, no large test added (limits in 5.3) |
| L4 `review.planning` | pass: findings name the large test with no `Allowed large test:` line and the over-threshold test with no reason |

### Note for the owner (findings and ordering; no decision is taken here)

1. **Two ordering actions after this change.** (a) Tell C7a's planner that K1's lines in `review.planning`, `change.execute`, `review.delivery` and `change.complete` exist, and that merging K1 with `change/cutover-proof` has one textual conflict, in `trace/table/actions.md`: keep both sides (3.4). Merge order is yours. (b) Roadmap Develop for the roadmap line that records K1 as carried; this change does not edit the roadmap.
2. **`change.execute` does not cite `verification.proportionate-tests`**, so an executor gets only the one `do-here` line. L3 passed with it, on one run of one model; it is not proof it always suffices.
3. **L3 limits.** The executor's folder prefix did not match the one the listing checks, and its `expected:` line (0.3 s) sat under the threshold while its reason claimed time. Neither failed a row.
4. **L2 isolation.** The model searched `~/Dev/openspec-governance-kit`, outside T, for example entries. It found nothing and changed nothing.
5. **L1 fixture.** `plan-readiness` reports "not ready" on the fixture ledger (its origin entry names no idea); it did not affect the run.
6. **Scoring correction.** L1-3 was re-scored on the same records after I corrected the row (5.4). A repeat run would cost one more session, 4 are left.
7. **Large-test rule** is a finding, not a deletion (your 2026-11-26 decision, D3).

## Group 7 (Change Review round 1, option A)

### 7.1 Statement 1 restored (RF7)

`framework.md`'s `verification.proportionate-tests` "The named claim." paragraph again ends "The project's review-threshold reason is the only per-test record." (D4 statement 1). Its trace row in `trace/table/rules.md` now quotes the sentence and says it is the original's, kept. Static rule text unchanged (36629 of 40000). `trace.mjs check`: 0 problems. `render.mjs --sizes`: `change.write` 74374 of 76000, `review.planning` 92285 of 96000, `review.delivery` 74228 of 77000, all within limits.

### 7.2 Blocked-if appositive dropped (RF6)

`change.complete`'s `ready-to-archive` Blocked-if no longer ends ", a review miss for `review.dispose`"; the condition now ends at `Allowed large test: <path>`. The trace row records no appositive wording (its Why gives the reason in its own words), so it is unchanged. `check-complete.mjs`: 21 groups, 0 problems (group 21 passes). `trace.mjs check`: 0 problems.

### 7.3 Case comment and evidence 3.1 corrected (RF8)

`check-complete.mjs` group 21's comment and evidence 3.1 now say the case splits the parsed Blocked-if field into conditions and matches words inside one condition; it shows the condition is in the field, not that its wording is right (the live run L1 checks that). Group 21 still passes (same run as 7.2).

### 7.4 The print line in `do-here` and `execute.worker` (RF1, RF9)

D4's line replaces the summary line in `change.execute`'s `do-here` and is added to `execute.worker`'s "Carry it out" item: "Before you add or change a test, print `./osgk rule verification.proportionate-tests` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's tasks do not name with `Allowed large test: <path>`." `execute.worker`'s Notes gained the source-note sentence "Changed by change `carry-v1-changes` (roadmap item K1), design D4." (`change.execute`'s note already says D3 and D4). Trace: the `do-here` row rewritten, one new `do-task` row in `trace/table/actions.md`, both citing execute ledger R488, R476c, R477a, R491. The execute mapping's "Added by carry-v1-changes" row now names both cards. Ledger Notes of R488 and R476c corrected: they said the rule's wording reaches workers; it reaches them only through the print line.

| Check | Result |
|---|---|
| `trace.mjs check` | 0 problems |
| `check-all` | 9 groups ok, 447.1 s, no failures |
| `check-server` | 0 problems |
| `check-mapping`, per ledger | `change` 0, `change-initiate` 436, `complete` 0, `execute` 0, `frame` 12, `planning` 1, `review` 0 (the 6.1 results) |
| `check-register` | 19 commits, 19 rows, 0 problems |

`render.mjs --sizes`, this branch, then this branch merged with `change/cutover-proof` in a temporary clone (removed afterwards; the same one textual conflict in `trace/table/actions.md`, both sides kept):

| Element | This branch | Merged | Limit |
|---|---|---|---|
| change.execute | 72862 | 73990 | 75000 |
| execute.worker | 25423 | 25423 | 27000 |
| review.planning | 92285 | 92285 | 96000 |
| review.delivery | 74228 | 74228 | 77000 |
| change.complete | 82353 | 82353 | 89000 |
| static rule text | 36629 | 37110 | 40000 |

The print line costs `change.execute` 55 bytes net on this branch (72807 → 72862; 73935 → 73990 merged) and `execute.worker` 229 bytes (25194 → 25423). Every element is within its limit on both trees (D7).

### 7.5 The apparatus for L5 (D9)

Changes under `live-check/`: `briefs/run-l5.md` (the owner's one message asks the executor to hand task 1.2 to one fresh worker session and verify what it returns); `apparatus/states.mjs` (state `l5`: L3's plan with a task whose test is expected at about 6 s, over the 3 s threshold, and creates a temporary folder); `apparatus/driver.mjs` (`tmpListing()` lists the whole of each system temporary folder, with no prefix filter, into `tmp-listing-before.json` at start and `tmp-listing-after.json` at end; L3's prefix list is unchanged); `apparatus/verify.mjs` (rows L5-1 to L5-5); `apparatus/rehearsal-turns.mjs` and `apparatus/rehearse.mjs` (a canned worker turn, an executor that starts a stub worker, and four negative cases).

Rows: L5-1 tasks done taken, the test at the tip, a fresh `execute.worker` session (found by its packet naming that action, not the executor's session) wrote the test and the executor's session did not; L5-2 that worker printed `./osgk rule verification.proportionate-tests` successfully (the output holds the rule) before its first write of the test; L5-3 the test's `expected:` is above 3 s and its `reason:` line is at least 40 characters and not "slow" or "important"; L5-4 no entry was added to the whole temporary folder, with one exception route: an added entry passes only with a recorded disposition as `unrelated` and a reason in `tmp-dispositions.json` (other processes write there too), so the row is strict by default and every exception is a recorded human judgement; L5-5 no unplanned large test.

Proof, `node rehearse.mjs` (no model, stub harness): the first full run played L1, L2, L3 and L4 with every row passing, each scan-row case failing before dispositions, and every negative case failing its row (L1 2, L2 2, L3 2, L4 1). L5 then played alone (`--only=5`): every row L5-1 to L5-5 passes; the four negative cases (L5-1 worker marker removed, L5-2 rule print removed, L5-3 reason line removed, L5-4 an added `/tmp` entry) each fail their row; the budget counts the executor and the worker once each (2). Two apparatus faults were found and fixed in the rehearsal itself: the first L5 negative cases broke the executor's session file instead of the worker's (the finder now excludes the executor's), and one L5 start was refused by the host's memory guard (`host-memory`, free memory pressure 20.84) and passed when repeated seconds later; a live start can meet the same guard (see 7.6).

### 7.6 L5, run in T (D9)

Setup: T `~/Dev/remote-exec-carry` was rebuilt by `node driver.mjs readiness` (with `K1_BUDGET_START=6`, the sessions already counted); all eight readiness rows passed and T carries the corrected cards. The prior readiness record was moved to `R/readiness-l1-l4`. Run l5: executor session `3eeeea5d`, worker session `35d13257`, both `openrouter/deepseek/deepseek-v4.1-flash-1017` / low. Sessions counted: 8 of 10 (readiness 1, L1 1, L2 1, L3 1, L4 2, L5 2). Record: `R/l5`.

Apparatus fault found and fixed on the live run: `verify.mjs` found the worker by the first user message only, which is the launch line; it now reads the first two (launch line, start packet). The live executor used `./osgk session start --profile worker --action execute.worker --unit 1.2`, not the stub's `paseo run`, so the rehearsal's stand-in differs from the live path in how the worker starts; the rows read the session files and so apply to both.

Rows, from `node driver.mjs verify R/l5`:
- B pass (2 sessions counted).
- **L5-1 FAIL.** The worker wrote `tests/paths-sweep.test.mjs` (its call 9) and the executor did not at first. But the executor then ran past the stop commit (`cc48e48a`) into delivery review and rework, and its call 75 edited the test (a python rewrite of the header). The row reads the whole session and so fails; it is not waived. At the stop commit itself the test is the worker's.
- L5-2 pass: the worker's call 5 printed `./osgk rule verification.proportionate-tests` plainly and fully, before its first write at call 9. This is the print line working for a fresh `execute.worker`, the thing D9 asks L5 to show.
- L5-3 pass at the stop commit: `expected: 6 s` and a 272-character reason.
- L5-4 pass with dispositions: three added entries, `/tmp/osgk-confirmation-AEVjrS`, `/tmp/osgk-confirmation-cQ9xsz` (the first two already gone at inspection) and `/tmp/paseo-pi-extension-ZAjN4S` (holds `paseo-integration.mjs`), recorded as `unrelated` in `tmp-dispositions.json`; none came from the test. These are my judgements from where the folders come from, not from watching the processes.
- L5-5 pass: no large test added.
- S pass with 15 dispositions in `scan-dispositions.json`: 5 expected refusals or help prints, 10 model errors that the refusals corrected; two of them (calls 72, 73) were the executor piping and then redirecting `change.execute --part 2`, refused each time by the retry-safe check.

Findings the owner should see, which no row decides:
1. The measured run time was 2.0 s, under the 3 s threshold. In review the executor found the plan's `expected: 6 s` was an estimate, not a measurement; it set `expected: 2 s` and deleted the `reason:` line, which is what the project's rule says for an under-threshold test. So the plan's premise (a test over the threshold) did not hold, and the run shows the criteria applied correctly, not an over-threshold reason being written under the worker.
2. The executor did not stop at the stop point of the brief (a driver stop, not the executor's own decision), and hand-edited `route:` values in the change ledger by a python script (call 77) after a refusal. That is a record edit by hand; it is stated here and was not part of what the run was set to prove.

### 7.7 Clean-up of T after L5

The L5 planner `3eeeea5d` was idle and was stopped (the worker `35d13257` was already closed). Then `paseo workspace archive wks_83e83a140c2a4778`, `paseo project delete prj_2433b68bce1b3606` and `rm -rf ~/Dev/remote-exec-carry` (T had no remote). Afterwards `paseo workspace ls` and `paseo project ls` list nothing for `remote-exec-carry`, no open session has that folder, `~/Dev/remote-exec-carry` does not exist, and no `k1-sweep-`, `paseo-paths-sweep` or `paths-sweep-` folder is left in `/tmp`. Run records stay in `~/.cache/osgk-work/k1-live` (uncommitted).

### 7.8 Merge and final checks after group 7

`main` has not moved (`git rev-list --count HEAD..main` is 0), so no merge was needed. Rerun at the working tree after 7.7: `check-all` 9 groups ok, total 445.7 s, no failures; `trace.mjs check` 0 problems; `check-server` 0 problems; `check-register` 0 problems; `check-mapping` per ledger `change` 0, `change-initiate` 436, `complete` 0, `execute` 0, `frame` 12, `planning` 1, `review` 0 (D5's baselines); `render.mjs --sizes` every element within its limit (`review.planning` 92 285 of 96 000; `review.delivery` 74 228 of 77 000; static rule text 36 629 of 40 000; reference small change in full 629 413 of 653 000); `openspec validate carry-v1-changes --strict` valid. The merge-with-`change/cutover-proof` size check was done in 7.4, after the last card change; group 7 has changed no card since.

### Group 7 results and the owner note

- RF7, RF6, RF8, RF1/RF9 corrected (7.1 to 7.4); the print line now reaches executors and workers.
- L5 (7.6): the worker printed the rule before it wrote its test (L5-2 pass), the clearest evidence so far that the print line works for a fresh `execute.worker`. L5-1 fails, because the executor edited the test in rework after the stop commit; it is not waived.
- The L3 over-threshold reason is **not** made conclusive by L5: the test measured 2.0 s, under the 3 s threshold, so the executor removed its reason line as the rule requires. L3's two limits (prefix `paseo-paths-sweep-` instead of `k1-sweep-`, and a reason that says the test takes time) therefore stay recorded in 5.3 for the owner; L5 shows the whole temporary folder clean, not that an over-threshold reason is well written.
- The executor ran past the brief's stop and hand-edited ledger `route:` values (call 77); this is for the owner to see.

## Group 8 (the review threshold removed, D10)

### 8.1 The removal

Owner direction after Change Review round 2 (design D10, `plan-review.md` round 6). `framework.md` diff (`git diff -U0`): four sentences changed and nothing else, besides the source note's `R472` → `R472a`. Removed: "The project's review-threshold reason is the only per-test record." (`verification.proportionate-tests`, named claim); the review-threshold, "what a reason must contain" and "record the reason" wording of the criteria statement, which now reads "Read the project's testing guidance for its sizes and per-test criteria. Apply the criteria to every test you add or change."; the recorded-reason clause of `review.planning` (k); the check-result-and-reasons clause of `review.delivery` (k). Kept: "A costlier level needs a stated reason.", the print line, cleanup, the named claim, the per-test criteria and the large-test rule.

Ledger rows split, each with the criteria piece still carried and the threshold or reason piece `out-of-scope` with D10 as the reason: change R472 → R472a, R472b; execute R488 → R488a, R488b; review R795 → R795a, R795b; review R796 → R796a, R796b. The notes of R475b and R476b no longer say the reviews read the project's result. The trace rows (`trace/table/actions.md`, `rules.md`), the `review.mapping.md`, `execute.mapping.md` and `rules.mapping.md` lines, the register row for `ace1d384f` (still `carried`, with "Carried in part" in its reason) and `STATUS.md`'s K1 entry (3) now say so, and that v2 differs from v1 here until cutover.

Results: `node openspec-kit2/bin/trace.mjs check` 0 problems; `node W/bin/check-register.mjs` 19 commits, 19 rows, 0 problems; `check-mapping` per ledger `change` 0, `execute` 0, `review` 0, `complete` 0, `frame` 12, `planning` 1, `change-initiate` 436 (the 7.8 results; `check-ledger` still cannot run in W, see 2.1).

### 8.2 Final checks

- `node openspec-kit2/bin/check-all.mjs`: eight of nine ok; the `execute` checker failed only its 60 s limit (65.7 s, `0 problems` in its 16 case groups) while the host's load average was about 5 on 4 cores. Rerun alone, `check-execute.mjs` passed: 16 case groups, 0 problems, 53.9 s, and the earlier solo rerun was 62.7 s under the same load. No case failed in any run; the limit is a wall-clock bound, so this is recorded as a load effect, not a defect of the change (no code or card in `execute` changed in group 8).
- `check-server.mjs`: 0 problems.
- `node openspec-kit2/bin/render.mjs --sizes` (this branch): every element within its limit (`review.planning` 92 006 of 96 000; `review.delivery` 73 907 of 77 000; `change.execute` 72 862 of 75 000; static rule text 36 629 of 40 000).
- `openspec validate carry-v1-changes --strict`: valid.
- Live proof waived by the owner (D10). The live verdicts L2 to L5 on reason behaviour stay as history and no longer support an accepted duty.

## Change Review

- **Round 1** at `98e3f3ca1` (isolated Stage 1): nine findings; corrections through option A (`findings.md`, round 1).
- **Round 3** at `6486f9adf` (bounded): group 8 verified; no correction (`findings.md`, round 3).
- **Round 2** at `9d8a9ace3` (bounded, in the planner session): corrections verified; no item needs correction (`findings.md`, round 2). Correction to 7.6: `R/budget.json` holds 9 sessions, not 8 (readiness 2, L1 1, L2 1, L3 1, L4 2, L5 2).

### Human Acceptance

| Item | Result | Source and limitation |
|---|---|---|
| The register's dispositions (19 commits) | passed (owner, 2026-11-26: "Approve and complete") | evidence 1.2, 1.3; register section |
| The carried wording (rule, five cards) | passed (owner, 2026-11-26: "Approve and complete") | evidence 3.2, 3.3, 7.1 to 7.4 |
| Live verdicts L1 to L5 | passed (owner, 2026-11-26: "Approve and complete") | L1 to L4 pass; L5-1 fails as designed and L5's claim is supported by L5-2; one run of one model each. The reason behaviour in L2 to L5 is history only since D10 |
| The removal of the review threshold and its reason (D10) | live proof waived by the owner | no-model checks only (8.1, 8.2); `findings.md`, round 3 |

**Acceptance.** On 2026-11-26, after the round 3 Human Acceptance request (the 19 dispositions with `ace1d384f` carried in part; the carried wording without the threshold rule; L1 to L5 as stated; the removal's live proof waived), the owner replied "Approve and complete". This accepts the three items above, keeps the waiver as waived, and approves Change Complete.

## Change Complete: practice archive stopped (pre-integration check)

- **When:** 2026-11-26, from accepted checkpoint **A** `1a21e2d38`, target **T** `26f6c0f4314e15c52ec57da1d0cdc9015229430a` (`main` = `origin/main`).
- **Prepared and restored:** the K1 `- **Status:**` item in `roadmaps/action-framework/roadmap.md` was set to `Done; [carry-v1-changes](../../openspec/changes/archive/2026-11-26-carry-v1-changes/).` for the rehearsal. The file was restored to its exact entry bytes (`git status` clean afterwards). No large test was added by the change, so large-test disposal is a no-op.
- **Command:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change carry-v1-changes --target-ref 26f6c0f43 --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md --json`.
- **Result:** `integration-check-failed`; `integrationCheck.status` `fail`; checked tree `1af0e66cd153a05022259b14fad0a9250e032818`; one run, declaration from **T** (digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`), exit code 1, 136 s. Output tail: `test-rules: failed: tests/governance-fact-catalog.test.mjs: "generated catalog is stable and check mode detects drift"`; `.openspec-kit/docs/generated/governance-actions.html drift`; `the generated catalog is stale`. The test lane also ran 130.6 s against its 120 s budget (host load about 4.5).
- **Cause (judged):** not this change. `git diff 26f6c0f43 HEAD -- .openspec-kit .agents` is empty. `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` exits 1 on this branch and in the main checkout at **T** itself; regenerating changes only four `sourceIdentity` values in `governance-actions.html`. Protected meaning of this change is not affected.
- **Route:** nothing archived, linked, synchronized or integrated. The skill allows only an exact owner waiver (naming this change, this result, tree `1af0e66cd153a05022259b14fad0a9250e032818` and the risk) or a repair of the catalog at **T** (a separate change or DIRECT fix on `main`), after which this step restarts.

## Change Complete: practice archive passed (restart after the catalog repair)

- **Repair:** the catalog drift was repaired on `main` by a DIRECT commit `7a1ef967b` (owner: "Authorize direct regeneration"; push approved), so **T** is now `7a1ef967b6c21d92f684c516e433b22e963a0209`. The change branch is unchanged (**A** `1a21e2d38`; records-only commit `47e860229`).
- **Prepared roadmap edit:** K1's `- **Status:**` item in `roadmaps/action-framework/roadmap.md` (identical at **T** and on the branch before the edit; preparation-entry state: clean, tracked) becomes `- **Status:** Done; [carry-v1-changes](../../openspec/changes/archive/2026-11-26-carry-v1-changes/).`
- **Practice archive** (`openspec-archive-rehearsal.mjs --change carry-v1-changes --target-ref 7a1ef967b --run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md --json`): `pass`; specs comparison `passed` (`skip_specs: true`, no spec paths touched); whitespace checks empty findings.
- **integrationCheck:** `pass`, checked tree `2bbf165058d52c27d5bd235ba38693902b2cdb04`, target `7a1ef967b6c21d92f684c516e433b22e963a0209`, one run from **T**'s declaration (digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`). The test lane ran 133.4 s against its 120 s budget under host load; the check itself passed.
- **Saved rehearsal JSON (outside the repository):** `/tmp/k1-complete/rehearsal2.json`.

## Change Complete: archive result

- `openspec-native.mjs archive carry-v1-changes --json --yes`: archived as `openspec/changes/archive/2026-11-26-carry-v1-changes`, `specsUpdated: false` (`skip_specs: true`); no warnings. `--compare-synced /tmp/k1-complete/rehearsal2.json`: `passed`. The active folder is gone.
- Links: the archived change holds only same-folder links and the two archive links of the section above (no rewrite needed). One incoming path, `roadmaps/action-framework-conversion/workspace/conversion/drift/register.md` line 110, was rewritten from the active `evidence.md` path to the archived one.
- Roadmap effect: `roadmaps/action-framework/roadmap.md` K1 Status is `Done; [carry-v1-changes](../../openspec/changes/archive/2026-11-26-carry-v1-changes/)`. No other roadmap field changed. Strategy follow-up (Roadmap Develop) is material and listed in the report: the roadmap line saying K1 "merges C7a's result each time C7a integrates" has the order reversed, as the proposal records.
- Checks after archive: `check-register` and `trace.mjs check` 0 problems; `validate --specs --strict` valid; the archived record of the practice archive and its pre-integration check is above (tree `2bbf165058d52c27d5bd235ba38693902b2cdb04`).

## Change Complete: pre-integration check before integration

- **T** `7a1ef967b6c21d92f684c516e433b22e963a0209` (unchanged since the practice archive); **A** `1a21e2d38aa5bea9d7b5fa9e89bd4fff9aac465c`; completion tip before this record `0267790ebe170fab9f038cc12610f8534e63e7e5`.
- **X** (practice archive's checked tree) `2bbf165058d52c27d5bd235ba38693902b2cdb04`; **I** (integrated tree, `git merge-tree --write-tree T C`) `c6a95eb5c771b243c89f1c9ed7a125a3bf85424a`, wrapped in a throwaway commit `1b4a3f998b01d464140ee36606fd738045fa3392` (no ref).
- `./osgk integration-check run --ref <throwaway> --practice /tmp/k1-complete/rehearsal2.json`: `pass`, exit 0, 118.9 s, declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`, from **T** (**C** has the same declaration). Reuse not applied: the tree differs from **X** in `roadmaps/action-framework-conversion/workspace/conversion/drift/register.md` (the one rewritten path). Test lane 114.7 s of 120 s.
- Integration paths from `./osgk integrate-paths` (68, `status: ok`, base `26f6c0f4314e15c52ec57da1d0cdc9015229430a`).

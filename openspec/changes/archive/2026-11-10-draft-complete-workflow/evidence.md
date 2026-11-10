# Evidence: draft-complete-workflow

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder. Execute orchestrator session:
Pi, `claude-bridge/claude-opus-5-5`, medium, started from `c325ef5c`.

## 1. Start state

### 1.1 Models and worktree

- `paseo provider models pi` lists both D1 slugs:
  `claude-bridge/claude-opus-5-5` (Claude Opus 5.5 1M) and
  `claude-bridge/claude-fable-5-2` (Claude Fable 5.2 1M).
- Worktree clean (`git status --porcelain` empty) on
  `change/draft-complete-workflow` at `c325ef5c`. The plan is unchanged
  since `84f5fd44`; only `plan-review.md` gained the round 2 and approval
  records. The five task-file blobs equal those recorded in
  `plan-review.md`.

### 1.2 Base counts

Outputs: `evidence/base/` (one file per ledger and mode, plus
`check-framework.txt` and `check-server.txt`). Result: **equal to design
D6.**

| Ledger | Normal | Strict |
| --- | --- | --- |
| planning | 7 problems, 3 warnings (exit 1) | 7 problems, 3 warnings (exit 1) |
| frame | 16 problems, 42 warnings (exit 1) | 16 problems, 42 warnings (exit 1) |
| change | 0 problems, 32 warnings | 0 problems, 32 warnings |
| review | 0 problems, 9 warnings | 0 problems, 9 warnings |
| execute | 0 problems, 0 warnings | 0 problems, 0 warnings |

- K: `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0.
  `check-framework.mjs` exits 0 with 41 `ok` lines. `check-server.mjs`
  reports 0 problems: `/api/data` 13 actions, `/api/drafts` 6 actions, 0
  problems each. No server was left listening afterwards.

### 1.3 Task approval

- **Work-launch task text approved verbatim before launch: passed.** The
  source is `plan-review.md`, "Execution approval". The owner's words were
  "approve." (2026-11-10), given in reply to the stable return at
  `84f5fd44`. That yes approves execution and the five task files at
  `84f5fd44` verbatim, with the D1 pairs: `s1-converter.md` (blob
  `5b798ab75851`), `s2-distiller.md` (`6e49b5b10806`), `s3-audit.md`
  (`14beb909def6`), `r1-audit-remediation.md` (`535eeac01a70`) and
  `r2-owner-answers.md` (`b4858acd9264`). The blobs were re-read at
  `c325ef5c` and are equal.
- **Separate ask before each launch: waived, not passed.** Owner's words:
  "If I pre-approve it in the plan, I shouldn't have to approve it again."

## 2. S1: converter (passes 0, 1 and 2a)

### 2.1 Launch record

- **Before (D2 step 1):** orchestrator records committed as `255b6185`
  (`draft-complete-workflow: orchestrator records before S1`). Worktree
  clean on `change/draft-complete-workflow`; B = `255b6185`. Start-state
  checkers: planning 7/7, frame 16/16, change 0/0, review 0/0, execute
  0/0 (problems, normal/strict), equal to D6.
- **Command** (one call, Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work --task-file openspec/changes/draft-complete-workflow/sittings/s1-converter.md --model claude-bridge/claude-opus-5-5 --thinking medium --task-source owner --approval "approve. (owner, 2026-11-10, execution of draft-complete-workflow at 84f5fd44), approving the task files at 84f5fd44; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again."
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`classification: started`), session
  `fe8a42ef-2333-41d8-9142-f1ce20dbc9a2` ("Work #1 [29b9aa1a]"), workspace
  `wks_964b0e4538a16bd3`; requested `pi`,
  `claude-bridge/claude-opus-5-5`, `medium` (selection `owner-named`).
- **Observed** (`paseo inspect`, first call): provider `pi`, model
  `claude-bridge/claude-opus-5-5`, thinking `medium`, cwd this worktree.
  Equal to D1.

### 2.2 Wait and check

- **Wait calls: 1.** `paseo wait fe8a42ef-… --timeout 3300 --json`
  returned `idle`, with nothing run between launch and wait.
- **Commits after B** (`255b6185..984a39a6`):
  - `00c77f5c` S1 pass 0, complete source set and skeleton;
  - `1bbc153c`, `e11fa1a7`, `e2f9569f`, `acd4f319`, `d175b3bc`,
    `6fb5374d`: S1 pass 1-2a, one per source file, in `sources.txt` order
    (skill, `change-completion`, `default-branch-integration`,
    `live-behaviour-checks`, `operations-and-handoffs.md`,
    `agent-action-runtime`);
  - `88a52cc9` S1 done, passes 0-2a;
  - `984a39a6` S1 handoff note, review row lists corrected.

  **Note:** the task names `S1 done` as the closing commit. S1 added one
  more commit after it, which changes two lines of its own handoff note
  in `conversion/complete/progress.md`, a permitted path. Every named
  commit is present, and the extra commit is inside S1's permission. I
  read this as passing D2 step 5's intent (the sitting finished; it did
  not stop part way) and record it here rather than treat it as a
  failure.
- **Files:** `W/conversion/complete/sources.txt`, `ledger.md`,
  `progress.md` (pass rows and the handoff note "S1 → S2", line 35) and
  `catalogue-additions.md`. `sources.txt` holds the four whole files,
  eleven `operations-and-handoffs.md` sections and the
  `agent-action-runtime` requirement "Local archive restrictions preserve
  independent receiving admission" (D3: added, with its entry comment).
- **Paths:** `git diff --name-only 255b6185 HEAD` lists only
  `W/STATUS.md`, `W/conversion/complete/{catalogue-additions.md,
  ledger.md, progress.md, sources.txt}` and
  `W/conversion/drift/register.md`. The register diff changes only the
  three D3 entries, each by one appended "Note (A1c pass 0, …)". The
  STATUS diff changes only the checkpoint line, the complete row and the
  next step.
- **Counts** (outputs in `evidence/s1/`):

  | Ledger | Normal | Strict |
  | --- | --- | --- |
  | complete | 0 problems, 0 warnings | 92 problems (85 `review:` rows and 7 `step:*`, for S2) |
  | planning | 7 problems, 3 warnings | 7, 3 |
  | frame | 16 problems, 42 warnings | 16, 42 |
  | change | 0 problems, 33 warnings (32 at base) | 0, 33 |
  | review | 0 problems, 31 warnings (9 at base) | 0, 31 |
  | execute | 0 problems, 0 warnings | 0, 0 |

  Problem counts equal D6. The added change and review warnings come from
  the new complete ledger's cross-ledger citations (S1's reply names
  them). They are warnings, not problems, and S2's pass 3 is due to
  cite the held rows.
- **K:** `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0;
  `check-framework.mjs` exit 0, 41 `ok`; `check-server.mjs` 0 problems,
  `/api/drafts` 6 actions.
- **Second inspect:** idle, `claude-bridge/claude-opus-5-5`, `medium`.
- **Archive (D2 step 6):** `paseo ls --json` showed the session `idle`.
  `paseo archive fe8a42ef-2333-41d8-9142-f1ce20dbc9a2 --json` returned
  `status: archived`, `archivedAt: 2026-11-10T16:54:30.621Z`.
  `paseo ls --all -g --json` lists it with `status: closed`, and a third
  `paseo inspect` after the archive shows `Archived: true`.
  `paseo ls --all --json` without `-g` returned a capped list of 26
  agents that did not include it. Later confirmations use `-g`.

## 3. S2: distiller (passes 2b, 3, 4a and 4b)

### 3.1 Launch record

- **Before (D2 step 1):** orchestrator records committed as `d05086a5`
  (`draft-complete-workflow: orchestrator records after S1`). Worktree
  clean; B = `d05086a5`. Start-state checkers: complete 0 (strict 92),
  planning 7/7, frame 16/16, change 0/0, review 0/0, execute 0/0.
- **Command** (one call, Bash time limit 700 s): as 2.1, with
  `--task-file openspec/changes/draft-complete-workflow/sittings/s2-distiller.md --model claude-bridge/claude-fable-5-2 --thinking medium`
  and the same `--task-source owner --approval "…"`.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `4c6ee9dc-5c13-4fc7-9d98-27f849a9aa8a`;
  requested `pi`, `claude-bridge/claude-fable-5-2`, `medium`.
- **Observed** (first inspect): `pi`, `claude-bridge/claude-fable-5-2`,
  `medium`, cwd this worktree. Equal to D1.

### 3.2 Wait and check: listed checks pass; escalated for a permission breach

- **Wait calls: 1**, returned `idle`.
- **Commits after B:** `0209b9ca` S2 pass 2b, `13cf181a` S2 pass 3,
  `ead9c2fa` S2 pass 4a, `05f3f0ff` S2 pass 4b, `25433cc2` S2 done,
  passes 2b-4b, in that order, with `25433cc2` the last. Worktree clean.
- **Paths:** `git diff --name-only d05086a5 HEAD` lists `W/STATUS.md`;
  `W/conversion/complete/{catalogue-additions, distillation, for-owner,
  ledger, progress}.md`; the planning, frame, change and execute
  ledgers; `W/drafts/complete.md` and `complete.mapping.md`; new
  templates `change-ledger/acceptance.md` and `completion.md`; new
  examples `examples/change-ledger/acceptance.md` and `completion.md`;
  and the changed A1b-drafted examples `examples/change-ledger-run.md`
  and `examples/timeline.md`. All are within S2's permission (drafted
  examples that change to match the drafted templates).
- **Held rows:** a row-by-row comparison of the five ledgers (script
  outside the repository; base `d05086a5` and `d359e0e3` give the same
  result) finds 16 changed rows, all among the 53, with Row, Source,
  Statement and Destination unchanged and only the Note changed: planning
  R565b; frame R1481, R1611, R1672, R1711, R1712; change R436, R438,
  R442, R444, R446; execute R247, R249, R253, R255, R257. Review is
  unchanged. No non-row line changed.
- **STATUS:** only the complete row and the next step changed.
- **Counts** (outputs in `evidence/s2/`):

  | Ledger | Normal | Strict |
  | --- | --- | --- |
  | complete | 0 problems, 0 warnings | 0, 0 |
  | planning | 7 problems, 3 warnings | 7, 3 |
  | frame | 16 problems, 42 warnings | 16, 42 |
  | change | 0 problems, 33 warnings (D6: 32) | 0, 33 |
  | review | 0 problems, 25 warnings (D6: 9) | 0, 25 |
  | execute | 0 problems, 0 warnings | 0, 0 |

  Problem counts equal D6. S2 named the changed warnings in its reply and
  handoff note: change +1 (complete R243a → `change.write › write-plan`);
  review +16 (14 complete rows to `review.dispose › correction-reach`,
  R9a and R160a to `review.delivery › outcome-evidenced`).
- **Cross-check:** recorded in `progress.md` (line 74): 7 points, 4 fixed
  in the complete drafts, 3 held items.
- **K** (run by the orchestrator): `git diff --quiet d359e0e3 --
  openspec-kit2/` exits 0; `check-framework.mjs` exit 0, 41 `ok`;
  `check-server.mjs` 0 problems, `/api/drafts` **7 actions**, 0 problems.
- **Second inspect:** idle, `claude-bridge/claude-fable-5-2`, `medium`,
  not archived.

#### Escalation E1: S2 ran `check-server.mjs` (permission; safety escalation)

- **Blocker.** S2's `progress.md` (line 72) records that S2 ran
  `node openspec-kit2/bin/check-server.mjs`. S2's approved task says
  "Never launch, message or stop another agent, start a server, push or
  publish." The effect envelope's "Local loopback server" row limits
  `check-server.mjs`, which starts `framework-server.mjs` on loopback, to
  "the orchestrator only, never by a sitting". D5 says sittings never
  start services and the orchestrator runs `check-server.mjs`. S2 judged
  that the check "binds a local port for its own requests and exits; no
  service was started or left running".
- **Observed effect.** Afterwards nothing of S2's was listening. The only
  `framework-server.mjs` process is the owner's systemd user service on
  `100.81.11.57:8765`, which started on 2026-10-28 from
  `~/Dev/openspec-governance-kit/openspec-kit2`. No file outside S2's
  permission changed, and the result S2 reports equals the orchestrator's
  own run.
- **Corrections attempted:** none. The Execute skill gives a permission
  failure no retry.
- **Affected work, stopped:** 3.2 (S2 not ticked and **not archived**:
  D2 step 6 archives only a sitting that passed, and D5 leaves a failed
  sitting as it is), and every later sitting (S3, R1, R2), which depends
  on S2.
- **Unaffected:** every D2 step 5 check listed for S2 passes, as above.
- **Best explanation.** S2's task section "Checker" does not name
  `check-server.mjs`. S2 appears to have read "start a server" as "leave
  a service running" and ran the K front-end check for completeness. The
  breach was transient, read-only and on loopback.
- **Options:**
  1. Decide it is not a safety issue: S2 passes step 5 with the breach
     recorded as a deviation. A new Execute session archives S2 and
     continues at task 4.1 (S3). The task files stay as approved.
  2. Treat it as a failed sitting: S2's work stays committed, and the
     owner decides on a relaunch or a correction (D5).
  3. Option 1, plus a Change Update that makes the "no server" limit
     explicit in the remaining task files (`s3-audit.md`,
     `r1-audit-remediation.md`, `r2-owner-answers.md`), which needs the
     owner's re-approval of those files.
- **Recommendation:** option 1. The effect was momentary, read-only and
  loopback-only, left nothing running, and changed nothing outside the
  sitting's paths. Every content check passes. Option 3's file edits
  would cost an owner re-approval for a risk the orchestrator's
  after-sitting check already detects.

#### E1 disposition and archive (resumed session)

- **Disposition:** Plan Review accepted option 1 (`plan-review.md`,
  "Escalation E1 from Change Execute", Stage 2 row E1; stable at
  `d4e71e80`). E1 is not a safety issue. **D2 step 5: passed, with
  deviation E1 recorded** (S2 ran `check-server.mjs` on loopback against
  its task text; nothing left running, nothing changed). W1 corrected
  task 7.7 (whitespace normalization by the orchestrator).
- **Resumed by** a new Execute session (Pi, `claude-bridge/claude-opus-5-5`,
  medium) at `d4e71e80`; the previous executor `614b4ab8-…` was closed
  through `close-source` (`status: closed`, `source-closed`).
- **Archive (D2 step 6):** `paseo ls --all -g --json` showed
  `4c6ee9dc-5c13-4fc7-9d98-27f849a9aa8a` `idle`. `paseo archive
  4c6ee9dc-5c13-4fc7-9d98-27f849a9aa8a --json` returned `status:
  archived`, `archivedAt: 2026-11-10T17:32:25.241Z`. `paseo ls --all -g
  --json` then lists it with `status: closed`.

#### Whitespace note for task 7.7

At checkpoint `8f4a2794`, `git diff --check <merge-base> HEAD` passes on
this change folder's paths. Over the whole delivery it reports one
finding in a sitting's file:
`W/conversion/complete/catalogue-additions.md:18: new blank line at EOF`
(last touched by S2 pass 3, `13cf181a`). The orchestrator wrote no part of
it and has not edited it. Task 7.7's whitespace check over the whole
delivery will fail until a sitting (R1 or R2) or a governed correction
removes the line.

## 4. S3: audit and owner sheet (passes 5a and 5b)

### 4.1 Launch record

- **Before (D2 step 1):** orchestrator records committed as `a26b2f41`
  (`draft-complete-workflow: orchestrator records before S3`). Worktree
  clean; B = `a26b2f41`. The task file's blob at B equals the approved
  one (`14beb909def6`). Start-state checkers: complete 0/0 (normal and
  strict), planning 7/7, frame 16/16, change 0/0, review 0/0, execute 0/0
  (problems).
- **Command** (one call, Bash time limit 700 s): as 2.1, with
  `--task-file openspec/changes/draft-complete-workflow/sittings/s3-audit.md --model claude-bridge/claude-opus-5-5 --thinking high`
  and the same `--task-source owner --approval "…"`. A new session.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `bfcb749c-d73d-4dfa-948c-171d6c6b4789`
  ("Work #1 [e8615c9b]"), workspace `wks_964b0e4538a16bd3`; requested
  `pi`, `claude-bridge/claude-opus-5-5`, `high` (selection `owner-named`).
- **Observed** (first inspect): `pi`, `claude-bridge/claude-opus-5-5`,
  `high`, cwd this worktree. Equal to D1.

### 4.2 Wait and check: passed

- **Wait calls: 1.** `paseo wait bfcb749c-… --timeout 3300 --json`
  returned `idle`, with nothing run between launch and wait.
- **Commits after B:** one, `8f292ff9` S3 audit and owner sheet. Worktree
  clean.
- **Paths:** `git diff --name-only a26b2f41 HEAD` lists only
  `W/STATUS.md` and `W/conversion/complete/{audit, for-owner,
  progress}.md`. The STATUS diff has two hunks: the complete row and the
  next step.
- **`audit.md`:** parts 1 to 10 and a remediation list labelled by weight
  and kind. The replay (part 9) covers D7's five points: the acceptance
  stop and the realized question, the completion guards, the Done status
  edit, the practice archive and the pre-integration check on the
  integrated tree, and the archive, integration, publication and
  retained workspace. It treats the cost record as the plan's duty, not a
  finding. Findings: AF-1 to AF-7, 3 material (AF-1, AF-2, AF-3), 4
  minor; AF-2 needs the owner (Q8).
- **`for-owner.md`:** **Questions for the owner** (Q1 to Q8) and an empty
  **Owner answers** heading at the end.
- **Handoff note:** `progress.md`, "S3 → remediation".
- **Server (recurrence check for E1):** nothing S3 added mentions
  `check-server.mjs` or a server, and after S3 the only
  `framework-server.mjs` process is the owner's service (pid 4167626).
  No recurrence.
- **Counts** (outputs in `evidence/s3/`): unchanged from the start state.

  | Ledger | Normal | Strict |
  | --- | --- | --- |
  | complete | 0 problems, 0 warnings | 0, 0 |
  | planning | 7 problems, 3 warnings | 7, 3 |
  | frame | 16 problems, 42 warnings | 16, 42 |
  | change | 0 problems, 33 warnings | 0, 33 |
  | review | 0 problems, 25 warnings | 0, 25 |
  | execute | 0 problems, 0 warnings | 0, 0 |

- **K** (run by the orchestrator): `git diff --quiet d359e0e3 --
  openspec-kit2/` exits 0; `check-framework.mjs` exit 0, 41 `ok`;
  `check-server.mjs` 0 problems, `/api/drafts` 7 actions. No server of
  the check was left running.
- **Second inspect:** idle, `claude-bridge/claude-opus-5-5`, `high`.
- **Archive (D2 step 6):** `paseo ls --all -g --json` showed
  `bfcb749c-…` `idle`. `paseo archive
  bfcb749c-d73d-4dfa-948c-171d6c6b4789 --json` returned `status:
  archived`, `archivedAt: 2026-11-10T18:03:23.943Z`; `paseo ls --all -g
  --json` then lists it with `status: closed`.

## 5. R1: remediation of the audit's material findings

The audit lists 3 material findings (AF-1, AF-2, AF-3), so R1 ran.

### 5.1 Launch, wait and check: passed

- **Before (D2 step 1):** orchestrator records committed as `167a7c5c`
  (`draft-complete-workflow: orchestrator records after S3`). Worktree
  clean; B = `167a7c5c`. The task file's blob equals the approved one
  (`535eeac01a70`). Start-state checkers: complete 0/0, planning 7/7,
  frame 16/16, change 0/0, review 0/0, execute 0/0 (problems).
- **Command** (one call, Bash time limit 700 s): as 2.1, with
  `--task-file openspec/changes/draft-complete-workflow/sittings/r1-audit-remediation.md --model claude-bridge/claude-fable-5-2 --thinking medium`
  and the same `--task-source owner --approval "…"`.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `06f7ed90-e63f-4086-a3ca-5fc745a35370`
  ("Work #1 [2653dee0]"); requested `pi`, `claude-bridge/claude-fable-5-2`,
  `medium`.
- **Observed** (first inspect): `pi`, `claude-bridge/claude-fable-5-2`,
  `medium`, cwd this worktree. Equal to D1.
- **Wait calls: 1**, returned `idle`.
- **Commits after B:** `1ba5c83b` R1 AF-1, `3f964ecb` R1 AF-3,
  `55ea50ba` R1 AF-4, `82e24bd3` R1 AF-5, `5e5f71ad` R1 AF-6, `7a76262f`
  R1 done. Worktree clean.
- **Paths:** `git diff --name-only 167a7c5c HEAD` lists `W/STATUS.md`
  (two hunks: the complete row and the next step),
  `W/conversion/complete/{audit, distillation, for-owner, ledger,
  progress}.md` and `W/drafts/complete.md` and `complete.mapping.md`. All
  are within R1's permission. No other ledger and no template changed.
  The audit diff only adds lines.
- **Findings:** AF-1 and AF-3 (material) `Remediated:`; AF-4, AF-5 and
  AF-6 (minor, mechanical) `Remediated:`; AF-2 (material) `Left:`, for the
  owner's answer to `for-owner.md` Q8 (raised by S3, with R1's note under
  it); AF-7 (minor) `Left:`, no draft edit due. So every material finding
  is remediated or on **Questions for the owner**.
- **R1's notes beside the fixes** (`progress.md`, "R1 → the owner's
  answers"): two additions marked as agent wording (AF-1's clause for a
  change already archived on its own branch, and held item H-F1), and
  one observation not raised by the audit and not put on the sheet: after
  an owner-only blocker, `review.dispose`'s `resume` may land a commit
  before `admission`, so the tip would not be "a committed blocked-route
  commit of this action" as H-K1 says. It is reported with the owner stop
  (6.1) and left for Change Review.
- **Server (E1 recurrence check):** nothing R1 added mentions a server,
  and the only `framework-server.mjs` process is the owner's service. No
  recurrence.
- **Counts** (outputs in `evidence/r1/`): complete 0 problems, 0
  warnings, normal and strict; planning 7/3, frame 16/42, change 0/33,
  review 0/25, execute 0/0 (problems/warnings), strict the same. Problem
  counts equal D6.
- **K:** `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0;
  `check-framework.mjs` exit 0, 41 `ok`; `check-server.mjs` 0 problems,
  `/api/drafts` 7 actions.
- **Second inspect:** idle, `claude-bridge/claude-fable-5-2`, `medium`.
- **Archive (D2 step 6):** `paseo ls --all -g --json` showed `06f7ed90-…`
  `idle`. `paseo archive 06f7ed90-e63f-4086-a3ca-5fc745a35370 --json`
  returned `status: archived`, `archivedAt: 2026-11-10T18:10:16.257Z`;
  `paseo ls --all -g --json` then lists it with `status: closed`.

## 6. Owner answers

### 6.1 Owner stop (D5): answered

- `W/conversion/complete/for-owner.md`, **Questions for the owner**,
  held Q1 to Q8 after R1. The orchestrator stopped and presented them with
  their recommendations, then explained each in plain language at the
  owner's request.
- The owner answered all eight: Q1 ok, Q2 agree, Q3 ok, Q5 ok, Q6 ok, with
  "i identify it as a helper candidate when we get to that roadmap item",
  Q7 yes, Q8 ok. On Q4 ("i dont know what m5 is") the orchestrator
  explained M5 and offered (a) drop "M5" now (recommended), (b) keep it
  until A4b, or (c) drop the whole parenthesis; the owner answered
  "approve.", that is, (a). No question was deferred.
- The answers were appended verbatim under **Owner answers** and committed
  as `7a5e465e` (`draft-complete-workflow: owner answers`).
- R1's H-K1 observation (§5.1) was reported with the stop. The owner did
  not ask to settle it now, so it stays for Change Review.

### 6.2 R2: launch, wait and check: passed

R2 was needed: Q8 needs a draft edit (AF-2), and Q4's answer (a) drops
"M5" from an owner sentence. Q1, Q2, Q3, Q5 and Q7 accept recommendations
the drafts already carry; Q6 adds the owner's helper-candidate note.

- **Before (D2 step 1):** orchestrator records committed as `d33598de`
  (`draft-complete-workflow: orchestrator records before R2`). Worktree
  clean; B = `d33598de`. The task file's blob equals the approved one
  (`b4858acd9264`). Start-state checkers: complete 0/0, planning 7/7,
  frame 16/16, change 0/0, review 0/0, execute 0/0 (problems).
- **Command** (one call, Bash time limit 700 s): as 2.1, with
  `--task-file openspec/changes/draft-complete-workflow/sittings/r2-owner-answers.md --model claude-bridge/claude-fable-5-2 --thinking low`
  and the same `--task-source owner --approval "…"`.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `4cc51989-9248-4c6a-8b39-cd5b4a70e993`
  ("Work #1 [4949751a]"); requested `pi`, `claude-bridge/claude-fable-5-2`,
  `low`.
- **Observed** (first inspect): `pi`, `claude-bridge/claude-fable-5-2`,
  `low`, cwd this worktree. Equal to D1.
- **Wait calls: 1**, returned `idle`.
- **Commits after B:** `152ae650` R2 question 1, 2, 3, 5, 7; `b71cf24a` R2
  question 4; `b0ec26e1` R2 question 6; `40e6a509` R2 question 8;
  `2a26c071` R2 done. Worktree clean.
- **Paths:** `W/STATUS.md` (two hunks: the complete row and the next
  step); `W/conversion/complete/{audit, catalogue-additions, distillation,
  for-owner, ledger, progress}.md`; `W/drafts/complete.md`,
  `complete.mapping.md` and `templates/change-ledger/completion.md` (drafted
  by S2); and the change and execute ledgers. All are within R2's
  permission.
- **Held rows:** the row-by-row comparison against B finds 4 changed rows,
  all held (change R438, R444; execute R249, R255), with Row, Source and
  Statement unchanged; no non-row line changed. Against `d359e0e3` the
  total is still 16 changed rows, all held.
- **Q4 wording:** in `drafts/complete.md` the only change to the owner's
  sentence is "(a kit helper, M5)" → "(a kit helper)"; the mapping
  records the drop on the owner's approval of 2026-11-10.
- **Answers:** every question carries an `Applied:` line in
  `for-owner.md`. "Remediation needed first: none"; AF-2 is remediated by
  the Q8 answer, and AF-7 needs no draft edit. Handoff note:
  `progress.md`, "R2 → the owner's read of the drafts".
- **Server (E1 recurrence check):** nothing R2 added mentions a server,
  and the only `framework-server.mjs` process is the owner's service. No
  recurrence.
- **Counts** (outputs in `evidence/r2/`): complete 0 problems, 0
  warnings, normal and strict; planning 7/3, frame 16/42, change 0/33,
  review 0/25, execute 0/0 (problems/warnings), strict the same. Problem
  counts equal D6.
- **K:** `git diff --quiet d359e0e3 -- openspec-kit2/` exits 0;
  `check-framework.mjs` exit 0, 41 `ok`; `check-server.mjs` 0 problems,
  `/api/drafts` 7 actions.
- **Second inspect:** idle, `claude-bridge/claude-fable-5-2`, `low`.
- **Archive (D2 step 6):** `paseo ls --all -g --json` showed `4cc51989-…`
  `idle`. `paseo archive 4cc51989-9248-4c6a-8b39-cd5b4a70e993 --json`
  returned `status: archived`, `archivedAt: 2026-11-10T18:54:50.168Z`;
  `paseo ls --all -g --json` then lists it with `status: closed`.

## 7. Records and verification

### 7.1 HANDOFF marks, STATUS section, Automated Evidence 5: passed

- `W/HANDOFF.md` §c item 32 is marked done with its locators, and item 34
  is marked "A1c part done" with its locators; item 34's helper stays
  C2's.
- `W/STATUS.md` gains "Complete workflow drafted (2026-11, roadmap item
  A1c)": the sittings with models and commits, the owner's answers, the
  counts, the held items and departures.
- **Automated Evidence 5** (each item under "What the drafts must settle"
  has a locator):
  - `owner-acceptance` is the one stop (`W/drafts/complete.md` line 24,
    `Stop: always`; Purpose line 15, "in one stop after independent
    review"), and its Ask carries the realized question for the last item
    of a sequence not dropped (line 29);
  - the question reads the derived statuses only through
    `sequence-status`, stated as a condition (line 25, "Condition: a very
    easy projection …"; "Without the helper the derivation is not
    accepted"; the action is blocked when the helper cannot show them;
    nothing is written to the sequence, lines 25 and 40);
  - success measures that need real use are marked pending
    (`record-completion`, line 40; the entry's `pending` property, line
    130; `W/drafts/templates/change-ledger/completion.md` lines 16 and 34;
    the example's lines 17, 18 and 37);
  - the 53 held rows are cited or absorbed: `W/conversion/complete/distillation.md`
    Part E (line 313) and `W/drafts/complete.mapping.md`, "The 53 rows held
    by the other ledgers" (line 80);
  - the questions pending A1c are settled with locators:
    `W/conversion/complete/for-owner.md`, "Pending review and execute
    questions, and where each is settled" (line 39): the archived-change
    recovery remains (A1; H-E1, H-E2), the archived own-branch admission
    (H-K1, corrected by AF-3), item 7's acceptance pair (H-I1), and KM-11's
    open point (D5, H-D2; Q3);
  - each of the three register entries has its A1c Note
    (`W/conversion/drift/register.md` lines 31, 42 and 43).

  Result: **passed**.

### 7.2 Automated Evidence 8: passed

- **Owner wording** (script outside the repository): every line of K's
  `change.complete` card that carries owner text (the field labels,
  `Context`, `Profile` and the Ref lines aside) is present verbatim in
  `W/drafts/complete.md`. The one apparent miss is `record-completion`,
  whose step number is 4 instead of 2 (departure D1); its text after the
  number equals the card's exactly. The owner's four 2026-10-25 sentences
  from the STATUS decision log are carried word for word, apart from
  "(a kit helper, M5)" → "(a kit helper)", which the owner approved on
  2026-11-10 (Q4, option a). No optional word was made firm or dropped,
  and nothing was added inside an owner sentence. Agent wording beside the
  owner text is marked in `W/drafts/complete.mapping.md`, "Draft agent
  wording beside owner text". The owner's Q6 words are quoted exactly in
  the mapping's O7.
- **Consistency:** S2's cross-check (`progress.md` line 75) found 7
  points: 4 fixed, 3 held. S3's repeat (`audit.md` §6 item 5, §8) found 3
  more, which became AF-2, AF-3 and AF-5; all three are now remediated (R1
  and R2). After R2, the Q8 rule reads the same in `integration-check`
  (line 146), `archive-change`, `record-completion`, H-K3, H-I2 and the
  completion template (line 28): the last check covers everything
  integrated except the change's ledger. No unrecorded contradiction
  remains.
- **`for-owner.md`:** "Remediation needed first: none"; Departures,
  Assumption A1, Tooling and Counts state the post-answer positions, with
  the decided questions marked. The R1 lines under Q8 and A1 are dated
  annotations followed by R2's `Applied:` line, not current positions.
- **Correction to 7.1's STATUS section:** the complete ledger has 534
  rows. The first draft said 535, counting the table's header row; fixed.

### 7.3 Automated Evidence 1 and 2: passed

Outputs: `evidence/final/` (each ledger and mode with its exit code, and
`held-rows-diff.txt`).

| Ledger | Normal | Strict | D6 problems |
| --- | --- | --- | --- |
| complete | 0 problems, 0 warnings (exit 0) | 0, 0 (exit 0) | 0 expected |
| planning | 7 problems, 3 warnings (exit 1) | 7, 3 (exit 1) | 7 |
| frame | 16 problems, 42 warnings (exit 1) | 16, 42 (exit 1) | 16 |
| change | 0 problems, 33 warnings | 0, 33 | 0 |
| review | 0 problems, 25 warnings | 0, 25 | 0 |
| execute | 0 problems, 0 warnings | 0, 0 | 0 |

- **Automated Evidence 1:** complete is at 0 problems in both modes, with
  534 rows and no warnings to name.
- **Automated Evidence 2:** the problem counts equal D6. The changed
  warning counts are named, and each is explained by a complete draft
  element: change 32 → 33 (complete R243a → `change.write` ›
  `write-plan`); review 9 → 25 (14 complete rows → `review.dispose` ›
  `correction-reach`, R9a and R160a → `review.delivery` ›
  `outcome-evidenced`).
- **Ledger diff** against `d359e0e3`: 16 rows changed in four ledgers
  (`git diff --stat`: 16 insertions, 16 deletions), all among the 53 held
  rows: planning R565b; frame R1481, R1611, R1672, R1711, R1712; change
  R436, R438, R442, R444, R446; execute R247, R249, R253, R255, R257.
  Review is unchanged. In every changed row only the Note cell differs
  (Row, Source, Statement and Destination are equal), and no non-row line
  changed.

### 7.4 Automated Evidence 3: passed

- `git diff --quiet d359e0e3 HEAD -- openspec-kit2/` exits 0, and so does
  the worktree diff.
- `node bin/check-framework.mjs` (from K): exit 0, 41 lines, all `ok`
  (`evidence/final/check-framework.txt`).
- `node bin/check-server.mjs` (from K, run by the orchestrator): exit 0,
  0 problems; `/api/data` 13 actions and `/api/drafts` 7 actions, 0
  problems each; `PUT` refused with 405 (`evidence/final/check-server.txt`).
  Afterwards the only `framework-server.mjs` process is the owner's
  service (pid 4167626); nothing of the check was left running.

### 7.5 Automated Evidence 4 and 6

**Automated Evidence 4: passed.** `W/conversion/complete/audit.md` §9
replays A1b's real Change Complete (session `bba6eb26`; commits
`9d08efe8` and `27b297db`) through the drafted `change.complete`. It
covers design D7's five points: the acceptance stop and the realized
question (not asked, since A1b is not the last item); the completion
guards; the Done status edit against the derived status (a recorded
departure, M4 and M14); the practice archive and the pre-integration
check on the integrated tree; and the archive, the spec sync, the
integration and publication under `balanced`, and the retained workspace.
It treats the cost record as the plan's duty, not a finding. Its two
differences with no departure are AF-1 (remediated by R1) and AF-7 (minor,
left with its reason: a practice gap in A1b's run, not a draft defect).
The audit also has the coverage sample (§1), drafts to rows (§2) and the
cross-ledger check (§5). The complete checker is at 0 after remediation
(7.3).

**Automated Evidence 6: the sitting records in `evidence.md` pass; the
`progress.md` part falls short, as in A1b.**

| Sitting | Launch command, pair (D1) | Session | Observed | Wait calls | Commits in `evidence.md` | Path and cell check | Archived |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | 2.1: `claude-opus-5-5`, `medium` | `fe8a42ef-…` | pi, Opus 5.5, medium | 1 | 9 | 2.2 passed | 2.2 |
| S2 | 3.1: `claude-fable-5-2`, `medium` | `4c6ee9dc-…` | pi, Fable 5.2, medium | 1 | 5 | 3.2 passed, deviation E1 | 3.2 (E1 disposition) |
| S3 | 4.1: `claude-opus-5-5`, `high` | `bfcb749c-…` | pi, Opus 5.5, high | 1 | 1 | 4.2 passed | 4.2 |
| R1 | 5.1: `claude-fable-5-2`, `medium` | `06f7ed90-…` | pi, Fable 5.2, medium | 1 | 6 | 5.1 passed | 5.1 |
| R2 | 6.2: `claude-fable-5-2`, `low` | `4cc51989-…` | pi, Fable 5.2, low | 1 | 5 | 6.2 passed (4 held rows' Notes only) | 6.2 |

Each section records the exact `session-handoff.mjs start --work`
command, the helper's result (status, reason, session id, requested
pair), the observed model from the first inspect, the counts and the
second inspect. Every requested and observed pair matches D1. Each
sitting was archived after its check by full id with `paseo archive <id>
--json`, and `paseo ls --all -g --json` showed it closed. Each D2 step 5
check confirmed only permitted paths, and only the permitted rows or cells
in `W/STATUS.md`, the drift register and the five other ledgers.

`W/conversion/complete/progress.md` does not name every sitting's
commits:

- the S1 rows (passes 0 to 2a) say "one commit per file" without commit
  ids;
- the S2 rows (2b to 4b) and the S3 rows (5a, 5b) name no commits;
- R1's row names its five finding commits; R2's handoff note names its
  four question commits. Neither names its closing commit (`7a76262f`,
  `2a26c071`), because a file cannot name the commit that contains it.

`evidence.md` names every commit (2.2, 3.2, 4.2, 5.1, 6.2). The
orchestrator may not edit `progress.md` (design D2: whitespace
normalization is its only edit to sitting-written files), and no sitting
remains to run. This is not a design D5 stop, since no count, model or D2
step 5 check differs. As A1b's CR3 did, it is recorded here for Change
Review.

### 7.6 How each session of this run ended: passed

Observed with `paseo ls --all -g --json` after R2's archive.

| Session | Role | End |
| --- | --- | --- |
| `fe8a42ef-2333-41d8-9142-f1ce20dbc9a2` | S1 | archived after its check (2.2, D2 step 6); `closed` |
| `4c6ee9dc-5c13-4fc7-9d98-27f849a9aa8a` | S2 | archived after the E1 disposition (3.2); `closed` |
| `bfcb749c-d73d-4dfa-948c-171d6c6b4789` | S3 | archived after its check (4.2); `closed` |
| `06f7ed90-e63f-4086-a3ca-5fc745a35370` | R1 | archived after its check (5.1); `closed` |
| `4cc51989-9248-4c6a-8b39-cd5b4a70e993` | R2 | archived after its check (6.2); `closed` |
| `614b4ab8-6f00-40a8-8ae7-ed23d94740ed` | previous executor | closed by this executor's `close-source` on resumption (3.2; `source-closed`) |
| `1647d7c2-651f-44ba-b8e8-17534f8ac98f` | planner that ruled E1 (Plan Review, `d4e71e80`) | open, `idle`: the change's latest planner stays open by kit rule (design D2, "Closing sessions") and receives the Change Review handoff |

Every sitting that passed its check is archived; none is left open. No
packet listed a session that `close-source` refused.

### 7.7 Whitespace normalization and Automated Evidence 7: passed

- **Findings:** `git diff --check d359e0e3 8a19b02e` (the merge base with
  `main` is `d359e0e3`) exit 2, two findings, both permitted classes in
  `W/conversion/complete/`:
  - `catalogue-additions.md:18`: a blank line at end of file (known, S2);
  - `progress.md:203`: a blank line at end of file (R2's closing edit).
- **Fix:** one surplus terminal newline removed from each file; nothing
  else edited. Commit `072af4d9` "draft-complete-workflow: whitespace
  normalization" (2 deletions).
- **Proof:** `git diff --ignore-all-space --ignore-blank-lines 8a19b02e
  072af4d9` prints nothing (0 bytes).
- **Automated Evidence 7:**
  - `git diff --name-only d359e0e3 HEAD`: only Boundaries paths — this
    change folder; `W/conversion/complete/`; `W/drafts/complete.md`,
    `W/drafts/complete.mapping.md` and six files under
    `W/drafts/templates/`; the planning, frame, change and execute ledgers
    (16 held rows, Note cells only, 7.3); the drift register (3 lines, the
    three A1c Notes); `W/STATUS.md`; `W/HANDOFF.md` (2 lines, §c items 32
    and 34). Nothing under `openspec-kit2/`, `W/bin/`, `W/docs/`, the
    review and execute drafts, the roadmap files, `.openspec-kit/` or
    `.agents/`.
  - `openspec validate draft-complete-workflow --strict`: "Change
    'draft-complete-workflow' is valid", exit 0.
  - `git diff --check d359e0e3 HEAD` and the staged check `git diff
    --cached --check d359e0e3`: exit 0.

### 7.8 Pre-integration check: pass

Run with `./osgk integration-check run` on the staged delivery (tree
below: `HEAD` `072af4d9` plus the 7.7 record and the 7.7 and 7.8 ticks)
before this record was added. The log is at
`/tmp/draft-complete-workflow-pre-integration.log`, outside the repository
(design D2), so the delivery checkpoint's tree differs from the checked
tree only by this record, the delivery summary and the checkpoint note below.

```text
pre-integration check: pass
tree: 258246979bfbb714ba4fe3aff66fbaef88352bb9
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 309057ms
summary: tests 564, pass 562, fail 0, cancelled 0, skipped 2, todo 0
pre-integration check: mode=full base=d359e0e3ef6d54e2e033919002478ecbdeea0a7f (openspec/changes/draft-complete-workflow/model-roles.yaml changes kit behaviour)
```

Result: **pass**, exit 0, 309 s.

## 8. Change Review round 1 corrections (CR1 to CR3)

Applied verbatim from `plan-review.md`, "Change Review round 1 findings",
"Correction packet (option 1)", on the owner's "i choose 1" (2026-11-10).
Executor: a new Change Execute session (Opus 5.5, medium), from the stable
plan at `a3281219`.

### 8.1 Correction commit: passed

- **Anchors:** before editing, every quoted text was found exactly once:
  H-K1's tip clause in `W/drafts/complete.mapping.md` and in G24 of
  `W/conversion/complete/distillation.md`; A1's "*Audit note:*" line and the
  "**Remediation needed first: none.**" paragraph in `for-owner.md`; "and
  only AF-7 remains, which needs no draft edit." in `W/STATUS.md`; the "R1
  remediation" and "owner review" rows in `progress.md`. No D5 stop.
- **Commit:** `c6830a45` "draft-complete-workflow: Change Review round 1
  corrections (CR1-CR3)", 10 insertions and 4 deletions.
- **`git diff --name-only a3281219 c6830a45`:** only the five W files
  (`STATUS.md`, `conversion/complete/{distillation, for-owner,
  progress}.md`, `drafts/complete.mapping.md`).
- **Word diff:** the only changes are the packet's text. CR1 replaces the
  tip clause in both files. CR2 adds the A1 line, the sentence after the
  Remediation paragraph and the STATUS sentence. CR3 adds R2's row and the
  "Change Review corrections" section. `git diff --check` is clean.
  Inserted text keeps the surrounding line form: the STATUS sentence sits
  inside the wrapped line without reflowing, and the A1 line follows the
  "*Audit note:*" line directly, as the A1 lines do.

### 8.2 Proofs on the corrected tree: passed

Outputs: `evidence/cr1/` (each ledger and mode with its exit code,
`check-framework.txt` and `check-server.txt`).

- **CR3's verification miss.** When §6.2 recorded R2's check (D2 step 5)
  as passed, `progress.md`'s pass table had no row for R2. That check
  confirmed permitted paths, rows and cells, but not that R2 added its own
  pass row. §6.2 is left as written. CR3 adds the row in `c6830a45` (8.1).
- **Ledgers** (from W, `2>&1`, on `c6830a45`):

  | Ledger | Normal | Strict | D6 problems |
  | --- | --- | --- | --- |
  | complete | 0 problems, 0 warnings (exit 0) | 0, 0 (exit 0) | 0 expected |
  | planning | 7 problems, 3 warnings (exit 1) | 7, 3 (exit 1) | 7 |
  | frame | 16 problems, 42 warnings (exit 1) | 16, 42 (exit 1) | 16 |
  | change | 0 problems, 33 warnings | 0, 33 | 0 |
  | review | 0 problems, 25 warnings | 0, 25 | 0 |
  | execute | 0 problems, 0 warnings | 0, 0 | 0 |

  Every output is byte-identical to its `evidence/final/` counterpart from
  7.3 (exit lines aside), so 7.3's named warning changes still hold. The
  correction touches no ledger file.
- **K (as 7.4):** `git diff --quiet d359e0e3 HEAD -- openspec-kit2/` and the
  worktree diff exit 0. `node bin/check-framework.mjs` (from K): exit 0, 41
  `ok` lines. `node bin/check-server.mjs` (from K, run by the
  orchestrator): exit 0, 0 problems; `/api/data` 13 actions and
  `/api/drafts` 7 actions, 0 problems each; `PUT` refused with 405.
  Afterwards the only `framework-server.mjs` process is the owner's
  service (pid 4167626).
- **`openspec validate draft-complete-workflow --strict`:** "Change
  'draft-complete-workflow' is valid", exit 0.
- **Whitespace:** merge base with `main` is `d359e0e3`. `git diff --check
  d359e0e3 HEAD` exits 0, and so does the staged check `git diff --cached
  --check d359e0e3` with this section's files staged.

- **Pre-integration check (as 7.8): pass.** Run with `./osgk
  integration-check run` on the staged correction (tree below: `HEAD`
  `c6830a45` plus `evidence/cr1/`, this section up to the whitespace line,
  and the 8.1 and 8.2 ticks), before this record was added. The log is at
  `/tmp/draft-complete-workflow-pre-integration-cr1.log`, outside the
  repository (design D2), so the checkpoint's tree differs from the checked
  tree only by this record.

  ```text
  pre-integration check: pass
  tree: 2074949e953aa921a02fd75d44716d9438ae5405
  declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
  command: ["node","scripts/pre-integration-check.mjs"]
  exit: 0
  duration: 189850ms
  summary: tests 564, pass 562, fail 0, cancelled 0, skipped 2, todo 0
  pre-integration check: mode=full base=d359e0e3ef6d54e2e033919002478ecbdeea0a7f (openspec/changes/draft-complete-workflow/model-roles.yaml changes kit behaviour)
  ```

- **For Change Review round 2:** tasks 22 of 22 ticked. The delivery
  summary below is round 1's and stays as written. Its first two "For
  Change Review" points are now CR1 and CR3, corrected here. AF-7 is
  unchanged.

## 9. R3: step restructure on the owner's feedback FB1

Executor: a new Change Execute session (Opus 5.5, medium), from the stable
plan at `00060da2` (records at `5745132a`). On resumption the previous
executor `864d9679-17d7-4f43-9775-6de49ed0564a` was closed by this
session's `close-source`, as the packet listed; `paseo ls --all -g` shows
it `closed`.

### 9.1 Launch, wait and check: passed

- **Task approval.** Work-launch task text approved verbatim before
  launch: **passed**. Source: `plan-review.md`, "Execution approval (FB1
  correction)". The owner answered "1" (2026-11-10), which approves
  `sittings/r3-step-density.md` verbatim at `00060da2` on
  `claude-bridge/claude-fable-5-2` medium. The blob is `ac5e6d357150` at
  both `00060da2` and B. The separate ask before the launch was
  **waived, not passed** (design D2).
- **Before (D2 step 1):** no orchestrator records were waiting to be
  committed. The worktree was clean on `change/draft-complete-workflow`;
  B = `5745132a`. Both D1 slugs are listed by `paseo provider models pi`.
  Start-state checkers (problems, normal/strict): complete 0/0, planning
  7/7, frame 16/16, change 0/0, review 0/0, execute 0/0, equal to D6.
- **Command** (one call, Bash time limit 700 s): as 2.1, with
  `--task-file openspec/changes/draft-complete-workflow/sittings/r3-step-density.md --model claude-bridge/claude-fable-5-2 --thinking medium --task-source owner`
  and `--approval "1 (owner, 2026-11-10, execution of the draft-complete-workflow FB1 correction at 00060da2), approving the task file sittings/r3-step-density.md at 00060da2; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again."`
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `5e637c46-1d4f-4cfc-91cd-e5d1d58314cd`
  ("Work #1 [8d4cc2b1]"), workspace `wks_964b0e4538a16bd3`; requested
  `pi`, `claude-bridge/claude-fable-5-2`, `medium` (`owner-named`).
- **Observed** (first inspect): `pi`, `claude-bridge/claude-fable-5-2`,
  `medium`, cwd this worktree. Equal to D1.
- **Wait calls: 1.** It returned `idle`; nothing ran between the launch
  and the wait.
- **Commits after B** (`5745132a..7c8b06a2`): `49933124` R3 split
  archive-change; `ec32d404` R3 rules; `42752102` complete ledger
  re-pointed; `c5f0fb95` held-row Notes (change, execute); `b387d6ab`
  provenance (mapping, distillation, catalogue additions); `08ef6d1c`
  restructure table; `7c8b06a2` R3 done. All three named commits are
  present. The worktree is clean.
- **Paths:** `git diff --name-only 5745132a HEAD` lists only
  `W/drafts/complete.md`, `W/drafts/complete.mapping.md`,
  `W/conversion/complete/{ledger, distillation, catalogue-additions,
  progress, for-owner, restructure}.md`, the change and execute ledgers
  and `W/STATUS.md`. All are within R3's permission.
- **Cells** (row-by-row comparison against B; the script is outside the
  repository):
  - **Change ledger:** 720 rows, none added or removed. Only the Note
    cells of R438, R444 and R446 changed. No line outside the rows
    changed.
  - **Execute ledger:** 662 rows. Only the Note cells of R249, R255 and
    R257 changed. No line outside the rows changed.
  - **Label rule:** R438, R444, R249 and R255 replace `archive-change`
    with `links-and-integration-check` (the pre-integration check). R446
    and R257 name the three new steps (the scope condition). Nothing else
    in those Notes changed.
  - **Complete ledger:** still 534 rows in the same order; no line
    outside the rows changed. 22 Destination cells changed, all 22 among
    the 34 rows at `step:archive-change` (29), `…/blocked` (3) and
    `…/mutates` (2) at `ca511dbf`. That file is the same at `ca511dbf`
    and B. The 22 split as follows:
    - 7 rows go to `rule:recovery.mechanical-resolution`;
    - 5 rows go to `rule:recovery.spec-restoration`;
    - 8 rows go to `step:links-and-integration-check`;
    - 2 rows go to `step:links-and-integration-check/blocked`;
    - 1 row goes to `step:resolve-before-archive`.

    The other 12 rows stay at `archive-change`. Two Notes changed by the
    label rule only: R74k and R145a, `archive-change` →
    `links-and-integration-check`. R146 names `archive-change` for the
    archive transaction and is correctly unchanged.
  - **`W/STATUS.md`:** only the complete row and the next-step paragraph
    changed.
- **Files:** `progress.md` has R3's pass-table row (line 18) and the
  handoff note "R3 → the owner's read of the drafts" (line 206).
  `for-owner.md` has "Step restructure (your feedback, 2026-11-10)".
  `restructure.md` exists.
- **Counts** (outputs in `evidence/r3/`):

  | Ledger | Normal | Strict | D6 problems |
  | --- | --- | --- | --- |
  | complete | 0 problems, 0 warnings (exit 0) | 0, 0 (exit 0) | 0 expected |
  | planning | 7 problems, 3 warnings (exit 1) | 7, 3 (exit 1) | 7 |
  | frame | 16 problems, 42 warnings (exit 1) | 16, 42 (exit 1) | 16 |
  | change | 0 problems, 33 warnings | 0, 33 | 0 |
  | review | 0 problems, 25 warnings | 0, 25 | 0 |
  | execute | 0 problems, 0 warnings | 0, 0 | 0 |

  The five other ledgers' outputs are byte-identical to `evidence/cr1/`.
  Complete's output differs from `evidence/cr1/` only in its destination
  tally: `action:change.complete` 125 → 113 and `rule` 37 → 49, the 12
  rows re-pointed to the two rules.
- **K (as 7.4):** `git diff --quiet d359e0e3 HEAD -- openspec-kit2/` and
  the worktree diff both exit 0. `check-framework.mjs` exits 0 with 41
  `ok` lines. `check-server.mjs` (run by the orchestrator) exits 0 with 0
  problems: `/api/data` 13 actions and `/api/drafts` 7 actions, 0
  problems each; `PUT` is refused with 405. Afterwards the only
  `framework-server.mjs` process is the owner's service (pid 4167626).
- **Second inspect:** `idle`, `claude-bridge/claude-fable-5-2`, `medium`.
- **Archive (D2 step 6):** `paseo ls --all -g --json` showed `5e637c46-…`
  `idle`. `paseo archive 5e637c46-1d4f-4cfc-91cd-e5d1d58314cd --json`
  returned `status: archived`, `archivedAt: 2026-11-10T20:03:07.888Z`.
  `paseo ls --all -g --json` then lists it with `status: closed`.

### 9.2 Automated Evidence 10 (conservation check): passed

- **Claim:** the restructure changes layout only. Every clause that
  differs between `change.complete` at `ca511dbf` and at R3's final commit
  is listed in `W/conversion/complete/restructure.md` with a counterpart
  and class a, b or c. The unchanged steps and the Records show no
  difference.
- **Command:** `node openspec/changes/draft-complete-workflow/evidence/r3/conservation-check.mjs ca511dbf 7c8b06a2`
  (script and output in `evidence/r3/conservation-check.{mjs,txt}`). The
  script implements design D4's steps 1 to 4 independently of R3's own
  script: span, clause split, multiset comparison, and comparison with
  `restructure.md`'s two tables. `drafts/complete.md` and
  `W/conversion/complete/` are the same at `ca511dbf` and B.
- **Result: pass, exit 0.**
  - Clauses: 219 old and 272 new; 213 unchanged.
  - Old clauses gone: 6 computed and 6 listed, equal as multisets (classes
    a 2, b 2, c 2).
  - New clauses: 59 computed and 59 listed, equal (a 37, b 4, c 18).
  - Every entry has a class and a counterpart.
  - `owner-acceptance`, `ready-to-archive`, `record-completion` (compared
    after its step number, which moves from 4 to 6) and the Records show
    no difference.
- **Ledgers from R3's start** (`5745132a..7c8b06a2`;
  `evidence/r3/ledger-diff.txt` with `ledger-rowdiff.mjs`):
  - planning, frame and review: no difference;
  - change: only the Note cells of R438, R444 and R446;
  - execute: only the Note cells of R249, R255 and R257;
  - complete: 534 rows, unchanged order, 22 Destination cells (all among
    the 34 permitted rows) and 2 Notes (R74k, R145a, label only); no line
    outside the rows changed (9.1).

  Only the permitted cells changed; complete still has 534 rows.
- **Words per step** (observation, not a pass condition;
  `evidence/r3/words-per-step.{mjs,txt}`). Every line of the step is
  counted, header and field lines included, as the feedback counted:

  | Step | Before (`ca511dbf`) | After (`7c8b06a2`) |
  | --- | --- | --- |
  | `owner-acceptance` | 627 | 627 |
  | `ready-to-archive` | 712 | 712 |
  | `resolve-before-archive` | — | 133 |
  | `archive-change` | 825 (body 608, Blocked if 153) | 307 (body 189, Blocked if 75) |
  | `links-and-integration-check` | — | 413 |
  | `record-completion` | 326 | 326 |
  | Average | 622.5 (4 steps) | 419.7 (6 steps) |

  These equal R3's figures in `restructure.md`. The two rules' Statements
  (144 and 84 words) are `Applies: pasted`, so a card still shows them
  under each citing step.
- **Limitation:** the check shows where every difference is. It does not
  judge meaning; Change Review judges each listed difference (design D4).
  One reviewer pointer comes from R3's "Not placed": the `integration-check`
  item's Definition, which is outside the compared span and which R3 may
  not edit, still says the last check is called "from `archive-change`".
  It is now called from `links-and-integration-check`. The mapping holds
  it under departure D7 for A4b.

### 9.3 Proofs after R3: passed

- **Automated Evidence 8, rerun: passed.** Command: `node openspec/changes/draft-complete-workflow/evidence/r3/owner-wording-check.mjs 5745132a 7c8b06a2`
  (script and output in `evidence/r3/owner-wording-check.{mjs,txt}`). It
  compares exact text at B and at R3's final commit, with whitespace
  collapsed:
  - the 27 owner lines of K's `change.complete` card (field labels,
    Context, Profile and Ref lines aside; a step line is compared after
    its number): 27 of 27 present at both commits;
  - the owner's 2026-10-25 sentences from the STATUS decision log, with
    "M5" dropped as approved (Q4): 2 of 2;
  - Q6's words in the mapping: present;
  - the three sentences that carry the owner's Q8 answer, taken from the
    draft at B (the last check covers everything integrated except the
    change's ledger): 3 of 3, word for word, at both commits.

  No wording difference.
  **Method fix:** the first run picked its Q8 sentences by the phrase
  "covers everything". That also caught the action's Notes sentence on
  the step count, which R3 revised as class c (`restructure.md` O6). The
  mapping marks that sentence as agent wording, not owner text. The
  selection now leaves out the action's Notes. The obligation it proves is
  unchanged.
- **Whitespace normalization: not needed.** The merge base with `main` is
  `d359e0e3`. `git diff --check d359e0e3 7c8b06a2` exits 0 with no
  findings, so no normalization commit was made.
- **Automated Evidence 7: passed.** Since 7.7 (`072af4d9`),
  `git diff --name-only d359e0e3 HEAD` adds only
  `W/conversion/complete/restructure.md` outside this change folder. That
  path is within R3's permission. Nothing changed under `openspec-kit2/`,
  `W/bin/`, `W/docs/`, the review and execute drafts, the roadmap files,
  `.openspec-kit/` or `.agents/`. The ledger cells are as in 9.1 and 9.2.
- **`openspec validate draft-complete-workflow --strict`:** "Change
  'draft-complete-workflow' is valid", exit 0.
- **Staged whitespace:** `git diff --cached --check d359e0e3` exits 0, with
  this section's files staged.

- **Pre-integration check (as 7.8): pass.** The check ran with `./osgk
  integration-check run` on the staged delivery, before this record was
  added. The tree below is `HEAD` `7c8b06a2` plus `evidence/r3/`, sections
  9.1 to 9.3 up to the staged-whitespace line, and the 9.1 to 9.3 ticks.
  The log is at `/tmp/draft-complete-workflow-pre-integration-r3.log`,
  outside the repository (design D2). The checkpoint's tree differs from
  the checked tree only by this record and the FB1 delivery note below.

  ```text
  pre-integration check: pass
  tree: 442836ed5f85f99fbeeb292a16fc9b960efbc2a4
  declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
  command: ["node","scripts/pre-integration-check.mjs"]
  exit: 0
  duration: 186668ms
  tests 564, pass 562, fail 0, cancelled 0, skipped 2, todo 0 (from the log's TAP summary)
  pre-integration check: mode=full base=d359e0e3ef6d54e2e033919002478ecbdeea0a7f (openspec/changes/draft-complete-workflow/model-roles.yaml changes kit behaviour)
  ```

### FB1 delivery note (for Change Review, new count round 1)

- **Tasks:** 25 of 25 ticked. Section 9 was done by this session from
  the stable plan at `00060da2`.
- **Delivery since the last reviewed checkpoint (`5745132a`):** R3's
  seven commits (`49933124..7c8b06a2`) and this `execute:` checkpoint
  (`C/evidence.md` section 9, `C/evidence/r3/`, `C/tasks.md`).
- **Sessions:** R3 (`5e637c46-…`, Fable 5.2 medium) was launched,
  observed, checked and archived (`closed`). The previous executor
  `864d9679-…` was closed by `close-source`. No sitting is left open.
- **Proofs:** Automated Evidence 10 passed, with all 65 differences listed
  and classed. Automated Evidence 8 and 7 passed. Strict validation and
  the whitespace checks are clean. The pre-integration check passed.
  Ledger counts equal D6; complete is at 0/0; the K checks are clean.
- **For Change Review:**
  - the meaning of each listed difference in `restructure.md`: the 4 class b
    references (O1, O2, N19, N20) and the repeated scope clauses (N2 to
    N5) are the entries R3 itself flags for a reviewer;
  - the `integration-check` item's Definition still says "from
    `archive-change`" (9.2, limitation), held under mapping D7 for A4b;
  - AF-7 and the round 1 points (8.2) are unchanged.

## 10. Change Review FB1 corrections (FB1-CR1, FB1-CR2)

### 10.1 Correction commit: passed

- From the worktree root at a clean tree (`fbcb0150`), `python3 -I
  openspec/changes/draft-complete-workflow/corrections/fb1-cr/<script> .`
  ran for `1-drafts-and-ledger.py`, `2-provenance.py` and `3-records.py`,
  in that order. Each exited 0 with no assertion failure; no text was
  adapted (design D5).
- `git status --porcelain` listed exactly the nine files of
  `corrections/fb1-cr/expected-blobs.txt`, and `git hash-object` of each
  equalled its listed blob (9 of 9).
- One commit: `641bf122` "draft-complete-workflow: Change Review FB1
  corrections (FB1-CR1, FB1-CR2)", 9 files. The staged whitespace check
  `git diff --cached --check d359e0e3` exited 0 before it.

### 10.2 Proofs on the corrected tree: passed

Outputs: `evidence/fb1-cr/` (each script's output, each ledger and mode
with its exit code, `check-framework.txt` and `check-server.txt`).

- **Automated Evidence 10: pass, exit 0.** Command: `node
  openspec/changes/draft-complete-workflow/evidence/r3/conservation-check.mjs
  ca511dbf 641bf122` (`evidence/fb1-cr/conservation-check.txt`).
  - Clauses: 219 old and 286 new; 212 unchanged.
  - Old clauses gone: 7 computed and 7 listed (a 2, b 3, c 2).
  - New clauses: 74 computed and 74 listed (a 46, b 3, c 25).
  - Every entry has a class and a counterpart. `owner-acceptance`,
    `ready-to-archive`, `record-completion` and the Records show no
    difference.
- **Ledgers** (from W, `2>&1`, on `641bf122`):

  | Ledger | Normal | Strict | D6 problems |
  | --- | --- | --- | --- |
  | complete | 0 problems, 0 warnings (exit 0) | 0, 0 (exit 0) | 0 expected |
  | planning | 7 problems, 3 warnings (exit 1) | 7, 3 (exit 1) | 7 |
  | frame | 16 problems, 42 warnings (exit 1) | 16, 42 (exit 1) | 16 |
  | change | 0 problems, 33 warnings | 0, 33 | 0 |
  | review | 0 problems, 25 warnings | 0, 25 | 0 |
  | execute | 0 problems, 0 warnings | 0, 0 | 0 |

  Complete still has 534 rows. Its destination tally differs from R3's
  in two lines only: `action:change.complete` 113 → 109 and `rule`
  49 → 53. These are the four rows that FB1-CR1 moves to the rule
  `recovery.archived-change`. The other five ledgers' outputs are
  byte-identical to `evidence/r3/`, exit lines aside.
- **Automated Evidence 8: pass, exit 0.** Command: `node
  openspec/changes/draft-complete-workflow/evidence/r3/owner-wording-check.mjs
  5745132a 641bf122` (`evidence/fb1-cr/owner-wording-check.txt`): K card
  owner lines 27 of 27, the owner's 2026-10-25 sentences 2 of 2, Q6's
  words 1 of 1, the Q8 sentences 3 of 3.
- **K (as 7.4):** `git diff --quiet d359e0e3 HEAD -- openspec-kit2/` and
  `git diff --quiet d359e0e3 -- openspec-kit2/` exit 0. `node
  bin/check-framework.mjs` (from K): exit 0, 41 `ok` lines. `node
  bin/check-server.mjs` (from K, run by the orchestrator): exit 0, 0
  problems; `/api/data` 13 actions and `/api/drafts` 7 actions, 0
  problems each; `PUT` refused with 405. Afterwards the only
  `framework-server.mjs` process is the owner's service (pid 4167626).
- **`openspec validate draft-complete-workflow --strict`:** "Change
  'draft-complete-workflow' is valid", exit 0.
- **Whitespace:** the merge base with `main` is `d359e0e3`. `git diff
  --check d359e0e3 HEAD` exits 0, and so does the staged check `git diff
  --cached --check d359e0e3` with this section's files staged.

- **Pre-integration check (as 7.8): pass.** Run with `./osgk
  integration-check run` on the staged delivery (tree below: `HEAD`
  `641bf122` plus `evidence/fb1-cr/`, sections 10.1 and 10.2 up to the
  whitespace line, and the 10.1 and 10.2 ticks), before this record was
  added. The log is at
  `/tmp/draft-complete-workflow-pre-integration-fb1cr.log`, outside the
  repository (design D2). The checkpoint's tree differs from the checked
  tree only by this record and the FB1-CR delivery note below.

  ```text
  pre-integration check: pass
  tree: b737ecfb8c7a9a412fc28e6a03135fc93d4843b0
  declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
  command: ["node","scripts/pre-integration-check.mjs"]
  exit: 0
  duration: 202845ms
  tests 564, pass 562, fail 0, cancelled 0, skipped 2, todo 0 (from the log's TAP summary)
  pre-integration check: mode=full base=d359e0e3ef6d54e2e033919002478ecbdeea0a7f (openspec/changes/draft-complete-workflow/model-roles.yaml changes kit behaviour)
  ```

### FB1-CR delivery note (for Change Review, FB1 count round 2)

- **Tasks:** 27 of 27 ticked. This session did only section 10, from the
  stable plan at `aa8ee264` and the approval recorded at `fbcb0150`.
- **Delivery since the round 1 checkpoint:** the correction commit
  `641bf122` (9 files, each equal to its blob in `expected-blobs.txt`)
  and this `execute:` checkpoint (`C/evidence.md` section 10,
  `C/evidence/fb1-cr/`, `C/tasks.md`).
- **Sessions:** no writing session was launched. The earlier executor,
  `d548513d-…`, was already archived: `close-source` refused it with
  `close-source-already-archived`.
- **Proofs:** Automated Evidence 10 and 8 passed. The ledger counts
  equal D6, and complete has 534 rows with 0 problems. The K checks,
  strict validation and the whitespace checks are clean. The
  pre-integration check passed.
- **For Change Review:** FB1-CR1, the new `pasted` rule
  `recovery.archived-change` and its citations by the three act steps;
  FB1-CR2, the `integration-check` Definition, which now names
  `links-and-integration-check`.

## 11. Paragraph layout (owner feedback FB2)

### 11.1 Layout commit: passed

- From the worktree root at a clean tree (`07c6992a`), `python3 -I
  openspec/changes/draft-complete-workflow/corrections/fb2/<script> .`
  ran for `1-drafts.py` and then `2-records.py`. Each exited 0 with no
  assertion failure; no text was adapted (design D5). Outputs:
  `evidence/fb2/1-drafts.txt`, `evidence/fb2/2-records.txt`.
- `git status --porcelain` listed exactly the five files of
  `corrections/fb2/expected-blobs.txt`, and `git hash-object` of each
  equalled its listed blob (5 of 5).
- One commit: `b2119ff8` "draft-complete-workflow: paragraph layout
  (FB2)", 5 files. The staged whitespace check `git diff --cached --check
  d359e0e3` exited 0 before it.

### 11.2 Proofs on the layout commit: passed

Outputs: `evidence/fb2/` (the scripts' outputs, `layout-check.txt`,
`owner-wording-check.txt`, each ledger and mode with its exit code,
`check-framework.txt` and `check-server.txt`).

- **Automated Evidence 11: pass, exit 0.** Command: `node
  openspec/changes/draft-complete-workflow/corrections/fb2/layout-check.mjs
  641bf122 b2119ff8` (`evidence/fb2/layout-check.txt`).
  - With the listed leads and markers removed, the text is identical.
  - Action fields, records, routes and step parts are identical.
  - Catalogue fields other than the rule Statements are identical.
  - Leads added: 19 in steps and 5 in rules (78 words). Existing leads
    made bold: 5. Rule list items: 6.
- **Automated Evidence 8: pass, exit 0.** Command: `node
  openspec/changes/draft-complete-workflow/evidence/r3/owner-wording-check.mjs
  5745132a b2119ff8` (`evidence/fb2/owner-wording-check.txt`): K card
  owner lines 27 of 27, the owner's 2026-10-25 sentences 2 of 2, Q6's
  words 1 of 1, the Q8 sentences 3 of 3.
- **Ledgers** (from W, `node bin/check-mapping.mjs <ledger>` and
  `--strict`, `2>&1`, on `b2119ff8`): complete 0 problems and 0 warnings
  in both modes (exit 0); planning 7, frame 16, change 0, review 0 and
  execute 0 problems in both modes, equal to D6. All twelve outputs are
  byte-identical to `evidence/fb1-cr/`. No `ledger.md` changed between
  `641bf122` and `b2119ff8` (`git diff --name-only`: none).
- **K (as 7.4):** `git diff --quiet d359e0e3 HEAD -- openspec-kit2/` and
  `git diff --quiet d359e0e3 -- openspec-kit2/` exit 0. `node
  bin/check-framework.mjs` (from K): exit 0, 41 `ok` lines. `node
  bin/check-server.mjs` (from K, run by the orchestrator): exit 0, 0
  problems; `/api/data` 13 actions and `/api/drafts` 7 actions, 0
  problems each; `PUT` refused with 405. Afterwards the only
  `framework-server.mjs` process is the owner's service (pid 4167626).
- **`openspec validate draft-complete-workflow --strict`:** "Change
  'draft-complete-workflow' is valid", exit 0.
- **Whitespace:** the merge base with `main` is `d359e0e3`. `git diff
  --check d359e0e3 HEAD` exits 0, and so does the staged check `git diff
  --cached --check d359e0e3` with this section's files staged.
- **Not rerun:** Automated Evidence 10, as the proposal directs after FB2.

- **Pre-integration check (as 7.8): pass.** Run with `./osgk
  integration-check run` on the staged delivery before this record was
  added. The checked tree is `HEAD` `b2119ff8` plus `evidence/fb2/`,
  section 11 up to the line "Not rerun", and the 11.1 and 11.2 ticks. The
  output is at `/tmp/draft-complete-workflow-pre-integration-fb2.out`,
  outside the repository (design D2). The checkpoint's tree differs from
  the checked tree only by this record and the FB2 delivery note below.

  ```text
  pre-integration check: pass
  tree: 4f84d680ca6cdf40509397813c9a2d1db21e0c0c
  declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
  command: ["node","scripts/pre-integration-check.mjs"]
  exit: 0
  duration: 191542ms
  tests 564, pass 562, fail 0, cancelled 0, skipped 2, todo 0 (from the output's TAP summary)
  pre-integration check: mode=full base=d359e0e3ef6d54e2e033919002478ecbdeea0a7f (openspec/changes/draft-complete-workflow/model-roles.yaml changes kit behaviour)
  ```

### FB2 delivery note (for Change Review, bounded)

- **Tasks:** 29 of 29 ticked. This session did only section 11, from the
  stable plan at `04295167` and the approval recorded at `07c6992a`.
- **Delivery since the FB1-CR checkpoint:** the layout commit `b2119ff8`
  (5 files, each equal to its blob in `corrections/fb2/expected-blobs.txt`)
  and this `execute:` checkpoint (`C/evidence.md` section 11,
  `C/evidence/fb2/`, `C/tasks.md`).
- **Sessions:** no writing session was launched. `close-source` closed
  the earlier executor `475abc58-…` (`source-closed`).
- **Proofs:** Automated Evidence 11 and 8 passed. The ledger outputs are
  byte-identical to FB1-CR's, at D6, and no ledger changed. The K checks,
  strict validation and the whitespace checks are clean. The
  pre-integration check passed. Automated Evidence 10 was not rerun, as
  the proposal directs.
- **For Change Review:** check each applied lead and split point in
  `W/drafts/complete.md` (`owner-acceptance`, `ready-to-archive`,
  `links-and-integration-check` and the three rules' Statements) against
  the kit-source ledger rows it carries. This is the owner's condition
  that the layout does not change the meaning of the kit source.

## 12. Paragraph lines (owner feedback FB3)

### 12.1 Paragraph-lines commit: passed

- From the worktree root at a clean tree (`07187352`), `python3 -I
  openspec/changes/draft-complete-workflow/corrections/fb3/<script> .`
  ran for `1-drafts.py` and then `2-records.py`. Each exited 0 with no
  assertion failure; no text was adapted (design D5). Outputs:
  `evidence/fb3/1-drafts.txt`, `evidence/fb3/2-records.txt`.
- `git status --porcelain` listed exactly the five files of
  `corrections/fb3/expected-blobs.txt`, and `git hash-object` of each
  equalled its listed blob (5 of 5).
- One commit: `af24b85b` "draft-complete-workflow: paragraph lines
  (FB3)", 5 files. The staged whitespace check `git diff --cached --check
  d359e0e3` exited 0 before it.

### 12.2 Proofs on the paragraph-lines commit: passed

Outputs: `evidence/fb3/` (the scripts' outputs, `layout-check.txt`,
`owner-wording-check.txt`, each ledger and mode with its exit code,
`check-framework.txt` and `check-server.txt`).

- **Automated Evidence 12: pass, exit 0.** Command: `node
  openspec/changes/draft-complete-workflow/corrections/fb3/layout-check.mjs
  fc3fd078 af24b85b` (`evidence/fb3/layout-check.txt`).
  - With the 25 line breaks removed and the 24 markers restored, the
    file is identical.
  - Action fields, records, routes and step parts are identical.
  - Catalogue items are identical.
- **Automated Evidence 8: pass, exit 0.** Command: `node
  openspec/changes/draft-complete-workflow/evidence/r3/owner-wording-check.mjs
  5745132a af24b85b` (`evidence/fb3/owner-wording-check.txt`): K card
  owner lines 27 of 27, the owner's 2026-10-25 sentences 2 of 2, Q6's
  words 1 of 1, the Q8 sentences 3 of 3.
- **Ledgers** (from W, `node bin/check-mapping.mjs <ledger>` and
  `--strict`, `2>&1`, on `af24b85b`): complete 0 problems in both modes
  (exit 0); planning 7, frame 16, change 0, review 0 and execute 0
  problems in both modes, equal to D6. All twelve outputs are
  byte-identical to `evidence/fb2/`. No `ledger.md` changed between
  `641bf122` and `af24b85b` (`git diff --name-only`: none).
- **K (as 7.4):** `git diff --quiet d359e0e3 HEAD -- openspec-kit2/` and
  `git diff --quiet d359e0e3 -- openspec-kit2/` exit 0. `node
  bin/check-framework.mjs` (from K): exit 0, 41 `ok` lines. `node
  bin/check-server.mjs` (from K): exit 0, 0 problems; `/api/data` 13
  actions and `/api/drafts` 7 actions, 0 problems each; `PUT` refused
  with 405. Before and after, the only `framework-server.mjs` process is
  the owner's service (pid 4167626).
- **`openspec validate draft-complete-workflow --strict`:** "Change
  'draft-complete-workflow' is valid", exit 0.
- **Whitespace:** the merge base with `main` is `d359e0e3`. `git diff
  --check d359e0e3 HEAD` exits 0, and so does the staged check `git diff
  --cached --check d359e0e3` with this section's files staged.
- **Not rerun:** Automated Evidence 10 and 11, as the proposal directs
  after FB3.

- **Pre-integration check (as 7.8): pass.** Run with `./osgk
  integration-check run` on the staged delivery before this record was
  added. The checked tree is `HEAD` `af24b85b` plus `evidence/fb3/`,
  section 12 up to the line "Not rerun", and the 12.1 and 12.2 ticks. The
  output is at `/tmp/draft-complete-workflow-pre-integration-fb3.out`,
  outside the repository (design D2). The checkpoint's tree differs from
  the checked tree only by this record and the FB3 delivery note below.

  ```text
  pre-integration check: pass
  tree: 22f4d76a2985657e762e325c7563b9028d9fdcb3
  declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
  command: ["node","scripts/pre-integration-check.mjs"]
  exit: 0
  duration: 207797ms
  tests 564, pass 562, fail 0, cancelled 0, skipped 2, todo 0 (from the output's TAP summary)
  pre-integration check: mode=full base=d359e0e3ef6d54e2e033919002478ecbdeea0a7f (openspec/changes/draft-complete-workflow/model-roles.yaml changes kit behaviour)
  ```

### FB3 delivery note (for Change Review, bounded)

- **Tasks:** 31 of 31 ticked. This session did only section 12, from the
  stable plan at `1c1b1e2b` and the approval recorded at `07187352`.
- **Delivery since the FB2 review checkpoint:** the paragraph-lines
  commit `af24b85b` (5 files, each equal to its blob in
  `corrections/fb3/expected-blobs.txt`) and this `execute:` checkpoint
  (`C/evidence.md` section 12, `C/evidence/fb3/`, `C/tasks.md`).
- **Sessions:** no writing session was launched. `close-source` closed
  the earlier executor `2b8f1fd2-…` (`source-closed`).
- **Proofs:** Automated Evidence 12 and 8 passed. The ledger outputs are
  byte-identical to FB2's, at D6, and no ledger changed. The K checks,
  strict validation and the whitespace checks are clean. The
  pre-integration check passed. Automated Evidence 10 and 11 were not
  rerun, as the proposal directs.
- **For Change Review:** FB3 changes only list markers and line breaks;
  leads, split points and wording are FB2's, so FB2's check against the
  kit source still holds. Automated Evidence 12 shows this mechanically.

## Delivery summary

- **Tasks:** 20 of 20 ticked.
- **Sittings:** S1, S2, S3, R1 and R2 ran on their D1 pairs, each
  observed, checked and archived. One deviation, E1 (S2 ran
  `check-server.mjs`), ruled by Plan Review at `d4e71e80`; no recurrence.
- **Owner answers:** Q1 to Q8 recorded verbatim (6.1) and applied by R2.
- **Counts:** complete 0 problems, 0 warnings; the other ledgers at D6.
  `openspec-kit2/` unchanged; `check-framework` 41 ok; `check-server` 0
  problems.
- **For Change Review:**
  - H-K1's tip after an owner-only blocker's resume (5.1, R1's
    observation; not on the owner sheet);
  - `progress.md` does not name every sitting's commits (7.5, as A1b's
    CR3);
  - AF-7: A1c's own Change Complete should run and record the
    pre-integration check on the integrated tree (for-owner T3).
- **Not done here:** Automated Evidence 9 (cost record) is Change
  Complete's; Human Acceptance 1 follows independent review.

**Checkpoint note.** `43c78c2f` carried this record under the prefix
`draft-complete-workflow:` instead of the Operations `execute:` working
commit message. History is not rewritten; the `execute:` commit that adds
this note is the delivery checkpoint handed to Change Review. Nothing but
`evidence.md` differs from the checked tree.

## Human Acceptance

### Human Acceptance 1: the owner reads the drafts — passed

- **Owner's words (2026-11-10):** "Approve and complete". These answer
  the request for Human Acceptance 1 and approval of Change Complete,
  after the stable Change Review of FB3 (`findings.md`, `112817d5`).
- **Observation:** the owner read the drafts as they were corrected
  through FB1, FB2 and FB3:
  - `W/drafts/complete.md` with its three rules;
  - `W/drafts/complete.mapping.md`;
  - the drafted templates;
  - `W/conversion/complete/for-owner.md`.

  The owner gave feedback on step density (FB1), paragraphs (FB2) and
  their layout (FB3), each corrected and reviewed. The owner then
  accepted the drafts.
- **Condition carried:** the FB2 approval required that the layout not
  change the meaning of the kit source. Change Review verified this
  against the ledger rows (`findings.md`, "Change Review of the FB2
  paragraph layout"), and FB3 left the wording unchanged (Automated
  Evidence 12).
- **Limitation:** the acceptance is general. It does not name the three
  points separately: acceptance as the one stop, with the question read
  through `sequence-status`; pending success measures; and the answers
  left for later (H-K1).
- **Completion:** the same words approve Change Complete. Automated
  Evidence 9 (the cost record) and AF-7 (the pre-integration check on
  the integrated tree, for-owner T3) remain Change Complete's.

## Change Complete

Run by an osgk-change-complete session (Paseo agent `7cc4e550`, role
`completer`, `claude-bridge/claude-opus-5-5` medium) on 2026-11-10. The
owner launched it with "Approve and complete" (Human Acceptance, above). A
is the accepted checkpoint `0cd89d59`. T is `origin/main` at `f76b14b2`.
The base is `d359e0e3`.

### Completion guards

- **Diagnostics:** OpenSpec preflight `ready`, 1.14.1; `openspec status`
  planning complete; `openspec instructions apply` `all_done`, 31 of 31
  tasks; `openspec validate draft-complete-workflow --strict` valid
  (`skip_specs`, zero deltas). Worktree clean at A on
  `change/draft-complete-workflow`.
- **Review and acceptance:** the Change Review of FB3 is stable at
  `112817d5` (`findings.md`), with no finding, and covers delivery
  `c91c8afc`; `0cd89d59` adds only the acceptance record. Automated
  Evidence 1 to 5, 7, 8 and 10 to 12 pass. Automated Evidence 6 passes with
  its recorded limitation (`progress.md` does not name every sitting's
  commits, 7.5). Automated Evidence 10 holds at `641bf122`, 11 at
  `b2119ff8` and 12 at `af24b85b`, as the proposal directs. Human
  Acceptance 1 is accepted by the owner, not waived. Automated Evidence 9 is
  recorded below. Carried note: `43c78c2f` lacks the `execute:` prefix
  (Delivery summary, "Checkpoint note").
- **Specs:** `skip_specs: true`, with no `specs/` folder. The accepted
  specs are unchanged.
- **Links:** the change folder's Markdown files have no repository-relative
  links to rewrite. No file outside the change folder links to the active
  change path. Seven lines in `W/conversion/complete/progress.md` and
  `restructure.md` name files in it as code spans; they are historical
  references in delivered files, not links, and stay as written.
- **Overlap:** T changes 14 paths since the base (the archived
  `honor-ask-on-escalation-launches`, its `governed-work` spec, one
  improvement packet, kit files and a test); none is among this change's
  paths. T's `roadmaps/action-framework-conversion/roadmap.md` is
  identical to the change branch's.
- **Used packets:** none (proposal, packet scan).

### Automated Evidence 9: cost record

Read-only, from each Pi session file of this change, by design D8's method.
Each Paseo agent was matched to its Pi file by creation time, model and,
where Paseo keeps it, its last usage. Only counts were taken; no session
content was copied. The script is outside the repository
(`/tmp/a1c-cost/cost.py`). The source session is counted from entry
`dacbc3ee` ("Start a1c", 2026-11-10T13:36:57Z).

| Session | Pi session | Turns | cacheRead | cacheWrite | Output | Peak context | Compactions | Weighted |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Source planning (A1b's Completer `bba6eb26`, from "Start a1c") | `01a1c2a9-4c1a` | 34 | 601,689 | 2,671,148 | 30,307 | 125,236 | 0 | 3,550,639 |
| Planner `9a3b4a1b` (Change Initiate) | `01a1c5f1-52d0` | 70 | 1,265,458 | 6,889,750 | 174,490 | 174,939 | 0 | 9,611,183 |
| Planner `23f79ffe` (after the restart; Plan Review) | `01a1c618-4b75` | 164 | 18,227,140 | 476,531 | 133,507 | 188,397 | 2 | 3,085,913 |
| Plan Review Stage 1 `e7626b78` | `01a1c629-76c9` | 43 | 3,449,399 | 121,764 | 22,938 | 123,980 | 0 | 611,835 |
| Execute orchestrator `614b4ab8` (S1, S2) | `01a1c650-71eb` | 52 | 4,376,513 | 118,407 | 29,290 | 132,657 | 0 | 732,110 |
| S1 converter `fe8a42ef` | `01a1c651-e58b` | 127 | 12,928,319 | 475,311 | 102,722 | 190,189 | 2 | 2,400,581 |
| S2 distiller `4c6ee9dc` (Fable 5.2) | `01a1c662-cf73` | 113 | 21,735,570 | 689,592 | 164,810 | 399,131 | 1 | 3,859,597 |
| Planner `1647d7c2` (E1 ruling, Change Review, FB1 to FB3 updates, Human Acceptance) | `01a1c67f-6018` | 243 | 29,400,414 | 925,480 | 305,812 | 191,477 | 3 | 5,625,951 |
| Execute orchestrator `aa8599bb` (resumed; S3, R1, R2) | `01a1c683-dd34` | 122 | 12,997,082 | 248,562 | 67,813 | 189,216 | 1 | 1,949,476 |
| S3 audit `bfcb749c` | `01a1c685-2c43` | 196 | 23,553,767 | 668,956 | 134,759 | 189,892 | 3 | 3,865,367 |
| R1 remediation `06f7ed90` (Fable 5.2) | `01a1c6a1-a89b` | 34 | 3,508,185 | 152,091 | 32,808 | 164,438 | 0 | 704,972 |
| R2 owner answers `4cc51989` (Fable 5.2) | `01a1c6cb-b718` | 26 | 1,892,525 | 110,308 | 25,406 | 123,781 | 0 | 454,168 |
| Change Review Stage 1 `e527c373` | `01a1c6db-edce` | 39 | 3,552,924 | 273,546 | 24,524 | 190,834 | 1 | 819,845 |
| Correction CR1 to CR3 `864d9679` | `01a1c6e5-f68f` | 43 | 2,422,700 | 79,410 | 22,637 | 87,297 | 0 | 454,718 |
| FB1 orchestrator `d548513d` (R3) | `01a1c701-c9cd` | 73 | 7,183,574 | 132,984 | 40,587 | 148,740 | 0 | 1,087,522 |
| R3 restructure `5e637c46` (Fable 5.2) | `01a1c703-5653` | 49 | 5,777,634 | 189,902 | 68,984 | 199,949 | 0 | 1,160,061 |
| FB1-CR correction `475abc58` | `01a1c758-9d82` | 25 | 1,076,006 | 48,560 | 12,458 | 62,420 | 0 | 230,591 |
| FB2 layout `2b8f1fd2` | `01a1c79e-a25f` | 28 | 1,186,340 | 46,710 | 12,301 | 60,415 | 0 | 238,526 |
| FB3 lines `81ce700c` | `01a1c7b4-a209` | 25 | 1,026,872 | 42,368 | 11,417 | 57,885 | 0 | 212,732 |
| **Total** | | **1,506** | 156,162,111 | 14,361,380 | 1,417,570 | | **13** | **40,655,786** |

- **Weighted cost:** cacheRead×0.1 + cacheWrite×1.25 + output×5.
- **Comparison:** about 40.66M, against A1a's whole-item total of about
  26.75M (about 1.52 times) and A1b's of about 36.60M (about 1.11 times).
  Without the source planning session the total is about 37.11M.
- **Notable costs:** the first planner, `9a3b4a1b`, wrote 6.89M tokens
  to cache in 70 turns (about 9.61M weighted), almost a quarter of the
  total. The six owner-feedback and correction sessions after Change Review
  round 1 (CR, R3 with its orchestrator, FB1-CR, FB2, FB3) together cost
  about 3.38M, against A1b's three corrections at about 10.42M. S2's peak
  context, 399,131, is the only one above 200,000.
- **Fable 5.2:** S2, R1, R2 and R3 ran on Fable 5.2, whose per-token rate
  is higher; weighted tokens do not price that difference.
- **Polling (D8):** the orchestrators made 6 `paseo wait` calls, one per
  sitting: `614b4ab8` 2 (S1, S2), `aa8599bb` 3 (S3, R1, R2) and
  `d548513d` 1 (R3), each `--timeout 3300`. The two orchestrators of the
  main run took 174 turns together (52 and 122), against A1b's 5 waits and
  157 turns; the restart after escalation E1 accounts for the split. The R3
  orchestrator took 73 turns.
- **Left out:** this Change Complete session (`7cc4e550`, Pi
  `01a1c7bc-5032`), which is still running (D8). Paseo agent `31e37879`
  runs in another repository and is not part of this change.

Result: **Automated Evidence 9 passes.** The table is complete, and every
session of this change through Change Review is accounted for.

### Origin item status

- Item A1c in `roadmaps/action-framework-conversion/roadmap.md`, read at T.
- The edit unit is the one-line `- **Status:** Proposed.` item. It becomes
  `- **Status:** Done; [draft-complete-workflow](../../openspec/changes/archive/2026-11-10-draft-complete-workflow/).`
- Entry state: the file was clean at HEAD, with bytes equal to T's
  (sha256 `181080ddfd7a45b8c2b4450052ad82c38b927a378ef0929fa8d44368c329bb42`).

### Practice archive and pre-integration check (X)

`openspec-archive-rehearsal.mjs --change draft-complete-workflow --target-ref f76b14b2… --run-integration-check --roadmap-file roadmaps/action-framework-conversion/roadmap.md --json`
(this change's records up to "Origin item status" and the Done status edit
were in the working tree; the JSON is saved outside the repository at
`/tmp/a1c-cost/rehearsal.json`):

```text
status: passed
whitespace: synchronized-specs 0, prospective-integration 0; findings none
specCombination: passed, no comparisons (no touched specs)
pre-integration check: pass
tree (X): cfe9774d2ee2cdadb66e606fd4b188e1c6f87634
target commit: f76b14b291c8cff7c6ed69edd482f36b905fdb8e
declaration (from T; the branch's is the same, one run): 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 241789ms
summary: tests 568, pass 566, fail 0, cancelled 0, skipped 2, todo 0
```

This is the first half of AF-7 (for-owner T3): the check ran on the merged
tree on top of T, not on the branch alone. Step 11 reruns it on the exact
integrated tree after the archive.

### Archive

- `openspec-native.mjs archive draft-complete-workflow --json --yes`:
  archived as `2026-11-10-draft-complete-workflow`, `specsUpdated: false`,
  with no warnings. The active folder is gone. The change is now only at
  `openspec/changes/archive/2026-11-10-draft-complete-workflow/`.
- `openspec-archive-rehearsal.mjs --compare-synced` against the saved
  practice result: `passed`, no paths. The working tree has no changes
  under `openspec/specs/`.
- `openspec validate --specs --strict`: 27 passed, 0 failed.
- Links: none to rewrite (see Completion guards). The roadmap's new Done
  link resolves to the archive folder.

### Strategy reconciliation

No strategic follow-up. The Done Status entry is the only roadmap write.
Delivery matches A1c's outcome: the draft of `change.complete` with
acceptance as the one stop, the realized question read through
`sequence-status` as a condition, pending success measures, the 53 held
rows and the questions left by the review and execute drafts (Automated
Evidence 1, 2, 4, 5 and 8). The held items for A4b and the answer left
for later (H-K1) fall within A4b's and A1d's existing boundaries. No
priority, sequence, dependency, boundary or objective changes. A6, A1d
and A4b remain Proposed; A1d's and A4b's dependency on A1c is now met.

- Paseo workspace `wks_964b0e4538a16bd3`, its worktree and its branch are
  retained (human-managed).

### Pre-integration check on the integrated tree (I)

The second half of AF-7 (for-owner T3). After the archive, completion
checkpoint C `69047906` was taken. T `f76b14b2` is not an ancestor of C,
so I is `git merge-tree --write-tree T C`, conflict-free. It was wrapped
in a throwaway commit `f3d6aa8e` (parents T and C, no ref) and checked
with `./osgk integration-check run --ref f3d6aa8e`. T's and C's
declarations are the same, so there was one run. The log is outside the
repository (`/tmp/a1c-cost/icheck.txt`).

```text
pre-integration check: pass
tree (I): f7ed3ace15972fd38463d95d98e591cce8d6320b
X (practice archive): cfe9774d2ee2cdadb66e606fd4b188e1c6f87634
T: f76b14b291c8cff7c6ed69edd482f36b905fdb8e
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 264258ms
summary: tests 568, pass 566, fail 0, skipped 2
```

This record is committed after the check, so the tree that integrates
differs from I only in this file, `evidence.md`.

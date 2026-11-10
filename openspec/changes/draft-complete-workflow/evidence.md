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

# Evidence: draft-execute-workflow

W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder. Command outputs are under
`evidence/`. Captured outputs have trailing whitespace stripped for the
checkpoint whitespace check; nothing else in them is changed.

## Execute admission

- **Orchestrator:** Execute session at
  `change/draft-execute-workflow@0ce224fa`, `claude-bridge/claude-opus-5-5`
  high (worker role, change overlay), Paseo agent
  `be4cd1b4-cbc1-49fb-9372-f760c1745cbe`, Pi session
  `01a1c14b-390b-7184-945a-664a391a3490`.
- **OpenSpec preflight:** `node .openspec-kit/bin/openspec-preflight.mjs
  --change draft-execute-workflow` returned `ok: true`, `status: ready`,
  OpenSpec 1.14.1 (required 1.14.1), Doctor healthy with no status entries,
  placement `placed-here` at `0ce224fa`, worktree clean.
- **Plan stability:** `git diff --stat 9657d093 HEAD -- C/sittings/` is
  empty. The commits after the reviewed commit, `c8803f8f` and `0ce224fa`,
  are the Plan Review records in `plan-review.md`. Merge base with `main`
  is `d4fadebb`, equal to `main`.
- **Record order (design D2 steps 1, 3 and 5):** the orchestrator commits
  its own records (`C/tasks.md`, `C/evidence.md`, `C/evidence/`) before
  each launch and takes `B` after that commit. It keeps each launch record
  under `/tmp/dew-orch/` until the sitting passes step 5, then writes it
  here with the check.

## 1.1 Models and start state

- `paseo provider models pi` (exit 0; output in
  `evidence/base/provider-models-pi.txt`) lists
  `claude-bridge/claude-fable-5-1` (line 59) and
  `claude-bridge/claude-opus-5-5` (line 61). Both D1 slugs are available.
- Worktree clean on `change/draft-execute-workflow` at `0ce224fa`
  (`git status --porcelain` empty before this record).

## 1.2 Base counts

From W and K at `0ce224fa`, `2>&1` (outputs and exit codes in
`evidence/base/`). The orchestrator's read-only check script lives outside
the repository at `/tmp/dew-orch/checks.sh`; the evidence is these outputs.

| Check | Normal | Strict |
| --- | --- | --- |
| planning | 7 problems, 3 warnings | 7 problems, 3 warnings |
| frame | 11 problems, 42 warnings | 12 problems, 42 warnings |
| change | 0 problems, 25 warnings | 23 problems, 25 warnings |
| review | 0 problems | 0 problems |
| execute | no ledger | no ledger |

- `git diff --quiet d4fadebb -- openspec-kit2/`: exit 0.
- `check-framework.mjs`: exit 0, 41 `ok` lines, no other lines.
- `check-server.mjs`: exit 0, 0 problems; `/api/data` 13 actions,
  0 problems; `/api/drafts` 4 actions, 0 problems. No loopback server left
  running. The one loopback Node listener (`127.0.0.1:8770`,
  `gateway.mjs`, started 2026-10-23) predates this run and is not this
  change's effect.

Result: **equal to design D6.**

## 1.3 Task approval

- **Owner-approved task text (`governed-work`, "Work transitions launch
  with owner-approved task text"): passed.** The owner's words: "execute",
  in answer to Plan Review's stable return asking for a yes that approves
  the five task files at `9657d093` verbatim, with their model pairs, and
  starts Change Execute (`plan-review.md`, round 2, "Execution approval",
  recorded at `0ce224fa`). The approved files, verbatim at reviewed commit
  `9657d093` (blob ids unchanged at `0ce224fa`):
  - `sittings/s1-converter.md` (blob `d68a70d801c3`)
  - `sittings/s2-distiller.md` (blob `fda85e7d2a1c`)
  - `sittings/s3-audit.md` (blob `192c57141b49`)
  - `sittings/r1-audit-remediation.md` (blob `5f29be1765e7`)
  - `sittings/r2-owner-answers.md` (blob `2f201332e8a9`)

  with their model pairs in design D1: S1 Opus 5.5 medium, S2 Fable 5.1
  high, S3 Opus 5.5 high, R1 Fable 5.1 high, R2 Fable 5.1 medium.
- **Separate ask before each launch, model pair included: waived.** The
  owner's words: "If I pre-approve it in the plan, I shouldn't have to
  approve it again." (proposal, Origin; design D2). Recorded as waived, not
  passed. The orchestrator asks no further yes.

## 2.1 and 2.2 S1: converter, passes 0, 1 and 2a

- **B:** `03486874` (after the orchestrator's record commit; worktree
  clean). Start state: the 1.2 base counts. Only `C/` records changed since
  then, and no checker reads them.
- **Launch command** (2026-11-09T17:13:21Z, Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/draft-execute-workflow/sittings/s1-converter.md \
    --model claude-bridge/claude-opus-5-5 --thinking medium --task-source owner \
    --approval "execute, approving the task files at 9657d093; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again."
  ```

- **Helper result** (`evidence/s1/helper-result.json`): exit 0,
  `status: launched`, `reason: packet-delivered`, one attempt
  (`started`), selection `owner-named`, requested
  `pi` / `claude-bridge/claude-opus-5-5` / `medium`, workspace
  `wks_c3bd197af09b9146`, session `61683a0e-0f2e-4404-a3b9-6ea29260341c`
  ("Work #1 [181153c7]").
- **Observed model** (`paseo inspect`, after launch and when idle):
  `pi`, `claude-bridge/claude-opus-5-5`, `medium`, cwd this worktree. Equal
  to D1.
- **Wait calls:** 1 (`paseo wait <id> --timeout 3300 --json`); nothing
  between waits; 2 `inspect` calls.
- **Commits after B** (8): `2b8b0b5a` S1 pass 0; `b60a9adf`, `0037d9fc`,
  `61c69aa1`, `be68b0e0`, `7ea53a20`, `a784818f` S1 pass 1-2a (one per
  source file: the five files and the two `agent-action-runtime`
  headings); `9324ed6f` S1 done, passes 0-2a.
- **Files:** `W/conversion/execute/sources.txt` (5 whole files and the two
  register-named `agent-action-runtime` headings, each with a comment
  naming its register entry), `ledger.md` (658 rows: 435 skeleton, 223
  split, 0 appended; 77 `review:`; 5 `step:*`), `progress.md` (passes 0 to
  2a done, the S1 → S2 handoff note) and `catalogue-additions.md` (new; it
  redeclares `command:integration-check` so the execute rows resolve, as
  the handoff note records).
- **Paths:** `git diff --name-only B HEAD` lists only `W/STATUS.md`,
  `W/conversion/drift/register.md` and `W/conversion/execute/` (4 files):
  within S1's permission. Worktree clean.
- **Row-level check:** `W/STATUS.md` changes only the checkpoint line (the
  execute ledger reads `d4fadebb`), the workflow table's execute row (split
  from "execute, complete", as the task says; the complete row keeps its
  text) and the Next step. The register's diff appends one A1b Note to each
  of the five entries in design D3 and changes nothing else.
- **Checks** (outputs in `evidence/s1/`):

  | Ledger | Normal | Strict | D6 / expected |
  | --- | --- | --- | --- |
  | execute | 0 problems, 0 warnings | 82 problems | normal 0 expected; strict is S2's |
  | planning | 7 problems, 3 warnings | 7, 3 warnings | equal |
  | frame | 11 problems, 42 warnings | 12, 42 warnings | equal |
  | change | 0 problems, 32 warnings | 23, 32 warnings | problems equal; warnings 25 → 32 |
  | review | 0 problems, 9 warnings | 0, 9 warnings | problems equal; warnings 0 → 9 |

  The changed warning counts are cross-ledger warnings that the new
  execute ledger adds. Each names an execute row placed on another
  workflow's existing step that that workflow's distillation does not cite:
  change 7 (R209b, R210 to R214, R268a, to `change.write` › `write-plan`);
  review 9 (R76c, R95b, R99c, R114, R133c, R142, R143c, R148a, R250c, to
  `review.delivery` and `review.dispose` steps and routes). These are the
  rows design D4 holds for another workflow. D5's stop is on problem
  counts, which are unchanged. Automated Evidence 2 explains the final
  warning counts.
- **K:** `git diff --quiet d4fadebb -- openspec-kit2/` exit 0;
  `check-framework.mjs` exit 0, 41 `ok` lines; `check-server.mjs` 0
  problems (`/api/drafts` 4 actions). No framework server left running.

Result: **S1 passed design D2 step 5.** The session is left idle.

## 3.1 and 3.2 S2: distiller, passes 2b, 3, 4a and 4b

- **B:** `1d3aba46` (after the orchestrator's record commit for S1;
  worktree clean). Start state: the S1 check counts (`evidence/s1/`).
- **Launch command** (2026-11-09T17:33:09Z, Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/draft-execute-workflow/sittings/s2-distiller.md \
    --model claude-bridge/claude-fable-5-1 --thinking high --task-source owner \
    --approval "execute, approving the task files at 9657d093; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again."
  ```

- **Helper result** (`evidence/s2/helper-result.json`): exit 0,
  `status: launched`, `reason: packet-delivered`, one attempt (`started`),
  selection `owner-named`, requested `pi` /
  `claude-bridge/claude-fable-5-1` / `high`, session
  `68c1e398-3eb3-448c-bc69-cdeedce7c8e3`.
- **Observed model** (`paseo inspect`, after launch and when idle): `pi`,
  `claude-bridge/claude-fable-5-1`, `high`. Equal to D1.
- **Wait calls:** 1; nothing between waits; 2 `inspect` calls.
- **Commits after B** (5, in order): `fa5e5b52` S2 pass 2b; `9e9fa4a3`
  S2 pass 3; `a0008c14` S2 pass 4a; `113723f7` S2 pass 4b; `89442075` S2
  done, passes 2b-4b.
- **Files:** `W/drafts/execute.md` (actions `change.execute` and
  `execute.worker`, and the rule `evidence.live-behaviour-check` drafted
  whole; no new fact, command, information or profile item);
  `W/drafts/execute.mapping.md` (element tables, held items H-R1 to H-R3,
  H-I1 to H-I3, H-T1 to H-T6 and H-K9 to H-K11, item 7's pair, the four
  documentation-family regression scenarios, the stop rows against
  `execution-stop`, departures D1 to D9, questions Q1 to Q6);
  `W/conversion/execute/distillation.md` (52 groups; Part F cites or absorbs
  the 59 held rows: planning 1, frame 27, change 27, review 4);
  `catalogue-additions.md`, `for-owner.md` (0 conflicts, Q1, Q2,
  assumptions A1 to A3, tooling T1), `ledger.md` (662 rows) and
  `progress.md` (the sample, the cross-check and the S2 → S3 note).
  Templates under `W/drafts/templates/`: new `change-ledger/evidence.md`,
  `change-ledger/blocker.md`, `change/tasks.md`,
  `examples/change-ledger/evidence.md` and `examples/timeline.md`;
  modified A1a-drafted `examples/change-ledger-run.md`.
- **Paths:** `git diff --name-only B HEAD` lists 16 files, all in S2's
  permission. No change to `W/drafts/review.md`, `W/drafts/review.mapping.md`,
  A1a's review templates, `W/bin/`, `W/docs/`, `W/history/` or
  `openspec-kit2/`. Worktree clean.
- **Row and cell checks:**
  - `W/STATUS.md`: only the execute row and the Next step changed.
  - Change and frame ledgers, compared with `d4fadebb` by table cell
    (`evidence/s2/ledger-cells-since-d4fadebb.txt`; script
    `/tmp/dew-orch/ledger-cells.mjs`): non-row lines identical, row counts
    unchanged (720 and 2,656), and only R225 to R235, R237 to R248
    (change) and R475b (frame) changed, each in Destination and Note only.
  - Each of the 24 names a step drafted in `W/drafts/execute.md`: change
    R225 and R226 `execute.worker` › `do-task`; R227 to R235 and R237 to
    R248 `execute.worker` › `is-each-task-done`; frame R475b
    `change.execute` › `are-the-tasks-done`. No row was left.
- **Sample and cross-check** (from `progress.md`): pass 2b sample seed
  `20261110`, 22 of 445 eligible rows, 0 corrections; the converter's named
  judgment calls confirmed. Consistency cross-check: consistent, no
  correction.
- **Checks** (outputs in `evidence/s2/`):

  | Ledger | Normal | Strict | Expected (D6 after S2) |
  | --- | --- | --- | --- |
  | execute | 0 problems, 0 warnings | 0 problems | 0 and 0 |
  | planning | 7 problems, 3 warnings | 7, 3 warnings | 7 and 7 |
  | frame | 11 problems, 42 warnings | 11, 42 warnings | 11 and 11 |
  | change | 0 problems, 32 warnings | 0, 32 warnings | 0 and 0 |
  | review | 0 problems, 9 warnings | 0, 9 warnings | 0 and 0 |

  The warning counts are unchanged since S1: the same 7 change and 9 review
  cross-ledger warnings recorded there.
- **K:** `git diff --quiet d4fadebb -- openspec-kit2/` exit 0;
  `check-framework.mjs` exit 0, 41 `ok` lines; `check-server.mjs` 0
  problems, `/api/drafts` 6 actions, 0 problems. No framework server left
  running.

Result: **S2 passed design D2 step 5.** The session is left idle.

## 4.1 and 4.2 S3: fresh audit 5a and owner sheet 5b

- **B:** `569cd91f` (after the orchestrator's record commit for S2;
  worktree clean). Start state: the S2 check counts (`evidence/s2/`).
- **Launch command** (2026-11-09T18:20:51Z, Bash time limit 700 s), a new
  session:

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/draft-execute-workflow/sittings/s3-audit.md \
    --model claude-bridge/claude-opus-5-5 --thinking high --task-source owner \
    --approval "execute, approving the task files at 9657d093; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again."
  ```

- **Helper result** (`evidence/s3/helper-result.json`): exit 0,
  `status: launched`, `reason: packet-delivered`, one attempt (`started`),
  selection `owner-named`, requested `pi` /
  `claude-bridge/claude-opus-5-5` / `high`, session
  `b9e1f204-c3f5-48d3-bb2e-94f1ef38e6be`.
- **Observed model** (`paseo inspect`, after launch and when idle): `pi`,
  `claude-bridge/claude-opus-5-5`, `high`. Equal to D1.
- **Wait calls:** 1; nothing between waits; 2 `inspect` calls.
- **Commit after B** (1): `10f9cf6a` S3 audit and owner sheet.
- **Paths:** `git diff --name-only B HEAD` lists only `W/STATUS.md`,
  `W/conversion/execute/audit.md`, `for-owner.md` and `progress.md`. In
  `W/STATUS.md`, only the execute row and the Next step changed. Worktree
  clean.
- **Audit** (`W/conversion/execute/audit.md`): parts 1 to 11 and the
  remediation list. Sample seed `20261109`, 44 of 437 eligible rows, 1 miss
  (R165, a condition lost); 39 drafted elements checked, 0 without support;
  3 conditions lost; 2 replay differences with no departure. Part 9
  replays A1a's Execute run through D7's three points: S2 and S3 stopped
  and resumed (events 1 and 2); the stopped orchestrator and the fresh
  Execute session (event 3, item 9: "Matches"); and the Change Review
  round 1 correction re-entry (event 4). Part 10 is the item-31 case,
  labelled "Constructed, not observed". Remediation list: AF-1 to AF-11,
  6 material (AF-1 to AF-6) and 5 minor; 8 mechanical and 3 judgment; 2
  need the owner (AF-5 and AF-6, as questions 3 and 4).
- **Owner sheet** (`for-owner.md`): rewritten; **Questions for the owner**
  1 to 4, each with a recommendation; an empty **Owner answers** heading.
- **Checks** (outputs in `evidence/s3/`): execute 0 and 0 (no warnings);
  planning 7 and 7; frame 11 and 11; change 0 and 0 (32 warnings); review
  0 and 0 (9 warnings). Unchanged from S2. K: `openspec-kit2/` unchanged,
  `check-framework.mjs` exit 0 with 41 `ok` lines, `check-server.mjs` 0
  problems (`/api/drafts` 6 actions).
- **Whitespace, noted for task 7.6:** `git diff --check` against the merge
  base reports trailing whitespace at `audit.md` lines 74 and 114, and a
  new blank line at the end of `W/conversion/execute/progress.md` (from S2,
  kept by S3). These are not D2 step 5 conditions. The orchestrator makes
  a whitespace-only correction before the delivery checkpoint, after the
  last sitting, and records it.

Result: **S3 passed design D2 step 5.** The session is left idle.

## 5.1 R1: remediation of the audit's material findings

- **Needed:** yes. The S3 audit lists 6 material findings (AF-1 to AF-6).
- **B:** `8c1397f8` (after the orchestrator's record commit for S3;
  worktree clean). Start state: the S3 check counts (`evidence/s3/`).
- **Launch command** (2026-11-09T19:13:35Z, Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/draft-execute-workflow/sittings/r1-audit-remediation.md \
    --model claude-bridge/claude-fable-5-1 --thinking high --task-source owner \
    --approval "execute, approving the task files at 9657d093; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again."
  ```

- **Helper result** (`evidence/r1/helper-result.json`): exit 0,
  `status: launched`, `reason: packet-delivered`, one attempt (`started`),
  selection `owner-named`, requested `pi` /
  `claude-bridge/claude-fable-5-1` / `high`, session
  `b7d24d98-61be-4793-829c-f4932e615493`.
- **Observed model** (`paseo inspect`, after launch and when idle): `pi`,
  `claude-bridge/claude-fable-5-1`, `high`. Equal to D1.
- **Wait calls:** 1; nothing between waits; 2 `inspect` calls.
- **Commits after B** (11): `02adc30d` AF-1; `87e7f9bf` AF-2; `8644b922`
  AF-3; `7e057c19` AF-4; `ad7e97f3` AF-7; `8fa591df` AF-8; `e2c43b5a` and
  `c2d9eeb3` AF-9; `2f212ee0` AF-10; `ffb212c4` AF-11; `e3eabd6a` R1 done.
- **Paths:** `git diff --name-only B HEAD` lists `W/STATUS.md` (only the
  execute row and the Next step), `W/conversion/execute/` (`audit.md`,
  `distillation.md`, `for-owner.md`, `progress.md`), `W/drafts/execute.md`,
  `W/drafts/execute.mapping.md` and `W/drafts/templates/change-ledger/evidence.md`
  (drafted by S2). All are in R1's permission. Worktree clean.
- **Audit:** only added lines (0 removed), under the new heading
  "Remediation R1": AF-1 to AF-4 and AF-7 to AF-11 `Remediated:` with file
  and commit; AF-5 and AF-6 `Left: material`, needing the owner's answers
  to Q3 and Q4.
- **Owner sheet:** AF-5 and AF-6 are Questions for the owner 3 and 4, each
  with its recommendation and R1's reading. Questions 1 and 2 are
  unchanged. The "Remediation needed first" line reads done. Conflicts:
  none (three apparent conflicts are classified as already decided).
- **Change and frame ledgers**, compared with `d4fadebb` by table cell
  (`evidence/r1/ledger-cells-since-d4fadebb.txt`): unchanged since S2. Only
  the 24 held rows differ, in Destination and Note.
- **Checks** (outputs in `evidence/r1/`): execute 0 and 0 (no warnings);
  planning 7 and 7; frame 11 and 11; change 0 and 0 (32 warnings); review
  0 and 0 (9 warnings), equal to D6 after S2. K: `openspec-kit2/`
  unchanged, `check-framework.mjs` exit 0 with 41 `ok` lines,
  `check-server.mjs` 0 problems (`/api/drafts` 6 actions).
- **Whitespace, for task 7.6:** the trailing whitespace at `audit.md` lines
  74 and 114 remains. R1 removed the blank line at the end of
  `progress.md`.

Result: **R1 passed design D2 step 5.** The session is left idle. Two
material findings wait for the owner's answers (task 6.1).

## 6.1 Owner stop (design D5)

- **Stop:** after R1, `W/conversion/execute/for-owner.md` held four
  questions for the owner (Q1 to Q4) and no conflict. The orchestrator
  stopped at `28ca9461` and presented each question with its
  recommendation.
- **Exchange:** the owner asked for the practical consequences of Q1, Q2
  and Q4, which were given. They asked how the action framework handles
  the footer and the task progress lines, which was answered from
  `openspec-kit2/docs/rule-mechanics.md` and the drafts. They widened Q3
  into a general rule for every worker session, and approved the
  orchestrator's written record of it.
- **Answers:** recorded verbatim under **Owner answers** in `for-owner.md`,
  commit `ad82d440` ("draft-execute-workflow: owner answers"). Q1, Q2 and
  Q4 accept the recommendations; Q3 gives new wording (the approved record,
  option (a)). No question was deferred.

## 6.2 R2: the owner's answers applied

- **Needed:** yes. Q3 gives new wording and Q4's recommendation was not
  yet in the drafts.
- **B:** `ca0bf131` (after the orchestrator's record commit for 6.1;
  worktree clean).
- **Launch command** (2026-11-09T19:40:52Z, Bash time limit 700 s):

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work \
    --task-file openspec/changes/draft-execute-workflow/sittings/r2-owner-answers.md \
    --model claude-bridge/claude-fable-5-1 --thinking medium --task-source owner \
    --approval "execute, approving the task files at 9657d093; per-launch ask waived: If I pre-approve it in the plan, I shouldn't have to approve it again."
  ```

- **Helper result** (`evidence/r2/helper-result.json`): exit 0,
  `status: launched`, `reason: packet-delivered`, one attempt (`started`),
  selection `owner-named`, requested `pi` /
  `claude-bridge/claude-fable-5-1` / `medium`, session
  `c5afc18d-8561-4e6c-96d0-506297091e1e`.
- **Observed model** (`paseo inspect`, after launch and when idle): `pi`,
  `claude-bridge/claude-fable-5-1`, `medium`. Equal to D1.
- **Wait calls:** 1; nothing between waits; 2 `inspect` calls.
- **Commits after B** (5): `0caad728` question 1; `ba8d5cf7` question 2;
  `b9f520cb` question 3; `bdf4db00` question 4; `f886ba44` R2 done.
- **Paths:** `W/STATUS.md` (only the execute row and the Next step),
  `W/conversion/execute/` (`audit.md`, `distillation.md`, `for-owner.md`,
  `ledger.md`, `progress.md`), `W/drafts/execute.md`,
  `W/drafts/execute.mapping.md` and
  `W/drafts/templates/change-ledger/evidence.md`. All are in R2's
  permission. No change to the change or frame ledgers since B. Worktree
  clean.
- **Answers:** each question has an `Applied:` line. Q1 and Q2: no draft
  change, the decision recorded in the Notes. Q3: the approved record,
  items 1 to 3, is in `change.execute` › `delegate-tasks` word for word
  (each item's text found once in `drafts/execute.md` and once in the
  mapping), and is held for `work.delegation` as H-R4 for A4b; departure
  D11. Q4: one agent-wording sentence in `are-the-tasks-done`, the
  evidence template's Result line, and H-K13 for `execution-stop` (held
  for A4b; `drafts/review.md` untouched); departure D12.
- **Owner sheet:** the **Owner answers** section is byte-identical to
  `ad82d440`. No pre-answer position remains outside the questions. One
  imprecision, for Change Review: the sheet's introduction says the owner
  "answered Q3 with your own wording". The Q3 record is the orchestrator's
  wording, approved by the owner as written, as **Owner answers** states.
- **Checks** (outputs in `evidence/r2/`): execute 0 and 0 (no warnings);
  planning 7 and 7; frame 11 and 11; change 0 and 0 (32 warnings); review
  0 and 0 (9 warnings), equal to D6 after S2. K: `openspec-kit2/`
  unchanged, `check-framework.mjs` exit 0 with 41 `ok` lines,
  `check-server.mjs` 0 problems (`/api/drafts` 6 actions).

Result: **R2 passed design D2 step 5.** The session is left idle.

## 7.1 HANDOFF and STATUS marks (Automated Evidence 5)

- **HANDOFF §c** (`W/HANDOFF.md`): items 7 (execute pair), 8, 9 (execute
  part), 14 (execute part), 31 and 43 (b) each gained an italic A1b
  sentence with its locators, as A1a marked its items. A new italic line
  after A1a's documentation-family line gives the execution part. No other
  HANDOFF line changed.
- **STATUS** (`W/STATUS.md`): a section "Execute workflow drafted (2026-11,
  roadmap item A1b)", after A1a's, with the sittings, their models, the
  commits, the owner's answers and the counts. The change and review
  warnings it names were checked against `evidence/r2/`: change 7 (execute
  R209b to R214 and R268a on `change.write` › `write-plan`), review 9.

Automated Evidence 5, each item of the proposal's "What the drafts must
settle" with its locator (W-relative; line numbers at this commit):

| Item | Locator | Result |
| --- | --- | --- |
| The 24 held rows | change R225, R226 → `execute.worker` › `do-task` (`drafts/execute.md:91`); R227 to R235, R237 to R248 → `is-each-task-done` (`:94`); frame R475b → `change.execute` › `are-the-tasks-done` (`:22`). Cell diff since `d4fadebb`: `evidence/r2/ledger-cells-since-d4fadebb.txt` | each names a drafted step |
| Item 8, `task` on evidence | `drafts/templates/change-ledger/evidence.md:17`; example `examples/change-ledger/evidence.md:18`; H-I1 | pass |
| Item 9, verify not redo | `drafts/execute.md:23` (`are-the-tasks-done`) | pass |
| Item 31 | `change.execute` (`:7`), `execute.worker` (`:76`); revised-plan re-entry `:23` (D3, D12, H-K13); stop rows against `execution-stop`: `drafts/execute.mapping.md:114` | pass |
| A3 fold answer (6) | `verify-units` (`drafts/execute.md:45`) produces the Verification section; task 2 entry's Verification section `examples/change-ledger/evidence.md:39`; timeline entry 11 (`examples/timeline.md:29`) names each entry's Verification section; neither file, nor `examples/change-ledger-run.md`, has a separate `verify-units` review entry | pass |
| Item 14, execute part | evidence template Result, `drafts/templates/change-ledger/evidence.md:27`–`29` (supported within tested conditions, contradicted, inconclusive, superseded; passed, delegated, not applicable, waived, not verified; a permitted correction's change and reason); H-I3 | pass |
| Item 43 (b) | the same Result lines; tasks template `drafts/templates/change/tasks.md:16` (Documentation section; H-T3, path open as mapping Q5 for C1) | pass |
| Item 7, execute pair | blocker template `of:` line `drafts/templates/change-ledger/blocker.md:18`; disposition's `of` in A1a's `review-disposition.md:16`; `drafts/execute.mapping.md:94` | pass |
| Documentation-family criteria | `verify-units` (`drafts/execute.md:45`); the four scenarios, `drafts/execute.mapping.md:105`–`110`, each met by `verify-units` | pass |
| The 59 held rows of other ledgers | `conversion/execute/distillation.md` Part F (`:331`): every row of design D4's table (planning 1, frame 27, change 27, review 4) is named as cited or absorbed; checked by script `/tmp/dew-orch/held59.mjs` and by reading Part F | pass |
| Drift register | S1's Notes on the five entries naming A1b (`evidence/s1/`, section 2.1 and 2.2 above) | pass |

Result: **Automated Evidence 5 passes.**

## 7.2 Owner wording, consistency and the sheet (Automated Evidence 8)

- **Card wording, by exact match** (`evidence/final/owner-wording.txt`;
  script `/tmp/dew-orch/owner-wording2.mjs`). Every prose sentence of the
  `change.execute` and `execute.worker` cards in `framework.md` at
  `d4fadebb` was tested as a substring of `W/drafts/execute.md`: 29
  sentences. The purposes, step texts, `recovery.bounded` and
  `work.delegation` paragraphs, Options, Blocked if, the first tasks done
  Information line, the return Information and both dated Notes match
  exactly: 27. The 2 not carried are recorded departures, not wording
  changes:
  - the delegate route's Information ("passes `change`: the tasks handed
    over, with the plan they come from"): the route is gone under D1, and
    `delegate-tasks`' `Passes` line states its content in schema form;
  - the tasks done route's "writes `change-ledger`: evidence entries":
    moved to Records under D2 and held item H-K11.
- **The owner's Q3 record:** items 1 to 3 are in `delegate-tasks` with the
  words exact. The record's `**` bold markers are not carried (formatting,
  not words). The agent wording beside them is marked as draft agent
  wording in the mapping (`delegate-tasks` row) and departure D11. Q1, Q2
  and Q4 accept recommendations whose text is agent wording, and the drafts
  carry it.
- **Consistency:** S2's cross-check in `progress.md` reports consistent,
  with no correction. S3's re-check (`audit.md` §8) found the wording
  differences AF-1, AF-2 and AF-9, all marked `Remediated:` by R1. The Q4
  text agrees across `are-the-tasks-done` (`drafts/execute.md:23`), the
  evidence template's Result (`drafts/templates/change-ledger/evidence.md:29`),
  H-I3, H-K13 and the stop table (`drafts/execute.mapping.md:124`).
  `W/drafts/review.md` and `review.mapping.md` are unchanged since
  `9657d093`.
- **`for-owner.md`:** no pre-answer position is stated as current. Every
  question has an `Applied:` line; departures D11 and D12 and the counts
  read as after R2. Points for Change Review (none is a D5 stop):
  - the introduction says "Nothing on this sheet waits for a decision",
    and assumption A3 says it is "still awaiting your word". A3 (no
    re-entry step, so the 2026-10-26 Note's "Open for the execute
    workflow's pass 0" sentence stays) was never asked as a question; it
    reaches the owner at Human Acceptance 1;
  - the introduction says the owner "answered Q3 with your own wording".
    The record is the orchestrator's wording, approved as written;
  - `drafts/execute.mapping.md`'s open questions use Q3 and Q4 twice
    (owner questions and C1 tooling questions);
  - `conversion/execute/distillation.md`'s "Awaiting the owner" still
    reads as S2 left it (Q1 and A1 to A3 only). That file is evidence, not
    the sheet.

Result: **Automated Evidence 8 passes**: no unrecorded wording difference,
no unrecorded contradiction, and no pre-answer position left as current.

## 7.3 Mapping checks and the 24 rows (Automated Evidence 1 and 2)

Run on the tree at `9c68c76a` plus the uncommitted 7.2 records, which
touch only `C/` (outputs in `evidence/final/`).

| Ledger | Normal | Strict | Expected (D6 after S2) |
| --- | --- | --- | --- |
| execute | 0 problems, 0 warnings | 0 problems, 0 warnings | 0 and 0 |
| planning | 7 problems, 3 warnings | 7, 3 warnings | 7 and 7 |
| frame | 11 problems, 42 warnings | 11, 42 warnings | 11 and 11 (strict 12 at base) |
| change | 0 problems, 32 warnings | 0, 32 warnings | 0 and 0 (strict 23 at base) |
| review | 0 problems, 9 warnings | 0, 9 warnings | 0 and 0 |

- **Warnings, each named:** the execute checker reports none. Change
  rose from 25 at base to 32. The 7 new warnings are execute rows R209b,
  R210 to R214 and R268a on `change.write` › `write-plan`, which the
  change distillation does not cite; they are held for A4b (mapping, rows
  held for other workflows). Review rose from 0 to 9. All 9 are execute
  rows on review steps (R76c, R114, R142 on `review.dispose` ›
  `verify-each-finding`; R99c `rework`; R133c `revise-sequence`; R95b,
  R143c, R148a `review.delivery` › `read-delivery`; R250c
  `review-delivery`), cited by the execute distillation's Part C as
  held for those actions. Planning and frame warnings are unchanged from
  base.
- **The 24 rows:** `git diff --numstat d4fadebb HEAD` gives the change
  ledger 23 lines and the frame ledger 1. By table cell
  (`evidence/final/ledger-cells-since-d4fadebb.txt`): non-row lines
  identical, row counts unchanged (720 and 2,656), and exactly 24 rows
  changed, in Destination and Note only: change R225 to R235 and R237 to
  R248, frame R475b.

Result: **Automated Evidence 1 and 2 pass.**

## 7.4 K checks (Automated Evidence 3)

- `git diff --quiet d4fadebb -- openspec-kit2/`: exit 0.
- `check-framework.mjs`: exit 0, 41 lines, all `ok`.
- `check-server.mjs`: 0 problems; `/api/drafts` 200, 6 actions (the
  four review actions and the two execute actions), 0 problems;
  `/api/data` 13 actions, 0 problems; `PUT /api/data` 405 (read-only).
- **Servers:** none left running by these checks. The only
  `framework-server.mjs` process (port 8765 on the tailnet address) is a
  systemd user service started 2026-10-28 from the main checkout
  (`~/Dev/openspec-governance-kit/openspec-kit2`), not from this
  worktree. The loopback `node` listener on 8770 is the unrelated
  `gateway.mjs` recorded at 1.2.

Result: **Automated Evidence 3 passes.**

## 7.5 Replay and sitting records (Automated Evidence 4 and 6)

**Automated Evidence 4** (`W/conversion/execute/audit.md`, from the fresh
S3 sitting):

- §9 replays A1a's Execute run (archived change
  `2026-11-09-draft-review-workflow`) through the drafts and covers design
  D7's three points:
  - S2 and S3 stopped and resumed (events 1, 2 and 5);
  - the orchestrator stopped at task 4.2 and a fresh session resumed,
    testing item 9 (event 3, matches);
  - the Change Review round 1 correction re-entered Execute (event 4).
- §10 walks item 31 on a case headed "Constructed case (item 31), labelled
  as such" and marked "*Constructed, not observed.*", separate from the
  replay. It covers what stays and what is reverted, and `execution-stop`.
- §1, §2 and §5 cover the coverage sample (44 rows, seed 20261109),
  drafts-to-rows and the cross-ledger check.
- **After remediation:** the replay's two differences with no departure
  are AF-5 (event 1; R2, departure D11) and AF-10 (event 4; R1). The
  constructed case's gap is AF-6 (R2, D12). All 11 findings carry a
  `Remediated:` line (R1 lists nine, R2 two), so no minor finding is left.
  Event 2's "resume in place becomes re-entry" is read by the audit as K's
  intent (no resume point), not a difference.
- The execute checker is still 0 problems and 0 warnings (7.3).

Result: **Automated Evidence 4 passes.**

**Automated Evidence 6:**

| Sitting | Launch command, pair (D1) | Session | Observed | Wait calls | Commits in `evidence.md` | Path and cell check |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | 2.1: `--model claude-bridge/claude-opus-5-5 --thinking medium` | `61683a0e-…` | pi, Opus 5.5, medium | 1 | 8 | 2.2 passed |
| S2 | 3.1: `claude-fable-5-1`, `high` | `68c1e398-…` | pi, Fable 5.1, high | 1 | 5 | 3.2 passed (24 rows only) |
| S3 | 4.1: `claude-opus-5-5`, `high` | `b9e1f204-…` | pi, Opus 5.5, high | 1 | 1 | 4.2 passed |
| R1 | 5.1: `claude-fable-5-1`, `high` | `b7d24d98-…` | pi, Fable 5.1, high | 1 | 11 | 5.1 passed |
| R2 | 6.2: `claude-fable-5-1`, `medium` | `c5afc18d-…` | pi, Fable 5.1, medium | 1 | 5 | 6.2 passed |

Each sitting's section records the exact `session-handoff.mjs start
--work` command, the helper's result (`evidence/<s>/`), the counts and 2
`inspect` calls. Every requested pair matches design D1. Each section's
D2 step 5 check confirms only permitted paths changed, and that in
`W/STATUS.md`, the drift register and the change and frame ledgers only
the permitted rows or cells changed.

`W/conversion/execute/progress.md` names each sitting's commits, with two
limits, recorded for Change Review:

- A file cannot name the commit that contains it. Each sitting's closing
  commit, and S3's single commit `10f9cf6a`, are named only in
  `evidence.md`: S1 `9324ed6f`, S2 `89442075`, R1 `e3eabd6a`, R2
  `f886ba44`.
- S1's pass 0 commit `2b8b0b5a` is not named in `progress.md`; its pass 0
  row has no commit. `evidence.md` (2.1) names it.

Result: **Automated Evidence 6 passes for `evidence.md`.** `progress.md`
falls short of naming every commit, as stated above. This is not a
design D5 stop: no count, model or D2 step 5 check differs.

## 7.6 Boundaries, validation and whitespace (Automated Evidence 7)

- **Whitespace fix (orchestrator):** `git diff --check d4fadebb HEAD`
  found trailing whitespace on `W/conversion/execute/audit.md` lines 74
  and 114 (exit 2). Both were space-only lines inside list continuations
  (S3's text). They are now empty lines, so the rendering is unchanged:
  2 lines changed, no other edit to `audit.md`.
- **Merge base:** `git merge-base HEAD main` = `d4fadebb`, the plan's
  base.
- **Paths:** `git diff --cached --name-only d4fadebb` lists 132 paths
  (`evidence/final/paths-since-merge-base.txt`): `W/conversion/execute/` 7;
  `W/drafts/execute.md` and `execute.mapping.md`; `W/drafts/templates/` 6
  (5 added, plus A1a's drafted example `examples/change-ledger-run.md`
  changed); the change and frame ledgers (the 24 rows only, 7.3); the
  drift register (the Notes of the five A1b entries, 2.2); `W/STATUS.md`;
  `W/HANDOFF.md`, all hunks within §c (lines 41 to 111); this change
  folder 112. Every path is a Boundaries "Write only" path. Nothing under
  `openspec-kit2/`, `W/bin/`, `W/docs/`, `W/drafts/review*`, the roadmap
  files, `.openspec-kit/` or `.agents/`.
- **Validation:** `openspec validate draft-execute-workflow --strict`
  reports "Change 'draft-execute-workflow' is valid", exit 0. The CLI
  notes that `skip_specs` is set: no spec deltas.
- **Whitespace:** `git diff --cached --check d4fadebb`, on the staged tree
  that includes these records: exit 0.

Result: **Automated Evidence 7 passes.**

## 7.7 Pre-integration check

Run with `./osgk integration-check run` on the staged delivery (tree
below: `HEAD` `76565e2e` plus the 7.7 tick) before this record was added.
The log is at `/tmp/draft-execute-workflow-pre-integration.log`, outside
the repository (design D2), and is not copied into `evidence/`, so the
delivery checkpoint's tree differs from the checked tree only by this
record.

```text
pre-integration check: pass
tree: 9af173ea0ff94b5d72527b0d0b01d83e42ad8a2d
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 196295ms
summary: tests 556, pass 554, fail 0, cancelled 0, skipped 2, todo 0
pre-integration check: mode=full base=d4fadebbca6da3d05656a9878f7d5a52863c5ee5 (openspec/changes/draft-execute-workflow/model-roles.yaml changes kit behaviour)
```

Result: **pass**, exit 0, 196 s. The checkpoint commit that carries this
record contains the checked tree plus this section only.

## Delivery summary

- **Tasks:** 19 of 19 ticked.
- **Sittings:** S1, S2, S3, R1 and R2 ran with the models in design D1.
  Each passed its design D2 step 5 check. The owner's D5 stop (6.1) was
  answered, and R2 applied the answers.
- **Automated Evidence:** 1 to 8 pass (7.1 to 7.6). For 6, `progress.md`
  does not name every commit; see 7.5. Number 9, the cost record, belongs
  to Change Complete (tasks.md, Workflow follow-up).
- **Points for Change Review:**
  - the for-owner introduction's "answered Q3 with your own wording" and
    the open assumption A3 (7.2);
  - the two Q3/Q4 labels in the mapping's open questions (7.2);
  - the `progress.md` commit gaps (7.5).
- **Not done here:** Human Acceptance 1, the owner's read of the drafts,
  comes after Change Review.

## Change Review round 1 corrections

Change Execute (worker role, `claude-bridge/claude-opus-5-5` high), a new
session started from `60fd04f3` under the owner's approval of Change Review
round 1 (`findings.md`, Owner decision and Correction handoff). The work was
text corrections only. It launched no sitting, edited nothing under
`openspec-kit2/` and changed no plan, task file, design or proposal. Every
path it wrote is a Boundaries "Write only" path. W is
`roadmaps/action-framework-conversion/workspace/`.

| Item | What changed | Files |
| --- | --- | --- |
| CR1 | `execution-stop` (H-K13) now discards only the stopped units' own uncommitted edits. The delivered work, the ticks and the evidence entries, including the stopped units' drafted entries, stay for the transition commit, as A1a's definition already says. A stopped unit's drafted entry is kept, superseded where its task changed or went, and never verified. Drafted work that survived the stop is verified only against an unchanged task. The same meaning now appears in `are-the-tasks-done`, D12, the R151/R132 stop row, H-I3, the evidence template's stopped-unit line, for-owner D12, Q4 Applied and summary 4 (the quoted owner messages and the bracketed record are unchanged), HANDOFF items 9 and 31, and STATUS's Q4 line and execute row. G2's surviving statement and D12 in `distillation.md`, and the decision Notes of R64d and R151 in `ledger.md`, repeated the same sentence, so they were corrected too. The four remaining "worktree at its last commit" lines are historical records of what was proposed or done and are left as they stand: R1's recommendation as put to the owner (for-owner Q4), `progress.md`'s R1 "Left" paragraph, the audit's AF-6 remediation line, and R2's progress line, which now carries a CR1 pointer. | `W/drafts/execute.md`, `W/drafts/execute.mapping.md`, `W/drafts/templates/change-ledger/evidence.md`, `W/conversion/execute/{for-owner,distillation,ledger,progress}.md`, `W/HANDOFF.md`, `W/STATUS.md` |
| CR2, A3 | The for-owner introduction now says Q3 was answered by approving the orchestrator's record as written and that A3 was confirmed on 2026-11-09, so "Nothing on this sheet waits for a decision" is now true. A3 is marked confirmed. A new "Change Review round 1" block under Owner answers quotes the owner's words and records A3 and OA1. Only the drafted 2026-10-26 Note's "Open for the execute workflow's pass 0 …" sentence is removed; the drafting note records the confirmation, and the K card keeps the sentence until A4b. The mapping's Notes row and D3 are updated to match. HANDOFF item 31, STATUS's execute row, its Next step, and `progress.md`'s owner-answers and owner-review rows record the confirmation and the "approved as written" wording. | `W/conversion/execute/for-owner.md`, `W/drafts/execute.md`, `W/drafts/execute.mapping.md`, `W/HANDOFF.md`, `W/STATUS.md`, `W/conversion/execute/progress.md` |
| CR3 | S1's pass 0 commit `2b8b0b5a` is added to `progress.md`'s pass 0 row. As Stage 2 noted, the closing commits stay listed only here (a file cannot name the commit that contains it). | `W/conversion/execute/progress.md` |
| CR4 | The mapping introduction now reads R436–R439. The mapping's two C1 tooling questions are relabelled T1 and T2, matching the sheet's tooling T1 and T2; the two references in `progress.md` are updated, and no other file in W or C named them. STATUS's 59 held rows are named by ledger (planning 1, frame 27, change 27, review 4). `distillation.md`'s "Awaiting the owner" has a line saying the owner stop and the Owner answers supersede it. `delegate-tasks` is unchanged (the owner's approved Q3 record). | `W/drafts/execute.mapping.md`, `W/conversion/execute/progress.md`, `W/STATUS.md`, `W/conversion/execute/distillation.md` |
| OA1 | H-R4's placement column says the rule also applies when a route starts another action in a fresh session and that session stops or is lost without returning; the planner starting `change.execute` is the named case. H-R4's held text gains item 4: the owner's sentence verbatim and attributed, plus that it covers the planner starting `change.execute` as well as `execute.worker` and the research workers. D11 notes that A4b places this part for route-started sessions, possibly outside `work.delegation`. | `W/drafts/execute.mapping.md` |

Checks, run on the staged corrections:

- `W/bin/check-mapping.mjs`, normal and strict: planning 7 and 7, frame 11
  and 11, change 0 and 0, review 0 and 0, execute 0 and 0 problems (design
  D6).
- `git diff --quiet d4fadebb -- openspec-kit2/`: exit 0.
- `check-framework.mjs`: exit 0, 41 lines, all `ok`.
- `check-server.mjs`: exit 0, 0 problems; `/api/drafts` 6 actions,
  `/api/data` 13 actions, `PUT /api/data` 405. No server was left running.
  The listeners on 8770 (`gateway.mjs`) and 8765 (the systemd service)
  predate this run, as recorded at 7.4.
- `openspec validate draft-execute-workflow --strict`: valid (`skip_specs`).
- Whitespace: `git diff --cached --check d4fadebb` (the merge base): exit 0.
- Grep for "worktree at its last commit" in W: only the four historical
  lines listed under CR1 remain. No current-meaning carrier still says it.
- Pre-integration check: below.

### Pre-integration check (Change Review round 1 corrections)

I ran `./osgk integration-check run` on the staged corrections (tree
`279e8393`, before this record was added). The log is at
`/tmp/draft-execute-workflow-cr1-pre-integration.log`, outside the
repository (design D2). The correction checkpoint's tree differs from the
checked tree only by this record.

```text
pre-integration check: pass
tree: 279e8393c0fd2d188406db91560422b998430b0c
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 192089ms
summary: tests 556, pass 554, fail 0, cancelled 0, skipped 2, todo 0
pre-integration check: mode=full base=d4fadebbca6da3d05656a9878f7d5a52863c5ee5 (openspec/changes/draft-execute-workflow/model-roles.yaml changes kit behaviour)
```

Result: **pass**, exit 0, 192 s. `.osgk/integration-check.yaml` is
unchanged.

## Change Review count 2 round 1 correction

Change Execute (worker role, `claude-bridge/claude-opus-5-5` high), a new
session started from `740a2787` under the owner's direction OF1 ("It's a
genrnal rule applies to isolated reviewers as well. It's part of
recovery.") and the round 1 correction route ("That's ok sounds good"),
both recorded in `findings.md` (Change Review count 2, round 1). The work
was text corrections only. It launched no sitting, edited nothing under
`openspec-kit2/` and changed no plan, task file, design or proposal.
Every path it wrote is a Boundaries "Write only" path. W is
`roadmaps/action-framework-conversion/workspace/`.

| Item | What changed | Files |
| --- | --- | --- |
| OF1, H-R4 | The target is now rule `recovery.bounded` (draft), not `work.delegation`, attributed to the owner's "It's part of recovery." The placement is a paragraph "When a session stops or is lost." after "How to escalate", on a session that stops or is lost without returning. It applies to every session one action or step starts: delegated workers (`execute.worker`, the research workers, the review drafts' delegate steps), isolated reviewers (`review.worker`) and sessions a route starts (the planner starting `change.execute`). `work.delegation` gains nothing; A4b may link it. Items 1 to 4 are unchanged word for word, except that item 4's coverage sentence now reads "This covers the planner starting `change.execute`, `execute.worker`, the research workers and isolated reviewers." Item 5 adds the owner's words verbatim, attributed, with the typing slip marked `[sic]`. | `W/drafts/execute.mapping.md` |
| OF1, D11 | The general rule is held for `recovery.bounded` (OF1). A4b applies it to every delegating and isolating action, the review drafts included. The note "possibly outside `work.delegation`" is replaced with the owner's placement of the whole rule, the route-started part included. | `W/drafts/execute.mapping.md` |
| OF1, other current-state lines | Lines that named H-R4 as `work.delegation`'s addition now name `recovery.bounded`: STATUS's Q3 line (formerly line 359) and its execute row (two places), `drafts/execute.md`'s introduction and drafting note, `distillation.md`'s G5 statement and D11, R436's decision Note in `ledger.md`, and `progress.md`'s R2 Q3 line, which gains a retarget pointer. | `W/STATUS.md`, `W/drafts/execute.md`, `W/conversion/execute/{distillation,ledger,progress}.md` |
| OF1, owner sheet | A "Change Review count 2, round 1" entry under Owner answers quotes the owner's words and says what was applied. D11's line (line 46) and Q3's Applied line (line 67) now name `recovery.bounded`. | `W/conversion/execute/for-owner.md` |

Not changed, as the handoff says: `delegate-tasks`' text (the owner's
approved Q3 record), `drafts/execute.md`'s `Ref: rules work.delegation`
on `next-tasks` (the rule that step follows, not H-R4), and the historical
records: the quoted Q3 record at `for-owner.md` line 149, the round 1 OA1
block, the audit's AF-5 remediation line, `progress.md`'s R2 summary row,
and this file's earlier entries (6.2 and OA1).

Checks, run on the staged correction:

- `W/bin/check-mapping.mjs`, normal and strict: planning 7 and 7, frame 11
  and 11, change 0 and 0, review 0 and 0, execute 0 and 0 problems (design
  D6; planning and frame exit 1 on their existing problems, unchanged).
- `git diff --quiet d4fadebb -- openspec-kit2/`: exit 0 (K unchanged).
- `check-framework.mjs`: exit 0, 41 lines, all `ok`.
- `check-server.mjs`: exit 0, 0 problems; `/api/drafts` 6 actions,
  `/api/data` 13 actions, `PUT /api/data` 405. No server was left running.
  The listeners on 8770 and 8765 predate this run, as recorded at 7.4.
- `openspec validate draft-execute-workflow --strict`: valid (`skip_specs`).
- Whitespace: `git diff --cached --check d4fadebb` (the merge base): exit 0.
- Pre-integration check: below.

### Pre-integration check (Change Review count 2 round 1 correction)

I ran `./osgk integration-check run` on the staged correction (tree
`a9040cf9`, before this record was added). The log is at
`/tmp/draft-execute-workflow-of1-pre-integration.log`, outside the
repository (design D2). The correction checkpoint's tree differs from the
checked tree only by this record.

```text
pre-integration check: pass
tree: a9040cf91eabf2d7dfafae9c7af2cf42e5bca6c6
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 178238ms
summary: tests 556, pass 554, fail 0, cancelled 0, skipped 2, todo 0
pre-integration check: mode=full base=d4fadebbca6da3d05656a9878f7d5a52863c5ee5 (openspec/changes/draft-execute-workflow/model-roles.yaml changes kit behaviour)
```

Result: **pass**, exit 0, 178 s. `.osgk/integration-check.yaml` is
unchanged.

## Change Review count 3 round 1 correction

Change Execute (worker role, `claude-bridge/claude-opus-5-5` high), a new
session started from `0640da37` under the owner's direction OF2, approved
as "Agree. Except fable should be an option for extremely complex ,
ambiguous work requiring extraordinary discernment and judgment and
nuance", and the round 1 correction route ("That's ok sounds good"). Both
are recorded in `findings.md` (Change Review count 3, round 1). The work
was record-only. It launched no sitting and edited nothing under
`openspec-kit2/`. It changed no drafted step in `W/drafts/execute.md`, no
`model-roles` file, and no plan, task file, design or proposal. W is
`roadmaps/action-framework-conversion/workspace/`.

| Item | What changed | Files |
| --- | --- | --- |
| OF2, Q7 | New open question **Q7 (owner; A4b and C1)**, attributed (owner, 2026-11-09, Change Review count 3 round 1, OF2). It quotes the approval verbatim with the typing slips marked `[sic]`, holds the four points and the Fable amendment in substance, names the owners (A4b: points 1 to 3 and the same pair in `idea.research`; C1: the schema rule of point 2, the plan's marks in the tasks template H-T3, the `model-roles` levels of point 4) and points to `findings.md` count 3 for the owner's full words. | `W/drafts/execute.mapping.md` |
| OF2, D1 | One closing sentence: the owner has since directed that the pair become one delegate step (Q7, point 2), for A4b and C1; the draft keeps the pair until the schema rule exists. | `W/drafts/execute.mapping.md` |
| OF2, Context row | The `change.execute` Context row's note says that the card's `same` conflicts with K's transitions table row 11 and that the owner directed fresh (Q7, point 1), for A4b. | `W/drafts/execute.mapping.md` |
| OF2, owner sheet | A "Change Review count 3, round 1 (2026-11-09)" entry under Owner answers, in count 2's form: the approval words verbatim, the four points in plain words and what was applied. | `W/conversion/execute/for-owner.md` |
| OF2, STATUS | One line after the held-items line of the A1b execute section, naming Q7 and its owners. | `W/STATUS.md` |

Checks, run on the staged correction:

- `W/bin/check-mapping.mjs`, normal and strict: planning 7 and 7, frame 11
  and 11, change 0 and 0, review 0 and 0, execute 0 and 0 problems (design
  D6; planning and frame exit 1 on their existing problems, unchanged).
- `git diff --quiet d4fadebb -- openspec-kit2/`: exit 0 (K unchanged).
- `check-framework.mjs`: exit 0, 41 lines, all `ok`.
- `check-server.mjs`: exit 0, 0 problems; `/api/drafts` 6 actions,
  `/api/data` 13 actions, `PUT /api/data` 405. No server was left running.
- `openspec validate draft-execute-workflow --strict`: valid (`skip_specs`).
- Whitespace: `git diff --cached --check d4fadebb` (the merge base): exit 0.
- Pre-integration check: below.

### Pre-integration check (Change Review count 3 round 1 correction)

I ran `./osgk integration-check run` on the staged correction (tree
`05f88586`, before this record was added). The log is at
`/tmp/draft-execute-workflow-of2-pre-integration.log`, outside the
repository (design D2). The correction checkpoint's tree differs from the
checked tree only by this record.

```text
pre-integration check: pass
tree: 05f885863e0f04d70eb0933f292910d18c3df8bc
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 185763ms
summary: tests 556, pass 554, fail 0, cancelled 0, skipped 2, todo 0
pre-integration check: mode=full base=d4fadebbca6da3d05656a9878f7d5a52863c5ee5 (openspec/changes/draft-execute-workflow/model-roles.yaml changes kit behaviour)
```

Result: **pass**, exit 0, 186 s. `.osgk/integration-check.yaml` is
unchanged.

## Change Complete

Run by an osgk-change-complete session (Paseo agent `bba6eb26`, role
`completer`, `claude-bridge/claude-opus-5-5` medium) on 2026-11-09. The
owner launched it with "That all sounds good . I think the feedback will
come in actual live testing" (`findings.md`, last section). A is the
accepted checkpoint `a3d65e62`. T is `origin/main` at `2205e525`. The base
is `d4fadebb`.

### Completion guards

- **Diagnostics:** OpenSpec preflight `ready`, 1.14.1, placement
  `placed-here` at `a3d65e62`, clean; `openspec status` planning complete;
  `openspec instructions apply` `all_done`, 19 of 19 tasks;
  `openspec validate draft-execute-workflow --strict` valid (`skip_specs`,
  zero deltas).
- **Review and acceptance:** Change Review count 3 round 2 is stable at
  `cdc4a23a` (record `8776f50f`), with no open finding. Automated Evidence
  1 to 8 pass (7.1 to 7.6). Human Acceptance 1 is accepted by the owner, not
  waived (`findings.md`, "Human Acceptance 1 and completion approval").
  Automated Evidence 9 is recorded below.
- **Specs:** `skip_specs: true`, with no `specs/` folder. The accepted specs
  are unchanged.
- **Links:** the change folder's Markdown files have no repository-relative
  links to rewrite. No file outside the change folder links to the active
  change path or depends on it.
- **Overlap:** T changes 23 paths since the base; none is among this
  change's paths. T's `roadmaps/action-framework-conversion/roadmap.md` is
  identical to the change branch's.
- **Used packets:** none (proposal, packet scan).

### Automated Evidence 9: cost record

Read-only, from each Pi session file of this change, by design D8's method.
Each Paseo agent was mapped to its Pi file through its persisted
`nativeHandle`. Only counts were taken; no session content was copied. The
script is outside the repository (`/tmp/dew-complete/cost.py`).

| Session | Pi session | Turns | cacheRead | cacheWrite | Output | Peak context | Compactions | Weighted |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Source planning (main checkout) | `01a1c121-4e80` | 50 | 4,839,824 | 133,482 | 26,211 | 151,415 | 0 | 781,890 |
| Planner `20f8f129` (incl. context-integrated reviews) | `01a1c12b-f153` | 253 | 29,700,725 | 1,207,959 | 225,749 | 190,325 | 5 | 5,608,766 |
| Plan Review Stage 1 `134a2889` | `01a1c140-eff5` | 28 | 1,851,245 | 97,423 | 19,343 | 99,639 | 0 | 403,618 |
| Execute orchestrator `be4cd1b4` | `01a1c14b-390b` | 157 | 17,642,370 | 482,410 | 110,517 | 189,964 | 2 | 2,919,835 |
| S1 converter `61683a0e` | `01a1c14c-f2bc` | 110 | 12,458,186 | 488,396 | 116,344 | 191,038 | 2 | 2,438,034 |
| S2 distiller `68c1e398` | `01a1c15f-1338` | 175 | 35,440,521 | 833,479 | 197,971 | 400,664 | 2 | 5,575,756 |
| S3 audit `b9e1f204` | `01a1c18a-bf4d` | 276 | 31,819,895 | 1,151,430 | 249,053 | 193,028 | 6 | 5,866,542 |
| R1 remediation `b7d24d98` | `01a1c1bb-04ea` | 55 | 7,029,698 | 180,034 | 49,341 | 199,543 | 0 | 1,174,717 |
| R2 owner answers `c5afc18d` | `01a1c1d4-01f0` | 41 | 4,382,700 | 155,265 | 43,026 | 175,982 | 0 | 847,481 |
| Change Review Stage 1 `e398c39d` | `01a1c1e8-2bf5` | 25 | 2,380,105 | 167,034 | 23,291 | 169,250 | 0 | 563,258 |
| Correction 1 `a61342e2` | `01a1c249-b9aa` | 62 | 1,118,835 | 4,396,120 | 107,701 | 135,678 | 0 | 6,145,539 |
| Correction 2 `43339297` | `01a1c275-1161` | 48 | 876,999 | 2,003,001 | 46,624 | 92,202 | 0 | 2,824,571 |
| Correction 3 `b7c2a827` | `01a1c299-6077` | 32 | 585,271 | 1,048,032 | 16,655 | 74,868 | 0 | 1,451,842 |
| **Total** | | **1,312** | | | | | **17** | **36,601,849** |

- **Weighted cost:** cacheRead×0.1 + cacheWrite×1.25 + output×5.
- **Comparison:** about 36.60M against A1a's whole-item total of about
  26.75M, or about 1.37 times. Without the source planning session the
  total is about 35.82M.
- **Notable costs:** the three correction sessions wrote mostly to cache
  (7.45M cacheWrite together, about 10.42M weighted), more than S3. S2's
  peak context, 400,664, is the only one above 200,000.
- **Polling (D8):** the A1b orchestrator made 5 `paseo wait` calls, one per
  sitting (S1, S2, S3, R1, R2), with 157 turns. A1a's orchestrator
  (`3d5b48b8`, Pi `01a1bde9`) made 11 wait calls, counted the same way
  from its session file: 3, 1, 5, 1 and 1 per sitting, with 134 turns. A1a
  used `paseo wait --timeout 600`, partly through a loop script; A1b used
  one `--timeout 3300` wait per sitting.
- **Left out:** this Change Complete session (`bba6eb26`, Pi
  `01a1c2a9-4c1a`), which is still running (D8).

Result: **Automated Evidence 9 passes.** The table is complete, and every
session of this change through Change Review is accounted for.

### Origin item status

- Item A1b in `roadmaps/action-framework-conversion/roadmap.md`, read at T.
- The edit unit is the one-line `- **Status:** Proposed.` item. It becomes
  `- **Status:** Done; [draft-execute-workflow](../../openspec/changes/archive/2026-11-09-draft-execute-workflow/).`
- Entry state: the file was clean at HEAD, with bytes equal to T's
  (sha256 `7a02e81468c2af574af46aeb93fa2c431d632dcaf69355ce285e659348121946`).

### Practice archive and pre-integration check

`openspec-archive-rehearsal.mjs --change draft-execute-workflow --target-ref 2205e525… --run-integration-check --roadmap-file roadmaps/action-framework-conversion/roadmap.md --json`
(this record and the Done status edit were in the working tree; the JSON is
saved outside the repository at `/tmp/dew-complete/rehearsal.json`):

```text
status: passed
whitespace: synchronized-specs 0, prospective-integration 0; findings none
specCombination: passed, no comparisons (no touched specs)
pre-integration check: pass
tree: 2bea454b1314141d7627a2e1f79485e01c093813
target commit: 2205e525861bcec60fe0519e72e1d043ee5550e5
declaration (from T; same as the branch's): 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 187613ms
```

### Archive

- `openspec-native.mjs archive draft-execute-workflow --json --yes`:
  archived as `2026-11-09-draft-execute-workflow`, `specsUpdated: false`,
  with no warnings. The active folder is gone. The change is now only at
  `openspec/changes/archive/2026-11-09-draft-execute-workflow/`.
- `openspec-archive-rehearsal.mjs --compare-synced` against the saved
  practice result: `passed`, no paths. The working tree has no changes
  under `openspec/specs/`.
- `openspec validate --specs --strict`: 27 passed, 0 failed.
- Links: none to rewrite (see Completion guards). The roadmap's new Done
  link resolves to the archive folder.

### Strategy reconciliation

No strategic follow-up. The Done Status entry is the only roadmap write.
Delivery matches A1b's outcome: the drafts of `change.execute` and
`execute.worker`, the 24 held rows, items 8 and 9, item 31, item 14's
execute part and item 43 (b) have landed (Automated Evidence 1, 2 and 5).
The owner's Q7 direction goes to A4b and C1 as recorded in the mapping,
within their existing boundaries. No priority, sequence, dependency,
boundary or objective changes. A1c, A6 and A4b remain Proposed; A1c's
dependency on A1b is now met. The owner expects feedback from live use,
which is the proposal's pending real-use proof (A4b, C1 and C2).

- Paseo workspace `wks_c3bd197af09b9146`, its worktree and its branch are
  retained (human-managed).

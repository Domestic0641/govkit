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

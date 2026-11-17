# Evidence: account-for-mechanics-and-code

Change Execute records, in task order. Short names follow `tasks.md`
(W, K, C, M). Independent review and Human Acceptance are pending.

## 1.1 Start state (2026-11-17)

- **Base:** `change/account-for-mechanics-and-code` at `cda53e58`, the
  reviewed plan; worktree clean. OpenSpec preflight `ready` (1.14.1).
- **Models:** `paseo provider models pi` lists
  `claude-bridge/claude-opus-5-5` and `claude-bridge/claude-fable-5-2`.
- **Role profile:** `node .openspec-kit/bin/session-handoff.mjs profile`,
  layer `change` (`C/model-roles.yaml`), setting `ask-on-escalation`:

  | Query | Role | Pair |
  |---|---|---|
  | `--entry osgk-change-execute` | worker | claude-bridge/claude-opus-5-5, medium |
  | `--entry osgk-change-complete` | worker | claude-bridge/claude-opus-5-5, medium |
  | `--entry osgk-plan-review` | planner | claude-bridge/claude-fable-5-2, medium |
  | `--kind plan` | plan-reviewer | claude-bridge/claude-opus-5-5, high |
  | `--kind change` | change-reviewer | claude-bridge/claude-opus-5-5, high |

  All five match design D1. No stop.

## 1.2 Execution authority

- **Owner approval:** "Please go ahead and approve", 2026-11-17, to the
  protected planning meaning (`C/confirmed-meaning.md`). It names the
  sittings and their model and approves Change Execute once Plan Review
  returns the plan stable; the owner did not say "plan only".
- **Plan Review:** round 2 result **Stable**, no open finding
  (`C/plan-review.md`, "Result"), reviewed commit `cda53e58`
  (`cda53e58fce37623a3410b61813d069fc716dd24`). Plan Review launched this
  Execute session on the worker pair (Opus 5.5, medium).
- **Task files at `cda53e58`** (blob ids; unchanged in the worktree):

  | File | Blob |
  |---|---|
  | `s1-design-side.md` | `32684cbf` |
  | `s2-code-side.md` | `0652f85b` |
  | `s3-tests.md` | `d05c2d14` |
  | `s4-join.md` | `a6b37556` |
  | `s5-audit.md` | `38f919a4` |
  | `f1-apply.md` | `0dfb643d` |
  | `f2-fix.md` | `060e0096` |

- **No per-launch question:** the launch setting is `ask-on-escalation`
  and the confirmed plan names every launch, its task file and its pair
  (design D1, D2). Each launch declares `--task-source agent` and carries
  the approval text with `cda53e58`. No question is asked before a launch.

## 1.3 Base checks (at `cda53e58`)

- From K, `node bin/check-framework.mjs`: exit 0, 41 `ok` lines, no other
  line.
- From K, `node bin/check-server.mjs`: exit 0, last line `0 problems`.

## 1.4 Sitting 0: units

- `node C/bin/mechanics-inventory.mjs` (no option) wrote `M/README.md`
  (95 lines), `M/units.md` (616) and `M/units-tests.md` (950).
- Counts equal design D3's table in every row: 63 steps (35 with draft
  text), 48 items, 9 facts, 26 commands, 17 H items, 62 code files with
  8,724 lines (17 name Paseo), 324 exports, 7 hooks, 1 registration, 22
  failure-code strings, 10 subcommands, 16 `fact-today`, 63 test files with
  590 titles, 9 support files; 19 other files under `tests/` and 3 test
  files outside it. No difference to record.
- `git diff --cached --check` finds one blank line at the end of
  `M/README.md`, as the script writes it. It is committed unchanged; design
  D2's whitespace normalization removes it before the delivery checks.
- Commit `A1d sitting 0: units`.

## 2.1 S1: design side (launch 1 of 7)

- **Launch:** `session-handoff.mjs start --work --task-file C/sittings/s1-design-side.md --model claude-bridge/claude-opus-5-5 --thinking high --task-source agent --approval "…; task file as reviewed at cda53e58"`
  from B = `b0b11c52`. Result `launched` (`packet-delivered`), one
  attempt, session `bff33775-e46b-4d79-831d-666ab91426af`. Requested pair
  pi / claude-bridge/claude-opus-5-5 / high; `paseo inspect` observed the
  same pair, cwd this worktree. Matches D1.
- **Wait:** one `paseo wait --timeout 3300`, returned `idle`.
- **Check (D2 step 5):** pass.
  - Commits after B: `d03e51bf S1 steps`, `f67f2aa1 S1 facts`,
    `d3d78b2d S1 done` (last).
  - `git diff --name-only B HEAD`: `M/steps.md`, `M/facts-needed.md`,
    `M/progress.md` only. Worktree clean.
  - Handoff note in `M/progress.md` (what was read, row counts, "Not
    established").
  - `--check facts`: `steps: ok`, `facts: ok`, `scope: ok`; `code` and
    `tests` fail only on files S2 and S3 write.
  - Rows: 231 `M` rows (M1–M231), 43 `FN` rows (FN1–FN43).
- **Close:** `paseo ls` showed idle; `paseo archive` returned `archived`
  (2026-11-17T05:16:37Z).

## 2.2 S2: code side (launch 2 of 7)

- **Launch:** same form as S1 with `C/sittings/s2-code-side.md`, from B =
  `5a17a16e`. Result `launched` (`packet-delivered`), one attempt, session
  `37f16b7f-7906-4a5e-acf2-88b9f22449b9`. `paseo inspect` observed pi /
  claude-bridge/claude-opus-5-5 / high, cwd this worktree. Matches D1.
- **Wait:** the first `paseo wait --timeout 3300` timed out (not a result);
  the second returned with the sitting's final report. Well inside 8 hours.
- **Check (D2 step 5):** pass.
  - Commits after B: `831244f9 S2 extension`, `8bd063fc S2 lib`,
    `1aeb0872 S2 bin`, `45a2b07b S2 parts`, `45bb541d S2 done` (last).
  - `git diff --name-only B HEAD`: `M/code-behaviours.md`,
    `M/code-exports.md`, `M/code-observers.md`, `M/code-parts.md`,
    `M/progress.md` only. Worktree clean.
  - Handoff note "S2: the code side" in `M/progress.md`, with "Not
    established".
  - `--check facts`: `steps`, `facts`, `code`, `scope` ok; `tests` fails
    only on `M/tests.md`, which S3 writes.
  - Rows: K1–K247, O1–O77, X1–X386, P1–P57.
- **Close:** the idle check through `paseo ls --json` printed nothing (its
  filter did not match the output form), so idleness rests on the returned
  wait and the final report. `paseo archive` returned `archived`
  (2026-11-17T06:19:57Z); `paseo inspect` then showed `closed`, archived.

## 2.3 S3: tests (launch 3 of 7)

- **Launch:** same form with `C/sittings/s3-tests.md`, from B = `43bed5a8`.
  Result `launched` (`packet-delivered`), one attempt, session
  `6650b350-09ff-4d33-9e0f-05d62002b2a3`. `paseo inspect` observed pi /
  claude-bridge/claude-opus-5-5 / high, cwd this worktree. Matches D1.
- **Wait:** one `paseo wait --timeout 3300`, returned `idle`.
- **Check (D2 step 5):** pass.
  - One commit after B: `982cd9fd S3 tests`.
  - `git diff --name-only B HEAD`: `M/tests.md`, `M/progress.md` only.
    Worktree clean. Handoff note "S3: the tests" in `M/progress.md`.
  - `--check facts` exits 0, every section ok (`steps`, `facts`, `code`,
    `tests`, `scope`); 998 rows need a home. Output saved as
    [`evidence/check-facts.txt`](evidence/check-facts.txt).
  - Rows of each kind: M 231, FN 43, K 247, O 77, X 386, P 57, T 417.
- **Close:** `paseo ls` showed idle; `paseo archive` returned `archived`.

## 3.1 S4: join (launch 4 of 7)

- **Launch:** same form with `C/sittings/s4-join.md`, from B = `2120005d`.
  Result `launched` (`packet-delivered`), one attempt, session
  `affc80ab-0287-4cad-8efc-40757de7ccd9`. `paseo inspect` observed pi /
  claude-bridge/claude-opus-5-5 / high, cwd this worktree. Matches D1.
- **Wait:** the first `paseo wait --timeout 3300` timed out (not a
  result); the second returned `idle`.
- **Check (D2 step 5):** pass.
  - Commits after B: `7be39915 S4 candidates`, `88b25534 S4 helpers`,
    `439a38c4 S4 held candidates`, `4b9fea2f S4 brief`,
    `d737791c S4 done` (last).
  - `git diff --name-only B HEAD`: `M/candidates.md`, `M/brief.md`,
    `M/opinions.md`, `M/helpers.md`, `M/for-owner.md`, `M/progress.md`,
    `W/drafts/mechanics.mapping.md` only. Worktree clean.
  - `M/for-owner.md` has D5's five parts: "What was counted", "What is
    asked of you", "What is not known", and the empty "The planner's
    recommendations" and "Your answers".
  - Handoff note "S4: the join" in `M/progress.md`, with its "Rewrite
    coverage" table (three rows: the mapping file, `brief.md`,
    `for-owner.md` parts 1 to 3).
  - `--check join` exits 0, every section ok (`steps`, `facts`, `code`,
    `tests`, `join`, `held`, `scope`). Output saved as
    [`evidence/check-join.txt`](evidence/check-join.txt).
  - Rows: 304 `single` and 694 `open` (998 in all); 32 questions
    (Q1–Q32), of which Q1–Q18 are on the owner sheet. 85 held candidates
    (H-M1–H-M85), new H items H17–H22.
  - **Too large to join (D8):** not triggered. The note says "The join was
    done in one sitting."
  - The note records two mistakes in the facts files, left unedited for the
    audit and the planner: a stray `` `undefined` `` in the Fact column of
    FN10–FN43, and O46 not naming the launch-approval setting.
- **Close:** `paseo ls` showed idle; `paseo archive` returned `archived`
  (2026-11-17T07:54:33Z).

## 4.1 S5: audit and replay (launch 5 of 7)

- **Launch:** same form with `C/sittings/s5-audit.md`, a new session, from
  B = `4a92f5d5`. Result `launched` (`packet-delivered`), one attempt,
  session `d622e5ba-1963-449c-b993-cd65abee678c`. `paseo inspect` observed
  pi / claude-bridge/claude-opus-5-5 / high, cwd this worktree. Matches D1.
- **Wait:** one `paseo wait --timeout 3300`, returned `idle`.
- **Check (D2 step 5):** pass.
  - One commit after B: `60232a47 S5 audit`.
  - `git diff --name-only B HEAD`: `M/audit.md`, `M/replay.md`,
    `M/progress.md`; the `progress.md` change is one appended note ("S5
    handoff", 25 added lines, nothing else changed). Worktree clean.
  - `M/audit.md` has design D7's ten parts (1 Units, mechanical; 2 What the
    lists cannot hold; 3 Rows against sources; 4 Facts; 5 The replay;
    6 Candidates; 7 Held items; 8 Balance; 9 The owner sheet, read alone;
    10 List of items). Seed `S5-A1d-2026-11-17`.
  - **Part 10: 60 items, 28 material and 32 minor** (counted from the
    table: A1–A60).
  - `M/replay.md`: tool calls 1 to 51 of the 2026-11-09 Change Complete run
    of `draft-execute-workflow`, 39 `RP` rows, 28 carried and 11 `GAP` rows
    in six gaps.
- **Noted by the sitting:** its `progress.md` note says `--check replay`
  reports the open gaps; no such option exists, the replay check runs in
  `--check final`. Left unedited (S5 fixes nothing); listed for F1 and
  the planner.
- **Close:** `paseo ls` showed idle; `paseo archive` returned `archived`.

## Execute escalation: planner judgments and owner's read (design D6)

- **Unmet condition:** tasks 5.2 onward need the planner's judgments
  (`J<n>` for every question of `M/brief.md`, one for the `single` rows,
  `AU<n>` for every item of `M/audit.md`) and the owner's answers to parts
  1 to 3 of `M/for-owner.md`, recorded in a section of `C/plan-review.md`
  with this heading. The confirmed plan requires them before F1, and Change
  Execute may supply neither. This is a missing prerequisite under Change
  Execute's stopping rule.
- **Inputs for the planner** (all on `change/account-for-mechanics-and-code`):

  | Path | Last commit | Holds |
  |---|---|---|
  | `M/brief.md` | `d737791c` (S4 done) | Q1–Q32; 304 `single`, 694 `open` rows |
  | `M/audit.md` | `60232a47` (S5 audit) | A1–A60: 28 material, 32 minor |
  | `M/for-owner.md` | `d737791c` (S4 done) | Parts 1–3 written (Q1–Q18); parts 4–5 empty |

  Also for the planner: `M/README.md`, `M/progress.md`, `M/replay.md`,
  `M/candidates.md`, and `M/opinions.md` (read only after the
  judgments, D6). Launches used: 5 of 7 (S1–S5).
- **Independent work:** none remains. F1 applies the decisions, and tasks
  5.2 to 7.4 depend on F1.
- **Points for the planner from the sittings' notes:** S4 found a stray
  `` `undefined` `` in the Fact column of FN10–FN43 and an omission in O46;
  `H-R1` names three different held items across three mapping files; S5's
  note wrongly names a `--check replay` option.
- **Handoff:** `node .openspec-kit/bin/session-handoff.mjs start --entry
  osgk-plan-review --note "Execute escalation: planner judgments and
  owner's read (design D6)"`, after this record is checkpointed.

## Task 5.2: decisions copied into M

- **Resumed** in a fresh Change Execute session launched by the planner
  after Plan Review recorded the D6 result at `5a5bd343`. The older
  executor session was closed (`close-source`: `closed`).
- **Preconditions checked** in `C/plan-review.md` at `5a5bd343`: the section
  "Execute escalation: planner judgments and owner's read (design D6)"
  exists; "Planner judgments" holds J1–J32 (one for each of Q1–Q32 in
  `M/brief.md`), J33 for the `single` rows, and AU1–AU60 (one for each of
  A1–A60 in `M/audit.md`); "Owner's answers" holds the owner's reply word
  for word and OA2, OA4–OA18, each sorted (all **no change**); "Result"
  records "prerequisite supplied; plan unchanged and stable at `cda53e58`",
  with no meaning change open.
- **Copy:** `M/decisions.md` holds a dated header naming the source commit
  `5a5bd343`, then the two subsections word for word (`diff` against
  `plan-review.md` lines 469–1666 and 1801–1876: no difference, apart from
  a trailing blank line removed at the end of the file).
- **Commit:** `c9966b23` `A1d decisions`. It changes only
  `M/decisions.md`.

## 5.3 F1: decisions applied (launch 6 of 7)

- **Launch:** same form as S1 with `C/sittings/f1-apply.md` (unchanged since
  `cda53e58`), from B = `9bdfa7b8`. No per-launch question asked (design
  D2: `ask-on-escalation`, launch named in the confirmed plan). Helper
  result `launched`, one attempt, session
  `b23ef96c-0705-4f36-a9ea-99cb94aabcb9`, requested
  `pi` / `claude-bridge/claude-opus-5-5` / `high`; `paseo inspect`
  observed the same pair, cwd this worktree. Matches D1.
- **Wait:** one `paseo wait`, idle on its first call.
- **Check (D2 step 5):**
  - Commits after B: `0a66fb2a` F1 homes, `42ef42b3` F1 held items,
    `25e4064c` F1 owner sheet, `ccecf8f6` F1 done (last). Worktree clean.
  - The F1 handoff note is in `M/progress.md` ("F1: the decisions
    applied"). It lists each decision and where it was applied, has a
    "Rewrite coverage" table, and says "Undecided: none".
  - Paths changed since B: `W/STATUS.md`, `W/drafts/mechanics.mapping.md`,
    and in M `homes.md` (new), `helpers.md`, `for-owner.md`,
    `progress.md`, `candidates.md`, `steps.md`, `facts-needed.md`,
    `code-behaviours.md`, `code-observers.md`, `code-parts.md` and
    `replay.md`. All are within the task file's list. `units.md`,
    `units-tests.md`, `brief.md`, `opinions.md`, `audit.md` and
    `decisions.md` are unchanged.
  - **`replay.md` changed.** Task 5.3 lists it among the unchanged files,
    but the reviewed task file `f1-apply.md` (lines 36–39) makes one
    exception: a `GAP` cell may become `GAP resolved: <row ids>`. A
    line-by-line comparison against B found 11 changed rows. Each changes
    only its last cell, from `GAP…` to `GAP resolved: <ids>`, and any text
    before the `GAP` is kept (bad rows: 0). Judged within the permitted
    paths. The task line is narrower than the reviewed task file it
    summarizes, and has been left unedited.
  - `W/drafts/mechanics.mapping.md` has no item left as a candidate: 85
    held, 3 withdrawn. `M/homes.md` has 1017 rows, each with a home.
    `W/STATUS.md` has one new section, "Mechanics and code accounted for
    (2026-11, roadmap item A1d)".
  - `--check final`: exit 0, all sections `ok`. Output saved as
    `C/evidence/check-final.txt`.
  - From K: `check-framework.mjs` exit 0 with 41 `ok` lines;
    `check-server.mjs` exit 0, last line `0 problems`.
- **Noted by the sitting ("Still open", no decision settles them):**
  H-M3, H-M4, H-M5, H-M16, H-M22, H-M40 and H-M46 add no text, and nothing
  withdraws them. H-M72 and H-M73 still name H9 in `Ref:`, because AU38
  covers only H-M1 to H-M64. Neither point fails `--check final`, and
  neither is an undecided row. Both are left for Change Review.
- **Close:** `paseo ls` showed idle; `paseo archive` returned `archived`
  (2026-11-17T13:15:19Z).

## 6.1 F2

- **F2 not needed.** F1's text passes `--check final` (exit 0), and its
  handoff note says "Undecided: none". No escalation was made. Launches
  used: 6 of 7.
- **Superseded** by "Change Review round 1 correction" below (Review
  Finding 6): F2 ran as launch 7 of 7.

## 7.1 Sitting table and whitespace

- **Sitting table** of the A1d section in `W/STATUS.md`, completed with
  facts only: the F1 row gains `F1 done` (`ccecf8f6`), and a row is added
  for F2 (not needed). F1 wrote the rows for S1 to S5, the planner step and
  F1. Commit `cafe0842` `account-for-mechanics-and-code: A1d sitting
  table completed`.
- **Whitespace (design D2):** the checkpoint whitespace check against
  `git merge-base HEAD main` found one defect: a blank line at the end of
  `M/README.md`, written by sitting 0 (`b0b11c52`). It was removed in
  commit `b800cb71` `account-for-mechanics-and-code: whitespace
  normalization`. `git diff --ignore-all-space --ignore-blank-lines
  cafe0842 b800cb71` is empty. The check now passes (exit 0).
- **Note:** task 1.4's script writes `M/README.md`, and the file now
  differs from the script's output by that one blank line. `--check final`
  is rerun under task 7.4.

## 7.2 Rewrite reconciliation

Each durable writing target was given a plain-language pass by the
sitting named below. The table cites that sitting's "Rewrite coverage"
rows in `M/progress.md`. F2 did not run, and added no rows.

| Target | Plain-language pass | Coverage row(s) in `M/progress.md` | Result |
|---|---|---|---|
| Held texts of `W/drafts/mechanics.mapping.md` | S4, then F1 | S4 row `../../drafts/mechanics.mapping.md`; F1 row `../../drafts/mechanics.mapping.md` | simplified both times; quoted Statements, ids and locators kept for A4b |
| `M/brief.md` | S4 | S4 row `brief.md` | simplified; quotes and locators kept as evidence. F1 did not edit it (unchanged since `d737791c`). |
| `M/for-owner.md` | S4 (parts 1–3), then F1 (all parts) | S4 row `for-owner.md, parts 1 to 3`; F1 row `for-owner.md` | simplified; the owner's reply kept word for word |
| A1d section of `W/STATUS.md` | F1 | F1 row `../../STATUS.md, the A1d section` | simplified; commit names and ids kept |

- **Also recorded:** F1 added a row for `helpers.md` (kept, with its
  decided uses added). S5 re-read part 10 of `M/audit.md`, as its note
  says.
- **The orchestrator's additions** to the A1d section (task 7.1: F1's last
  commit id, and the F2 row) are facts in a table, with no prose. They
  need no rewrite.

## 7.3 Automated Evidence on the final text

The final text is the tree at `b800cb71`. Since F1, the only changes to
inventory files are the sitting-table rows and the removal of a blank
line at the end of `M/README.md`. `--check final` was run again at
`b800cb71`: exit 0, every section `ok` (steps, facts, code, tests, join,
held, homes, replay, scope), 1017 rows that need a home. Its output
replaces `C/evidence/check-final.txt`. The audit (S5, `60232a47`) has not
changed since it was written. Its findings are reused, together with the
dispositions in `M/decisions.md` and F1's fixes.

- **Automated Evidence 1: Every unit is accounted for.** Pass. The
  `steps`, `facts`, `code` and `tests` sections are `ok`. The audit's
  part 2 found missing items A1 to A15 (code guards and step reads), and
  its part 4 found A21 to A26 (facts). Each item now has a row, or a
  correction to an existing row, through F1 (`M/progress.md`, "Audit
  fixes"). The new rows M232 to M243, FN44 to FN48, K248 and K249 are each
  present in their facts file and have one line in `M/homes.md`.
  Limitation: the script checks only that units are named. Whether a guard
  is missing from every list is the audit's judgment, and it is not
  repeated here.
- **Automated Evidence 2: Every row has a decided home.** Pass, as to
  form: the `homes` section is `ok`, and 1017 rows each have one home and
  a "Decided by" cell. Whether each cited locator is an owner direction,
  and whether each home fits its row, is left to Change Review, as the
  proposal says.
- **Automated Evidence 3: Every fact has an observer, and observers are
  matched.** Pass. The `facts` and `homes` sections are `ok`. FN1 to FN48
  have these homes: 30 an observer to build, 15 an existing observer, and
  3 not a fact (A1d section of `W/STATUS.md`). The audit's part 4 sample
  (FN4, FN9, FN14, FN19, FN24, FN29, FN34 and FN39) found one gap in the
  wording of O38 (A28). F1 fixed it ("Facts and observers", AU28). The
  facts the audit found missing (A21 to A26) are now FN44 to FN48 (A26
  through FN5's note).
- **Automated Evidence 4: The held items are ready for A4b.** Pass, as
  far as the script and this read go. The `held` section is `ok`, and no
  item is left as a candidate: 85 held, 3 withdrawn. `M/helpers.md` gives
  a "Today's kit:" state for every command the design defines, and each H
  item has its decided state. The read of the held texts belongs to
  Change Review. F1's "Still open" points (seven held items that add no
  text, and H9 in the `Ref:` of H-M72 and H-M73) go to that read.
- **Automated Evidence 5: The replay of a real completion maps fully.**
  Pass. The `replay` section is `ok`. In `M/replay.md` no row is left
  with an open `GAP:` cell, and all 11 `GAP` rows now read `GAP resolved:
  <rows>`. Those rows include the session-file mapping for the cost
  record (RP10 to RP17, FN23), the merged tree after the archive (RP35,
  M242), and the link and evidence steps (RP22, M237; RP24, M235 and
  M236; RP33, M243). Each named row has a home (`homes` `ok`). Both
  failure codes, `osgk-native-bash-overlap-unsupported` and
  `osgk-native-timeout` (RP14, K44), map to rows.
- **Automated Evidence 6: The planner decided from balanced facts.**
  Pass. The audit's part 8 checked all 32 questions: each option gives
  evidence for and against, and what follows. Where the audit found
  leaning, a missing fact or an opinion outside `opinions.md` (A51 to
  A56), the item is dealt with in the planner's judgments: AU51 to AU56 in
  `M/decisions.md`. `for-owner.md` was corrected by F1 (AU52, AU53, AU56).
  The `join` section is `ok`. `M/decisions.md` holds J1 to J32, one for
  each question; the owner's answers OA2 and OA4 to OA18; and J33 for the
  `single` rows. J33 records the sample the planner checked and the error
  rate it relied on ("no wrong home in 47 rows checked here, and two wrong marks in the audit's 31 (M109 and T116)", about 3%).
- **Automated Evidence 7: Scope held and the front end works.** Pass. The
  `scope` section is `ok`. Every path in `git diff --name-only 9c653ade
  b800cb71` is under M, `W/drafts/mechanics.mapping.md`, `W/STATUS.md` or
  C (none outside). From K, `check-framework.mjs` exits 0 with 41 `ok`
  lines, and `check-server.mjs` ends with `0 problems` (task 5.3, at
  `ccecf8f6`). They are not rerun, because nothing under K or any front-end
  input has changed since.
- **Automated Evidence 8: Each sitting is recorded and the plan is
  valid.** Pass. `C/evidence.md` records S1 to S5 (tasks 2.1 to 4.1) and F1
  (task 5.3). Each record gives the launch command, the requested and
  observed pair (Opus 5.5 high, as in D1), the helper's result and session
  id, the waits, the check result and the archive. S2's archive has a
  note on its idle check. F2 is recorded as not needed, with the reason
  (task 6.1). Six launches were made, within the limit of seven.
  `openspec validate account-for-mechanics-and-code --strict`: "Change
  'account-for-mechanics-and-code' is valid".

## 7.4 Closing checks

- `openspec validate account-for-mechanics-and-code --strict`: valid
  (`skip_specs`, zero deltas).
- Checkpoint whitespace check, `git diff --check $(git merge-base HEAD
  main) HEAD` at the 7.3 checkpoint: exit 0, no finding.
- Practice archive, `node .openspec-kit/bin/openspec-archive-rehearsal.mjs
  --change account-for-mechanics-and-code --target-ref main --json`:
  `passed`, with no whitespace findings. The `synchronized-specs` and
  `prospective-integration` checks both returned status 0. The result is
  saved as `C/evidence/archive-rehearsal.json`.
- Correction to 7.3: the J33 quote in Automated Evidence 6 was completed
  to the planner's full sentence.

## Pre-integration check

`./osgk integration-check run`, run on the staged delivery at the end of
Execute:

- **Result:** `pre-integration check: pass`
- **Tree:** `f467e62521ab0b00031415104f0165de0f3cf1ac`
- **Declaration:** `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`
- **Command:** `["node","scripts/pre-integration-check.mjs"]`, exit 0,
  173530 ms.
- **Mode:** full, base `9c653ade`. The check chose full mode because
  `C/model-roles.yaml` changes kit behaviour.
- **Lane timing:** the test-rules lane took 159.8 s against its 120 s
  budget. That is over budget, but within its 240 s timeout.
- **Record:** the full result is saved as
  `C/evidence/pre-integration-check.txt`.

## Change Review round 1 correction

- **Entry:** a fresh Change Execute session, launched by the planner with
  the correction packet of `C/findings.md` ("Round 1", "Correction
  packet") at `5454c9a8`. The older executor session was closed
  (`close-source`: `closed`). Authority: the plan's own execution
  authority and design D8; no plan text and no protected meaning changes.
  Coverage of the correction: `bounded`.
- **Findings to correct:** Review Findings 1 to 6 of round 1, each
  accepted by the planner:
  - 1, the owner's sheet defines a test "gap" backwards (J34);
  - 2, H-M72 and H-M73 name H9 in `Ref:`, and seven held items add no
    text (J35, J36);
  - 3, the cost record's session mapping passes only as narrowed (J37);
  - 4, `M/decisions.md` points to text it does not hold (J38);
  - 5, the pre-integration record's tree did not match the checkpoint,
    because `C/evidence/pre-integration-check.txt` was committed after the
    check ran;
  - 6, "F2 not needed" (task 6.1) was recorded although F1's note listed
    nine held items under "Still open". That record is superseded: F2 runs
    in this round as launch 7 of 7.
- **Plan:** append the second part to `M/decisions.md`; launch F2; rerun
  `--check final`, both front-end checks, `openspec validate --strict`,
  the whitespace check and the practice archive; run the pre-integration
  check last, with its output staged before it runs and its result
  recorded only in this file.
- **Decisions, second part:** `M/decisions.md` gains a heading "Second
  part", with a header naming its sources, then "Planner judgments, second
  part" (J34 to J38) from `C/findings.md` lines 168–254 at `5454c9a8`,
  and, under one line naming their source, "Opinions, read after the
  judgments" and "The question put to the owner" from `C/plan-review.md`
  lines 1667–1799 at `5a5bd343` (unchanged at `5454c9a8`). `diff`
  against both sources: no difference. Commit `27eb2f7a` `A1d decisions,
  second part`, changing only `M/decisions.md`.

### F2: second part applied (launch 7 of 7)

- **Launch:** same form as S1 with `C/sittings/f2-fix.md` (unchanged since
  `cda53e58`), from B = `1aaf2939`. No per-launch question asked (design
  D2: `ask-on-escalation`, launch named in the confirmed plan). Helper
  result `launched`, one attempt, session
  `97e25be6-da06-45e4-9223-b20b4495bcd1`, requested
  `pi` / `claude-bridge/claude-opus-5-5` / `high`; `paseo inspect`
  observed the same pair, cwd this worktree. Matches D1. Launches used:
  7 of 7.
- **Wait:** one `paseo wait`, idle on its first call.
- **Check (D2 step 5):**
  - One commit after B: `e6127e20` `F2 fixes`. Worktree clean.
  - The F2 handoff note is in `M/progress.md` ("F2: the second part
    applied"). It gives each of J34 to J38 and where it was applied, adds
    three "Rewrite coverage" rows, and ends "Undecided: none".
  - Paths changed since B: `W/STATUS.md` (A1d section only, hunks in
    lines 940–989), `W/drafts/mechanics.mapping.md`, and in M
    `for-owner.md`, `homes.md`, `progress.md` and `facts-needed.md`. All
    are within F1's list; `facts-needed.md` changed only FN23's row, for
    the accepted audit item AU29, as J37 directs. `replay.md`,
    `decisions.md`, `brief.md`, `opinions.md`, `audit.md`, `helpers.md`
    and the units files are unchanged.
  - `M/homes.md`: 16 rows changed (M22 to M224), each only in its
    locator cell, where "text: held H-M<n>" of a withdrawn item was
    removed (J36). Every home and "Decided by" cell is unchanged.
  - Read against the judgments: the J34 sentence in `for-owner.md` and
    the J34 count row in `W/STATUS.md` match J34; H-M72 and H-M73 are
    notes for A4b with J35's text and no `Ref:` text; the seven J36 items
    are withdrawn (78 held, 10 withdrawn); FN23, `for-owner.md` and the
    A1d section state J37's point; `for-owner.md` no longer calls part 2
    the questions "as put", and Q4, Q8, Q10, Q11 and Q17 say they lose
    nothing (J38).
  - `--check final`: exit 0, all nine sections `ok`, 1017 rows that need
    a home. Output saved over `C/evidence/check-final.txt`; only its
    header line, which names the checked commit, changed.
  - From K: `node bin/check-framework.mjs` exit 0 with 41 `ok` lines;
    `node bin/check-server.mjs` exit 0, last line `0 problems`.
- **Close:** `paseo ls` showed idle; `paseo archive` returned `archived`
  (2026-11-17T13:36:14Z).
- **Sitting table:** the orchestrator completed the F2 row's state with
  facts: "done, `F2 fixes` (`e6127e20`); check passed". The F2 row
  replaces the earlier "not needed" row, which F2 rewrote.

### Rewrite reconciliation, added

F2 re-read each passage it changed and added three rows to "Rewrite
coverage" in `M/progress.md`: `../../drafts/mechanics.mapping.md` (11
passages, simplified), `for-owner.md` (12 passages, simplified) and the
A1d section of `../../STATUS.md` (7 passages, simplified). The section
7.2 table stands for every other passage. The orchestrator's edit (the F2
row's state) is a fact in a table and needs no rewrite.

### Automated Evidence on the corrected text

Automated Evidence 1, 3, 6, 7 and 8 stand as recorded in 7.3, except
where noted below. Automated Evidence 2, 4 and 5 are checked again at
`e6127e20`.

- **Automated Evidence 2: Every row has a decided home.** Pass, as to
  form: the `homes` section is `ok`, and 1017 rows each have one home and
  a "Decided by" cell. F2 changed only 16 locator cells (J36); no home
  and no decision changed.
- **Automated Evidence 4: The held items are ready for A4b.** Pass. The
  `held` section is `ok`: 88 items, 78 held and 10 withdrawn, none left a
  candidate. The two points that 7.3 left to Change Review are settled:
  H-M72 and H-M73 now give a note for A4b and no `Ref:` text, so every
  held item follows the file's rule (J35; F2 checked H-M65 on); and the
  seven items that gave no text are withdrawn (J36), so every held item
  gives text A4b adopts.
- **Automated Evidence 5: The replay of a real completion maps fully.**
  Pass, with one narrowing for the owner. The `replay` section is `ok`,
  and no row has an open `GAP:` cell. As J37 states, the session-file
  mapping (RP12, RP13, RP15) is carried by `osgk session` `read` through
  FN23. The rest of the cost record (RP10, RP16, RP17: what the record
  must hold, and its turn, cache and output totals) has no home, because
  v2 defines no cost record. This narrows the roadmap's proof criterion.
  It is disclosed in FN23, in `M/for-owner.md` and in the A1d section of
  `W/STATUS.md`, as a point the owner decides at Human Acceptance 1. The
  `GAP resolved: FN23` cells of `M/replay.md` are a record and are
  unchanged; FN23's row says what they cover.
- **Automated Evidence 7, rerun:** the `scope` section is `ok`; every
  path changed since `9c653ade` is under M, `W/drafts/mechanics.mapping.md`,
  `W/STATUS.md` or C. Both front-end checks pass at `e6127e20` (above).
- **Automated Evidence 8, updated:** seven launches were made, S1 to S5,
  F1 and F2, each recorded with its launch, pair, result, wait, check and
  archive. The record "F2 not needed" (6.1) is superseded by this round
  (Review Finding 6).

### Closing checks, rerun

- `openspec validate account-for-mechanics-and-code --strict`: valid
  (`skip_specs`, zero deltas).
- Checkpoint whitespace check, `git diff --cached --check $(git
  merge-base HEAD main)` on the staged correction: exit 0, no finding.
- Practice archive, `node .openspec-kit/bin/openspec-archive-rehearsal.mjs
  --change account-for-mechanics-and-code --target-ref main --json`:
  `passed`. Saved over `C/evidence/archive-rehearsal.json`.

### Pre-integration check, correction round

`./osgk integration-check run`, run last, on the staged correction with
every other record already staged (`git write-tree` before the run:
`b12dbaf5`). Its result is recorded only here, so the checkpoint's tree
differs from the checked tree only in `C/evidence.md` (Review Finding 5).
`C/evidence/pre-integration-check.txt` is not updated: it remains the
output of the first run, at tree `f467e625`.

- **Result:** `pre-integration check: pass`
- **Tree:** `b12dbaf5bc2df3d7245d64077916f0748778025c`
- **Mode:** full, base `9c653ade`, because `C/model-roles.yaml` changes
  kit behaviour.
- **Lane timing:** the test-rules lane took 150.3 s against its 120 s
  budget: over budget, within its 240 s timeout.

Full result record:

```text
pre-integration check: pass
tree: b12dbaf5bc2df3d7245d64077916f0748778025c
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 150668ms
output tail:
test-rules: tests/governed-workspace.test.mjs: 4.5 s of 60 s
test-rules: tests/guidance-evaluation-harness.test.mjs: 0.3 s of 60 s
test-rules: tests/host-test-lock.test.mjs: 1.8 s of 60 s
test-rules: tests/improvement-organization.test.mjs: 0.2 s of 60 s
test-rules: tests/integration-check.test.mjs: 6.7 s of 60 s
test-rules: tests/line-endings.test.mjs: 0.0 s of 60 s
test-rules: tests/local-residue.test.mjs: 0.0 s of 60 s
test-rules: tests/openspec-archive-rehearsal-captured-evidence.test.mjs: 4.8 s of 60 s
test-rules: tests/openspec-archive-rehearsal-combination.test.mjs: 7.4 s of 60 s
test-rules: tests/openspec-archive-rehearsal-conflicts.test.mjs: 6.2 s of 60 s
test-rules: tests/openspec-archive-rehearsal-eof-retry.test.mjs: 7.6 s of 60 s
test-rules: tests/openspec-archive-rehearsal-final-check.test.mjs: 3.3 s of 60 s
test-rules: tests/openspec-archive-rehearsal-hints-and-check.test.mjs: 5.3 s of 60 s
test-rules: tests/openspec-archive-rehearsal-mixed-endings.test.mjs: 5.4 s of 60 s
test-rules: tests/openspec-archive-rehearsal-recovery.test.mjs: 5.4 s of 60 s
test-rules: tests/openspec-archive-rehearsal-restoration.test.mjs: 8.6 s of 60 s
test-rules: tests/openspec-archive-rehearsal-reuse.test.mjs: 3.2 s of 60 s
test-rules: tests/openspec-archive-rehearsal-roadmap-evidence.test.mjs: 7.1 s of 60 s
test-rules: tests/openspec-archive-rehearsal-roadmap-tracked.test.mjs: 5.8 s of 60 s
test-rules: tests/openspec-archive-rehearsal.test.mjs: 2.6 s of 60 s
test-rules: tests/openspec-archive-transaction.test.mjs: 8.0 s of 60 s
test-rules: tests/openspec-feature-policy.test.mjs: 6.5 s of 60 s
test-rules: tests/openspec-preflight.test.mjs: 8.7 s of 60 s
test-rules: tests/openspec-runtime.test.mjs: 0.4 s of 60 s
test-rules: tests/osgk-release-bundle.test.mjs: 8.1 s of 60 s
test-rules: tests/osgk-updater.test.mjs: 13.4 s of 60 s
test-rules: tests/pi-extension-delivery.test.mjs: 9.0 s of 60 s
test-rules: tests/pi-extension-recovery.test.mjs: 9.1 s of 60 s
test-rules: tests/pi-extension-restoration.test.mjs: 10.8 s of 60 s
test-rules: tests/pi-extension.test.mjs: 2.6 s of 60 s
test-rules: tests/pi-trust.test.mjs: 0.2 s of 60 s
test-rules: tests/pre-integration-selection.test.mjs: 1.1 s of 60 s
test-rules: tests/roadmap-organization.test.mjs: 0.3 s of 60 s
test-rules: tests/session-handoff.test.mjs: 15.3 s of 60 s
test-rules: tests/target-creation-check.test.mjs: 1.1 s of 60 s
test-rules: tests/test-rules.test.mjs: 0.0 s of 60 s
test-rules: lane: 150.3 s of 120 s budget, 240 s timeout (over budget)
test-rules: full output: /tmp/osgk-test-logs/2026-11-17T13-37-28-483Z-3664874
pre-integration check: mode=full base=9c653adef8240737a071c8c64c9d852d328442a2 (openspec/changes/account-for-mechanics-and-code/model-roles.yaml changes kit behaviour)
```

## Change Complete

### Completion guard (2026-11-17)

- **Authority:** Human Acceptance 1 passed with the owner's "Approve and
  complete" (2026-11-17), recorded in `findings.md`, "Round 2".
- **Review record:** round 2 of `findings.md`, stable at the delivery
  `98cd6c76`. The accepted checkpoint is **A** = `952d0171`. Between
  `98cd6c76` and **A** only `findings.md` changed. No review blocker is
  open, so no waiver applies.
- **Diagnostics at A:** `openspec status` reports planning complete, with
  specs `skipped` (`skip_specs: true`, no delta files). 17 of 17 tasks are
  done. `openspec validate --strict` passes.
- **Target:** **T** = `main` = `origin/main` = `46c90410`. Paths that **T**
  changed since the base `9c653ade` share nothing with this change's paths.
- **Links:** the four Markdown links in the change folder all point inside
  it, so the archive move leaves them working. No Markdown link elsewhere
  points to the active change folder. The code-span mentions in
  `M/progress.md`, `M/README.md`, `M/decisions.md` and `M/audit.md` record
  where the sources were read at the time. They are left unchanged.
- **Used improvement packets:** none (proposal, "Improvement packet scan").

### Roadmap status

- **Item:** `roadmaps/action-framework-conversion/roadmap.md`, "A1d.
  Account for every mechanical step and code-held behaviour", read at
  **T**.
- **State before the edit:** the file was the same at **T** and on this
  branch, sha256 `3bbd457c20817b957869bb5ca4c1478a71c864532ddad50c59408ee12016e950`.
- **Edit:** the Status list item changes from "Proposed." to
  `Done; [account-for-mechanics-and-code](../../openspec/changes/archive/2026-11-17-account-for-mechanics-and-code/).`

### Practice archive and pre-integration check

`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
account-for-mechanics-and-code --target-ref 46c90410a9f945d6c054dfd8c4e2c699bccaada6
--run-integration-check --roadmap-file
roadmaps/action-framework-conversion/roadmap.md --json`

- **Result:** `passed`. The whitespace checks `synchronized-specs` and
  `prospective-integration` both returned status 0, with no findings.
  `specCombination`: `passed`, no comparisons (no spec deltas).
- **Pre-integration check:** `pass`, on tree
  `699c8f0233eacd64e18f1993b45c6d8a116e119b` over **T** `46c90410`. The
  declaration came from **T**, digest
  `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, and
  is the same on the change branch, so it ran once. The command was
  `node scripts/pre-integration-check.mjs`; it exited 0 after 120621 ms.
- **Saved rehearsal:** `/tmp/a1d-complete/rehearsal.json`, which is outside
  the repository.

### Archive

- **Command:** `node .openspec-kit/bin/openspec-native.mjs archive
  account-for-mechanics-and-code --json --yes`. It exited 0 with
  `archivedAs` `2026-11-17-account-for-mechanics-and-code` and
  `specsUpdated: false`, with no warnings. No `--skip-specs` and no
  `--no-validate` flag was used, because the `skip_specs: true` metadata
  covers it.
- **Comparison:** `openspec-archive-rehearsal.mjs --compare-synced
  /tmp/a1d-complete/rehearsal.json` returned `passed`, with no divergent
  paths.
- **State:** `openspec/changes/account-for-mechanics-and-code/` no longer
  exists. The change is only at
  `openspec/changes/archive/2026-11-17-account-for-mechanics-and-code/`.
  No accepted specification changed. `openspec validate --specs --strict`
  passed 29 of 29.
- **Links:** no rewrites were needed. The four internal links still
  resolve from the archive path. The roadmap's A1d Status link now
  resolves to the archive folder.

### Strategy reconciliation

The published strategy at **T** was compared with the accepted delivery.
Besides the Done edit, one consequence is material, so it goes to Roadmap
Develop as a separate step after integration. Nothing else in the roadmap
is written in this completion.

- A4b's outcome lists, with their exact text, the held items that it
  adopts from A6a (`drafts/routing.mapping.md`) and from A6b
  (`drafts/sessions.mapping.md`). It does not list A1d's 78 held items in
  `drafts/mechanics.mapping.md` (H-M1 to H-M88; 10 are withdrawn). It
  names only the update of the helper list in `rule-mechanics.md`.
- When the owner accepted the inventory, they also accepted a narrowing of
  the replay proof (J37): RP10, RP16 and RP17 of the cost record have no
  home, and no helper for session cost totals is added. The roadmap may
  need to record this for A4b or the runtime.

### Pre-integration gate on the integrated tree

- **C** = `215c8c03`, **T** = `46c90410` (unchanged after a fresh fetch).
  **T** is not an ancestor of **C**, so `git merge-tree --write-tree T C`
  gave **I** = `966ca93dcda09cd4456918495d58bfe20e31d369`, with no
  conflict. **I** was wrapped in a throwaway commit with parents **T** and
  **C** and no ref.
- `./osgk integration-check run --ref <throwaway> --practice
  /tmp/a1d-complete/rehearsal.json` gave `pre-integration check: reused
  from 699c8f0233eacd64e18f1993b45c6d8a116e119b`, for the reason
  `only-evidence-differs`. **X** = `699c8f02` (the tree from the practice
  archive) and **I** = `966ca93d`. The declaration digest was
  `8064a6c3…d41d`, and it was the same in **T** and **C**. This result is
  recorded as reused, not as a pass.
- This record goes in as one more completion commit. Only this file
  differs from **I**, so the gate is run again on the final tree before
  integration.

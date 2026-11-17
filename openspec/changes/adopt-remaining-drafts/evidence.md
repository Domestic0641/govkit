# Evidence: adopt-remaining-drafts

Short names as in `tasks.md`: W, K, C, N. Captured outputs are under
`evidence/`.

## Execute session 1 (tasks 1.1 to 5.2)

Started 2026-11-17 by the planner's launch through the session-handoff
helper (`--entry osgk-change-execute`, worker role, Opus 5.5 medium), at
`change/adopt-remaining-drafts@19677af29ec0fba3df2d4d99e27b168d23a5e5f9`.

### 1.1 Start state

- `paseo provider models pi` lists `claude-bridge/claude-opus-5-5`
  (Claude Opus 5.5 1M) and `claude-bridge/claude-fable-5-2` (Claude Fable
  5.2 1M).
- `session-handoff.mjs profile`, with sources including
  `C/model-roles.yaml` (layer `change`), setting `ask-on-escalation`:
  | Query | Role | Pair |
  |---|---|---|
  | `--entry osgk-change-execute` | worker | claude-bridge/claude-opus-5-5, medium |
  | `--entry osgk-change-complete` | worker | claude-bridge/claude-opus-5-5, medium |
  | `--entry osgk-plan-review` | planner | claude-bridge/claude-fable-5-2, low |
  | `--kind plan` | plan-reviewer | claude-bridge/claude-opus-5-5, high |
  | `--kind change` | change-reviewer | claude-bridge/claude-opus-5-5, high |

  Each row equals design D1's table.
- Worktree clean on `change/adopt-remaining-drafts` at `19677af29`.

### 1.2 Execution authority

- **Owner confirmation:** "One chnage" and "Confirm", 2026-11-17, to the
  protected planning meaning, kept word for word in
  `C/confirmed-meaning.md` (lines 140 and 142). It names the sittings and
  their models and approves Change Execute once Plan Review returns the
  plan stable.
- **Plan Review:** round 3 of `C/plan-review.md` records the owner's
  "approve." to Q1 to Q3 (each option A) and the result "stable at
  `d1cf7456` plus this record". That record is commit `19677af29`, the
  reviewed commit for every launch below.
- **Task files** in `C/sittings/` at `19677af29` (nine):
  `f1-apply-answers.md`, `f2-fix.md`, `l1-live-proofs.md`,
  `p1-exact-operations.md`, `s0-baseline.md`, `s1-sweep-inventory.md`,
  `s2-placing.md`, `s3-open-points.md`, `s4-audit.md`. They were last
  changed by `d1cf7456b` and are reviewed plan content.
- **No question before each launch** (design D2): the launch setting is
  `ask-on-escalation`, the owner's confirmation names every sitting and
  its model, and the task files are agent-written plan content that Plan
  Review reviewed (`--task-source agent`). So no per-launch question is
  asked.

### 1.3 Base checks

Outputs are in `C/evidence/base-*.txt`.

- From K, `node bin/check-framework.mjs`: exit 0, 41 `ok` lines, no other
  line (`base-check-framework.txt`).
- From K, `node bin/check-server.mjs`: exit 0, last line `0 problems`
  (`base-check-server.txt`).
- From W, `node bin/check-mapping.mjs <ledger>` and `--strict`. Each exits
  1, and every problem is a "not in ledger" line. Plain and strict are the same:

  | Ledger | Problems (expected) | Warnings | Files |
  |---|---|---|---|
  | planning | 7 (7) | 3 | `base-planning[-strict].txt` |
  | frame | 17 (17) | 39 | `base-frame[-strict].txt` |
  | change | 2 (2) | 43 | `base-change[-strict].txt` |
  | review | 1 (1) | 30 | `base-review[-strict].txt` |
  | execute | 3 (3) | 10 | `base-execute[-strict].txt` |
  | complete | 1 (1) | 0 | `base-complete[-strict].txt` |

  31 "not in ledger" problems in all, as Automated Evidence 1 expects.

### 1.4 Units

- `node openspec/changes/adopt-remaining-drafts/bin/adopt.mjs units`
  prints `units: 75 DI, 224 HI, 433 MN, 371 HK` and `ok`, the counts
  design D3 gives.
- Commit `9ca0c8739` "A4b sitting 0: units" adds `N/README.md`,
  `N/units.md` and `N/hunks.md` and changes no other path.

## Sittings

Launches so far: 3 of 11.

### 2.1 S0, the baseline (launch 1)

- **Launch:** `node .openspec-kit/bin/session-handoff.mjs start --work
  --task-file openspec/changes/adopt-remaining-drafts/sittings/s0-baseline.md
  --model claude-bridge/claude-opus-5-5 --thinking high --task-source agent
  --approval "One chnage / Confirm (...); task file as reviewed at
  19677af29ec0fba3df2d4d99e27b168d23a5e5f9"`. B = `409c3efb2`.
- **Helper result:** `launched` (`packet-delivered`), 1 attempt, session
  `301ecabf-1d52-49e9-a461-18e60046f97c`, workspace
  `wks_fd05bc30dffad2d4`. Requested pi / `claude-bridge/claude-opus-5-5`
  / high. `paseo inspect` observed the same model and thinking. Both equal
  design D1.
- **Wait:** one `paseo wait --timeout 3300`; idle.
- **Check:** passed.
  - Commits after B: seven `S0 register` commits (`09a74a2c5` to `bdc176fa6`),
    then `245074d24 S0 done`.
  - `git diff --name-only B HEAD`: `N/progress.md`, `N/register.md` only.
    Worktree clean. The handoff note is "S0, 2026-11-17" in `N/progress.md`.
  - `check register`: `register entries: 282`, `ok`.
  - Entries: 282. `Text: exact` 98, `needs placing` 184. `Adoption: none` 19.
- **Archive:** idle confirmed with `paseo ls`; `paseo archive` returned
  `archived` at 2026-11-17T15:41:47Z.

### 2.2 S1, the sweep inventory (launch 2)

- **Launch:** the D2 form with `sittings/s1-sweep-inventory.md`,
  `claude-bridge/claude-opus-5-5`, medium. B = `3d825f344`.
- **Helper result:** `launched` (`packet-delivered`), 1 attempt, session
  `19229913-f2a2-4e81-818e-7608d8823bb1`. Requested pi /
  `claude-bridge/claude-opus-5-5` / medium. `paseo inspect` observed the
  same. Both equal design D1.
- **Wait:** one `paseo wait --timeout 3300`; idle.
- **Check:** passed.
  - Commits after B: `S1 planning` `edc9a8bd0`, `S1 frame` `f5f606f4e`,
    `S1 change` `dc454023d`, `S1 review` `34f74b9fc`, `S1 execute`
    `91d637fb1`, `S1 complete` `8af240349`, `S1 segments` `bab1bf2fc`,
    then `3077935db S1 drift register 64424a6f to 03d40b79`, and last
    `c78186f31 S1 done`.
  - **Deviation:** `3077935db` has a message the task does not name. It
    holds only `W/conversion/drift/register.md`, which S1 may write, and
    S1's handoff note declares it. The paths and the final commit are as
    required, so it is recorded and not treated as a failure.
  - `git diff --name-only B HEAD`: `N/sweep.md`, `N/progress.md`, the six
    `W/conversion/<ledger>/ledger.md` files and
    `W/conversion/drift/register.md` only. Worktree clean. The handoff note
    is "S1, 2026-11-17".
  - `check sweep`: `sweep entries: 169`, `ok`. 166 hunks are carried
    forward with a reason. 17 entries (SW153 to SW169) come from the segments.
  - From W, `check-mapping.mjs <ledger>`, plain. Each exits 0 with no "not in
    ledger" line. Outputs are in `C/evidence/s1-<ledger>.txt`. Rows are those
    of S1's handoff note:

    | Ledger | New rows | `review:` rows | Old rows given a Note | Warnings (base → S1) |
    |---|---|---|---|---|
    | planning | 63 | 26 | 40 | 3 → 16 |
    | frame | 111 | 81 | 78 | 39 → 49 |
    | change | 30 | 23 | 28 | 43 → 45 |
    | review | 18 | 15 | 26 | 30 → 33 |
    | execute | 49 | 37 | 50 | 10 → 17 |
    | complete | 40 | 14 | 39 | 0 → 29 |

    311 new rows in all, 196 of them `review:`. The new warnings are
    new rows that no distillation group lists yet, or that are `review:`;
    S2 resolves them.
  - S1 records for S2 that the base kit contradicts `W/drafts/execute.md:63`
    and `W/drafts/review.md:126` on the pre-integration check (SW168,
    SW164). This is the known case of design "Risks and trade-offs".
- **Archive:** idle confirmed; `paseo archive` returned `archived` at
  2026-11-17T16:15:25Z.

### 3.1 P1, the exact operations (launch 3)

- **Launch:** the D2 form with `sittings/p1-exact-operations.md`,
  `claude-bridge/claude-opus-5-5`, medium. B = `f15a09cdd`.
- **Helper result:** `launched` (`packet-delivered`), 1 attempt, session
  `24128ace-f2cc-4324-8a74-f333ebcc6ebb`. Requested and observed (`paseo
  inspect`) pi / `claude-bridge/claude-opus-5-5` / medium, as D1 requires.
- **Wait:** one `paseo wait --timeout 3300`; idle.
- **Check:** passed.
  - Commits after B: `714efd09f P1 splices`, `a95bd8b51 P1 templates`,
    `210c5169a P1 held items`, `49ec3e481 P1 done`.
  - `git diff --name-only B HEAD`: `N/ops/10-exact.md`, `N/decisions.md`,
    `N/progress.md` only. Worktree clean. The handoff note "P1" has a
    "Left for S2" list.
  - `build --out ~/.cache/osgk-work/a4b/candidate-1`: `ok`. It rewrites 24
    draft-file pointers, and ops change 42 files. Output is in
    `C/evidence/p1-build.txt`.
  - Operations: 106 (`OP-E…`). By kind: 52 `replace`, 19 `splice`, 16
    `copy-file`, 14 `insert-after`, 2 `insert-before`, 2 `copy-section`,
    1 `delete`. 4 "Not spliced" lines (AD76, AD77, AD89, AD100).
  - Left for S2: 24 exact entries whose dependency S2 must place first,
    and 170 entries marked `needs placing`. P1's handoff note
    flags points for S2: `occurs: 0` on OP-E64 and OP-E68, `occurs: 2`
    on OP-E85, and two "Observed by" sentences (OP-E101 and OP-E102).
- **Archive:** idle confirmed; `paseo archive` returned `archived` at
  2026-11-17T16:30:13Z.

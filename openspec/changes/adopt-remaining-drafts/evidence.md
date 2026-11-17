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

Launches so far: 1 of 11.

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

# Evidence: design-routing-follow-ups-and-focus

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder. Execute orchestrator session:
Pi, `claude-bridge/claude-opus-5-5`, medium, started from `13ad12e1`
(reviewed plan `fb8dcf81`).

## 1. Start state

### 1.1 Models, bridge, roles and worktree: passed

- `paseo provider models pi` lists both D1 slugs:
  `claude-bridge/claude-opus-5-5` (Claude Opus 5.5 1M) and
  `claude-bridge/claude-fable-5-2` (Claude Fable 5.2 1M).
- Bridge entry present:
  `$HOME/.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts`
  (126072 bytes).
- `session-handoff.mjs profile` (change layer `C/model-roles.yaml`)
  resolves to D1's lifecycle table:

  | Query | Role | default | first-line |
  | --- | --- | --- | --- |
  | `--entry osgk-plan-review` | planner | opus-5-5 / high | opus-5-5 / high |
  | `--kind plan` (isolated Stage 1) | plan-reviewer | fable-5-2 / low | — |
  | `--entry osgk-change-execute` | worker | opus-5-5 / medium | opus-5-5 / medium |
  | `--entry osgk-change-review`, `--kind change` | planner | opus-5-5 / high | opus-5-5 / high |
  | `--entry osgk-change-complete` | completer | opus-5-5 / medium | — |

  All slugs are `claude-bridge/`.
- Worktree clean (`git status --porcelain` empty) on
  `change/design-routing-follow-ups-and-focus` at `13ad12e1`. Plan files
  (`proposal.md`, `design.md`, `tasks.md`, `sittings/`, `bin/`) are
  unchanged since `fb8dcf81`; only `plan-review.md` gained the round 3 and
  approval records.

### 1.2 Task approval

- **Work-launch task text approved verbatim before launch: passed.**
  `C/plan-review.md`, "Execution authority": the planner asked "Do you
  approve execution? A yes approves the task files in `sittings/` exactly
  as they are at `fb8dcf81`, with their model pairs. As before, it also
  waives a separate yes before each sitting launch." The owner answered
  **"Yes"** (2026-11-15). Reviewed commit `fb8dcf81`; approved files and
  blobs at that commit (unchanged at `13ad12e1`):
  - `C/sittings/s1-drafting.md` `4e03361d`
  - `C/sittings/s2-audit.md` `9fe4b243`
  - `C/sittings/s3-live-check.md` `3fbe0c63` (also for the rerun)
  - `C/sittings/r1-remediation.md` `ea08b2d8`

  Model pairs: design D1.
- **Separate ask before each launch: waived, not passed.** Owner's words
  (the "Yes" to the question above): "it also waives a separate yes before
  each sitting launch."

### 1.3 Base counts: recorded

From W, `node bin/check-mapping.mjs <ledger>` and `... --strict` for each
of the seven ledgers in `W/conversion/*/ledger.md`, at `13ad12e1` (W and
the kit equal to base `2a15af7a` for these paths). Full outputs:
[`evidence/base/`](evidence/base/) (one file per ledger and mode). Normal
and strict outputs are identical per ledger.

| Ledger | Result (normal = strict) | Exit |
| --- | --- | --- |
| change-initiate | 436 problems, 18 warnings | 1 |
| planning | 7 problems, 3 warnings | 1 |
| frame | 16 problems, 39 warnings | 1 |
| change | 0 problems, 33 warnings | 0 |
| review | 0 problems, 25 warnings | 0 |
| execute | 0 problems | 0 |
| complete | 0 problems | 0 |

The non-zero results are pre-existing at the base (kit sources added
since the ledgers were written, such as "not in ledger" requirements);
this change leaves ledgers untouched, so task 2.2 and 6.1 compare against
these outputs exactly.

### 1.4 Sitting 0: held routing rows: passed

- Command, from the worktree root:
  `node openspec/changes/design-routing-follow-ups-and-focus/bin/collect-routing-rows.mjs`
  (exit 0).
- Wrote `W/conversion/routing/held-rows.md` and `README.md`: base
  `2a15af7a`, collected at `13ad12e1`.
- Counts: **384 held** (frame 230, planning 91, review 24, change 25,
  execute 8, complete 6) and **36 note-only**, equal to design D3's
  planning counts; no difference to record. Topics: target 105,
  entry-action 62, frame 71, owner-messages 56, related-targets 48,
  working-mode 33, feedback 9.
- `git diff --quiet 2a15af7a -- W/conversion/*/ledger.md
  W/conversion/drift/register.md` exits 0 (read-only on ledgers).
- Commit `c26e6908` `A6a sitting 0: held routing rows` (2 files, only
  `W/conversion/routing/`).

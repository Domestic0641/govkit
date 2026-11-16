# Evidence: design-planner-session-and-launches

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder. Captured outputs are under
`C/evidence/`.

## 1. Start state and collected inputs

### 1.1 Start state

Checked 2026-11-16 by the first Execute orchestrator (Pi,
`claude-bridge/claude-opus-5-5`, medium), at `1aaac999`.

- **Models:** `paseo provider models pi` lists
  `claude-bridge/claude-opus-5-5` and `claude-bridge/claude-fable-5-2`.
  No model is missing.
- **Lifecycle roles:** `node .openspec-kit/bin/session-handoff.mjs profile`
  resolves, from the change overlay `C/model-roles.yaml` (layer `change`),
  setting `ask-on-escalation`:

  | Query | Role | Pair |
  |---|---|---|
  | `--entry osgk-change-execute` | `worker` | `claude-bridge/claude-opus-5-5`, medium |
  | `--entry osgk-change-complete` | `completer` | `claude-bridge/claude-opus-5-5`, medium |
  | `--kind plan` | `plan-reviewer` | `claude-bridge/claude-opus-5-5`, high |
  | `--kind change` | `change-reviewer` | `claude-bridge/claude-opus-5-5`, high |
  | `--entry osgk-plan-review` (planner, extra check) | `planner` | `claude-bridge/claude-fable-5-2`, high |

  All match design D1.
- **Worktree:** clean on `change/design-planner-session-and-launches`.
  Merge base with `main` is `137ebaa3` (the plan's base). `main` is at
  `b6a4ecc3`, which the proposal records as touching none of this change's
  inputs.
- **OpenSpec preflight:** `openspec-preflight.mjs --change
  design-planner-session-and-launches` returned `ready`, OpenSpec 1.14.1,
  Doctor healthy with no warnings.

### 1.2 Execution authority

- **Owner approval:** "approve", owner, 2026-11-16, to the protected
  planning meaning kept word for word in `C/confirmed-meaning.md`. Its
  section "What 'approve' starts" says Change Execute starts automatically
  once Plan Review returns the plan stable, unless the owner says "plan
  only". The owner did not say "plan only".
- **Plan Review:** round 3 of `C/plan-review.md` records "The plan is
  stable" at reviewed commit `78031551`. This session started at
  `1aaac999`, which adds only that review record; the plan is unchanged.
- **Task files** at `78031551`, all unchanged at `1aaac999`, with their
  design D1 pairs:

  | Task file | Sitting | Pair |
  |---|---|---|
  | `C/sittings/s1-drafting.md` | S1 | `claude-bridge/claude-fable-5-2`, high |
  | `C/sittings/f1-owner-answers.md` | F1 (if needed) | `claude-bridge/claude-fable-5-2`, high |
  | `C/sittings/s2-audit.md` | S2 | `claude-bridge/claude-opus-5-5`, high |
  | `C/sittings/f2-audit-fixes.md` | F2 (if needed) | `claude-bridge/claude-fable-5-2`, high |

- **No per-launch question.** None is asked before any launch (design
  D2): the launch setting is `ask-on-escalation` (confirmed by `profile`
  in 1.1), and the owner's confirmed plan names every sitting, its task
  file and its model. Each launch declares its task file as agent-written
  (`--task-source agent`).

### 1.3 Base checks

At `1aaac999` (tree of base `137ebaa3` plus planning files only):

- From K, `node bin/check-framework.mjs`: exit 0, 41 `ok` lines. As
  expected.
- From K, `node bin/check-server.mjs`: exit 0, last line `0 problems`. As
  expected.
- `node C/bin/collect-session-inputs.mjs --drafts-problems`: exit 0,
  8 actions and 5 problems (four on `idea.intent`, one on the follow-ups
  template), all from A6a's drafts. As expected. Saved as
  [`evidence/drafts-problems-base.txt`](evidence/drafts-problems-base.txt).

### 1.4 Sitting 0: session inputs

`node C/bin/collect-session-inputs.mjs` (no option) at `1aaac999`: exit 0.
It wrote `README.md`, `rows.md`, `mentions.md` and `sources.md` in
`W/conversion/sessions/`, committed as `cb2d6f87` "A6b sitting 0: session
inputs" (no whitespace finding from `git diff --cached --check`).

Counts, from the run and `--dry-run`, against design D3: all equal, no
difference to record.

| What | D3 | Observed |
|---|---|---|
| Rows | 34 (frame 21, planning 2, drift 9, register 2) | 34 (21, 2, 9, 2) |
| Mentions | 31 (adopted/drafted 9, background 22) | 31 (9, 22) |
| Sources | 37, 30 changed, 12 since `2a15af7a` | 37, 30, 12; none missing |
| Changed kit files outside the list | 0 | 0 |
| Changes archived in range | 26 | 26 |
| Ledger rows, `command:session-launch` | 85 | 85 (frame 58, review 15, execute 5, change 3, complete 3, planning 1) |
| Ledger rows, `command:worktree` | 57 | 57 |
| Ledger rows, `command:branch-cleanup` | 39 | 39 |

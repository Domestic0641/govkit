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

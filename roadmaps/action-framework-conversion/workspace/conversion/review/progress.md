# Progress: review

Every sitting reads this first and updates it last. One line per pass: who, when, what is done, where to resume. Counts come from `node bin/check-mapping.mjs review`.

| Pass | Role | Status | Sitting notes |
|---|---|---|---|
| 0 sources and skeleton | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | `sources.txt`: 6 whole files (brief §5's review row) and 2 `agent-action-runtime` requirement headings named by the drift register (design D3); skeleton 774 rows (plan-review skill 83, change-review skill 96, plan-review spec 112, change-review spec 105, governed-review spec 155, `review-and-response.md` 221, `agent-action-runtime` 2); 165 rows carry `carry:` pointers. Skeleton generated against the worktree tip `59875002`; its kit sources are identical to `9fd9aedd` (`git diff --quiet 9fd9aedd HEAD -- .agents .openspec-kit openspec/specs`, exit 0). Drift since `64424a6f`: one hunk, `review-and-response.md` line 327 |
| 1 inventory | converter | not started | skeleton: 774 rows (427 headings/items, 347 prefilled paragraphs) |
| 2a classify (plain) | converter | not started | |
| 2b classify (rest) | distiller | not started | |
| 3 distill | distiller | not started | |
| 4a catalogue drafts | converter | not started | |
| 4b action drafts | distiller | not started | |
| 5a audit | converter (fresh) | not started | |
| 5b for-owner | distiller | not started | |
| owner review | owner | not started | |

## Pass 1-2a log

Rows = the file's rows after the pass, split rows (`R<n>a`…) included. `review:` counts every row marked for the distiller. Checker problems are on this file's rows.

| # | File | Rows | Split rows | Appended | `review:` | Checker problems on these rows |
|---|---|---|---|---|---|---|
| 1 | `.agents/skills/osgk-plan-review/SKILL.md` | 188 | 105 | 0 | 19 | 0 (ledger: 644 problems, 0 warnings) |
| 2 | `.agents/skills/osgk-change-review/SKILL.md` | 193 | 97 | 0 | 23 | 0 (ledger: 565 problems, 0 warnings) |
| 3 | `openspec/specs/plan-review/spec.md` | 185 | 73 | 0 | 18 | 0; 1 warning (R211, `review:` with out-of-scope) (ledger: 455 problems, 1 warnings) |
| 4 | `openspec/specs/change-review/spec.md` | 154 | 49 | 0 | 16 | 0 (ledger: 352 problems, 1 warnings) |
| 5 | `openspec/specs/governed-review/spec.md` | 224 | 69 | 0 | 4 | 0 (ledger: 199 problems, 1 warnings) |
| 6 | `.openspec-kit/standards/review-and-response.md` | 333 | 112 | 0 | 10 | 0 (ledger: 2 problems, 1 warnings) |
| 7 | `openspec/specs/agent-action-runtime/spec.md` | 2 | 0 | 0 | 1 | 0 (ledger: 0 problems, 1 warnings) |

## Handoff notes

(what the next sitting must know that the files above do not say; keep short, newest last)

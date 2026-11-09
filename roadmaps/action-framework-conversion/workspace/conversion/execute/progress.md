# Progress: execute

Every sitting reads this first and updates it last. One line per pass: who, when, what is done, where to resume. Counts come from `node bin/check-mapping.mjs execute`.

| Pass | Role | Status | Sitting notes |
|---|---|---|---|
| 0 sources and skeleton | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-09) | `sources.txt`: 5 whole files (brief §5's execute row) and 2 `agent-action-runtime` requirement headings named by the drift register (design D3); skeleton 435 rows (execute skill 103, change-execution spec 87, `testing-and-evidence.md` 200, `recovery.md` 29, `coding.md` 14, `agent-action-runtime` 2); 30 heading rows carry `carry:` pointers. Skeleton generated against the worktree tip `03486874`; its kit sources are identical to `d4fadebb` (`git diff --quiet d4fadebb HEAD -- .agents .openspec-kit openspec/specs`, exit 0). Drift since `64424a6f` in the five files: none |
| 1 inventory | converter | not started | skeleton: 435 rows (140 headings/items, 295 prefilled paragraphs) |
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
| 1 | `.agents/skills/osgk-change-execute/SKILL.md` | 227 | 124 | 0 | 40 | 0 (ledger: 332 problems, 0 warnings) |
| 2 | `openspec/specs/change-execution/spec.md` | 160 | 73 | 0 | 19 | 0 (ledger: 245 problems, 0 warnings) |
| 3 | `.openspec-kit/standards/testing-and-evidence.md` | 222 | 22 | 0 | 17 | 0 (ledger: 45 problems, 0 warnings); 151 rows carry the change ledger's reading; `command:integration-check` redeclared in the new `catalogue-additions.md` |
| 4 | `.openspec-kit/standards/recovery.md` | 33 | 4 | 0 | 0 | 0 (ledger: 16 problems, 0 warnings); every row carries the frame ledger's reading |
| 5 | `.openspec-kit/standards/coding.md` | 14 | 0 | 0 | 0 | 0 (ledger: 2 problems, 0 warnings); every row carries the frame ledger's reading |
| 6 | `openspec/specs/agent-action-runtime/spec.md` (2 headings) | 2 | 0 | 0 | 1 | 0 (ledger: 0 problems, 0 warnings); both carry the review ledger's reading |

## Handoff notes

(what the next sitting must know that the files above do not say; keep short, newest last)

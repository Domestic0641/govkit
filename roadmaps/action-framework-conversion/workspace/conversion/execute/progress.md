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

## Handoff notes

(what the next sitting must know that the files above do not say; keep short, newest last)

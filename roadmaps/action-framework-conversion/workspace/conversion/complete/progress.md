# Progress: complete

Every sitting reads this first and updates it last. One line per pass: who, when, what is done, where to resume. Counts come from `node bin/check-mapping.mjs complete`.

| Pass | Role | Status | Sitting notes |
|---|---|---|---|
| 0 sources and skeleton | converter | done (converter, Claude Opus 5.5, medium, S1, 2026-11-10) | `sources.txt`: 4 whole files (the complete skill; the `change-completion`, `default-branch-integration` and `live-behaviour-checks` specs), 11 `operations-and-handoffs.md` sections ("Publish reviewed roadmap-only work" left out as Roadmap Develop's), 1 `agent-action-runtime` requirement heading named by the drift register (design D3); skeleton 323 rows (skill 141, `change-completion` 76, `default-branch-integration` 22, `live-behaviour-checks` 16, operations 67, `agent-action-runtime` 1); 12 heading rows carry `carry:` pointers (the operations sections, frame ledger; the runtime heading, review R774 / execute R435). Skeleton generated against the worktree tip `255b6185`; its kit sources are identical to `d359e0e3` (`git diff --quiet d359e0e3 HEAD -- .agents .openspec-kit openspec/specs`, exit 0). Drift since `64424a6f` over the set: `operations-and-handoffs.md` and `default-branch-integration/spec.md` (sources.txt header) |
| 1 inventory | converter | not started | skeleton: 323 rows (137 headings/items, 186 prefilled paragraphs) |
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
| 1 | `.agents/skills/osgk-change-complete/SKILL.md` | 270 | 129 | 0 | 48 | 0 (ledger: 182 problems, 0 warnings); `command:integration-check` redeclared in the new `catalogue-additions.md`; no kit drift in this file since `64424a6f`, so no re-read |
| 2 | `openspec/specs/change-completion/spec.md` | 145 | 69 | 0 | 33 | 0 (ledger: 106 problems, 0 warnings); the skeleton holds each requirement's statement only; no kit drift since `64424a6f`, so no re-read |
| 3 | `openspec/specs/default-branch-integration/spec.md` | 22 | 0 | 0 | 0 | 0 (ledger: 84 problems, 0 warnings); R224, R238 and R239 changed since `64424a6f` (`--eligible-prefix`, literal paths) and were re-read at `d359e0e3`; the commands' own mechanics |
| 4 | `openspec/specs/live-behaviour-checks/spec.md` | 23 | 7 | 0 | 0 | 0 (ledger: 68 problems, 0 warnings); read as execute read the testing standard's live-check sections (R268–R295); no kit drift since `64424a6f` |
| 5 | `.openspec-kit/standards/operations-and-handoffs.md` (11 sections) | 69 | 2 | 0 | 3 | 0 (ledger: 1 problem, 0 warnings); every paragraph carries the frame ledger's reading (R486–R565, R2329–R2331), translated and named in the Note; R271, R272 and R283 changed since `64424a6f` (`--eligible-prefix`) and were re-read at `d359e0e3`; R272 is new, with no frame row; the 3 `review:` rows are publication-policy rows (M16) |
| 6 | `openspec/specs/agent-action-runtime/spec.md` (1 requirement) | 1 | 0 | 0 | 1 | 0 (ledger: 0 problems, 0 warnings); carries execute R435 and review R774; `review:` for the archived-change recovery; unchanged since `64424a6f` |

## Handoff notes

(what the next sitting must know that the files above do not say; keep short, newest last)

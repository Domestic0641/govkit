# Plan: move-keeps-ignored-files

Items: move-keeps-ignored-files
Risk: low: a mistake shows at once: finish compares every moved file with the default branch before it commits, and the helper ships in no release
Openness: low: one clear outcome: take in exactly the moved tracked files whatever the ignore rules
Reach: low: two parts: the move helper's finish step and its test file

## Parts affected
- `.agents/skills/move-from-old-kit/move.mjs`: finish takes in every file the old kit's folders track on the default branch at its place under history, whatever the project's ignore rules, before its byte-for-byte comparison; nothing else is taken in by force · used by: the owner's move of a project (SKILL.md), dagster-etl next
- `tests/govkit/move-from-old-kit.test.mjs`: a move of a project whose ignore rules match history, and a file inside the old folders, finishes with every moved file committed unchanged and the ignore rules untouched · used by: the project's check
- Evidence read: the dagster-etl finish refusal (history-changed, 4,376 files) and its `.gitignore` line 210 `history/`, plus 32 files tracked though other rules match them (`managed-runtime/`, an evidence folder's own `.gitignore` of `*`)

## Actions that need a yes
- none: the change is in this repository only; the redo of the dagster-etl move after the merge is a separate step, asked on its own

## Tasks

### 1. finish takes in the moved files whatever the ignore rules
Realizes: A project on the old kit can be moved to govkit
Read: `.agents/skills/move-from-old-kit/move.mjs`, `tests/govkit/move-from-old-kit.test.mjs`, `govkit/bin/lib/git-store.mjs`
Actions: none
- 1.1 `.agents/skills/move-from-old-kit/move.mjs`: after its usual staging, finish adds by force exactly the paths under history that the old folders track on the default branch and that exist in the worktree, read as literal paths (not patterns) and passed on standard input so thousands of paths fit; untracked files in those folders stay untracked, and the byte-for-byte comparison and its refusal stay as they are, with the refusal's hint naming an ignore rule as well as a line-ending rule
- 1.2 `tests/govkit/move-from-old-kit.test.mjs`: a project with a top-level ignore rule `history/` and a nested `.gitignore` of `*` inside an old folder (its files tracked by force) is applied and finished; every moved file is on the move branch with its blob unchanged, the ignore files are unchanged, and an untracked ignored file in an old folder is not committed
Proof: `node --test --test-name-pattern="ignore" tests/govkit/move-from-old-kit.test.mjs` passes, the new test among those run
Where: a worker
Profile: cheap-executor: small mechanical change whose proof a command runs

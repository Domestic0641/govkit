## 1. Sitting 1: converter (Execute, Opus 5.5 medium)

- [ ] 1.1 For each of planning, frame and change, record the hunk list `git diff -U0 fdc4dc43 64424a6f -- <paths in sources.txt>` (expected 1, 97 and 1 hunks) in `evidence.md`. Verify the counts match or explain any difference.
- [ ] 1.2 In each ledger (`workspace/conversion/<ledger>/ledger.md`), apply design D2 for every hunk: carry unchanged locators forward, add new pass 1 and 2a rows citing `T` and the hunk, mark replaced rows `superseded by <row>`, and mark removed statements `removed from kit`. Leave a row at `review` rather than guess. Verify that every hunk in 1.1 names its row(s) or carry-forward reason (AE-2).
- [ ] 1.3 Write `workspace/conversion/drift/register.md` per D3 for the 15 archived changes from `2026-10-28-bootstrap-openspec-kit2` to `2026-10-31-check-integration-before-archive`, each with exactly one of the five dispositions. Verify AE-3.
- [ ] 1.4 Add held items to affected drafts per D4 (no rewrites). Verify each one names its row.
- [ ] 1.5 Apply DP-1, DP-2 and DP-4. Verify that `grep -rn fdc4dc43 workspace/STATUS.md workspace/conversion/*/sources.txt` hits only historical references.
- [ ] 1.6 Run AE-1. Record the counts and explain each difference by row. Commit sitting 1.

## 2. Sitting 2: classifier (only if rows remain at `review`)

- [ ] 2.1 If no rows are at `review`, record "not needed" and skip. Otherwise, ask the owner, then launch a work session through `session-handoff.mjs` with the explicit pair `claude-bridge/claude-opus-5-5` at high. It resolves the rows and sends owner-level conflicts to A3 as held items. If conflicts, or rows needing new catalogue entries, exceed about five, it stops and recommends a rerun at Fable 5.1 for owner approval. Verify that no row remains at `review` and that AE-1 holds. One commit.

## 3. Sitting 3: auditor (fresh session, fixes nothing)

- [ ] 3.1 Ask the owner, then launch a fresh work session through `session-handoff.mjs` with the explicit pair `claude-bridge/claude-opus-5-5` at high. It samples register entries and rows against the raw diffs, writes findings to `workspace/conversion/drift/audit.md`, and edits nothing else. One commit. Verify AE-4's report exists.

## 4. Sitting 4: remediation (only if audit findings)

- [ ] 4.1 If the audit has no findings, record "not needed". Otherwise, fix each finding at Opus 5.5 medium (Execute worker), mark it remediated in `audit.md` and rerun AE-1. One commit.

## 5. Verification

- [ ] 5.1 Run AE-1, AE-5 and AE-6. Record the results and BE-1 ("no behaviour change expected") in `evidence.md`.

# Tasks

Records go in `evidence.md` in this change. Design D1 to D3 are settled.
Return to planning if one cannot be followed.

## 1. Baseline

- [ ] 1.1 Record:
  - `origin/main` and local `main`, which must equal each other. Stop if they
    differ and cannot be fast-forwarded.
  - The four branches' tips and worktree status.
  - The `a16deeb5` baseline: the full test inventory (`node --test` over
    `scripts/test-inventory.mjs`) and `openspec validate --all --strict`.

  Stop if a worktree in the design table is missing.

## 2. Remove scope A

- [ ] 2.1 Write the D1 script at
  `~/.cache/osgk-remove-archived-evidence/scope-a.mjs` and copy it into
  `evidence.md`. Check it against these cases, recording each result:
  - `.openspec-kit/docs/generated/governance-actions.html` → kept;
  - `openspec/changes/archive/2026-10-10-confirm-governed-frame/evidence/task25-direct-review.md`
    → kept;
  - any `openspec/changes/archive/2026-10-10-confirm-governed-frame/evidence/*.json`
    → removed;
  - `evaluation/confirm-governed-frame/protocol.json` → removed;
  - `openspec/changes/archive/2026-10-13-prepare-osgk-specs-for-openspec-upgrade/planning-support/behavior-rehearsal.json`
    → removed;
  - `openspec/changes/remove-archived-evidence-history/evidence.md` → kept.
- [ ] 2.2 Delete and commit per D2. Record the count and bytes.
- [ ] 2.3 AE1: run the exact-deletion check from the proposal.
- [ ] 2.4 AE2: run the test inventory, strict validation and `git diff
  --check` on the tip, and compare them with 1.1.

## 3. Align branches

- [ ] 3.1 AE3: run D3 for each of the four branches, in the table order, and
  record each result.

## 4. Close

- [ ] 4.1 Run strict validation of this change and `git diff --check`. Commit
  the evidence records and hand off to Change Review.

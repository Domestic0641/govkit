# Tasks

Records go in `evidence.md` in this change. Design D1 to D4 are settled.
Return to planning if one cannot be followed.

## 1. Baseline

- [ ] 1.1 Record:
  - `origin/main` and local `main`, which must equal each other. Stop if they
    differ and cannot be fast-forwarded.
  - The four branches' tips and worktree status.
  - The `a16deeb5` baseline: `./osgk-test`, `./osgk-test --integration`
    and `openspec validate --all --strict`.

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
- [ ] 2.4 Add the D4 sentence to `docs/testing.md` and commit it
  (`execute: note removed evaluation observations in testing guide`).
- [ ] 2.5 AE2: run `./osgk-test`, `./osgk-test --integration`, strict validation and `git diff
  --check` on the tip, and compare them with 1.1.

## 3. Align branches

- [ ] 3.1 AE3: run D3 steps 1 to 3 in order and record each result.

## 4. Close

- [ ] 4.1 Run strict validation of this change and `git diff --check`. Commit
  the evidence records and hand off to Change Review.

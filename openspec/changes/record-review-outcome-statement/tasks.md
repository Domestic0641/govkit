## 1. Change Review skill

- [x] 1.1 In `.agents/skills/osgk-change-review/SKILL.md`, section "Evidence and acceptance", add one bullet after the outcome-explanation bullet and before the Human Acceptance bullet, carrying design Decision 4's settled content (record in `findings.md` whether the confirmed outcome was achieved, evidence pointer, delivery checkpoint; Complete relies on it and will not infer it; re-record when the checkpoint changes). Do not edit Change Complete. Proof: diff shows the single bullet.

## 2. Shared standard check

- [x] 2.1 Re-read `.openspec-kit/standards/review-and-response.md` and `.openspec-kit/standards/operations-and-handoffs.md` "acceptance readiness" text. Edit only if text implies the outcome may stay unrecorded; otherwise record "unchanged-compatible" in `evidence.md`.

## 3. Evidence

- [x] 3.1 Run `openspec validate record-review-outcome-statement --strict` and `git diff --check`; record results in `evidence.md`.
- [x] 3.2 Record in `evidence.md` a trace of the new skill bullet and requirement against the `change-completion` guard ("Completion requires Change Review's recorded outcome for the current checkpoint") and `osgk-change-complete/SKILL.md` line containing "recorded whether the confirmed outcome was achieved".
- [x] 3.3 Run the repository test entry point `./osgk-test` to confirm no regression; record the result.

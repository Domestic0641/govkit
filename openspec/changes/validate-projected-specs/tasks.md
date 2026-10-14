## 1. Helper

- [ ] 1.1 In `.openspec-kit/bin/openspec-archive-rehearsal.mjs`, after the `archive-warning` check and before the temporary commit, add the strict validation exactly as `design.md` Decision 1 states: `runRuntime(runtime, ['validate', '--specs', '--strict', '--json'], { cwd: copy })`; unparseable output or a spawn error gives `setup-failed`; any `valid: false` item or a non-zero exit gives `specs-invalid` with `paths` `openspec/specs/<id>/spec.md` and `detail` `{ summary, items }` holding only the invalid items and their issues. Proof: task 2.1.
- [ ] 1.2 In the helper's `help` text, add `specs-invalid` to the status list and add strict spec validation to the description line.

## 2. Tests (`tests/openspec-archive-rehearsal.test.mjs`)

- [ ] 2.1 Add the over-length MODIFIED requirement test that `design.md` Decision 4 describes. Assert that change validation passes first, then `specs-invalid`, the canary path, a `requirements[0]` issue, and an unchanged snapshot.
- [ ] 2.2 Lengthen the fixture's accepted `canary` Purpose to at least 50 characters (`design.md` Decision 4). Leave the test cases otherwise unchanged and confirm that the clean-change test still returns `passed` and the merge-conflict test still returns `merge-conflict`.

## 3. Skills

- [ ] 3.1 In `.agents/skills/osgk-change-complete/SKILL.md` step 5, add the strict spec validation to the description of what the helper checks, and add `specs-invalid` to the stopping statuses (`design.md` Decision 2). It is a plan or spec defect, so it routes to Change Update. Change nothing else.
- [ ] 3.2 In `.agents/skills/osgk-plan-review/SKILL.md` Preflight, add the rehearsal step after step 1 and before rigor selection, with the command, the target ref, the every-round rule, the record in `plan-review.md` and the four-way classification exactly as `design.md` Decision 3 states. Renumber the later Preflight steps and any references to them.

## 4. Documentation and validation

- [ ] 4.1 In `docs/testing.md`, change the `openspec-archive-rehearsal` row's purpose to: "Protect the practice archive and its strict spec validation, whitespace and merge checks before the real archive." Leave the other cells unchanged.
- [ ] 4.2 Run `node --test tests/` (Automated Evidence 1–2) and record the counts in `evidence.md`.
- [ ] 4.3 Run `openspec validate validate-projected-specs --strict`, `openspec validate --specs --strict` and `git diff --check`, then `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change validate-projected-specs --target-ref main --json` (Automated Evidence 3). Record the results in `evidence.md`.
- [ ] 4.4 Hand off to Change Review for Human Acceptance 1.

# Plan Review

## Round 1 — 2026-10-14

- **Entry:** automatic, from Change Initiate (`initiate:` checkpoint `88c3937f`).
- **Baseline:** branch `change/validate-projected-specs`, base `a7e9eb33`, clean tree; `isPlanningComplete: true`; strict change validation passed.
- **Coverage / rigor:** new; **Verification**, context-integrated. The change is narrow and reversible, and its claims are directly supported by the cited validator lines and local probes.
- **Archive rehearsal (current helper, T = `main`):** `passed`. Projected strict spec validation, run by hand in a copy after the archive: 23 passed, 0 failed.
- **Asymmetry probe:** in a fixture, an over-length MODIFIED requirement passed `validate <change> --strict`, archived with no warnings, then failed projected `validate --specs --strict` at `requirements[0]`. This confirms the design's premise and the planned test's shape.
- **Minimum sufficiency:** the outcome baseline is "stop before the real archive" (Change Complete only). The plan adds Plan Review to report the defect while the plan is still cheap to correct, and the owner confirmed that. The retained complexity is one helper branch, two skill steps and one test. No alternative is smaller and still complete.
- **Spec impact:** the `change-completion` MODIFIED requirement keeps all six existing scenarios and adds one. The `plan-review` ADDED requirement is compatible with the existing Preflight, correction-route and read-only requirements. `skip_specs` is absent, as required.

### Finding PR1-1 — existing fixture fails strict validation (blocking now)

- **Evidence:** the fixture's accepted `canary` Purpose is `Canary purpose.` (15 characters). Strict validation warns on a Purpose under 50 characters, so the clean-change and merge-conflict tests would return `specs-invalid`. Task 2.2 said to keep that test unchanged.
- **Disposition:** accepted. This is a bounded inaccuracy, covered by existing planning authority, with no change to protected meaning. Routed automatically to Change Update.
- **Correction:** `design.md` Decision 4 and task 2.2 now lengthen that one fixture string and confirm both tests keep their statuses.

## Round 2 — 2026-10-14

- **Entry:** Change Update return through Preflight, at checkpoint `7a9d4600`.
- **Coverage / rigor:** bounded (PR1-1 correction only); Verification, context-integrated.
- **Assessment:** the correction affects only the clean-change and merge-conflict tests. The whitespace test calls `checkTree` directly, and the scenario-loss and changed-Purpose tests stop at the archive before strict validation runs. No new defect.
- **Result:** **stable.** This grants no execution authority. Change Execute needs separate owner authority.

### Acceptance preview

- **Automated Evidence 1:** a new fixture test shows that an over-length MODIFIED requirement passes change validation but the rehearsal returns `specs-invalid` with the canary path and `requirements[0]`. The clean change still passes.
- **Automated Evidence 2:** `node --test tests/`, strict change and spec validation, and `git diff --check` pass.
- **Automated Evidence 3:** the delivered helper's rehearsal of this change against `main` returns `passed`.
- **Human Acceptance 1:** the owner confirms that the changed Change Complete step 5 and the new Plan Review Preflight step match the confirmed status classification.

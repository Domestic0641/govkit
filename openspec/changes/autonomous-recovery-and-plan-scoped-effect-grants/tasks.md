# Tasks

Each task applies the exact text in the named `design.md` decision.
Mechanical edits (wrapping, numbering, equivalent link paths) are permitted.
Where `proportional-fresh-context-review-routing` moved or reworded a target
paragraph, apply the same meaning at the corresponding place and record the
mapping in `evidence.md`. Any meaning change or conflict with that change
returns to Plan Review Stage 2.

## 1. Base

- [ ] 1.1 Confirm `proportional-fresh-context-review-routing` is archived and integrated on `main`, then rebase this branch onto that `main` through Operations. Verify `openspec validate autonomous-recovery-and-plan-scoped-effect-grants --strict` still passes and record the new base in `evidence.md`.
- [ ] 1.2 Recheck every MODIFIED requirement in `specs/` against the rebased accepted specs. Where 3b changed a requirement's text or scenarios, carry its accepted wording into the MODIFIED block with only this change's meaning added; verify strict validation passes and record each reconciliation in `evidence.md`.

## 2. Effect envelope and planning (Decision 1)

- [ ] 2.1 In `.openspec-kit/standards/planning-and-exploration.md`, apply Decision 1's three edits (§ Structure delivery tasks paragraph, protected-planning bullet, final confirmation paragraph). Verify the in-file anchor resolves with the documentation link check.
- [ ] 2.2 In `.agents/skills/osgk-change-initiate/SKILL.md` § Confirm the protected planning meaning, apply Decision 1's sentence replacement. Verify no "grant no execution authority" wording remains there.

## 3. Execute (Decisions 2 and 3)

- [ ] 3.1 In `.agents/skills/osgk-change-execute/SKILL.md`, apply Decision 2 (authority-gate paragraph, eligibility sentence). Verify "is not a grant" survives only in the new sentence's sense.
- [ ] 3.2 In the same skill, apply Decision 3 (step 2 stopping-cause bullet, step 4, § Stop and return). Verify links resolve.
- [ ] 3.3 In `.openspec-kit/standards/recovery.md` and `.openspec-kit/standards/workflow-rules.md`, apply Decision 3's escalation-route edits. Verify links resolve.

## 4. Plan Review and launches (Decision 4)

- [ ] 4.1 In `.agents/skills/osgk-plan-review/SKILL.md`, apply Decision 4 (escalation intake bullet, Change Review bullet sentence, protected-meaning correction bullet, Stage 1 envelope check, § Stop and return). Verify links resolve.
- [ ] 4.2 In `.openspec-kit/standards/harness-workspaces.md` § Owner-approved session launch, apply Decision 4's approval-source and route replacements. Verify links resolve.

## 5. Model roles (Decision 5)

- [ ] 5.1 Update `.openspec-kit/config/model-roles.yaml` to Decision 5 and add the Decision 5 assertions to `tests/session-handoff.test.mjs`. Verify `node --test tests/session-handoff.test.mjs` passes.

## 6. Specifications check

- [ ] 6.1 Confirm the delivered text satisfies every delta in `specs/change-execution`, `specs/plan-review`, `specs/change-initiation` and `specs/governed-work`, and that the unchanged-compatible owners in Decision 6 still hold. Record the result in `evidence.md`.

## 7. Evidence

- [ ] 7.1 Run Automated Evidence 1 (`./osgk-test`, `./osgk-test --integration`, strict validation, `git diff --check`, scoped `git diff --stat`) and record the results in `evidence.md`.
- [ ] 7.2 Produce Automated Evidence 2 per design § Evidence design: classify all 173 entries of `support/discovery-control-returns.json`, save `evidence/replay.md` with per-pattern counts, and link it from `evidence.md` with its limitation.

## Workflow follow-up

- Human Acceptance 1 is presented after Change Review.

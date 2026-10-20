# Tasks

Each task applies the exact text in the named `design.md` decision.
Mechanical edits (wrapping, numbering, equivalent link paths) are permitted.
If `main` has moved and reworded a target paragraph, apply the same meaning
at the corresponding place and record the mapping in `evidence.md`. Any
meaning conflict returns to Plan Review Stage 2.

## 1. Base

- [x] 1.1 Through Operations, compare this branch's base with current `main`; if `main` has moved, rebase onto it and recheck every MODIFIED and RENAMED requirement against the accepted specs. Verify `openspec validate autonomous-recovery-and-plan-scoped-effect-grants --strict` passes and record the base in `evidence.md`.

## 2. Effect envelope and planning (Decision 1)

- [x] 2.1 In `.openspec-kit/standards/planning-and-exploration.md`, apply Decision 1's three edits (§ Structure delivery tasks paragraph, protected-planning bullet, final confirmation paragraph). Verify the in-file anchor resolves with the documentation link check.
- [x] 2.2 In `.agents/skills/osgk-change-initiate/SKILL.md` § Confirm the protected planning meaning, apply Decision 1's sentence replacement. Verify no "grant no execution authority" wording remains there.

## 3. Execute (Decisions 2 and 3)

- [x] 3.1 In `.agents/skills/osgk-change-execute/SKILL.md`, apply Decision 2 (authority-gate paragraph, eligibility sentence). Verify "is not a grant" survives only in the new sentence's sense.
- [x] 3.2 In the same skill, apply Decision 3 (step 2 stopping-cause bullet, step 4, § Stop and return). Verify links resolve.
- [x] 3.3 In `.openspec-kit/standards/recovery.md` and `.openspec-kit/standards/workflow-rules.md`, apply Decision 3's escalation-route edits. Verify links resolve.

## 4. Plan Review and launches (Decision 4)

- [x] 4.1 In `.agents/skills/osgk-plan-review/SKILL.md`, apply Decision 4 (escalation intake bullet, Change Review bullet sentence, protected-meaning correction bullet, Stage 1 envelope check, § Stop and return). Verify links resolve.
- [x] 4.2 In `.openspec-kit/standards/harness-workspaces.md` § Owner-approved session launch, apply Decision 4's approval-source and route replacements. Verify links resolve.

## 5. Specifications check

- [x] 5.1 Confirm the delivered text satisfies every delta in `specs/change-execution`, `specs/plan-review`, `specs/change-initiation` and `specs/governed-work`, and that the unchanged-compatible owners in Decision 6 still hold. Record the result in `evidence.md`.

## 6. Evidence

- [x] 6.1 Run Automated Evidence 1 (`./osgk-test`, `./osgk-test --integration`, strict validation, `git diff --check`, scoped `git diff --stat`) and record the results in `evidence.md`.
- [x] 6.2 Produce Automated Evidence 2 per design § Evidence design: classify all 173 entries of `support/discovery-control-returns.json` without reading owner replies, save `evidence/replay.md` with per-pattern counts, and link it from `evidence.md` with its limitation.

## 7. Plan Review round 4 corrections

These tasks apply the revised text in `design.md` after Change Review round 1.
Earlier completed tasks stay complete; rerun only affected proof.

- [x] 7.1 In `.agents/skills/osgk-change-execute/SKILL.md` step 4 and `.openspec-kit/standards/recovery.md` § Escalate anything else, apply Decision 3's revised safety text (stop at once, no retry, escalate to Plan Review as a safety escalation). Verify § Stop and return no longer contradicts step 4 and that no text sends a safety failure from Execute directly to the owner.
- [x] 7.2 In `.agents/skills/osgk-plan-review/SKILL.md` § Stage 2 escalation bullet, add Decision 4's safety-escalation sentences. Verify links resolve.
- [x] 7.3 In `.openspec-kit/standards/planning-and-exploration.md` § Structure delivery tasks, add Decision 1's paragraph placing kit lifecycle launches and reviews outside the envelope. Verify the anchor still resolves.
- [x] 7.4 In `evidence/replay.md` and the Automated Evidence 2 entry in `evidence.md`, add the limitation that review-permission stops and manual-launch fallbacks are not counted, so "22 removed" is not a net measured benefit. Leave row classifications unchanged.
- [x] 7.5 Rerun the focused documentation tests, strict validation, `git diff --check` and scoped `git diff --stat`; reuse Automated Evidence 1's full-suite results unless an executable file changed. Record results and the 5.1 delta recheck for the revised requirements in `evidence.md`.

## 8. Launch-policy correction (Decision 7)

Source: Review Finding 4. Earlier tasks and their evidence stay valid; rerun only affected proof.

- [x] 8.1 In `.agents/skills/osgk-change-review/SKILL.md` and `.openspec-kit/standards/harness-workspaces.md` § Owner-approved session launch, apply Decision 7. Re-read the related launch instructions (Execute, Initiate, Plan Review, Change Complete, workflow-rules) and record in `evidence.md` that none of them still asks for a launch yes that `ask-on-escalation` does not require, or record the mapping of any other passage you correct.
- [x] 8.2 Rerun the focused documentation tests, strict validation, `git diff --check` and scoped `git diff --stat`; reuse Automated Evidence 1's full-suite results because no executable file changes. Recheck the governed-work delta against the delivered text. Record the results in `evidence.md`, together with the correction to the Human Acceptance 1 entry from findings.md RF4 (append only; keep its history).

## Workflow follow-up

- Human Acceptance 1 is presented after Change Review. After task 8, reassess only the acceptance claims that the Decision 7 delivery affects.

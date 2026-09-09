## Why

The shared external-advisory procedure already requires a proportional source-preservation decision, but a consuming workflow can still report durable incorporation complete without recording which branch it chose. One observed Roadmap Develop Review lost substantial reusable source reasoning, and the current structural test does not exercise this completion behavior.

This standalone correction adopts the advisory improvement packet at [Require an explicit external-advisory preservation decision](../../../improvements/archive/2026-09-09-require-external-advisory-preservation-decision/improvement.md). The active deterministic-governance-action-packets roadmap explicitly keeps this repair independent, so this plan creates no roadmap relationship or roadmap lifecycle effect.

## What Changes

- Make the existing two-way preservation decision an explicit completion condition for durable external-advisory incorporation.
- Require the selected result, and the retained packet locator when applicable, in the workflow's existing record or support-material decision.
- Keep the complete shared decision rule in Operations while giving Improvement Capture, Roadmap Develop, Change Initiate, Plan Review, and Change Review only their local completion consequence and canonical reference.
- Add focused behavioral coverage for both branches: a substantial Roadmap Develop packet that must be retained and a routine result whose owning records are sufficient.
- Preserve the current proportional rule: do not retain every packet and do not add a registry, matrix, score, transcript archive, semantic comparison system, or raw chain-of-thought record.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Require each eligible consumer to record the external-advisory source-preservation result before durable incorporation can complete.

## Impact

- Accepted behavior: `openspec/specs/governed-work/spec.md` after later synchronization and archival.
- Canonical procedure: `.openspec-kit/standards/operations-and-handoffs.md`.
- Consumer workflows: `.agents/skills/osgk-improvement-capture/SKILL.md`, `.agents/skills/osgk-roadmap-develop/SKILL.md`, `.agents/skills/osgk-change-initiate/SKILL.md`, `.agents/skills/osgk-plan-review/SKILL.md`, and `.agents/skills/osgk-change-review/SKILL.md`.
- Focused validation: `tests/external-governed-work.test.mjs` and the smallest additional fixture or test helper needed to exercise both decision branches.
- Distribution: changed Kit-owned files remain within the existing payload; no new runtime dependency, storage service, or publication mechanism is introduced.

## Confirmed Outcome and Authority

The owner confirmed on 2026-09-09 that every eligible consumer must make and record the existing proportional preservation decision before reporting durable incorporation complete, and approved standalone adoption of the source improvement packet. The same decision excludes universal retention, raw transcript preservation, generalized decision infrastructure, implementation during initiation, and roadmap mutation.

The authorized sequence is bootstrap admission, scaffold, ordinary diagnostics, governed branch creation, complete planning and intact packet disposition, validation, one `initiate:` checkpoint, and automatic Plan Review Preflight. Planning approval grants no implementation, acceptance, completion, release, push, or other external-effect authority.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Both preservation decisions are required before consumer completion

- **Check:** Run focused external-governed-work tests that exercise a substantial Roadmap Develop incorporation and a routine incorporation through a representative completion contract shared by all five named consumers.
- **Expected result:** Completion fails when no decision is recorded, succeeds with a no-retention decision when owning records preserve useful reasoning, and succeeds with a retained-packet decision only when its locator is recorded.

#### Automated Evidence 2: Shared ownership and consumer composition remain coherent

- **Check:** Run focused structural assertions over Operations, the accepted requirement delta, and all five consumer skills.
- **Expected result:** Operations owns the complete proportional rule; each consumer states its local completion consequence and points to Operations without copying the full decision procedure.

#### Automated Evidence 3: The distributed Kit and accepted OpenSpec delta remain valid

- **Check:** Run strict OpenSpec validation, the relevant distribution checks, and `git diff --check`.
- **Expected result:** The delta applies to the existing `governed-work` capability, all changed distributable files remain inside the payload boundary, and no structural or whitespace error is reported.

### Human Acceptance

#### Human Acceptance 1: The completion rule is clear and proportional

- **Observation or decision:** After independent Change Review, inspect one substantial and one routine example and decide whether the workflows make the decision unavoidable without implying that every packet must be retained.
- **Expected result:** The owner can identify the selected branch and, when applicable, the retained packet locator from the existing workflow record; routine results require no redundant packet.
- **Timing:** After independent review.

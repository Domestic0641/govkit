# Plan Review

## Preflight — automatic first-plan handoff

- **Entry provenance:** Automatic handoff from Change Initiate after complete-plan checkpoint `004e3b2692220a9bb44aa6656d3c9b3a3f9f8d4a`.
- **Target:** The complete standalone `qualify-pi-harness-compatibility` plan at that checkpoint.
- **Roadmap relationship:** No active roadmap materially applies. The owner's explicit standalone Direction subordinates this change to the broader portability outcome without creating roadmap scope.
- **Planning state:** OpenSpec 1.8.0 reports `isPlanningComplete: true`; proposal, four delta capability paths, design, and tasks are present; strict validation passes.
- **Mutation packet:** Immutable base `86dfbd3c32556b8d0a5303c014e03ba9ca691bde`; working commit `004e3b2692220a9bb44aa6656d3c9b3a3f9f8d4a`; exact effects are the new plan artifacts and intact archive/disposition of the selected two-file improvement packet.
- **Evidence dependencies:** Current accepted specs and standards for governed review, isolated profiles, OpenSpec runtime integration, distribution, Toolkit Sync, experiment readiness, documentation, and operations; installed Pi 0.84.1 runtime/package; npm current Pi 0.84.4 package/source inspected 2026-08-31; historical OpenSpec 1.8 Pi qualification evidence; clean Git checkpoint.
- **Overlap:** The working tree was clean at handoff and no concurrent overlapping change was observed. Active `define-preflight-task-contract` addresses a distinct task-contract outcome and does not alter the Pi harness/profile, discovery, or installer surfaces in this plan.

## Coverage and rigor

- **Coverage:** `new`. This target has no prior plan-review baseline.
- **Scope:** Cross-cutting changes to isolated-review semantics and profiles, current external harness compatibility, optional trusted extension code, conditional distribution/installation, and live qualification evidence.
- **Risk:** Consequential because an incorrect pass could claim independent review while permitting mutation, hidden session inheritance, arbitrary dispatch, false runtime identity, or incomplete cleanup.
- **Complexity:** Several existing owners must remain coherent, but the design avoids a new runtime owner and confines optional code to one narrow interface.
- **Uncertainty:** Material. Current package evidence supports ordinary discovery and feasibility primitives but does not establish a conforming isolated Stage 1 route.
- **Reversibility:** Normative and repository-local implementation is Git-reversible; live model/provider behavior and installed-target canaries require evidence and cleanup discipline.
- **Invalidated claims:** The old Pi-only `.pi/skills` discovery statement is likely stale; the internal-process-only dispatch interpretation is challenged. Existing Codex behavior, manual fallback, OpenSpec generation selection, and Toolkit Sync safety claims are intended to remain valid.
- **Credible alternatives:** Manual fallback only; configuration-only Pi mapping; one narrow Pi extension; preemptive `.pi/skills`/`selectedTools` activation; generic orchestration; or two changes. Stage 1 must compare the plan with the simpler complete alternatives, especially manual-only support and configuration-only support.
- **Rigor:** Deep challenge. The material uncertainty and interacting governance/security/compatibility decisions exceed Focused review, while the explicit fail-closed boundary and reversible repository-local design do not require Adversarial premise review.
- **Stage 1 mode:** Isolated read-only Stage 1 is mandatory for automatic `new` Deep review.

## Read-only Deep exploration

The presiding context applied the read-only Explore composition to the plan and relevant primary sources. It found the plan's central decision structure coherent: shared-root ordinary discovery is independent of OpenSpec `selectedTools`; the stock general Pi subagent example is feasibility evidence but violates the narrow interface; configuration-only, narrow-adapter, and stop are the only eligible branches; and a negative tranche cannot satisfy the confirmed compatibility outcome. This exploration makes no finding disposition and does not replace isolated Stage 1.

## Frozen-scope preview

The isolated packet will contain the complete plan, accepted counterparts for the four changed capabilities, canonical review/profile/experiment/architecture/documentation/operations rules, the selected improvement archive, current and historical Pi evidence locators, working checkpoint/diff, and this Preflight classification. It will exclude authoring conversation, private reasoning, unrelated history, and repeated deterministic output.

## Reviewer configuration

- **Owner selection source:** Current owner Direction, `use sol medium`.
- **Selected:** `gpt-5.6-sol`, reasoning `medium`; valid under the canonical supported Codex choices.
- **Requested:** `gpt-5.6-sol`, reasoning `medium` for the one isolated Stage 1 dispatch.
- **Actual:** Pending harness evidence from dispatch; selected and requested values do not establish actual runtime identity.

Stage 1, Stage 2, delta archive-applicability judgment, evidence/acceptance preview, findings, corrections, and stability remain pending. Review grants no implementation authority.

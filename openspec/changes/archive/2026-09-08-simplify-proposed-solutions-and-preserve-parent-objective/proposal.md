## Why

OSGK already says that governed work should be no larger than necessary, but that check can happen too late. Supporting work can also become detached from the objective that made it necessary, especially after work is split across changes or several fixes are added over time. Roadmap Item 5 closes those gaps before later testing and CLI work grows beyond the outcome it is meant to support.

## What Changes

- Make Change Boundaries the one place that explains how to choose the simplest complete result, keep supporting work tied to its original objective, decide whether support should become its own outcome, and reconsider a series of fixes that together change the plan.
- Before asking for approval, compare a substantial roadmap or change proposal with a credible simpler approach that still delivers the complete result. Do not discard necessary correctness, security, permission, recovery, compatibility, migration, documentation, or evidence.
- When supporting work needs a separate roadmap item or change for delivery reasons, preserve the objective and discovery reason that made it necessary. Scheduling work separately does not make it a separate objective. That requires useful value now and explicit owner approval.
- If a series of fixes would materially change the approved plan, stop the affected work and use the existing Plan Review and Change Update route.
- Reorganize the directly affected standards far enough for the owner and agents to understand one complete model: Research and Decisions owns evidence and alternatives, Planning and Exploration owns how that work enters planning and owner approval, Change Boundaries owns how much work is justified, Roadmaps owns the sequence of outcomes, and Review and Response owns independent challenge. Lifecycle skills state only the action they perform and what happens next. Stop when that model and its required journeys are coherent; do not continue into unrelated cleanup or cosmetic normalization.
- Preserve every decision-bearing rule in materially reorganized passages through a baseline-to-target semantic crosswalk, direct accepted-spec applicability checks, focused behavioral cases, full regression comparison, producer evaluation, and conditional Fresh Reader evidence.
- Present one detailed post-review owner walkthrough covering the final architecture, before/after structure, consumption paths, semantic preservation, regression evidence, and both distinct Human Acceptance decisions.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Supporting work stays tied to the objective that requires it; work becomes its own outcome only with current value and owner approval; a series of fixes is reconsidered when it would change the plan.
- `roadmap-development`: Before approval, Roadmap Develop compares its proposed sequence with a credible simpler sequence that still achieves the objective.
- `change-initiation`: Change Initiate compares the proposed outcome with the objective and the proposed plan with that outcome, and records why supporting work must be delivered separately.
- `plan-review`: Plan Review independently checks those comparisons and challenges support that has become a separate outcome or mandatory dependency without justification.
- `change-execution`: Change Execute selects the simplest implementation that satisfies the approved plan and stops when a series of fixes would change that plan.
- `change-review`: Change Review checks whether delivery or its corrections added features, responsibilities, mandatory dependencies, or lasting complexity that the objective and plan did not justify.
- `governed-review`: Shared review recognizes these defects and routes them through existing response classes.

## Impact

The planned implementation may update `.openspec-kit/standards/change-boundaries.md`, `roadmaps.md`, `planning-and-exploration.md`, `research-and-decisions.md`, and `review-and-response.md`; demonstrated gaps in the six lifecycle skills; the corresponding managed/distributed copies, tests, accepted specifications, and live links or generated locators. Documentation and Manage Documentation remain governing methods rather than new behavior owners. Historical records, unrelated documentation, Items 6–8, the OpenSpec schema, lifecycle phases, approval gates, registries, scores, services, and broad standards cleanup are excluded.

## Evidence and Acceptance Plan

### Automated Evidence 1: Semantic content preservation

Freeze the admitted pre-change baseline and account for every decision-bearing rule in materially reorganized passages as retained, moved, consolidated, intentionally changed under this plan, or removed only as stale duplication whose complete meaning remains available. Record moves, consumers, navigation effects, and proof in `design.md`, then record actual results in `evidence.md`. Any unexplained semantic orphan blocks completion.

### Automated Evidence 2: Canonical ownership and consumption

Prove one complete owner for each reusable rule, thin and correctly linked consumers, working anchors and generated locators, managed-source synchronization, distribution correctness, and no competing complete method or prohibited new framework.

### Automated Evidence 3: Core smallest-complete behavior

Use focused structural contract checks over the actual canonical standards and lifecycle consumers for an overbroad roadmap sequence, an overbroad change outcome or plan, an invalid smaller route that omits a required safeguard, and an Execute choice that would omit a stable-plan obligation. Verify that the first two instructions require exposure of the smaller complete route before approval and the latter two require rejection of incompleteness. Do not represent a test-local policy function as observed agent behavior.

### Automated Evidence 4: Separately scheduled support and separate outcomes

Use focused structural contract checks over the actual canonical sources to verify two distinct instructions: support may need a separate change while still serving the original objective, and support becomes its own outcome only when it provides useful value now and the owner explicitly approves that decision. Independent Change Review and Human Acceptance 2 assess the applied decision journey; automated checks prove the instruction contract, not universal agent behavior.

### Automated Evidence 5: Optional support and the combined effect of fixes

Use focused structural contract checks over the actual shared review and execution sources for an optional report, diagnostic, or helper proposed as a mandatory dependency and for a series of fixes that would materially change approved architecture, infrastructure, permissions, responsibilities, operating burden, or maintenance. Verify that both sources require the existing owner decision or correction route rather than automatic scope; leave applied judgment to independent review and Human Acceptance.

### Automated Evidence 6: Planning, update, and review preservation

Prove that Change Update consumes a fully confirmed correction without restarting Explore, research, or owner briefing, and run focused confirmation, authority, review-mode, correction-cycle, Human Acceptance, Fresh Reader, and unchanged lifecycle-routing regressions.

### Automated Evidence 7: Accepted specification integrity

Inventory every applicable accepted requirement and scenario, distinguish behavior changes from relocation, run direct archive-applicability comparison and a temporary archive candidate where useful, and require strict OpenSpec validation. Stop if validator success and direct semantic applicability disagree.

### Automated Evidence 8: Complete Kit regression

Before implementation, run and record the current focused suites, complete source suite, strict OpenSpec validation, generated/synchronized-output checks, link and fragment checks, and distribution checks. After implementation, repeat the affected and complete suites and explain every new failure against the frozen baseline before changing implementation or tests. Do not weaken an assertion without identifying and preserving its behavioral claim.

### Automated Evidence 9: Documentation result

Apply Documentation producer evaluation to every materially revised standard, skill, guide, and generated human document. After stabilization, apply the existing conditional Fresh Reader trigger to the stable route-heavy passages; record an honest skip and frozen packet if the sanctioned independent reader is unavailable.

### Human Acceptance 1: Standards architecture and semantic preservation

After independent Change Review, the owner confirms in one consolidated walkthrough that both the detailed rules and the overarching documentation architecture are understandable. The owner can form and confidently navigate one coherent mental model: what question each canonical standard answers, why the rule belongs there, how the standards compose from exploration through planning, review, execution, and later reconsideration, which lifecycle skills invoke each rule, what moved or consolidated and why, where a future maintainer goes for each decision, and whether any complete method remains duplicated. The walkthrough starts with three ordinary-language rules: compare a proposal with a simpler complete approach before approval; keep separately scheduled support tied to the objective that needs it unless the owner approves a separate outcome; and reconsider a series of fixes when together they would change the approved plan. It does not require the owner to translate internal terminology or accept a new administrative framework.

### Human Acceptance 2: Core Item 5 outcome

In the same walkthrough, the owner separately confirms from a representative decision journey and the evidence that substantial proposals expose a credible simpler complete approach before approval, preserve required safeguards and the original objective when support is scheduled separately, require current value and owner approval before treating support as its own outcome, and reconsider a series of fixes when together they would materially change the approved plan.

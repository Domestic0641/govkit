## Context

Improvement Capture already scales investigation and proposal development to
the opportunity, checks related packets and roadmap fit, and uses a shared
conversational confirmation before writing. It does not explicitly separate
proposal development from a quality review of the developed result. See
`proposal.md` for the approved outcome and
`specs/improvement-reporting/spec.md` for the behavior contract.

The shared review standard already owns the material Stage 1 inspection rules
used by Roadmap, Plan, and Change Review, while the change-boundary standard
owns minimum sufficiency and credible simpler-complete-alternative comparison.
Improvement Capture should consume that assessment content so review quality
does not drift. Its packets remain advisory intake with no lifecycle phase, so
it must not import Preflight, Stage 1/Stage 2 routing, records, isolation, or
independent-review semantics.

## Goals / Non-Goals

**Goals:**

- Add an explicit proposal-quality pass between development and durable-content
  confirmation.
- Scale the pass from concise verification to fuller challenge using material
  factors rather than document size or a fixed checklist quota.
- Make every affected review surface visible enough to test while keeping the
  ordinary narrow flow lightweight.
- Reuse one shared material review assessment across Roadmap, Plan, Change,
  and Improvement Capture review and make risk/reward explicit there.
- Resolve supported in-scope findings before confirmation and surface
  consequential choices to the owner.
- Preserve a categorical no-isolation invariant for this workflow.

**Non-Goals:**

- Making improvement review independent or part of governed lifecycle review.
- Adding Stage 1/Stage 2 records, a reviewer profile, a subagent route, a fresh-
  session handoff, or a separate review artifact.
- Creating an Improvement Capture-specific copy of the shared assessment
  checklist or changing existing lifecycle review routing.
- Adding scores, numerical budgets, caches, context services, or intake
  automation.
- Changing packet format, promotion rules, capture approval, or remote-write
  authority.

## Decisions

### Use one same-context develop, review, confirm, and verify sequence

The skill will use this order:

1. qualify, investigate, relate, and develop the proposal;
2. apply the shared material review assessment to the developed result at
   proportionate depth in the same context;
3. incorporate supported in-scope corrections and recheck affected claims, or
   stop for a consequential owner decision;
4. present the shared durable-content and exact-effects confirmation;
5. after approval, write only the agreed packet; and
6. verify fidelity and report the result; on mismatch, stop later and remote
   effects, disclose exact residual state, and apply the recovery boundary
   below.

Putting review before confirmation ensures the owner approves the reviewed
result. The post-write check protects against authoring drift without creating
another review cycle.

Rejected alternatives:

- Review after capture: would ask the owner to approve content that may still
  have material quality defects and could require a second write approval.
- Review both before and after capture: duplicates the material pass; only a
  narrow fidelity check is needed after writing.
- Reuse governed Roadmap or Plan Review directly: imports lifecycle records,
  independence semantics, and possible isolation into advisory intake.

### Reuse the shared assessment without reusing lifecycle orchestration

`review-and-response.md` will remain the single owner of the material review
assessment. Its existing Stage 1 checklist already covers completeness,
complexity, owner intent, assumptions, alternatives, failure paths, risk,
proof, direct effects, and governance integrity. The implementation will make
that assessment visibly reusable and add one missing factor: compare expected
benefit and risk reduction with introduced risk, implementation effort,
routine operational overhead, maintenance burden, reversibility, and the
simplest credible complete alternative. `change-boundaries.md` remains the
canonical owner of minimum sufficiency.

Roadmap, Plan, and Change Review already reach these rules through the shared
review standard. Improvement Capture will add a thin reference and apply the
same assessment content before confirmation. It will not call the lifecycle
review workflow, label its pass Stage 1 or Stage 2, create review records,
select rigor tiers, or dispatch a reviewer.

Rejected alternatives:

- Copy the checklist into Improvement Capture: creates drift and would require
  future review corrections in two owners.
- Generalize all review routing around Improvement Capture: changes lifecycle
  architecture to solve an assessment-reuse problem.
- Add risk/reward only to Improvement Capture: would leave the observed
  planning-review failure possible in Roadmap, Plan, and Change Review.

### Calibrate depth from material factors without fixed scores

The workflow will consider consequence, uncertainty, evidence strength,
privacy and transfer risk, reversibility, dependencies, credible alternatives,
expected value, introduced and reduced risk, implementation effort, routine
operational overhead, and maintenance burden. Directly supported narrow work
receives concise verification; material uncertainty, consequence, or an
unfavorable risk/reward relationship expands the challenge only as far as the
affected surfaces require. Every run still checks the applicable shared
assessment surfaces named by the spec.

This matches the intent of proportional roadmap review without copying its
four-tier lifecycle routing or isolated-review rules.

Rejected alternatives:

- One exhaustive pass for every proposal: adds friction to simple defect
  capture.
- A numerical complexity score or document-size threshold: substitutes a
  proxy for judgment and conflicts with the existing evidence-led boundaries.
- Four formal rigor tiers: adds labels and routing that advisory capture does
  not need.

### Keep findings conversational and packets ordinary

Supported corrections within the intended proposal can be folded into the
developed content and rechecked before confirmation. A finding that changes
the intended result, files, effects, authority, or exposes competing
consequential options stops for the owner. Nonblocking ideas remain outside the
proposal unless separately selected.

No dedicated review log will be created. After approval, useful evidence,
alternatives, rationale, limitations, and unresolved points live in the normal
proposal or optional support files. This keeps the packet usable and avoids a
new artifact system.

### Recover from authoring drift without broadening approval

The post-write check compares the actual paths, file set, material content,
boundaries, and effects with the reviewed result and exact capture approval. A
mismatch immediately stops draft-PR routing and every later effect. The
workflow reports the exact residual local state and does not label it approved.

When the existing approval still covers a safe write that merely reconciles
the packet to the exact reviewed and approved result, the workflow may make
that correction and repeat the fidelity check. If recovery would change the
result, path, files, boundaries, or effects—or existing authority is unclear—it
must obtain a new exact owner decision before another material write.

Rejected alternatives:

- Report mismatch without a recovery route: leaves a divergent local packet
  available for accidental remote routing.
- Automatically rewrite any mismatch: could convert detection into authority
  for a materially different packet or effect.
- Delete the packet automatically: is destructive, can discard useful residual
  state, and is not authorized by capture approval.

### Make no isolation an unconditional workflow invariant

The skill and accepted behavior will state that all Improvement Capture review
runs in the presiding context and never dispatches a reviewer or subagent,
regardless of novelty, complexity, or depth. It will not claim independence.
Read-only Explore remains available to deepen investigation, but its result is
input to the same-context review rather than a reviewer return.

Rejected alternatives:

- Isolate only complex proposals: directly contradicts the approved outcome
  and adds reviewer architecture without demonstrated need.
- Offer fresh-session review as a fallback: fragments a single conversational
  capture interaction and weakens the categorical boundary.

## Documentation plan

- **Scope element:** Improvement Capture's proportional review interaction.
  **Audience and lasting need:** Agents need the exact sequence, calibration
  factors, review surfaces, finding route, and no-isolation invariant; owners
  need to understand what is reviewed before they approve capture. **Document
  and location:** `.agents/skills/osgk-improvement-capture/SKILL.md` and
  `.openspec-kit/docs/improvement-proposals.md`. **Action:** UPDATE.
  **References to update:** `.openspec-kit/README.md` and any direct roadmap-
  standard consumer that describes the capture handoff. **Proof:** focused
  structural assertions, representative capture flows, link/structure checks,
  and the fresh-reader observation in the evidence plan.
- **Scope element:** Shared material review assessment. **Audience and lasting
  need:** Roadmap, Plan, Change, and Improvement Capture reviewers need one
  canonical quality rule with an explicit risk/reward comparison. **Document
  and location:** `.openspec-kit/standards/review-and-response.md`, retaining
  `.openspec-kit/standards/change-boundaries.md` as the minimum-sufficiency
  owner. **Action:** UPDATE the shared assessment and add only thin consumer
  references where absent. **References to update:** Improvement Capture;
  existing lifecycle review skills only if their current shared-standard links
  become inaccurate. **Proof:** structural single-owner assertions and
  representative review cases across all four consumers.
- **Scope element:** Improvement packet format and separate remote draft-PR
  gate. **Audience and lasting need:** No enduring behavior changes. **Document
  and location:** proposal/evidence/support templates and remote-route guidance.
  **Action:** NONE because the review changes proposal development quality and
  order, not packet shape or external authorization. **References to update:**
  none unless implementation finds a direct summary that becomes inaccurate.
  **Proof:** regression assertions preserve templates and the existing remote
  authorization contract.

## Risks / Trade-offs

- **[Risk] “Review” implies independent assurance** → Always label it context-
  integrated, prohibit isolated dispatch and independence claims, and explain
  its advisory quality-control role.
- **[Risk] Simple captures become ceremonially heavy** → Use factor-based
  concise verification and prohibit fixed scores or mandatory long records.
- **[Risk] Self-review misses assumptions from proposal development** → Require
  an explicit second pass over named surfaces and use read-only Explore when
  deeper investigation is warranted, while acknowledging no independent
  assurance.
- **[Risk] Findings expand proposal scope** → Correct only within the intended
  result and stop for material choices or effect changes.
- **[Risk] Risk/reward becomes a ceremonial checklist** → Require a concrete
  comparison only at depth justified by material cost, benefit, or risk, and
  permit a concise finding when the balance is obvious.
- **[Risk] Improvement Capture duplicates shared rules** → Keep the assessment
  canonical in the shared review standard and use one thin reference from the
  capture skill.
- **[Risk] Reviewed content changes during authoring** → Run a post-write
  fidelity check; stop later and remote effects, report residual state, and
  limit repair to exact already-approved reconciliation or a new owner decision.
- **[Trade-off] No isolated reviewer limits fresh-context challenge** → Accept
  that limitation intentionally to keep Improvement Capture lightweight and
  conversational; later roadmap and change workflows retain their own review.

## Migration Plan

Update the owning skill, accepted behavior, human guide, direct summaries, and
focused tests in one delivery. Existing improvement packets need no migration.
If validation or review fails, revert the bounded source changes; no data or
external-state recovery is required.

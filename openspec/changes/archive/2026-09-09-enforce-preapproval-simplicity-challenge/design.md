## Context

See [proposal.md](proposal.md) for the regression and Roadmap Item 5B. The
current system already assigns minimum-sufficiency responsibilities to Change
Initiate, Plan Review, Change Execute, and Change Review, with the shared rule
in `.openspec-kit/standards/change-boundaries.md`. The failure is operational:
the instructions can be satisfied ceremonially without establishing or using a
credible minimum-complete baseline.

Item 5A introduced same-context rewrite for communication and is now complete.
Item 5B composes with that behavior but does not use rewrite as its decision
mechanism.

## Goals / Non-Goals

**Goals:**

- Turn the existing objective-preservation and minimum-sufficiency rule into a
  concrete decision pattern with observable lifecycle consequences.
- Keep one canonical decision model and five authority-correct thin consumers.
- Detect both overbroad outcomes and overbuilt plans or implementations while
  retaining complexity necessary for complete, safe, truthful delivery.
- Prove negative and positive behavior at producer and independent-review
  boundaries, including genuine use rather than structural wording alone.

**Non-Goals:**

- No new skill, stage, approval, reviewer, score, registry, worksheet,
  checklist artifact, service, hook, evaluator, or state model.
- No universal requirement to enumerate every possible affected surface or a
  fixed number of alternatives.
- No Item 6 evidence-proportionality work, unrelated improvement adoption,
  historical Item 5 rewrite, or implementation before Item 5A completion.
- No definition of “simplest” as minimum files, components, tasks, tests, or
  words.

## Decisions

### 1. Change Boundaries owns OBJECTIVE → BASELINE → CHALLENGE → RECONCILE

The standard will express one canonical planning procedure:

1. identify the governing objective, current item/change boundary, and result
   required now;
2. establish credible smallest-complete outcome and plan baselines;
3. compare material differences in behavior, architecture, state,
   specification, documentation, infrastructure, compatibility, recovery,
   migration, environment coverage, operating burden, and proof; and
4. classify additions as necessary now, owned elsewhere, optional and
   deferred, or a separate consequential outcome.

The procedure remains proportional: a narrow correction can reconcile the
few material differences briefly. Reapplication is triggered only by material
expansion.

**Alternative — keep the current general wording:** rejected because two real
runs passed it without the intended decision.

**Alternative — mandate a checklist or form:** rejected because it adds
ceremony and fixed surface without ensuring a credible baseline.

### 2. Lifecycle consumers remain thin and authority-specific

- Change Initiate runs the complete planning comparison before protected
  confirmation, emits its brief result in the protected preview, and repeats
  the affected comparison after material expansion.
- Plan Review independently challenges the producer result, including vacuous
  alternatives and later-item absorption. If Stage 2 accepts a material plan
  change, it reapplies and emits the affected comparison before authorizing the
  correction.
- Improvement Capture runs the proportional comparison before exact capture
  approval, emits the result with the proposed capture, and repeats the affected
  comparison after material expansion.
- Change Execute compares material implementation decisions only with the
  reviewed plan. It can simplify implementation but cannot reopen planning.
- Change Review remains read-only, compares delivery with objective and plan,
  classifies the source of excess complexity, and routes findings.

**Alternative — a new minimum-sufficiency skill:** rejected. Unlike
same-context rewrite's identical producer transformation, these consumers have
different inputs, authority, and consequences. A skill would centralize
lifecycle-specific policy or become a shallow link wrapper. Reconsider only if
implementation exposes unavoidable duplication of one identical executable
producer operation.

Each workflow shows the result in its existing preview or review record. The
result is not a receipt, worksheet, new artifact, or proof of independent
agreement. Empty categories may be omitted, but a bare claim that the
procedure ran is insufficient.

### 3. Baselines must be credible and complete

An incomplete partial control cannot establish the lower bound, and an
obviously oversized service, database, framework, registry, or platform is not
a meaningful comparison. Each retained material addition must trace to the
objective, approved outcome or plan, a required safeguard, delivery,
compatibility, migration, recovery, documentation, or truthful proof.

This protects necessary complexity. For example, several supported canonical
writers may require authoritative remote serialization; the minimum route may
include a lease while still rejecting a database, queue, or generalized
coordination service.

### 4. Same-context rewrite stays independent

Minimum sufficiency decides what work is justified. Same-context rewrite makes
the resulting settled explanation easier to understand. Initiate performs the
minimum-sufficiency reconciliation before rewriting and presenting protected
meaning; later durable planning prose receives its existing rewrite pass.
Execute and Review retain their existing rewrite timing without using rewrite
as proof that the selected work is minimal.

### 5. Three deltas state newly explicit observable behavior

Accepted specifications already contain the broad Item 5 responsibilities.
Direct comparison shows three observable gaps: credible baselines and an
emitted result in initiation; non-vacuous independent planning review and an
emitted Stage 2 reapplication; and an emitted Improvement Capture comparison
with reapplication after material expansion. Execute and Change Review already require minimum-sufficient delivery,
cumulative reconsideration, objective/plan comparison, necessary-complexity
preservation, and correction routing. Their operational instructions may be
made more reliable, but duplicate accepted requirements would add drift rather
than protection. Documentation wording, canonical ownership, and test changes
do not create further capabilities.

## Documentation Plan

| Surface | Audience and need | Owner / action | Proof |
| --- | --- | --- | --- |
| Minimum-sufficiency decision model | Agents choosing or challenging governed work | `.openspec-kit/standards/change-boundaries.md` — update as canonical owner | Semantic comparison, link/anchor checks, negative and positive fixtures |
| Initiation invocation | Agents preparing protected planning meaning | `.agents/skills/osgk-change-initiate/SKILL.md` — thin update, including the emitted reconciliation before confirmation | Narrow restoration and roadmap-boundary fixtures; real-use initiation record |
| Independent planning challenge | Plan reviewers | `.agents/skills/osgk-plan-review/SKILL.md` — thin update, including emitted Stage 2 reapplication after accepted material change | Vacuous-alternative, material-correction, and necessary-complexity review cases |
| Improvement capture invocation | Agents investigating and presenting improvement proposals | `.agents/skills/osgk-improvement-capture/SKILL.md` — thin timing, emitted-result, and reapplication update | Capture timing and bare-claim rejection fixtures |
| Implementation challenge | Executing agents | `.agents/skills/osgk-change-execute/SKILL.md` — thin update | Smaller-boundary and required-coordination cases; one real decision record |
| Delivered-result challenge | Change reviewers | `.agents/skills/osgk-change-review/SKILL.md` — thin update | Passing-tests overbuild and necessary-complexity cases; review routing record |
| Accepted contracts | Maintainers and installed consumers | `change-initiation`, `plan-review`, and `improvement-reporting` delta paths — modify; `change-execution` and `change-review` — no delta | Direct accepted-requirement comparison, strict validation, archive rehearsal |
| Owner guidance and navigation | Maintainers and users | Assess directly affected existing guides, generated copies, maps, and links; update only stale behavior or navigation | Documentation journey, synchronization, distribution, and link checks |
| Historical and unrelated material | Historical readers and other objectives | No change | Scoped diff and link checks |

Every materially revised durable prose target receives the existing
same-context rewrite before stabilization. The documentation review verifies
canonical ownership and thin consumers rather than duplicating the procedure.

## Evidence rationale

The proposal owns the stable Evidence and Acceptance Plan. Focused fixtures
prove the published instruction contract and regression-sensitive source
relationships, not universal agent behavior. This Item 5B initiation is useful
baseline evidence because it exposed the plan defects before correction, but
it cannot prove behavior caused by instructions that were not yet delivered.
Genuine later Initiate, Execute, and Change Review observations remain required
when their material decisions arise. Same-context rewrite evidence supports
composition but cannot substitute for minimum-sufficiency acceptance.

## Risks / Trade-offs

- **Ceremonial compliance survives new wording** → Require credible complete
  baselines, an emitted material reconciliation at the decision point,
  negative/positive fixtures, and real-use observations rather than a bare
  “already minimal” conclusion.
- **The correction becomes its own complexity framework** → Keep one standard
  owner, five thin consumers, and the explicit no-new-skill and no-new-state
  boundaries.
- **Simplicity removes necessary safeguards** → Require a complete baseline and
  positive cases that retain correctness, safety, recovery, compatibility,
  migration, documentation, and proof.
- **Lifecycle authority blurs** → State each consumer's allowed action and use
  the existing Update/review routes for plan-changing discoveries.
- **Specification deltas restate existing behavior too broadly** → Modify only
  the three accepted requirements with demonstrated gaps, preserve every
  accepted scenario, and verify archive applicability directly.
- **Item 5A completion changes accepted contracts** → Recheck its archived
  result and current accepted specifications before Item 5B execution.

## Migration Plan

1. Verify Item 5A completion and freeze accepted Item 5 behavior, affected
   instructions, tests, generated copies, and current baselines before editing.
2. Strengthen Change Boundaries, then update the five thin lifecycle consumers
   and only directly affected guidance or generated copies.
3. Add focused negative and positive fixtures alongside the behavior they
   protect; record genuine lifecycle observations when the relevant decisions
   arise.
4. Validate deltas, archive applicability, synchronization, documentation,
   distribution, focused tests, and the complete suite.
5. Stabilize the delivered result for independent Change Review and Human
   Acceptance.

Rollback before acceptance restores the reviewed-plan base through ordinary
Git history. After acceptance and archive, a new governed correction is
required.

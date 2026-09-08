## Context

See [proposal.md](proposal.md) for the regression and Roadmap Item 5B. The
current system already assigns minimum-sufficiency responsibilities to Change
Initiate, Plan Review, Change Execute, and Change Review, with the shared rule
in `.openspec-kit/standards/change-boundaries.md`. The failure is operational:
the instructions can be satisfied ceremonially without establishing or using a
credible minimum-complete baseline.

Item 5A introduces same-context rewrite for communication. Item 5B composes
with that behavior but does not depend on rewrite as its decision mechanism.
Planning is authorized before Item 5A completion; implementation is not.

## Goals / Non-Goals

**Goals:**

- Turn the existing objective-preservation and minimum-sufficiency rule into a
  concrete decision pattern with observable lifecycle consequences.
- Keep one canonical decision model and four authority-correct thin consumers.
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
  confirmation and repeats the affected comparison after material expansion.
- Plan Review independently challenges the producer result, including vacuous
  alternatives and later-item absorption.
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

### 5. Four deltas state newly explicit observable behavior

Accepted specifications already contain the broad Item 5 responsibilities.
The four deltas cover only observable additions needed to prevent the recorded
false passes: credible baselines and reapplication in initiation; non-vacuous
independent planning review; material implementation challenge and escalation;
and delivered-complexity classification and routing. Documentation wording,
canonical ownership, and test changes do not create further capabilities.

## Documentation Plan

| Surface | Audience and need | Owner / action | Proof |
| --- | --- | --- | --- |
| Minimum-sufficiency decision model | Agents choosing or challenging governed work | `.openspec-kit/standards/change-boundaries.md` — update as canonical owner | Semantic comparison, link/anchor checks, negative and positive fixtures |
| Initiation invocation | Agents preparing protected planning meaning | `.agents/skills/osgk-change-initiate/SKILL.md` — thin update | Narrow restoration and roadmap-boundary fixtures; real-use initiation record |
| Independent planning challenge | Plan reviewers | `.agents/skills/osgk-plan-review/SKILL.md` — thin update | Vacuous-alternative and necessary-complexity review cases |
| Implementation challenge | Executing agents | `.agents/skills/osgk-change-execute/SKILL.md` — thin update | Smaller-boundary and required-coordination cases; one real decision record |
| Delivered-result challenge | Change reviewers | `.agents/skills/osgk-change-review/SKILL.md` — thin update | Passing-tests overbuild and necessary-complexity cases; review routing record |
| Accepted contracts | Maintainers and installed consumers | Four schema-reported delta paths — update | Direct accepted-requirement comparison, strict validation, archive rehearsal where useful |
| Owner guidance and navigation | Maintainers and users | Assess directly affected existing guides, generated copies, maps, and links; update only stale behavior or navigation | Documentation journey, synchronization, distribution, and link checks |
| Historical and unrelated material | Historical readers and other objectives | No change | Scoped diff and link checks |

Every materially revised durable prose target receives the existing
same-context rewrite before stabilization. The documentation review verifies
canonical ownership and thin consumers rather than duplicating the procedure.

## Evidence and Acceptance Plan

### Automated Evidence

1. **AE1 — canonical ownership and routing:** focused structural checks show
   one complete procedure in Change Boundaries and thin authority-correct
   invocations in all four lifecycle skills.
2. **AE2 — narrow accepted-behavior regression:** a fixture begins with a
   correct accepted requirement and an implementation defect; Initiate removes
   unnecessary specification/documentation effects without an owner prompt.
3. **AE3 — roadmap-boundary regression:** a fixture distinguishes current
   canonical-publication safety from later portability and production work;
   Initiate selects the credible smaller current-item baseline and rejects
   vacuous comparisons.
4. **AE4 — necessary planning complexity:** multiple supported writers require
   minimum authoritative serialization; the lease or equivalent is retained
   while generalized infrastructure is rejected.
5. **AE5 — execution negative and positive cases:** Execute chooses an existing
   small boundary when sufficient and retains required state or coordination
   with a concrete plan-relative reason when necessary.
6. **AE6 — review negative and positive cases:** Change Review rejects a
   mechanically complete overbuilt delivery and accepts justified complexity.
7. **AE7 — regression health:** strict OpenSpec validation, focused tests,
   complete suite, generated/managed synchronization, link and distribution
   checks pass or preserve explicitly bounded baseline limitations.

### Real-use Evidence

- Record one actual Change Initiate comparison: objective/item, candidate
  outcome, outcome baseline, plan baseline, material differences, removed or
  routed work, retained complexity and reason, final preview, and whether the
  owner supplied the diagnostic simplicity question.
- Record one material Change Execute decision where the comparison removes
  unnecessary complexity or retains necessary complexity for a plan-relative
  reason. Do not invent a large architecture solely for evidence.
- Record whether independent Change Review correctly challenges delivered
  complexity and routes any defect.
- Preserve observations and limitations, never hidden reasoning or
  chain-of-thought.

### Human Acceptance

1. **HA1 — planning stays bounded without owner diagnosis:** In subsequent
   real use, the owner can see the governing objective, credible minimum
   outcome and plan, routed optional/later work, and reasons for necessary
   complexity without asking whether the proposal is overengineered.
2. **HA2 — delivery preserves the minimum complete plan:** The owner confirms
   that execution did not silently overbuild the reviewed plan and that Change
   Review independently detects unjustified complexity without rejecting
   required safeguards.

Same-context rewrite evidence can support the workflow composition but cannot
substitute for either acceptance claim.

## Risks / Trade-offs

- **Ceremonial compliance survives new wording** → Require credible complete
  baselines, material reconciliation, negative/positive fixtures, and real-use
  observations rather than a bare “already minimal” conclusion.
- **The correction becomes its own complexity framework** → Keep one standard
  owner, four thin consumers, and the explicit no-new-skill and no-new-state
  boundaries.
- **Simplicity removes necessary safeguards** → Require a complete baseline and
  positive cases that retain correctness, safety, recovery, compatibility,
  migration, documentation, and proof.
- **Lifecycle authority blurs** → State each consumer's allowed action and use
  the existing Update/review routes for plan-changing discoveries.
- **Specification deltas restate existing behavior too broadly** → Limit them
  to newly explicit observable requirements and verify archive applicability
  against accepted scenarios.
- **Item 5A overlap invalidates planning assumptions** → Keep implementation
  blocked until Item 5A completes and recheck its accepted result before Item
  5B execution.

## Migration Plan

1. Recheck Item 5A completion and freeze accepted Item 5 behavior, affected
   instructions, tests, generated copies, and current baselines before editing.
2. Strengthen Change Boundaries, then update the four thin lifecycle consumers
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

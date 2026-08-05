# Review and response

Use this standard after Governance qualifies an eligible roadmap, complete
plan, or completed delivery for review. Governance remains the only owner of
lifecycle state, input classification, authority, scope, routing, declarations,
transitions, and stops.

Roadmap Develop Review, Plan Review, and Change Review use one procedure:

1. shared-context pre-flight verifies the review packet and chooses Stage 1;
2. Stage 1 receives supplied input and challenges the result; and
3. shared-context Stage 2 assesses and dispositions every item, owns records
   and checkpoints, and returns a stable result or exact correction route.

Roadmap Develop Authoring, Change Initiate, Change Update, and Change Execute
own authorized mutations. Review workflows remain read-only for the roadmap,
plan, and delivery meaning they review.

## Enter the owning review process

Every completed governed mutation enters review before its result is stable:

- Roadmap Develop mutation -> Roadmap Develop Review;
- first complete plan from Change Initiate -> Plan Review;
- every complete-plan mutation from Change Update -> Plan Review; and
- every completed delivery mutation from Change Execute -> Change Review.

An owner may request review of an eligible current result without a preceding
mutation. That request authorizes inspection, findings, recommendations,
dispositions, records, and checkpointing only. It does not authorize a roadmap,
plan, implementation, acceptance, or completion mutation.

A record write triggers review only when it changes evidence supporting a
reviewed claim. For example, correcting a command result that a pass relies on
reopens that affected proof; recording an unchanged disposition does not.
Repository state alone never activates a workflow.

## Run shared-context pre-flight

The review workflow stays in the shared context window of its source mutation
workflow. Before Stage 1, verify:

- lifecycle eligibility, target, roadmap relationship, authority, and record
  path;
- immutable base, current working commit/tree, and prior/current checkpoints;
- implemented finding labels or completed task labels;
- exact changed paths and directly affected context;
- invalidated and preserved protected-meaning, proof, risk, and acceptance
  claims; and
- limitations, uncertainty, overlap, and evidence dependencies.

Missing, stale, conflicting, or unreconstructable facts fail closed. Requalify
an unbounded result. Do not choose bounded review merely because the mutation
workflow describes itself as small.

### Decide whether Stage 1 is isolated or bounded

A **review version** is a roadmap, plan, or delivery state whose consequential
protected meaning may rely on one independent judgment. Any change that
invalidates a relied-upon claim creates a new review version. Core outcome,
requirements, architecture, authority, major risk, and proof strategy are
examples, not a closed list; interfaces, behavior, state, data flow,
dependencies, security, permissions, migration, operations, failure/recovery,
compatibility, documentation, evidence, and acceptance may also control it.

Use isolated read-only Stage 1 for a new roadmap, first complete plan, first
completed delivery, or new review version. Use bounded shared-context Stage 1
only when the packet reliably limits review to implemented findings or
completed tasks and their direct effects. Wording, formatting, file count, and
record placement alone do not create a review version unless they invalidate
judgment.

Roadmap, plan, and delivery are distinct targets. Record the budget key as
`(top-level session, lifecycle owner, target, review version)`. A finding never
launches another reviewer.

## Calibrate Roadmap and Plan Review rigor

Record the effect of scope, risk, complexity, uncertainty, reversibility,
invalidated claims, and credible alternative value. Select:

1. **Verification** for narrow, reversible, directly supported results.
2. **Focused challenge** for bounded risks, assumptions, or alternatives.
3. **Deep challenge** for consequential interactions, uncertainty, or several
   credible approaches.
4. **Adversarial premise review** for high-risk, difficult-to-reverse,
   complex, or alternative-rich framing.

Deep and Adversarial Stage 1 require read-only OpenSpec Explore as described by
the planning-and-exploration standard. Rigor is independent of isolation and
the host's actual model selector.

## Complete Stage 1

Stage 1 preserves human Feedback, qualified Direction, upstream verification,
Explore output, and reviewer findings without collapsing source or authority.
Give every material item a stable full label: `Feedback Item <number>` for
supplied input and `Review Finding <number>` for an additional reviewer defect.
Record source, target/checkpoint, claim, affected surface, evidence,
confidence/limitation, suggested remedy, and whether human input is Feedback or
already-qualified Direction.

When pre-flight selects isolation, use the `stage-1-reviewer` profile through
the neutral [isolated-agent profile standard](isolated-agent-profiles.md). The
agent receives only the frozen packet, returns one labeled advisory packet,
writes nothing, and terminates. Never resume or follow up with it. Bounded Stage
1 runs in the shared context and dispatches no reviewer.

## Complete shared-context Stage 2

For every item:

1. state the concern, request, or alternative;
2. verify the material claim;
3. identify every approved decision it may affect;
4. recover evidence, rationale, assumptions, constraints, and rejected paths;
5. inspect current implementation and primary evidence when relevant;
6. trace changed and directly affected requirement, behavior, architecture,
   implementation, documentation, dependency, operation, security, migration,
   failure, recovery, rollback, validation, evidence, acceptance, roadmap,
   overlap, and risk surfaces;
7. classify the response;
8. record `accept`, `reject`, `defer`, or `pending owner decision` and one
   governing recommendation; and
9. determine authority, exact affected surfaces, and lifecycle route.

Response classes are no change, bounded correction, material plan change,
strategic change, and independent outcome. Protected meaning includes every
settled consequential outcome, requirement, behavior, architecture, ownership,
interface, state, data flow, dependency, sequence, security, permission,
privacy, migration, operation, failure/recovery, rollback, compatibility,
deployment, documentation, validation, evidence, acceptance, constraint,
non-goal, assumption, rationale, and rejected alternative.

If Stage 1 produces no item requiring disposition or correction, record any
supplied nonblocking items, perform scoped validation and the applicable
evidence or acceptance check, and return the stable result.

## Decide authority and route corrections

A finding and recommendation are advisory. Stage 2 may automatically route a
bounded correction only when it is exact, preserves protected meaning, fits
already-qualified scope/paths/permissions/effects/risk/acceptance, leaves no
consequential choice, and returns for review. Otherwise stop for the exact
authority, decision, strategic route, separate outcome, or requalification.

- Roadmap correction -> Roadmap Develop.
- Complete-plan correction -> Change Update -> Plan Review.
- Implementation-only correction -> Change Execute -> Change Review.
- Plan-changing delivery correction -> Change Update -> Plan Review -> Change
  Execute -> Change Review, after the corrected plan is stable and authority
  remains applicable.

Change Review normally recommends that the owner invoke Change Execute for
incomplete delivery. It auto-routes only when already-qualified execution
authority covers the exact correction.

Every mutation return contains the run base, current working commit/tree,
prior checkpoints and predecessor/successor links, implemented labels, exact
changed and directly affected surfaces, invalidated/preserved claims,
limitations, and `bounded run continuation`, `new review version requires
isolated Stage 1`, or `unbounded - requalification required`.

The mutation owner validates but never certifies the return. Shared Stage 2
performs the bounded recheck. Permit one further correction batch only for a
defect newly introduced or exposed by the consolidated batch; another blocking
cycle stops.

## Keep commits with governed workflow runs

A **governed workflow run** begins with an owner invocation or automatic
handoff, includes one mutation owner's work, required review, and authorized
same-owner corrections, and ends stable, stopped, or handed to another
mutation owner. It finalizes one durable commit.

The [operations standard](operations-and-handoffs.md#checkpoint-one-governed-workflow-run)
exclusively owns reusable staging, working-commit, amendment-safety,
publication/dependency, validation, and finalization mechanics. Skills supply
only local paths, evidence dependencies, prefix, message, handoff, and stops.

Before a cross-owner correction, finalize the source run and open a linked
successor run. Never reopen a finalized predecessor. A manual record-only
review may create one `review:` run commit.

## Keep acceptance with its owner

Plan Review assesses every planned Automated Evidence and Human Acceptance
label for a clear claim, proportional feasible method, expected result, timing,
stable identity, and material-risk coverage. It previews later obligations and
invites questions without recording acceptance.

Change Review verifies every delivered Automated Evidence result in Stage 1
and dispositions proof gaps in Stage 2. Only after Stage 2 is stable does it
present remaining Human Acceptance labels with evidence, requested observation
or decision, expected result, and safe alternatives. It preserves unaffected
results, repeats only invalidated observations, and never infers acceptance.

## Preserve records without recursive review

Roadmap Develop Review records material runs in the dedicated linked roadmap
review record. Before execution, use `plan-review.md`. After execution begins,
use `findings.md` for material items/dispositions and `evidence.md` for proof,
review returns, acceptance, and limitations. Do not create empty findings
records or copy complete proof into them.

For every material item preserve source/checkpoint, evidence, assessment,
disposition/recommendation, owner decision when needed, affected surfaces,
route, status, resolution evidence, validation, and limitation. Isolated Stage
1, Verify, Explore, and fresh readers never write repository records or launch
reviewers. Shared Stage 2 owns review records and checkpoint writes.

# Review and response

This standard is a shared procedure library. It has no independent entry point.
Governance qualifies the target, authority, and lifecycle route; Roadmap Develop
Review, Plan Review, or Change Review presides over the applicable review.

Every completed Roadmap Develop, Change Initiate, Change Update, or Change
Execute mutation enters its owning review before the result is stable. An owner
may also request review of an eligible current roadmap, complete plan, or
completed delivery. A manual review request authorizes review findings,
recommendations, records, and checkpointing only; it does not authorize a
roadmap, plan, delivery, acceptance, or completion mutation.

The common procedure is:

1. **Preflight — scope the review:** verify the target-specific baseline,
   exact change and evidence coverage, Stage 1 mode and rigor, packet, and
   limitations.
2. **Stage 1 — inspect and challenge:** inspect the scoped target and primary
   evidence and return material advisory findings and limitations.
3. **Stage 2 — assess, decide, and route:** assess supplied human input and
   Stage 1 findings, decide the response and authority, own records, and route
   any correction.

Roadmap Develop Authoring, Change Initiate, Change Update, and Change Execute
own authorized mutations. Review remains read-only for the roadmap, plan, or
delivery meaning it assesses.

## Enter the owning review

Automatic entry follows the mutation:

- Roadmap Develop Authoring -> Roadmap Develop Review;
- first complete plan from Change Initiate -> Plan Review;
- complete-plan correction from Change Update -> Plan Review; and
- completed delivery or remediation from Change Execute -> Change Review.

This automatic entry is immediate lifecycle continuation, not a handoff that
returns control. The mutation owner ends its mutation phase after freezing the
working commit and scope packet; the presiding agent then enters the owning
review's Preflight before any user-facing response. That packet is sufficient
review-entry authority and requires no additional owner invocation. The source
mutation workflow does not choose isolated or bounded Stage 1, dispatch a
reviewer, perform review, or certify the result; Preflight and the owning review
retain those decisions.

Eligible human input enters the owning Stage 2 directly: roadmap input enters
Roadmap Develop Review, complete-plan input enters Plan Review, and completed-
delivery input enters Change Review. Incomplete first-plan input stays with
Change Initiate. Input during unfinished execution stays with Change Execute
until a complete reviewable delivery exists; plan-changing input is preserved
and enters Plan Review Stage 2 for assessment. An authorized correction runs
Change Update and returns to Plan Review before execution resumes. Feedback
remains assessment-only. Qualified Direction carries only the authority
Governance established for its exact effect.

A review-record write reopens review only when it changes evidence or an
assumption supporting a reviewed claim. Recording an unchanged disposition or
checkpoint does not recursively trigger review. Repository state alone never
activates a workflow.

## Preflight — scope the review

Preflight verifies:

- lifecycle eligibility, target, roadmap relationship, authority, and record
  path;
- immutable run base, current working commit/tree, and prior/current
  checkpoints;
- the target-specific **review baseline**: the exact prior independently
  reviewed roadmap, plan, or delivery checkpoint and the consequential claims
  it covered;
- implemented finding labels or completed task labels;
- every changed path and direct effect;
- directly affected requirements, behavior, architecture, documentation,
  dependencies, operations, security, permissions, failure/recovery, risk,
  proof, and acceptance;
- invalidated and preserved claims and the earlier evidence or assumptions on
  which they rely; and
- limitations, uncertainty, overlap, and evidence dependencies.

Missing, stale, conflicting, or unreconstructable facts fail closed. An
unbounded return requires Governance requalification.

### Choose isolated or bounded Stage 1

Use isolated read-only Stage 1 for the first review of a roadmap, first
complete plan, or first completed delivery. Use it again only when replacement-
level reframing, extensive interacting modifications, or cumulative effects
that cannot be bounded reliably make the target effectively new.

Use bounded Stage 1 for a reliable later result. It covers every changed
surface, each direct effect, and only the earlier context and evidence whose
claim or assumption may have changed. File count, wording, formatting,
terminology, record placement, or one consequential local correction alone
does not make a target effectively new.

Roadmap, plan, and delivery are distinct review targets. One governed workflow
run dispatches at most one isolated Stage 1 for the same target and baseline.
A finding never launches another reviewer. Any internal mechanism used to
enforce that invariant stays in the operational record; do not expose it as a
user-facing budget.

### Calibrate Roadmap and Plan Review rigor

Record how scope, risk, complexity, uncertainty, reversibility, invalidated
claims, and credible alternatives affect rigor. Select:

1. **Verification** for narrow, reversible, directly supported results.
2. **Focused challenge** for bounded risks, assumptions, or alternatives.
3. **Deep challenge** for consequential interactions, uncertainty, or several
   credible approaches.
4. **Adversarial premise review** for high-risk, difficult-to-reverse,
   complex, or alternative-rich framing.

Deep and Adversarial Stage 1 require read-only OpenSpec Explore through the
[planning and exploration standard](planning-and-exploration.md). Rigor is
independent of isolation and the host's actual model selector.

### Freeze a contained packet

An isolated Stage 1 packet contains current normative artifacts, the change
from the review baseline, the invalidated/preserved claim map, material risks,
and an evidence index. Include only directly necessary primary evidence.
Exclude the authoring conversation, private reasoning, superseded support
records, full history, unrelated deltas, and repeated deterministic output
unless a reviewed claim depends on them.

Validate the packet before dispatch. Select `stage-1-reviewer` through the
[isolated-agent profile standard](isolated-agent-profiles.md). The agent writes
nothing, returns one labeled advisory packet, and terminates; never resume or
follow up with it. Bounded Stage 1 runs in the presiding context and dispatches
no reviewer.

## Stage 1 — inspect and challenge

Stage 1 inspects the scoped target and primary evidence. It challenges
assumptions, credible alternatives, failure paths, risks, proof, and direct
effects. It returns only material findings and limitations; it does not
disposition, authorize, route, mutate, write records, stage, or checkpoint.

Preserve each material item under its original source. Use `Feedback Item
<number>` for supplied human input and `Review Finding <number>` for an
additional Stage 1 defect. Record source, target/checkpoint, claim, affected
surface, evidence, confidence or limitation, suggested remedy, and whether
human input is Feedback or already-qualified Direction. Do not manufacture a
Stage 1 finding merely to carry human input into Stage 2.

## Stage 2 — assess, decide, and route

Stage 2 receives supplied human input directly and the Stage 1 advisory
packet. For every item:

1. state the concern, request, or alternative and verify its material claim;
2. identify the settled decisions and protected meaning it may affect;
3. recover the relevant evidence, rationale, assumptions, constraints, and
   rejected paths;
4. inspect current implementation and primary evidence when applicable;
5. state exactly what the response would change and every directly affected
   requirement, behavior, architecture, implementation, documentation,
   dependency, operation, security, permission, migration, failure/recovery,
   rollback, validation, evidence, acceptance, roadmap, overlap, and risk;
6. classify the response;
7. record `accept`, `reject`, `defer`, or `pending owner decision` and one
   governing response; and
8. determine authority, exact affected surfaces, and lifecycle route.

Use one response class:

- `no change`: record why the target remains unchanged;
- `local correction`: route the exact same-owner correction;
- `plan correction`: route Change Update and Plan Review;
- `strategic correction`: route Roadmap Develop; or
- `separate outcome`: route a distinct change or roadmap item.

Protected meaning includes every settled consequential outcome, requirement,
behavior, architecture, ownership, interface, state, data flow, dependency,
sequence, security, permission, privacy, migration, operation, failure and
recovery, rollback, compatibility, deployment, documentation, validation,
evidence, acceptance, constraint, non-goal, assumption, rationale, and rejected
alternative.

If neither supplied input nor Stage 1 produces an item needing disposition or
correction, record any supplied nonblocking input, skip the item loop, run
scoped validation and the applicable evidence or acceptance-readiness check,
and return the stable result.

## Decide authority and route corrections

A finding and recommendation are advisory. Stage 2 may automatically route a
local correction only when it is exact, preserves protected meaning, fits
already-qualified scope, paths, permissions, effects, risk, and acceptance,
leaves no consequential choice, and returns for review. Otherwise stop for the
exact authority, decision, strategic route, separate outcome, or
requalification.

- Roadmap correction -> Roadmap Develop Authoring -> Roadmap Develop Review.
- Complete-plan correction -> Change Update -> Plan Review.
- Implementation-only correction -> Change Execute -> Change Review.
- Plan-changing delivery correction -> Change Update -> Plan Review -> Change
  Execute -> Change Review after the corrected plan is stable and execution
  authority remains applicable.

Change Review normally recommends owner-invoked Change Execute for incomplete
delivery. It auto-routes only when already-qualified execution authority covers
the exact correction. For roadmap-driven delivery, use the alignment classes
and correction order in the [roadmap standard](roadmaps.md).

Every mutation return contains the run base and current working commit/tree,
prior checkpoints and predecessor/successor links, implemented labels, exact
changed paths and direct effects, invalidated and preserved claims,
limitations, and `bounded run continuation`, `effectively new target —
isolated Stage 1 required`, or `unbounded — requalification required`.

The mutation owner validates but never certifies the return. Stage 2 performs
the bounded recheck. Permit one further correction batch only for a defect
newly introduced or exposed by the consolidated batch; another blocking cycle
stops.

## Scope proof and acceptance to the target

Review every changed surface. Repeat an earlier validation, evidence, or
acceptance observation only when a changed surface alters a claim, assumption,
behavior, risk, or owner-visible consequence on which it relied. Preserve
unaffected proof and record why it remains reliable.

Plan Review assesses each planned Automated Evidence and Human Acceptance
label for a clear claim, proportional feasible method, expected result,
timing, stable identity, and material-risk coverage. It previews later
obligations and invites questions without recording acceptance.

Change Review independently verifies the delivered Automated Evidence in
Stage 1 and dispositions proof gaps in Stage 2. After Stage 2 is stable, it
presents only remaining or invalidated Human Acceptance labels with the
relevant evidence, requested observation or decision, expected result, and
safe alternatives. It never infers acceptance.

The documentation fresh-reader check is separate editorial evidence. Its
rubric, packet, timing, and comment disposition remain with the
[documentation standard](documentation.md); it is never Roadmap, Plan, or
Change Review Stage 1.

## Keep one commit per governed workflow run

A **governed workflow run** begins with an owner invocation or automatic
handoff, includes one mutation owner's work, required review, and authorized
same-owner corrections, and ends stable, stopped, or handed to another
mutation owner. It finalizes one durable commit.

The [operations standard](operations-and-handoffs.md#checkpoint-one-governed-workflow-run)
exclusively owns staging, working-commit, amendment-safety,
publication/dependency, validation, and finalization mechanics. Before a
cross-owner correction, finalize the source run and open a linked successor.
Never reopen a finalized predecessor. A manual record-only review may create
one `review:` run commit.

## Preserve records without recursive review

Roadmap Develop Review records material work in the dedicated linked roadmap
review record. Before execution, use `plan-review.md`. After execution begins,
use `findings.md` for material items and dispositions and `evidence.md` for
proof, review returns, acceptance, and limitations. Do not create empty
findings records or duplicate complete proof in them.

For every material item preserve source/checkpoint, evidence, assessment,
disposition or governing response, owner decision when needed, affected
surfaces, route, status, resolution evidence, validation, and limitation.
Isolated Stage 1, Verify, Explore, and fresh readers never write repository
records or launch reviewers. Stage 2 owns review records and checkpoint writes.

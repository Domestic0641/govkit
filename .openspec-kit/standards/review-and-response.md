# Review and response

Use this standard after Governance has qualified an eligible roadmap, complete
plan, or completed delivery for review. It owns review entry, mode, Plan Review
rigor, finding intake and disposition, correction returns, acceptance
responsibilities, isolated-agent profiles, and convergence.

[Governance](../GOVERNANCE.md) remains the only owner of lifecycle state,
input classification, authority, scope, routing, declarations, transitions,
and stops. Roadmap Develop review mode, Plan Review, and Change Review own
dispositions, review records, and safe episode checkpointing while remaining
read-only for reviewed meaning and delivery. Change Update and Change Execute own
approved mutations.

In this standard, the **review owner** is Roadmap Develop in review mode, Plan
Review, or Change Review. For a fresh result, that workflow runs in one
context-isolated lifecycle-review context and owns both review stages, records,
and safe episode checkpointing. It is not an authoring or execution context and
does not launch a nested independent reviewer. Verify, an Explore probe, and a
fresh reader are advisory inputs. None of those advisers records,
dispositions, routes, or mutates the result.

## Enter the owning review process

Every completed mutation of a governed result enters review before that result
is stable:

- Roadmap Develop reviews its roadmap or governed support-surface mutation.
- Change Initiate hands the first complete plan to Plan Review.
- Change Update hands every checkpointed complete-plan mutation to Plan Review.
- Change Execute hands first delivery and every later delivery mutation to
  Change Review.

A review-only record or checkpoint write does not trigger review unless it
changes evidence supporting a reviewed claim. Repository state never activates
a workflow.

An owner may request review of an eligible current roadmap, complete
pre-execution plan, or completed delivery without a preceding mutation. The
request authorizes review inspection, findings, recommendations, dispositions,
records, and safe episode checkpointing only. It does not authorize roadmap,
planning, implementation, acceptance, or completion mutation. A correction
needs separately qualified Direction or authority already held by the
presiding workflow.

## Select fresh or bounded mode and target generation

Review operates in one of two modes:

- **Fresh independent review:** the review-owning workflow runs in one
  context-isolated, review-only context that receives a frozen bounded packet
  and no authoring or execution conversation. It owns Stage 1, Stage 2, its
  review records, and safe episode checkpointing without launching a nested
  reviewer.
- **Bounded main-context review:** the presiding main-agent context reviews
  only the returned mutation and its directly affected context. It dispatches
  no reviewer and does not call this mode independent.

Fresh mode selects the `independent-review` profile. The similarly named
`fresh-reader` profile is only for documentation-comprehension assessment and
never satisfies independent review of a roadmap, plan, or delivery.

A new roadmap, first complete plan, and first completed delivery always use
fresh mode. A later result is a new target generation only when its core
outcome, principal requirements, architecture or authority model, major risk,
or proof strategy changes enough to invalidate the prior judgment. File count,
wording, terminology, formatting, record placement, and permission cleanup do
not establish a new generation. A later correction may use bounded mode only
when the mutation return reliably identifies the changed surfaces, directly
affected context, invalidated claims, preserved claims, and limitations.

Record the fresh-review budget key as `(top-level session, lifecycle owner,
target, generation)`. Roadmap, plan, and delivery are distinct targets. One
target generation may launch at most one fresh lifecycle-review invocation in
one top-level session. If correction during active fresh review creates a
successor generation, finalize the predecessor episode and return a frozen
successor packet for a new top-level session even though that generation has
not consumed its own allowance.

The fresh invocation is terminal after it completes Stage 1, Stage 2, its
review records, and one consolidated packet. Never resume, follow up with, or
replace it for bounded work. The presiding main-agent context applies every
authorized correction and performs every bounded recheck. A finding never
launches another reviewer directly.

Use one mutation-owner review episode for a stable result and its reliable
same-owner bounded corrections. Complete Stage 1 before forming one
consolidated correction batch. After the main-context bounded recheck, permit
at most one further batch for a defect newly introduced or newly exposed by
the first batch. Another blocking cycle stops for owner judgment,
requalification, or the exact missing authority.

## Calibrate Plan Review rigor

Every Plan Review, in either mode, records the effect of scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and credible
alternative value. File count, document length, task count, and isolation do
not determine rigor.

Select one tier:

1. **Verification:** confirm direct correctness, coherence, and proof for a
   narrow, reversible, directly supported result.
2. **Focused challenge:** challenge one or more bounded risks, assumptions, or
   alternatives.
3. **Deep challenge:** investigate consequential interactions, uncertainty,
   or several credible approaches.
4. **Adversarial premise review:** actively challenge the problem framing,
   premises, architecture, and alternatives when failure is high-risk,
   difficult to reverse, complex, or alternative-rich.

Deep challenge and Adversarial premise review require the stronger reasoning
escalation defined by the selected isolated-agent profile. Review rigor remains
unchanged when the host substitutes another model or reasoning setting.

## Receive every review item in Stage 1

Stage 1 preserves human Feedback, qualified human Direction, upstream
verification output, review-workflow findings, and read-only Explore results
without collapsing their source or authority.

New Direction first returns to Governance qualification. Stage 1 records it
as qualified Direction only after Governance establishes its exact authority;
otherwise it remains supplied input without mutation power.

Give every material item a stable full label: `Feedback Item <number>` for
owner or other supplied input and `Review Finding <number>` for an additional
agent-discovered defect. Never renumber a label. Record:

- source, reviewed target, and checkpoint;
- claim or concern and affected surface;
- evidence and confidence or limitation;
- suggested remedy when supplied; and
- whether the input is Feedback or already-qualified Direction.

Findings and Feedback are advisory. Direction supplies only the exact
authority Governance qualified. Agreement among sources increases evidence;
it never creates mutation authority.

## Assess and disposition every item in Stage 2

Before deciding a response:

1. State the concern, requested change, or alternative.
2. Verify the material claim.
3. Identify every approved decision it may affect.
4. Recover relevant evidence, rationale, assumptions, constraints, and
   rejected paths.
5. Inspect current implementation and primary evidence where they can change
   the answer.
6. Trace the changed and directly affected requirement, behavior,
   architecture, implementation, documentation, dependency, operation,
   security, migration, failure, recovery, rollback, validation, evidence,
   acceptance, roadmap, active-work, overlap, and risk surfaces.
7. Classify the response.
8. Form one governing recommendation and record `accept`, `reject`, `defer`,
   or `pending owner decision`.
9. Determine available authority, any owner decision, the exact affected-
   surface set, and the lifecycle route.

Use these response classes:

- **No change:** no correction is warranted.
- **Bounded correction:** expression or delivery is aligned with unchanged
  protected meaning and no material consequence is added.
- **Material plan change:** a settled consequential plan element changes and
  needs coherent Change Update followed by Plan Review.
- **Strategic change:** a roadmap objective, item, sequence, dependency,
  boundary, or planned proof changes and routes to Roadmap Develop.
- **Independent outcome:** the result has its own present value, risk, proof,
  or safe-delivery boundary and routes to a separate change.

Protected meaning includes settled outcome, audience, requirements, behavior,
architecture, ownership, interfaces, state, data flow, tools, packages,
protocols, services, mechanisms, dependencies, sequence, security,
permissions, privacy, migration, operations, failure, recovery, rollback,
compatibility, deployment, documentation, validation, evidence, acceptance,
constraints, non-goals, assumptions, rationale, and rejected alternatives.

The affected-surface set bounds a later authorized mutation and names the
proof and review that must be reconsidered. Assessment and recommendation do
not grant authority.

## Decide when owner judgment or authority is required

Owner judgment is required only when evidence, requirements, standards, and
existing decisions do not determine one response; more than one credible
response remains; and the choice can materially affect a consequential
boundary. Present the exact decision, credible options, consequences,
evidence, uncertainty, recommendation, and blocked effect.

A review owner may route a bounded correction automatically only when all of
these are true:

- the correction is warranted and exact;
- protected meaning remains unchanged;
- paths, scope, permissions, external or destructive effects, risk, and
  acceptance consequences fit existing qualified presiding-workflow
  authority;
- no consequential human choice remains; and
- the mutation workflow will return its checkpoint and impact for review.

Otherwise stop for the exact authority, decision, strategic route, separate
outcome, or requalification. A manual review request without separate mutation
authority always stops before a recommended mutation.

## Route corrections and verify their return

- Roadmap correction belongs to Roadmap Develop.
- Complete-plan correction belongs to Change Update and returns automatically
  to Plan Review.
- Implementation-only correction belongs to Change Execute and returns
  automatically to Change Review.
- A delivery correction that changes the plan goes through Change Update,
  automatic Plan Review, and then Change Execute only after the corrected plan
  is stable and execution authority remains applicable.

For a roadmap-driven delivery, Change Review assesses alignment in both
directions among the roadmap, approved plan, and actual result. When roadmap
and plan both need material correction, record one recommended end state,
separate affected surfaces and authorities, and the dependency order. Roadmap
Develop normally establishes the strategic target before Change Update
reconciles the plan. Execution remains blocked until both reviewed surfaces
are aligned. Stop for owner judgment when evidence cannot determine one end
state or safe order.

Every Change Update or Change Execute mutation return contains:

- the immutable episode base and current unpublished provisional tree;
- prior review and mutation checkpoints and predecessor/successor links;
- exact changed surfaces and directly affected context;
- invalidated and preserved validation, evidence, acceptance, failure,
  recovery, security, permission, external-effect, and risk claims;
- limitations and unresolved uncertainty; and
- one justified identity: `bounded episode continuation`, `new-session fresh
  renewal required`, or `unbounded - requalification required`.

The review owner verifies this identity against Git and durable records.
Mutation workflows validate their work but never certify their review scope or
result. The presiding main-agent context performs bounded review after every
returned mutation until stable or until the one permitted newly introduced-
defect batch is spent, one exact owner decision or authority gap remains, or
requalification or new-session renewal is required.

## Finalize one commit per review episode

One lifecycle mutation owner owns each roadmap, plan, or delivery review
episode. Its initial mutation, review record, consolidated correction batch,
main-context bounded recheck, and permitted newly introduced-defect follow-up
finalize as one durable commit. A manual record-only review may create one
episode commit.

Record the episode id, lifecycle owner, target, generation, top-level session
id or stable declared label, immutable base, provisional and final tree,
lifecycle prefix and commit message, and predecessor and successor links.
During the episode return the immutable base and current tree; report the
final commit only after the last amendment.

The mutation owner may amend the provisional tip only when all of these facts
are verified immediately before amendment:

- it is unpublished `HEAD` with the expected tree and parent;
- no known publishing ref contains it and no reachable dependent commit names
  it as a parent;
- staged, unstaged, untracked, and deleted paths are all episode-owned;
- the base remains an ancestor and evidence dependencies remain reliable; and
- focused validation and `git diff --check` pass.

Missing evidence fails closed. Preserve the mutation owner's `roadmap:`,
`initiate:`, `update:`, or `execute:` prefix and message. Do not absorb
unrelated paths or rewrite a published, dependent, non-`HEAD`, or unreliable
tip.

Finalize the current episode before a cross-lifecycle mutation handoff,
qualified stop, renewed-fresh return, or unsafe-amend boundary. The next
mutation owner or a later qualified owner response opens a linked successor
episode from the finalized commit and never reopens the predecessor. A
presiding main-agent context may bounded-review a reliable linked successor
for the same target generation without dispatching a reviewer.

## Keep acceptance with its lifecycle owner

Plan Review assesses every planned Automated Evidence and Human Acceptance
label for a clear claim, proportional and feasible method, expected result,
timing, stable identity, and coverage of material risk. Before stable-plan
return it previews what execution must prove and what the owner will later
observe or decide, explains why each human gate remains, and invites feedback
or questions. It never records that preview as acceptance.

Change Review independently verifies every delivered Automated Evidence
result in Stage 1 and dispositions proof gaps in Stage 2. Only after Stage 2 is
stable does it determine acceptance readiness and present every remaining
Human Acceptance label with its evidence, requested observation or decision,
expected result, and safe alternatives. It accepts a combined response or
guides the owner item by item, preserves unaffected results, repeats only
invalidated observations, and never infers acceptance.

## Select an isolated-agent profile

The declarative configuration at
[`../config/isolated-agent-profiles.json`](../config/isolated-agent-profiles.json)
maps two semantic profiles to harness selectors:

- `independent-review` challenges a frozen governed result with advanced
  critical reasoning.
- `fresh-reader` tests comprehension of a restricted documentation packet
  using the least expensive suitable capability.

Each profile declares its role, purpose, minimum capability, fresh-context
isolation, bounded packet, role-scoped permission, record fields, escalation,
and fallback. `independent-review` permits only review-owned record and
checkpoint writes and forbids mutation of reviewed meaning or delivery;
`fresh-reader` remains read-only. Every enabled harness must map both required
profiles. Unknown
required profiles, missing common fields, incomplete enabled-harness mappings,
unsupported reasoning values, or empty fallback values fail closed. A future
harness mapping is valid only when it satisfies the same contract; its
presence does not claim that adapter is installed or enabled.

The initial Codex mapping requests `gpt-5.6-sol` with medium reasoning for
`independent-review` and high reasoning for Deep challenge, Adversarial
premise review, or equivalent high-risk work. It requests `gpt-5.6-terra`
with low reasoning for `fresh-reader`, medium reasoning for consequential
routing, permission, safety, or relationship passages, and the independent-
review capability floor only when required by complexity.

Record profile, harness, requested and actual model and reasoning when known,
escalation or override, fallback, findings, and limitations. If selectors are
unavailable, use the best suitable isolated fallback; use the role-owned
manual fresh-task or labeled simulated-reader path when isolation is
unavailable. Never claim a requested configuration ran when the host does not
expose or honor it. Profile selection grants no mutation authority.

## Compose read-only Explore only for adversarial Plan Review

Adversarial Plan Review may follow the installed `openspec-explore` skill as a
read-only probe of premises, counterexamples, alternatives, trade-offs, and
reversibility. Supply the frozen review packet without the authoring
conversation or private reasoning. Explore creates no artifact, performs no
implementation, auto-captures no future idea, and returns only advisory input
to Stage 1. This narrow composition does not expand ordinary Explore.

## Preserve records and prevent recursive review

Roadmap Develop review mode records episodes in the dedicated project-owned
roadmap review record linked from the roadmap and its human-oriented support
brief; it does not put the operational history into those strategic surfaces.
Before execution, `plan-review.md` records episodes, mode, rigor, packet,
configuration, Stage 1 inputs, Stage 2 assessment and dispositions, authority,
correction identity, acceptance preview, validation, and status. After
execution, `findings.md` holds material items and dispositions while
`evidence.md` holds actual proof, review returns, acceptance, and limitations.
Do not create an empty findings record.

For each material item, preserve its source and checkpoint, input or finding,
evidence and assessment, governing disposition and recommendation, separately
recorded owner decision when needed, exact affected-surface set, correction
route, status, resolution evidence, validation, and limitations. Keep records
concise and link delivery proof rather than copying it.

Only the governing review owner writes review records and performs safe
episode checkpointing. A separately consulted adviser, Verify, Explore probe,
or fresh reader never writes repository records or launches a reviewer. The
review owner never launches a nested independent reviewer. A fresh invocation
ends after its one consolidated packet; the presiding main agent performs all
bounded rechecks. A new-generation return closes the predecessor and waits as
a frozen packet for a new top-level session rather than opening or resuming a
reviewer in the current session.

After a stop, exact owner approval or a decision re-enters Governance
qualification. Changed Direction, decline, or deferral re-enters Stage 2
assessment. Unresolved input remains stopped. No response jumps directly to
mutation.

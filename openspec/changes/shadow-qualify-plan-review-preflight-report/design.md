## Context

See [proposal.md](proposal.md#why) for the two unresolved Item 3 questions and
the confirmed boundary. Item 2 delivered the v1 producer, 17 fact definitions,
generated JSON and Markdown projections, ordinary known-answer verification,
and the lightweight shadow contract. The accepted specification and
`.openspec-kit/docs/governance-qualification.md` already require a fresh direct
source comparison and privacy-safe per-field evidence, but Plan Review does not
currently consume the report and the contract does not yet define a
reproducible agent-usefulness observation.

The implementation must preserve normal evidence ownership. The Item 3
change's `evidence.md` will hold actual observations; `plan-review.md` will
continue to own lifecycle review facts and only a concise shadow-context
limitation when relevant. The roadmap remains authoritative for Item 3's
identity and disposition set.

## Goals / Non-Goals

**Goals:**

- Make one representative Plan Review shadow observation repeatable from
  packet generation through fresh per-field checking, actual agent use,
  privacy-safe evidence, and owner disposition.
- Keep accuracy evidence distinct from usefulness evidence and preserve both
  at field granularity.
- Let the task agent use the report before the qualification check contaminates
  any claim that the packet avoided task-time reconstruction.
- Produce evidence that can truthfully support retention, refinement,
  field-specific promotion, or removal without presuming any result.

**Non-Goals:**

- Rebuilding or extending the v1 producer, adding new fact fields merely to
  make an observation interesting, or repeating Item 2's ordinary correctness
  qualification.
- Running a controlled causal experiment, using a packet-free comparison arm,
  assigning an aggregate score, or claiming general agent-performance effects.
- Creating telemetry, retaining transcripts, or introducing a second evidence
  store.
- Creating a rule packet, agent-only explanation, workflow engine, or automatic
  disposition mechanism.

## Decisions

### Decision 1: Use one frozen observation envelope inside ordinary governed work

Before an observation begins, its owning evidence entry will identify:

- the authorized Plan Review target and qualified-frame reference;
- the report schema, contract version, manifest source hash, report invocation,
  and existing fact-catalog identity;
- the task agent's requested and observed execution identity when the host
  exposes it, with unknown identity recorded as a limitation;
- the decision-relevant fact-definition IDs selected before seeing results;
- why each selected field could affect Preflight work, diagnosis, or burden;
- the direct source and fresh check for each field;
- the allowed accuracy and usefulness evidence fields;
- the stop conditions and disposition owner; and
- whether one responsible observer can separate task-agent use from direct
  verification reliably.

The smallest default field set is the applicable structural and conflict
surface that can affect Plan Review Preflight: `change-identity`, `plan-schema`,
`plan-artifact-paths`, `plan-artifacts`, `planning-complete`,
`documentation-plan`, `evidence-acceptance-plan`, and
`reviewer-configuration`. Runtime, health, template, action-context, and task
facts are added only when the target or packet result makes them
decision-relevant before results are interpreted. The plan does not require a
quota or favorable exceptional case.

This is preferable to qualifying all 17 fields by default because Item 2
already tested represented correctness and Item 3 needs the cheapest faithful
real-use evidence. It is preferable to an informal narrative because the
owner must be able to reproduce what was selected and distinguish a direct
comparison from retrospective interpretation.

### Decision 2: Give the task agent the delivered surfaces before direct verification

For a qualifying observation, the responsible agent will:

1. establish ordinary Plan Review authority and run the report from the
   documented command using the qualified target and frame reference;
2. preserve the exact safe report identity and make the actual report plus the
   generated fact catalog available to the governed Plan Review agent as
   advisory context;
3. tell the task agent that the packet cannot establish authority, plan
   quality, findings, dispositions, or readiness and that normal Plan Review
   remains controlling;
4. let the task agent perform its review work and preserve only the permitted
   concise use observations; and
5. perform or obtain fresh direct source checks for selected fields and record
   the per-field comparison.

Where feasible, the direct verifier is distinct from the governed task agent
or runs after the agent's task-use observation. When the same agent must
independently reconstruct a fact to satisfy Plan Review or verify accuracy, the
evidence records that reconstruction and makes no avoided-reconstruction claim
for that field. This prevents the qualification apparatus from manufacturing
the benefit it is meant to observe.

Passing a prose summary instead of the actual report is rejected because it
would test a new interpretation layer. Hiding Item 2's documentation is also
rejected because the delivered product includes that explanation surface.

### Decision 3: Record two linked per-field judgments, never one packet score

Each selected field will have an accuracy record containing:

- stable fact-definition ID and report field;
- sanitized input class and report class/value needed for comparison;
- fresh direct-source identity and safe observed result;
- `supported`, `contradicted`, or `inconclusive`;
- false-fact, false-blocker, missed-blocker, conflict, unknown, or unsupported-
  assumption detail when applicable; and
- correction burden, maintenance effect, and limitation.

The corresponding usefulness record will state only observable or cautiously
inferred task effects:

- whether the task agent referred to or acted on the field;
- reconstruction credibly avoided, still independently performed, or unknown;
- useful blocker surfaced earlier, no timing claim, or misleading blocker;
- result class and limitation interpreted correctly, incorrectly, or not used;
- false-authority or semantic-overreach observation;
- task burden reduced, increased, unchanged, or inconclusive, with the concrete
  work supporting that classification; and
- evidence limitation and applicability.

An agent assertion alone can establish what it reports doing, not hidden
reasoning or a causal saving. Command use, task output, review findings, and
the required direct checks may corroborate a narrow reconstruction claim.
Without sufficient observable support, the field is `inconclusive` for that
usefulness dimension. Raw prompts, transcripts, chain of thought, private
paths, credentials, and unrelated repository content are never retained.

One aggregate score is rejected because a correct identity field, a useful
missing-plan blocker, and a confusing limitation have different consequences
and promotion eligibility.

### Decision 4: Stop proportionately and preserve negative results

An observation stops without retry when authorization or the qualified target
is lost, privacy-safe evidence cannot be retained, the report introduces
material burden into the real Plan Review, report context risks influencing an
unsafe lifecycle decision, or authoritative comparison becomes unreliable.
The underlying Plan Review continues when independently eligible and safe.

A producer or documentation defect is recorded; it is not repaired within the
observation. A later authorized correction receives its own reviewed plan and
fresh observation. More observations are not justified merely to obtain a
favorable class. Collection ends when the smallest available representative
set lets the owner distinguish the credible dispositions, or when further
authorized use is unavailable or unlikely to change the decision. Insufficient
use remains a truthful inconclusive outcome.

This ordinary-product-validation design is cheaper and more applicable than a
controlled packet/no-packet experiment. It cannot establish causality or a
general productivity effect, and the evidence will say so.

### Decision 5: Separate evidence collection from behavior-changing disposition

Change Execute may implement the approved shadow hook and documentation,
perform authorized representative observations, and prepare the per-field
summary. It then stops for the owner disposition required by Human Acceptance
1.

- `retain advisory` requires no additional product behavior and may proceed to
  truthful completion after review and acceptance.
- `refine`, field-specific `promote`, or `remove` identifies behavior not known
  until evidence exists. Stage 2 records the decision and routes Change Update
  to specify the exact fields, requirements, implementation, documentation,
  tests, risks, and acceptance effects before any such product mutation.

Pre-authorizing every possible mutation is rejected because it would make the
plan speculative and allow evidence to select unreviewed behavior. Treating
Item 3 as evidence-only with no disposition is also rejected because the
roadmap outcome includes the owner decision.

### Decision 6: Preserve fact packets and possible rule packets as different layers

Item 3 evaluates a fact packet: a mechanically qualified current situation
with provenance and explicit limitations. A possible future rule packet would
describe task inputs, deterministic procedures and gates, judgment and
authority boundaries, and outputs. Nothing in this plan creates or commits
that layer.

After Item 3, evidence that facts are useful while deterministic task-procedure
reconstruction remains materially burdensome may be presented to Roadmap
Develop as a Level-0 candidate. It is a reconsideration condition, not a
successor task or current acceptance criterion.

## Documentation Plan

### Scope element: Representative shadow-use workflow

- **Audience and lasting need:** Governance Kit agents and maintainers need to
  run one authorized observation consistently and understand the separation
  between task use, direct qualification, evidence, and disposition.
- **Document and location:** Update the complete workflow in
  `.openspec-kit/docs/governance-qualification.md`, keeping the generated fact
  catalog as the definition reference rather than copying every fact.
- **Action:** `UPDATE`.
- **References to update:** The documentation index and generated fact catalog
  only if their current links or concise boundary become inaccurate.
- **Proof:** Focused link/structure checks plus an in-context writing evaluation
  against a representative agent starting at Plan Review.

### Scope element: Plan Review shadow-context boundary

- **Audience and lasting need:** Governed Plan Review agents need to know when
  an Item 3 packet may appear, how it may be used, and which review duties it
  cannot replace.
- **Document and location:** Keep the complete observation method in the
  qualification guide; add only the minimum local timing, authority, and
  failure behavior to `.agents/skills/osgk-plan-review/SKILL.md` and its
  distributable counterpart.
- **Action:** `UPDATE`.
- **References to update:** Distribution synchronization and focused lifecycle
  ownership tests.
- **Proof:** Source/distribution equality, targeted negative assertions against
  copied method text, and Plan Review behavior tests with present, absent, and
  unhealthy advisory packets.

### Scope element: Fact definitions and generated projections

- **Audience and lasting need:** Humans and agents already use Item 2's shared
  explanations of what each fact is, why it matters, provenance, consequences,
  and limitations.
- **Document and location:** Existing manifest and generated fact catalog.
- **Action:** `NONE` unless an observation proves a specific factual or
  comprehension defect; the current change must not rewrite definitions merely
  to create qualification work.
- **References to update:** None by default.
- **Proof:** Manifest/projection drift checks and explicit evidence for any
  later correction routed through Change Update.

### Scope element: Future task-specific rule packets

- **Audience and lasting need:** No current enduring user instruction is being
  added because this remains an uncommitted hypothesis.
- **Document and location:** The distinction and reconsideration trigger remain
  in this plan and roadmap trace; no product documentation is created.
- **Action:** `NONE`.
- **References to update:** None.
- **Proof:** Repository inspection confirms no rule-packet schema, guide, or
  promised successor was introduced.

## Risks / Trade-offs

- **[Naturally occurring work is too sparse]** → Use an otherwise
  representative authorized Plan Review only when its target and ordinary
  review are genuine; stop inconclusive rather than manufacture a corpus.
- **[Qualification checks erase the apparent reconstruction saving]** → Give
  the task agent the packet first and separate direct verification by role or
  timing; make no avoided-work claim when separation is unreliable.
- **[Agent behavior is inferred from hidden reasoning]** → Retain only
  observable task actions and cautious agent-reported use, label unsupported
  causal or burden claims inconclusive, and retain no chain of thought.
- **[The packet influences authority or semantic judgment]** → State its
  limitation at delivery, keep Plan Review controlling, record any overreach as
  a blocking negative result for the affected field, and allow the underlying
  review to continue independently.
- **[The observation protocol becomes a second product]** → Reuse the existing
  command, catalog, evidence ownership, and lifecycle records; add no runner,
  telemetry, transcript store, broad fixture corpus, or aggregate scorer.
- **[A disposition is selected but not implementable under the frozen plan]**
  → Retain advisory can close directly; every behavior-changing disposition
  routes through Change Update and Plan Review before mutation.

## Migration Plan

1. Add the bounded optional shadow hook and complete workflow documentation
   without changing ordinary Plan Review behavior.
2. Run focused compatibility, lifecycle, documentation, and distribution
   checks.
3. During separately authorized Change Execute, freeze and perform the smallest
   representative observations, then preserve the per-field evidence.
4. Hand completed delivery to Change Review and Human Acceptance for the exact
   disposition.
5. If retained advisory, leave existing product behavior in place. If the
   owner chooses refinement, promotion, or removal, route the exact mutation
   through Change Update before implementation.

Rollback before disposition removes only the Item 3 shadow hook,
documentation changes, and observation evidence while leaving Item 2's
advisory producer and fact contract intact. A later removal of Item 2's
capability requires the separately reviewed owner disposition.

## Review configuration

- **Isolated Stage 1 reviewer:** gpt-5.6-sol, reasoning medium

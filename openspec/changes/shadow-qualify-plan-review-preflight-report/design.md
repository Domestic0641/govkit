## Context

See [proposal.md](proposal.md#why) for the two unresolved Item 3 questions.
Item 2 delivered the v1 producer, 17 fact definitions, generated projections,
ordinary known-answer verification, a human guide with the lightweight shadow
workflow, and an accepted bounded evidence contract. Plan Review's existing
contained-packet mechanism can already carry the actual report and directly
necessary fact documentation to a governed reviewer. This plan therefore owns
observation and disposition evidence, not another product integration.

The Item 3 change's `evidence.md` will hold actual observations. `plan-review.md`
continues to own pre-execution review facts, while the roadmap remains
authoritative for Item 3's identity and disposition set.

## Goals / Non-Goals

**Goals:**

- Make representative Plan Review observations repeatable from packet
  generation through fresh per-field checking, exact consumer use,
  privacy-safe evidence, and owner disposition.
- Keep accuracy separate from usefulness and preserve both at field
  granularity.
- Deliver each fact before its named consumer's relevant decision point and
  separate task use from direct verification sufficiently to support truthful
  reconstruction and timing claims.
- Produce evidence for all four roadmap dispositions without presuming one.

**Non-Goals:**

- Changing the producer, fact contract, generated documentation, Plan Review,
  or another accepted behavior before evidence demonstrates a defect or value.
- Running a controlled comparison, assigning an aggregate score, creating
  telemetry, retaining transcripts, or adding an evidence platform.
- Creating a rule packet, agent-only explanation, workflow engine, or automatic
  disposition mechanism.

## Decisions

### Decision 1: Reuse Item 2's complete delivered observation path

Each observation will use the documented report command, generated fact
catalog, accepted shadow contract, ordinary change evidence, and Plan Review's
existing contained-packet mechanism. No lifecycle hook, guide expansion,
manifest edit, generated projection, new fixture family, or distribution
change precedes the first observation.

This is the cheapest complete alternative because the existing path supplied
the actual packet and catalog successfully during this plan's first Stage 1.
Durable consumer behavior may be planned later only when an observation or
owner disposition identifies its exact need. Building that integration first
would test new machinery instead of the delivered packet.

### Decision 2: Freeze the observation envelope before seeing results

Before each observation, `evidence.md` will identify:

- the authorized Plan Review target and qualified-frame reference;
- report schema, contract version, manifest hash, invocation, and catalog
  identity;
- selected fact-definition IDs and why each could affect the named consumer;
- for every selected field, the consumer role and lifecycle stage, the exact
  decision point before which it could help, and packet delivery time;
- requested and independently observed agent identity when available;
- direct authoritative source, fresh check, verifier identity, and verifier
  timing;
- permitted accuracy and usefulness evidence, complete all-role burden,
  privacy limits, stops, and disposition owner; and
- whether task use and verification can be separated reliably.

The default candidate set is the applicable Preflight structural and conflict
surface: `change-identity`, `plan-schema`, `plan-artifact-paths`,
`plan-artifacts`, `planning-complete`, `documentation-plan`,
`evidence-acceptance-plan`, and `reviewer-configuration`. A field enters an
observation only when it is delivered before a decision its exact consumer
still has to make. Other v1 fields enter only when the target makes them
decision-relevant before results are interpreted. No quota or favorable
exceptional case is required.

### Decision 3: Attribute use to exact Plan Review consumers and stages

Plan Review has distinct consumers:

- the presiding agent performs Preflight, mode and rigor selection, Stage 2,
  correction routing, and stability decisions;
- a context-integrated Stage 1 reviewer performs substantive inspection in the
  presiding context; or
- an isolated Stage 1 reviewer receives one frozen packet and returns advisory
  findings.

The observation maps each selected field to one of those roles and to the
decision it could affect. A field delivered to isolated Stage 1 after
Preflight cannot support a claim that it saved presiding Preflight
reconstruction. A field delivered after any relevant decision cannot support
an earlier-blocker claim. Mixed or inseparable roles are recorded and the
affected usefulness dimension is `inconclusive`.

The task consumer receives the actual report and catalog before its own direct
verification where that ordering is safe. Fresh accuracy checks occur through
a distinct verifier or later timing where feasible. When the consumer must
independently reconstruct a fact to satisfy Plan Review, the evidence records
that work and claims no avoided reconstruction for that field.

### Decision 4: Record linked per-field accuracy and usefulness judgments

Each selected field's accuracy record contains its stable ID and field, safe
report result, fresh source identity and observation, `supported`,
`contradicted`, or `inconclusive` classification, applicable defect class,
correction burden, maintenance effect, and limitation.

Its usefulness record contains consumer role and stage, pending decision,
delivery and verifier timing, observable use, reconstruction avoided/still
performed/unknown, blocker timing, class and limitation interpretation, false
authority or semantic overreach, and burden across every participating role.
An agent report can establish what it says it did, not hidden reasoning or
causal savings. Commands, task output, and review findings may corroborate a
narrow claim. Weakly supported claims remain inconclusive.

No raw prompts, transcripts, chain of thought, private paths, credentials, or
unrelated context are retained. No aggregate score may flatten field-specific
consequences.

### Decision 5: Stop proportionately and preserve negative results

An observation stops without in-place repair when authority or target identity
is lost, privacy-safe evidence cannot be retained, packet use materially
burdens the real review, the packet risks an unsafe lifecycle decision, or
fresh comparison becomes unreliable. The underlying Plan Review continues
when independently eligible and safe.

A defect is recorded, not repaired inside the observation. More observations
are not justified to obtain a favorable class. Collection ends when the
smallest available representative set distinguishes credible dispositions, or
when further authorized use is unavailable or unlikely to change the decision.
Insufficient use remains inconclusive.

This ordinary product validation cannot establish causality or a general
productivity effect. It is preferable to a packet/no-packet experiment because
the roadmap asks first whether the delivered fields are locally accurate and
useful at proportionate cost.

### Decision 6: Separate evidence collection from behavior-changing disposition

Change Execute may freeze and perform authorized representative observations
and prepare their per-field summary. It stops for Change Review and Human
Acceptance 1 before the owner disposition.

- `retain advisory` requires no product mutation and may proceed to truthful
  completion after acceptance.
- `refine`, field-specific `promote`, or `remove` is not known until evidence
  exists. The exact decision must route through Change Update and Plan Review
  before product mutation.

Pre-authorizing every possible change would let evidence select unreviewed
behavior. Ending with evidence but no owner disposition would fail Item 3.

### Decision 7: Keep possible rule packets outside this plan

The evaluated fact packet describes a mechanically qualified current
situation. A possible rule packet would describe task inputs, procedures,
deterministic gates, judgment and authority boundaries, and outputs. This plan
creates no such layer.

Evidence that facts are useful while deterministic procedure reconstruction
remains materially burdensome may later be presented to Roadmap Develop as a
new Level-0 candidate. That is a reconsideration condition, not a promised
successor or Item 3 acceptance criterion.

## Documentation Plan

### Scope element: Item 3 observation and disposition evidence

- **Audience and lasting need:** Reviewers and the owner need a reproducible,
  auditable record of what was observed and what each result can support.
- **Document and location:** This change's ordinary `evidence.md` during
  authorized execution.
- **Action:** `NONE` for project documentation; `evidence.md` is a lifecycle
  record, not an enduring product guide.
- **References to update:** None.
- **Proof:** Change Review checks the frozen envelopes, per-field source and use
  records, privacy boundary, limitations, and disposition packet.

### Scope element: Existing report, fact definitions, guide, and Plan Review

- **Audience and lasting need:** Humans and agents already have Item 2's
  accepted producer, fact meanings, shadow workflow, and review procedure.
- **Document and location:** Existing manifest, generated fact catalog,
  qualification guide, and Plan Review skill.
- **Action:** `NONE` until an observation identifies one exact defect or the
  owner selects a behavior-changing disposition.
- **References to update:** None.
- **Proof:** Repository inspection and existing focused tests show these
  surfaces remain unchanged during Item 3 evidence collection.

### Scope element: Future task-specific rule packets

- **Audience and lasting need:** None yet; this is an uncommitted hypothesis.
- **Document and location:** No product documentation.
- **Action:** `NONE`.
- **References to update:** None.
- **Proof:** Inspection confirms no rule-packet contract, guide, or promised
  successor was introduced.

## Risks / Trade-offs

- **[Authorized work is too sparse]** → Use an otherwise representative review
  only when genuine review authority exists; stop inconclusive rather than
  manufacture a corpus.
- **[Delivery occurs after the fact could help]** → Freeze consumer, stage,
  decision point, and delivery time; prohibit avoided-work and earlier-blocker
  claims after that point.
- **[Accuracy checks erase an apparent saving]** → Separate verifier role or
  timing and make no avoided-work claim when separation is unreliable.
- **[Behavior is inferred from hidden reasoning]** → Retain observable actions
  and cautious agent-reported use only; label unsupported causal and burden
  claims inconclusive.
- **[The packet influences authority or judgment]** → State its limitations,
  keep Plan Review controlling, and record overreach as a negative result with
  no lifecycle effect.
- **[Evidence work becomes a second product]** → Add no new product surface,
  runner, telemetry, transcript store, broad fixtures, or scorer.
- **[A selected disposition needs unknown implementation]** → Retain advisory
  can close directly; every behavior-changing disposition routes through a
  reviewed plan correction.

## Migration Plan

1. Revalidate Item 2's accepted producer, contract, documentation, and evidence
   boundary without modifying them.
2. During separately authorized Change Execute, freeze and perform the smallest
   representative observations using the existing report, catalog, guide, and
   contained review packet.
3. Preserve the per-field evidence and all-role costs in `evidence.md`.
4. Hand completed evidence to Change Review and Human Acceptance for the owner
   disposition.
5. If retained advisory, leave product behavior unchanged. Otherwise route the
   exact correction through Change Update before implementation.

Rollback before disposition removes only Item 3's change-owned evidence and
task progress. Item 2's accepted advisory capability remains intact. Removing
that capability later requires the separately reviewed owner disposition.

## Review configuration

- **Isolated Stage 1 reviewer:** gpt-5.6-sol, reasoning medium

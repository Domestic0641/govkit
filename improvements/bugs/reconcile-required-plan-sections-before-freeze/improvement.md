# Reconcile required plan sections before freeze

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Reconcile required plan sections before freeze
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

A governed plan reached external Plan Review with its required Evidence and
Acceptance Plan in `design.md` instead of `proposal.md`, abbreviated `AE1` and
`HA1` labels instead of full stable labels, and no canonical proposal section.
This occurred after the September 1 correction that made the required-section
check explicit and assigned it directly to Change Initiate and Plan Review.

The desired outcome is for Change Initiate to reconcile the actual
schema-reported artifacts immediately before freezing a first plan, and for
Plan Review Preflight to repeat that bounded current-local check before any
substantive Stage 1 work. External review should not be the first actor to find
a deterministic required-section defect.

## Current understanding and evidence

At checkpoint `8573f379cd8980e9cced2c1440becf5c48481219`, the
`enforce-preapproval-simplicity-challenge` proposal had no Evidence and
Acceptance Plan. The design held the evidence and acceptance material under
shortened labels. The then-current Change Initiate skill linked to the complete-
plan check and required correction before checkpointing; the shared planning
standard required exactly one Documentation Plan in design, exactly one
Evidence and Acceptance Plan in proposal, and stable Automated Evidence and
Human Acceptance labels.

The archived `close-plan-review-obligation-and-terminal-evidence-gaps`
correction is the direct predecessor. It added focused coverage for missing,
duplicate, misplaced, unreadable, and structurally incomplete plan objects,
then retained lifecycle-owned checks while restoring Governance Qualification
to its accepted advisory-only role. Item 5B is therefore negative real-use
evidence after that remediation, not evidence that the canonical rule is
absent.

The Item 5B branch ends at the `initiate:` checkpoint and contains no durable
Plan Review record. The available repository history does not establish
whether presiding Preflight ran, ran incompletely, or had not run before the
owner-operated external Stage 1 packet was prepared. Private reasoning and the
precise earlier-detection cause remain unknown. [Detailed evidence](evidence.md)
records the verified sequence and limitations.

## Exploration, ideas, and options

Repeating the same general rule without making its application observable is
weak: Item 5B recurred while the short producer instruction already existed.
Making Governance Qualification mandatory is also unsuitable because its
accepted contract is advisory.

The smallest credible direction is a bounded in-context reconciliation at the
existing boundary. Immediately before freeze, Change Initiate should inspect
the current schema-reported proposal and design, establish that each required
object exists exactly once in its canonical artifact, reject competing copies,
and confirm sequential full stable labels before semantic review continues.
Its frozen handoff should make that reconciliation visible without adding a
new artifact or persistent state.

Plan Review Preflight should independently repeat the same deterministic check
before choosing or composing substantive Stage 1. Owner-operated external
Stage 1 remains advisory and should receive a packet only after this presiding
check passes.

## Recommendation and likely value

Plan one bounded regression correction to strengthen the existing complete-
plan boundary and external-review ordering. Keep the canonical rule in Planning
and Exploration, retain thin lifecycle consumers, keep Governance Qualification
advisory, and add focused negative and positive fixtures plus a later natural
Change Initiate observation.

Do not add a parser, hook, service, new phase, approval, score, checklist
artifact, persistent reconciliation state, or new skill unless implementation
evidence later demonstrates that a short lifecycle-owned operation cannot be
made reliable.

This should reduce avoidable review cleanup while preserving Plan Review as an
independent semantic challenge.

## Related proposals and roadmap fit

The archived `close-plan-review-obligation-and-terminal-evidence-gaps` packet
and change own the predecessor correction. This packet records post-remediation
counterevidence and should reference rather than recreate that work.

`decompose-composite-delivery-tasks` separately owns task-ledger quality and
lifecycle leakage. A separate proposed packet owns accepted-requirement/delta
classification. `enforce-preapproval-simplicity-challenge` owns minimum-
sufficiency behavior, not plan-object placement.

The active `deterministic-governance-action-packets` roadmap is relevant
because Item 5B exposed the recurrence, but this packet creates no roadmap item
or change scope. Roadmap Develop should decide any strategic relationship.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

One verified post-remediation recurrence does not establish universal or
model-specific failure. Repository history does not prove why the producer
failed or whether Preflight ran before external Stage 1. Supplied Dagster cases
are corroborating human-provided evidence, not independently revalidated local
proof.

Do not promote Governance Qualification, create a second schema, add a
lifecycle stage or owner gate, centralize semantic review, or weaken
independent Plan Review. This packet grants no roadmap, change, implementation,
review disposition, acceptance, archive, release, publication, or deployment
authority.

# Incremental deterministic Governance automation roadmap

## Objective

- **Audience or user:** Governance Kit owners and maintainers who need agents
  to carry governed work without repeatedly reconstructing deterministic facts
  from prose, while preserving semantic judgment and owner authority.
- **Functional outcome:** Establish one reusable, evidence-gated way to move
  eligible deterministic Governance responsibilities into a small
  machine-checked capability, then deliver and locally qualify one useful
  read-only Plan Review slice without creating a parallel lifecycle system.
- **Next usable state:** A versioned, read-only Plan Review structural report
  composes existing authoritative sources, explains every field through
  provenance and a deterministic rule, fails closed on missing or conflicting
  inputs, and remains advisory until naturally occurring use earns any
  mechanical gate.
- **Terminal truth:** A concrete slice may remain advisory, be refined, earn a
  mechanical gate, or be removed. External precedent can justify trying a
  pattern; only local observable evidence can retain or promote a Governance
  capability. Removal is an honest product decision, not proof that
  deterministic automation in general is ineffective.

## Strategic decision

The proof-first historical experiment strategy is superseded. The project does
not need another costly experiment to re-prove the general proposition that
deterministic software can improve consistency and predictability for
well-defined deterministic duties. Direct project failures, OpenSpec's
structured interfaces, current OSGK preflight behavior, and independent
current engineering precedent support that proposition strongly enough for a
small, reversible Level-1 implementation.

That conclusion does not establish that any particular OSGK automation is
correct, maintainable, or useful. Every concrete slice must still identify a
real repeated burden, define its source and semantic exclusions, pass ordinary
contract tests, and earn retention or promotion through proportional shadow
use on naturally occurring governed work.

The adapter is not the architecture. A CLI, JSON command, library call, or
other thin interface may expose the result. The architectural owner is the
bounded deterministic contract that composes authoritative sources and reports
current facts, provenance, conflicts, unknowns, and mechanical blockers.

## Evidence and its weight

### Direct Governance Kit evidence — highest applicability

- The active
  [`experiment-static-governance-action-packet`](../openspec/changes/archive/2026-08-30-experiment-static-governance-action-packet/evidence.md)
  consumed several plans, selector implementations, recovery envelopes,
  reviews, and owner decisions without producing one scored packet-value,
  correctness, burden, A/B/C-attribution, or payback observation. Its latest
  independently reviewed result is `Setup invalid`: a fresh selector and its
  sole permitted repair both passed their fixtures but failed admission
  against the independent strict calibration. This is evidence about
  apparatus cost, heterogeneous historical records, prose-semantic
  reconstruction, and recovery limits. It neither supports nor contradicts
  deterministic packet value.
- The same change's
  [`plan-review.md`](../openspec/changes/archive/2026-08-30-experiment-static-governance-action-packet/plan-review.md)
  records that a formerly stable plan omitted its Documentation Plan and
  Evidence and Acceptance Plan, underdefined recovery, and misrepresented a
  prerequisite's terminal evidence. Later correction exposed more structural
  defects. These are direct examples of deterministic conditions that review
  should not have required an owner to rediscover.
- Historical CLI experiments show both sides of the boundary. Deterministic
  technical correctness can be achieved, but the final valid Git-checkpoint
  comparison found no whole-task interaction saving and the unearned CLI was
  removed. A concrete capability therefore needs local value evidence after it
  works; implementation correctness alone is insufficient.
- The completed outcome-preservation work remains a necessary foundation:
  subordinate task, setup, evidence, or terminal-state success cannot stand in
  for the owner-confirmed parent outcome.

### OpenSpec and existing OSGK mechanisms — strong near-domain precedent

Current canonical OpenSpec `1.8.0` already supplies structured status,
instructions, schema, template provenance, artifact paths, planning
completion, action context, nested task progress, and root identity. OSGK's
existing `.openspec-kit/bin/openspec-preflight.mjs` already resolves the exact
runtime and package identity, consumes Doctor, validates required structured
contracts, checks schema/template provenance, and fails closed on incompatible
or malformed output.

Existing standards also define deterministic Git/checkpoint checks, structured
task/status operations, and reviewer-configuration validation. Those
procedures are authoritative but are not yet composed into one reusable
read-only current-action report. New logic must compose these owners, not
duplicate OpenSpec state or invent another lifecycle source.

### Prior local rule-surface research — applicable with strong limits

- The active
  [`portable-behavioral-governance`](../improvements/features/portable-behavioral-governance/support-brief.md)
  research uses four specialist categories to separate the governing rule,
  the observed state, the evidence for that observation, and the authority to
  act. The useful point is simple: a passing check is not approval or
  permission. The source treats the categories as a descriptive lens and
  rejects turning them into a database, mandatory artifact taxonomy,
  duplicated rule set, or controller.
- The archived
  [`experiment-governable-checkpoint-interpreter`](../openspec/changes/archive/2026-08-18-experiment-governable-checkpoint-interpreter/design.md)
  developed a coverage-ledger shape with stable element IDs, source anchors,
  inputs, decision kind, precedence, outcomes, judgment and authority ports,
  effects, stops, recovery, and generated human projections. Those fields are
  useful design precedent. The interpreter ultimately failed a critical
  exact-facts gate, produced inconclusive value evidence, and was removed. Its
  full finite-process model, independent oracle, universal coverage ledger,
  and evaluation apparatus are counterevidence to copying that architecture
  into the first slice.
- The active
  [`operational-documentation-architecture`](../improvements/features/operational-documentation-architecture/improvement.md)
  research supports one complete canonical owner, thin consumers, derived
  structural facts, and generated or synchronized projections rather than
  competing hand-maintained copies.

The recommendation is selective reuse, not adoption of the four-category
taxonomy. Use it during design only if it reveals a real confusion that the
plain contract fields below do not prevent. Do not require its terminology in
the manifest, API, generated reference, or flowchart. Reuse only the earlier
ledger ideas that help a maintainer answer: when does this rule run, what does
it read, what exact check does it perform, what can it report or block, and
what decision remains with an agent or owner? Omit anything that does not help
the first Preflight operation answer one of those questions. Generate human
and machine views from one manifest. Do not adopt any packet, restore the
removed interpreter, or pre-model the complete Governance lifecycle.

### Current external precedent — corroboration, not local proof

- The 2026-08-26 primary
  [SKILL.state paper](https://arxiv.org/html/2608.26263v1), inspected
  2026-08-30, reports improved long-horizon accuracy and token use when a
  runtime supplies immutable procedure, explicit current state, and the latest
  observation instead of an accumulating transcript. Its applicability is
  directional: it supports exploring a compact current execution abstraction.
  Its own limitations are decisive for OSGK: a state may not be sufficient
  when schema must be discovered, an earlier observation's relevance was
  missed, or the historical trajectory is itself the subject of audit,
  provenance, or explanation. OSGK therefore must preserve durable canonical
  records and source-reference them; it must not replace history with mutable
  state or adopt state-patch execution from this paper.
- [Official OpenAI model guidance](https://developers.openai.com/api/docs/guides/latest-model),
  inspected 2026-08-30, recommends programmatic processing for bounded,
  predictable filtering, joining, validation, and reduction, while keeping
  approval and fresh semantic judgment in direct model flow. It also requires
  representative local evaluation before treating fewer calls, tokens, or
  turns as improvement. This closely corroborates the proposed ownership and
  promotion boundary, but does not prove an OSGK slice useful.
- [Anthropic's trustworthy-agent guidance](https://www.anthropic.com/research/trustworthy-agents),
  inspected 2026-08-30, treats the harness as the home of instructions and
  guardrails and keeps meaningful human control over consequential actions.
  This supports the machine/agent/owner separation, not any OSGK data model.
- [LangGraph persistence guidance](https://docs.langchain.com/oss/javascript/langgraph/persistence),
  inspected 2026-08-30, distinguishes thread checkpoints from longer-lived
  stores and demonstrates explicit state, inspection, interruption, and
  recovery patterns. It is evidence that those runtime patterns exist, not a
  reason for OSGK to add persistence. OSGK can derive its initial report on
  demand from canonical records.
- [Temporal documentation](https://docs.temporal.io/), inspected 2026-08-30,
  demonstrates the value of durable execution for processes that must resume
  across failures. That precedent becomes relevant only if successful
  lower-level OSGK automation exposes a real durable-orchestration problem.

Independent evidence converges on structured, validated state and explicit
control boundaries. No single paper, vendor framework, social-media summary,
or failed experiment determines this strategy.

## Ownership boundary

### Machine-owned candidates

A machine may own only a result deterministically derivable from explicit
inputs and stable authoritative sources. Candidate facts include:

- OpenSpec runtime version and identity, Doctor health, schema, package-owned
  templates, schema-reported artifact paths, planning completion, action
  context, and nested task progress;
- Git HEAD, branch, worktree state, exact ancestry or equality relationships,
  and other explicitly defined checkpoint facts;
- presence and deterministic structural validity of required planning objects;
- supported configuration-value validation, including an explicitly recorded
  reviewer configuration;
- existence, equality, freshness, compatibility, and deterministic
  cross-record conflicts;
- source provenance and deterministic blockers; and
- for a later separately justified mutation, idempotency and duplicate-effect
  checks.

Missing, stale, unsupported, malformed, or conflicting information produces
`unknown`, `conflict`, or `deterministic_blocker`. The machine must not infer
semantic meaning from loose prose merely to fill a field.

### Agent-owned responsibilities

Agents retain owner-intent interpretation, substantive plan quality, evidence
applicability and sufficiency, protected meaning, outcome-preserving correction
judgment, review findings, architecture and design recommendations,
documentation effectiveness, roadmap alternatives, and strategy.

### Owner-owned responsibilities

Only the owner supplies lifecycle authority, approval, Human Acceptance,
waiver or risk acceptance, protected planning approval, consequential scope or
strategy decisions, and reviewer choice when no current applicable choice is
already recorded. A machine may report that Change Execute is structurally the
recorded next action. It may not report that Change Execute is authorized.

## Current-action-state hypothesis and limits

The long-term hypothesis is a small deterministic Governance current-action
state: a versioned, on-demand composition that exposes the procedure identity,
explicit target, mechanically current lifecycle and artifact facts, checkpoint
facts, pending mechanical work, blockers, conflicts, unknowns, provenance, and
latest machine observation needed for one bounded action.

Durable owner Directions, roadmaps, proposals, designs, tasks, specifications,
reviews, evidence, findings, Human Acceptance, waivers, Git, and accepted
specifications remain canonical. The current-action state references them and
is replaceable. It is not a persistent database, authority record, event log,
conversation replacement, or second lifecycle state system.

The roadmap does not commit to persistent storage, event sourcing, state-patch
execution, conversation-history elimination, durable multi-agent sequencing,
retry infrastructure, or a workflow runtime. Those remain later possibilities
only if lower levels expose a concrete unresolved problem whose value can
repay their cost.

### Qualification architecture boundary

The current-action-state hypothesis has four deliberately separate layers:

1. **Shared deterministic qualification primitives** compose existing
   authoritative suppliers into narrowly defined source probes for runtime,
   schema, artifacts, tasks, configuration, provenance, compatibility,
   conflicts, and unknowns.
2. **A shared versioned fact contract** exposes neutral facts and mechanical
   blockers without naming a lifecycle decision, interpreting prose, or
   granting authority.
3. **An action-specific qualification policy** selects the facts and
   structural rules applicable to one explicitly requested action. The first
   policy is Plan Review only.
4. **A thin report adapter** exposes the selected facts and policy result to an
   agent through JSON, a CLI, or another replaceable interface.

The qualified Governance frame supplies the explicit target and requested
action. Repository state may corroborate or conflict with that input; the
qualification capability must not discover lifecycle phase, authority, or
permission from Git or OpenSpec state. Canonical procedure sources remain the
owners of rules. The fact contract source-references them rather than copying
their prose into a parallel compiled rule system.

This boundary designs the first slice for reuse without implementing a general
lifecycle framework. The first change may implement only primitives and facts
required by its Plan Review scenario, must keep neutral primitives separate
from Plan Review policy, and must implement no Change Initiate, Execute,
Change Review, Change Complete, or other workflow policy. A second consumer
requires its own Level-0 eligibility evidence and later roadmap authority.

The first explicit operation is `plan-review.preflight`, not Plan Review as a
whole. Entry supplies the already qualified target, action, review provenance,
and authority reference. The operation checks only deterministic Preflight
facts and structural blockers. Stage 1 inspection, findings, evidence
sufficiency, and plan-quality judgment remain agent-owned; Stage 2 disposition,
protected-meaning assessment, correction routing, and readiness judgment also
remain agent-owned. Any later `plan-review.stage-1-context` or Stage 2 support
is a new candidate that starts at Level 0.

### Human-readable deterministic rule contract

The deterministic configuration surface must be understandable without the
earlier research vocabulary. It must project reproducibly into both the
machine contract and a normal human reference. The first implementation plan
must choose one repository-native, schema-validated source manifest and use
plain fields that answer these questions:

| Plain question | Minimum fields and meaning |
| --- | --- |
| Which rule is this? | Contract version, stable rule ID, and supported OpenSpec, schema, or configuration versions |
| When does it run? | Explicit action and operation, required input conditions, and conditions under which the rule does not apply |
| Where does the rule come from? | Canonical source path and stable anchor plus a short purpose; reference the source instead of copying the complete rule |
| What does it read and check? | Authoritative supplier, named inputs, deterministic check ID, exact derivation inputs, and precedence where sources can disagree |
| What did it find? | Observed result, source identities, observation time or hash when useful, freshness rule, limitations, and one of `fact`, `unknown`, `conflict`, or `deterministic_blocker` |
| What may happen because of it? | The allowed mechanical consequence, safe remediation or next lookup, and an explicit statement of the judgments and owner decisions the machine cannot make |
| How is it shown to a maintainer? | Short explanation, display order or group, and flowchart connection only where the connection improves understanding |

A proposed field or rule is admitted only if a maintainer can explain its
specific value to `plan-review.preflight` in this plain form. If the field
does not support a needed fact, diagnosis, blocker, or boundary, leave it out.
The implementation plan must not introduce specialist categories merely to
make the schema appear complete.

Complex extraction and validation remain in tested code addressed by stable
check IDs; the manifest must not become a programming language. Canonical
standards and accepted specifications remain the normative semantic owners;
the manifest is canonical only for their bounded deterministic
representation. Generated JSON and one generated Markdown reference containing
both a readable rule catalog and a Mermaid or equivalently maintainable
flowchart are the minimum derived projections. They carry the manifest/contract
version and source identity, reject manual drift, and never become independent
rule owners.

Every configured rule needs ordinary known-answer coverage for applicability,
valid, missing, stale, conflicting, unsupported, false-authority, and
projection-consistency behavior as applicable. Do not construct an independent
oracle or complete-lifecycle conformance program for the first slice.

### Field admission contract

No decision-relevant field enters a versioned report until its plan records
the authoritative source, existing supplier, need for new logic, exact
derivation, semantic boundary, and failure behavior. The current candidates
are:

| Field group | Authority and existing supplier | New logic and exact derivation | Semantic boundary and failure |
| --- | --- | --- | --- |
| Target, action, operation, and qualification reference | Explicit caller input | Validate `plan-review.preflight` and required input identities; never discover them from repository state | Missing or unsupported input is a deterministic blocker; the input and its authority reference supply no authority by themselves |
| OpenSpec runtime, health, schema, templates | Existing OSGK preflight over OpenSpec structured output | Compose the preflight result; do not reimplement its probes | Any failed or missing contract remains the preflight's explicit blocker |
| Change identity, artifact paths, planning completion, action context | `openspec status --change ... --json` | Select and version only required fields from the existing output | Report exact values or incompatible/malformed source; do not infer lifecycle phase |
| Nested task progress and state | `openspec instructions apply --change ... --json` | Preserve CLI-reported totals, nested tasks, and state | Incomplete or malformed progress is factual; it does not establish outcome achievement |
| Required planning-object presence | Schema-reported paths plus canonical OSGK requirements for Documentation Plan and Evidence and Acceptance Plan | Check existence and narrowly defined structural labels/shape; each rule names its canonical requirement | Presence does not prove quality; missing or malformed required structure is a mechanical blocker |
| Reviewer configuration | Controlling `design.md` field and the supported-choice list owned by the isolated-profile standard | Parse only the explicit labeled field and compare the exact model/reasoning pair with the allowlist | Absence is `unknown/not recorded`, not a chosen default; applicability and owner choice remain outside the report |
| Git and checkpoint facts | Git objects/refs plus Operations' exact rules; no reusable report helper exists yet | Defer from the first slice; later fields must run named equality, ancestry, dirt, and publication checks without semantic labels | Missing or ambiguous topology fails closed; Git never establishes phase, authority, acceptance, or strategy |
| Roadmap item, pointer, lifecycle record, and provenance facts | Canonical roadmap and lifecycle records; no stable structured supplier currently covers all fields | Defer from the first slice unless a later plan defines an explicit bounded grammar or adds an authoritative structured source | Loose prose is not parsed for an answer; ambiguity is `unknown/conflict`, never inferred authority |
| Latest machine observation | The current report invocation and exact source identities | Emit report-contract version, observed source identities, and observation time/hash as applicable | It is replaceable diagnostic output, not durable lifecycle history |

## Reusable automation-graduation ladder

### Level 0 — Agent owned

Identify one real repeated burden, inconsistency, or failure. Establish whether
the responsibility is genuinely deterministic, name authoritative sources,
and state what remains semantic. A responsibility may remain permanently at
Level 0.

### Level 1 — Read-only report

Emit only deterministic facts, provenance, conflicts, unknowns, and possible
mechanical blockers through a versioned machine-readable contract. Perform no
mutation, lifecycle authorization, or semantic decision.

### Level 2 — Mechanical validation

Only after reliable Level-1 use may a field become an automatically consumed
deterministic gate. A structural blocker can prevent a false structural pass;
the agent still owns the substantive review.

### Level 3 — Action preparation

Only after a Level-2 gate creates observed value may code prepare bounded
mechanical inputs or context for the next operation. Preparation grants no
permission.

### Level 4 — Idempotent mutation

Only project evidence of a repeated mechanical effect can justify mutation.
Require explicit authority, an exact mutation contract, idempotency,
duplicate-effect protection, recovery, external-effect boundaries,
verification, and rollback or safe failure as applicable.

### Level 5 — Deterministic orchestration

Consider durable continuation, multi-agent sequencing, retry control, or a
workflow runtime only after lower levels demonstrate a remaining orchestration
problem. Do not introduce infrastructure in anticipation of future need.

A candidate can stop permanently at any level. Technical feasibility never
promotes it.

## Evidence model for every slice

### A. Eligibility

Before implementation, require a real project problem, a sufficiently
deterministic responsibility, authoritative sources, explicit semantic
exclusions, and a plausible useful outcome. Otherwise leave it Level 0.

### B. Contract verification

After separately authorized implementation, use ordinary software tests for
known-answer valid, missing, stale, conflicting, unsupported-version/schema,
malformed-source, false-authority, and exact-provenance cases. Every
decision-relevant output must be explainable from its source and rule. Do not
construct a historical experimental corpus unless a later specific claim
cannot be answered more cheaply.

### C. Shadow use on naturally occurring work

Before any observation can influence retention or promotion, prospectively
freeze the decision-relevant fields, qualifying occurrences, evidence owner
and durable location, predicted useful observation, per-field support,
contradiction, and inconclusive criteria, false- and missed-blocker treatment,
cost boundary, stop rule, and decision authority. The Level-1 implementation
plan may define that protocol, or Item 3 must enter prospectively before
decision-bearing shadow use. Earlier or incidental observations remain
exploratory.

Then run the capability while existing Governance remains authoritative.
Observe factual correctness, false and missed blockers, useful
inconsistencies, remaining agent reconstruction, corrective exchanges avoided
or introduced, owner burden, maintenance difficulty, and any semantic decision
the code attempted to own. Use the smallest proportional set of naturally
occurring qualifying cases; no universal count is required.

### D. Promotion decision

Retain as advisory, refine, promote to a mechanical gate, or remove. Promotion
requires local evidence against the prospectively recorded per-field rule. A
confirmed false-authority result, false blocker, or missed deterministic blocker
for a candidate field prevents its promotion until correction and fresh
qualification; inconclusive evidence cannot make behavior mandatory. External
evidence can justify bounded exploration but cannot qualify mandatory
Governance behavior.

## Minimum conditional sequence

### 1. Preserve user outcomes through delivery

- **Status:** Done; delivery, review, Human Acceptance, and completion passed.
- **Change:**
  [`preserve-user-outcomes-through-delivery`](../openspec/changes/archive/2026-08-27-preserve-user-outcomes-through-delivery/proposal.md)
- **Outcome:** Preserve the owner-confirmed parent outcome and burden boundary
  so local task, apparatus, evidence, or terminal-state success cannot be
  mistaken for whole-outcome success.
- **Why retained:** Every later automation slice needs this invariant. A
  machine-checked local fact remains subordinate to the owner-confirmed result.

### 2. Deliver shared qualification primitives through a Level-1 Plan Review Preflight structural report

- **Status:** Ready; the superseded experiment is truthfully archived, the
  qualification ownership boundary is explicit, and this is the roadmap's one
  coherent implementation direction. Ready supplies no Change Initiate or
  implementation authority.
- **Outcome:** Implement the minimum shared deterministic qualification
  primitives and neutral versioned fact contract needed by one read-only Plan
  Review Preflight policy and advisory report. The report accepts an explicit
  change identity, `plan-review` action, `preflight` operation, and qualified-
  frame reference; reuses OpenSpec status, Apply instructions, and OSGK
  preflight; and reports only the initial field groups admitted below.
- **Initial contract:** OpenSpec runtime/health/schema/template facts; change
  identity; schema-reported artifact paths; planning completion; action
  context; nested task progress; presence and narrowly defined structural
  validity of the Documentation Plan and Evidence and Acceptance Plan; explicit
  reviewer-configuration presence and supported-value validity; provenance;
  conflicts; unknowns; and deterministic blockers.
- **Explicit exclusions:** No substantive plan-quality judgment, semantic
  evidence sufficiency, protected-meaning interpretation, terminal-evidence
  reconciliation from loose prose, roadmap/checkpoint inference, phase,
  authority, execution approval, Human Acceptance, or strategy. No Stage 1
  review packet, finding, evidence assessment, Stage 2 disposition, correction
  route, or readiness conclusion.
- **Configuration and projections:** Deliver one plain-language,
  schema-validated deterministic rule manifest containing only the initial
  Preflight rules, plus reproducible JSON and one generated Markdown reference
  containing the human rule catalog and a flow projection where it improves
  understanding. Generated views identify their manifest/contract version and
  reject manual drift. The manifest references each canonical rule source and
  does not restate its complete prose. The earlier four-category research lens
  is not a required schema, API, documentation, or flowchart structure.
- **Reuse boundary:** Runtime/schema, structured artifact/task,
  configuration, provenance, conflict, and unknown probes use neutral names
  and interfaces when their derivation is not Plan Review-specific. The Plan
  Review policy alone owns which of those facts apply to this action and its
  required-object structural blockers. No other lifecycle policy, universal
  action schema, procedure compiler, or speculative field is implemented.
- **Primary real-use scenario:** During a naturally occurring Plan Review, run
  the report before substantive assessment. It must truthfully identify a
  missing required planning object or invalid explicit reviewer configuration,
  explain the source and rule, and leave the reviewer to judge plan quality
  and the owner to supply authority.
- **Why this is the cheapest faithful first slice:** Direct project evidence
  shows these omissions and configuration conditions were missed; current
  structured suppliers already provide most inputs; the remaining checks are
  narrow and mechanically testable. Git, roadmap, terminal-history, mutation,
  and orchestration concerns would enlarge the first contract without being
  necessary to create a useful state.
- **Compared with direct lifecycle-consumer correction:** Strengthening Change
  Initiate and Plan Review prose and focused fixtures is the cheapest way to
  make their existing agent duties explicit, and remains worthwhile for
  semantic recovery and terminal-evidence reconciliation. It does not make the
  deterministic presence/configuration facts reusable or machine checked and
  therefore cannot by itself reach this roadmap's next usable state. A general
  plan parser would be broader and more brittle. The selected minimum is one
  shared deterministic structural-check contract, exposed first as the
  advisory report; Change Initiate and Plan Review keep their existing
  procedural requirements and must not implement duplicate rule logic. Only
  locally qualified fields may later be consumed by either lifecycle as a
  Level-2 gate.
- **Boundaries:** One coherent future OpenSpec change must include the
  contract, implementation, ordinary tests, documentation, and evidence needed
  for an advisory report, and must prospectively define the smallest shadow
  protocol if later observations are to carry decision weight. The shared
  primitive/fact contract owns neutral derivation rules; the Plan Review policy
  owns only action-specific applicability and structural rules; neither the
  report adapter nor a lifecycle skill may duplicate them. A CLI may be a thin
  adapter. This roadmap supplies no Change Initiate or implementation
  authority.

### 3. Shadow-qualify and disposition the first slice

- **Status:** Proposed; conditional on reviewed and accepted Level-1 delivery.
  It must enter prospectively before decision-bearing shadow observations
  unless the accepted implementation plan already froze the complete protocol.
- **Outcome:** Use the smallest local evidence set to retain the report as
  advisory, refine it, promote only earned structural fields to a Level-2 Plan
  Review gate, or remove it.
- **Primary real-use scenario:** Compare report fields with authoritative
  sources during real Plan Reviews and record false blockers, missed blockers,
  avoided reconstruction, introduced burden, semantic overreach, and
  maintenance effects. Existing Governance remains authoritative throughout
  shadow use.
- **Positive signal for promotion:** Repeatedly correct provenance-backed
  structural facts, at least one useful caught inconsistency or credible
  avoided reconstruction, no observed false-authority result, false blocker,
  or missed deterministic blocker for the candidate field in its qualifying
  occurrences, and maintenance cost within the prospectively recorded bound.
  Any such defect blocks promotion pending correction and fresh qualification;
  an insufficient opportunity set is inconclusive, not a pass.
- **Stop or remove:** Remove or keep advisory when the report is unreliable,
  duplicates readily available output without practical benefit, increases
  owner/agent burden, requires semantic prose inference, or costs more to
  maintain than the risk it protects.
- **Boundaries:** Promotion changes only the locally evidenced structural
  fields. It does not automatically broaden the report, select the next
  candidate, or authorize Level 3.

After Item 3, Roadmap Develop must select any next deterministic responsibility
from observed governed-work evidence. No next candidate is precommitted. It
starts again at Level 0 and may stop there. Mutation and orchestration remain
deferred until prior levels expose and qualify a real need.

## Cost and stop rules

For every item or candidate ask:

- What practical decision or usable capability does this create?
- Is it the cheapest faithful route?
- What positive signal earns the next level?
- What exact condition stops or removes it?
- Is evidence machinery becoming a second product?
- Can a simpler real-use observation answer the question?
- Does the work move the owner toward a usable state?

Stop before safeguards accumulate into apparatus whose complexity exceeds the
value of the claim. Count design, implementation, tests, fixtures, source
compatibility, review, shadow observation, diagnosis, and maintenance. Sunk
cost never justifies another stage.

## Relevant active improvement packets

No packet is adopted or mutated by this roadmap revision. Each remains active
and advisory.

- [`close-plan-review-obligation-and-terminal-evidence-gaps`](../improvements/bugs/close-plan-review-obligation-and-terminal-evidence-gaps/improvement.md):
  Directly addresses absent required plan objects, recovery wording, and
  terminal-evidence fidelity. Item 2 history strengthens its premise. Its
  non-vacuous required-object rules are an input to the first slice's shared
  structural contract, while its direct consumer wording and focused fixtures
  are a parallel opportunity and its recovery and terminal-evidence
  reconciliation remain agent-owned. It addresses the root Plan Review
  enforcement gap, but a prose-and-test correction alone does not reach the
  machine-checked reusable outcome. It is not a prerequisite and is not
  adopted; future planning must prevent duplicate rules across the shared
  contract, Change Initiate, and Plan Review.
- [`bounded-adaptive-experiment-authority`](../improvements/features/bounded-adaptive-experiment-authority/improvement.md):
  Addresses repeated recovery/authority friction. The increasingly generous
  failed Item 2 envelopes strengthen that friction evidence but weaken this
  packet as the answer to the present strategic problem: more recovery did not
  make the proof-first apparatus proportionate. It treats a symptom of the old
  experiment route, not the root need for incremental product validation.
  Defer unless a later worthwhile experiment exposes a bounded authority gap.
- [`proportional-test-evidence-architecture`](../improvements/features/proportional-test-evidence-architecture/improvement.md):
  Addresses proof machinery becoming a second product. Item 2 strongly
  reinforces its premise. Treat it as a parallel portfolio opportunity and a
  constraint on every automation slice, not as a prerequisite or automatic
  adoption into this objective.
- [`operational-documentation-architecture`](../improvements/features/operational-documentation-architecture/improvement.md):
  Addresses canonical ownership, duplication, consumer relationships, and
  documentation-neighborhood cost. Heterogeneous historical records and prose
  reconstruction strengthen its relevance, but documentation correction alone
  does not compose current deterministic facts. It is a parallel opportunity,
  not the first-slice root solution.
- [`strengthen-writing-evaluation-for-human-usability`](../improvements/bugs/strengthen-writing-evaluation-for-human-usability/improvement.md):
  Addresses prose that is logically reconstructable but hard for maintainers
  to use. Repeated Item 2 plan revision reinforces the burden signal, but this
  remains a parallel human-usability correction. It neither substitutes for
  deterministic checks nor blocks the first slice.

## Disposition of the active static-packet experiment

The prior proof-first Roadmap Item 2 is strategically **superseded**, not Done.
Its change is archived at
[`experiment-static-governance-action-packet`](../openspec/changes/archive/2026-08-30-experiment-static-governance-action-packet/proposal.md)
with its unachieved outcome and limitations preserved.

The truthful disposition is:

> The proof-first static-packet experiment was superseded because setup and
> apparatus cost became disproportionate and repeatedly prevented observation
> of the intended packet-value question. Its `Setup invalid` results remain
> valid historical setup evidence. They neither prove nor disprove
> deterministic Governance automation.

No further selector, recovery, execution, packet, scoring, or prior Item 3
action is strategically justified. The later owner-invoked Change Review
recorded the packet-value claim as `superseded` and unachieved. Human
Acceptance 1 passed for that truthful record, and the owner waived the missing
packet-value outcome solely as a completion prerequisite while preserving it
as a limitation rather than a pass. Change Complete then archived the change
with `skip_specs` and every limitation intact. These lifecycle actions do not
mark the old item Done, claim its outcome was achieved, promote
implementation, or supply authority for the new slice.

## Decisions, rejected paths, and revision triggers

- **Selected:** Incremental product validation with one narrow read-only
  structural slice and a reusable promotion ladder.
- **Rejected:** Another historical matched experiment as a prerequisite for
  any automation. Its apparatus has become more expensive than the general
  claim warrants, and no scored observation exists.
- **Rejected:** Preserving the old inspector and cold-resume items because of
  sunk effort. They are broader than the first useful state and assume a
  retained generator before local product evidence exists.
- **Rejected:** A broad deterministic kernel, persistent state database,
  workflow engine, or orchestration framework as the first implementation.
- **Rejected:** Instruction-only correction as the complete response. Clearer
  instructions remain valuable, but direct Plan Review evidence shows that
  stable deterministic obligations can still be missed and repeatedly
  reconstructed.
- **Rejected:** Separate structural rule implementations in a report, Change
  Initiate, and Plan Review. One shared deterministic contract owns admitted
  rules; lifecycle consumers may use only fields that later earn promotion.

Revisit the strategy when OpenSpec supplies a materially equivalent report,
the first slice cannot be expressed without semantic prose inference, contract
tests expose an unstable source boundary, shadow evidence shows no useful
local value, maintenance cost becomes disproportionate, or successful lower
levels expose a specific need for preparation, mutation, or orchestration.

## Review record

Roadmap review evidence is preserved in the
[dedicated review record](deterministic-governance-action-packets-review.md).

## Next governed action

The next governed action is an explicit owner request for Change Initiate on
Item 2's shared qualification primitives, plain-language deterministic rule
manifest, and Level-1 `plan-review.preflight` structural report. No further
experiment execution or deterministic implementation is authorized by this
roadmap correction. Change Initiate requires separate owner authority and must
preserve the minimum first-slice, derived-projection, and no-other-policy
boundaries above.

The roadmap strategy has been reconsidered using proportional local and
external evidence. No deterministic-kernel implementation or further Item 2
experiment execution has been authorized by this Direction.

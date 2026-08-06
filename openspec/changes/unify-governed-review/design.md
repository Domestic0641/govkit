## Context

Roadmap item 7 requires one review architecture for governed roadmap, complete-
plan, and completed-delivery mutations. Governance remains the only owner of
lifecycle qualification, input meaning, authority, scope, routing, declarations,
stops, and handoffs. Review begins only after Governance has qualified an
eligible result or owner request.

The first delivery proved that independent challenge finds material defects,
but the full sequence also consumed about 90.9 minutes, seven commits, four
isolated readers, 263 execution calls, and 28 agent waits. The owner approved
Feedback Items 6-49 to preserve effective challenge while removing duplicated
canonical-like support surfaces, broad packets, repeated proof, unnecessary
cross-owner alignment runs, and unclear review vocabulary.

## Goals and non-goals

### Goals

- Make Preflight, Stage 1, and Stage 2 one executable procedure with
  unambiguous actors and write boundaries.
- Use independent judgment when it is needed without giving the isolated agent
  disposition, mutation, record, routing, or checkpoint authority.
- Bound later review to every changed surface, dependent context, and only the
  earlier proof whose evidence or assumptions changed.
- Give Roadmap and Plan Review proportional rigor and read-only Explore at the
  two highest tiers.
- Keep mutation, review, correction, evidence, and acceptance responsibilities
  aligned across Roadmap Develop, Initiate, Update, Plan Review, Execute, and
  Change Review.
- Commit one owner-authorized workflow invocation and its same-owner review and
  corrections as a group, while making cross-owner handoffs explicit.

### Non-goals

- No hidden controller, generic worker framework, runtime model broker, nested
  reviewer chain, isolated planner, or execution worker.
- No new roadmap-review skill or other nonexistent operational entry point.
- No reviewer self-mutation, automatic correction outside qualified authority,
  completion automation, installation, upgrade, or execution of another change.
- No Pi Agent or non-Codex adapter; only a harness-extensible profile schema.

## Decisions

### 1. The procedure has three named parts

The procedure has two explicit entry paths: an automatic return from a
completed governed mutation and eligible human Feedback, Direction, comments,
or a review request. Human input enters the owning Stage 2 under its original
source and qualified authority; it is never converted into a Stage 1 finding.

A **review target** is the exact roadmap, complete plan, or completed delivery
being assessed. Its **review baseline** is the prior independently reviewed
checkpoint and consequential claim set. **Protected meaning** is the settled
consequential intent and constraints preserved by current approval, recovered
from the authoritative roadmap, stable complete plan, accepted specifications,
and recorded owner decisions or accepted dispositions. Findings and
recommendations remain advisory until accepted or incorporated.

- **Preflight — scope the review:** qualify the lifecycle target and
  checkpoint, establish the target-specific review baseline, identify changed
  and preserved coverage, choose bounded or isolated Stage 1, calibrate rigor,
  select a profile when isolated, validate the contained packet, and record
  limitations.
- **Stage 1 — inspect and challenge:** inspect the scoped target and primary
  evidence and verify that the mutation achieved its claimed result. Inspect
  completeness and correctness; omissions, inaccuracies, unintended effects,
  and unfinished work; unnecessary complexity, redundancy, clarity, and
  maintainability; compliance with project and kit instructions, standards,
  and documentation; fidelity to the owner's underlying intent without
  over-literal or over-broad substitution; and governance integrity including
  authority, scope, evidence, checkpoint, dependency, route, and acceptance
  gaps. Return only material labeled findings and limitations.
- **Stage 2 — assess, decide, and route:** the presiding review owner assesses
  supplied human input and Stage 1 findings, decides the governed response and
  authority, owns records and corrections, and returns control.

The presiding context is the default and needs no `shared-context` qualifier.
Only isolated Stage 1 is exceptional.

### 2. A target-specific review baseline controls isolation

A **review baseline** records the exact roadmap, plan, or delivery target,
checkpoint, and consequential claims covered by its prior isolated review.
Every first review uses isolated read-only Stage 1. A later target does so only
when replacement-level reframing, extensive interacting modifications, or
cumulative changes whose effects cannot be bounded reliably make it
effectively new. Reliable later review uses bounded Stage 1.

Preflight fails closed on missing, stale, conflicting, or unreconstructable
baseline facts. File count, wording, formatting, terminology, record placement,
or a consequential local edit alone does not make a target effectively new.
For roadmaps, the controlling claims are objective, functional items,
sequence, dependencies, boundaries, strategic architecture, and primary proof.

### 3. Isolated Stage 1 is terminal, read-only, and contained

The semantic profile is `stage-1-reviewer`. It receives current normative
artifacts, the diff from the prior baseline, the invalidated/preserved claim
map, material risks, and an evidence index. It excludes conversations,
superseded support records, full history, unrelated deltas, and repeated
validation output unless a reviewed claim depends on them. The one-shot packet
is validated before dispatch. The reviewer cannot:

- edit the reviewed result or any repository record;
- disposition or route an item;
- authorize or perform a correction;
- stage, commit, amend, or checkpoint; or
- be resumed or followed up.

One governed run dispatches at most one isolated Stage 1 for the same target
and baseline. Findings never dispatch another reviewer. Any implementation key
for that invariant belongs only in the operational record contract and is not
a user-facing budget concept.

### 4. Stage 2 owns human input, decisions, authority, and routing

Eligible human Feedback or qualified Direction enters Stage 2 directly:
roadmap input in Roadmap Develop Review, complete-plan input in Plan Review,
and completed-delivery input in Change Review. Incomplete first-plan input
stays with Change Initiate. Unfinished-execution input stays with Change
Execute until a complete reviewable result exists; plan-changing input routes
through Plan Review and Change Update.

For each human or Stage 1 item, Stage 2 verifies the claim and states what the
response would change and every requirement, behavior, dependency, proof, or
risk affected directly. It records one response class:

- `no change`: record the reason and keep the target unchanged;
- `local correction`: route the exact same-owner correction;
- `plan correction`: route Change Update and Plan Review;
- `strategic correction`: route Roadmap Develop; or
- `separate outcome`: route a distinct change or roadmap item.

Stage 2 then records the governing response and disposition, determines exact
authority, routes correction, owns review records and checkpoint writes, and
performs bounded rechecks. If neither supplied input nor Stage 1 produces an
item needing disposition or correction, skip the item loop, run scoped
validation and applicable evidence or acceptance-readiness checks, and return
stable. A finding never grants authority or launches a reviewer.

### 5. Preflight classifies the returned review scope

Change Boundaries decides whether a proposed correction stays within the
current change, needs roadmap work, or has become a separate outcome. After a
mutation, Review Preflight alone classifies the factual return against the
target-specific review baseline and selects the next review scope. Operations
contains only the detailed Git checkpoint procedure.

Every mutation return identifies:

- immutable base and current working commit/tree;
- prior and current review or mutation checkpoints;
- implemented finding labels or completed task labels;
- exact changed paths and directly affected context;
- invalidated and preserved claims across requirements, behavior, architecture,
  documentation, dependencies, operations, failure/recovery, security,
  permissions, external effects, risk, validation, evidence, and acceptance;
- limitations and unresolved uncertainty.

Preflight records one result:

- `bounded`: use Stage 1 in the presiding context over changed surfaces and
  dependent proof;
- `effectively new`: use isolated Stage 1; or
- `unbounded`: stop for Governance requalification.

Review every changed surface. Repeat earlier proof only when the change alters
evidence or assumptions that proof relied on. Merely recording an already-
decided disposition does not reopen the reviewed claim. Update and Execute
check their mutations and return the facts; Preflight selects Stage 1 and
Stage 2 decides whether the correction is stable.

### 6. Roadmap Develop uses Authoring and Review modes

Roadmap Develop has two modes:

- **Authoring** develops and mutates roadmap meaning under qualified authority.
  A new or materially ambiguous high-level roadmap normally composes upstream
  Explore; narrow bounded corrections need not.
- **Review** contains Preflight, Stage 1, and Stage 2. It writes
  the dedicated roadmap review record but not roadmap meaning.

Roadmap and Plan Review use Verification, Focused challenge, Deep challenge, or
Adversarial premise review. Deep and Adversarial Stage 1 require upstream
`openspec-explore` as a read-only probe of premises, alternatives, hidden
coupling, trade-offs, and reversibility. Explore creates no artifact, receives
no authoring conversation or private reasoning, and has no disposition power.

### 7. Correction routes follow mutation and roadmap ownership

Stage 2 classifies whether an accepted response that could change plan or
roadmap meaning requires `no roadmap change`, a `current-item roadmap update`,
or a `strategic roadmap change`.

- No roadmap change means the canonical roadmap remains accurate. A stale
  noncanonical support document may need correction but does not force roadmap
  synchronization.
- Change Update may bundle an explicitly authorized existing roadmap path and
  exact current-item update when it preserves objective, functional outcome,
  sequence, dependencies, boundaries, status, and later items; Plan Review
  checks plan-to-roadmap alignment and verifies the bundle.
- Any uncertain or strategic roadmap change belongs to Roadmap Develop. When
  Plan or Change Review identifies it for the active change, the route is
  Roadmap Develop -> Change Update -> Plan Review -> Change Execute -> Change
  Review. A material roadmap-and-plan correction necessarily changes the
  execution surface, so the route never bypasses Change Execute. Missing
  execution authority stops the route before Change Execute.
- In Roadmap Develop Review mode, Stage 2 remains record-only. When existing
  qualified authority covers a bounded correction, Stage 2 routes it to
  Authoring mode; Authoring mutates and returns the exact impact to Review for
  bounded recheck inside the same governed run.
- Complete-plan correction belongs to Change Update and returns to Plan Review.
- Implementation-only correction belongs to Change Execute and returns to
  Change Review.
- Plan-changing delivery correction uses Change Update -> Plan Review -> Change
  Execute -> Change Review after the corrected plan is stable and execution
  authority remains applicable.

Change Update is mutation-only. Stage 2 supplies the qualified correction
packet; Update invokes `openspec-update-change`, follows its artifact discovery
and revision instructions, reconciles existing planning artifacts, and returns
its exact scope packet. Change Review normally recommends owner-invoked Change Execute
when delivery is incomplete. It auto-routes only when already-qualified
execution authority covers that exact correction.

### 8. One governed workflow run finalizes one commit

A **governed workflow run** begins with an owner invocation or automatic
handoff, includes one mutation owner's work, required review, and authorized
same-owner corrections, and ends at a stable result, qualified stop, or handoff
to a different mutation owner. Its writes share one unpublished **working
commit** and finalize as one durable commit.

Operations and handoffs owns the reusable explicit-path staging, amend-safety,
publication/dependency checks, validation, and finalization algorithm. Skills
state only their exact local paths, lifecycle prefix, evidence dependencies,
handoff, and stop conditions.

When another mutation skill owns a correction, finish and checkpoint the
current run before starting the linked successor. Same-owner correction stays
inside the current run. Never reopen a finalized predecessor. Review permits
two correction cycles after its initial inspection: one consolidated
correction followed by bounded recheck, then one follow-up only for a defect
newly introduced or exposed by the first correction. Another blocking cycle
stops for owner decision or requalification.

### 9. Acceptance stays with Plan and Change Review

Whole-plan Plan Review checks every planned Automated Evidence and Human
Acceptance label; bounded review checks only affected labels. It previews what
delivery must prove and what the owner will later observe or decide and never
records that preview as acceptance.

Whole-delivery Change Review independently verifies every delivered Automated
Evidence label during Stage 1; bounded review verifies only affected labels. It
dispositions proof gaps during Stage 2 and opens Human Acceptance only when the
reviewed delivery is otherwise stable. It preserves unaffected results,
repeats only invalidated observations, and never infers acceptance.

### 10. Profiles have a neutral owner

`.openspec-kit/standards/isolated-agent-profiles.md` owns common semantic-profile
fields, validation, harness mapping, escalation, fallback, and truthful
requested-versus-actual records. The initial profiles are:

- `stage-1-reviewer`: advanced critical reasoning, isolated contained context,
  permission exactly `read-only`; and
- `fresh-reader`: documentation comprehension over a restricted editorial
  packet, also read-only.

The Codex mapping requests `gpt-5.6-sol` with medium reasoning for ordinary
Stage 1 and high reasoning for Deep or Adversarial review. It requests
`gpt-5.6-terra` with low reasoning for ordinary fresh reading and escalates for
consequential routing, permission, safety, or document relationships.
Documentation retains the fresh-reader rubric, packet, comment boundary, and
simulated-reader fallback. Fresh-reader work remains an execution or
documentation copy-and-comprehension check, not lifecycle Stage 1.

### 11. Skills distinguish required context from conditional references

Each delivered skill keeps two compact sections near its beginning:

- **Required context** names root instructions, conditional Governance loading,
  schema-reported or target-specific artifacts, and the current packet that
  must always be established for the action.
- **Consult when applicable** retains exact anchored standard sections and
  installed upstream workflow names with the condition that makes each one
  relevant.

This preserves visible procedural constraints without requiring every
reference to be loaded before its decision point or hiding them in an appendix.
Shared procedure stays in the standards rather than being copied into skills.
Applicable upstream actions are named exactly:

- Roadmap Develop explicitly composes `openspec-explore` for new or materially
  ambiguous strategic work and for Deep or Adversarial Stage 1;
- Change Initiate uses `openspec-propose` by default for a new complete plan,
  `openspec-continue-change` for an existing incomplete artifact set,
  and item-by-item `openspec-new-change` followed by continuation only when the
  owner explicitly requests it or confirms it after the agent explains why
  material uncertainty makes intermediate review useful;
- Change Update says to invoke `openspec-update-change` and follow its artifact
  discovery and revision instructions;
- Change Execute explicitly composes `openspec-apply-change`; and
- Change Review explicitly composes `openspec-verify-change`.

The review-and-response standard is a shared library, not an owner-facing or
agent-facing entry point. Governance and the selected lifecycle skill establish
entry, authority, target, records, and lifecycle exceptions.

The minimum exact standard map is:

- Roadmap Develop: `roadmaps.md`, `review-and-response.md`,
  `planning-and-exploration.md`, `operations-and-handoffs.md`,
  `architecture-and-design.md`, `documentation.md`,
  `testing-and-evidence.md`, and `research-and-decisions.md` when research is
  required;
- Change Initiate: `change-boundaries.md`, `architecture-and-design.md`,
  `documentation.md`, `testing-and-evidence.md`,
  `operations-and-handoffs.md`, `review-and-response.md`, `roadmaps.md`, and
  `planning-and-exploration.md`;
- Plan Review: `review-and-response.md`, `planning-and-exploration.md`,
  `operations-and-handoffs.md`, `change-boundaries.md`,
  `architecture-and-design.md`, `documentation.md`,
  `testing-and-evidence.md`, `roadmaps.md`, and
  `isolated-agent-profiles.md` when isolation is selected;
- Change Update: `change-boundaries.md`, `review-and-response.md`,
  `operations-and-handoffs.md`, `architecture-and-design.md`,
  `documentation.md`, `testing-and-evidence.md`, and `roadmaps.md`;
- Change Execute: `change-boundaries.md`, `architecture-and-design.md`,
  `operations-and-handoffs.md`, `coding.md`, `testing-and-evidence.md`,
  `documentation.md`, `documentation-map.md`, `review-and-response.md`, and
  `roadmaps.md`;
- Change Review: `review-and-response.md`, `operations-and-handoffs.md`,
  `change-boundaries.md`, `architecture-and-design.md`, `documentation.md`,
  `testing-and-evidence.md`, `roadmaps.md`, and
  `isolated-agent-profiles.md` when isolation is selected;
- Change Complete: `testing-and-evidence.md`, `roadmaps.md`,
  `documentation.md`, `documentation-map.md`, `architecture-and-design.md`,
  and `operations-and-handoffs.md`; and
- Manage Documentation: `documentation.md`, `documentation-map.md`,
  `review-and-response.md`, `isolated-agent-profiles.md`, and
  `operations-and-handoffs.md`.

Each conditional reference links the exact relevant heading rather than naming
an entire standard informally. Root instructions, target-specific evidence,
and Governance where the kernel requires it remain explicit prerequisites.

### 12. Phase declarations reuse the canonical footer presentation

Governance retains one state schema and presentation contract. Before any
mutation, every lifecycle skill renders the declaration as one Markdown
bulleted list in this order: `Phase`, `Lifecycle position / gate`, `Approval
evidence`, `Mode`, `Change / roadmap`, `Approved scope`, and `Checkpoint /
commit`. Every bullet uses the bold canonical label followed by a colon and one
exact lifecycle-specific value on the same line. Skills link that schema and
state only how they determine the values; they do not replace it with prose or
a comma-separated field reminder.

Final footers keep the same bullet-and-label presentation and shared-field
order, omit `Approved scope`, add `Next recommended action`, and end with the
separate `Control returned because` line. `Phase: None` prompt-driven
documentation declarations use the same pre-mutation format. This is a
presentation correction only; it does not change authority, field meaning, or
the declaration/footer difference.

### 13. Archive applicability is verified independently of strict validation

The accepted plan was repeatedly validated with OpenSpec 1.6.0. That version's
strict validator does not report a `MODIFIED` requirement that omits scenarios
from the current accepted requirement, while its archive path refuses the same
delta to prevent scenario loss. OpenSpec 1.8.0 reports the omission during
strict validation, but this change is governed by the locally established
1.6.0 behavior and must not depend on a later validator to discover it.

Operations therefore owns one archive-applicability protocol. It records the
OpenSpec version, compares changed delta requirements directly with accepted
specifications, preserves still-valid scenarios in a `MODIFIED` block, and
requires explicit supported replacement operations when a correction
intentionally replaces the prior scenario set. Change Update invokes it before
checkpointing; Plan Review repeats it independently before plan stability; and
Change Review repeats it before acceptance readiness. Those skills link the
canonical rule and keep only their local trigger, consequence, and route.
Strict validation remains required but is not the sole archive-applicability
proof.

## Flowcharts

### Review procedure

```mermaid
flowchart TD
    R[Eligible roadmap, plan, or delivery] --> P[Preflight - scope the review]
    P --> V{First or effectively new?}
    V -->|yes| I[Isolated read-only Stage 1 - inspect and challenge]
    V -->|reliable later baseline| B[Bounded Stage 1 - inspect and challenge]
    V -->|unreliable| Q[Requalify]
    I --> S[Stage 2 - assess, decide, and route]
    B --> S
    H[Human supplied input] --> S
    S -->|stable| O[Scoped validation and acceptance step]
    S -->|authorized correction| M[Owning mutation workflow]
    S -->|decision or authority gap| Q
    M --> K[Return scope packet]
    K --> P
```

### Plan Review rigor

```mermaid
flowchart TD
    P[Plan Review Preflight] --> R{Proportional rigor}
    R --> V[Verification]
    R --> F[Focused challenge]
    R --> D[Deep challenge]
    R --> A[Adversarial premise review]
    D --> E[Read-only Explore]
    A --> E
    V --> S[Selected Stage 1]
    F --> S
    E --> S
    S --> T[Stage 2 - assess, decide, and route]
    T --> H[Acceptance preview when stable]
```

### Cross-owner correction

```mermaid
flowchart LR
    S[Stage 2] --> F[Finish and checkpoint current run]
    F --> P[Frozen handoff packet]
    P --> N[Open linked mutation-owner run]
    N --> M[Apply authorized correction]
    M --> R[Return exact scope packet]
    R --> B[Bounded recheck]
```

## Documentation plan

### Shared review contract

- **Audience and need:** lifecycle workflow authors need the complete Preflight,
  Stage 1, Stage 2, scope, disposition, correction, acceptance, and convergence
  model.
- **Document:** `.openspec-kit/standards/review-and-response.md`.
- **Ownership:** shared procedure library only; Governance and the selected
  lifecycle skill own entry and execution.
- **References:** exact links to Governance, planning/exploration, operations,
  change boundaries, testing/evidence, documentation, owner README, and
  affected lifecycle skills.
- **Proof:** focused responsibility, explicit-load, routing, terminology, link,
  and reader checks.

### Governance, roadmap, and correction-boundary contracts

- **Audience and need:** lifecycle workflow authors need one declaration
  schema, one roadmap-alignment classifier, one mutation-impact boundary, and
  one review-continuation rule rather than prose variants in individual skills.
- **Documents:** `.openspec-kit/GOVERNANCE.md`,
  `.openspec-kit/standards/roadmaps.md`, and
  `.openspec-kit/standards/change-boundaries.md`.
- **Proof:** canonical point-form declaration scans, roadmap Authoring/Review
  authority routes, alignment-class cases, mutation-impact and continuation
  cases, and exact inbound links from affected skills and the shared review
  standard.

### Neutral isolated-agent profile contract

- **Audience and need:** maintainers and workflow authors need one semantic,
  harness-extensible interface without embedding model names in workflows.
- **Documents:** `.openspec-kit/standards/isolated-agent-profiles.md` and
  `.openspec-kit/config/isolated-agent-profiles.json`.
- **References:** review-and-response, documentation, planning/exploration,
  lifecycle and documentation skills, kit/project documentation indexes.
- **Proof:** schema validation, exact profile/permission scans, supported and
  unavailable selector cases, and an illustrative disabled future mapping.

### Operations and owner guidance

- **Audience and need:** agents need one checkpoint algorithm; owners need a
  concise mental model of mode, rigor, authority, scope, corrections, and
  acceptance.
- **Documents:** `.openspec-kit/standards/operations-and-handoffs.md`,
  `.openspec-kit/README.md`, and directly affected documentation indexes.
- **Proof:** cross-owner run, amend-safety, scope-packet, fresh-reader, link,
  distribution, and exact-path checks.

### Lifecycle skills

- **Documents:** Roadmap Develop, Change Initiate, Plan Review, Change Update,
  Change Execute, Change Review, Change Complete, and Manage Documentation
  skills.
- **Proof:** executable entry, local scope, record path, handoff, correction,
  stop, acceptance, and no-nonexistent-skill-reference checks.

## Implementation write set

- `.openspec-kit/GOVERNANCE.md`;
- `.openspec-kit/standards/review-and-response.md`;
- `.openspec-kit/standards/isolated-agent-profiles.md`;
- `.openspec-kit/standards/planning-and-exploration.md`;
- `.openspec-kit/standards/operations-and-handoffs.md`;
- `.openspec-kit/standards/roadmaps.md`;
- `.openspec-kit/standards/change-boundaries.md`;
- `.openspec-kit/standards/documentation.md`;
- `.openspec-kit/config/isolated-agent-profiles.json`;
- `.openspec-kit/docs/documentation-management.md`;
- `.openspec-kit/README.md` and directly affected documentation indexes;
- `.agents/skills/roadmap-develop/SKILL.md`;
- `.agents/skills/change-initiate/SKILL.md`;
- `.agents/skills/plan-review/SKILL.md`;
- `.agents/skills/change-update/SKILL.md`;
- `.agents/skills/change-execute/SKILL.md`;
- `.agents/skills/change-review/SKILL.md`;
- `.agents/skills/change-complete/SKILL.md`;
- `.agents/skills/manage-documentation/SKILL.md`; and
- this change's `tasks.md`, `findings.md`, and `evidence.md`.

Roadmap strategy and its noncanonical context snapshots, accepted
specifications, generated `.codex/skills`, other pending changes, archives,
external repositories, and the managed root block are excluded from delivery
writes.

## Evidence dependencies

- corrected roadmap checkpoint `614144e`, which preserves the item 7 outcome,
  makes the roadmap the sole canonical roadmap-layer artifact, and establishes
  the three alignment classes;
- this corrected plan's final Update commit and Plan Review result;
- accepted intake completion `5c4ab5d`;
- current `openspec-explore`, `openspec-propose`, `openspec-new-change`,
  `openspec-continue-change`,
  `openspec-update-change`, `openspec-apply-change`,
  `openspec-verify-change`, status, validation, and local-root/store behavior;
- pending installation and exploration plans as read-only overlap evidence;
- the exact implementation working commit and Change Review scope packet; and
- strict OpenSpec, profile, terminology, scope, link, UTF-8, Mermaid,
  distribution, reader, and diff checks.

## Risks and controls

- **Bounded review hides broad change:** fail closed on incomplete baseline or
  packet facts and treat replacement-level, extensively interacting, or
  cumulatively unbounded change as effectively new.
- **Independent review recurses:** isolated Stage 1 is terminal/read-only and
  Stage 2 owns every route and recheck.
- **Review wastes tokens:** use contained packets, review every changed surface,
  and repeat prior proof only when its evidence or assumptions changed.
- **Checkpoint rules drift:** operations is canonical; skills keep only local
  boundaries.
- **Cross-owner history is rewritten:** finalize the source run and link a new
  successor run.
- **Correction cycles fail to converge:** one consolidated batch, one newly
  introduced-defect batch, then stop.
- **Profile selection is overstated:** record requested and actual capability,
  fallback, and limitation without claiming unavailable selectors ran.
- **Historical records confuse current behavior:** active standards, plans, and
  skills use corrected terms; old evidence remains explicitly historical.
- **Validator and archive disagree:** Operations owns one version-recorded
  delta-to-accepted-spec protocol; Update, Plan Review, and Change Review link
  and invoke it at their local gates without copying it.

## Migration and rollback

1. Use corrected roadmap checkpoint `614144e` as the stable strategic
   dependency.
2. Finalize this Change Update as a new plan-review baseline, run isolated
   Stage 1, complete Stage 2, and return control with a stable reviewed plan.
3. Stop before execution so the owner can begin Change Execute in a fresh
   session under separately qualified authority.
4. Change Execute implements Task 10 in one `execute:` run, validates and
   records evidence, and hands its contained scope packet to Change Review
   Preflight.
5. Change Review uses isolated read-only Stage 1 if the corrected delivery is
   effectively new, keeps Stage 2 with the presiding owner, and opens Human
   Acceptance only when stable.

Rollback uses the immutable base and linked predecessor/successor commits for
each governed workflow run. Do not amend a published, dependent, non-`HEAD`,
scope-dirty, or evidence-unreliable working commit. Roll back or supersede only
through the lifecycle owner that owns the affected meaning.

## Open questions

No owner decision remains in the approved correction. Implementation may stop
only for an unqualified new consequence, path, external effect, material risk,
or evidence limitation that prevents the specified result.

## Context

Roadmap item 7 requires one review architecture for governed roadmap, complete-
plan, and completed-delivery mutations. Governance remains the only owner of
lifecycle qualification, input meaning, authority, scope, routing, declarations,
stops, and handoffs. Review begins only after Governance has qualified an
eligible result or owner request.

The first delivery implemented a different isolation boundary: one isolated
review workflow owned both stages, review records, and checkpoint writes. The
owner approved Feedback Items 6-27 and explicitly waived that installed rule
for this bootstrap correction. The corrected roadmap establishes the target:
the review workflow stays in the source mutation workflow's shared context,
isolates only fresh Stage 1, and retains Stage 2 in the shared main context.

## Goals and non-goals

### Goals

- Make review pre-flight, Stage 1, and Stage 2 one executable procedure with
  unambiguous actors and write boundaries.
- Use independent judgment when it is needed without giving the isolated agent
  disposition, mutation, record, routing, or checkpoint authority.
- Bound later re-review to implemented findings or completed tasks and their
  direct effects through a trustworthy scope packet.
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

### 1. Review remains inside the source workflow's shared context

Roadmap Develop Review, Plan Review, and Change Review begin in the shared main
context of the workflow that produced or received the result. Shared-context
pre-flight verifies lifecycle eligibility, checkpoint identity, the scope
packet, and the review version, then selects Stage 1:

- **isolated Stage 1** for a new roadmap, first complete plan, first completed
  delivery, or later review version that invalidates relied-upon independent
  judgment; or
- **bounded Stage 1** in the shared context for a reliable correction packet.

The choice fails closed. Missing, stale, conflicting, or unreconstructable
packet facts require requalification or isolated Stage 1. A mutation workflow
reports impact but never certifies its own review boundary.

### 2. A review version names the independent-judgment boundary

A **review version** is a roadmap, plan, or delivery state whose consequential
protected meaning may rely on one independent judgment. Any change to protected
meaning that invalidates a relied-upon claim creates a new review version. Core
outcome, requirements, architecture, authority, major risk, and proof strategy
are examples, not an exhaustive list. Behavior, interfaces, state, data flow,
dependencies, security, permissions, migration, operations, failure, recovery,
compatibility, documentation, evidence, and acceptance may also control the
boundary when prior judgment relied on them.

Wording, formatting, file count, and record placement do not create a new
review version unless they alter or obscure protected meaning enough to
invalidate judgment. Roadmap, plan, and delivery remain distinct targets.

### 3. Isolated Stage 1 is terminal and read-only

The semantic profile is `stage-1-reviewer`. It receives a frozen bounded packet,
uses fresh-context isolation, and returns labeled advisory findings. It cannot:

- edit the reviewed result or any repository record;
- disposition or route an item;
- authorize or perform a correction;
- stage, commit, amend, or checkpoint; or
- be resumed or followed up for bounded work.

Human Feedback and qualified Direction are supplied Stage 1 inputs; isolation
does not need to regenerate them. Source and authority remain distinct.

### 4. Shared-context Stage 2 owns governance-facing review work

Shared-main-context Stage 2 verifies each claim, recovers protected decisions
and evidence, traces the affected surface, classifies the response, records one
governing recommendation and disposition, determines authority, and selects the
stable or correction route. It alone owns review records, checkpoint writes,
correction routing, and bounded rechecks.

If Stage 1 returns no item requiring disposition or correction, Stage 2 records
any supplied nonblocking items, performs scoped validation and the applicable
evidence or acceptance check, and returns the stable result. A finding never
grants authority or launches a reviewer.

### 5. The scope packet is a primary review input

Every mutation return identifies:

- immutable base and current working commit/tree;
- prior and current review or mutation checkpoints;
- implemented finding labels or completed task labels;
- exact changed paths and directly affected context;
- invalidated and preserved claims across requirements, behavior, architecture,
  documentation, dependencies, operations, failure/recovery, security,
  permissions, external effects, risk, validation, evidence, and acceptance;
- limitations and unresolved uncertainty; and
- `bounded run continuation`, `new review version requires isolated Stage 1`,
  or `unbounded - requalification required`.

Bounded re-review covers only those findings or tasks and their direct effects.
Previously passed material is reconsidered only when the packet shows it is
relevant. Update and Execute validate their mutations but do not disposition or
certify the return.

### 6. Roadmap Develop uses Authoring and Review modes

Roadmap Develop has two modes:

- **Authoring** develops and mutates roadmap meaning under qualified authority.
  A new or materially ambiguous high-level roadmap normally composes upstream
  Explore; narrow bounded corrections need not.
- **Review** contains shared-context pre-flight, Stage 1, and Stage 2. It writes
  the dedicated roadmap review record but not roadmap meaning.

Roadmap and Plan Review use Verification, Focused challenge, Deep challenge, or
Adversarial premise review. Deep and Adversarial Stage 1 require upstream
`openspec-explore` as a read-only probe of premises, alternatives, hidden
coupling, trade-offs, and reversibility. Explore creates no artifact, receives
no authoring conversation or private reasoning, and has no disposition power.

### 7. Correction routes follow mutation ownership

- Roadmap meaning correction belongs to Roadmap Develop.
- Complete-plan correction belongs to Change Update and returns to Plan Review.
- Implementation-only correction belongs to Change Execute and returns to
  Change Review.
- Plan-changing delivery correction uses Change Update -> Plan Review -> Change
  Execute -> Change Review after the corrected plan is stable and execution
  authority remains applicable.

Change Update is mutation-only. Shared Stage 2 supplies the qualified correction
packet; Update reconciles existing planning artifacts and returns its exact
scope packet. Change Review normally recommends owner-invoked Change Execute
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

Before a cross-owner correction, finalize the source run, return a frozen
handoff packet, and open a linked successor run under the next mutation owner.
Never reopen a finalized predecessor. One consolidated correction batch is
followed by shared-context bounded recheck; one further batch is allowed only
for a defect newly introduced or exposed by the first batch.

### 9. Acceptance stays with Plan and Change Review

Plan Review checks every planned Automated Evidence and Human Acceptance label,
previews what delivery must prove and what the owner will later observe or
decide, and never records that preview as acceptance.

Change Review independently verifies delivered Automated Evidence during Stage
1, dispositions proof gaps during Stage 2, and opens Human Acceptance only when
the reviewed delivery is otherwise stable. It preserves unaffected results,
repeats only invalidated observations, and never infers acceptance.

### 10. Profiles have a neutral owner

`.openspec-kit/standards/isolated-agent-profiles.md` owns common semantic-profile
fields, validation, harness mapping, escalation, fallback, and truthful
requested-versus-actual records. The initial profiles are:

- `stage-1-reviewer`: advanced critical reasoning, fresh bounded context,
  permission exactly `read-only`; and
- `fresh-reader`: documentation comprehension over a restricted editorial
  packet, also read-only.

The Codex mapping requests `gpt-5.6-sol` with medium reasoning for ordinary
Stage 1 and high reasoning for Deep or Adversarial review. It requests
`gpt-5.6-terra` with low reasoning for ordinary fresh reading and escalates for
consequential routing, permission, safety, or document relationships.
Documentation retains the fresh-reader rubric, packet, comment boundary, and
simulated-reader fallback.

## Flowcharts

### Review procedure

```mermaid
flowchart TD
    R[Eligible roadmap, plan, or delivery] --> P[Shared-context pre-flight]
    P --> V{New review version?}
    V -->|yes| I[Isolated read-only Stage 1]
    V -->|reliable bounded packet| B[Bounded shared-context Stage 1]
    V -->|unreliable| Q[Requalify]
    I --> S[Shared-context Stage 2]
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
    P[Plan Review pre-flight] --> R{Proportional rigor}
    R --> V[Verification]
    R --> F[Focused challenge]
    R --> D[Deep challenge]
    R --> A[Adversarial premise review]
    D --> E[Read-only Explore]
    A --> E
    V --> S[Selected Stage 1]
    F --> S
    E --> S
    S --> T[Shared-context Stage 2]
    T --> H[Acceptance preview when stable]
```

### Cross-owner correction

```mermaid
flowchart LR
    S[Shared Stage 2] --> F[Finalize source run]
    F --> P[Frozen handoff packet]
    P --> N[Open linked mutation-owner run]
    N --> M[Apply authorized correction]
    M --> R[Return exact scope packet]
    R --> B[Shared-context bounded recheck]
```

## Documentation plan

### Shared review contract

- **Audience and need:** lifecycle workflow authors need the complete pre-flight,
  Stage 1, Stage 2, scope, disposition, correction, acceptance, and convergence
  model.
- **Document:** `.openspec-kit/standards/review-and-response.md`.
- **References:** Governance, planning/exploration, operations, documentation,
  owner README, and affected lifecycle skills.
- **Proof:** focused responsibility, routing, terminology, link, and reader checks.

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
  Change Execute, Change Review, and Manage Documentation skills.
- **Proof:** executable entry, local scope, record path, handoff, correction,
  stop, acceptance, and no-nonexistent-skill-reference checks.

## Implementation write set

- `.openspec-kit/GOVERNANCE.md`;
- `.openspec-kit/standards/review-and-response.md`;
- `.openspec-kit/standards/isolated-agent-profiles.md`;
- `.openspec-kit/standards/planning-and-exploration.md`;
- `.openspec-kit/standards/operations-and-handoffs.md`;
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
- `.agents/skills/manage-documentation/SKILL.md`; and
- this change's `tasks.md`, `findings.md`, and `evidence.md`.

Roadmap strategy and support surfaces, accepted specifications, generated
`.codex/skills`, other pending changes, archives, external repositories, and
the managed root block are excluded from delivery writes.

## Evidence dependencies

- corrected roadmap checkpoint `8dfde9c`, followed by the bounded successor
  required by Review Finding 6;
- this corrected plan's final Update commit and Plan Review result;
- accepted intake completion `5c4ab5d`;
- current upstream Explore, Update, Apply, Verify, status, validation, and
  local-root/store behavior;
- pending installation and exploration plans as read-only overlap evidence;
- the exact implementation working commit and Change Review scope packet; and
- strict OpenSpec, profile, terminology, scope, link, UTF-8, Mermaid,
  distribution, reader, and diff checks.

## Risks and controls

- **Bounded review hides broad change:** fail closed on incomplete scope packets
  and use the full protected-meaning review-version test.
- **Independent review recurses:** isolated Stage 1 is terminal/read-only and
  shared Stage 2 owns every route and recheck.
- **Review wastes tokens:** scope bounded review to implemented labels and
  direct effects; reopen prior material only when invalidated.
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

## Migration and rollback

1. Finalize the current Update run after recording this Plan Review's Stage 2
   corrections.
2. Correct the one stale active roadmap decision block through a linked Roadmap
   Develop run; do not alter item outcome, status, dependencies, or sequence.
3. Open a successor Change Update run to refresh the roadmap checkpoint and any
   directly dependent wording; bounded Plan Review verifies that return.
4. Change Execute implements Task 9 from the stable plan in one `execute:` run,
   validates and records evidence, and hands its exact scope packet to Change
   Review pre-flight.
5. Change Review uses isolated read-only Stage 1 for the new delivery review
   version, shared-context Stage 2 for dispositions/records/checkpoints, and
   opens Human Acceptance only when stable.

Rollback uses the immutable base and linked predecessor/successor commits for
each governed workflow run. Do not amend a published, dependent, non-`HEAD`,
scope-dirty, or evidence-unreliable working commit. Roll back or supersede only
through the lifecycle owner that owns the affected meaning.

## Open questions

No owner decision remains in the approved correction. Implementation may stop
only for an unqualified new consequence, path, external effect, material risk,
or evidence limitation that prevents the specified result.

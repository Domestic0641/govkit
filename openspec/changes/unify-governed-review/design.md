## Context

The accepted intake architecture already owns the visible governed frame,
Question/Feedback/Direction classification, protected-plan meaning, authority
qualification, material-change routing, declarations, stops, and handoffs.
Review must build on that architecture rather than introduce another router.

The current review contracts are asymmetric:

- Roadmap Develop may classify review as optional and reviews an unwritten
  recommendation before the write.
- Change Initiate and direct Plan Review divide plan-review ownership.
- Change Update returns only to an initial-or-bounded rule derived from the
  existence of an earlier checkpoint.
- Change Review independently reviews the first delivery but assumes every
  later correction remains bounded.
- Human feedback and review-workflow findings share parts of an assessment
  method but do not enter visibly parallel stages.
- Findings are advisory, yet the rules do not distinguish that fact from the
  separate authority a presiding workflow may already possess to apply a
  bounded correction.

Roadmap revision `4b5ce79c0a006dda95849de1b92444af26204408`
resolved these issues. Its isolated strategic review returned `Decision
required`; the owner chose mandatory first-result review with proportional
rigor and authorized one exact planning override to add the missing
`roadmap-development` delta. This design reconciles the complete plan to that
decision and therefore requires a new fresh Plan Review before execution.
Roadmap proof correction `f7bcabdcdc2a211bb062942811c0fc6982e928c4`
then recorded the delivery-side bootstrap: this change stops under the
currently installed Execute contract and receives separately invoked fresh
Change Review, while installation supplies the first genuine automatic
execution-to-review transition. The correction did not change the target
architecture, outcome, dependency order, or status.

### Roadmap trace

Roadmap item 7 requires:

- automatic review after every governed roadmap, complete-plan, or completed-
  delivery mutation;
- fresh context-independent review for a new roadmap, first complete plan,
  first completed delivery, and any substantively recreated result;
- bounded same-context review for a later mutation only while its changed and
  directly affected context is reliable;
- proportional rigor for every Plan Review, including a highest adversarial
  mode that may compose read-only OpenSpec Explore;
- symmetric two-stage Plan Review and Change Review workflows;
- the same disposition method for human and agent findings while preserving
  their sources and authority;
- automatic routing of bounded corrections only within already-qualified
  presiding-workflow authority; and
- no reviewer self-mutation, reviewer-triggered recursion, roadmap-review
  skill, or hidden controller.

## Goals / Non-Goals

**Goals:**

- Make mutation-to-review transitions explicit and automatic.
- Let an owner trigger review of any lifecycle-eligible roadmap, complete plan,
  or completed delivery without treating the request as mutation authority.
- Separate review independence from review rigor.
- Give every Plan Review a recorded, proportional rigor profile.
- Define independent-review episode identity, renewal, and convergence.
- Make Plan Review and Change Review visibly symmetric two-stage workflows.
- Preserve the complete impact-assessment and governing-recommendation method
  inside Stage 2.
- Preserve input source, evidentiary weight, authority, and stable labels.
- Use existing qualified workflow authority for bounded corrections without
  treating a finding as authority.
- Let review workflows write only review records and checkpoints while keeping
  reviewed meaning and delivery read-only; keep mutation workflows non-certifying.
- Apply the same architecture to Roadmap Develop without a new review skill.
- Give owners one predictable route from finding to correction, stop, or
  stable result.
- Give owners a Plan Review preview of later evidence and acceptance gates and
  retain actual evidence resolution and Human Acceptance with Change Review.
- Make Change Review assess bidirectional roadmap, approved-plan, and delivery
  alignment for roadmap-driven changes and coordinate corrections when more
  than one governed surface must change.

**Non-Goals:**

- A general worker or multi-agent framework.
- A Pi Agent or other non-Codex harness adapter in this delivery.
- A runtime model broker or a promise that a requested selector is always
  available from the host.
- An isolated planner or execution worker.
- A roadmap-review entry point separate from Roadmap Develop.
- Review-workflow mutation of reviewed meaning or delivery.
- Automatic correction that changes protected meaning, expands scope, or
  exceeds existing qualified authority.
- General expansion of OpenSpec Explore, access to the authoring conversation,
  artifact creation from review Explore, or Explore-led implementation.
- Automatic acceptance, completion, installation, upgrade, or execution of
  another change.
- Editing pending installation or exploration plans during this change.

## Decisions

### 1. Governance remains the only lifecycle and authority router

Governance qualifies the target, phase, lifecycle position, scope, authority,
effects, and stops before a review or mutation workflow acts. Repository state
does not activate review. The shared review standard starts only after a
governing workflow has produced or received an eligible stable result.

The review standard does not interpret raw conversation into lifecycle state.
It defines review mode, rigor, Stage 1 inputs, Stage 2 dispositions, correction
returns, and convergence for the already-qualified review owner.

**Alternative rejected:** a central review controller. It would duplicate
Governance, create hidden lifecycle state, and make review own unrelated
input.

### 2. Automatic mutations and manual owner requests both enter review

The following transitions are normative:

- Roadmap Develop mutation -> Roadmap Develop internal review;
- first Change Initiate plan -> fresh Plan Review;
- every Change Update plan mutation -> bounded or renewed-independent Plan
  Review;
- first Change Execute delivery -> fresh Change Review; and
- every later Change Execute delivery mutation -> bounded or renewed-
  independent Change Review.

Review-owned record and checkpoint writes do not recursively trigger review
unless they alter evidence on which a reviewed claim depends. A review result
becomes stable only after all blocking items are dispositioned and every
required correction return has itself been reviewed.

An owner may also explicitly request review of a lifecycle-eligible roadmap,
complete plan, or completed delivery even when no mutation caused the entry.
That request always runs through the same owning wrapper, mode, rigor when
applicable, two stages, records, and convergence rules. It authorizes only
review-owned inspection, findings, recommendations, and records. It does not
grant Roadmap Develop, Change Update, or Change Execute authority. Unless the
same Direction separately authorizes an exact correction, a manually triggered
review must stop for owner approval before any recommended mutation.

**Why:** review is a retained lifecycle successor, not an optional quality
suggestion, for governed result mutations.

### 3. Review mode is distinct from review rigor

Mode answers whether context separation is required:

- **fresh independent:** the review-owning workflow runs in one context-isolated
  review-only context, receives a frozen packet, and owns both stages, records,
  and its checkpoint without a nested reviewer; and
- **bounded same-context:** the governing context reviews only changed and
  directly affected surfaces.

A new roadmap, first complete plan, and first completed delivery always use
fresh mode. A later correction uses bounded mode only when its correction
identity is reliable and protected meaning, consequences, dependencies, and
invalidated claims remain bounded. A widespread, unbounded, or substantively
recreated result closes the current episode and starts a new fresh episode.

Rigor answers how deeply Plan Review challenges the plan. Every Plan Review,
fresh or bounded, records scope, risk, complexity, uncertainty, reversibility,
invalidated claims, and credible alternative value, then selects:

1. **Verification** for direct correctness and coherence checks.
2. **Focused challenge** for one or more bounded risks or alternatives.
3. **Deep challenge** for consequential interactions, uncertainty, or several
   credible approaches.
4. **Adversarial premise review** for high-risk, hard-to-reverse, complex, or
   alternative-rich plans whose assumptions should be actively challenged.

Cost cannot waive the first fresh review; it calibrates rigor and packet size.
An exact owner override is the only waiver route and must record target,
result, reason, consequences, and limitations.

### 4. Adversarial Plan Review may compose Explore only as a read-only probe

In the highest rigor tier, Plan Review may invoke or follow
`openspec-explore` to investigate alternative approaches, counterexamples,
premise failure, hidden coupling, and decision reversibility. The review packet
contains the frozen plan and evidence but not the authoring conversation or
private reasoning.

In this composition, Explore:

- remains read-only;
- creates no OpenSpec or roadmap artifacts;
- does not implement or auto-capture a future idea;
- returns evidence, alternatives, trade-offs, and uncertainty to Plan Review
  Stage 1; and
- has no disposition or mutation authority.

**Alternative rejected:** turning adversarial review into a second planner.
That would blur authorship and review, expand Explore globally, and allow a
review helper to change the target it must assess.

### 5. Plan Review and Change Review use symmetric two-stage workflows

Both review workflows use this structure:

1. **Stage 1 - receive findings.** Preserve a stable label, source, claim,
   evidence, confidence or limitation, suggested remedy, and affected surface.
2. **Stage 2 - impact assessment and disposition.** For every item, state the
   concern or alternative; verify the claim; identify affected approved
   decisions; recover evidence, rationale, assumptions, constraints, and
   rejected paths; inspect current delivery evidence when relevant; trace all
   changed and directly affected requirement, behavior, architecture,
   implementation, documentation, dependency, operation, security, migration,
   failure, recovery, rollback, validation, evidence, acceptance, roadmap,
   overlap, and risk surfaces; classify no change, bounded correction,
   material plan change, strategic change, or independent outcome; record one
   governing disposition and recommendation; determine available authority
   and any owner decision; and produce the exact affected-surface set and
   lifecycle route.

Plan Review forms findings through its selected proportional review process.
Change Review composes upstream `openspec-verify-change` for requirements,
tasks, implementation, evidence, and coherence verification. In fresh mode the
owning Plan Review or Change Review workflow is itself the isolated context;
neither launches a nested reviewer. Human review input can enter either
workflow at Stage 1.

Human Feedback and agent findings are advisory. Qualified human Direction may
supply exact authority. Existing presiding-workflow authority is assessed
separately and may already cover a bounded correction. Source identity is
never collapsed merely because the same disposition method applies.

Impact assessment produces the recommendation and authority question; it does
not itself supply authority. `accept`, `reject`, `defer`, and `pending owner
decision` describe the governing disposition of the finding, not permission
to mutate.

### 6. Stage 2 may route bounded correction under existing authority

A review owner may automatically route Change Update or Change Execute only
when Stage 2 proves all of the following:

- the correction is warranted and exact;
- protected plan or roadmap meaning is unchanged;
- paths, scope, permissions, external effects, destructive effects, risk, and
  acceptance consequences remain inside authority already qualified for the
  presiding workflow;
- no consequential human choice remains; and
- the mutation workflow will return an exact correction identity for review.

If any condition fails, the review workflow stops with the exact authority,
decision, or lifecycle requalification required. A finding never grants
authority. The review workflow writes only its review-owned records and
checkpoint and remains read-only for reviewed meaning and delivery; the
mutation workflow performs the correction.

A manually triggered review gains no mutation authority from the trigger. If
no separately qualified roadmap, planning, or execution authority exists, its
Stage 2 generates findings, impact assessments, recommendations, and
dispositions but stops for approval before correction. If the owner's
Direction separately grants exact correction authority, or a presiding
workflow already has it, Stage 2 may route the bounded correction subject to
the same proof. An automatic review following an authorized mutation commonly
has that presiding-workflow authority available, but must still qualify it.

**Why:** limited automatic correction preserves an authorized workflow's
ability to fix errors and optimizations without converting review advice into
power or silently changing substantive intent.

### 7. Correction identity controls episode continuation or renewal

Change Update and Change Execute return:

- prior review and mutation checkpoints;
- correction checkpoint;
- exact changed surfaces;
- directly affected requirements, decisions, dependencies, documentation,
  proof, evidence, acceptance, failure, recovery, security, permissions,
  external effects, and risk;
- invalidated review claims and preserved unaffected claims;
- limitations and unresolved uncertainty; and
- one justified identity: `bounded episode continuation`, `substantively
  recreated result`, or `unbounded - requalification required`.

The review owner verifies the return against Git and durable records. The
mutation workflow may validate its work but cannot certify review scope or
pass its own correction.

A bounded correction stays in the same episode. A governing workflow may
close an episode and freeze a substantively recreated result for one new
independent episode. Reviewer findings do not directly start reviewers, and
repeated reframing without convergence stops for lifecycle or owner judgment.

### 8. Roadmap Develop owns strategic review parity

Roadmap Develop retains one workflow and one owner. After any approved roadmap
or support-surface mutation it automatically reviews the result before calling
it stable:

- a new roadmap uses one fresh isolated Roadmap Develop review-mode context;
- a later reliably bounded correction may use same-context review; and
- a widespread, unbounded, or substantively recreated strategy starts one new
  independent episode.

Roadmap review uses the same Stage 1 source preservation, Stage 2 disposition,
authority, correction-return, episode, and convergence rules. Authoring mode
mutates and freezes strategic meaning but cannot certify it; review mode writes
only roadmap-review records and its checkpoint and never mutates roadmap
meaning. Bounded correction may use already-qualified Roadmap Develop authority,
but new protected strategy, paths, or consequences require owner approval.

Roadmap review episodes, findings, dispositions, and limitations belong in the
smallest dedicated project-owned roadmap review record, linked from the roadmap
and its support brief. That operational record is not canonical strategy. The
human-oriented brief remains focused on critical context, design and strategy
decisions, and recommendations; it does not become a review log. This is a
placement convention within Roadmap Develop, not a new artifact framework or a
top-level Roadmap Review skill.

An owner may also request review of an eligible current roadmap without
authorizing a roadmap mutation. Roadmap Develop may record findings,
recommendations, and review status, but every correction from that manual
review waits for separately qualified owner approval unless the same Direction
already authorizes the exact roadmap correction.

When mandatory isolation cannot run, Roadmap Develop returns an exact frozen
packet for a fresh manual task. Same-context self-review is never represented
as independent. Only an exact recorded owner override may waive the fresh
review requirement.

### 9. Plan Review owns the complete pre-execution gate

Change Initiate freezes and checkpoints the first complete Apply-ready plan,
then hands it automatically to Plan Review and becomes terminal for that
change. Plan Review selects fresh mode and proportional rigor, completes both
stages, and returns a stable plan or a correction/decision route.

Every later complete-plan mutation belongs to Change Update and returns
automatically to Plan Review. Plan Review decides bounded continuation versus
renewed independence from the returned correction identity, not merely from
whether an old checkpoint exists. Direct owner-requested review of an eligible
complete plan always runs and uses the same proportional process.

Plan Review writes only its review record and checkpoint. It does not edit the
plan or authorize execution.

Before returning a stable plan, Plan Review also assesses the Evidence and
Acceptance Plan as planned proof. It verifies that every Automated Evidence and
Human Acceptance label has a clear claim, proportional method, expected
result, timing, feasibility, and relationship to material risk. It then gives
the owner a concise acceptance preview: what execution must prove
automatically, what the owner will later observe or decide, and why each human
gate remains necessary. The owner may provide feedback or request detail; that
input re-enters Stage 1 and Stage 2. Plan Review never records a pre-delivery
response as acceptance or attempts to satisfy an acceptance gate.

### 10. Change Review owns the completed-delivery gate

Every completed Change Execute result enters Change Review automatically.
Fresh mode runs as one context-isolated Change Review workflow and composes
upstream Verify by running `openspec status --change <name> --json` first and
then its supported `openspec instructions apply --change <name> --json`
context mechanism; bounded mode runs Verify over the correction identity and
directly affected context without claiming independence.

The nearest local OpenSpec root is the executable baseline in the currently
installed CLI. When the user names a store or the environment reliably detects
one, Change Review first verifies that the installed CLI supports store
discovery and `--store` propagation. A capable CLI uses the discovered store id
on status, instructions, and every applicable follow-up. If a store target is
required but that capability is absent, review fails closed instead of silently
reading the local root. When no store applies, review records the local-root
result and the exact capability limitation without claiming store proof.

For a roadmap-driven change, Stage 1 also reconstructs the governing roadmap
item and its trace into the approved plan. Stage 2 tests alignment in both
directions: whether the approved change and actual delivery still implement
the roadmap outcome, constraints, sequence, dependencies, and proof; and
whether delivery evidence or changed project reality makes the roadmap's
approved meaning stale. Alignment is an assessment responsibility, not
authority to rewrite either surface.

Stage 2 routes:

- implementation-only correction through Change Execute when existing
  qualified authority covers it;
- plan-changing correction through Change Update and automatic Plan Review,
  then Change Execute only after a stable corrected plan and applicable
  execution authority;
- strategic correction to Roadmap Develop; and
- an independent outcome to a separate change.

When one finding requires both strategic and plan correction, Change Review
records one coordinated impact assessment, the complete affected-surface set,
the protected meaning at risk on each surface, the recommended end state, and
the dependency order. Roadmap Develop qualifies and checkpoints the strategic
correction first when it changes the governing outcome or constraints; Change
Update then reconciles the complete plan to the stable roadmap and returns it
through automatic Plan Review. Change Execute resumes only when both governed
surfaces are aligned and applicable authority covers the remaining delivery.
If the order cannot be determined without a consequential choice, Change
Review stops for owner judgment. Change Review never mutates the roadmap or
plan itself.

Acceptance remains blocked while a required correction, owner decision,
unreliable correction identity, or stale affected review claim remains. Stage
1 independently verifies the actual results for every Automated Evidence label
and sends any proof gap through Stage 2. After Stage 2 is stable, Change Review
determines acceptance readiness, presents the remaining Human Acceptance
labels with their evidence, expected results, and safe alternatives, and
accepts a combined response or guides the owner item by item. It never infers
acceptance. This is the delivery-time resolution of the obligations Plan
Review previously previewed.

### 11. Stops always re-enter Governance qualification

After a stop, an exact owner approval or decision returns to Governance scope
and authority qualification. Changed Direction, decline, or deferral returns
to shared assessment. Unresolved input remains stopped. No owner response
jumps directly to mutation.

### 12. Records preserve both stages and stable labels

Before execution, `plan-review.md` preserves review episodes, mode and rigor,
Stage 1 human and agent inputs, Stage 2 impact assessments, recommendations,
dispositions, affected-surface sets, authority results, acceptance previews,
correction identities, stops, and the stable-plan checkpoint. After execution,
`findings.md` and `evidence.md` preserve Change Review verification, workflow
findings, human input, dispositions, corrections, review returns, limitations,
acceptance, and completion readiness.

Existing `Feedback Item N` and `Review Finding N` labels remain stable through
correction. Passing review with no material item does not require an empty
`findings.md`. Delivery tasks remain implementation and evidence work; review,
acceptance, and completion results stay in their lifecycle records.

### 13. Isolated agents use semantic profiles with harness mappings

The kit will add one declarative configuration surface at
`.openspec-kit/config/isolated-agent-profiles.json`. A shared profile contract
in `review-and-response.md` defines the fields and fallback behavior. The
configuration separates:

- a stable semantic profile selected by a workflow;
- role-owned task, packet, authority, and output rules; and
- a harness mapping that resolves the profile to requested model and reasoning
  settings.

The initial profiles are `independent-review` and `fresh-reader`. Both require
fresh context, a bounded packet, requested and actual configuration records
when the host exposes them, escalation rules, fallback disclosure, and
limitations. Their permissions are role-scoped: the lifecycle-review owner may
write only its review records and checkpoint while remaining read-only for the
reviewed result; the documentation fresh reader remains fully read-only. They
also have different capability floors: independent review needs advanced
critical reasoning, while a fresh reader uses the least expensive model and
reasoning level suitable for the passage.

The versioned configuration shape is deliberately small:

```json
{
  "version": 1,
  "required_profiles": ["independent-review", "fresh-reader"],
  "profiles": {
    "independent-review": {
      "role": "lifecycle-review-owner",
      "purpose": "review a frozen governed result and own its review record",
      "minimum_capability": "advanced-critical-reasoning",
      "isolation": "fresh-context",
      "context": "bounded-packet",
      "permissions": "review-record-and-checkpoint-only",
      "fallback": "best-suitable-isolated-or-manual-fresh-task"
    },
    "fresh-reader": {
      "role": "documentation-fresh-reader",
      "purpose": "test comprehension of a supplied documentation surface",
      "minimum_capability": "passage-suitable-semantic-reading",
      "isolation": "fresh-context",
      "context": "restricted-reader-packet",
      "permissions": "read-only",
      "fallback": "best-suitable-isolated-or-labeled-simulated-reader"
    }
  },
  "harnesses": {
    "codex": {
      "enabled": true,
      "profiles": {
        "independent-review": {
          "model": "gpt-5.6-sol",
          "reasoning": "medium",
          "escalations": [
            {"when": "deep-or-adversarial-review", "reasoning": "high"}
          ]
        },
        "fresh-reader": {
          "model": "gpt-5.6-terra",
          "reasoning": "low",
          "escalations": [
            {
              "when": "consequential-routing-permission-safety-or-relationships",
              "reasoning": "medium"
            },
            {
              "when": "complexity-exceeds-reader-model",
              "model_floor": "independent-review"
            }
          ]
        }
      }
    }
  }
}
```

The delivered file will encode escalation conditions as declarative entries,
not executable workflow logic. Required validation checks the version, both
semantic profiles, common fields, a complete mapping for each enabled
harness, supported reasoning values, and nonempty fallback. Unknown optional
harness mappings are allowed only when they satisfy the same schema; an
unknown required profile or incomplete enabled-harness mapping fails closed.

The initial supported harness is Codex. Its mapping requests
`gpt-5.6-sol` with medium reasoning for `independent-review`, escalating to
high reasoning for Deep challenge, Adversarial premise review, or equivalent
high-risk review. It requests `gpt-5.6-terra` with low reasoning for
`fresh-reader`, escalating to medium reasoning for routing-, permission-,
safety-, or relationship-heavy passages and to the independent-review floor
only when that complexity cannot be handled reliably by the reader model.
Host inability to honor a selector does not permit false configuration claims:
the workflow uses the best suitable isolated fallback, records the requested
and actual configuration when known, and states the limitation.

Future Pi Agent or other harness support adds a mapping under the same schema;
it does not require changes to review mode, rigor, reader packets, authority,
or workflow skills. The configuration schema is therefore harness-extensible,
but this change delivers and tests only the Codex mapping plus schema-level
validation of an illustrative future mapping.

Documentation retains ownership of the fresh-reader editorial rubric, packet,
trigger rules, and comment handling. The shared review standard and profile
file own only the common selection interface and mappings. This preserves the
accepted rule that the documentation standard itself does not prescribe a
specific model.

**Alternative rejected:** embedding Codex model names independently in each
skill or standard. That would keep the current selectors inconsistent and
force workflow edits whenever another harness or model mapping is introduced.

## Flowcharts

### Automatic and human-triggered review sequence

```mermaid
flowchart LR
    RM[Roadmap Develop mutation] --> RMR[Internal roadmap review]
    IN[First complete plan] --> PR[Plan Review]
    UP[Change Update mutation] --> PR
    EX[Change Execute mutation] --> CR[Change Review]
    HR[Eligible human review request] --> OWN{Owning review workflow}
    OWN --> RMR
    OWN --> PR
    OWN --> CR
    RMR --> RS[Stable roadmap]
    PR --> PS[Stable plan]
    CR --> DS[Stable reviewed delivery]
```

### Symmetric two-stage workflow

```mermaid
flowchart TD
    W{Plan Review or Change Review}
    H[Human review input]
    A[Review-workflow findings]
    S1[Stage 1: receive and preserve source]
    S2[Stage 2: impact assessment<br/>recommendation - disposition - authority - route]
    OK[Stable reviewed result]
    B[Bounded correction]
    M[Material, unbounded, or authority gap]
    Q{Existing presiding-workflow authority?}
    MUT[Change Update or Change Execute]
    IMP[Correction checkpoint and identity]
    HOLD[Stop for owner decision, authority, or requalification]

    W --> A --> S1
    H --> S1
    S1 --> S2
    S2 -->|no correction or nonblocking disposition| OK
    S2 -->|bounded correction warranted| B --> Q
    S2 -->|material or unbounded| M --> HOLD
    Q -->|yes| MUT --> IMP --> W
    Q -->|no| HOLD
```

### Plan Review mode and rigor

```mermaid
flowchart TD
    P[Complete-plan mutation]
    M{First, substantively recreated, or unbounded?}
    F[Fresh context-independent episode]
    B[Bounded same-context review]
    R{Proportional rigor}
    V[Verification]
    C[Focused challenge]
    D[Deep challenge]
    A[Adversarial premise review]
    E[Read-only OpenSpec Explore]
    S[Stage 1 then Stage 2]
    AP[Acceptance preview<br/>planned automated and human obligations]

    P --> M
    M -->|yes| F --> R
    M -->|no and reliable boundary| B --> R
    R --> V --> S --> AP
    R --> C --> S
    R --> D --> S
    R --> A --> E --> S
```

### Change Review correction loop

```mermaid
flowchart TD
    D[Completed-delivery mutation]
    M{First, substantively recreated, or unbounded?}
    F[Fresh isolated review]
    B[Bounded same-context review]
    V[Stage 1: Verify Change<br/>Automated Evidence plus findings]
    S[Stage 2: disposition]
    R{Roadmap correction required?}
    RD[Roadmap Develop<br/>plus internal review]
    C{Plan or delivery correction also required?}
    K{Correction changes protected plan meaning?}
    U[Change Update]
    P[Automatic Plan Review]
    E[Change Execute]
    I[Correction checkpoint and identity]
    OK[Stable reviewed delivery]
    HA[Guide remaining Human Acceptance]
    H[Stop for authority or decision]

    D --> M
    M -->|yes| F --> V
    M -->|no and reliable boundary| B --> V
    V --> S
    S -->|stable| OK --> HA
    S -->|correction| R
    S -->|material, unbounded, or authority missing| H
    R -->|yes and authorized| RD --> C
    R -->|no| K
    C -->|no - recheck alignment| V
    C -->|yes| K
    K -->|yes| U --> P
    P -->|stable plan and execution authority| E
    K -->|no and authority exists| E
    E --> I --> D
```

## Documentation Plan

### Scope element: Shared review and response contract

- **Audience and need:** all governed workflows need one durable operational
  source for automatic and manual review entry, modes, rigor, stages, complete
  impact assessment, recommendations, authority, correction return,
  acceptance responsibility, and convergence.
- **Document:** `.openspec-kit/standards/review-and-response.md`.
- **References to update:** Governance, operations and handoffs, planning and
  exploration, documentation, seven affected operational skills, and the kit
  README.
- **Proof:** direct-link, duplication, terminology, responsibility, and
  executable-path checks.

### Scope element: Isolated-agent profile configuration

- **Audience and need:** maintainers and workflow authors need one predictable
  place to configure model and reasoning selection for lifecycle review owners
  and fresh readers without embedding harness details in workflow meaning.
- **Documents:** `.openspec-kit/config/isolated-agent-profiles.json`, the
  profile contract in `.openspec-kit/standards/review-and-response.md`, and the
  role-owned fresh-reader rules in `.openspec-kit/standards/documentation.md`.
- **Consumers:** Roadmap Develop, Plan Review, Change Review, Change Execute,
  Manage Documentation, planning/exploration guidance, and documentation-
  management owner guidance.
- **Proof:** schema and known-profile validation; Codex default, escalation,
  fallback, and requested-versus-actual record cases; unknown-profile and
  malformed-mapping failures; plus an illustrative Pi Agent-shaped mapping
  that validates against the schema but is not installed or enabled.
- **Boundary:** this is a declarative selection interface, not a general
  subagent framework, runtime broker, or non-Codex adapter.

### Scope element: Plan Review and adversarial Explore

- **Audience and need:** agents and owners need to predict mode, rigor,
  independence, alternative exploration, correction authority, and stops for
  every complete-plan mutation or eligible human request, and need a usable
  preview of planned evidence and acceptance gates.
- **Documents:** `.agents/skills/plan-review/SKILL.md` and
  `.openspec-kit/standards/planning-and-exploration.md`.
- **Proof:** all four rigor tiers, fresh and bounded modes, read-only Explore,
  manual invocation without mutation authority, no authoring-context access,
  no artifact/mutation routes, and acceptance-preview checks.

### Scope element: Change Review and Verify composition

- **Audience and need:** reviewers and owners need to trace verification,
  review-workflow findings, human input, manual invocation, impact assessment,
  roadmap/change/delivery alignment, coordinated multi-surface correction
  routes, Automated Evidence resolution, and Human Acceptance.
- **Document:** `.agents/skills/change-review/SKILL.md`.
- **Proof:** first and later delivery routes, two stages, implementation-only
  and plan-changing correction, aligned and drifted roadmap-driven results,
  coordinated roadmap-plus-plan correction, renewed episodes, manual review
  without mutation authority, Automated Evidence verification, guided Human
  Acceptance, and acceptance blocking.

### Scope element: Mutation return contracts

- **Audience and need:** Update and Execute need an exact, non-certifying
  interface back to review.
- **Documents:** `.agents/skills/change-update/SKILL.md` and
  `.agents/skills/change-execute/SKILL.md`.
- **Proof:** checkpoint, changed/affected surfaces, invalidated/preserved
  claims, limitations, episode identity, and automatic handoff checks.

### Scope element: First-plan and roadmap review ownership

- **Audience and need:** authors need clear terminal and review boundaries.
- **Documents:** `.agents/skills/change-initiate/SKILL.md` and
  `.agents/skills/roadmap-develop/SKILL.md`, plus the project-owned roadmap
  review record and links from the roadmap and support brief.
- **Proof:** mandatory fresh first review, bounded later review, no separate
  roadmap-review skill, no recursive reviewer, owner-approved writes, and
  operational findings kept out of the human-oriented strategy brief.

### Scope element: Owner orientation

- **Audience and need:** owners need a concise mental model of review mode,
  rigor, stages, source, authority, and correction.
- **Document:** `.openspec-kit/README.md`.
- **Proof:** context-isolated fresh-reader observation and link checks.

### Scope element: Canonical standards inventory

- **Audience and need:** maintainers need the factual accepted-standards list
  to match the distributed payload.
- **Document:** only the `Standards model` count and inventory in
  `roadmaps/openspec-governance-kit-v1-brief.md`.
- **Proof:** exact-passage diff, filename, distribution, and link checks.
- **Boundary:** roadmap outcome, sequence, status, proof architecture, and the
  maintained flowchart are already revised target artifacts and are not
  execution writes.

## Implementation Write Set and Evidence Dependencies

### Planned implementation writes

- `.openspec-kit/GOVERNANCE.md`;
- `.openspec-kit/standards/review-and-response.md`;
- `.openspec-kit/config/isolated-agent-profiles.json`;
- `.openspec-kit/standards/planning-and-exploration.md`;
- `.openspec-kit/standards/operations-and-handoffs.md`;
- `.openspec-kit/standards/documentation.md`;
- deletion of `.openspec-kit/standards/feedback-and-corrections.md` after
  migration;
- `.openspec-kit/docs/documentation-management.md`;
- `.agents/skills/roadmap-develop/SKILL.md`;
- `.agents/skills/change-initiate/SKILL.md`;
- `.agents/skills/plan-review/SKILL.md`;
- `.agents/skills/change-update/SKILL.md`;
- `.agents/skills/change-execute/SKILL.md`;
- `.agents/skills/change-review/SKILL.md`;
- `.agents/skills/manage-documentation/SKILL.md`;
- `.openspec-kit/README.md`;
- only the `Standards model` count and inventory in
  `roadmaps/openspec-governance-kit-v1-brief.md`;
- `openspec/changes/unify-governed-review/tasks.md`;
- `openspec/changes/unify-governed-review/evidence.md`; and
- `openspec/changes/unify-governed-review/findings.md` only when Change Review
  produces a material finding.

No accepted specification, roadmap outcome/sequence/status, maintained
flowchart, generated `.codex/skills/`, pending-plan artifact, archive, external
repository, or managed root block is an execution write.

### Evidence dependencies

- roadmap checkpoint `4b5ce79c0a006dda95849de1b92444af26204408` and its
  recorded isolated strategic review;
- roadmap proof-correction checkpoint
  `f7bcabdcdc2a211bb062942811c0fc6982e928c4` and its recorded
  delivery-side bootstrap;
- this corrected plan's required fresh independent Plan Review checkpoint;
- accepted `roadmap-development`, `governed-work`, `plan-review`,
  `change-initiation`, `change-update`, `change-execution`, and
  `change-review`, and `documentation-management` specifications;
- accepted intake completion `5c4ab5d80c5cf8d6c85d76d99c9fb812d23b233b`;
- current upstream OpenSpec Explore, Update, Apply, Verify, and validation
  behavior;
- current pending installation and exploration overlap state;
- execution and later Change Review checkpoints;
- primary real source-repository route evidence; and
- Mermaid, link, UTF-8, distribution, scope, and diff validation.

## Risks / Trade-offs

- **Automatic review creates ceremony** -> keep all first reviews mandatory
  but calibrate Plan Review rigor and packet size proportionally; keep later
  review bounded when the impact is reliable.
- **Bounded review becomes ceremonial** -> require an exact correction
  identity and directly affected context rather than a diff glance.
- **Bounded review silently becomes full review** -> renew independence when
  the result is widespread, substantively recreated, or cannot be bounded.
- **Independent review recurses** -> only a governing workflow may close an
  episode and freeze one new result; findings never launch review contexts.
- **Automatic correction exceeds authority** -> require Stage 2 to prove exact
  scope, protected-meaning preservation, effects, risk, and inherited
  authority before routing mutation.
- **Roadmap and change corrections diverge** -> require one bidirectional
  alignment assessment and recommended end state, route strategic correction
  through Roadmap Develop before dependent Change Update, and block execution
  until both stable surfaces agree.
- **Manual review is mistaken for correction approval** -> state that the
  request authorizes review-owned findings, recommendations, and records only;
  require separate exact mutation authority.
- **Stage 2 becomes a shallow verdict step** -> migrate the complete impact-
  assessment sequence, governing recommendation, correction classification,
  affected-surface output, and authority determination into the canonical
  standard.
- **Human and AI input are collapsed** -> preserve source, evidentiary weight,
  and authority even though the disposition method is shared.
- **Adversarial Explore becomes a planner** -> enforce read-only probe output,
  frozen packet input, no authoring conversation, no artifacts, and no
  implementation.
- **Mutation workflows certify themselves** -> require every correction
  identity to return to the review owner.
- **Universal isolation cannot run** -> use an exact manual fresh-task packet
  or an explicit recorded override; never mislabel same-context review.
- **Pending plans inherit stale review assumptions** -> requalify installation
  and exploration after this result instead of editing them now.
- **Distributed rules diverge** -> give the new standard one canonical owner
  and link consumers instead of copying procedures.
- **Harness mappings become workflow semantics** -> workflows select stable
  semantic profiles; only the central configuration maps profiles to model
  and reasoning selectors.
- **Requested selectors are unavailable or silently substituted** -> define
  deterministic fallback, record requested and actual configuration when
  known, and disclose limitations rather than claiming the requested profile
  ran.
- **A future-harness extension becomes a generic worker framework** -> bound
  the schema to the isolated lifecycle-review-owner and fresh-reader roles,
  validate one illustrative extension shape, and deliver only the Codex
  mapping.
- **Reader cost optimization weakens high-consequence documentation checks** ->
  keep the lowest-cost-suitable default but require escalation for complex
  routing, permission, safety, and relationship passages.
- **Plan Review preview is mistaken for acceptance** -> summarize planned
  obligations and invite feedback, but reserve evidence results, human
  acceptance status, and satisfaction decisions for Change Review after
  delivery.

## Migration Plan

1. Verify the accepted intake dependency, roadmap checkpoint, corrected plan
   review checkpoint, pending-plan state, and exact execution scope.
2. Add the shared review-and-response standard and move complete shared rules
   before deleting the prior feedback-and-corrections standard.
3. Add the isolated-agent profile configuration and update Governance,
   operations, planning/exploration, and documentation links and boundaries.
4. Rewrite Plan Review and Change Review around automatic and human-triggered
   entry, mode selection, Stage 2 impact assessment and recommendation,
   authority, acceptance responsibility, and convergence.
5. Update Initiate, Update, Execute, and Roadmap Develop handoffs and return
   identities.
6. Reconcile Manage Documentation, documentation owner guidance, owner
   orientation, and the exact standards inventory.
7. Exercise profile validation and fallback, the automated evidence,
   fresh-reader check, strict validation,
   exact scope, and source checkpoint.
8. Under the currently installed Execute contract, checkpoint and stop; the
   owner then separately invokes fresh Change Review for this bootstrap
   delivery. After acceptance and completion, requalify
   `add-toolkit-installation` and `strengthen-project-exploration` under the
   new contracts before either executes. Installation supplies the first
   genuine automatic execution-to-review transition.

Rollback uses the pre-execution Git checkpoint and restores the old standard
and consumers together. A partial state containing both operational owners is
not releasable.

## Open Questions

No owner decision remains in this plan. Execution qualification must verify
that the fresh Plan Review checkpoint is current and that upstream Explore and
Verify composition still support the specified role-scoped write, reviewed-
meaning, and evidence boundaries. It must also verify the named Codex model and reasoning selectors
against the host surface before writing the delivered mapping; an unavailable
selector uses the planned truthful fallback, while a materially different
default mapping returns to Change Update. Any drift that changes these
assumptions returns to Change Update.

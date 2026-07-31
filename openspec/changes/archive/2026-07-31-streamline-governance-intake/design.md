## Context

The accepted kit already has proportional authority, lifecycle phases,
correction routing, independent plan review, explicit checkpoints, and durable
evidence. Those protections are sound, but their entry and response rules are
spread across root instructions, Governance, shared standards, the kit README,
and eight operational skills. A related owner turn can therefore look as if it
must restart routing, and the current "intent change" language can miss a
consequential mechanism or architecture change that keeps the high-level
outcome constant.

Roadmap item 6 supplies the architecture and authority for this plan. Its safe
intermediate boundary matters:

- this change owns intake, persistent-frame semantics, approved-plan
  materiality, impact reconciliation, coarse wrapper prequalification,
  direct-mutation limits, the footer's lifecycle position, and the common
  operational-instruction structure;
- the current independent-review method remains in
  `.openspec-kit/standards/planning-and-exploration.md`;
- current Plan Review and Change Review finding disposition ownership remains
  unchanged;
- the successor `unify-governed-review` change owns initial versus bounded
  review modes, review-owner parity, correction-review loops, and any future
  consolidated review-and-response standard.

The two complete pending plans are evidence dependencies, not writable
surfaces. `add-toolkit-installation` and `strengthen-project-exploration` both
plan edits to Governance, managed instructions, and lifecycle skills. They
remain unexecuted and must later be requalified or sequenced against this
accepted baseline.

The accepted distribution specification is also stale: it names seven
delivered skills and omits the already-present `plan-review`. This change
corrects that accepted-contract delta to the current eight-skill baseline so
later pending plans can be requalified against an honest inventory.

## Goals / Non-Goals

**Goals:**

- Give every coherent work thread one visible, reconstructable governed frame.
- Let already-qualified governed work and its exact next lifecycle action reuse
  that frame until a material requalification trigger occurs.
- Make Question, Feedback, and Direction the complete owner-input model.
- Protect all settled consequential plan meaning, not only the high-level
  outcome or intent.
- Use one consequence and affected-surface analysis before deciding authority
  or routing for Feedback and Direction.
- Keep Governance responsible for coarse lifecycle prequalification and each
  wrapper responsible for exact eligibility.
- Make every distributed operational skill readable from eligibility through
  stop in one consistent point-form order.
- Give reviewers a shared, task-based standard for determining whether an
  agent-facing normative procedure is executable from its stated evidence.
- Remove conflicting and duplicated procedure while retaining each canonical
  owner.
- Preserve a safe, validated, reversible intermediate state for the successor
  review-architecture change.

**Non-Goals:**

- Do not change independent-review mechanics, finding dispositions, review
  packet structure, reviewer selection, or review recursion rules.
- Do not add bounded correction review, a `review-and-response.md` standard,
  or another review workflow.
- Do not add hidden session state, a controller, a lifecycle database, a
  mutex, a worker framework, an isolated planner or executor, or automatic
  transitions.
- Do not execute or revise the installation or exploration pending plans.
- Do not edit generated `.codex/skills/`, accepted specifications, archived
  changes, the distribution boundary, or another roadmap item.
- Do not install, publish, push, deploy, or change an external repository.

## Decisions

### 1. Keep the frame visible and reconstructable instead of storing hidden state

The governed frame contains:

- target;
- lifecycle position or current gate;
- current phase;
- mode;
- authority;
- approved scope and evidence dependencies;
- trusted checkpoint;
- authorized sequence; and
- outstanding decisions.

The full declaration establishes or requalifies the frame before mutation.
The compact footer reports its current visible values after every response.
Durable reconstruction uses roadmap and OpenSpec artifacts, visible support
records, owner decisions, and Git checkpoints. Conversation continuity helps
preserve related work but is never the only source of truth.

Frame determination or requalification precedes coarse phase
prequalification. Current phase is one frame field and is insufficient by
itself because the same phase label can refer to a different target or
lifecycle position.

Full qualification runs when no reliable frame exists, the target or focus
changes, the expected lifecycle route no longer applies, protected plan meaning
may change, authority or consequences expand materially, or drift invalidates
the trusted checkpoint. A related turn otherwise checks only whether those
facts changed.

An expected lifecycle advance is not a new work thread. When the visible frame
names one exact next action or authorized sequence and the owner supplies any
required invocation or approval, the next skill inherits the reliable target,
mode, protected plan meaning, authority evidence, evidence dependencies, and
starting checkpoint. Its exact eligibility and authority gate verifies the
advance, updates the lifecycle position and phase in the declaration, and
stops if inherited facts no longer hold. This is controlled frame advancement,
not automatic transition or authority from a footer.

This is simpler and safer than a session file or controller: it keeps the
state observable, uses existing durable records, and introduces no competing
lifecycle owner.

### 2. Classify owner input before deciding authority

All owner input is interpreted as:

- **Question:** explanation, inspection, analysis, or status. It is read-only
  unless the same input also contains clear Direction.
- **Feedback:** an observation, concern, suggestion, possible defect, or
  alternative. It requests assessment and grants no mutation authority.
- **Direction:** a desired result, chosen option, correction, approval, or
  action. It may authorize mutation only after qualification, materiality,
  scope, consequence, and safety checks.

Approval, Decision, Phase request, Correction, and Sequence are Direction
subtypes. These labels explain context; they do not create exceptions to the
authority rules.

The alternative was to retain separate first-class Approval, Decision,
Correction, and Sequence input classes. That makes owners remember internal
workflow vocabulary and obscures the shared rule: each states a desired action
or resolution and still requires qualification.

### 3. Make coarse prequalification a projection of the confirmed frame

Frame determination or requalification first confirms the exact target,
lifecycle position or gate, current phase, mode, apparent authority, and
trusted checkpoint.

For a Phase request, Governance compares the requested wrapper only with those
confirmed frame fields. It does not resolve them again and does not inspect
exact artifact or prerequisite facts. The projection has two outcomes:

- when the reliable frame clearly establishes incompatibility, reject or
  redirect the request before wrapper invocation; and
- otherwise, invoke the requested wrapper as a candidate for exact
  qualification.

If the frame is stale, unreliable, or insufficient, Governance requalifies it
before coarse prequalification rather than treating missing frame facts as an
eligibility result.

The wrapper then checks exact OpenSpec status, artifacts, checkpoint,
prerequisites, allowed paths, evidence dependencies, overlap, safety, and
approval. Only the wrapper determines exact eligibility. Candidate status is
not phase entry and not mutation authority.

This removes discovery overlap while preserving specialized checks and
avoiding obviously incompatible wrapper invocation. Moving exact artifact
logic into Governance was rejected because it would duplicate the wrappers
and make the front door version-sensitive.

### 4. Protect settled consequential meaning and preserve deliberate discretion

Protected approved-plan meaning includes the settled outcome, audience,
requirements, behavior, architecture, ownership, interfaces, state and data
flow, tools and packages, mechanisms, dependencies, sequence, security,
permissions, privacy, migration, failure and recovery, rollback, operations,
documentation ownership, proof and acceptance, constraints, assumptions,
rationale, non-goals, and rejected alternatives.

A choice is material when it changes a settled element and can materially
affect one of those consequences. A low-level choice deliberately left open
remains execution discretion when credible alternatives are materially
equivalent.

Corrections use three classes:

- **Within-plan correction:** aligns expression or delivery with unchanged
  approved meaning and introduces no new material consequence.
- **Material plan change:** alters a settled consequential element and needs a
  complete impact reconciliation, coherent Change Update, and normally owner
  approval of the reconciled result before mutation.
- **Strategic or independent change:** changes roadmap strategy or item
  boundaries, or creates another outcome, and routes to Roadmap Develop or a
  separate change.

The existing intended-result test remains a useful consequence, but it is not
the materiality boundary. For example, replacing a custom mechanism with a
package can preserve the intended result while changing dependency ownership,
permissions, compatibility, failure, recovery, and proof.

### 5. Use one impact reconciliation for Feedback and Direction

The shared method:

1. State the concern, requested change, or alternative.
2. Identify affected approved decisions.
3. Recover relevant evidence, rationale, assumptions, constraints, and
   rejected paths.
4. Inspect current implementation and current primary evidence only where it
   can change the answer.
5. Trace requirements, behavior, architecture, implementation,
   documentation, dependencies, operations, security, migration, failure,
   recovery, rollback, validation, evidence, acceptance, roadmap, and active
   work effects.
6. Classify no change, within-plan correction, material plan change, strategic
   change, or independent outcome.
7. Form one recommendation and exact lifecycle route.
8. Determine what current authority permits and what owner decision remains.
9. Produce the exact affected-surface set for validation and any later review.

Feedback stops after assessment and recommendation. Direction supplies direct
mutation authority only when the result is clear, the consequences are already
qualified, and current authority covers them. Material Direction normally
returns for approval after reconciliation. It may continue without a second
approval only when the original Direction authorized the exact material result
and complete sequence and reconciliation exposes no new choice, risk, effect,
or scope.

The method remains in
`.openspec-kit/standards/feedback-and-corrections.md` for this intermediate
change. Creating or renaming a combined review-and-response owner is reserved
for the successor.

### 6. Limit direct mutation to a qualified within-plan correction

Direct mutation requires all of the following:

- the requested result is clear;
- it is a within-plan correction;
- it adds no material consequence;
- the current qualified phase owns the affected surface;
- current approval covers the exact path and effect; and
- ordinary safety and overlap checks pass.

If any condition fails, the action performs only read-only reconciliation and
returns or routes through the applicable owner. This prevents clear Direction
from being mistaken for authority to rewrite an unreconciled plan.

### 7. Give every operational skill the same nine-part shape

Each distributed operational skill will use these exact practical sections:

1. **Eligibility**
2. **Required inputs**
3. **Authority gate**
4. **Procedure**
5. **Permitted writes**
6. **Review and correction gate**
7. **Validation and evidence**
8. **Checkpoint**
9. **Stop and next action**

Within a gate, concise bullets identify:

- entry condition;
- passing route;
- correction, requalification, or owner-return route;
- mutations allowed while resolving the gate; and
- exact stop.

The structure changes presentation and removes duplicate procedure; it does
not make every skill perform the same work. `manage-documentation` retains its
assessment-first approval boundary, `plan-review` remains supporting and
read-only, lifecycle skills retain their phases, and Roadmap Develop retains
strategy ownership.

Generated upstream skills remain unchanged. Each Governance Kit wrapper names
the upstream mechanism it composes and keeps only the governance-specific
delta. A repository check will verify all eight distributed skills use the
common section order.

### 8. Assign every shared rule one operational owner

The implementation replaces these current duplicates:

- Root managed instructions retain only the always-loaded decision ladder,
  state-declaration trigger, plain-language reminder, and footer trigger.
  Governance owns full intake and frame semantics.
- Governance owns input classes, Direction subtypes, authority, frame
  determination or requalification, frame-based coarse phase
  prequalification, persistent-frame fields and triggers, the material-change
  trigger, state declaration, footer, canonical stops, safety, and links to
  shared methods.
- The feedback and correction standard owns impact-reconciliation steps,
  correction classes and routes, affected-surface analysis, and the
  human-judgment test. Skills retain only phase-specific consequences.
- The operations standard owns overlap, explicit-path checkpoints, durable
  record locations, and detailed handoff procedure. Skills name only their
  exact paths, evidence dependencies, lifecycle prefix, and result.
- The architecture standard owns upstream-composition and non-duplication
  rules. Skills name only the upstream workflow and local delta they use.
- The documentation standard and map own shared documentation assessment,
  placement, and fresh-reader rules. Skills retain only phase-specific
  documentation actions.
- The planning and exploration standard remains the complete current owner of
  independent plan-review mechanics. This change links to it and does not move
  its procedure.
- The kit README gives owner orientation and the five primary actions.
  Operational contracts remain in Governance, standards, and skills.

Repository searches will identify and remove obsolete definitions of input
classes, intent-only materiality, repeated state selection, full footer
schemas, impact steps, overlap procedure, checkpoint procedure, and review
mechanics outside their owner. Local triggers, values, or consequences may
repeat where readers need them.

### 9. Add lifecycle position to the declaration and footer without granting authority

The canonical state declaration and final footer gain
`Lifecycle position / gate`. Examples include incomplete initial plan,
complete pre-execution plan, active execution, completed execution awaiting
review, and accepted delivery awaiting completion.

The full declaration retains `Approved scope`; the footer omits it. Both are
point-form. The footer continues to include phase, approval evidence, mode,
selected target, checkpoint, next recommended action, and the reason control
returned. It reports the frame only: it cannot activate a phase, qualify a
wrapper, approve the next action, or authorize mutation.

### 10. Preserve the current review baseline

The implementation may reorganize review-related skills into the common
section order and replace intake or materiality duplicates with links. It must
not change:

- autonomous independent-review classification;
- reviewer isolation or packet mechanics;
- finding categories or verdicts;
- governing disposition ownership;
- direct Plan Review routing;
- Change Review scope or acceptance ownership;
- the one-round rule; or
- Initiation's internal independent-review requirement.

Any implementation discovery that requires one of those changes is outside
this item and returns to Roadmap Develop or the successor change.

### 11. Review normative procedures by executing their decisions

The documentation standard will own a generic rubric for agent-facing
normative procedures. When a procedure depends on a named state, frame,
classification, or record, it defines every decision-relevant field, its
meaning, normal authoritative source, source precedence when relevant, the
method for reconstruction or requalification, and the handling of a missing,
conflicting, or stale value.

A routing, permission, or stop decision states the input, criterion, possible
outcomes, next route or stop, and requalification condition. The procedure
itself retains its domain-specific fields and rules; the documentation
standard does not copy the governed-frame schema or create a fixed template,
table, diagram, or state machine.

The fresh-reader check will test use as well as comprehension. For a procedure
whose purpose includes compatibility routing, the restricted reader packet
includes one representative compatible request and one incompatible request.
The reader must reconstruct the necessary decision state and report the route
or stop using only the supplied procedure and directly necessary sources.

This strengthens the proof method for the Governance and operational
procedures already owned by this change. It does not change review mechanics,
create another reviewer, or make the documentation standard a lifecycle
router.

### 12. Keep the full contract canonical but reuse a reliable frame

The managed `AGENTS.md` block is the only automatically discovered
project-level kit instruction. It will become a self-contained governance
kernel capped at 450 words. The kernel retains the universal frame-preservation
rule, Question/Feedback/Direction distinction, prompt-driven boundary,
high-level lifecycle routes, mutation declaration trigger, safety and stop
limits, and footer obligation.

The kernel can handle these cases without reloading the complete Governance
contract while the complete visible frame remains reliable:

- an ordinary related Question, inspection, Feedback, comment, or proposed
  Direction that remains read-only;
- resumption after that related read-only exchange;
- an already-authorized remaining mutation inside the active phase's protected
  plan, scope, risk, consequences, and evidence dependencies;
- an exact previously qualified owner decision whose options and effects are
  already recorded; and
- a separately invoked exact next lifecycle action named by the current gate
  or authorized sequence.

The next lifecycle skill still runs its exact artifact, prerequisite,
checkpoint, overlap, safety, evidence, approval, declaration, and stop checks.
It updates the lifecycle position only after those checks pass. Neither the
kernel nor the prior footer invokes the skill, authorizes mutation, or skips a
retained review, acceptance, completion, or owner-decision gate.

The kernel requires the complete Governance contract before:

- reconstructing or requalifying a frame;
- acting when a frame field is missing, stale, conflicting, or invalidated by
  drift;
- reconciling possible protected-plan change;
- expanding target, lifecycle route, authority, scope, risk, consequences,
  evidence dependencies, permissions, or external or destructive effects;
- entering a lifecycle route that is not the exact recorded next action or
  would bypass a retained gate;
- applying an owner override; or
- another consequential authority, stop, or handoff decision whose full rule
  and qualified result are not already present in the frame.

Every operational skill reads root `AGENTS.md`. Its Required inputs read full
Governance only when the kernel's loading test requires it; otherwise the skill
inherits the verified frame and reads its task-specific artifacts, standards,
and evidence before exact qualification. If those inputs contradict the
inherited frame, the skill stops and loads Governance for requalification.

`.openspec-kit/GOVERNANCE.md` remains the canonical complete procedure and
keeps its current ownership. Delivery performs a bounded concision audit over
its frame-discovery transitions, prequalification explanation, authority
wording, repeated lifecycle cautions, and action links. It records size before
and after but accepts a rewrite only when requirement trace, paired routing
scenarios, and link validation show no functional value was removed.

Keeping the full procedure in Governance was chosen over creating another
standard or procedure file. It preserves every current skill and handoff link,
avoids another policy owner, and solves the context problem at the actual
loading boundary. Merely shortening Governance without changing its
unconditional loading trigger was rejected because a modest safe reduction
would not materially reduce routine context cost.

### 13. Route documentation-governance corrections through the current lifecycle owner

Manage Documentation remains a supporting, phase-free, assessment-first
workflow. It may implement only an exactly approved prompt-driven
documentation-only batch that preserves behavior and governed decisions. When
an assessed correction changes behavior, workflow, permission, architecture,
an accepted decision, lifecycle records, or distributable kit governance, the
skill identifies but does not invoke the current lifecycle owner:

- Change Initiate when no complete plan exists;
- Change Update when an existing complete plan needs correction; or
- the already active lifecycle workflow when work is underway.

This is lifecycle-aware routing, not a general Change Update implementation
path and not authority for Manage Documentation to create, update, execute, or
review a change. The accepted documentation-management contract, skill,
installed-user README, and documentation-management guide must describe the
same distinction. Always sending governed documentation work to Change
Initiate was rejected because it bypasses the existing complete-plan owner and
can create competing planning state.

## Documentation Plan

### Scope element: Universal governance intake and visible frame

- **Audience and lasting need:** Owners need to predict how related input is
  handled; agents need one authoritative intake, authority, transition, and
  footer contract.
- **Document and location:** `.openspec-kit/GOVERNANCE.md`.
- **Action:** UPDATE the state-selection front door into the persistent-frame,
  three-input, frame-determination then coarse-prequalification, authority,
  and lifecycle-position contract, then apply a bounded concision pass that
  preserves every requirement, decision input, outcome, authority boundary,
  schema, link, and established anchor.
- **References to update:** managed instructions, kit README, all eight
  operational skills, operations handoff guidance, and affected local links.
- **Proof:** scenario exercise, terminology and duplicate-owner search, link
  validation, before-and-after size and requirement trace, fresh-reader check,
  and independent review.

### Scope element: Impact reconciliation and protected plan meaning

- **Audience and lasting need:** Agents assessing Feedback or Direction need
  one complete method and exact materiality boundary before mutation.
- **Document and location:**
  `.openspec-kit/standards/feedback-and-corrections.md`.
- **Action:** UPDATE the intent-only assessment into protected-plan
  materiality, three correction classes, affected-surface reconciliation,
  authority consequences, and phase routes while preserving current review
  ownership.
- **References to update:** Governance and phase-specific consumers in Change
  Initiate, Update, Execute, and Review.
- **Proof:** representative mechanism-change and within-plan scenarios,
  canonical-owner search, fresh-reader check, and independent review.

### Scope element: Managed agent entry point

- **Audience and lasting need:** Agents entering any repository with the kit
  need the shortest safe routing ladder before they choose a workflow.
- **Document and location:** `.openspec-kit/templates/agents-block.md` and the
  synchronized managed block in root `AGENTS.md`.
- **Action:** UPDATE both copies together with concise point-form intake,
  frame preservation, direct handling for related read-only input,
  already-authorized in-phase work, and an exact separately invoked next
  lifecycle action; explicit full-Governance requalification triggers;
  declaration, plain-language, safety, stop, and footer rules. Keep the
  managed block at or below 450 words.
- **References to update:** `.openspec-kit/README.md` only if its description
  of the managed block changes.
- **Proof:** exact managed-block synchronization, size and duplication check,
  kernel-only ordinary and consequential routing cases, fresh-reader check,
  and link validation.

### Scope element: Owner lifecycle orientation

- **Audience and lasting need:** Project owners need to understand the
  persistent frame, five primary actions, supporting Plan Review and Change
  Update, and the decisions retained by the owner.
- **Document and location:** `.openspec-kit/README.md`.
- **Action:** UPDATE the concise owner orientation without turning it into a
  second operational contract.
- **References to update:** existing links to Governance, standards, and
  skills.
- **Proof:** owner-oriented fresh-reader check, link validation, and
  duplication inspection.

### Scope element: Documentation-governance lifecycle routing

- **Audience and lasting need:** Owners using the documentation entry points
  need one accurate route for substantive documentation or kit-governance
  corrections; agents need to preserve the current lifecycle owner without
  treating Manage Documentation as a lifecycle router.
- **Document and location:** `.openspec-kit/README.md` and
  `.openspec-kit/docs/documentation-management.md`.
- **Action:** UPDATE Change-Initiate-only wording so both guides distinguish
  prompt-driven documentation-only work, Change Initiate before a complete
  plan, Change Update for an existing complete-plan correction, and the active
  lifecycle owner when work is underway.
- **References to update:** Keep
  `.agents/skills/manage-documentation/SKILL.md`, Governance, and the
  `documentation-management` delta aligned; no other owner guide copies the
  route.
- **Proof:** paired no-plan and complete-plan route assertions, the
  documentation three-lens and fresh-reader checks, repository-local link
  validation, strict OpenSpec validation, scope inspection, and bounded review.

### Scope element: Operational procedures

- **Audience and lasting need:** Agents invoking the kit need every operational
  action to expose its eligibility, authority, procedure, writes, gates,
  evidence, checkpoint, and stop in the same scannable order.
- **Document and location:** all eight distributed
  `.agents/skills/*/SKILL.md` files named in the proposal.
- **Action:** UPDATE structure and replace duplicated shared procedure with
  local triggers, values, consequences, and links. Make each Required inputs
  section load Governance conditionally from the managed-kernel test while
  preserving task-specific evidence and exact qualification. Preserve phase-
  specific behavior and each skill's current owner.
- **References to update:** kit README action summaries and skill links only
  where rewritten terminology changes them.
- **Proof:** structural section-order assertions, gate completeness review,
  canonical-owner search, scenario exercise, fresh-reader check, and
  independent review.

### Scope element: Executable agent-procedure standard

- **Audience and lasting need:** Agents authoring and reviewing normative
  procedures need a shared test for whether a fresh agent can reconstruct
  decision state and follow routing rules without hidden context.
- **Document and location:** `.openspec-kit/standards/documentation.md`.
- **Action:** UPDATE clear-writing and fresh-reader guidance with the bounded
  field-provenance, ordered-decision, and representative task-execution rules
  in Decision 11.
- **References to update:** Inspect Governance, `manage-documentation`, all
  eight operational skills, and the documentation-management guide as direct
  consumers; leave them unchanged unless an existing promise becomes
  inaccurate.
- **Proof:** focused rule assertions, one context-isolated compatible and
  incompatible request dry run, direct-consumer and canonical-owner
  inspection, link validation, and strict OpenSpec validation.

### Scope element: Handoff reporting

- **Audience and lasting need:** Agents reconstructing or receiving a handoff
  need the lifecycle position or gate alongside the existing checkpoint and
  next action.
- **Document and location:**
  `.openspec-kit/standards/operations-and-handoffs.md`.
- **Action:** UPDATE only the handoff's local lifecycle-position consequence
  and keep the footer schema in Governance.
- **References to update:** no copied footer schema; skills link to Governance
  and the operations procedure.
- **Proof:** owner search, handoff scenario check, fresh-reader check, and link
  validation.

### Scope element: Roadmap strategy, brief, and flowchart

- **Audience and lasting need:** Maintainers need the already-approved
  strategy and visual model as planning evidence.
- **Document and location:** the V1 roadmap, brief, and Markdown flowchart.
- **Action:** NONE beyond the mechanical item-status and next-action changes
  owned by this Initiation and later Completion. The roadmap revision already
  states the target architecture; copying its rationale into implementation
  documents would create another owner.
- **References to update:** item 6 status and the roadmap's next-action pointer
  only.
- **Proof:** roadmap trace and link inspection.

### Scope element: Source-repository maintenance documentation

- **Audience and lasting need:** Source maintainers already receive the
  required orientation through root `README.md` and `docs/README.md`.
- **Document and location:** root `README.md` and `docs/`.
- **Action:** NONE because this change alters the distributed kit's
  operational contract, not the source repository's maintenance model.
- **References to update:** none unless execution finds a directly stale link,
  which would require plan reconciliation before edit.
- **Proof:** focused terminology and inbound-link search.

## Implementation Write Set and Evidence Dependencies

The exact planned ordinary execution write set is:

- `.openspec-kit/GOVERNANCE.md`;
- `.openspec-kit/README.md`;
- `.openspec-kit/docs/documentation-management.md`;
- `.openspec-kit/standards/documentation.md`;
- `.openspec-kit/standards/feedback-and-corrections.md`;
- `.openspec-kit/standards/operations-and-handoffs.md`;
- `.openspec-kit/templates/agents-block.md`;
- root `AGENTS.md`, limited to the managed block;
- `.agents/skills/change-complete/SKILL.md`;
- `.agents/skills/change-execute/SKILL.md`;
- `.agents/skills/change-initiate/SKILL.md`;
- `.agents/skills/change-review/SKILL.md`;
- `.agents/skills/change-update/SKILL.md`;
- `.agents/skills/manage-documentation/SKILL.md`;
- `.agents/skills/plan-review/SKILL.md`;
- `.agents/skills/roadmap-develop/SKILL.md`;
- `openspec/changes/streamline-governance-intake/tasks.md`;
- `openspec/changes/streamline-governance-intake/evidence.md`; and
- `openspec/changes/streamline-governance-intake/findings.md` only when a
  material execution-time item warrants that optional record.

The proposal, design, delta specifications, and `.openspec.yaml` are planning
artifacts and MAY change only through a separately qualified embedded Change
Update. `plan-review.md` is owned by the pre-execution planning-review gate and
is not an execution write. The roadmap status and next-action pointer are
owned by Initiation and later Completion, not ordinary execution.

Minimum evidence dependencies are:

- the five accepted specifications modified by the original plan, including
  `openspec/specs/distribution-boundary/spec.md`, plus the accepted
  `openspec/specs/documentation-management/spec.md` as the current
  documentation-quality baseline;
- `.openspec-kit/standards/planning-and-exploration.md`,
  `change-boundaries.md`, `architecture-and-design.md`,
  `documentation.md`, `documentation-map.md`, and
  `testing-and-evidence.md`;
- `.openspec-kit/distribution.txt`;
- root `README.md` and `docs/README.md`;
- the V1 roadmap, brief, and flowchart;
- the two older pending plans whose future write sets overlap this result;
- generated upstream OpenSpec skill instructions as composition evidence; and
- the starting branch, checkpoint, staged set, and remaining worktree state.

An execution-time fact that requires another implementation path is a plan
correction, not silent scope expansion.

## Risks / Trade-offs

- **Persistent frame becomes stale or hidden** → Keep it visible in the full
  declaration and compact footer, reconstruct it from durable records, and
  require explicit requalification triggers.
- **Simplification creates another routing layer** → Replace duplicate rules,
  keep only one canonical owner per procedure, and validate repository-wide
  terminology and local consumers.
- **Materiality captures routine implementation detail** → Protect only
  settled consequential decisions and explicitly preserve materially
  equivalent discretion left open by the plan.
- **Direction bypasses plan reconciliation** → Apply the same impact method to
  possible material Direction and Feedback before deciding authority.
- **Governance duplicates wrapper checks** → Confirm the governed frame once,
  make coarse prequalification a pure mapping over that frame, and keep exact
  artifacts, prerequisites, and path checks in wrappers.
- **A uniform skill structure obscures distinct workflows** → Standardize only
  section order and gate visibility; preserve every phase's target, writes,
  proof, and stop.
- **Review architecture leaks into the intake change** → Preserve the current
  review standard and ownership; route any review-mode or disposition change
  to the successor item.
- **Pending plans execute against stale assumptions** → Keep them unmodified
  and unexecuted, record overlap, and require later Change Update or sequencing.
- **Large instruction-only rewrite is hard to prove automatically** → Combine
  structural assertions and strict validation with a context-isolated
  fresh-reader check, independent delivery review, and two owner acceptance
  decisions.
- **Kernel reuses a stale or underqualified frame** → Enumerate every
  reliability and consequential loading condition in the managed block, make
  exact skills fall back to Governance when inherited facts conflict, and
  exercise both safe continuation and forced-requalification cases with only
  the kernel initially supplied.
- **Frame reuse becomes automatic phase transition** → Require separate owner
  invocation or recorded sequence authority, retain every exact skill gate,
  and update lifecycle position only in the next skill's declaration after its
  checks pass.
- **Compression removes functional value** → Trace every required field,
  source, trigger, route, authority condition, schema, link, and anchor before
  accepting a shorter passage; size reduction alone never passes evidence.
- **Owner guidance sends an existing plan back to Initiation** → Keep Manage
  Documentation phase-free, distinguish the no-plan and complete-plan routes
  in the accepted contract and both owner entry points, and verify both cases
  against the skill and Governance.

- **Readable prose still hides non-executable decisions:** Require
  decision-field provenance and ordered outcomes, then make the isolated
  reader actually classify representative compatible and incompatible
  requests.
- **A general writing rule becomes a rigid governance template:** Keep the
  standard generic, require only fields that affect the procedure's decisions,
  and reject mandatory diagrams, matrices, fixed field lists, or copied domain
  rules.

## Migration Plan

1. Freeze the current accepted governance and review baseline and confirm the
   two pending plans remain unexecuted.
2. Update canonical Governance and correction rules first.
3. Update the managed template and root copy, owner README, and operations
   handoff consequence.
4. Rewrite all eight operational skills against the canonical owners and
   common section order.
5. Add the executable-procedure rubric to the documentation standard and
   inspect its direct consumers without copying domain rules into the standard.
6. Remove obsolete terminology and duplicated procedures; do not retain a
   compatibility path for old prose.
7. Run scenario, structure, link, distribution, strict OpenSpec, and diff
   checks plus the task-based fresh-reader procedure.
8. Checkpoint the exact execution write set for independent Change Review.
9. After the optimization review, revise the managed block into the
   conditional-loading kernel, apply the bounded Governance concision audit,
   rerun invalidated evidence and acceptance preparation, and checkpoint the
   exact remediation set for fresh Change Review.
10. After Feedback Item 6, revise the kernel, Governance, README, and all eight
    operational skills so a reliable frame carries qualified work and its
    exact next action without another full-Governance read; rerun the
    continuation, fallback, reader, validation, and acceptance preparation
    before fresh Change Review.
11. After Review Finding 3, align the documentation-management delta and owner
    guides with the already delivered lifecycle-aware skill route, rerun the
    affected proof, and checkpoint the correction for bounded review.

Rollback is one local Git revert of the execution checkpoint before completion.
The change adds no data, runtime dependency, migration, or external state.
After completion synchronizes accepted specifications, rollback requires a new
governed correction so specifications and distributed instructions remain
coherent.

## Open Questions

None. The approved roadmap and brief resolve the architecture, ownership,
sequence, non-goals, proof model, and safe intermediate boundary. A discovery
that changes one of those decisions returns to Roadmap Develop rather than
being decided during implementation.

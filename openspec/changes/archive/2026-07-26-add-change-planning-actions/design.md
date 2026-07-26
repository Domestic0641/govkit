## Context

The repository currently distributes `roadmap-develop` plus the governance,
standards, documentation, and templates established by
`establish-governance-core`. The active roadmap makes planning the next
independently valuable layer: later changes need a consistent route from
project strategy to one apply-ready plan and a bounded correction mechanism
when new information, owner feedback, observed behavior, or a changed owner
preference requires a material planning revision.

The [proposal](proposal.md#roadmap-trace) owns this change's complete roadmap
trace. The canonical roadmap and linked support brief are not background
references to consult after drafting; they are authoritative inputs that define
the objective, item outcome, proof, dependencies, boundaries, past decisions,
future sequence, and revision triggers. Accepted specs, completed-change
evidence, active and recent changes, project guidance, the relevant repository
surface, and Git history refine that context without overriding it.

Upstream OpenSpec 1.6.0 already owns change scaffolding, artifact dependency
order, dynamic instructions, status, validation, and planning-artifact update
mechanics. Local inspection and the current official documentation establish:

- Propose is the default core workflow for creating a new change and every
  apply-required artifact in one action.
- Explore is the read-only thinking workflow for unresolved problems and
  consequential decisions.
- New, Continue, and Fast-forward are expanded workflows for explicit
  scaffolding, one-artifact progression, and generating all remaining
  artifacts.
- Update reconciles existing planning artifacts in any direction and never
  edits implementation.

The kit must add governance and roadmap judgment around these workflows, not
reimplement their deterministic mechanics or expose every upstream command as a
new primary lifecycle phase.

The dated correction history below preserves how the design evolved. The
current decisions are the numbered sections under `Decisions`; detailed
approval provenance remains canonical in [findings.md](findings.md). A later
consumer should apply the current decisions rather than treating an earlier
dated observation as current behavior.

## Approved Planning Revision

On 2026-07-25, owner review found that the initial plan:

- presented `change-update` too much like a normal user-facing phase;
- did not distinguish Propose, Explore, Continue, and Fast-forward precisely;
- assigned insufficient real-use proof to the update wrapper;
- treated `tasks.md` as the normal home for detailed findings and evidence;
- under-described the canonical roadmap, linked brief, predecessor, and future
  sequence as planning inputs; and
- compressed the explicit-path Git checkpoint below the repository's canonical
  contract.

The owner approved one coherent planning revision set covering:

- `proposal.md`: add the authoritative roadmap trace and correct capability,
  workflow, evidence, and checkpoint framing;
- `design.md`: record the researched upstream routing, secondary-wrapper
  architecture, roadmap integration, optional support-record convention, full
  checkpoint, and distinct real-use obligations;
- `specs/change-planning-actions/spec.md`: make those behaviors normative and
  scenario-backed; and
- `tasks.md`: map implementation and proof work to the revised requirements.

The `distribution-boundary` delta remains coherent and requires no revision.
The approval authorizes planning artifacts only; it does not authorize
implementation, roadmap strategy or status edits, staging, or commit.

Later owner review clarified one additional continuity rule: governance mode
describes the strategic context, while the selected wrapper describes the work
phase. Follow-up questions and analysis during an active planning wrapper
remain in that planning phase and inherit its mode, target, and authority.
Using Explore or temporarily restricting work to read-only inspection does not
create a prompt-driven phase. The owner approved this clarification across the
proposal, design, `change-planning-actions` spec, and existing tasks without
adding a new wrapper, declaration category, or state mechanism.

The owner then clarified that “same intent” is too restrictive for Update.
The wrapper may revise scope, requirements, decisions, tasks, research, and
local intent when the existing change still pursues the same ultimate outcome,
fits the same roadmap objective and item, and remains coherent under the
change-boundary standard. The same review placed operating-mode routing,
cross-workflow handoffs, durable record conventions, and Git checkpoints in
the existing `governed-work` capability rather than duplicating them in every
phase spec.

The owner-observed update exercise then clarified two related contracts.
First, the opening declaration is a phase-transition declaration: it identifies
the phase being entered, its approval evidence, operating mode, selected change
or roadmap, and approved scope. Second, every final response repeats those same
state fields as a footer and appends the canonical control-return line. The
same exercise broadened Update from an inaccuracy-only trigger to any material
planning revision required by new information, owner feedback, observed
behavior, or a changed owner preference, while retaining the outcome, roadmap,
coherence, recording, and approval gates.

A later Apply review clarified the boundary between wrapper invocation and
formal phase entry. Invocation selects a candidate workflow and authorizes
read-only target qualification. The wrapper must identify the exact eligible
target, approval state, roadmap relationship, and allowed scope before emitting
the formal declaration or beginning state-changing phase work. The same review
found substantial instruction duplication. The owner approved one canonical
ownership model: the managed block owns always-loaded triggers, governance owns
shared state and authority semantics, standards own reusable classification,
skills own procedure, human guides own orientation, specifications own
normative behavior, and project briefs own rationale.

A later standalone Update review clarified that planning authority and
execution authority are distinct but may be granted together. The owner
approved a revision that requires every exact correction proposal to declare
plan-only or plan-and-execute disposition. A combined approval authorizes the
planning-only Update subphase and the listed implementation or remediation
sequence, removing a redundant approval between them while retaining canonical
stops for new material scope, risk, failed planning validation, permissions,
or external effects. The same review requires documentation routing by
subject, audience, and owner; establishes prompt-driven as a governed fallback
rather than an escape from planning; strengthens the managed entry and final
footer triggers; and makes current wrapper entry points discoverable from
governance.

## Goals / Non-Goals

**Goals:**

- Add one primary `change-initiate` skill and one secondary corrective
  `change-update` skill under the canonical repository-scoped skill root.
- Derive roadmap-driven plans from the canonical roadmap, linked support
  material, predecessor evidence, accepted specs, and current repository state.
- Verify that each plan advances the roadmap objective, respects its past
  decisions and dependencies, and enables rather than pre-implements future
  items.
- Default clear new changes to upstream Propose while preserving deliberate
  artifact-level review when it has concrete decision value.
- Wrap upstream Update with the kit's outcome, roadmap-fit, change-boundary,
  durable-context, and consolidated-approval rules.
- Keep task execution concise while permitting proportionate change-local
  findings and evidence records.
- Require complete human-inspectable Git checkpoints that automatically commit
  only the wrapper's action-owned paths at each safe state-changing handoff
  without implying push or publication authority.
- Preserve enough durable context for a fresh session to reconstruct either
  planning action without the prior transcript.
- Keep roadmap, change, and prompt modes stable across follow-up conversation
  while the selected planning wrapper remains active.
- Make correction approval predictable and low-friction by declaring plan-only
  or plan-and-execute scope before approval.
- Route reusable kit documentation, project-specific documentation, planning
  records, and dual-audience changes to distinct canonical owners.
- Ensure every response and action has a governed state and that consequential
  prompt-driven bypasses are explicit and durable.

**Non-Goals:**

- Implement, review, complete, synchronize, or archive a change.
- Turn `change-update` into a normal user-facing phase or run it without exact
  owner approval.
- Create a phase controller, lifecycle database, lock, session file, generated
  manifest, compatibility layer, or default worktree workflow.
- Introduce a custom OpenSpec schema, helper executable, external dependency,
  or exact-prose test suite.
- Require artifact-by-artifact owner handoffs for ordinary clear changes.
- Require findings or evidence support files when concise inline records are
  sufficient.
- Use a purpose-built repository as primary proof of discovery, integration,
  usability, or approval control.
- Automatically initiate, execute, or complete another roadmap item.
- Treat review remediation as independent review evidence or permit an
  ambiguous correction approval to expand implementation scope.

## Decisions

### 1. Make the roadmap the planning authority

For a roadmap-driven target, `change-initiate` first reads the canonical
roadmap and every linked support document needed to understand the selected
item. It then inspects:

1. the objective, selected item, intended outcome, primary real-use scenario,
   human acceptance, dependencies, boundaries, and revision triggers;
2. completed predecessor changes, accepted specs, review findings, acceptance
   evidence, and lessons that constrain the new plan;
3. relevant current code, configuration, tests, documentation, issues, and Git
   history;
4. active or recent changes whose outcome, write set, decisions, proof,
   dependencies, or delivery risk may conflict; and
5. the next roadmap items that this outcome must enable without implementing
   prematurely.

The proposal records a concise trace with direct links. The planning quality
gate verifies that the artifacts advance the objective and remain coherent with
past and future context. When evidence invalidates the roadmap outcome,
sequence, boundary, or proof, initiation stops for `roadmap-develop`; it does
not silently rewrite strategy.

After formal roadmap-driven initiation entry, initiation may perform only the
mechanical roadmap linkage and status transition authorized by the roadmap
contract, such as linking the change and moving its selected eligible item from
Ready to Active. An already Active item remains Active. A recorded bootstrap
exception may permit early planning for a Proposed item without activation.
Strategic edits, item reshaping, or later-item activation remain
`roadmap-develop` or completion responsibilities.

Alternative considered: treat the roadmap as optional background and rely on a
short trace written from memory. Rejected because it would allow a locally
coherent change to drift from the objective, ignore predecessor learning, or
consume future scope.

### 2. Keep `change-update` secondary but independently invocable

Implement `.agents/skills/change-initiate/SKILL.md` as a primary user-facing
action and `.agents/skills/change-update/SKILL.md` as a secondary corrective
entry point under one `change-planning-actions` capability.

The normal lifecycle remains:

```text
roadmap-develop
    -> change-initiate
    -> change-execute
    -> change-review
    -> change-complete
```

`change-update` appears only when a material planning revision is needed:

```text
execution or review finding
    -> record exact proposed planning revisions
    -> owner approval
    -> embedded change-update
    -> return to the governing phase boundary
```

Execution or review may use the update workflow internally after approval; it
never runs merely because feedback exists. A user or agent may invoke the
standalone skill after a phase stops, when the correction is substantial, or
when a fresh session reduces anchoring. During initiation, owner feedback is
reconciled directly within `change-initiate` and does not trigger
`change-update`. Each coherent pending version is committed through the
automatic explicit-path checkpoint. Invoking `change-execute <change>`
identifies the current unchanged plan, records plan-and-execute approval and
any mechanical transition, checkpoints that decision, and continues into
Apply without a separate approval turn. A plan-only approval remains available
when explicitly requested. After either approval path, initiation is terminal
for the selected change. A later material planning revision uses
`change-update`; a read-only question does not enter either phase.

Alternative considered: expose update as a normal lifecycle step. Rejected
because most changes need no planning correction and a standing update phase
would add ceremony and invite scope expansion.

### 3. Separate uncertainty from artifact-generation cadence

`change-initiate` makes two decisions rather than treating planning as one
binary route.

First, decide whether material uncertainty remains:

- Skip Explore when the roadmap, brief, repository evidence, and owner
  decisions make intent, architecture, boundaries, and proof clear.
- Use Explore when ambiguity, multiple credible architectures,
  expensive-to-reverse security/data/API/migration decisions, unfamiliar
  external behavior, or consequential owner preferences can change the plan.

Second, choose how to generate artifacts:

- Use Propose by default for a clear new change.
- After Explore, still use Propose when exploration resolves the material
  uncertainty and the full plan can be drafted coherently.
- Use New plus Continue when an artifact itself is a useful decision
  checkpoint—for example, capability boundaries must be approved before specs,
  or a security, migration, data, public-API, or custom-schema decision must be
  reviewed before downstream artifacts.
- Use Fast-forward when a scaffold or partial plan exists and the remaining
  artifacts have become clear.

Even on the incremental path, the wrapper continues within the same authorized
initiation and hands back only for a material owner decision, not automatically
after each artifact. Every route ends with the same complete-plan review,
quality gate, automatic pending-plan checkpoint, and stop-before-Apply
boundary. The owner may continue feedback or invoke `change-execute` to approve
the unchanged plan and begin Apply.

Alternative considered: always use New and Continue for complex work. Rejected
because exploration can resolve complexity before artifact creation, and
mandatory stepwise handoffs would impose cost without improving decisions.

### 4. Wrap rather than duplicate upstream Update

The secondary wrapper uses upstream OpenSpec Update for status resolution,
existing-artifact discovery, change-versus-new heuristics, and coherent
artifact reconciliation. The wrapper adds:

- outcome, roadmap-fit, and coherent-change-boundary checks;
- reconstruction from durable repository context;
- a materiality test that avoids updates for ordinary permitted implementation
  detail;
- recording the finding and exact proposed revision set before editing;
- one consolidated owner approval for that exact set;
- authorization to apply only the listed revisions;
- support for embedded execution/review use without implementation edits;
- change-local findings and evidence placement;
- explicit-path Git checkpoint behavior; and
- the kit's handoff and stop contract.

The consolidated approval satisfies confirmation for the listed artifact edits.
Any newly discovered material edit requires another concise approval. The
wrapper must not create missing OpenSpec schema artifacts; it routes those to
the appropriate upstream continuation workflow.

Alternative considered: refer users directly to upstream Update. Rejected
because upstream artifact coherence alone does not enforce roadmap intent,
approval scope, embedded-phase boundaries, durable records, or the kit's Git
and handoff rules.

### 5. Keep tasks executable and support records proportionate

The current authoritative plan remains proposal, delta specs, design, and
tasks. `tasks.md` stays focused on executable checkboxes plus concise status or
links needed to operate the change.

When material background would clutter the task ledger, the planning or
delivery action may use plainly named files such as:

- `research.md` for substantial research findings, sources, applicability,
  limitations, alternatives, and planning implications;
- `findings.md` for material findings, exact proposed revisions, approval, and
  disposition; and
- `evidence.md` or a small `evidence/` directory for commands, observations,
  results, human-acceptance facts, relevant paths, and limitations.

These are optional change-local support records, not schema artifacts, hidden
state, transcript archives, or a requirement to create one file per event.
Their canonical location must be linked from the relevant task or handoff, and
later actions must enumerate relevant files under the change root rather than
assuming OpenSpec artifact status discovers them.

Alternative considered: require all findings and evidence in `tasks.md`.
Rejected because detailed analysis can obscure the executable ledger.
Alternative considered: require support files for every change. Rejected as
ceremonial and contrary to progressive disclosure.

### 6. Execution invocation approves the perfected pending plan

Initiation may create and reconcile the full plan under the owner's initiation
authority, including direct reconciliation of feedback while that current
session phase is unfinished. Each coherent pending version is committed at its
safe handoff. Implementation remains unauthorized until the owner invokes
`change-execute <change>` for the current complete unchanged plan or explicitly
requests plan-only approval.

The execution invocation is the ordinary plan-and-execute approval. Execution
records the decision in a visible change artifact, performs any authorized
mechanical planning transition, creates the planning checkpoint, and continues
without another routine approval. This keeps review and feedback open until the
owner chooses execution without adding a ceremonial `approved` turn. After
plan-only approval or execution entry, initiation is terminal for that change.

For a later revision, the agent records the finding and exact proposed artifact
and evidence revisions before changing the approved plan. Only that approved
revision set may be applied. Scope, requirements, decisions, tasks, research,
and local intent may change while the ultimate change outcome and roadmap fit
remain intact and the result still satisfies the coherent-change boundary. If
the roadmap objective, item, sequence, or proof must change, update stops for
`roadmap-develop`; if an independent outcome emerges, it routes to a new
change, using `roadmap-develop` first when roadmap strategy is affected.

Approval is recorded in an ordinary change artifact or proportionate
change-local findings record. No approval database, phase flag, or hidden
session state is introduced.

### 7. Reference the canonical explicit-path Git checkpoint

The `governed-work` capability owns one checkpoint contract for every wrapper,
implemented in `standards/operations-and-handoffs.md`. Planning skills
reference it rather than defining a phase-specific copy.

At action start, each wrapper:

1. resolves the Git root;
2. reports the branch and starting commit;
3. distinguishes staged, unstaged, and untracked paths;
4. names the exact action-owned write paths; and
5. stops for owner resolution when conflicts, ambiguous ownership, or
   inseparable overlapping edits make a safe checkpoint impossible.

At each safe state-changing handoff, each wrapper:

1. lists and reviews every action-owned changed path and relevant diff;
2. runs focused validation and `git diff --check`;
3. stages only its exact action-owned paths;
4. inspects staged names and the staged diff;
5. confirms unrelated pre-existing work remains unstaged;
6. creates one local checkpoint commit named for the wrapper and target; and
7. reports the commit SHA, evidence, limitations, and all remaining
   dirty paths.

Wrapper invocation supplies this narrow local commit authority. It does not
authorize unrelated paths, push, publication, deployment, destructive
recovery, or an unsafe partial-state commit. Read-only and no-op actions create
no commit.

### 8. Broaden the skill distribution root once

Change `.openspec-kit/distribution.txt` from
`.agents/skills/roadmap-develop/` to `.agents/skills/`, while retaining
`.openspec-kit/` as the second and only other entry. The source repository keeps
only distributable custom skills under `.agents/skills/`; maintenance skills
remain elsewhere.

Alternative considered: list every skill separately. Rejected because that
would discard the approved two-entry boundary and encourage inventory
machinery.

### 9. Prove each wrapper through real source-repository work

Focused inspection will cover skill structure, links, distribution entries,
required contracts, forbidden machinery, strict OpenSpec validity, and
whitespace. These checks do not prove discovery, communication quality,
approval control, roadmap fidelity, durable reconstruction, or usability.

The operational proof obligations are distinct:

- **Initiation:** the owner-approved bootstrap exception allowed
  `change-initiate` to create the real `add-change-delivery-actions` pending
  plan before archive while delivery remains Proposed. After this change is
  accepted and archived, atomically mark the planning item Done and delivery
  Active. On failure, keep delivery inactive, record the evidence, and correct
  the planning actions first.
- **Update:** invoke `change-update` only on the first genuine
  outcome-preserving planning revision discovered during execution or review of
  `add-change-delivery-actions` or another real source-repository change.
  Until then, report the wrapper as delivered but operational acceptance
  pending. This proof must complete before V1 completion and consumer
  installation.

This does not invent a correction or a synthetic repository. If no material
correction occurs, the acceptance obligation remains visibly pending rather
than being claimed from structural evidence.

### 10. Qualify the target before formal phase entry

The current request selects a candidate wrapper and authorizes the read-only
inspection needed to determine whether its target is eligible. The wrapper
does not emit the formal phase declaration or begin state-changing phase work
until it has:

1. identified the exact objective, roadmap item, new outcome, or existing
   change;
2. inspected relevant durable status and approval evidence;
3. determined whether the requested work belongs in this wrapper or must
   redirect to another workflow;
4. established the target's durable roadmap relationship or explicit
   standalone status; and
5. named the allowed write paths and resolved inseparable overlap.

For `change-initiate`, an existing approved plan redirects material revision to
`change-update`, implementation to Apply, and a question to prompt-driven
handling. A new or unfinished eligible target enters initiation only after its
roadmap relationship and scope are clear.

For `change-update`, qualification establishes one approved change, a material
outcome-preserving correction, roadmap fit, coherent execution, and the
available correction approval. A standalone invocation enters change update
after qualification. Embedded use is a subordinate workflow within the
governing execution or review phase; it inherits that phase's authority and
adds the exact correction approval rather than manufacturing a new primary
phase or delivery authority.

After qualification, mode is simple: roadmap development is roadmap-driven; a
change-targeting phase is roadmap-driven only when the selected change has a
durable link to an approved roadmap item, and is otherwise change-driven.
Without a formally entered or directly continued phase, work is prompt-driven.
An ambiguous roadmap relationship is an eligibility issue to resolve before
entry, not a reason to guess mode.

A current session phase is a formally entered phase in the conversation that
has not completed, been superseded, or been abandoned. A direct response to its
identified approval, decision, or blocker may continue it. Repository surfaces
remain evidence only and never activate a phase. Explore, questions, feedback,
and read-only analysis do not reclassify an unfinished phase they directly
concern.

### 11. Give each instruction contract one canonical owner

Instruction surfaces have distinct responsibilities:

- the managed `AGENTS.md` block owns only always-loaded routing, safety, and
  footer triggers;
- `GOVERNANCE.md` owns the exact shared state schema plus authority, modes,
  continuation, stops, safety, and footer semantics;
- the operational standard owns durable support-record, explicit-path
  checkpoint, and detailed handoff procedure;
- shared standards own reusable classification and quality rules used by
  multiple workflows;
- skills own target qualification, phase-specific values, ordered procedure,
  and phase-specific stops;
- READMEs and guides orient humans and link to operational contracts;
- OpenSpec specifications own normative requirements; and
- project roadmaps and briefs own strategy, rationale, and decisions.

The exact state schema stays in governance rather than a template. Templates
are for structures that consumers copy or instantiate; placing policy syntax
in a separate template would create another synchronization boundary. The
managed block triggers the governance footer because it must apply even when no
skill is invoked. Skills reference the shared schema and provide only their
qualified values.

When a shared instruction or field schema changes, the action records its
canonical owner and enumerates all consumers before editing. It then removes
obsolete restatements, preserves only local triggers or consequences, verifies
intentional synchronized copies such as the managed block and its template,
and searches for stale terminology. Normative specifications and operational
skills are different layers, not duplicate documents.

Alternative considered: keep the exact state block in every skill or a shared
template. Rejected because both approaches multiply synchronization and still
fail final responses without an invoked skill.

### 12. Compose correction and execution authority explicitly

Keep Update itself planning-only, but require every exact correction proposal
to declare one approval disposition:

- **Plan only:** reconcile and validate the listed planning and support
  records, then stop.
- **Plan and execute:** reconcile and validate the planning records, then
  continue without another owner approval into the retained Apply scope or an
  explicitly authorized bounded remediation/Apply transition and complete
  only the listed implementation, documentation, validation, and evidence.

Approval applies to the declared disposition. Invocation of Update inside
Apply or review never supplies execution authority by itself. When an Apply is
unfinished, the proposal states whether the implementation delta is already
within its retained authority or whether combined approval amends that exact
scope.

Recommend the combined path when the affected surfaces, implementation
consequence, validation, and remaining risks are known and bounded. Recommend
plan-only when ambiguity, architecture choice, material risk or scope
expansion, owner inspection, destructive or external effects, or an unbounded
consequence makes immediate execution approval premature. After combined
approval, do not stop merely because planning artifacts have been reconciled.
Stop only when a canonical condition arises or newly discovered material work
falls outside the approved set.

Alternative considered: always require a second approval after planning
reconciliation. Rejected because it adds ceremony without new owner control
when the owner already reviewed and approved the exact planning and execution
sequence. Alternative considered: infer execution authority from embedding
Update in Apply. Rejected because it makes identical approval words mean
different things based on hidden conversational context.

### 13. Treat review remediation as an explicit bounded transition

A review finding may present one exact plan-and-remediate set. Combined owner
approval authorizes planning reconciliation, a bounded remediation/Apply
transition, validation, and return to review for independent re-check without
another approval between those steps. Review itself remains non-mutating, and
the remediation result is never accepted as its own independent re-review.

This preserves review independence while avoiding a redundant owner handoff.
Any additional finding, expanded remediation, or newly consequential effect
requires another decision under the ordinary material-revision rule.

Alternative considered: let review edit implementation directly. Rejected
because it would collapse independent assessment and remediation into one
phase and make review evidence self-validating.

### 14. Route documentation by subject, audience, owner, and lifecycle

Before writing durable documentation, classify it:

1. reusable installed-kit governance, standards, guides, and blank templates
   belong under `.openspec-kit/`;
2. repository- or consumer-specific setup, commands, architecture,
   conventions, operations, and troubleshooting use an opinionated
   project-owned map: root `README.md` for human orientation and links, and
   `/docs` for durable project knowledge;
3. normative current behavior belongs in `openspec/specs/`; active and
   archived change records belong in `openspec/changes/<change>/` and
   `openspec/changes/archive/`; active and archived multi-change strategy plus
   linked support documents belong in `roadmaps/` and `roadmaps/archive/`;
   and
4. a change affecting both kit and project audiences updates both canonical
   owners deliberately and links them rather than copying one mixed document.

The map is the kit's default, not an ownership claim over consumer files. A
project may maintain a human-visible `docs/documentation-map.md` overlay when
its documentation grows or diverges. That overlay records actual audiences,
canonical entry points, local locations, synchronization or publishing rules,
validation, and significant gaps. It may refine project-owned documentation
but cannot silently relocate kit-owned or lifecycle-owned contracts. Silence
still does not leave placement ambiguous. In this self-hosting repository the
source product and the distributable kit coexist, so classification uses
subject and audience rather than assuming every root document is kit
documentation.

Split the current standard by responsibility. `documentation.md` owns the
shared decide/write/canonical-ownership/progressive-disclosure/maintenance
rules and routes content onward. `documentation-map.md` owns the default kit,
project, OpenSpec, and roadmap placement map, concrete examples, indexes,
lifecycle locations, the optional project-overlay contract, and links to the
governance and workflow owners. This adopts the useful explicit map and
reusable-standard-plus-local-overlay model observed in the Dagster ETL
repository without importing its project-specific model adapters, universal
line caps, or blanket docstring requirements.

Alternative considered: retain “normal documentation surfaces” and leave the
tree entirely local. Rejected because it is too weak to guide a project that
has not already made a documentation-map decision.

### 15. Establish governed state before response or action

Use one ordered algorithm:

1. directly continue a current unfinished phase only when the request concerns
   that phase or supplies its identified approval, decision, or blocker;
2. otherwise, when a wrapper is invoked, let it perform read-only target
   qualification and formally enter only after eligibility and scope are
   known; and
3. otherwise establish prompt-driven as the governed fallback with
   `Phase: None`.

Roadmap-driven or change-driven mode follows the qualified target. Repository
state remains evidence and never activates a phase. Before any state-changing
work, including prompt-driven writes, emit the canonical state declaration.

Prompt-driven writes require an exact owner instruction and must remain small,
bounded, reversible, and subject to the relevant standards. Durable changes to
core project functionality, architecture, integrations, public contracts,
security, migrations, or similarly consequential behavior normally route to
`change-initiate`. Multi-change direction or strategy routes to
`roadmap-develop`. Either may remain prompt-driven only when the owner
explicitly names a bypass, its target, and the planning or evidence protections
being waived; the declaration and handoff preserve that override.

`GOVERNANCE.md` links the currently installed entry points:
`roadmap-develop`, `change-initiate`, and `change-update`. The managed block
states that the repository is governed by the kit, requires state
establishment before response or action, routes to governance and the selected
wrapper, and explicitly triggers the complete five-field footer plus
control-return line for every final response. Governance remains the sole
owner of the exact schema.

Alternative considered: say that no response is permitted outside a formal
wrapper phase. Rejected because read-only qualification and ordinary questions
must remain possible; prompt-driven is the governed state for those cases, not
an absence of governance.

### 16. Split operational procedure from the governance front door

Keep `GOVERNANCE.md` as the first document an agent uses to establish state.
It owns the ordered state algorithm, mode derivation, authority composition,
continuation and stops, safety boundary, canonical state block, and final
control-return semantics.

Move proportionate change-local records, the complete explicit-path Git
checkpoint, and the detailed handoff contents to
`standards/operations-and-handoffs.md`. These are reusable operational
procedures, but they are not needed to decide whether and under what authority
the agent may respond or act. Governed wrappers read the operational standard
when qualifying their write set and preparing a checkpoint or handoff.

Alternative considered: keep the complete operational procedure in governance
because every wrapper uses it. Rejected because it burdens the always-loaded
front door and obscures the state and authority rules it exists to foreground.
Alternative considered: split state, authority, and stops into separate files.
Rejected because those rules form one decision path and must remain visible
together.

### 17. Use plain terms and separate roadmap audiences

Installed guidance calls the governed workflows **skills**, matching their
actual `.agents/skills/` location. Governance uses **Requested skill check**
instead of **Wrapper qualification** and **Approval and scope rules** instead
of **Authority invariants**. Historical records may preserve older wording,
but current runtime guidance and normative requirements use the plain terms.

Governance owns one universal communication rule: lead with the outcome or
decision, use familiar words, define necessary terms at first use, prefer
short scannable structure, and omit repetition or routine narration that does
not help someone act, decide, or verify. Other surfaces reference that rule
and retain only subject-specific content.

The kit README is the human roadmap orientation surface.
`standards/roadmaps.md` is the canonical agent rule set for roadmap
eligibility, item content, sequencing, support material, project ownership,
lifecycle, and change handoff. The previous `docs/roadmaps.md` mixed those
audiences and is removed.

The roadmap standard links the change-boundary rules and requires the smallest
sequence that reaches the objective while every item remains one coherent
governed execution. This prevents both ceremonial fragmentation and oversized
items.

The canonical closing block also reports **Checkpoint / commit** so the owner
can see whether work is uncommitted, staged, checkpointed at a commit, or
unchanged. Governance owns the field definition; the managed block references
every required field without copying their count.

## Risks / Trade-offs

- **Follow-up analysis loses its roadmap or planning context:** Determine mode
  from the governed target, inherit the active wrapper phase across follow-ups,
  and treat Explore and read-only restrictions as methods rather than mode
  changes.

- **Shared instruction changes miss a consumer:** Record the canonical owner
  and consumer map, update only local triggers or values outside that owner,
  and perform a focused repository-wide stale-wording sweep.

- **Combined approval silently expands execution:** Require the proposal to
  declare plan-only or plan-and-execute disposition, list the exact execution
  consequence, and stop for new material work outside it.

- **Combined approval still produces ceremonial handoffs:** Treat successful
  planning reconciliation as an internal checkpoint and continue through the
  approved sequence unless a canonical stop arises.

- **Review remediation weakens independence:** Execute remediation under its
  explicit bounded transition and require review to re-check the resulting
  state independently.

- **Kit documentation absorbs project knowledge:** Route by subject, audience,
  and owner, use the explicit project map without claiming ownership, and
  update dual-audience surfaces deliberately.

- **Prompt-driven becomes an ungoverned shortcut:** Require an exact small
  write boundary, route durable core or strategic work to its wrapper, or
  require an explicit recorded bypass naming waived protections.

- **Governance splitting hides authority:** Keep state, authority, modes,
  stops, safety, and footer semantics together in `GOVERNANCE.md`; extract only
  operational record, checkpoint, and handoff procedure and link it directly.

- **Roadmap material becomes a ceremonial citation** → Require ordered
  inspection of the roadmap, linked brief, predecessor evidence, current
  conflicts, and future boundaries, then verify objective advancement during
  the quality gate.
- **Upstream workflow names or behavior drift** → Verify the installed
  then-current version and primary documentation during implementation and
  depend on resolved status/instructions rather than copying version-sensitive
  mechanics.
- **Incremental planning becomes the default despite low decision value** →
  Default clear new changes to Propose and require a concrete artifact-level
  decision reason for New plus Continue.
- **A fast proposal is complete but weak** → Apply the same internal coherence
  review, owner feedback reconciliation, and quality gate regardless of
  generation route.
- **`change-update` absorbs a different outcome or roadmap strategy** → Enforce
  the outcome, roadmap-fit, and coherent-change-boundary tests before approval
  or artifact edits while still permitting justified scope and decision
  revisions within the existing change.
- **Support files become another state system** → Create them only when
  detailed durable content warrants them, link them visibly, and keep
  authoritative plan state in ordinary artifacts.
- **Directory-level distribution includes maintenance content** → Reserve
  `.agents/skills/` for distributable workflows and inspect its complete
  contents at checkpoint.
- **Bootstrap exceptions weaken acceptance discipline** → Defer only the
  operational behaviors that cannot yet be exercised honestly and keep each
  outstanding obligation explicit.
- **Markdown-only checks overclaim usability** → Record their limited claim and
  require owner-observed real repository scenarios.

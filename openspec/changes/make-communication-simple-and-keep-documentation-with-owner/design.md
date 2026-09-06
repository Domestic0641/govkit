## Context

See `proposal.md` for the problem and desired outcome. Current Governance already owns universal communication, Documentation already owns writing evaluation and canonical ownership, lifecycle producers and reviewers already have most needed hooks, and Fresh Reader is already conditional. The remaining gaps are a direct “Can this be rewritten in simpler language without losing necessary meaning?” challenge that works across installed projects and kit maintenance, explicit affected-consumer planning, and Roadmap Develop's missing producer invocation.

The active standalone change `make-roadmaps-self-contained` has delivered but not yet completed review and changes Roadmap Develop's skill and candidate accepted behavior. This plan uses current `HEAD` for local facts but does not treat that delivery as accepted. Execution must recheck its settled result before changing the shared surface.

## Goals / Non-Goals

**Goals:**

- Make the existing communication obligation fire before substantial work becomes presentable, including ordinary conversation and Explore.
- Make practical understandability and canonical documentation ownership separately provable.
- Turn actual owner/consumer documentation decisions into delivery work through existing planning and task mechanisms.
- Preserve independent result checks through existing Plan Review and Change Review responsibilities.

**Non-Goals:**

- No writing service, readability score, controlled vocabulary, banned-word list, generic checklist artifact, invocation log, new writing lifecycle, mandatory writing task, mandatory Fresh Reader, additional review stage, documentation registry, semantic duplication detector, or repository-wide rewrite.
- No change to Explore's open-ended stance, lifecycle authority, approval or Human Acceptance semantics, Fresh Reader profiles, model routing, justified local repetition, or necessary technical language.
- No implementation of Roadmap Items 5–8.

## Decisions

### 1. Use one enforcement chain with four distinct responsibilities

The chain is: always-loaded trigger → concrete producer readiness challenge → existing Documentation Plan and delivery tasks where durable owner/consumer work exists → existing independent review of the result.

The trigger reaches conversation and Explore before artifacts exist. The producer first asks whether the material can be rewritten in simpler language without losing necessary meaning, then tests its practical point and whether specialist, technical, domain, project-specific, or governance terminology is necessary and understandable for the audience. This closes the false-pass exposed by technically correct but opaque prose without making kit vocabulary the only risk. The Documentation Plan and ledger ensure durable ownership decisions become real changes. Independent review catches defects producer self-assessment misses. Fresh Reader remains optional additional evidence because it cannot replace any responsibility in this chain.

Alternatives rejected: a mandatory reader adds cost and latency while observing only the supplied surface; a score, checklist, or writing service adds machinery without proving faithful meaning; a task in every ledger turns readiness into ceremony.

### 2. Keep canonical owners and lifecycle consumers thin

Governance will own the complete universal challenge. The managed kernel will name the pre-presentation trigger and link. Documentation will own durable writing, related-document decisions, producer evaluation, conditional reader behavior, and documentation-specific evidence. Roadmap Develop will own only when to invoke the method and what to do with meaning-preserving versus potentially strategic corrections.

Change Initiate, Change Update, Change Execute, Plan Review, and Change Review will be inspected and preserved by default. They change only if implementation finds a concrete stale restatement or missing local consequence after the canonical contracts are updated.

Alternative rejected: copying the method across lifecycle skills would make future corrections coordinated and error-prone.

### 3. Extend the existing Documentation Plan instead of adding an artifact

Only materially changed reusable content with directly affected consumers needs explicit owner and consumer treatment. The plan records the complete owner, affected consumers, and intended handling; genuinely identical consumers may be grouped. Every non-`NONE` action and proof becomes an ordinary delivery task. Local edits without a shared-content relationship remain small.

Alternative rejected: a documentation registry or concept inventory would impose permanent administration and expand unrelated work.

### 4. Review observable results, not hidden rituals

Plan Review verifies that owner/consumer decisions and resulting tasks are complete. Change Review inspects delivered text using the deletion diagnostic defined in the specification. Neither review tries to prove a hidden producer worksheet existed. Later owner comprehension failure immediately invalidates only the earlier usability claim for the same passage and enters the owning assessment route; wording correction and evidence repetition still require their existing qualified authority.

Alternative rejected: recording every invocation would create process evidence without showing the communication was understandable.

### 5. Preserve the external reasoning through owning records

The two adopted improvement packets remain the canonical advisory evidence for the original failures. This proposal, design, specifications, and tasks preserve the selected architecture, alternatives, boundaries, evidence interpretation, and current overlap condition. Retaining a separate complete copy of the external packet would add a noncanonical record without preserving otherwise-lost reasoning.

## Documentation Plan

### Universal substantial communication — `UPDATE`

- **Audience and need:** All governed agents and maintainers need one complete rule that applies before substantial communication is presented.
- **Canonical owner and location:** `.openspec-kit/GOVERNANCE.md`.
- **Consumer treatment:** `.openspec-kit/templates/agents-block.md` and synchronized root `AGENTS.md` keep only the always-loaded trigger and reference.
- **References:** Inspect lifecycle and guide consumers; change only demonstrated stale restatements.
- **Proof:** One complete rule, a thin synchronized kernel, preserved authority semantics, and focused structural checks.

### Durable writing and documentation relationships — `UPDATE`

- **Audience and need:** Producing workflows, reviewers, and maintainers need the complete in-context simplicity and canonical-owner method.
- **Canonical owner and location:** `.openspec-kit/standards/documentation.md`.
- **Consumer treatment:** Lifecycle skills retain only local invocation, consequence, and link. Conditional Fresh Reader profiles and dispatch remain owned by their current surfaces.
- **References:** Update `.openspec-kit/docs/documentation-management.md` only if its current human orientation would otherwise become inaccurate or incomplete.
- **Proof:** Representative owner/consumer decisions, actual non-`NONE` task flow, local-edit proportionality, conditional reader checks, and review diagnostics.

### Roadmap producer invocation — `UPDATE`

- **Audience and need:** Roadmap-producing agents need the missing readiness trigger before review.
- **Canonical owner and location:** `.agents/skills/osgk-roadmap-develop/SKILL.md` for its local timing and consequence; Documentation remains method owner.
- **Consumer treatment:** No other lifecycle skill changes by default.
- **References:** Recheck `make-roadmaps-self-contained` review outcome before execution because it shares this surface.
- **Proof:** One local link and consequence with no copied method or authority change.

### Planning and evidence records — `ADD`

- **Audience and need:** Implementers and reviewers need the confirmed design, behavioral contracts, tasks, and proof interpretation.
- **Canonical owner and location:** This change's schema-reported proposal, delta specs, design, tasks, and later ordinary evidence/review records.
- **Consumer treatment:** The roadmap retains only item identity, sequence, status, boundary, and change pointer; no detailed plan is copied back.
- **Proof:** Strict OpenSpec validation, complete-plan checks, roadmap trace, and links.

### Other source documentation and implementation internals — `NONE`

- **Reason:** The result changes governance, documentation, workflow, and specification contracts. No unrelated project guide, code API, deployment surface, or full-corpus rewrite is required.

## Risks / Trade-offs

- **Producer self-assessment can still miss a defect** → Existing Plan Review, Change Review, conditional Fresh Reader, and Human Acceptance inspect observable results; later owner contradiction invalidates only affected usability evidence.
- **Simplification can erase necessary meaning** → The producer explicitly checks protected conditions and routes any possible meaning change through existing confirmation or correction controls.
- **Consumer planning can become an inventory** → Trigger only on materially changed reusable content and direct relationships; group genuinely identical treatments and keep local edits lightweight.
- **Pending Roadmap Develop work can make evidence stale** → Sequence shared-surface execution after `make-roadmaps-self-contained` settles and repeat only affected applicability and overlap checks.
- **Structural tests can overfit exact prose** → Prefer owner, reference, local-duty, and known copied-payload assertions; use exact wording only where wording itself is contractual.

## Migration Plan

1. Recheck the settled `make-roadmaps-self-contained` result and accepted Roadmap Develop specification before editing shared surfaces.
2. Update canonical owners first, then thin triggers and directly affected consumers.
3. Synchronize the managed root copy and update the accepted behavior deltas through normal completion later.
4. Validate focused contracts and apply the new producer check to this change's own substantial writing.

## Owner Feedback 4 correction

### 6. Organize Documentation by responsibility, requirements, and work

Keep one Documentation standard and make its top-level flow recognizable as:

1. decide what durable documentation is required, for whom, and where it belongs;
2. apply the requirements for correct, usable, well-related durable documents;
3. plan, produce, evaluate, correct, and verify the result.

Retire “three lenses” as a named intermediate taxonomy. Planning and assessment
invoke all applicable Documentation requirements directly, which must still
cover factual completeness, reader effectiveness, and organization and
relationships. Governance remains the sole owner of universal clear
communication; Documentation references it and owns only durable-document
selection, structure, relationships, production, and evaluation consequences.

Move the complete planning-specific owner-readable contract to
`planning-and-exploration.md`. Plan Review links there for practical outcome,
boundaries, authority, risk, acceptance, decision, protected meaning, and
correction-route comprehension, while applying Documentation for general
durable-document quality. Replace the agent-only procedure rule with a general
followable-procedure rule covering ordered actions, decisions, criteria,
outcomes, and stops. Keep authoritative state source, precedence,
reconstruction/requalification, and missing/conflicting/stale-state behavior
as a narrow extension for agent or stateful procedures.

The complete live-consumer inventory covers the managed kernel and Governance;
Documentation, Planning, review, and map standards; human entry points; the
eight named lifecycle/support skills; governance-qualification source and
generated outputs; accepted specifications and active deltas; and the focused
documentation, Fresh Reader, planning-readability, ownership, link, and
generation tests. Historical archived evidence remains immutable unless a link
is an active navigation dependency. Each live consumer keeps only its trigger,
action, consequence, timing, evidence location, or stop and links to the
correct owner.

Alternatives rejected: heading-only reordering leaves conflicting ownership
and the obsolete taxonomy; splitting Documentation into several standards adds
navigation and ownership cost without an independent outcome.

### Corrected Documentation Plan

- **Canonical standards — `UPDATE`:** Reorganize `documentation.md`; move the
  planning-specific contract to `planning-and-exploration.md`; retain
  Governance's complete communication rule without a second clarity checklist.
- **Live consumers — `UPDATE`:** Repair every live anchor and ownership link in
  the managed kernel, standards, eight skills, human guides/indexes, and
  governance-qualification source. Regenerate derived qualification outputs.
- **Accepted behavior — `UPDATE`:** Modify the complete affected accepted
  requirements through `documentation-management` and `change-initiation`
  deltas, preserving every still-valid scenario.
- **Tests — `UPDATE`:** Add live-reference, canonical-owner, retired-concept,
  planning-owner migration, human-versus-stateful procedure, thin Manage
  Documentation, reusable-owner, producer/Fresh Reader, generation, link, and
  three-part organization checks. Prefer structural behavior over exact prose.
- **Archives and `dist/` — `NONE`:** Preserve historical evidence and the
  unrelated release archive unless active-link evidence requires a narrow
  compatibility action.

The producer evaluation is mandatory for every new or materially revised
covered document and is applied proportionately; a small, already-clear change
needs only the smallest useful check. Fresh Reader remains conditional; later owner counterevidence can invalidate
an affected usability result; Feedback alone grants no edit authority; Human
Acceptance 1 and 2 remain pending.

### Owner Direction 5 correction

Preserve the settled Documentation sequence and strengthen only the contracts
needed to make its result reviewable. For material Documentation Plan entries,
record enough intended result and relationship shape to show the complete
explanation, local consumer content, add/move/split/combine/remove/summary/link
or synchronization effects, important entry points, followability and audience
separation, and structural proof. This is conditional detail inside the
existing fields, not another universal field, inventory, or draft document.

Review & Response owns one shared target-sensitive rule. Planning-target
review separately assesses the proposed documentation responsibility/result
and the actual planning artifacts. Delivered-target review separately checks
conformity with the approved documentation baseline and normatively inspects
the actual delivered surfaces. Lifecycle review does not rerun producer
evaluation, infer hidden process, dispatch Fresh Reader merely because
documentation changed, or infer Human Acceptance.

Plan Review applies that method to the complete Documentation Plan and the
schema-reported proposal, design, deltas, tasks, support records, and other
planning artifacts. Change Review applies it to the approved plan/tasks/proof
and the smallest complete delivered owner-consumer surface set. Roadmap Review
applies it to roadmap documentation ownership/support decisions and the frozen
roadmap/support artifacts. Each wrapper names its target and local correction
route without copying the shared criteria.

Improvement Capture keeps its existing context-integrated pre-approval review.
After the approved packet is written, it applies Documentation's producer
evaluation to new or materially revised approved packet writing before
checkpoint, corrects only within approved meaning, and stops through its
existing owner-decision route for any material meaning change. It dispatches
no Fresh Reader.

The human guide says that assessment applies all relevant Documentation
requirements together unless explicitly narrowed, while retaining the duty to
report material factual, permission, or safety defects outside a narrowed
scope. It does not recreate an intermediary taxonomy.

Direct accepted-spec applicability requires deltas for
`documentation-management`, `change-initiation`, `governed-review`,
`plan-review`, `change-review`, `roadmap-development`, and
`improvement-reporting`. File changes alone do not create applicability.

### Direction 5 Documentation Plan

- **Canonical Documentation and shared Review standards — `UPDATE`:** Owners
  and agents need one complete producer/plan contract and one shared review
  method. Documentation remains the complete owner of durable-document
  responsibility, requirements, planning, production, evaluation, and Fresh
  Reader; Review & Response owns the planning-target versus delivered-target
  review method. Add the proportional all-covered-document trigger and
  material result/relationship planning detail to Documentation. Add the
  target-sensitive method to Review & Response. Each complete explanation
  stays in its owner; neither standard copies the other. Proof: structural
  owner/reference tests, small-document and plan-shape fixtures, link checks,
  and direct normative inspection.
- **Plan, Change, and Roadmap Review wrappers — `UPDATE`:** Lifecycle users
  need the concrete review target and defect consequence at the point of use.
  Each wrapper retains a short local statement naming its documentation
  decision/baseline and actual-artifact targets, invokes Review & Response for
  the complete method and Documentation/Planning for requirements, and routes
  a material defect through its existing correction path. Plan Review retains
  planning artifact readability locally; Change Review retains approved-plan
  conformity and the bounded delivered surface set; Roadmap Review retains
  roadmap/support ownership and owner-readable strategy. Proof: wrapper target
  and route fixtures plus absence of copied generic criteria or Fresh Reader
  invocation.
- **Improvement Capture — `UPDATE`:** Capture owners need the actual approved
  packet evaluated before checkpoint without a new review workflow. Retain the
  existing context-integrated pre-approval review and Improvement Proposal
  ownership. After writing, invoke Documentation's producer method for new or
  materially revised approved packet surfaces, correct only within approved
  meaning, and use the existing exact owner-decision stop for a possible
  meaning change. No Fresh Reader. Proof: ordering, reference, non-copying,
  no-reader, and changed-meaning-stop fixtures.
- **Human documentation guide — `UPDATE`:** Human users need one operative
  assessment model. Replace the three parallel assessment categories with the
  instruction to apply all relevant Documentation requirements together unless
  narrowed; preserve reporting of material factual, permission, or safety
  defects outside a narrowed request. Proof: human-guide structural test and
  Markdown links.
- **Accepted behavior and tests — `UPDATE`:** The seven affected capabilities
  receive only behavior-backed deltas. Focused tests cover producer evaluation,
  prospective plan review, actual planning artifacts, delivery conformity,
  normative surfaces, roadmap support/readability, Capture packet evaluation,
  shared method ownership, wrapper thinness, and the human guide. Every
  non-`NONE` action and its proof is represented by Tasks 10.1–10.9; there is
  no generic writing-evaluation task.
- **Governance, Planning architecture, Fresh Reader profile, roadmap strategy,
  unrelated lifecycle consumers, archives, and Item 5 — `NONE`:** Their
  settled ownership or scope does not change. Update references only where a
  directly affected wrapper or guide requires its local target/consequence.

### Exhaustive current-worktree consumer inventory

Repository search covered the Documentation path, every current heading and
anchor, and all named concepts being removed or relocated. The following is
the complete live disposition. “Remove” means copied generic method or obsolete
taxonomy only; every listed local duty remains.

| File | Classification | Canonical target and local responsibility | Remove or change | Proof |
| --- | --- | --- | --- | --- |
| `.openspec-kit/standards/documentation.md` | Canonical owner | Own the three-part durable-document contract, reusable ownership, followable procedures, and production/evaluation | Remove three-lens taxonomy, universal clarity restatement, and second planning contract | Organization, owner, retired-term, procedure, and link tests |
| `.openspec-kit/GOVERNANCE.md` | Canonical owner and consumer | Own universal clear communication; link durable work to Documentation requirements | Replace removed writing anchor; copy no Documentation method | Canonical-owner and Markdown-anchor tests |
| `.openspec-kit/standards/planning-and-exploration.md` | Canonical owner and consumer | Own planning-specific owner-readable meaning and correction route; invoke general Documentation requirements | Add the moved contract; avoid a second writing method | Planning-readability fixtures and owner test |
| `.openspec-kit/standards/review-and-response.md` | Active distributable consumer | Apply Documentation requirements to review/acceptance scope | Point broad references to the current requirements/evaluation owner | Live-reference and link tests |
| `.openspec-kit/standards/documentation-map.md` | Active distributable consumer | Supply concrete placement defaults to the responsibility decision | Update terminology/anchors only; copy no decision method | Map and link tests |
| `.openspec-kit/templates/agents-block.md` | Active distributable consumer | Keep the always-loaded substantial-communication trigger and durable-document invocation | Replace the removed writing anchor; no copied checklist | Managed synchronization, size, owner, and link tests |
| `AGENTS.md` | Synchronized active consumer | Match the managed template exactly for the same trigger/invocation | Same synchronized anchor-only change | Managed synchronization and size tests |
| `.openspec-kit/README.md` | Human guide/index | Orient installed users and link the whole Documentation standard or human guide | Update stale terminology only | Human-readability and link tests |
| `docs/README.md` | Human guide/index | Route source maintainers to the complete Documentation standard | Keep whole-standard link unless navigation evidence needs a focused section | Index and link tests |
| `.openspec-kit/docs/documentation-management.md` | Human guide | Explain the two routes, approval boundary, and project-versus-Kit ownership | Remove any operational taxonomy or method copied from the standard | Human-readability, route, and thin-guide tests |
| `.agents/skills/osgk-manage-documentation/SKILL.md` | Active distributable consumer | Retain standalone eligibility, read-only start, scope/authority gates, stable-packet timing, comments, batching, writes, validation, checkpoint, and stops; invoke responsibility, requirements, and evaluation owners | Remove three-lens language and copied neighborhood/reader methodology | Thin-consumer and Fresh Reader tests |
| `.agents/skills/osgk-change-initiate/SKILL.md` | Active distributable consumer | Invoke documentation responsibility planning and producer evaluation; retain initiation timing/task consequence | Replace old plan/evaluation anchors and taxonomy | Change-initiation fixtures and live-reference test |
| `.agents/skills/osgk-change-update/SKILL.md` | Active distributable consumer | Invoke the same planning/evaluation rules for corrected plans; retain Update authority and return route | Replace old anchors only | Update/reference and planning-readability tests |
| `.agents/skills/osgk-change-execute/SKILL.md` | Active distributable consumer | Apply the Documentation Plan and producer evaluation during delivery | Replace old anchors; keep execution timing/evidence consequence | Execution/reference and producer tests |
| `.agents/skills/osgk-plan-review/SKILL.md` | Active distributable consumer | Apply general Documentation requirements and the Planning-owned owner-readable contract | Remove lens and Documentation planning-owner references | Planning-owner migration fixtures and link tests |
| `.agents/skills/osgk-change-review/SKILL.md` | Active distributable consumer | Assess delivered documentation against all applicable requirements | Remove lens taxonomy and use the evaluation owner | Retired-concept, review, and live-reference tests |
| `.agents/skills/osgk-roadmap-develop/SKILL.md` | Active distributable consumer | Invoke producer evaluation before handoff and currentness when needed | Replace evaluation/currentness anchors; retain local stop | Roadmap authoring and link tests |
| `.agents/skills/osgk-change-complete/SKILL.md` | Active distributable consumer | Check accuracy/currentness before synchronization/archive | Point to the stable requirement subsection | Completion/reference tests |
| `.openspec-kit/config/governance-qualification/rules.json` | Generated/configured source | Keep the Documentation Plan lookup at the new canonical planning subsection | Update `source` and `nextLookup`; no independent policy edit | Canonical generator/check plus locator resolution |
| `.openspec-kit/config/governance-qualification/rules.generated.json` | Generated output | Reflect `rules.json` exactly | Regenerate; never hand-maintain policy | Generated synchronization and locator tests |
| `.openspec-kit/docs/generated/governance-qualification-rules.md` | Generated human output | Present the regenerated lookup | Regenerate from source | Generated synchronization and Markdown-link tests |
| `openspec/specs/documentation-management/spec.md` | Accepted specification | Own durable-document behavior, standalone assessment, producer/Fresh Reader separation, and Planning ownership boundary | Retire lens dependency and duplicate clarity/planning ownership through active delta | Strict validation and direct archive comparison |
| `openspec/specs/change-initiation/spec.md` | Accepted specification | Require planning to apply all relevant Documentation requirements and preserve documentation-plan task flow | Replace the taxonomy-bound requirement/scenario through supported remove/add operations | Strict validation, temporary Archive, and scenario comparison |
| Active `specs/documentation-management/spec.md` | Active change delta | Modify all affected accepted requirements with complete still-valid scenarios | Replace taxonomy and duplicated owners | Strict validation and 17/17, 12/12, 4/4 comparison |
| Active `specs/change-initiation/spec.md` | Active change delta | Replace the taxonomy-bound requirement while preserving six unaffected scenarios | Authorized new delta; remove old requirement and add current contract | Strict validation and temporary Archive result |
| Active `proposal.md`, `design.md`, and `tasks.md` | Active change planning record | Preserve the corrected outcome, decisions, inventory, delivery work, proof, and acceptance | Reconcile prior preserve-by-default assumptions | Plan coherence and task-progress checks |
| Active `plan-review.md`, `findings.md`, and `evidence.md` | Active change review/evidence record | Preserve historical observations plus current correction, applicability, evidence invalidation, and route | Do not rewrite prior history as current truth | Record inspection and checkpoint history |
| `tests/documentation-human-readability.test.mjs` | Automated test | Prove three-part organization, durable-document clarity application, and human guide usability | Replace old heading/prose assumptions | Focused test run |
| `tests/fresh-reader-conditional.test.mjs` | Automated test | Preserve mandatory producer evaluation, conditional reader, rerun/counterevidence, and authority boundaries | Point to the reorganized evaluation section | Focused test run |
| `tests/planning-artifact-readability.test.mjs` | Automated test | Prove one Planning-owned contract and preserve opaque/technical/small-edit fixtures and correction routing | Remove Documentation as the planning-specific owner | Focused test run |
| `tests/simple-communication-ownership.test.mjs` | Automated test | Prove Governance/Documentation/Planning ownership and consumer/task behavior | Replace old anchor and taxonomy assertions | Focused test run |
| `tests/simple-communication-ownership-fixtures.json` | Automated fixture | Preserve distinct consumer, reference-only, local duty, prerequisite, synchronized-copy, and unrelated-edit cases | Update owner/target labels only where changed | Fixture-driven test run |

The search also found the term or path in archived OpenSpec changes, archived
roadmap references, and archived improvement evidence. Those are historical
records, not live consumers, and remain immutable by default. Incidental prose
that merely names `documentation.md` without depending on its rules or anchors
is unrelated/non-consumer text and receives no migration task. `dist/` remains
excluded as unrelated release output.

Rollback is a normal source revert before acceptance. No data, external system, credential, deployment, or irreversible migration is involved.

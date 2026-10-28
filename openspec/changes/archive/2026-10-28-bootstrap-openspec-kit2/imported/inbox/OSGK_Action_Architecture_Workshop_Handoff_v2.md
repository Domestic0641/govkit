# External Advisory Work Packet — OSGK Action Architecture and Session-Governance Design Workshop

**Receiving audience:** the owner's local, governed OSGK agent.  
**Assignment:** read-only, interactive architectural design with the owner.  
**Status:** external advisory synthesis and proposed design method, **not** approved protected meaning or an implementation plan.  
**Prepared:** October 17, 2026.

## 1. Immediate assignment and authority boundary

Help the owner **concretely sketch an action-oriented OSGK architecture**, not merely discuss the merits of flowcharts. Begin with a readable workflow action graph, a compact per-action contract, and a small number of fully worked examples. Iteratively refine them with the owner. The immediate result should be an understandable **design model** from which a later, separately authorized governance change could derive real CLI action definitions and workflow instructions.

This packet is an **inbound external advisory**. The external advisor is not the governed agent. The local agent must independently qualify its working mode, target, current host and actual owner direction. The packet does **not** authorize repository edits, branch/worktree/commit/PR creation, modification of the CLI action runtime or roadmaps, a new OpenSpec plan, installation or service operation on the VPS, Pi/Paseo session launch, model dispatch, publication, acceptance, or any other effect. If the owner later asks to persist or implement the design, identify and separately qualify the correct OSGK lifecycle and exact effects.

Do not ask the owner to repeat the vision captured below. Do not mistake the proposed session-scoped authority model or illustrative schema for accepted runtime policy. Do the supported read-only analysis and bring back a tangible **first draft** in the current conversation before asking the owner to choose an editor or formal change route.

### Source and checkpoint

- Repository: `Domestic0641/openspec-governance-kit` — https://github.com/Domestic0641/openspec-governance-kit
- Exact externally inspected `main` checkpoint: **`03251620be438864f854784f398735cc6676e73a`** (verified during this advisory on October 17, 2026). The local agent must inspect its actual checkout and any newer sources before relying on this snapshot; this is *not* a local worktree assertion.
- Important current references:
  - `AGENTS.md` and `.openspec-kit/standards/external-advisory.md` (authority and receiving rules).
  - `roadmaps/cli-agent-actions/roadmap.md`, `architecture-brief.md`, and `review.md` (shared action-runtime direction, actual next work and limitations).
  - `.openspec-kit/docs/agent-action-runtime.md`, `.openspec-kit/config/agent-actions/governance/command.mjs`, adjacent action YAML/procedures and relevant `.openspec-kit/lib/agent-action-runtime/*` (delivered reality).
  - `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md` and `review.md` (proposed Pi provenance, proportional review, profiles, escalation and transition actions).
  - `.openspec-kit/standards/{workflow-rules,review-and-response,harness-workspaces,recovery,operations-and-handoffs,governed-routing}.md` and workflow `.agents/skills/osgk-*/SKILL.md` (present operating rules).
  - `openspec/specs/` governing the particular workflows and action behavior (accepted requirements and scenarios).
- **Current/proposed boundary:** At this checkpoint, the delivered action runtime has only one operational command family, `governance.confirm-frame`, with three actions. The Handoffs roadmap's item 2 Pi-native creation/provenance, item 3b proportional routing, item 3d escalation and item 4 automated transitions are proposed, not demonstrated as implemented by the existence of roadmap language. The existing Review & Response standard can differ from the proposed 3b placement chart; show both accurately when necessary.

## 2. Owner vision: preserve these ideas intact

### 2.1 Governed work as a graph of actions

The owner wants to **decompose OSGK's workflows into bounded actions**, not necessarily one command per skill or per checklist item. Each action should have:

1. A clear **purpose, boundary, trigger and required inputs**.
2. **Mechanical facts** that the CLI can observe and qualify; do not confuse them with owner permission.
3. A defined **scope of agent judgment and work**, expressed by an action-specific semantic procedure plus references to authoritative shared rules.
4. **Mechanical operations/effects at invocation**, including when applicable writes, selected session creation, context preparation or transition, profile/model selection, session records, and source-session closure. Mechanical effects occur only after their specific invocation guards and applicable permissions qualify; an invocation may also refuse, partially perform, or report an uncertain effect. Merely invoking an action does not bypass authority.
5. Explicit **session and context requirements**: when to continue in the current session, create a fresh one, use independent context, pass an exact handoff, or exceptionally reference earlier conversation evidence.
6. **Terminal outputs and dispositions**, with meaningful results and references to produced artifacts, actual effects, remaining blockers, and *eligible* next action(s).

The action's **agent interprets the circumstances and selects the appropriate route** under workflow-owned policy. The CLI mechanically validates what it can, performs the bounded selected effect, and reports what happened. It should not introduce a second opaque policy decision-maker or a generalized scheduler. Agent semantic judgment is not automatically made correct by CLI validation.

### 2.2 Decompose at meaningful boundaries

Good action boundaries are **coherent, verifiable outcomes, consequential decisions, changed permission/effect scopes, and context/session transitions**—not every low-level tool call, test or OpenSpec checkbox. A workflow can consist of several actions. Multiple actions can run in one Pi session. One action can launch a successor Pi session. A named lifecycle phase is *not* automatically a mandatory new session.

Avoid enormous actions that hide several authority boundaries; equally, avoid microscopic actions that force model/tool/owner round trips for ordinary execution. Reuse shared mechanical effects; don't reproduce the same Pi-launch logic separately in every workflow action.

### 2.3 Session-scoped governed mandate — hypothesis to assess

The owner proposes that **a session can carry its governed scope and authority provenance from creation**, potentially replacing much of today's fragile per-turn Pi-native binding and confirmation-recovery machinery.

Possible **immutable Pi-native session origin/mandate** information (not necessarily Pi header fields): session ID and parent, creation reason, target, originating workflow, assigned responsibility, admitted source/checkpoint, applicable owner authority *reference*, selected role/profile/model, and intentionally supplied context sources. The agent receives an understandable initial mandate. Pi's native custom entries and `parentSession` could preserve factual origins; the existing roadmap item 2a feasibility test must establish the actual available behavior, including Paseo import and first-turn creation.

**Critical authority separation:** A mandate describes why a trusted launch occurred; it is **not a portable or permanent grant**. Authentic owner direction, changes/revocations/holds, current effect approval, and the receiving workflow's admission gates still control. A copied, manually imported, forked, stale, malformed or merely present session record cannot manufacture permission. An agent may continue normal work within the same mandate without redundant reconfirmations. A request that changes target, responsibility, independence requirement or substantive authority should cause governed requalification or routing; a factual question inside Execute does not automatically create a new session.

Assess whether this model **simplifies** the existing `nativeContext`, `working-session`, delivery receipt and source-binding behavior rather than rebuilding a second equivalent correlation framework. No immediate retirement or change to accepted CGF is authorized. Compare realistic ordinary continuation, process resume, compaction, fork/switch, authorized self-edits, revocation, changed authority, untrusted import, uncertain launch and malformed/absent origin.

### 2.4 Context management as a workflow contract

**Each action/workflow deliberately decides context—not a generic “copy parent chat” setting.** Distinguish:

- `same-context`: continue within a qualified existing session when allowed.
- `fresh-context`: start with independent context, often required for new/large or Deep/Adversarial review under *proposed* 3b policy.
- `structured-handoff`: load exact canonical repository artifacts plus the intentionally authored handoff packet and evidence references.
- `exceptional-source-reference`: include a justified earlier session locator only where material reasoning or owner feedback is unavailable in durable sources; do **not** automatically copy the whole transcript.

Specify what must be present in the new session, what must not transfer (especially planning/execution context into independent review), who decided, and what receiving checks still apply. Session lineage is metadata and does **not** imply conversation inheritance. Context policies should be stated by workflow, consumed by actions, and mechanically applied by a shared context/session capability.

### 2.5 Model escalation versus human escalation

**Model/profile escalation** is a routing decision: when permitted, an agent can choose a stronger configured profile based on the existing Recovery and Review rules, especially a recurring unresolved issue. Not every new problem justifies escalation. Respect the selected `launch-approval` setting and plan/profile boundaries. No profile escalation grants additional scope or owner authority.

**Human escalation / owner attention** is different: when the next consequential step actually needs the owner's reserved decision, additional permission, genuine direction, or response to an irreducible blocker. Ordinary progress, routine recovery, informational tool issues and model escalation within standing approval must not automatically generate an owner question. Evaluate permission and recovery independently; continue unrelated authorized work when possible.

A **human escalation contract** should yield a short, complete, action-linked request: target and checkpoint, current workflow and session, **the exact decision and why it is needed**, reason previous safe options are exhausted or authority is reserved, options/recommendation, effects of yes/no/alternative, governing authority/limit, supporting evidence, and the exact action that could resume after reply. The receiving action must interpret/requalify the actual owner answer rather than treat a UI click as automatically valid. No response, a refusal or changed scope should not silently authorize effects. Consolidate coincident decisions where doing so does not blur their individual grants.

### 2.6 Session dashboard / owner control panel

The owner ultimately wants to supervise projects **without reading complete agent transcripts**. Paseo is a favored frontend **projection**, not the governance engine. A potential OSGK project dashboard shows, per project/change: governing work item, current action and lifecycle stage, working sessions/role/profile, progress and next expected result, completed outcomes, evidence links, errors recoverable without owner involvement, and a small **needs-my-decision** inbox.

Decisions should show the agent's concise recommendation and consequences, not require reconstruction from raw chats. A dashboard item should link to authentic workflow records, native session lineage and action result/terminal disposition. Full transcripts remain available for optional drill-down. Distinguish three graphs/views:

- **Action graph (prescriptive):** allowed actions, decision outcomes and successor routes.
- **Pi session graph (descriptive):** actual sessions, parent/child origins, handoffs, usage, status and provenance.
- **Owner-attention projection (derived):** actionable decisions and topline work-status outputs, backed by authentic records—not a second durable authority source.

Do not assume that Paseo already supplies a structured governed decision inbox or OSGK-specific plugin. Explore UI feasibility separately; do not make dashboard work a prerequisite to sketching contracts.

## 3. Distinguish owner intent, actual OSGK policy, and unsettled design

**Owner-established design direction to preserve:** bounded actions; workflow-owned semantic judgment; mechanical effects through reusable CLI capabilities; conditional session/context policy; structured outputs/dispositions; less redundant user intervention; deliberately scoped context handoff; repository as the canonical plan/evidence source; Pi provenance and Paseo presentation preference.

**Existing accepted/source-grounded boundaries at inspected checkpoint:** CGF's delivered action framework and Pi records; OSGK workflows, admission/permission, independent reviews and durable repository artifacts; launch setting meaning and necessary owner-reserved authority; no separate accepted-state database; no automatic cross-session authority inheritance.

**Open decisions, not established requirements:** whether session mandates can substantially replace current binding; whether one shared transition command or workflow-specific commands invoking shared effect primitives gives a smaller implementation; the action granularity/contract syntax; where the authoritative *design* schema lives and whether diagrams are generated; the first useful dashboard projection; when to elevate this architecture to a roadmap/change; the actual owner decision to install/deploy a browser editor.

Do not solve these ambiguities by silently editing canonical rules. Surface one concrete recommendation and trade-off for each material point.

## 4. The design objects and their relationships

Use **four design objects**; they are related, but not interchangeable:

| Object | Core question | Initially represent as | Canonical runtime owner later |
| --- | --- | --- | --- |
| Workflow | Which responsibility and accepted policy govern this work? | Swimlane/cluster with source links | Existing workflow skill and shared standards |
| Action | What bounded judgment and/or mechanical outcome does the agent perform? | One node and a linked action card | Accepted specification + action command/procedure when implemented |
| Disposition / edge | What was actually achieved, and which transition is eligible? | Labeled arrow + named result payload | Workflow/result contract and receiving gate |
| Session/context mandate | Who performs the action, in which session/context and under what scoped origin? | Action card fields + lineage notes | Qualified Pi session support, workflow and owner authority |

**Mechanical effect primitives** (session creation, import, pause/archive, context assembly, profile resolution, checkpointing, observation, result recording) are reusable operations **under actions**, not necessarily additional graph nodes. Use a separate effects inventory or a subdiagram only when it clarifies ownership or a separate consequential boundary.

### Recommended graph notation

- **Nodes:** meaningful action results, e.g. `plan-review.enter`, `plan-review.review`, `change-update.revise-plan`; display human-friendly titles, retain stable IDs in the linked card.
- **Edges:** typed dispositions, e.g. `admitted.same`, `admitted.fresh`, `correction.required`, `owner.decision.required`, `blocked`. An edge identifies its minimal payload and the *receiving action's* authority/entry check.
- **Agent decisions:** show at a branch point only when readability benefits; normally define the actual criteria inside the action card, not a second free-floating policy node.
- **Sessions:** show an edge annotation, side icon or separate session-lane overlay; do not draw every session as if it were another workflow action.
- **Artifacts:** attach references (path, checkpoint, kind), not giant plan prose inside graph boxes. Keep accepted behavior / roadmap-proposed / exploratory design visibly distinguishable.

## 5. Initial draft action graph — change lifecycle pilot

This is a **sketch to critique**, not a newly authorized workflow. Both the proposed 3b fresh-review logic and action names remain provisional; inspect current policy separately. Avoid accidentally showing Plan Review preflight dispatching another isolated reviewer after a fresh review session has already started.

```mermaid
flowchart TD
  PM["Approved protected meaning"] --> CI["change-initiate.plan"]
  CI -->|complete plan checkpoint| PR["plan-review.enter"]
  PR -->|admitted.fresh| NS["Effect: create + verify fresh Pi session"]
  PR -->|admitted.same| SC["Effect: use qualified current context"]
  PR -->|blocked / insufficient scope| STOP["Rescope or blocked result"]
  NS --> RV["plan-review.review"]
  SC --> RV
  RV -->|correction.required| UP["change-update.revise-plan"]
  UP -->|review again| PR
  RV -->|stable / execute eligible| EX["change-execute.deliver"]
  EX -->|verified delivery| CR["change-review.review"]
  CR -->|implementation correction| EX
  CR -->|protected plan correction| UP
  CR -->|acceptance required| H["Governed owner-attention request"]
  H -->|valid owner decision| CR
  CR -->|accepted + qualified completion effects| CO["change-complete.integrate"]
```

Diagram notes: `Effect:` boxes above are **illustrative operation labels**, not suggested standalone workflow actions. The actual Plan Review preflight/launch ownership and Change Review entry routing must be reconciled with currently accepted policy and the proposed 3b / 4b changes before a real action is designed. This graph does not imply that acceptance or completion occurs automatically on any model-generated status.

## 6. Provisional Action Card / contract (design-time v0, non-executable)

A human-readable card should be inspectable without reading the full workflow transcript. Prefer short fields and **links to actual policy sources** rather than copying complete standards. Begin in Markdown or exploratory YAML. Do **not** assume these are shipped command inputs/schema fields.

```yaml
# DESIGN SKETCH ONLY — not accepted or executable OSGK configuration
id: workflow.action
purpose: One coherent outcome
status: exploratory               # accepted | roadmap-proposed | exploratory
owning_workflow: existing.workflow
trigger: what makes this action eligible

inputs:
  required: []                   # typed owner/source/handoff values + provenance
  optional: []
  observed_facts: []             # fresh mechanical observations, not authority
  agent_derived: []              # decisions it must make from current evidence

authority_and_scope:
  authentic_authority_basis: []  # source refs, not a portable permission token
  admitted_responsibility: []
  effect_scope_and_limits: []
  explicit_exclusions: []
  recheck_before_effect: []

semantic_work:
  procedure: path/to/authoritative-procedure.md
  shared_rules: []
  agent_tasks: []                # bounded interpretation, authoring, verification
  decisions: []                  # choices and evidence required for each

mechanics:
  observations: []               # no mutation
  conditional_effects: []       # effect, guard, attempt, verify, recovery
  uncertain_or_partial_effect: report_without_blind_replay

session_and_context:
  placement: policy_selected     # same | fresh | conditional
  policy_source: path/to/policy
  fresh_or_reuse_criteria: []
  profile_selection_source: null
  mandate_fields: []            # assigned scope, origin, evidence refs
  context_to_include: []        # exact repository outputs / handoff
  context_to_exclude: []        # no indiscriminate transcript inheritance
  source_session_reference: exceptional_only

outputs:
  structured_result: action-specific-result
  durable_artifact_refs: []
  owner_summary: brief_recommendation_and_actual_result
  effect_receipts_and_limits: []

dispositions:
  # each maps named result + payload to eligible next action / owner return
  - id: completed
    next: receiving.action
    payload: []
    session_effect: none
    receiver_requalifies: true
  - id: owner_decision_required
    next: owner_attention
    payload: []
  - id: blocked
    next: null
    payload: [reason, evidence, recovery_options]
```

One refinement: the owner described mechanical effects as occurring **upon action invocation**. Interpret that to mean the action's own invocation owns and carries out its selected qualified effects—not that *all* listed effects execute unconditionally or that a failed precondition still triggers a launch. Any material permission boundary may require the action to return `approval.required` first and a later valid invocation to perform the effect. Keep attempted, performed, failed and uncertain outcomes distinct.

### Illustrated filled action card: `plan-review.enter`

- **Purpose:** Verify that one complete plan is eligible for Plan Review and select the proper review context and handoff without a redundant reviewer-dispatch session.
- **Required inputs:** exact change ID; complete plan/checkpoint; authentic route/owner entry evidence; source-workflow result; applicable plan/review baseline.
- **Observed:** repository/worktree/branch, actual schema-reported plan artifacts, previous review and findings, evidence limitations, current session and target facts.
- **Agent judgment:** assess scope/coverage and rigor by owning Review & Response rules; assess if same or fresh context is allowed; identify independent-review requirements; identify genuinely missing authority or information.
- **Mechanical effects:** inspect/validate exact plan and target; assemble the frozen review packet; **if permitted and selected** create/verify Pi destination with correct model/profile/origin, deliver only qualified handoff context, record provenance and terminal outcome; otherwise retain context or return a typed blocker. Do not claim that packet assembly itself is an independent review.
- **Session mandate:** target, review responsibility, owner authority reference, checkpoint, selected profile, parent session, first-message packet. New session does **not** inherit the prior planning conversation; only specific record references are shared when justified.
- **Outputs:** review admission/placement decision with reasons; exact frozen packet/checkpoint; created/observed session identity if any; effect status; restrictions; eligible successor.
- **Example dispositions:** `admitted.fresh -> plan-review.review`, `admitted.same -> plan-review.review`, `plan.incomplete -> change-initiate.plan`, `owner.decision.required -> owner-attention`, `blocked -> safe stop with evidence`.
- **Open issue:** pinpoint which actor evaluates/owns Preflight when `new`/`effectively new` review must itself begin in fresh context under proposed item 3b. Do it once; do not build a source-session reviewer-launch loop that then requests another fresh Stage 1.

### Typed-edge check

For each outgoing edge ask: **Which exact result, which payload, which target/checkpoint, which receiving workflow, same/fresh context, which grant or missing decision, and what does the receiver recheck?** An edge with no answer is not ready to turn into runtime routing.

## 7. Cross-cutting contract sketches to discuss

### 7.1 Session-scoped mandate record

Minimum fields to consider: `{sessionId, parentSessionId?, originReason, workflowResponsibility, target, sourceCheckpoint, authorityReference, profileSelection, contextManifestRef?, launchAttemptId}`. Decide what is immutable fact of creation versus changeable current work status, and never treat either as unrevocable permission. An optional per-session status projection might include `currentAction`, `outstandingDecision`, `blocker`, `nextEligibleAction`, `closureReason`, but any consequential meaning belongs in the authoritative workflow/owner source rather than silently changing the immutable origin.

### 7.2 Workflow context policy

Name `{sourceAction, destinationAction, sameOrFreshDecision, independenceRequirement, allowedContextSources, forbiddenContextSources, handoffPacketRef, originalAuthorityRef, receivingChecks, expectedClosure}`. No session transcript should be copied by default. Decide when enough context has been written to the repository and when an exceptional source-session reference really matters. Confirm correct behavior for resumed, forked and imported Pi sessions.

### 7.3 Governed owner request

Name `{target, currentCheckpoint, originatingAction, requestKind, exactQuestion, whyOwnerIsNeeded, recommendation, alternatives, yesNoOrChoiceEffects, limits, evidenceRefs, relatedSession, returnAction, validityRecheck}`. Treat requests for **reserved authority** separately from advice/direction and from agent **model escalation**. On reply, the receiving action interprets the actual owner response and validates current applicability; a displayed button or session metadata alone never admits the effect.

### 7.4 Dashboard projection

Suggested minimum display: project; active governed target; current workflow/action; agent/profile and session(s); last verified working checkpoint/result; normal progress; `needs-owner-attention` queue; genuine blockers; next expected action; completed results; links to the underlying Pi session and canonical artifacts. Display action/edge outcomes and Pi provenance rather than inventing a second status/authority store. Consider an OSGK Paseo plugin **later**, only after a valuable projection can be assembled read-only from existing records.

## 8. Practical, systematic workshop method

Work through a **thin vertical slice**, with the local agent producing the diagrams and cards in the conversation before setting up software.

**Pass 1 — Inventory (read-only):** Extract a table of action candidates across all major workflows. Columns: current workflow, observed responsibility, trigger, inputs, agent judgment, effect/permission boundary, durable output, successor, session policy, canonical source locator, and `current / proposed / new`. Do not turn each OpenSpec task or standard paragraph into an action.

**Pass 2 — Boundary map:** Draw the complete main change lifecycle at coarse granularity. Mark owner-reserved decisions, possible fresh-context edges, independent review, corrections, and blocking dispositions. Add Roadmap Develop and Improvement Capture as peripheral linked workflows, without modelling all their internals.

**Pass 3 — Action Card pilot:** Fill `plan-review.enter` in full, plus a compact card for `change-initiate.plan` and one cross-cutting session/context effect contract or owner-attention result. The goal is to expose whether the fields are comprehensible and sufficient, not to settle the final executable schema.

**Pass 4 — Transition and failure walks:** Test the paper model on at least five realistic journeys: (1) new plan to one fresh review; (2) bounded correction retained in the same context; (3) owner changes requirements during Execute, requiring planning; (4) repeated unresolved technical problem that might trigger profile escalation but not owner authority; (5) genuine Human Acceptance or external-effect approval request. Add missing/forked/stale Pi origin and uncertain session-launch controls if needed to judge the session mandate hypothesis.

**Pass 5 — Diagram/schema usability test:** Ask whether someone can point at any node, find its action card, understand the semantic vs mechanical boundary, and follow any labeled edge to a qualified receiving action without rereading the entire repository or transcript.

**Pass 6 — Roadmap reconciliation:** Identify minimal later changes to the two roadmaps and overlap points (especially conditional Initiate → Plan Review qualification versus session transition). Keep these as **recommendations**, not edits. Choose a small first implemented consumer only after the owner approves this architectural direction through the appropriate workflow.

### Visual editor choice — immediate versus future

- **Immediate conversation-first sketch:** Mermaid text (`.mmd`) for the graph plus linked Markdown action cards, with optional exploratory YAML. This is source-control-friendly and requires no new VPS service.
- **Drag-and-drop visual exploration:** diagrams.net/draw.io, which can attach custom fields to nodes/edges. Good for interactive ideation; native XML is not an ideal eventual runtime schema.
- **VPS browser editing of real files:** existing/qualified code-server or comparable browser IDE with Mermaid preview, editing actual `.mmd` and YAML/Markdown in a designated location. Verify host architecture, RAM, ports, authentication, and whether the editor actually writes to the checkout; no install or exposure without approval.
- **Mermaid Live Editor on VPS:** good visual preview and source editing, but not a native structured per-node schema editor and not inherently a repository file manager.
- **Custom React Flow editor:** later only if a concrete interaction/validation need cannot be served by existing tools.

**Single-source-of-truth principle:** The final implementation should not require manual synchronization among Mermaid, draw.io XML and action YAML as three equal canonical sources. For the workshop, explicitly mark drafts non-normative; later decide which structured representation owns the action contract and make graphs projections of it when worth implementing.

## 9. Roadmap fit and important non-goals

- **CLI Agent Actions** owns the accepted shared serving/observation/result foundation and its separately scoped next consumer. It currently has one Governance command family; it does *not* yet supply every session/context effect.
- **Automated Lifecycle Handoffs** owns the planned Pi provenance feasibility/capabilities, review placement, model profiles/escalation and specific session transitions. It already states that transitions reuse the CLI action runtime. Its current proposed item 4 shape is **one shared transition action with routes**; the owner's newer hypothesis is **workflow-specific action invocations consuming shared transition/context primitives**. Explicitly compare and recommend, do not silently overwrite settled roadmap strategy.
- **Governance/Review/Recovery/individual workflow skills** continue to own decision meaning and approval rules. A design-time schema does not become a competing policy registry.
- **Session origins**, **action invocation records**, **canonical change records** and **Paseo views** have different authorities and lifetimes. Avoid creating a parallel database, general scheduler, global model router, mandatory hot reload, universal workflow engine or per-turn private state-file system.
- **No automatic human acceptance/publication** follows a model outcome or mere edge traversal. Owner decisions retain their scope and separate effects. Escalation to a higher-capability model doesn't expand allowed effects.

## 10. Concrete requested first return from the local agent

Present a **Design Workshop Draft v0** in the current conversation, with these outputs:

1. **Source and status map:** relevant checked repository checkpoint, existing rules vs roadmap proposals vs new design hypotheses; expose direct contradictions rather than papering them over.
2. **Action inventory:** an initially manageable set of meaningful nodes spanning the main change lifecycle, with one-line purpose, principal input/output, authority boundary and likely same/fresh context.
3. **Readable workflow Mermaid graph** with explicitly named disposition edges and fresh-context/owner-return annotations, not a graph of every tool call.
4. **One proposed common Action Card**, populated completely for Plan Review entry/routing and at least one contrasting action; note fields that are semantic choices versus machine-checkable.
5. **Three cross-cutting contract drafts:** session mandate/provenance, context handoff policy, and human escalation/owner-attention payload. Keep each compact enough for human inspection.
6. **Editor workflow recommendation:** how to edit/view this design via the owner's VPS browser later, whether it edits actual files, and the few host-only prerequisites that require checking. Do not install or configure it in this task.
7. **A few real walkthroughs** showing how a completed output feeds the next action and who qualifies it; highlight owner intervention actually required versus avoidable.
8. **A small decision register:** what is source-grounded, what the owner has already expressed, what this agent recommends, and 3–5 consequential **open design decisions**. Recommend a first choice rather than sending a long questionnaire.
9. **Suggested subsequent design slice**, plus the separately authorized lifecycle required before writing architecture files, changing a roadmap, building a CLI action or starting a service.

Make this useful now: prefer a 10–15-node first graph and two detailed cards over a superficial 100-action inventory or prematurely generated JSON Schemas. When a field or route is unknown, state why and identify the source or actual design decision that could settle it. Present one coherent draft for owner discussion, and then revise collaboratively. The first owner conversation should be about **action boundary and result semantics**, not choice of editor brand.

## 11. Local receiving responsibilities and success test

The local governed agent must consume this as **reusable external thinking**, establish current source and applicable direction under its own runtime, and do only read-only exploration unless subsequent authentic owner approval separately covers specific effects. No branch, roadmap, new change, file creation or publication follows from this packet.

**Success test:** A human can see the lifecycle at a glance, select one action, understand its input and authority, see what the agent must judge, see which effects occur upon qualified invocation, see its session/context policy, and understand the resulting artifact and every eligible next action—without treating a plan, Pi custom entry, diagram or dashboard card as another source of authority.

The medium-term measure of value is fewer redundant reads, fewer unnecessary session transitions and owner requests, less transcript supervision, and no worse correctness, authority handling, recovery or accepted-delivery cost. That is a future evaluation target, not a presently observed benefit.

**End of inbound external advisory packet.**

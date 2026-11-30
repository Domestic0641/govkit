# Reduce supervision and accepted-delivery cost with bounded agent actions

## Superseded disposition

- **Status:** Superseded and archived on 28 October 2026 through Roadmap Develop. The objective was not completed.
- **Successor:** the [action framework conversion roadmap](../2026-11-30-action-framework-conversion/roadmap.md), followed by the `action-framework` runtime roadmap that it names. Together they replace OSGK's workflow layer with the action framework designed in the `osgk-design` workspace.
- **Carried over as inputs, not open items:**
  - Item 1, [`confirm-governed-frame`](../../../openspec/changes/archive/2026-10-10-confirm-governed-frame/): the accepted action runtime and its Governance integration.
  - The [evaluation capability](#evaluation-capability--native-session-reader-and-behaviour-evidence). Only part of it was delivered. The behaviour-evidence procedure exists as the live-behaviour checks delivered by [`require-live-agent-behaviour-checks`](../../../openspec/changes/archive/2026-10-23-require-live-agent-behaviour-checks/proposal.md). The native session reader was designed here but never built; it remains a design input.
  - The [promotion rule](#item-1-proof-and-rollout): a new default needs evidence of no worse correctness, authority handling and cost. The successor applies it to its cutover.
- **Not pursued:** Item 2 (Change Initiate qualification and preparation on the current workflow layer).
- **Where the remaining intent goes:**
  - Item 3 (creating Initiate artifacts): the action framework's `change.write`.
  - Item 4 (Initiate-to-Plan Review transition): action commands with admission and one commit per route.
  - Item 5 (bounded lower-cost worker): `execute.worker` and the cheap-executor experiment.
  - Follow-on candidates (workflow qualifications, Git checkpoint preparation, review-packet preparation): action commands, route commits and `review.worker`.
  - Prepared expert decisions and conditional placement: not carried. Existing Operations and Harness Workspaces checks remain the baseline.
- **Reason:** The owner chose to replace the workflow layer as a whole, rather than mechanize today's workflows one at a time.
- **Authority:** This disposition creates no implementation, planning, publication or other lifecycle authority.

## Objective and audience

Make OSGK easier for owners to understand and maintain while agents deliver
correct work with less repeated reading, less avoidable owner intervention and
editing, and lower total cost through accepted delivery. Owners set goals and
limits; agents prepare consequential decisions, perform authorized work and
show whether the result meets those goals.

Use existing behavioral specifications to show which promises the instructions
and automation must keep, then test the results through independent review.
Actions and bounded workers serve that outcome. Converting every workflow to a
command is not the objective.

The next outcome is **Item 2: specification-led Change Initiate qualification
and preparation, with reusable behavioral and efficiency evaluation**. Select
later work from evidence; workers, other workflow qualifications, Git operations
and review preparation are candidates, not a measured priority order or an
automatic delivery programme.

This file owns strategy. The [architecture brief](architecture-brief.md)
preserves the developed examples, design, evaluation method, session findings
and source limits. [Review](review.md) records the current assessment;
[history](review-history/README.md) preserves earlier decisions. Item statuses
are informational snapshots, not lifecycle admission or permission. Once a
change is initiated, its artifacts and authentic owner decisions own its
detailed plan, prerequisites, evidence and acceptance.

## Supported environment

Pi remains the sole harness targeted for new OSGK runtime behavior, actions and
session evaluation; Pi through the owner's existing Paseo environment is the
initial route. Pin and qualify actual integration versions and host conditions
before claiming support. Keep action and authority contracts independent of the
host behind a small integration boundary. Standalone Pi, Codex parity and every
operating-system/launch combination are not standing proof obligations.

Retain necessary platform safeguards. Codex maintenance does not establish Pi
qualification or add a product support promise. Continue under the governing
runtime until a reviewed, qualified cutover; never fabricate native identities.
New or forked destinations qualify their own authority. Native fork, Paseo
history transfer and same-session tree navigation remain distinct; require
live native-fork proof only where the pinned supported host exposes it.

## Completed foundation

### 1. Confirm governed context within an agent session

- **Status:** Done; [confirm-governed-frame](../../../openspec/changes/archive/2026-10-10-confirm-governed-frame) is accepted and archived.
- **Outcome:** Applicable confirmation context for each newly delivered owner message, including clarification replies. The agent interprets current direction; sufficient answers are not requested again and unchanged state needs no new semantic submission. Internal tool follow-ups do not independently become new human messages.
- **Why first:** It supplies the accepted bounded action runtime and Governance integration that later consumers can reuse.
- **Dependencies and boundaries:** Shared serving, selected fact collection, source assembly and result handling are delivered. Governance owns frame semantics and native-context selection. Bounded OSGK history uses native Pi records, not a separate accepted-state database, reset service or OSGK session-history store. The delivered command source owns finite routes; there is no separately authored YAML family index.
- **Primary proof and limits:** The archived terminal evidence owns actual acceptance, host/source limits, failed and invalid generations and waivers. G3.1/L10 remain waived, not passed; L12's external assessment is distinct from owner transcript review. Targeted successor proof is not an unperformed clean combined rerun. Completion does not demonstrate a causal efficiency gain, universal host support or new default promotion.
- **Next usable state:** Reuse the accepted runtime without rebuilding its foundation or reopening completed CGF solely because an earlier candidate was inefficient.

### Item 1 proof and rollout

Preserve CGF's historical evidence and the [default-promotion decision](review-history/2026-10-04-default-promotion-review.md).
Across this roadmap, only evidence showing **no worse correctness, authority
handling and cost** supports default selection. Worse or inconclusive evidence
does not justify an improvement claim or promotion. Correctness acceptance,
owner acceptance, comparative evaluation and rollout remain separate decisions.
A proposed change to this rule returns to the owner.

## Next delivery

### 2. Prepare Change Initiate work through clear behavioral contracts

- **Status:** Proposed as the next strategic candidate; no change is initiated here.
- **Outcome:** One useful qualification/preparation action combines relevant current facts with concrete entry/resume instructions and workflow-owned judgment. It helps an agent develop the smallest sufficient owner-readable proposal. The same delivery establishes a reusable method for testing both behavior and reduction of model work, owner intervention and editing burden.
- **Why next:** Recent sessions show substantial instruction acquisition and repeated preparation. Initiate offers a useful boundary before project writes, using the accepted runtime. This is a supported first choice, not a measured claim that it offers the largest savings.
- **Dependencies:** Accepted Item 1; the qualified supported host route; current Initiate and OpenSpec contracts. Coordinate actual overlapping sources with the separate specification migration. The whole OpenSpec upgrade is not a blanket prerequisite. This item delivers the [evaluation capability](#evaluation-capability--native-session-reader-and-behaviour-evidence) itself.
- **Boundaries:** Use existing accepted requirements, shared standards and procedures with precise source references. Share fact collection and delivery, while Initiate retains its admission judgments. Replace the existing work rather than add another qualification gate. No second governance library, specification copy, state database or universal qualification engine.
- **Delivery substance:** First deliver the [evaluation capability](#evaluation-capability--native-session-reader-and-behaviour-evidence) and use it to record the current Initiate baseline. Then reconcile the affected behavioral contract, draft understandable instructions and mechanize suitable observations. Include meaningful behavioral scenarios, a reusable evaluation procedure with change-specific inputs, native-session analysis where sufficient, and a readable view of the actual changed instructions. The [entry/resume and preparation drafts](architecture-brief.md#concrete-change-initiate-example) are the starting realization; they are proposed examples, not accepted replacement instructions.
- **Effect limit:** Preparation does not provision, scaffold, write planning artifacts, checkpoint, publish, select reviewers or implement. It recognizes prior exact approval and routes to the existing mutation admission rather than requesting it again. New targets do not require nonexistent-change Status/Apply evidence. Existing targets use supported artifact discovery. Native session-record effects must be reported separately from project effects.
- **Primary real-use proof:** An authentic request, including a realistic mid-workflow reply, reaches the correct next step and a sufficient proposal with less reconstruction. Test partial approval, changed/revoked authority, incomplete planning, complete-plan routing, missing/conflicting evidence and required fresh checks. Inspect actual decisions, effects and written material; a successful call or shorter packet is insufficient if the same reading and qualification recur afterward. Compare the baseline and post-change sessions with the reader.
- **Next usable state:** Owners can use and maintain the accepted operation, and subsequent changes can reuse its evaluation method without designing another test platform. The actual benefit and limits determine what deserves expansion.

## Follow-on candidates

The following pool is deliberately unordered. Select a useful outcome using
observed avoidable burden, quality, permission/recovery risk and maintenance
cost. Do not deliver a second consumer solely to prove reuse.

| Candidate | Useful outcome and proof | Boundary and dependency |
| --- | --- | --- |
| Other workflow qualifications | Prepare and explain admission/resumption for one selected workflow; real use chooses the correct route with less repeated work. | Each workflow retains its own prerequisites and effects. Review remains independent; Update remains an internal correction route. Consume Item 2's method where applicable. |
| Git checkpoint preparation and bounded effects | Inspect, create and verify an exact authorized checkpoint, reducing bespoke shell work; prove exact paths, refusal and recoverable partial failure. | Readiness, commit, publication, integration and cleanup retain distinct conditions. No opaque “finish everything” action. |
| Review-packet preparation | Assemble a complete, source-bound assignment so expensive judgment starts with the right evidence; prove that an independent reviewer can inspect originals and find omitted defects. | Assembly is not review, acceptance or publication authority. It may be useful without automating the whole Initiate-to-Review transition. |
| Prepared expert decisions and bounded factual exploration | Give a specific decision or factual question the relevant sources, alternatives, constraints and stopping condition; assess answer quality and total preparation/review effort. | Workers do not decide protected meaning or turn bounded investigation into open-ended scope. Requirement migration is not automatically clerical work. |

### 5. Deliver reviewed work through a bounded lower-cost worker

- **Status:** Proposed and conditional; retain the advisory item identity without giving it priority over the other candidates.
- **Outcome:** One qualified serial worker performs a coherent implementation unit from a stable reviewed plan and returns compact, verifiable results without continuous expensive supervision.
- **Why a separate candidate:** Implementation permission, worktree ownership, context continuity and recovery differ materially from read-only preparation. Combining them would delay the first useful result and widen its risk boundary.
- **Dependencies:** Sufficient reviewed tasks, a real authorized delivery, reusable evaluation, a qualified native creation/resume route and explicit delegation authority. Consume separately owned planning/Apply improvements only when promised behavior needs them; do not assume those outcomes are delivered.
- **Boundaries:** Prefer an existing native or bounded owner-started route, one harness and one persistent implementation episode. Existing OpenSpec tasks remain canonical. Group adjacent tasks into useful complete results, not one supervisor round trip per checkbox. The presiding workflow retains authority interpretation, protected-meaning decisions, escalation and review entry; independent Change Review remains independent. No recursive delegation, worker-selected model, acceptance or completion authority.
- **Primary real-use proof:** A suitable authorized delivery reaches normal independent review, necessary correction and acceptance with implementation, supervision, evidence, review, repair and owner effort visible. Do not manufacture a companion change or fixed model benchmark just for proof.
- **Next usable state:** Suitable work may use the accepted route; unsuitable work keeps the existing route. Defer the worker if native controls or net benefit are insufficient. Prompt restrictions are not a security sandbox.

## Retained conditional opportunities

### 3. Create exact confirmed Change Initiate artifacts

- **Status:** Proposed; outside the required sequence.
- **Outcome:** Faithfully turn exact approved meaning into canonical planning artifacts.
- **Reconsider when:** Native artifact generation shows significant avoidable burden or fidelity failures. No automatic follow-on from Item 2.
- **Dependencies and boundaries:** Qualify the actual accepted preparation and native OpenSpec interfaces, exact content and current write authority. Same-session history may locate content but is not a durable cross-session approval source. Preserve scaffolding, validation, checkpoints and independent Plan Review. A hash, missing/partial approval or changed proposal cannot authorize the write.
- **Primary proof / next usable state:** A genuine approved proposal produces complete faithful artifacts and a coherent checkpoint, with negative authority cases refusing effects. Only then is that bounded authoring route usable.

### 4. Reconcile Initiate exit with Plan Review entry

- **Status:** Proposed; outside the required sequence.
- **Outcome:** Reuse genuinely common readiness work while preserving independent substantive Plan Review and direct/manual entry.
- **Reconsider when:** Repeated readiness qualification or handoff reconstruction is a demonstrated material cost. Artifact automation is not automatically a prerequisite.
- **Dependencies and boundaries:** Preserve the [historical transition plan at `477af530e79efefa1b07f892e2811f8b0f2575db`](https://github.com/Domestic0641/openspec-governance-kit/tree/477af530e79efefa1b07f892e2811f8b0f2575db/openspec/changes/mediate-initiate-review-transition). Future re-entry requires lineage qualification, Change Update and Plan Review against actual accepted contracts; never execute the historical plan unchanged. Retain target/checkpoint binding, applicability, result reconstruction and retry safety. No wider scheduler, workflow graph or post-review routing.
- **Primary proof / next usable state:** A genuine installed-consumer handoff rejects stale/wrong-target input, remains reconstructable, and lets independent review expose a meaningful defect beyond supplied facts. That establishes the bounded transition, not general lifecycle automation.

### Conditional placement — canonical target placement and workspace routing

Existing Operations and Harness Workspaces checks and safe manual handoffs
remain the baseline. Promote a bounded placement capability only when they
cannot support a useful authorized operation. Prove the specific route,
source preservation, exact destination, destination requalification and
occupied/divergent refusals. No universal host matrix, duplicate worktree,
portable authority grant or universal improvement topology is selected.

## Evaluation capability — native session reader and behaviour evidence

Each item follows one loop: find an opportunity in real sessions, set a
baseline, make the change, observe again, then judge behaviour and efficiency
separately. The loop needs two small tools. Item 2 delivers them first; later
items reuse them.

1. **Native Pi session reader.** For each selected Pi session record, report
   the model and reasoning level; input, cached and output tokens; tool calls
   and failed calls; elapsed and per-call time; and compactions. Link each
   session to the change, branch and checkpoint it served. Take that link from
   Git, the evidence record or OSGK action entries, never by matching
   timestamps, and report a missing link as missing.

   Also group the session's tokens, tool calls and failures by lifecycle
   activity, so optimization can target the activities that cost most. Base
   the grouping only on recorded signals:

   - the mode and target in Governance entries;
   - workflow skill reads; and
   - checkpoint commits.

   The authorized entry in a Governance entry is not the current workflow, so
   label inferred groupings as inferred and report unattributed work
   separately. Use Pi's usage fields as recorded, and remember that a large
   cached context includes earlier work. The reader reads local records and
   prints plain tables. It starts no collection, stores nothing and judges
   nothing.
2. **Behaviour-evidence procedure.** Use it only when real agent behaviour
   decides the question and cheaper evidence can't.
   1. Before observing, name the behaviour being tested by its specification
      requirement and scenario (`openspec/specs/<capability>/spec.md`,
      *Requirement*, *Scenario*). Use the scenario's expected result as the
      expected behaviour, and record when to stop. If no requirement covers
      the behaviour, record that gap as a finding for the owning change
      instead of inventing the expected result. Don't coach the agent being
      observed.
   2. Keep raw session records local and out of Git.
   3. Publish only sanitized plain-text excerpts that a reviewer can open with
      ordinary repository tools. Never let a compressed archive be the only
      copy. Record the source session, cutoff and anything removed.
   4. Keep failed and invalid observations alongside successful ones.
   5. The governing workflow reviews the evidence first. An independent
      challenge against the same excerpts is optional, used when the decision
      warrants it.

Report correctness, authority handling, effects, tokens, time and owner effort
separately; do not combine them into a weighted score. Separate necessary owner
decisions from avoidable clarification, transfers, repair and editing, and
include review and remediation in accepted-delivery cost. Usage within an
operation's time window is not proof of savings. Missing data leaves the
affected decision open; preserve failed attempts and host limits. Controlled
comparisons fix their conditions before observing and use the same harness,
model and settings when attributing an instruction change; neither a controlled
comparison nor new tooling is required for every edit. The promotion rule (no
worse correctness, authority handling and cost) still applies.

Both tools belong to the existing Testing and Evidence owner: the procedure
in the Testing and Evidence standard, the reader as project tooling described
in `docs/testing.md`. The brief's [reusable evaluation method](architecture-brief.md#reusable-evaluation-method)
keeps the detailed steps, and its [native evidence](architecture-brief.md#native-evidence)
section maps Pi record fields to the report.

**Not included:** an observability backend or collector, Phoenix or another
tracing product, dashboards, a transcript archive, a scoring platform, an
automatic or model-based classifier of lifecycle activity, scoring sessions
against specifications, cross-harness or cross-platform matrices, or recovering
sessions after local records are lost. Whether a session met a requirement
stays a judgment for the governing review. Telemetry V1 was abandoned and is
preserved on branch `archive/change/collect-agent-session-telemetry`; nothing
here depends on it. Propose anything larger through Roadmap Develop, and only
when a recurring decision can't be answered from native records.

Adopted proposals: [cross-agent observability and provenance](../../../improvements/archive/2026-10-15-establish-cross-agent-observability-and-provenance/disposition.md)
and [session evidence and review](../../../improvements/archive/2026-10-15-standardize-agent-session-evidence-and-review/disposition.md).
Each disposition records what was kept, rejected and deferred.

## Minimum-sufficiency decision

The smallest useful near-term sequence is completed Item 1 followed by Item 2,
then reassessment. Manual model selection and existing execution may already
suffice; do not build Item 5 unless it earns its additional boundary and cost.
A combined preparation/evaluation/worker change has fewer transitions, but
couples useful read-only work to delegation permission, recovery and proof.
The original preparation → artifact creation → transition sequence remains
possible, but its later steps have not demonstrated priority.

A command serving today's full instructions without clarifying their contracts
would be quicker to build. It risks preserving the owner's maintenance burden
and merely moving repeated reads behind a command. The chosen first delivery
simplifies one useful path and tests its behavior and benefit together. It does
not require exhaustive instruction cleanup before that result can be useful.

## Shared architecture and authority boundaries

Reuse delivered runtime mechanisms; retain Governance-specific semantic
ownership. Facts, prior results, files, status labels, hashes and session records
supply evidence, not permission. Applicable authentic owner direction supplies
authority. A receiving workflow independently qualifies its own effects;
shared preparation does not make its result a portable permission certificate.
No speculative state store, generic cache, model router or orchestration
framework is part of this strategy.

The separate [OpenSpec and governed-workflows roadmap](../2026-10-16-openspec-and-governed-workflows/roadmap.md)
owns runtime selection/upgrading, specification migration, task-authoring
improvements and sustained Apply behavior. Coordinate actual overlapping
sources and consume accepted results without duplicating or resequencing that
work. Existing generated OpenSpec integrations remain with their owner.

The [superseded preparation roadmap](../2026-09-12-deterministic-governance-action-packets/roadmap.md)
remains superseded, not completed; preserve its accepted outcomes, advisory
Item 3, Item 5C and Item 7 waivers. Publication policy remains with root
AGENTS.md and its historical decision. No historical branch is imported.

## Completion and next governed action

The objective remains active. Realization needs accepted useful outcomes and
evidence of reduced burden and cost within stated conditions, not merely action
invocations or completed evaluation machinery. Later evidence may justify a
simpler route or strategic disposition; return that decision to the owner
rather than manufacture completion.

After stable roadmap review, Item 2 is the sole next candidate for separately
authorized Change Initiate. The owner deferred the detailed kit-wide refactor
and planning exercise to a later separate request; it is neither started here
nor a prerequisite to writing or reviewing this roadmap. No implementation,
improvement adoption/archive, worker experiment, default promotion or
publication follows automatically.

# Owner proposal: manageable actions, invocation logging and commit provenance

## Status and purpose

This is a detailed prospective proposal for external planning and sequencing
advice, requested by the owner on 2026-10-04. It is not a completed OpenSpec plan,
accepted framework architecture, implementation result, live-test permission or
lifecycle admission. It collects the discussion without silently promoting
assistant suggestions into owner decisions.

The existing complete plan and incomplete delivery belong to
`change / confirm-governed-frame`. The exact local baseline for this proposal is
`0d77e2dbfa639f7ba58a6071c772cf02d0349b72`. The external handoff supplies the exact
published successor containing this proposal. Runtime implementation remains at
`b587d2294e7251e25c93d9080a46f311e1f49213`; the source-grounded inspection projection
was added in `afb98c11a25417535d7419259f0fabf9d8013c40`. Commits `25f72088` and
`0d77e2db` qualify/review a bounded source-layout correction; they do not implement
it. Task 37.1 remains open. The broader invocation log and receipt ideas below
have not been incorporated into the accepted implementation plan.

The owner wants recommendations and planning before further implementation. The
advisor must assess where the proposed work belongs and how to sequence it,
including whether broader reusable-runtime work needs separately planned changes.
Do not absorb a general framework migration into the current bounded change by
assuming that a shared objective grants implementation authority.

## What the owner is trying to achieve

The owner needs to understand and manage each action without navigating a large
family YAML or reconstructing hidden composition from JavaScript. For one action,
the owner must be able to inspect its instructions, inputs, selected facts, rules,
mechanical effects and actual delivered output, together with every element's
source. The framework should support additional action families without giving
Governance a special-purpose monopoly on invocation, storage or presentation.

The owner's latest preference is simpler than the assistant's earlier event-ledger
recommendation: a logging system records framework invocations, their inputs,
invocation origin/time and immediate outputs/results. Further action calls
naturally extend the recorded chain. Do not make a vocabulary of semantic events,
a general event reducer or an automatic workflow scheduler a prerequisite.

## Owner directions versus unsettled design

### Directions to preserve

1. Give each semantic action a separate, manageable YAML definition.
2. Distinguish invocation and instruction delivery from state-changing operations.
3. Identify which mechanisms are framework-wide, which policies belong to a
   family, and which instructions/configuration belong to an individual action.
4. Provide one source-grounded per-action projection of actual agent-received
   output alongside all underlying configuration and relevant rule text.
5. Start logging with the invocation and immediate input/output/result record,
   including when it was invoked and by what. Record subsequent registered action
   calls in the same session rather than requiring new semantic event types.
6. Assess retrieving the latest applicable working-state/frame outcome from those
   records. A recorded invocation does not itself decide whether the user's
   current direction fits the frame; that judgment remains with the agent.
7. Plan for future workflow actions, including Change Initiate, to use the same
   invocation recording foundation. Do not assume the log automatically creates
   workflow authority or lifecycle completion.
8. Preserve a relationship to future telemetry without requiring a telemetry
   service to run ordinary actions.
9. Assess a committed governed receipt that attributes the actual mutation to
   its producing authorized action/workflow and scope, rather than committing
   the entire session record or merely the latest session state.
10. Return recommendations and an implementation sequence before code changes.

### Questions the advisor must resolve or present as explicit owner choices

- Does invocation logging replace the current accepted-state record, or initially
  observe it? How can latest-result lookup be correct without two conflicting
  sources of truth or an unnecessary event-sourcing architecture?
- What exact invocation/result contract makes state lookup reliable for success,
  reset, non-governed modes, refusal, partial persistence and unknown outcomes?
- What counts as an invocation, and how are a family command, selected action,
  variant, caller and parent call represented without manufacturing causality?
- How much storage generalization is required now, and what needs a concrete
  Change Initiate example before planning production integration?
- What belongs in a shared framework declaration versus family command/policy
  declarations? Are current command names preserved as adapters or revised?
- Should action YAML point to Markdown sources or contain the editable instruction
  text? Separate YAML definitions are required; the exact text-editing layout is
  a usability decision to challenge, not a new language requirement.
- What minimally adequate committed receipt replaces or augments today's snapshot,
  and how does it compose with existing governed-run records and native-session
  provenance? The receipt has not yet been approved.
- Which pieces remain in this change, which require protected-plan corrections,
  and which should become a separately governed dependency or subsequent change?

## Current implementation and evidence

Read the current [family configuration](../../../../.openspec-kit/config/agent-actions/governance.confirm-frame.yaml).
It is approximately 696 lines and contains the public interface, selected facts,
allowed effects, operations, failure fixes, private A–E observation profiles,
seven semantic action declarations, predicates, routes and effect contracts.
It has not been split.

The seven named actions are establishment, four healthy mode continuations,
after-establishment and recovery. Establishment uses one common procedure;
after-establishment selects the applicable mode section, with a placement section
when appropriate. Recovery uses the five existing known outcomes. Those outcomes
are necessary persistence facts, not a proposed new log-event vocabulary.

The default command reads validated state, refreshes its observation note,
selects the appropriate action, assembles declared source instructions/rules and
returns actual facts. It is not pure rendering. `establish` without `--state`
returns preparation instructions while retaining accepted state. With `--state`,
it validates and saves the supplied complete state under current guards, then
renders after-establishment. Reset is explicit clearing, not normal reassessment.
Snapshot writes the tracked frame projection; it does not stage or commit.
Catalog and supplied-data header/footer renderers have no session effects.

[Working session](../../../../.openspec-kit/lib/agent-action-runtime/working-session.mjs)
currently holds one accepted record and one observation note, with binding,
validation, generation, locking and atomic private writes. The note is refreshed
and does not form a history. Neither file stores current workflow progress.

[Working confirmation](../../../../.openspec-kit/lib/agent-action-runtime/working-confirm.mjs)
orchestrates facts, guarded effects and output. The
[family helper](../../../../.openspec-kit/lib/agent-action-runtime/governance-family.mjs)
validates finite declarations and renders source sections. Mechanical errors keep
codes and actual outcome; prescriptive recovery lives in declared sources, apart
from the narrow unavailable-source bootstrap.

The [fact catalog](../../../../.openspec-kit/config/agent-actions/facts.yaml)
defines observation contracts, suppliers, freshness, failure behavior and limits.
Facts are observations, not approval. The
[readable catalog](../../../../.openspec-kit/docs/generated/agent-action-facts.md)
is generated. `visibleFacts` controls displayed observations; `mechanicalFacts`
identifies checks and can overlap with displayed facts. `permittedEffects` names
allowed effect categories; there is no `permittedFacts` field.

The [runtime guide](../../../../.openspec-kit/docs/agent-action-runtime.md) and
[Operations](../../../../.openspec-kit/standards/operations-and-handoffs.md)
define current checkpoint semantics. A snapshot contains target and entry
provenance, not private session history, current workflow or acceptance.

The [agent journey](current-agent-journeys.md),
[paired machine capture](current-agent-journeys.capture.json),
[side-by-side action review](current-action-review.html) and
[projection source manifest](current-action-review.sources.json) preserve exact
captured bytes and source identity. The HTML shows seven actions and 16 actual
output samples beside their configuration/rules/facts/sources. Conversations are
authored illustrations. Partial-persistence examples use explicitly recorded
fixture instrumentation. They are not autonomous behavior or reliability proof.
The recorded affected group passed 46/46 at the corrected implementation; this
planning preparation does not claim a new runtime test execution.

## Recommended ownership boundaries to challenge

| Concern | Recommended owner | Boundary |
| --- | --- | --- |
| Invoke a registered action; load and validate sources | Shared runtime | Check declared eligibility; no semantic intent classifier. |
| Collect facts and assemble included/referenced rules | Shared runtime using shared catalogs | Family/action selects relevant context; do not dump all facts. |
| Render instructions, headers, footers and review projections | Shared runtime | Family/action owns content and meaning; pure previews do not mutate session state. |
| Record invocation inputs and immediate outputs | Shared runtime | Structured local framework-call log; no automatic native transcript ingestion. |
| Read/write validated session data safely | Shared storage mechanisms | Family defines schema, permitted transitions and authority checks. |
| Governance mode/frame semantics | Governance family and agent | User intent, scope and permission remain semantic judgments. |
| Workflow gates and progress | Owning workflow | Log entries are evidence, not an automatic next-step authorization. |
| Write a selected durable receipt/projection | Shared record mechanics; owning family/workflow payload | Keep session history outside Git; scope the receipt to producing work. |
| Stage, commit and verify attribution | Operations and owning workflow | No automatic commit authority from invocation or record writing. |
| Export telemetry or associate native sessions | Separately qualified adapter/work | Consume records without making external services critical to governance. |

Separate semantic instructions from the mechanics of transporting them. An
invocation can collect observations or execute a declared guarded effect before
serving its resulting instructions. Make those effects visible in configuration;
do not label a state-changing operation as a pure render or infer a write merely
because the model read an action.

## Proposed manageable configuration organization

The owner requires per-action files, not a public executable for each action.
Keep a small family index and finite explicit source references. A plausible
layout is separate action YAML/Markdown pairs, family command/effect policy,
private compatibility profiles, shared fact definitions, typed state/input/result
schemas, and only the shared capability declarations genuinely required now.

The already qualified bounded plan proposes seven action YAML files plus
`operations.yaml` and `observation-profiles.yaml` under
`.openspec-kit/config/agent-actions/governance/`. The later discussion proposed
shared/families/actions directories and a `framework.yaml`. Treat these as
candidate layouts, not two concurrently required registries. Recommend one
coherent layout, remove redundant declarations, and explain how a maintainer
finds and edits an action without understanding the whole engine.

Each action needs identity, purpose, source/sections/variants, typed input
provenance, included/referenced rules, visible/mechanical facts, applicable
mechanical effects or references, outgoing instructions and a bounded handler.
Prefer one shared action-definition contract with family-specific data schemas.
Reject unsafe paths, mismatched identities, unknown rules/variants and unsupported
effects before any write. Include all referenced definition sources in the
existing bounded source-integrity check. Keep human instruction text source-owned.
A–E are private compatibility identifiers, not owner-facing action names.

## Invocation log: the owner's simpler model

A record represents one framework invocation and its immediate result. The
following is an illustrative contract, not a final schema or captured output:

```yaml
invocationId: <unique call identity>
sessionSequence: <ordering under supported session rules>
startedAt: <observed time>
finishedAt: <observed completion time or unknown>
invokedBy: <observed caller kind and supported identity; unknown if unavailable>
trigger: <declared user-turn/caller/parent reference when actually available>
command: <family command, operation and exact argv>
action: <resolved named action and variant, if selection succeeded>
definitionSource: <checkpoint/source identity actually used>
input: <declared typed input and its source>
output: <actual produced immediate agent-facing output>
result: <structured immediate result, exit status and known persistence outcome>
```

Do not invent private tokens, automatic approval assertions or causal links from
matching timestamps. Do not make the runtime consume raw user messages to decide
intent. Inputs/outputs may contain sensitive project material: retain the safe
private-session boundary, define faithful handling of declared inputs, and keep
telemetry/export policy distinct from local runtime storage. If bytes are omitted
or redacted, disclose that instead of claiming an exact output record.

The record must distinguish the command asked for from the action actually
selected. One confirmation invocation selecting continue-governed is one call,
not a duplicated command record plus action record. A later establishment call
is another record. A standalone renderer/catalog review is an inspection
operation; assess whether it belongs outside the operational log so its current
purity and harmless owner inspection remain intact.

### Representative chain

1. Confirmation is invoked; its input/context and selected continuation output
   are logged.
2. The agent judges that current direction fits. No additional frame-transition
   invocation is needed. Existing workflow work can continue under its own gates.
3. If the direction needs a new frame, the agent invokes establishment preparation;
   that invocation and returned instructions are logged.
4. Any needed owner clarification or approval follows existing question rules.
   The log does not manufacture consent or require logging each human answer as
   a new action when confirmation legitimately continues without reinvocation.
5. The agent submits the qualified state. The command/result/output are recorded.
   The next confirmation retrieves the latest applicable known working state.
6. Later registered workflow actions add their own invocation/result records.

No additional invocation proves only that no additional framework call was
recorded. It does not prove the agent performed the requested work, complied with
instructions, or completed a lifecycle. Preserve this evidence distinction without
introducing an event taxonomy to fill in actions the runtime did not observe.

### Current state lookup

Honor the owner's intended lookup from the latest applicable recorded outcome.
Do not search only for the last non-null GOVERNED frame: a later reset or
READ-ONLY/OPERATE/DIRECT mode must supersede it. Distinguish a recorded frame
observation from a validated accepted-state replacement. A different family's
result must not overwrite Governance state merely because its invocation is newer.

Healthy continuation, establishment preparation, refused writes, successful
replacement, successful clear and failures after possible writes already have
finite machine outcomes. Make these outcomes sufficient for lookup without a new
semantic event language. Unknown/uncertain outcomes must not silently fall back to
an old frame and grant continued work. The owner conversation and current gates
remain authoritative for stop/revocation/scope judgments.

Compare these concrete storage choices proportionally:

- Log input/results beside the existing accepted record, with an explicit policy
  for disagreements and logging failures. This is a smaller migration but may
  duplicate authority and does not automatically satisfy log-based retrieval.
- Persist the authoritative accepted outcome in the invocation result record and
  derive current state from it. This can remove duplicate stores, but must define
  how a completed or interrupted invocation durably records a state change.
- Maintain a reconstructible current-state index only if actual lookup costs
  justify it; it must not become a second independently authoritative store.

Recommend the smallest correct choice. Resolve start-versus-completion recording,
interrupted calls, truncated writes, duplicate retries, concurrent invocations,
partial persistence and failure to log without requiring separate semantic events,
a broad replay engine, or a database. If one record needs a pending/final form,
explain why; do not quietly claim all invocations are captured by logging only
normal completions. Distinguish produced output from proven agent comprehension
or consumption. Preserve truthful partial effects and refusal of stale writes.

## Workflow reuse and telemetry

Use one realistic Change Initiate sequence to identify what reuse actually needs:
which registered actions exist, what inputs/results they have, how later work
finds the last applicable result, and which durable artifacts remain authoritative.
The current skills are written workflows, not proof that every internal step is
already a separately invokable runtime action. Do not turn the example into a
project-wide conversion, stored scheduler cursor, arbitrary action graph or a
requirement to persist all current phases in the Governance frame.

The active `change/collect-agent-session-telemetry` plan, inspected at
`95b2b28d7a8c3d74dc217d53084e0eea8c21c3cd`, is now primary integration context.
Read the [alignment assessment](telemetry-alignment-assessment.md) and the
[byte-exact complete change-local planning snapshot](telemetry-plan-95b2b28d/README.md).
The source branch's older published tip does not contain its latest corrections.
The snapshot supplies those corrections without merging or changing that branch.

Preserve telemetry's optional project-policy boundary, credential filtering before
copies/sends, native source IDs/cutoffs, factual Git creation independent of
Governance meaning, later authoritative interval-bounded interpretation, finite
retention and bounded collector ownership. Framework logs can supply structured
metadata but do not replace native evidence or create a mandatory telemetry
dependency. Operational state and optional telemetry failure behavior differ.

The [durable session provenance opportunity](../../../../improvements/features/durable-agent-session-provenance/improvement.md)
remains historical related advisory context, not the current telemetry plan.
No hidden reasoning/replay claim, capture/export authority, new collector platform
or telemetry implementation follows from this proposal. The external advisor must
recommend exact cross-change owners, compatible seams and independent sequencing.

## Commit receipt: a bounded projection, not a full session dump

The proposed receipt attributes committed mutations to producing authorized work.
It differs from current state: a session can change frames after producing work,
and a commit may contain contributions from multiple governed workflow runs.
The latest frame alone cannot reliably attribute all those contributions.

Assess a minimal record of producing workflow/action invocation or run references,
target, actual authority/provenance and scope applicable to that work, immutable
base, committed paths and existing plan/review/evidence references. Source claims
must be inspectable. Invocation alone is not proof that a mutation occurred; state
which contributions are mechanically observed and which are workflow assertions.

Keep the full private session log and native transcripts outside the repository.
Do not expose private binding identifiers merely to create a durable locator. The
receipt must remain useful under its stated evidence promise even when a private
session log is not retained or accessible; qualify any dependency on external
retention explicitly. A content digest binds bytes, not authentic consent,
correctness or acceptance. Never infer authority from the presence of a receipt.

Snapshot writing remains separate from staging/committing. A receipt within a
commit cannot contain the final hash of that same commit; Git provides its content
association. Verify the committed blob after the workflow commits. A subsequent
local log/adapter association may reference the final commit. Compare extending
today's snapshot with using existing governed-run records before adding a sidecar,
trailer, new ref or universal receipt system. Existing Operations currently
prohibits those additions; a chosen replacement needs a qualified policy correction.

## Owner review projection and source provenance

Provide an on-demand inspection view for each action/variant and context:

- Exact delivered instruction output, plus typed input/result and actual facts.
- Included rules in their actual rendered position; referenced rules separately
  expanded for owner review, not mislabeled as automatically injected output.
- Exact action YAML and source sections, shared/family configuration and schemas.
- Invocation steps and state/record effects, their conditions and handler sources.
- Source file/section, checkpoint/hash and fact supplier for each element.
- Applicable failure-fix sources and known-outcome recovery variants.

Review should be possible without changing accepted state or adding operational
log entries. Preserve the existing distinction between source catalog, pure preview
and actual captured invocation. Refresh current captures/projections after actual
runtime/source changes; retain historical hashes and authored-dialogue limitations.

## Requested external planning result

Return a substantive assessment and a concrete sequence, not just agreement with
this proposal. Challenge its lower bound against the actual current code and plan.
Use the owner's simple invocation log as the starting point; identify every
additional mechanism that is necessary and explain the exact requirement it serves.

For each proposed delivery unit provide the outcome, prerequisites, canonical
owner/change placement, affected source/plan/spec/docs paths, detailed tasks,
acceptance criteria, minimal proof, compatibility/migration/recovery, stop condition
and next handoff. Identify which units can be independent, which need ordered
integration, and how the current incomplete change can reach a truthful review
checkpoint without absorbing an unbounded framework rewrite.

The result must include a recommended file layout and representative action YAML,
invocation/result log contract and state-lookup examples, operation-ownership table,
receipt design alternatives and recommended minimum, source-projection requirements,
concrete proposed plan/spec/scenario/task edits where justified, and preserved
versus invalidated evidence. Include an owner-readable summary and explicit
remaining choices rather than silently deciding broader scope.

## Boundaries and receiving conditions

Preserve the clearer source-owned instructions, compact healthy context, single
public Governance family, finite routes/variants, factual branch semantics,
READ-ONLY standalone discussion, explicit OPERATE/DIRECT scope authority,
informed DIRECT implications, provenance for additional approval, same-target
entry reconciliation, current-workflow ownership, strict safe session binding,
generation/freshness, truthful partial persistence and independent workflow gates.

No implementation, live-model dispatch, Human Acceptance, merge, completion,
archive, Issue closure or telemetry capture/export is authorized by this proposal.
The external advisor owns read-only assessment and detailed advisory realization.
Local Plan Review Stage 2 owns disposition; Change Update and subsequent Plan
Review own any selected protected-plan correction; the qualified execution owner
owns implementation only after the owner planning discussion is resolved.

The local receiver must verify exact checkpoint/successors, worktree/session,
actual task state and excluded dirt; retrieve all returned advisory content before
disposition. Reopen only conclusions invalidated by actual host differences.
Historical captures remain evidence, not claims about a revised runtime. Current
live-proof obligations stay open; preparation is not execution. The uncommitted
`evidence/cws-prepared-agent-journey.md` owner edit is excluded from this proposal
and from the external inspected checkpoint.

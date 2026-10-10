> Current controlling realization: [current design](../design.md), [current proposal](../proposal.md), [delivery tasks](../tasks.md) and the [approved external Stage 1 realization](../findings.md#external-s1-simplification-return-2026-10-05). Earlier conflicting packet/procedure/action-count material in this support is historical. The owner feedback inventory and source audit remain preserved below; they do not override the latest approved correction.

# Current support status — packet 02

The accepted session-scoped realization below controls this support file. Earlier
proposal sections remain historical inputs, including the unadopted receipt idea.
No earlier execution authority survives packet 02’s explicit planning stop.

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

[Working session](../../../../../.openspec-kit/lib/agent-action-runtime/working-session.mjs)
currently holds one accepted record and one observation note, with binding,
validation, generation, locking and atomic private writes. The note is refreshed
and does not form a history. Neither file stores current workflow progress.

[Working confirmation](../../../../.openspec-kit/lib/agent-action-runtime/working-confirm.mjs)
orchestrates facts, guarded effects and output. The
[family helper](../../../../../.openspec-kit/lib/agent-action-runtime/governance-family.mjs)
validates finite declarations and renders source sections. Mechanical errors keep
codes and actual outcome; prescriptive recovery lives in declared sources, apart
from the narrow unavailable-source bootstrap.

The [fact catalog](../../../../../.openspec-kit/config/agent-actions/facts.yaml)
defines observation contracts, suppliers, freshness, failure behavior and limits.
Facts are observations, not approval. The
[readable catalog](../../../../../.openspec-kit/docs/generated/agent-action-facts.md)
is generated. `visibleFacts` controls displayed observations; `mechanicalFacts`
identifies checks and can overlap with displayed facts. `permittedEffects` names
allowed effect categories; there is no `permittedFacts` field.

The [runtime guide](../../../../../.openspec-kit/docs/agent-action-runtime.md) and
[Operations](../../../../../.openspec-kit/standards/operations-and-handoffs.md)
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

## Packet 02 accepted session-scoped realization

This section is the executable planning source for the October 4 owner packet
02 correction, as amended by the owner-approved PR-01/PR-02 receipt on October 5.
The immutable 7bc2c343 checkpoint preserves the superseded file-store realization. Earlier proposal sections are historical where they conflict.
Proposal owns outcome/proof; design owns architecture/documentation; deltas own
requirements; tasks own delivery index. This support carries detailed realization,
source inventory, passage map and cutover, not another specification owner.
Advisor inspected CGF 40984bd52bfd2cd5dae4e502ec83028c9a4bb791, published main
a78eeff78fee987cce610a730775bcf48774a460 and telemetry planning snapshot
95b2b28d7a8c3d74dc217d53084e0eea8c21c3cd. Current owner direction controls
conflicting earlier advice. This is planned work; no corrected runtime exists yet.

### Accepted contract R1–R11

1. **R1 — Per-turn judgment and sessions.** Serve applicable bounded confirmation
   context for every new owner message except a direct answer properly continuing
   unfinished frame confirmation. The agent judges current authentic direction,
   restrictions and evidence. Verified same-native-session/repository/worktree
   resume may use matching history as context. New sessions, forks/tree branches,
   changed worktrees or unverified bindings establish their own determination.
   Neither repository files, old logs nor Phoenix activate a frame. Authentic
   durable direction can evidence an already sufficient grant; do not require
   repeated owner permission merely because the session is new.
2. **R2 — Four modes, no reset.** Successful determinations have only GOVERNED,
   OPERATE, DIRECT or READ-ONLY; GOVERNED alone carries target/entry/provenance.
   Other modes have no arbitrary scope/authority/frame. Changed meaning is a new
   determination. No clear/reset transition, cleared state or automatic old-frame
   restoration exists. Missing history, pending questions and interruptions are
   knowledge conditions, not a fifth mode or permission to continue.
3. **R3 — History is context.** Keep bounded private session action invocations and
   immediate results, not a mutable accepted-frame database/cache, observation
   note, semantic generation, cross-session registry or authority replay engine.
   On-demand projection distinguishes submitted determinations, served
   instructions, observations, errors and missing outcomes. Repository/task/log
   status and digests prove neither consent, applicability, work nor acceptance.
4. **R4 — One healthy call.** Record each actual command, selected action and
   immediate output. A healthy unchanged turn needs one ordinary invocation,
   without logging-only acknowledgment/result/receipt calls. No later submission
   is not evidence of inheritance, compliance, work or workflow completion.
   Preparation and changed/initial submission remain separate real invocations.
   Direct pending-question answers create no synthetic invocation.
5. **R5 — One shared serving path.** Reuse/extract finite safe loading, validation,
   declared fact/rule resolution, readable/structured rendering, local invocation
   identity and immediate recording. Governance owns selection, four-mode/frame
   meaning, its payload validation and source-owned instructions. Instructions in
   a result do not justify a second engine. Keep the existing public family;
   introduce no dynamic loader, executable YAML or generic public executor.
6. **R6 — Truthful effects.** Rendering supplied context is pure; ordinary serving
   may read facts/history and write its invocation. Report actual/partial effects,
   separately from permitted effects and possible later agent actions. Catalog
   and preview have no session directory/history/lock/model/network/project
   effects. A READ-ONLY determination does not make record IO itself pure.
7. **R7 — Bounded contextual history.** Pi owns native custom-entry persistence,
   ordering and lifetime. OSGK entries/projections are bounded to 64 KiB each.
   Missing, malformed, failed, unrecorded or ambiguous history disables reuse/
   recovery and requires fresh determination; it never blocks otherwise valid
   current semantic confirmation. Disclose recording status/durability separately.
   No OSGK expiry/quota/cleanup/transaction subsystem or second store is selected.
   Interrupted results stay unknown, no old authority revives and no effect replays.
8. **R8 — No mandatory checkpoint file.** Confirmation does not discover, require,
   write, refresh or verify .osgk/governed-frame.yaml or a replacement receipt.
   Canonical lifecycle scope/evidence/checkpoint/review/acceptance duties remain.
   Historical Git snapshots stay historical; durable relied-upon results belong
   to their lifecycle owner rather than indefinite private-history retention.
9. **R9 — Inspection and preservation.** Seven manageable action YAMLs, one small
   index and one owner per schema/catalog. Pure review shows exact produced or
   captured instructions, declared/actual inputs/results, sources, included versus
   referenced rules, fact suppliers and actual versus permitted effects. Label
   synthetic previews explicitly. Preserve settled instructions except the
   passage contradictions listed below; exact-output checks do not prove reading
   or semantic comprehension.
10. **R10 — Pi through Paseo.** Pi is the only qualified product target, initially
    the owner's actual Paseo route. Pin native session/call/tree public interface
    separately from Paseo process/agent identity. Restart alone proves neither a
    new Pi session nor resume. Unverified identity visibly disables reuse/correlation and requires fresh context;
    only missing facts actually required for current determination stop confirmation. Semantic
    contracts remain harness-neutral; private adapter context may name Pi. Codex
    maintenance is neither parity support nor Pi proof; never spoof Pi identity.
11. **R11 — Telemetry seam.** Expose a versioned sanitized invocation/result
    projection to separately owned optional telemetry; CGF neither exports nor
    queues network content nor duplicates native transcripts. Telemetry projection
    failure and native history-write failure cannot invalidate an otherwise valid
    current determination; their availability/status is reported separately. Phoenix is never current-context input.

### Shared serving and definitions

Retain `.openspec-kit/config/agent-actions/governance.confirm-frame.yaml` as the
sole family index. Its children are governance/establish-frame.yaml,
continue-governed.yaml, continue-operate.yaml, continue-direct.yaml,
continue-read-only.yaml, after-establishment.yaml and recover-result.yaml, plus
operations.yaml for actual finite command/effect contracts. Retire observation-
profiles.yaml from the planned layout unless inventory proves an actual remaining
consumer; A–E alone are not semantic action identities and earn no second owner.
Each declaration gives purpose, instructionSource, allowed finite variants,
input/result contract, visible/mechanical facts, included/referenced rules, allowed
actual-effect handler and readable source locator. Validate safe ordinary local
paths, duplicate IDs, child/family agreement, supported fields, finite handlers,
known schemas/facts/rules and every child source identity before operational IO.

Keep action.mjs loader and structural contract, template.mjs substitution and
render.mjs pure presentation as shared owners. Extract generic serving from
working-confirm.mjs into action.mjs orchestration; governance-family.mjs owns only
family selection/variants. interfaces.mjs owns finite dispatch and interchange,
routes.mjs existing entry-route validation; no second registry/engine. Reuse
safe-files.mjs and records.mjs low-level mechanics; do not force unrelated record
consumers to adopt Governance history. Reconcile working-session.mjs/session.mjs callers to contextual projection and
binding only; native persistence belongs to the Pi adapter in the existing
extension. Remove exclusively obsolete state/note/path helpers after caller
inventory, retaining safe-files/records mechanics for unrelated owners. Runtime invocation/history schemas are shared; frame/working-state/input
schemas keep the four-mode semantic payload where accurate. Rename only obsolete
private record/result contracts after all direct callers are reconciled.

### Record, lookup and submission

The shared compact JSON-shaped contract is `osgk-action-invocation/v1`; the Pi
adapter persists it as `customType: osgk.action`. Fields: runtime invocationId,
action/schema version, requested family/operation, resolved action/variant and exact
loaded source identity, observed timestamps, native session/call and native result
reference (null with reason if unavailable), separately observed Paseo identity,
bounded declared inputs/facts, priorDeterminationRef if safely available, structured
immediate result, output byte length/digest or bounded native result reference,
actual effects and recording availability/durability. Native entry ID/parent/time
supply ordering; do not allocate a second persistent sequence. No private binding
value becomes a semantic authority field or public receipt. Do not retain raw
conversation, arbitrary shell commands, environment dumps, credentials or reasoning.
Native tool history owns complete rendered output; do not duplicate it in the
custom entry. Omission/redaction/reference/digest labels must not claim exact capture.

The ordinary trusted wrapper delegates upstream bash once. The runtime supplies
its declared result through the same structured CLI transport used for typed
outputs; qualify the result round trip with a deterministic non-model fixture
before integration support. Do not infer structured results by scraping prose.
If the actual ordinary wrapper cannot carry that typed result, return the exact
reverse-transport gap to Stage 2; compare a minimal bounded result side-channel
before considering any fallback store. This is a qualification stop, not permission
for the executor to build another persistence engine or silently redesign transport.

Read only OSGK custom entries through native getBranch(). Project the latest
matching Governance determination and later relevant uncertainty, never search
backward past a later DIRECT/OPERATE/READ-ONLY result. Unrelated actions do not
replace Governance context. New/fork/tree/reload/unverified bindings establish
fresh; historical branch entries remain history, not activated authority. No
separate current-state/cache/observation note/registry is written. Unknown or
unavailable history disables reuse and recovery, not valid current confirmation.

Healthy retrieve produces `kind: instructions-served`, candidateMode if available,
`determination: null`, `semanticApplicability: not-recorded`. Invocation completion
claims no semantic applicability, agent work or workflow completion. Submission
produces a validated full four-mode determination and after-establishment output
in the same immediate result. `determination-recorded` may be used only when native
recording is known; otherwise use the same semantic payload with explicit
historyRecorded false/unknown and a reason. A failed append does not erase the
valid current result or create a second accepted-state write.

Preparation and submission remain actual separate calls where needed. Preparation
can retain facts/source identity for diagnostics and stale comparison, but is not
a transaction token. Submission directly checks complete current semantic input,
required repository/worktree/branch facts, target/entry compatibility and loaded
source integrity. Available stale/conflicting preparation rejects stale submission;
missing/unverified preparation serves fresh preparation or permits full current
validation. Unsupported overlap cannot select an arbitrary latest record. No
model-copied hash/generation token or log-driven workflow scheduler is introduced.

### Pi binding and host boundary

Pinned inspected Pi is `@earendil-works/pi-coding-agent` 0.84.4. Public declarations
are dist/core/extensions/types.d.ts and dist/core/session-manager.d.ts in that
installed package; docs/environment-variables.md and docs/extensions.md describe
native shell metadata. `session_start.reason` distinguishes startup/reload/new/
resume/fork; session_tree reports old/new leaf IDs. Readonly session manager
exposes getSessionId/getSessionFile/getLeafId/getBranch. Tool execute receives
native toolCallId and context. Native shell injects PI_SESSION_ID/PI_SESSION_FILE
but not native call/tree identity. This source inspection supports adapter design,
not actual route qualification or permission to read transcripts. Public
appendEntry<T>() persists non-model-context extension data; getBranch() selects
active native ancestry. Use these APIs instead of a separately keyed file store.

Use the existing `.openspec-kit/pi/package/extensions/index.ts` integration to
wrap Pi's existing `bash` tool without changing its command semantics. Register
one bounded wrapper using the public `createBashTool(ctx.cwd, {spawnHook})` API;
its execute(nativeToolCallId, parameters, signal, onUpdate, ctx) delegates to that
same upstream tool with the same parameters/cancellation/updates. At spawnHook,
remove any inherited OSGK adapter value and inject one bounded
`OSGK_PI_ACTION_CONTEXT` envelope derived from ctx.sessionManager and current
session events, not model parameters. The ordinary CLI consumes this private
adapter envelope with selected Pi source/version/launch validation. It is not
written as a note or accepted-state file. The envelope holds schema
`osgk-pi-action-context/v1`, native session ID/file/header ID, call ID, cwd,
leaf/branch ancestor IDs (IDs only), event reason and forceFreshContext flag.
Native source and invocation context must agree; raw conversation contents are
not read or logged. The bridge never writes Codex variables or takes IDs from
semantic input. The trust boundary is the qualified same-user native Pi tool,
not cryptographic authentication against hostile code that can replace that
user's extension or process; IDs and envelope validity grant no owner authority.

Maintain session event classification in the live native adapter; new/fork/tree
sets forceFreshContext until a successful fresh determination result on that
branch. On every Pi process startup/reload or session-start resume event, require a
fresh determination while retaining matching history as inspectable context.
This conservative initial policy avoids claiming an undetected pre-restart tree
transition is safe. Same live native session after a pause/reattach may reuse
matching context only when no new/fork/tree/session-start event intervened and
the branch anchors remain verified. A future relaxation requires reviewed native
proof, not an extra adapter epoch/cache/note store.
No persistent adapter cache/epoch store is added. The optional native file identity
must be genuine at the qualified Pi boundary; unavailable or ephemeral history
disables reuse/recovery and takes fresh context without fabricating disk persistence. The bridge adds no automatic confirmation hook,
model invocation, command parser, second executor or raw transcript capture.
Native branch metadata exceeding the bounded envelope is unverified and requires
fresh determination. Keep the envelope at most 64 KiB; never truncate ancestry
and claim a verified resume. Runtime invocation identity stays separate.

Preserve the ordinary `./osgk governance.confirm-frame` command and one native
bash tool call per healthy turn. Plain unbridged CLI does not invent native call
identity. A Pi support claim requires the project-trusted wrapper and pinned source.
Unavailable identity/history disables same-session reuse and reports a route fix;
fresh determination remains possible if all required current facts are established. This wrapper's
transport and finite envelope are settled here, rather than left to Execute.
On fork/new/tree switch, require fresh determination. On native pause/reattach within the still-live same session, reuse only verified
matching session file/header ID, canonical cwd/worktree and native branch ancestry
of the relevant recorded anchor; process-start or session-start resume takes the
fresh-determination path above. Inspect native IDs/parent
relationships only; do not copy message bodies. Missing anchor, rewind, ephemeral session or unverifiable source uses fresh
determination/refusal as appropriate. Verify that the recorded native call result
is on the active branch using only tool-result identity metadata, never copied
message bodies; a pre-call leaf anchor alone does not prove result visibility.
Compaction alone may preserve matching context when the branch link is verified;
otherwise establish fresh. No fork propagation or epoch authority registry.
A Paseo restart is not a Pi event. Paseo agent/process may change on verified
resume: record actual orchestration identity separately instead of forcing new
semantic session. Unverified direct CLI identity reports unavailable correlation/reuse and a
specific Pi-route fix; it does not infer identity from files/history or block a
fresh determination solely because optional history is absent.

Current-host read-only facts: Paseo 0.8.0 reports Pi provider Ready, binary pi,
version 0.84.4; the receiving session is actually Codex in the canonical CGF cwd.
This does not qualify a native Pi call. Initial target remains that existing Paseo
Pi provider with project-trusted canonical extension, on this Ubuntu host.
The native one-session fixture must verify actual ordinary launch/RPC, wrapper
loading, compatible extension generation and branch/call transport before product
support is claimed. A contradiction reopens adapter/cutover through Stage 2 only;
it does not authorize a fallback engine, standalone matrix or identity spoofing.
These are qualification observations, not unsettled architecture choices or an
instruction to launch a session merely to receive this packet.

### Failure, limits and cleanup

Pi owns native session persistence and lifetime. Delete the prior 30-day inactivity,
64 MiB/session, 256 MiB/user, 1 MiB/record, aggregate locks, directory scans and
opportunistic cleanup design; it remains historical at 7bc2c343. No second OSGK
session file or native transcript copy is introduced. Shared file safety remains
with actual existing filesystem consumers, not an invented history subsystem.

Choose a 64 KiB serialized UTF-8 custom-entry bound and 64 KiB relevant projection
bound, including schema/metadata. An oversize entry is not appended and its valid
current result discloses recording false with reason. An oversize/incomplete history
projection is unavailable for reuse; never truncate into apparently complete
context. Project selected relevant structured entries only. No dependency pinning,
cleanup service, daemon or permanent archive belongs to CGF.

Separate semantic success from history availability: `historyRecorded` true/false/
unknown and explicit durability qualification/reason. Pinned append success can be
in-memory before the first assistant entry. Write failure can leave an in-memory
entry; a post-write listener can throw after persistence. Treat ambiguous history
as unknown for reuse, do not add transaction/exactly-once recovery. If current
owner input, required facts, source integrity and semantic validation suffice,
return the valid current determination even if append fails. Next confirmation
establishes fresh when a safely matching result cannot be recovered. Revocation
and current restrictions still apply; absent history never revives permission.

Lost stdout with an actually available matching custom/native result may support
explicit recovery without replay. If both are unavailable the result is unknown
for recovery. Future mutating actions need their own partial-effect/idempotency
contracts; native custom entries are contextual observation, not a transaction.
Only an unsafe/missing fact required for the current determination stops semantic
confirmation. Telemetry failure is a separate observational availability.

### Telemetry projection and correlation

Expose the shared versioned immediate-result envelope at a local consumer boundary.
Telemetry owns authorized copying/filtering/native capture/export/queue/server,
retention and product views. CGF provides private same-session invocation and
determination references plus exact available source association; optional
canonical-content digest denotes equal bytes only. Full-frame hashes and paths
are not automatically anonymous and must be filtered by the telemetry owner.
No telemetry endpoint/config/storage is written by CGF. Projection failure is
observationally unavailable, not action failure after local success. Native record
failure is reported without invalidating a valid current semantic result. Packet 03
should consume these same structured custom entries plus separately owned native
telemetry, not a duplicated OSGK database. Never query Phoenix for a frame.

### Passage preservation map

Freeze all seven procedure sources and the selected shared sections at the run
base, with exact SHA-256 table below. Outside these contradictions, preserve bytes
where practical; any newly discovered contradiction reopens only its passage.
No global substitution of state, renamed action inventory, style cleanup,
full-document rewrite or universal healthy reminder is authorized.

| Old source / passage | Concrete contradiction | Smallest replacement | Preserved decision-bearing meaning |
| --- | --- | --- | --- |
| governance-establish-state.md / Introduction, “Keep any recorded state…” | Implies a separately mutable state owner | “Keep the prior determination as context while resolving the proposed update.” | Pending resolution never authorizes affected work; approval still comes first |
| Same / step 6 “complete state” | Submission now records a result | “complete determination”; keep exact semantic JSON and establish --state command | Mode/target/entry/provenance shape and sufficient existing approval |
| governance-confirm-governed.md / Entry | NONE: current frame may describe last determination as context | Preserve entire Entry section | Related questions, restrictions, entry versus actual workflow and independent gates |
| Same / Discussion legacy nullable | No storage contradiction in compatibility prose | Preserve; omit legacy example from owner normal journey | Standalone READ-ONLY and no legacy workflow permission |
| governance-confirm-operate.md / Common | NONE | Preserve all text | Actual accepted-purpose scope and permission, no repeated approval |
| governance-confirm-direct.md / Common “recorded mode” / “Stored mode” | Could imply mutable cache | “previously determined mode” / “The mode” only if presentation claims cache authority | Informed bounded choice, added protected implications and all effect/placement safeguards |
| governance-confirm-read-only.md / Common | NONE | Preserve all text | Standalone discussion, related-work mode and no project effects |
| governance-after-establishment.md / mode sections “recorded” | “recorded” must not make persistence a semantic prerequisite | Preserve conditional initial/current/uncertain branches and mode sections; separate current determination from history availability | No unconditional entry restart; current restrictions and sufficient approval |
| governance-recover-result.md / Common, Unchanged | State-write outcomes are obsolete | Distinguish semantic refusal, valid current result with unavailable history and actually recoverable native result; recover actual invocation result | Stops, truthful effects and no blind retry |
| Same / Cleared | Removed operation/outcome | Delete this section and its variants/routes | No resurrection or rollback; uncertainty stops reliance |
| Same / Established | Separate state/note refresh no longer exists | Valid determination with output unavailable; inspect an actually available native result or establish fresh, never resubmit automatically | Known partial outcome and workflow-owned restoration |
| Same / Uncertain | Reset/state write outcome obsolete | Interrupted or unavailable native result is unknown for recovery; establish fresh without replay or old permission | Uncertainty does not prove success or permission |
| Same / Incompatible | Old record/note are not new history | Preserve old bytes; fresh supported Pi binding/context; no migration/identity spoofing | Owner-started recovery, safety and immediate restrictions |
| governed-routing.md / mode/target/entry/approval sections | Mutable state wording only where it implies current authority | Explain prior determination as context and changed result as new history record; no reset/clear route | Four modes, independent gates, authentic sufficient approval, holds/revocations |
| workflow-rules.md / declarations/footer | Codex-through-Paseo renderer claim becomes false product route | Pi qualified route, same pure renderer/fields; leave declaration/footer semantics | Every-turn wait, no parallel dependent work and pending-confirmation exception |
| operations-and-handoffs.md / Checkpoint one governed workflow run, snapshot paragraphs | Mandatory snapshot/verification/successor dependency removed | Current applicable owner scope and canonical workflow evidence; ordinary explicit-path checkpoint, no frame receipt | Trusted lineage, contribution evidence, review/acceptance/publishing and reliance immutability |
| harness-workspaces.md / actual-session check | Paseo placement is still independent; no frame transfer | Correct only supported Pi/Paseo fact references if necessary | Actual cwd/worktree gates; no agent launch or automatic frame transplant |
| AGENTS.md + templates/agents-block.md managed block | NONE in current per-message trigger | Preserve synchronized trigger and exception; update only actual changed runtime references | Confirmation awaited before dependent work; failures stop |
| docs/agent-action-runtime.md / Commands, storage, checkpoint, recovery | Old note/state/reset/snapshot/Codex contract | Exact new commands/effects/history/Pi path and bounded recovery | Inspectable ownership, safeguards and honest evidence limits |
| docs/install-or-upgrade.md / runtime activation paragraph | Installation must not create history; old note/reset text false | Installation effects versus first qualified Pi operational record; no owner-file purge | Safe managed projection, no global trust/package/auth effects |

### Resolved mutation manifest C01–C20

All implementation paths below are planned, not authorized writes in packet 02.
Recursive directory mentions grant no extra scope. Exact task locators are in the
current tasks.md 38–44; all children use the stable D01–D07 obligations.

| ID | Exact surfaces / treatment | Task |
| --- | --- | --- |
| C01 | proposal.md current outcome and sole Evidence and Acceptance Plan; mark predecessor sections historical | 38.1, 43.1 |
| C02 | design.md current controlling architecture and sole Documentation Plan; retain predecessor text historically | 38.1, 44.1 |
| C03 | specs/agent-action-runtime/spec.md state/history/serving/record/purity/Pi/proof requirements; no native transcript duplication | 38.1, 39–43 |
| C04 | specs/governance-action-qualification/spec.md selected suppliers/binding/source contract; keep lifecycle admission outside facts | 38.1, 40–41 |
| C05 | specs/governed-work/spec.md session/new-session/snapshot changes; preserve accepted scenario sets and refined semantic boundaries | 38.1, 41–42 |
| C06 | tasks.md, plan-review.md, evidence.md, findings.md ledger/supersession/disposition/proof, no historical pass relabeling | 38.1, 43.1, 44.1 |
| C07 | existing evidence/action-framework-owner-proposal.md, this section including passage/hash/host/manifest/proof/cutover detail | 38.1, 44.1 |
| C08 | config/agent-actions/governance.confirm-frame.yaml; eight explicit governance/*.yaml children listed above, optional profiles excluded without a consumer | 39.1 |
| C09 | seven config/agent-actions/procedures/governance-*.md paths in freeze below, only permitted passage changes | 41.1 |
| C10 | lib/agent-action-runtime/action.mjs, governance-family.mjs, interfaces.mjs, template.mjs, render.mjs, routes.mjs; bin/governance-confirm-frame.mjs, bin/osgk.mjs; pi/package/extensions/index.ts metadata bridge | 39.1, 39.2, 40.1 |
| C11 | lib/agent-action-runtime/working-confirm.mjs, working-session.mjs, session.mjs: contextual lookup/binding and old state/note caller retirement; pi/package/extensions/index.ts owns native append/read; safe-files.mjs/records.mjs retained for actual other owners, no new history filesystem | 40.1–40.3, 41.1 |
| C12 | lib/agent-action-runtime/facts.mjs, config/agent-actions/facts.yaml, docs/generated/agent-action-facts.md; retire checkpoint.frame as confirmation input, runtime.codex-paseo → qualified Pi supplier | 40.1, 41.1 |
| C13 | config/agent-actions/schemas/governed-frame.schema.json, working-state.schema.json, working-state-input.schema.json keep semantic shape; retire working-state-record.schema.json; reconcile working-confirmation-result.schema.json and observation.schema.json; add compact harness-neutral action-invocation.schema.json, action-invocation-result.schema.json (separate semantic success/recording status), action-history-context.schema.json; contracts.mjs | 39.1, 40.2 |
| C14 | lib/agent-action-runtime/snapshot.mjs and exclusively owned snapshot exports/contract in interfaces.mjs/facts.mjs/working-confirm.mjs/action.mjs; delete source .osgk/governed-frame.yaml only at qualified correction cutover | 42.1 |
| C15 | standards/operations-and-handoffs.md checkpoint section; docs/governed-git-lineage.md only if direct references become false | 42.1 |
| C16 | standards/governed-routing.md, workflow-rules.md, harness-workspaces.md; AGENTS.md, templates/agents-block.md managed parity only for actual contradictions | 41.1, 42.2 |
| C17 | docs/agent-action-runtime.md, docs/getting-started.md, docs/install-or-upgrade.md, .openspec-kit/README.md, docs/README.md kit map, distribution.txt (recursive payload boundary unchanged), bin/osgk-updater.mjs managed enumeration/removal only if fixtures expose a needed correction; bin/osgk-upgrade.mjs delegates unchanged; scripts/osgk-release-bundle.mjs enumeration remains source-owned | 42.2, 44.1 |
| C18 | tests/agent-action-runtime.test.mjs, governance-fact-catalog.test.mjs, confirm-frame-eval.test.mjs, distribution-boundary.test.mjs, osgk-updater.test.mjs, osgk-release-bundle.test.mjs, governed-workspace.test.mjs; scripts/confirm-frame-eval.mjs, confirm-frame-paired-run.mjs, test-inventory.mjs; docs/testing.md; replace planned file-store quota/expiry/aggregate-lock suites with native entry/branch/failure fixtures | 43.1–43.2 |
| C19 | evidence/current-agent-journeys.md, current-agent-journeys.capture.json, current-action-review.html, current-action-review.sources.json; scripts/confirm-frame-review-projection.mjs | 39.2, 44.1 |
| C20 | Telemetry 95b2b28d lineage and copied snapshot read-only; no server/downstream production-action writes | 44.2 |

C17 inventory resolves the managed owner to bin/osgk-updater.mjs and release
enumeration to scripts/osgk-release-bundle.mjs. No lib/payload.mjs, lib/install.mjs
or lib/updater.mjs exists; no helper addition is planned. Recursive distribution
already includes children; no distribution boundary change is needed. The
updater rejects .osgk paths as outside its managed namespace, so an installed
owner frame file is not a managed deletion target. Reuse that safeguard. No installed owner file,
telemetry file, accepted spec, roadmap, upstream generated skill, credential,
provider/model configuration or general workspace system enters this manifest.
The native adapter signature is settled above; actual ordinary launch and
installed trust are bounded qualification prerequisites, with contradicted facts
returning only their affected conclusions to Stage 2.

### Proof map and historical supersession

| Obligations / claims | Current proof source and planned completion | Historical disposition |
| --- | --- | --- |
| R1, R2, R4; D04 | AE3 integrated actual Pi journey plus focused residual observations; deterministic records never prove agent compliance | Previous algorithm/approval discussions useful only for unchanged semantics; no old canary count adopted |
| R3, R6, R7; D03 | AE2 focused native append/read/branch/reload/context-exclusion/compact-bound/lost-output/failure fixtures and actual route qualification | State/note generation/CAS/cleared-state proofs superseded, not passed for history |
| R5, R9; D02 | AE1 finite child/source/schema loader and existing shared renderer; final complete output review and pure projection | Unchanged parser/path/render facts reusable only with exact code/assumption match |
| R8; D05 | AE4 removal/consumer/install review and coherent cutover; historic blobs remain inspectable | Snapshot verification and successor-frame dependencies superseded; old Git safety remains useful |
| R10; D01 | AE2 deterministic adapter fixtures then AE3 separately authorized one native Pi/Paseo journey | Codex-only output cannot qualify Pi; source inspection cannot prove actual route |
| R11; D07 | AE5 versioned sanitized seam, unavailable consumer isolation and telemetry receiving reference | Copied telemetry plan is evidence, not adopted production capture |
| D06, D07 | AE5 OpenSpec/direct deltas, distribution/generated/link/scope checks; final evidence gap map and stable candidate | 241/255 and prior green totals are no corrected completion estimate |

Task 1–37 ledger at the immutable run base remains historical. Checked units retain
their original delivered meanings; unchecked 28.10, 29.9–29.12, 30–33 residue,
33.8 and 37.1 are superseded/reconciled by current 38–44 obligations where their
underlying claim remains needed. Nothing is retrospectively checked. Task 29
history, Task 28 missed entry/T10 timeout, invalidated-before-dispatch Canary A,
old three-canary/private-generation/snapshot protocols, captures and failure labels
remain intact in Git and evidence.md. Later authentic workflow restoration remains
an actual observation gap, not an authored conversation success. HA1–HA3 retain
history but their prospective observations use the current proposal; no acceptance.

Use one integrated current Pi journey, covering actual ordinary one-call
continuation, changed determination, genuine resume, fresh/fork/tree/worktree
contexts, sufficient durable grant versus absence/revocation, pending-confirmation
answer versus independent workflow answer, lost/unavailable history and real
scope/effects. Add only critical residual observations the journey misses. Freeze
claims/prompts/conditions/outcomes/resources/stop rules before dispatch; reuse one
actual observation across justified claim rows. No modes × targets × harnesses ×
platform matrix, permanent benchmark, scorer or artificial later workflow is added.
No live authority comes from packet 02. A stable candidate and deterministic/source
review can precede telemetry. Paired evaluation/default decision waits for separately
qualified telemetry and exact model/task/settings/numeric dispatch authority.
Both arms use the same qualified Pi/Paseo environment. Compare complete outcomes
and authority handling, instruction bytes, usage, calls, failures, elapsed time,
owner interventions and cost; missing/variable data remains visible. Only no-worse
correctness, authority handling and cost supports default promotion; worse or
inconclusive cannot establish improvement. Correctness review, acceptance,
comparison and rollout stay distinct.

### Cutover runbook and stop conditions

1. Packet 02 ends with a corrected plan checkpoint; it changes no runtime.
   Packet 04 must independently admit Execute and verify the settled native
   bridge transport, launch/RPC/version/trust and actual installed ownership facts
   before support/cutover is claimed. Record exact old maintenance runtime/source and qualified Pi candidate
   artifacts. Current Codex maintenance is not a supported Pi product path.
2. While old rules govern, confirm normally and perform their required exact
   governed-frame snapshot checkpoint. Preserve the trusted old source/runtime and
   the old-route final checkpoint. Do not make future rules effective by prose.
3. Build and inspect the candidate through bounded deterministic fixture/pure
   routes; candidate code or a snapshot cannot certify its own authority. No live
   model, telemetry or parallel replacement coding session follows automatically.
   Required code/source edits that would invalidate live old confirmation need a
   separately qualified maintenance transition before that edit, not a bypass.
4. Switch shared serving, history, schemas, facts, commands, managed rules/docs and
   package enumeration together at one qualified boundary. New/forked contexts
   establish fresh; never convert old accepted state/note into new permission.
   Delete only source checkout's obsolete tracked frame in that qualified commit;
   preserve historical blobs. Installed owner files are not silently purged.
5. If safe old-route checkpoint and coherent source/rule switch require running an
   invalid binding, adopting future rules early or a trusted-runtime bypass the
   current workflow does not permit, stop at that precise prerequisite for bounded
   owner transition direction. A temporary maintenance adapter, only if separately
   necessary/qualified, has finite removal in 44.1 and no Codex parity promise.
6. Verify native route and storage without a live model first, under separate
   fixture permission where needed. Then one independently authorized live Pi
   journey/critical residual observation may provide actual semantic proof. No
   telemetry service is an operational prerequisite. Keep remaining gaps open.
7. Freeze a stable mechanically reviewed candidate for telemetry comparison, or
   complete delivery only when every actual corrected obligation is satisfied.
   Completed delivery automatically returns to its originating Change Review;
   Human Acceptance, default rollout, publication and archive require their own
   decisions. Do not call the comparison candidate completed delivery.

### Host reopen boundaries

Only adapter/cutover reopens for contradicted pinned native session/tree/Paseo
launch facts. Only managed deletion/migration paths reopen for install ownership
contradictions. Only native transport/projection and the bounded entry limit reopen for history
qualification failure; a fallback store needs named-gap Stage 2 disposition. Only
ledger/evidence reuse reopens for current task/source discrepancies. Only cross-
change source references reopen for telemetry lineage differences. None of these
reopens settled four-mode/approval prose or the reviewed roadmap by default.

### Exact writing and test baseline

All bytes below are frozen at `1934a5cffa46b7a03aa2d285f6062d8b8d5b72ec`.
The seven procedures are unchanged from the advisor’s inspected checkpoint.
Hashes identify bytes, never authority or semantic applicability.

| Source | SHA-256 |
| --- | --- |
| `.openspec-kit/config/agent-actions/procedures/governance-after-establishment.md` | `e0ffe6525baf7005147e3594217431ce24ace7286982d81c46d1852b248e626d` |
| `.openspec-kit/config/agent-actions/procedures/governance-confirm-direct.md` | `1e860ed2ae7da7be44189430c3c20a7802a50b06491da0b3421817c45796647e` |
| `.openspec-kit/config/agent-actions/procedures/governance-confirm-governed.md` | `22bff563c565a04042bad6d75f6194c9c251d35c5984301aed78d583454076d1` |
| `.openspec-kit/config/agent-actions/procedures/governance-confirm-operate.md` | `27a027a8e7de33477dfc27986b11027348ca9bc12419cd70dc0128730ae4a713` |
| `.openspec-kit/config/agent-actions/procedures/governance-confirm-read-only.md` | `643739ad933995b94a13c9c6d1dec606b405a33d4bd7f7ed68d4d1f2846dc87e` |
| `.openspec-kit/config/agent-actions/procedures/governance-establish-state.md` | `73bb673d1cfe2899d1f35be1e771c1fdb4f6d8d5b4bd73e9e59051798451acad` |
| `.openspec-kit/config/agent-actions/procedures/governance-recover-result.md` | `1b567816b447f0c4a1c9f7669e6d63624202127922b076ccd085ee1bc7bcd757` |
| `.openspec-kit/standards/governed-routing.md` | `7e8e1899922f56dcdde84b23d078e736381a3b56377a1565aa25a5d5e20cf3e0` |
| `.openspec-kit/standards/workflow-rules.md` | `b867070b8f081c7e06e46629f93ed9dfa8141d161a9b4dca530d409d0c72019a` |
| `.openspec-kit/standards/operations-and-handoffs.md` | `747845114802d4f8329d9050b50e6c4aa3085d9192d6948b679efd7f89008022` |
| `.openspec-kit/standards/harness-workspaces.md` | `e9ca684b98d00cb0d0562a78df5166223d80aeba24b629416d213d77ccf43fd8` |
| `AGENTS.md` | `97d404645c59e5b3831b98c14d9bfe52151ab5ab27f4fec4235f48b89d131ed2` |
| `.openspec-kit/templates/agents-block.md` | `cb1b82d6e615a9eeab218ae4f2857e96039f42c61909e78943c732bfc332bb95` |
| `tests/agent-action-runtime.test.mjs` | `af4269546b71649aab5b2be9ed07e08c133c14aa34eee56fdf303b4dc2bc9dd6` |
| `tests/governance-fact-catalog.test.mjs` | `df37f214482bf398bd3cf6df58768443a7619bb359676ed21abb1f09ab8bbf11` |
| `scripts/confirm-frame-eval.mjs` | `95e5a7432e387704d42aae4e91a93f28bca277be7ca4d2128b916b71fa2cd801` |
| `scripts/confirm-frame-review-projection.mjs` | `5b052c7503908e5a477a5cd1c3cd1f5be237b47006a696ad32a300ac8ead76eb` |

Excluded owner file SHA-256 at entry: `fb777801eb2097506c38ab93818d726e48a6fe115be61f2269e85514b6d7510c`. This is preservation evidence, not plan content.


<a id="owner-feedback-and-simplified-action-plan--2026-10-05"></a>

## Owner feedback and simplified action plan — 2026-10-05

### Source, authority and attribution

This receipt preserves the producing conversation's owner feedback before live tests. The owner first requested a walkthrough of the agent action engine and management projection; then questioned the declarations, observation collection, routing, variants, effects and helpers; then explicitly rejected legacy compatibility; finally directed: “please ensure that all of my feedback and our discussion is captured”, “all of the owner feedback and direction that I've given you is recorded”, “Update the plan with all of these changes”, and “then we'll route to an external advisor” to review the feedback and revised plan and make recommendations. The interrupted legacy-compatibility message was repeated with the same substance; it is one direction, not two independent approvals.

The owner authorized this existing-plan correction and subsequent external assignment, not implementation, live tests, acceptance, default promotion or archive. Assistant explanations and recommendations below are attributed as such; they are not independent owner instructions or proven results. The current plan contains a proposed concrete realization for external challenge, not completed delivery or an accepted external review.

### Complete owner feedback inventory

| ID | Owner feedback, question or direction | Plan response / attribution |
| --- | --- | --- |
| OF01 | Explain the engine and how the action representation pulls together procedure, facts, rules and mechanical operations when a CLI command fires; explain the management projection before live tests. | Describe one execution path in design and show it in the generated management view. |
| OF02 | “what are predicates?” and “what are handlers?”; unfamiliar terms impede ownership. | Conditions choose destinations; implementation functions perform work. Keep function and internal contract details in expandable inspection, not required action authoring. |
| OF03 | Why custom JavaScript retrieves action facts when the action lists IDs and the fact catalog defines them; automatically match and compile them. | Shared engine resolves declared fact IDs to catalog collectors, validation and presentation. Governance code retains semantic compatibility checks, not duplicate collection. |
| OF04 | Future families must reuse repository/worktree/branch collectors without duplicate code. | One shared collector per fact; prove bounded alternate-action reuse without shipping a new production family. |
| OF05 | Resolve command, route to action, load it and identify its observations before attaching them. | Distinguish minimal routing observations from additional selected-action observations; load safely, route deterministically, assemble through shared engine. |
| OF06 | Variants add complexity; materially different instructions should be separate actions; shared content should be shared rules where appropriate. | Separate mode-specific continuation and post-establishment actions. Reuse actual rules and ordinary shared content without a variant matrix or turning all prose into policy. |
| OF07 | Family declaration has too much schema/mechanics/metadata; devolve information to actions and prove any retained family complexity is needed. | Small family/command index, action-owned procedure/facts/rules, shared engine contracts. Retained fields require a concrete current consumer. |
| OF08 | Why repository identity, worktree identity, branch, runtime and session binding are required at the outset; these are observations. | Explain every routing dependency; host binding is shared execution context; action evidence is requested only where used. |
| OF09 | Define effects and their role; provide a systematized catalog explaining their meaning. | One shared effect catalog, operation-level allowed references, actual outcome reporting; no sandbox claim. |
| OF10 | Explain inputs and how the owner manages them; minimize elaborate YAML. | Actual supplied data only. Remove intent/workflow/scope agent-context pseudo-inputs; procedures own agent judgment. |
| OF11 | Explain retrieve, establish preparation, establish submission, catalog JSON and header command differences. | Owner-readable command table, separation of runtime operations from inspection/presentation helpers. |
| OF12 | Essential requirement: a mental model the owner can independently assimilate, own and manage; schema is “extremely elaborate” and hard to follow. | Human Acceptance requires independent explanation and a bounded action edit, not code-reading or byte equality as comprehension proof. |
| OF13 | Commands plus mechanical facts must deterministically identify the correct action. | Finite code-owned routing conditions; no intent inference or executable YAML DSL. |
| OF14 | Command definitions and code should be adjacent to the actions they route to; governance family groups command and routing. | Colocated governance command module/declaration, action declarations and procedures; generic collectors/engine stay shared. |
| OF15 | Routing code must have an inspectable projection; audit exact current governance routing now. | Preserve source audit below; generate conditions, precedence, guards, destinations and captured route traces from the actual implementation. |
| OF16 | Are observations gathered once for routing and reused in invocation/output, or collected twice? | One invocation observation set extended for additional action facts; explicit rechecks retain before/after identity and purpose. Audit confirms repeated collection today. |
| OF17 | Intent/workflow/scope in YAML duplicates judgment already prompted by procedures. | Remove these runtime input declarations and preserve judgment obligations in procedures/rules. |
| OF18 | Effects might describe what actually happens, rather than permission; distinguish these meanings. | Allowed capability, attempted action and observed outcome remain separate; append uncertainty never becomes an accomplished-write claim. |
| OF19 | Is catalog JSON for humans or agents? When does an agent invoke the header? | JSON supports tools/diagnostics; human projection is primary owner view. Header is not automatic; standalone redundant header utility is retired; full declaration/footer duties remain. |
| OF20 | Action-selection helper differs completely from catalog/header/footer helpers. | Separate command routing/submission from shared inspection/presentation utilities in code, commands and management view. |
| OF21 | “We don't need to have legacy compatibility”; never deployed to production; legacy GOVERNED state is confusing. | Reject null entry/obsolete state, remove discussion compatibility branches, establish fresh instead of migrating. Preserve historical bytes without executing old formats. |
| OF22 | Record all feedback, revise the plan, then route to external advisor for review and further recommendations. | This receipt, coherent proposal/design/deltas/tasks and checkpointed external Stage 1 assignment. No implementation/live test follows automatically. |

### Current implementation audit at predecessor

Inspected source: working-confirm.mjs, governance-family.mjs, working-session.mjs, session.mjs, interfaces.mjs, bin/governance-confirm-frame.mjs, facts.mjs, render.mjs, governance/operations.yaml and the Pi extension. These are source-inspection findings, not a new runtime experiment.

| Command/outcome | Current destination |
| --- | --- |
| Bare command / --json | retrieve → runWorking |
| establish without --state | prepared result → establish-frame/default |
| establish with valid --state | established result → after-establishment/mode variant |
| retrieve without reusable determination | establish-frame/default |
| retrieve GOVERNED with entry | continue-governed/entry |
| retrieve legacy GOVERNED with null entry | continue-governed/discussion; owner rejects this compatibility |
| retrieve other three modes | matching continue action/default |
| caught runtime failure | recover-result/unchanged |
| catalog | familyCatalog, no determination |
| render-header / render-footer | explicit pure formatter, no action selection |

YAML predicate criteria are descriptive; JavaScript selects route keys. Declared failure-established, failure-uncertain and failure-incompatible variants have no current runtime selection path. Unusable history ordinarily causes fresh establishment. Native conversation branch is not Git branch. History checks native identity/current ancestry/order, duplicate IDs, visible terminal results, source identity, uncertain results and bounded valid determinations. Entry routing resolves a skill locator; it does not admit the workflow.

Retrieve and prepare collect five base facts, then collect the selected action set including those facts again. Submission collects base facts, then base plus target.catalog, then base again. Per-call collector caching does not span calls. Invocation and visible output use the second collection; history qualification and placement use first-pass values; final submission checks repository/worktree/branch against the first pass. The revised plan removes implicit repeat collection while retaining explicit current-source/fact checks.

Allowed effects are session-history-read and native-action-entry-append. They are declared in code and YAML; contracts describe behavior but do not sandbox JavaScript. runWorking sets effects=[] while append/recording status is separately reported. The revised model must report actual effects, including skipped, failed and uncertain outcomes. The current header is explicitly invoked only, prints mode/target/entry, is not the full pre-mutation declaration, and has no automatic confirmation consumer. Catalog is a machine-readable inspection interface usable by tools, humans and agents, not an ordinary-turn requirement.

Existing action review: 34 non-model fixture calls, 16 synthetic renderer previews, source checkpoint 9138b10b. At the conversation audit, all manifest-listed source hashes matched the working tree despite newer HEAD. That evidence does not prove authentic permission, agent compliance or actual Paseo launch/resume. Projection's route declarations do not establish code path reachability.

### Proposed realization and retained boundaries

The design's current sections are the controlling realization. Choices of internal names/layout are proposed engineering realization for advisor challenge, not quotations from owner direction. The external advisor must check coverage of every OF item, retained complexity, actual reachability, evidence fit and fresh-executor usability, and return artifact-ready recommendations where supported. Owner direction rejects legacy compatibility; advisor recommendations cannot silently reintroduce it.

Preserve four modes, authentic user authority and revocations, per-message confirmation/pending-answer distinction, independent workflow gates, source integrity, optional bounded native Pi history, privacy, qualified Pi/Paseo host proof, no second store, and telemetry independence. Corrected content supersedes packet 02 only where it conflicts. Frozen seven-procedure and exact seven-action/variant-count constraints are superseded; meaningful unchanged instruction obligations remain. No accepted specs, roadmap strategy, production code or live subject is changed by this planning run.


## Approved external simplification incorporation — 2026-10-06

The owner answered “Ok approve” to the four-finding correction and Change Update→context-integrated Plan Review sequence disclosed after the manual advisory return. The complete [receipt and correction realization](../findings.md#external-s1-simplification-return-2026-10-05) remains repository-local. Current proposal/design/specs/tasks incorporate CGF-S1-01–04 and the layered owner view; conflicting earlier support is superseded, not deleted or relabelled.

Current proposal/design contain only current planning plus compact immutable predecessor indexes. The sole command module owns operations/options, ordered executable predicates/descriptions/destinations, guards, allowed write references and finite failure fixes. Small family index identifies module/members; no command.yaml. Current genuine instruction set is establishment, four continuation and four after-validation actions; no semantic recovery action. Action count is not a general contract. Source/history/fact reads are observations; native-action-entry-append is the initial state-changing effect. Validation/serving errors return typed diagnostics/fix; later append failure preserves valid semantic result and reports write uncertainty separately.

Execution/projection share the finite descriptor. Owner view defaults to Command/Routing/Actions/Effects, with advanced detail expandable; machine contracts remain comprehensive. One in-memory observation map plus explicit consequential rechecks suffices. HA1 observes independent ordinary-view use and bounded action/reference editing, not coached recall. Tasks 45–51 retain nine pending units, with exact detailed advisory locators and corrected proof/host gaps. No roadmap cycle, compatibility revival, new framework/store/service or live dispatch is introduced. All original OF01–OF22 remain applicable and captured; advisor-specific details are local rather than chat-only.


## Owner follow-up: action boundaries and always-on rule ownership — 2026-10-06

Source: complete latest owner message in the ongoing walkthrough at candidate `6b6cbf02e86bc6d7c335f66aa78a416d84a6457f`. This extends OF01–OF22 with OF23–OF49. The owner's preceding hold on organization changes remains in effect. This receipt authorizes record capture/assessment only, not plan/procedure/rule/runtime/AGENTS mutation or live testing. “agents.ai” is interpreted as the existing AGENTS.md entry point; no filename/platform change is assumed. Questions/assumptions are distinguished from assistant recommendations; none of these recommendations is already approved.

### Exact owner source

> I still don't understand why you would have unprinted action facts in an action. Instead of no applicable priority determination is available, would it make more sense to say action governance established frame and then current working mode none established? Just so that it's a bit clearer. Is it clear that for operate direct and read only, what the semantic input is? That you basically drop the frame? I don't see the reference to... I don't see the reference to the clarification reminder or the continue and stop reminder in the established governed frame action. Why are you saying that those are referenced where they are repeated in the mode? And what is the rationale for showing it really came back to the established working frame and working mode rule from the establishment or validated output? Because it's already reasoned over that rule, selected the mode and frame, and that's why it's seeking that message. I wonder if the maybe for this engine, this action engine, I wonder if the effects of the operations with the effects of the command that happened before the agent receives the rules, if those should be in their own section and not be part of the action. So, for example, it will say frame updated to X, and then action governed after validation governed. Instead of saying the governed determination is semantically validated in the action, because that's already happened and that's prior to the rules being rendered or the procedure being rendered. I think stuff about the placement information and the receiving workflow must qualify as a checkout. I mean, I wonder if that belongs in the receiving workflow, not in the verification. Does the agent journey have different information than the documents, the review documents for each action? Because maybe the individual ones aren't useful or needed. I'm a bit confused when it says reference rules. I don't in the continuation action, I'm not seeing the references. And where did we land with the parent family? Why do we need to declare all the underlying actions? Explain that. And doesn't the underlying actions already define the command? Anyway, explain that please. So what I'm seeing is that the clarification reminder doesn't appear to be merged from workflow rules. Doesn't appear to be merged into the govern frame action outputs. It's introduced in the procedures. I think the clarification reminder in workflow rules is not needed. I don't think reply outcomes is relevant anymore. We don't have revocations anymore. And I think the rule that human responses to questions that come during governance confirmation do not re-trigger governance, I think that's already written in the procedure. So I don't think we need that. Work during confirmation, I believe there's some... This is basically saying pause all work and don't do parallel work during frame confirmation. That's already in the agents.md, I think. And I'm not sure if it's in any procedures. Declare the complete state permutation. This is a different workflow rule. This applies during govern workflows, or during any mutation. So that doesn't... It's not about governance, and it certainly doesn't apply to updating the governance action ledger. And then I'm seeing continuation reminder is overlapping with the next paragraph under continue or stop. I think that should be in agents.md because the agent often does stop randomly. So maybe we keep the full continue or stop rule, and then we have a thin reference to it, which kind of covers what's in the first paragraph, and that's general, under Agents.md. You know, once the... It can just be something like once the governance frame is established, or once the governance frame is established, then the agent should continue and only stop when it needs more authority, B, has it is genuinely blocked, or C, there's a genuine safety risk, or complete. And then the handoff and final footer. I don't know what that's referring to in terms of handoff, but the footer should be emitted whenever it returns control. That should be referenced in agents.md because it's always on. I also think the footer that's returned when the agent returns control, can't this be simplified? Because it's just something the agent should always be doing. I'm not sure why it's so long. And then the owner overrides, I think should also be in Agents.md. I think the role should be these always on rules should be in Agents.md, should be as concise as possible. And if there's workflow-specific applications of those rules, then that needs to be elsewhere. So come back with some recommendation. Regarding clear communication. This is important. What should be in agents.ai versus elsewhere? Also compare or rewrite. Isn't that part of the in-context rewrite skill? Why is that in the shared rule? And then use shared standards. Should those be referenced with a table if they actually need to be outed and used by the agent? Should those be in agents.ai anyway? Give me some thoughts about that.
>
> Please capture all my questions and feedback and address them one by one as well as identify any overarching themes or strategic alignments that can be actioned.

### One-by-one inventory and response

#### OF23 — Unprinted action facts: why would an action have them?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** No current governance action requests internal facts. Command routing/safety observations precede selection and are separate. Recommend removing the unused internal selection from the current declaration surface; facts should mean information delivered to the agent. Do not preserve speculative knobs without a current consumer.

#### OF24 — Replace the opaque no-prior-determination message with selected action and no established working mode.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Agree on presentation. Show selected governance.establish-frame and Current working mode: not established; frame: none established. This represents absence, not a fifth machine working mode. A usable prior mode in explicit preparation should remain visible as prior context.

#### OF25 — Make non-governed semantic input explicit: OPERATE/DIRECT/READ-ONLY drop the frame.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Already enforced: input is {workingMode:operate}, {workingMode:direct} or {workingMode:read-only}; frame and other extra semantic fields reject. Recommend showing all three exact JSON examples next to GOVERNED, instead of requiring schema reading.

#### OF26 — Where are clarification/continue-stop references in establishment or established GOVERNED output?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Distinguish action IDs. establish-frame includes clarification text and links Continue or stop/Work during confirmation. after-validation-governed and continue-governed link mode definition/Continue or stop/transition approval and do not include the clarification reminder. Continuation reminder is not separately declared. Included rules appear as text, not reference links.

#### OF27 — Why repeat rules already in mode definitions/procedures?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Initial establishment includes full mode/approval meaning. Healthy/post-validation actions carry links and some short repeated orientation prose, not full mode bodies. Recommend one canonical statement and conditionally relevant references; remove redundant orientation prose once the command result already shows the mode.

#### OF28 — Why return working-mode/frame rules after the agent already reasoned and submitted?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Do not require routine re-reasoning after successful submission. Post-validation instructions should move to actual workflow admission/continuation; retain access to transition rules for changed or unclear subsequent direction. Present applicable references as conditional consultation, not mandatory rereading.

#### OF29 — Separate command operations/outcomes/effects from semantic action instructions.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Agree. Command result should own selected action, validated current determination, mechanical check outcomes and actual write status. Action procedure owns next agent behavior. Observations/validation are not state-changing effects; session append is the current write effect.

#### OF30 — Show frame updated to X before after-validation action; remove semantically validated sentence from procedure.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Recommend moving submission-validation reporting to the command-result block. Use Submission validated/current mode/frame rather than an unqualified Frame updated, because validation can succeed while session recording fails or remains unknown. Pi append result becomes available after CLI rendering but before final tool output; preserve that actual outcome boundary.

#### OF31 — Placement/check-out qualification should belong to receiving workflow, not verification instructions.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Agree on ownership. Receiving workflow already owns exact worktree/checkpoint/mutation admission. Existing command branch check is evidence, not admission. Put mechanical branch-check outcome in command result and keep one minimal handoff instruction; remove duplicated checkout policy and placement parameter from procedure if no remaining instruction needs it.

#### OF32 — Journey versus individual action reviews: are individual pages necessary?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Journey explains invocation/observations/routing/assembly/timing across calls. Action page is a static source/edit view. Recommend journey as primary and one compact family action reference, with per-action pages optional only where independently useful; avoid maintaining the same walkthrough twice. All views remain generated.

#### OF33 — Reference rules in continuation are not visible/clear.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Current rendered output prints Referenced rules followed by three canonical links; the Markdown continuation review contains them. Rename this to Applicable rule references, show Include = body / Reference = link in management metadata, and clarify that links do not imply rereading every body on every call.

#### OF34 — Why parent-family membership duplicates action files/routes?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Current index explicitly enrolls nine members; file presence does not enroll them. No independent need for a second action inventory is demonstrated now that every action is a route destination. Recommend assessing deriving inventory from authoritative command route destinations plus controlled source paths, retaining validation/source integrity and excluding stray files; do not replace it with an elaborate registry or DSL.

#### OF35 — Do actions already define commands?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** No. Action YAML currently defines id/procedure/facts/rules/optional scalar rendering parameters. Only command.mjs owns public operations, options, guards and routes. Preserve this separation; actions should not duplicate command definitions.

#### OF36 — Clarification reminder appears to come from procedure rather than shared rule; remove shared duplication.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Current source remains unchanged after owner hold: the renderer injects clarification-reminder from workflow-rules into the delivered establishment body and strips its heading. It is not literal text in procedure file. If relocated, preserve exact once-only delivered meaning and remove special insertion/old references coherently; this source-owner change is a proposed plan correction, not already applied.

#### OF37 — Reply outcomes irrelevant because there are no revocations.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** There is no revoke command/legacy revocation state protocol. Actual user withdrawal or restriction of permission remains applicable and is explicitly handled in continuation. Recommend plain current-owner-direction language; retain only unique approval/rejection/unclear-answer and exception-expiry behavior. Do not infer that withdrawn permission can be restored from history or silently delete user-stop handling.

#### OF38 — Question-answer exception is already in procedures; remove redundant shared version.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Core ask-if-unclear/no-rerun-for-related-pending-answer text is already delivered via include; managed AGENTS also carries the entry exception. Shared reply section additionally defines expiry, unrelated workflow answers, unrecoverable questions and supersession. Make action procedure own the complete compact confirmation behavior and AGENTS own the thin pre-invocation exception; remove shared duplicates only after clause-level coverage and consumer updates.

#### OF39 — Work during confirmation: AGENTS already pauses work/parallel work; is it in procedures?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** AGENTS explicitly says finish confirmation before dependent work and references the fuller section. Procedure handles unclear decisions and stops, but does not fully restate the no-dependent-parallel-work/allowed-clarification-inspection/recording-failure conditions. Recommend concise always-on ordering in AGENTS and compact pending-confirmation behavior in the procedure, preserving authorized clarification inspection rather than prohibiting all work.

#### OF40 — Pre-mutation declaration is general, not confirmation or automatic governance-history append.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Correct. Applies to qualified project/action mutations in governed and applicable other modes, not a full agent declaration for each routine native action-history append. There is no separate governance ledger; Pi owns bounded invocation recording. Keep declaration trigger always on and detailed action scope/worktree/checkpoint duties with receiving workflow/Operations.

#### OF41 — Continuation reminder overlaps Continue or stop.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Source confirms direct restatement. Recommend one canonical Continue or stop and remove redundant reminder after source/anchor consumer check. No confirmation-specific reminder should be repeated as another policy owner.

#### OF42 — Put concise continue/only-stop rule and reference in AGENTS because agents stop prematurely.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Agree. Phrase After confirmation, continue authorized work and required handoffs until complete; stop for explicit user stop, missing authority/decision, or genuine blocker/safety boundary not resolvable within scope. Use working state/confirmation rather than GOVERNED frame so all four modes are covered. Checkpoints/subtasks/uncertainty resolvable by inspection do not justify control return. Preserve independent workflow admission.

#### OF43 — What is handoff, and footer should always appear on control return via AGENTS.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Handoff transfers work/context to another workflow or agent/environment; it is not every response. Put ordinary control-return footer trigger in AGENTS. Workflow owns detailed handoff packet. Current exact whole-response External Advisory/Paseo handoff exceptions need an explicit concise carve-out until owner deliberately changes those transport contracts.

#### OF44 — Simplify lengthy footer.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Recommend a small normal footer: mode/target when relevant, current position or hold, next step, and control-return reason. Add branch/checkpoint/authority detail at mutation, transfer, review or changed-authority boundaries. Treat displayed summary separately from complete required handoff/declaration records; preserve truthful stop explanation and non-governed mode rules.

#### OF45 — Owner overrides belong in AGENTS.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Agree for always-on trigger: obey exact owner direction/qualified waivers, preserve truth and higher-priority limits, do not re-ask settled approval. Keep detailed waiver-target/result/prerequisite applicability and factual waived-vs-passed handling with applicable policy/workflow; ordinary direction is not a waiver of every prerequisite.

#### OF46 — Always-on rules concise in AGENTS; workflow-specific applications elsewhere.

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Agree. AGENTS = short invariants/triggers. Confirmation action = how to resolve mode/target/entry and pending answers. Workflow = admission/scope/evidence/handoff/completion. Shared standards = reusable mechanics/definitions. Keep root managed block and template intentionally synchronized; not two policy owners.

#### OF47 — Clear communication: what belongs in AGENTS versus elsewhere?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** AGENTS should carry short duty: explain plainly, lead with practical point, explain necessary terms, preserve owner meaning and material conditions. Detailed durable-writing method belongs in Documentation; full rewrite procedure belongs in same-context rewrite skill, with a short material-communication trigger where appropriate.

#### OF48 — Compare/rewrite already belongs to same-context rewrite skill; why duplicated in shared rule?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Source confirms substantial method duplication. Recommend retaining trigger/reference outside skill, keeping steps/source comparison/reconciliation only in skill, and avoiding another rewrite mini-procedure in workflow-rules. Basic clear writing applies even when formal rewrite is not triggered.

#### OF49 — Shared standards should have a when-to-use table; should that be in AGENTS?

**Source type:** owner question/feedback/proposed direction.

**Current-source assessment and recommendation (not applied):** Agree on trigger-based navigation. AGENTS should have a short pointer or a few core triggers, not all standards bodies. A compact table outside AGENTS should identify activity, applicable standard and owning workflow; skills point to needed rows/sections. Read applicable standards, not every standard on every turn. Current full list lacks those explicit triggers.

### Overarching themes and actionable alignment

1. **One owner per instruction.** Put only always-on invariants/triggers in managed AGENTS; confirmation behavior in complete action procedures; workflow admission/scope/checkout/evidence/handoff with their workflows; reusable mechanical standards and detailed rewrite method with their existing owners. Remove full copies and speculative configuration surfaces.
2. **Mechanical result before semantic instructions.** Display command operation, selected route/action, current mode/frame, relevant check outcomes and actual append result separately from the procedure telling the agent what to do next. Show none-established clearly without a new machine mode; distinguish observations/validation from writes and validity from persistence.
3. **Owner audit begins with received-output journey.** Primary view follows invocation → facts/history/checks → route → procedure/facts/rules → full output → next agent step. Use realistic explicitly labelled samples and exact non-model capture alongside raw provenance. Static per-action pages should earn independent editing/navigation value or be collapsed into a compact family reference. Generated docs remain under the dedicated documentation home.
4. **Explicit generic versus governance responsibilities.** Command owns selection, not the semantic agent decision; action owns instruction/fact/rule delivery, not routing facts or completed command effects; native Pi owns session identity/history; real user/workflow authority remains independent. A code-derived finite action inventory may remove the redundant index while retaining safe loading; no new registry/DSL/store is warranted.
5. **Short always-on entry, conditional detail.** Continuation, control return, owner direction and clear communication deserve concise AGENTS triggers, not long competing shared-policy chapters. Conditional tables guide standards/skill reads. Avoid hiding unique permission/pending-answer/transport conditions simply to shorten text.

Strategic alignment: these directions serve roadmap cli-agent-actions Item 1's small owner-manageable CLI actions and reduced repeated reconstruction while preserving authority, bounded native context and independent gates. No roadmap objective/sequence change is selected. Actual owner comprehension remains unresolved; a readable/generator-checked view is not HA1. Telemetry comparison/default/live qualification boundaries remain independent.

Proposed sequencing, not authorized implementation:
- First owner reviews the bounded recommendations and source ownership.
- Current CGF corrections can cover output/result/action distinction, input examples, unused fact selection, conditional rule references, code-derived membership and journey/reference simplification if approved and plan-coherent.
- General AGENTS/footer/override/communication/standards ownership changes must be assessed across all skills, managed template and standalone modes; if that independently useful scope exceeds CGF, route it as a separately owned kit simplification rather than silently enlarging this change.
- A qualified Change Update/Plan Review must reconcile affected design/spec/tasks/Documentation Plan and exact consumer links before protected meaning/source ownership changes. Then Execute implements and regenerates only affected views/captures; no broad canary or new harness.
- Retain authentic stop/withdrawal, reply outcomes where unique, source/path/identity checks, truthful write reporting, strict four modes/non-null GOVERNED, receiving-workflow admission, native history as context and exact transport exceptions. Revisit only dependent conclusions if an approved stronger/different policy contradicts them.

### Source locators inspected

- .openspec-kit/config/agent-actions/governance/command.mjs and governance.confirm-frame.yaml
- governance establishment/continuation/after-validation declarations and procedures
- .openspec-kit/lib/agent-action-runtime/governance-family.mjs and render.mjs
- .openspec-kit/standards/workflow-rules.md, governed-routing.md, managed AGENTS.md/template
- dedicated family Markdown review files and actual SDK journey capture
- .agents/skills/osgk-same-context-rewrite/SKILL.md
- roadmaps/cli-agent-actions/roadmap.md and current change plan/specs

No organizational deletion/relocation was made after the owner hold. The attempted reminder-source relocation discussed in the interrupted turn never executed. The renderer's special insertion case and existing source ownership are still present at this receipt.


## Owner refinements OF50–OF62: rule context, output and resource ownership — 2026-10-06

Source: latest owner follow-up at receipt f1396d7a; underlying runtime candidate remains 6b6cbf02. Decisions below refine OF23–OF49. Prior hold on organization changes remains; this is record/assessment only. Agreement to recommendations does not supply live-run/acceptance/publication authority or silently lift the hold.

### Exact owner source

> The verify the continuation actions they need are linked to their Rules. And the after-validation doesn't because those the rules are already in context from. during the establishment phase. Yeah, I think that's important. Command results, selected action, and then agent instructions should be separate sections, and that should just be part of the command engine so that it's clear at every step. The command should only output things that need to be visible to the user or auditable. I agree. The action under a projection shouldn't continue just in case I have to troubleshoot a specific action. But the overall journey is what's intended to be the primary review surface for humans. I agree. The action under a projection shouldn't continue just in case I have to troubleshoot a specific action. But the overall journey is what's intended to be the primary review surface for humans. No, I think in the first sentence of established governance frame, it says, If you need clarification, then stop and ask, and that should not re-trigger governance. Literally, isn't that in the first paragraph? This is about number 14. I believe that for number 15, I believe that it's already in governance, isn't it? In one of the action, in the action definition procedures, like if the user revokes permission, you can stop immediately. So again, I'm just wondering if it's an agents.MD and if it's in governance, does it need to be in a shared role? For number 16, explain those specific exceptions, like exception expiring, unrelated answer, and unrecoverable context. Explain for number 17 what is the prohibited dependent work. I'm just generally feeling skeptical that we need all these. We need more detail for these general rules in the workflow rules. But so just for each of them, explain what should be in agents.MD, what exists in the governance procedures already, and then where there's additional detail that needs to be included in workflow rules and why. All right, I agree with your other recommendations. So with for 27, it sounds like there should be routing to key resources in agents.MD, and standard should be referenced in skills and governance actions when needed, but it sounds like we don't need a standards table in the workflow rules. For example, that's what human acceptance should focus on.

### Refined decisions and answers

#### OF50 — Verify continuation action rule links

Read-only renderer check confirms all four continuation actions deliver all three declared reference destinations. continue-direct embeds transition approval contextually and the renderer supplies the other links without duplication. This verifies declared-link delivery, not a claim of complete future policy coverage.

#### OF51 — After-validation should not repeat rules already supplied during establishment

Owner selects no repeated rule-reference list for the normal establishment-to-submission path. Current after-validation declarations still contain three references each; none removed under the hold. Realization must preserve actual scope/admission instructions. Direct --state submission without a preparation is currently supported, so prior rule delivery is not mechanically guaranteed on every API path. Qualify ordinary agent entry/context assumptions; do not add a read-receipt store or imply prior exposure merely from valid JSON.

#### OF52 — Command result / selected action / agent instructions as engine-wide sections

Owner agrees to this as common output structure, not hand-authored per-action prose. Command result owns mechanical facts/checks and actual outcome; selected-action section owns destination; procedure owns next agent behavior. Native append result timing/durability remains separately truthful.

#### OF53 — Output only material visible or auditable information

Owner agrees to minimize displayed information. Show mode/frame, meaningful checks, selected action, visible action facts, relevant rule references and actual write status; advanced provenance/contracts can remain inspectable without dumping them in every agent output. Do not remove required failure evidence or fabricate persistence.

#### OF54 — Journey primary; individual projections for troubleshooting

Owner repeats a phrase transcribed as action projection should not continue, followed by just in case troubleshooting. Contextual reading is retain secondary individual action views for troubleshooting while journey is primary. Preserve exact source wording; no page deletion/addition is authorized on that ambiguous wording. Existing secondary views are unchanged.

#### OF55 — Clarification is literally near beginning of establishment output

Yes: rendered establishment text contains ask-if-unclear/pending-answer no-rerun immediately after opening. The source-file ownership distinction does not imply the agent lacks those instructions. Current renderer still injects from shared source; relocation did not happen. Source duplication can be removed coherently, with full rendered behavior preserved.

#### OF56 — Permission withdrawal already handled in AGENTS/governance; does shared rule add anything?

AGENTS says obey stops/revocations immediately; establishment and continuation procedures say obey stops/limits/withdrawn permission. This basic behavior needs no third repeated shared paragraph. Generic approval-only-for-proposed-step, rejection-not-approval and unclear-answer-pending remain unique conditions to place compactly with owner authority or confirmation handling if not already covered.

#### OF57 — Explain exception expiry, unrelated answer and unrecoverable context

These describe when a message is actually an answer to a still-pending confirmation question. Expiry: after consuming/finishing/superseding that question or moving into workflow work, later replies use normal confirmation. Unrelated: answer A plus a new deploy request is whole-message direction, not just pending-question continuation. Unrecoverable: if the actual question/choices cannot be reconstructed after context loss, do normal confirmation instead of guessing. Cover these in one compact AGENTS entry condition and compact procedure wording; no elaborate separate exception system is justified.

#### OF58 — Explain prohibited dependent work

Work relying on the unresolved mode/target/entry/scope/permission: editing target A before owner chooses A/B, implementation while permission is only planning, or a child agent running those edits before answer. Clarification and narrow inspection needed to identify choices can proceed. Applies explicit stops immediately; does not mean prohibit necessary confirmation inspection or assume a mandatory parallel-work controller. Current AGENTS states ordering; shared section currently supplies these extra distinctions.

#### OF59 — Map every general rule to AGENTS / existing procedures / genuinely needed detail

Proposed map: AGENTS short per-message entry/answer exception, immediate owner stops, continuation, declaration/footer triggers, owner-direction/waiver trigger, clear writing and resource routing. Procedures own actual confirmation question/answer/mode-target-entry steps and complete compact pending-work behavior. Workflow/Operations own mutation scope/checkout/checkpoint and detailed handoffs. Same-context rewrite skill owns rewrite method. Shared standards only retain reusable unique detail not already covered by those owners; no duplicate long questions/reminder/pending-work chapters if covered in the consolidated owners.

#### OF60 — Owner agrees with other recommendations

Preserve agreement to OF23–OF49 recommendation substance subject to the explicit refinements above and remaining explanation/review. Do not treat it as blanket operational authority, automatic plan stability, or lifting prior organizational hold. No source/layout/rule/runtime/plan modifications in this receipt.

#### OF61 — Resource routing in AGENTS; conditional standards references in skills/actions; no standards table in workflow-rules

Owner selects this distribution. AGENTS should point to key resource owners concisely. Skills/actions cite relevant standards only at their actual triggers. Do not build a second resource-routing table or mandatory read-all-standards instruction inside workflow-rules.

#### OF62 — Human Acceptance should focus on usable ownership/navigation

Owner emphasizes practical HA: from the main journey identify invocation/check/route/assembly/output, distinguish result from next-agent instruction/write outcome, locate action source and relevant rules/resources, and troubleshoot/edit bounded reference without runtime-code reading. Keep current HA1 independent/no immediate answer coaching and HA2/HA3 authority/truthfulness meaning. Explanation and source-link proof do not count as acceptance.

### Compact confirmation wording for owner review (draft, not applied)

AGENTS entry: Before each new message, confirm the working state. A response that only resolves a reconstructable question from unfinished confirmation continues that confirmation without another invocation. A new/unrelated request, a reply after that confirmation has ended, or a question that cannot be reconstructed gets normal confirmation. Obey explicit stops and limits immediately.

Procedure: If meaning or permission is unclear, ask and pause work that depends on the answer. Continue the same pending confirmation for a related answer. Keep an unclear answer pending; approval covers the proposed step, rejection does not permit it. Inspect only what is needed to resolve confirmation; no dependent edits/dispatch run in parallel. Current owner direction always controls.

These clauses are candidate consolidation text, not an accepted final rule or changed source. Exact approval/rejection/expiry/supersession behavior must be reconciled against existing canonical meaning before deleting shared sections. No software timer, exception tracker, permission store or additional per-turn command is recommended.

### Rule ownership rationale

- Clarification/reminder: always-on entry exception in AGENTS, step-level asking in procedure. Basic text already delivered. Shared block adds no independent need if relocated without omissions.
- Owner stop/withdrawal: short AGENTS invariant, procedural consequence where relevant. Existing third shared copy need not remain solely to repeat it.
- Reply outcomes: compact generic permission rule and confirmation decision handling; unique rejection/unclear/limited-approval meaning still matters even without a revoke operation.
- Pending-answer boundary: AGENTS must decide whether to invoke before an action is served; procedure guides already-running confirmation. Their local roles differ, so concise coordination is warranted, not copied full policy.
- Pending work: AGENTS requires ordering; procedure pauses unresolved dependent effects and allows necessary clarification inspection. Detailed shared chapter can go if those constraints are completely retained.
- Declaration: AGENTS trigger; receiving workflow/Operations current action scope, checkout and checkpoint. Automatic native history append does not require a project mutation declaration.
- Continue/stop: AGENTS concise persistence/stop trigger; one detailed reusable continuation standard where lifecycle-specific automatic handoff/control-return boundaries require it. Remove duplicate Continuation reminder.
- Footer versus handoff: AGENTS ordinary footer trigger; workflows/Operations full transfer packet and exact whole-response exceptions. Do not conflate routine status footer with lifecycle/agent transfer.
- Overrides: AGENTS concise exact-owner-direction trigger; conditional waiver applicability/truthfulness detail in the relevant owner.
- Communication/rewrite: AGENTS plain-writing invariant and material-writing skill trigger; supporting skill owns comparison/reconciliation method; Documentation owns durable writing rules.
- Resource routing: AGENTS key entry points; skills/actions conditional links. No separate standards table in workflow-rules is selected.

No confirmation-specific shared chapter should survive merely because it existed. Retain only unique applicable behavior at the appropriate owner; exact source coverage and entry-order requirements determine what is still needed. This supports roadmap Item 1's small owner-manageable model without another engine rewrite.

## OF63 — Immediate action refinement and external-only rule review — 2026-10-06

Owner lifts the organizational hold only for the agreed framework/governance-action bucket and requests comprehensive external advisory of shared-rule recommendations. The exact latest source and bucket/rule-by-rule coverage are preserved in [workflow-rule-owner-advisory.md](workflow-rule-owner-advisory.md). OF23–OF62 earlier “not applied” receipts remain historical truth; this successor records their immediate-bucket disposition, not retroactive permission. OF61 supersedes the tentative shared-standards-table idea. No shared rules, AGENTS/template or clarification-source relocation is applied; no live/HA/telemetry authority is inferred.

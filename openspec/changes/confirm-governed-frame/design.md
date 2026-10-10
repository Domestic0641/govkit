# Current design — one dynamic delivery and ordinary clarification

The [final realization](#final-realization--one-dynamic-delivery-and-ordinary-clarification)
controls current transport, clarification and downstream proof. [Proposal](proposal.md)
owns outcomes and AE1–AE5/HA1–HA3. [Owner decisions](findings.md#cgf-final-0105--controlling-owner-decisions)
preserve CGF-FINAL-01–05 verbatim and exact planning-only approvals. This plan does
not claim that the current adapter already implements or qualifies the correction.

## Context and objective

Preserve useful safe session confirmation while making the system understandable and manageable by its owner. The current compact delivery is mechanically sound; single-delivery lifetime and ordinary clarification are the remaining bounded correction targets; earlier compact/full and Resolve/prepared corrections remain settled. Shared serving, collectors, native private delivery and validation remain. This correction stays in roadmap Item 1 and introduces no strategic or telemetry change.

## Command, action and utility ownership

A command is executable code that obtains mechanical routing inputs and selects a finite action. An action declares its procedure, requested facts, rules and actual data values. The shared engine loads and validates sources, resolves catalog collectors, assembles instructions and exposes immediate results to the adapter. The agent judges intent, scope, permission and current workflow by following procedure/rules; code never turns those judgments into inferred facts.

Keep the existing public `./osgk governance.confirm-frame` command. Its supported operations are retrieval (default) and complete establishment submission via typed --mode flags. Establish without state is a typed failure; target evidence is a separate pure actions utility. The command descriptor identifies the family and its finite route destinations determine member actions. Remove the redundant family YAML index; safe fixed-path loading validates each destination and declaration identity. No executable YAML or configurable expression language is introduced.

Prospective file placement: remove `.openspec-kit/config/agent-actions/governance.confirm-frame.yaml`; retain one `command.mjs` beside the governance action YAMLs under `.openspec-kit/config/agent-actions/governance/`, with adjacent `procedures/`. `command.mjs` exports one command descriptor containing operations/options/allowed-write references, ordered finite routes and failure/fix definitions. A route contains ID, plain-language condition, executable match function and selected action; execution and management projection consume that same object. Required guards are code-owned and exposed by the same descriptor. There is no command.yaml or duplicated routing authority. Existing bin entry delegates here; shared action/facts/template/contracts/session/adapter owners remain shared. Move only affected files and update exact consumers/distribution/source integrity; no broad folder rewrite. This is the approved bounded realization; exact safe path spelling is mechanical.

Catalog and formatter helpers belong to shared inspection/presentation tooling, not the governance operation list. Preserve a pure family-filtered JSON catalog and owner HTML view via existing tooling. Retire standalone render-header: it supplies only mode/target/entry, has no automatic consumer, and duplicates state-summary output. Reuse shared summary rendering internally. Retain pure footer formatting and applicable qualified Pi response-placement rule through shared presentation tooling. Canonical full pre-mutation declarations still require authority, workflow/gate, scope, branch and checkpoint; neither summary nor footer qualifies those facts. Exact utility CLI spelling is mechanical naming, not a new architectural choice; document it and retire obsolete routes clearly without compatibility execution.

## Action declarations and shared text

Three finite semantic instruction actions: Establish, Continue and After Validation. [Final realization](#final-realization--one-dynamic-delivery-and-ordinary-clarification) owns the current drafts and lifetime; stable conditional mode rules remain generated from their canonical owner. No Resolve or common all-mode Continue remains. No recover-result semantic action remains. Failures use finite command-owned diagnostics/fixes and shared rendering; recording failures remain separate from successful validation/delivery.

Each action declares id, procedure source, a flat list of requested fact IDs delivered to the agent; command safety/routing observations remain separate, actual typed data inputs only when supplied, and canonical rule references with include/reference delivery. Shared engine owns common schemas and validation. Remove variants/section matrices, duplicated handler/source metadata and intent/workflow/scope pseudo-inputs. Target identity alone is a factual parameter, not another action. The generic post-validation procedure retains initial/new entry versus same-work restoration as agent judgment, not a mechanical variant. Shared governance obligations remain canonical rules; ordinary repeated content may use direct shared source references without inventing a governance rule or general template language.

## Invocation observations and deterministic routing

1. Load and validate the command and finite member definitions through the shared engine.
2. Create one invocation observation context. Shared host adapter qualifies native identity, current worktree and available history. Request only current mechanical observations consumed by routing/required checks.
3. Apply history checks and fixed routing in code. Unsupported/malformed/uncertain/foreign history disables reuse and establishes fresh; no authority fallback.
4. Load the selected action and request only missing declared facts from the shared catalog. Reuse earlier observations unchanged in routing, structured invocation and visible output.
5. For a submission, validate complete semantic input, source integrity, target/entry compatibility and relevant fresh target evidence. Perform explicit rechecks immediately before the protected result boundary when a change during processing matters. A recheck names its reason, baseline and current observation; changed relevant values refuse. There is no hidden repeat full collection or freshness-by-relabeling.
6. Render procedure, included rules and visible observations. Return structured immediate result and allow the qualified adapter to report actual recording outcome.

Repository/worktree/session identities are execution context where the host/history boundary consumes them, not repeated action-authoring fields. Git branch is evidence for placement and an action-visible fact where requested; it cannot choose owner target or workflow. Target catalog is collected for acquisition and target qualification, not every healthy continuation. One in-memory invocation observation map is sufficient. Collectors/dependencies execute once for ordinary routing/assembly; consequential rechecks attach explicitly named baseline/current observations. They are not accepted state or a persistent/general generation framework. Invocation captures preserve enough provenance to distinguish reused and rechecked facts within existing size/privacy limits, without a new observation store.

### Routing conditions and precedence

| Operation and mechanical condition | Action / outcome |
| --- | --- |
| retrieval with unusable or absent determination | establish-frame |
| retrieval with a valid reusable mode | governance.continue-frame, common procedure with current mode in Command result |
| establish without supplied state | establishment-state-required; no action or preparation record |
| establish with valid strict submitted mode | governance.after-validation with validated mode in Command result |
| routing/input/source/fact/compatibility/serving check fails | typed command failure and safe fix; no recovery-action selection |

First qualify native context/history; then choose retrieval/submission; submission validates before selecting successful follow-up. Fresh-context policy suppresses reuse even when history is present. Native conversation ancestry is not Git branch. All strict GOVERNED states require a compatible non-null entry. No null-entry discussion route, legacy schema migration, retired operation executor or old-format import remains. Standalone discussion is READ-ONLY; questions in authorized work keep its mode. Placement mismatch is disclosed and receiving workflow still gates mutation. No routing result certifies readiness or current user permission. Later native append failure reports a separate write outcome and does not erase successfully validated state or served action. Lost output remains a known/unknown result, never permission to replay.

### Native continuity across process replacement

Process identity is not semantic session identity. A new Pi process may create a fresh native context or reopen an existing native session. Process start/replacement is neutral: supported native evidence must verify the same genuine session, current active ancestry containing the candidate action and matching visible terminal result in correct order, canonical repository/worktree, compatible source identity and valid bounded non-ambiguous record. Later relevant error/incomplete/uncertain invocations disable reuse. Explicit new/fork/tree/switch discontinuity remains fresh; unavailable, conflicting or ambiguous continuity also establishes fresh. PID is diagnostic and Paseo agent ID is orchestration correlation only.

Pi lifecycle reasons are inputs, not authority or a sole freshness switch. resume/reload may permit validation; startup alone neither certifies a new semantic session nor permits reuse. The same session ID alone cannot override fork/tree/switch discontinuity. History remains optional context, never authentic authority or workflow admission.

Before any product correction, fixture the replacement-process decision without a model, then qualify the actual first post-refresh native inputs through the smallest supported host observation. Do not simply clear forceFresh at startup. Fully verified continuity rejected only by startup classification warrants a bounded adapter correction; absent continuity warrants preserving fresh behavior and reconsidering only the support/proof route. If supported observation is unavailable, record the limitation; add no persistent diagnostic subsystem.

Implementation documentation must replace `.openspec-kit/standards/governed-routing.md` process-start freshness wording with: “New native sessions and forked, switched-tree or otherwise unverified contexts establish fresh. A replacement process reopening a verified same native session and active branch may use matching bounded history; process restart alone neither proves nor prevents reuse.” This plan correction does not mutate that distributable source. Preserve duplicate/order/ancestry, terminal-result, source/worktree, uncertain-result and authentic-authority safeguards.

### Routing management projection

Use the existing catalog/review tooling with two depths. Default owner view has four surfaces:

- Command: name, purpose, retrieval and complete state submission operations; pure target facts separately.
- Routing: plain condition → action in actual precedence order. Expand a row for route ID, observations, source and captured fixture/live trace.
- Actions: name/purpose, complete procedure, requested observations and rule references. Expand advanced detail for actual scalar parameters, supplier/provenance/schema contracts, source hashes/locators, command observation evidence and raw JSON.
- Effects: state-changing capability and plain meaning, allowed attempt and latest actually captured attempted/outcome/durability. No invented latest result from a preview.

Machine JSON retains complete validated contracts. Execution and projection read the same ordered command route entries and guard descriptors; no second YAML routing source or code/YAML parity machinery. Focused fixtures capture route ID/destination and test reachability or deliberate rejection. Include no unreachable semantic recovery declaration. Show why a route was taken and which observations were reused/rechecked. Inspection only reads sources; effects are none. Preserve synthetic/non-model/actual-native labels. No web service, JavaScript introspection or expression DSL.

## Mechanical effect catalog and outcome reporting

One shared catalog at `.openspec-kit/config/agent-actions/effects.yaml` defines each finite effect's ID, plain meaning, responsible implementation, applicability and outcome evidence. The catalog contains only operations capable of changing session/external state, initially native-action-entry-append. Source/fact/history reads are observations or inspection IO diagnostics, not effects. Add an entry only for a real state-changing capability. The command module references allowed effects once. Code checks known IDs and supported capabilities; declarations do not sandbox JavaScript or authorize subsequent agent actions.

Report attempted yes/no and actual performed/failed/unavailable/uncertain outcome independently of allowed capability, with evidence/reason and relevant known/unknown durability. Pure helpers report effects none and source reads separately. The Pi adapter owns append outcome and updates its returned tool details; CLI result cannot report future append as completed. Invocation record may truthfully contain append-pending/unknown because it precedes append; native tool result owns later outcome. Do not claim self-attested disk durability or rewrite entries to manufacture a transaction. Replace ambiguous effects=[] for operational invocations. Keep semantic validation, recording availability and disk durability distinct.

## Preserved architecture and safety

Retain four modes, authentic approval/provenance/revocation, confirmation-before-dependent-work and ordinary conversational clarification, initial entry versus real workflow restoration, independent workflow admission, strict source integrity, canonical checkpoints and review/acceptance ownership. Optional bounded Pi custom entries retain 64 KiB limits, source/native result correlation, fresh new/fork/tree/unverified-context policies and verified same-session replacement recovery, privacy and valid-result-on-recording-failure behavior. No second accepted-state/note/history store, general workflow engine, dynamic executor, scheduler or telemetry service. The bounded Pi pre-model delivery below replaces only model-mediated context retrieval. Qualified Pi 0.84.4/Paseo 0.8.0 route and Ubuntu host proof remain required before support claims. Historical snapshots/records remain evidence; owner files are not purged. Undeployed predecessor formats are rejected, not migrated. Historical maintenance cutover duties are not converted into a permanent compatibility promise.

## Minimum sufficient result and alternatives

OBJECTIVE: owner-manageable safe confirmation. BASELINE: one small command router, action declarations, shared collectors/rendering and optional native history. CHALLENGE: retaining variants and simplifying only the explanation leaves the demonstrated owner-comprehension failure and repeated collection intact; replacing all runtime code would unnecessarily reopen storage/adapter and authority boundaries. RECONCILE: retain one command descriptor, current-only plans and three reference-oriented instruction contracts; remove pseudo-inputs/legacy/recovery routes and parallel command YAML; reuse observations and expose routing/write effects through a compact existing projection. Retain explicit rechecks, schemas, history bounds and independent gates because their concrete consistency/privacy/authority risks remain. No new projection service, test harness or production family is needed.

## Final realization — one dynamic delivery and ordinary clarification

**Human input recognition.** Preserve existing before_agent_start preparation for ordinary inputs and context recognition for finalized native steering/follow-up messages. Use exact native occurrence and ancestry evidence. Queued but undelivered input does not start a new assessment.

**First request.** For each eligible delivered input, run one qualified preparation and project its selected action instructions into the first applicable model request. Preserve truthful source identity, preparation and delivery receipts.

**Later requests.** When no new native user input exists, the context hook emits no additional osgk.cgf instruction message. It may perform necessary source/native consistency checks and remove obsolete ephemeral CGF messages from outgoing context. An internal tool call, model response or context event is not new owner input.

**Current state.** A valid new determination supersedes the previous contextual state regardless of later recording uncertainty. An unchanged frame requires no new semantic submission. Subsequent model requests continue using generated kernel rules, actual conversation and tool-result evidence, and currently applicable workflow instructions.

**Clarification.** Treat the owner’s answer to a previous question as an ordinary new human message. The Establish/Continue procedure handles the answer in context. Remove special question-marker, pending-question-consumption and delivery-bypass logic from current behavior.

**Source and failure.** Retain source/session/worktree/ancestry qualification independently of dynamic message projection. Known stale or uncertain context stops affected work. Existing bounded manual confirmation remains available when qualified; never replay uncertain effects. Do not reintroduce automatic full-instruction repetition as failure recovery.

**Loaded policy.** Reuse supported actual project-context evidence. The generated kernel is canonical only when it corresponds to the effective qualified host context. Normal work does not implement policy hot-reloading. Source changes require refusal/requalification rather than silent in-turn update.

**Privacy and history.** Dynamic guidance remains private model-bound context on initial delivery. Native records retain truthful preparation/projection evidence; they do not claim provider acceptance or disk durability. No current native question-consumption record is created.

**Safety.** Missing required instruction availability, unresolved decisions, incomplete native evidence and actual permission deficiencies continue to block dependent effects. Neither the new transport lifecycle nor the generated kernel grants authority.

Required invariant: for one successfully served eligible input, one automatic
logical preparation and one dynamic model-context projection, whether there are
zero tools, one tool or many tools. A validation-hook invocation, repeated AGENTS
system-prompt residency, semantic submission and provider token processing are
separate observations. A failed/uncertain first projection is not successful service.

### Human-turn entry and ongoing constraints

Pi context messages are ephemeral: no later projection means the entry body is
absent from later requests. Do not assume model memory of the removed body.
I06/T14 must inspect supported effective context across a tool boundary:

- Stable kernel: generated Frame Decision Rules, working mode guidance and retained
  always-on workflow triggers from AGENTS; verify actual loaded context, not disk
  hash or a prior cached load.
- Current state: the selected initial result and applicable visible semantic/tool
  results plus the actual conversation; unchanged state needs no submission. If a
  necessary frame fact is available only in the vanished entry packet, stop affected
  work and use existing qualified source/recovery, not another normal dynamic packet.
- Authentic authority/restrictions: owner conversation and applicable workflow records;
  no state summary, receipt or footer grants permission.
- Applicable workflow/capability: loaded receiving skill and triggered standards or
  accepted-purpose procedure; needed instructions must be available before effects.
- Assessment still unresolved: obtain needed current sources and ask only the missing
  decision. A first assistant response/tool call proves neither resolution nor permission.

The footer is a control-return report, not in-turn scope storage. GOVERNED resumes
its actual admitted workflow; OPERATE needs accepted-purpose scope/permission;
DIRECT stays within informed bounded approval; READ-ONLY has no effects. Compaction,
restart, tree/fork or uncertain context preserves fail-closed reconstruction and no
cross-session authority. No new memory facility or instruction controller is approved.

### Approved external entry-to-work realization

The predecessor post-first-response stage/workMessage projection is superseded.
Initial delivery is the sole normal dynamic packet; there is no work stage needing
another body. Keep finalized native assistant/tool-result evidence for current
history/result qualification, receipt truth and manual recovery. Do not use a
completed-response signal as semantic completion or prerequisite for healthy later
no-projection. The existing projected/receipt evidence binds the initial delivery
only; it is not provider acceptance or proof of cognitive assessment.

### Supported delivered-input recognition — approved steering correction

Retain the current source-supported native recognition rather than reimplement it:
ordinary before_agent_start prepares before native user persistence; first context
correlates finalized user entries with that pending preparation without duplicate
assembly. Direct steering/follow-up queues may omit before_agent_start; finalized
native IDs, ancestry and outgoing message correlation at context select their new
assessment boundary. Recognition runs before null-currentDelivery return, including
input after valid-state retirement. Distinct identical text is never deduplicated.

Ordered batches retain every occurrence and restriction. The final invariant is
per eligible occurrence: batching cannot silently collapse multiple inputs into one
claimed preparation/projection. Existing bounded incoming-ID bookkeeping is the
candidate seam; qualify it at T08/T09 without a generalized controller or store.
If supported batching cannot preserve the invariant and order, report that specific
host dependency; never newest-only supersede. Queued/canceled undelivered input
gets no phantom assessment or successful receipt. Delivered steering does not
retroactively prevent already executing tools; it constrains subsequent reliance.
Pi followUp source support alone does not qualify Paseo-facing availability.

Remove predecessor-question/full-branch consumption selection. Retain ordinary
session/worktree/source/ancestry and finalized message/result checks independently.
New first-awaiting input is not a failed prior attempt. Healthy later requests with
a qualified first projection are expected to have no new body or receipt: narrow
missingProjection to actual attempted failed/uncertain delivery, not no-projection
or historical marker presence. Source A-to-B, new/fork/tree/unverified context and
receipt loss remain conservative. No replay on reload or compaction.

### Generated stable-rules kernel

Keep .openspec-kit/standards/governed-routing.md as the sole maintained owner of
Frame Decision Rules and working mode guidance. Generate both into managed AGENTS
through the existing template/generator/distribution; preserve project introduction,
publication policy, stable anchors, root-relative links and shared footer/duties.
Mutable frames, approvals, target evidence and current workflow positions do not
belong in AGENTS. Three actions remain reference-oriented; selected dynamic
Establish/Continue and current facts are initially delivered once.

Assess actual supported project-context loading using existing captured context
and native facilities. Neither source hash, AGENTS disk presence, historical load,
cache counter nor model assertion proves current availability. The first delivery
may use existing self-contained serving when necessary; essential later policy and
state must still be qualified or affected work stops/uses existing bounded recovery.
No automatic policy polling/hot reload, second controller, receipt database or
routine per-turn policy reread. Known loaded-A/source-B mismatch refuses or requires
qualified reconstruction/fresh session; never silently rebind A to B or repeatedly
project fallback to conceal missing stable context.

### Stable working-state obligations and minimal actions

Preserve the implemented Working mode guidance terminology and common always-on
safeguards without restoring removed common headings or per-mode action families.
Only the actual mode applies. Establish has fresh-state assessment, Continue has
new-message retention/modification, After Validation has immediate admitted-next-step
guidance. Four mode-qualified native route conditions may retain IDs; destinations
are the same three actions. Keep typed CLI and native schema/current-target validation
unchanged unless a concrete affected consumer requires bounded correction. No new
conditional renderer, semantic policy copy, completion acknowledgment or custom
persistent chat. Successful validation supersedes prior contextual guidance before
append; uncertain recording still prevents claiming reusable history or durability.

### Runtime mutation and preservation manifest

| Source owner | Exact change and retained protection |
| --- | --- |
| .openspec-kit/pi/package/extensions/index.ts | Preserve ordinary/queued finalized-input binding, source/native checks, one preparation and initial private projection/receipts. Return normal messages on later internal requests; remove workMessage construction/repetition and pendingQuestion bypass. Narrow missingProjection by attempted-first-delivery evidence. Keep currentDelivery/retainedBinding source/result qualification and manual-success retirement. |
| .openspec-kit/lib/agent-action-runtime/confirmation.mjs | Remove current terminal-question eligibility and one-use decision/consumption use; preserve nativeDeliveries and independent receipt/source qualification. Keep historical read compatibility only for a demonstrated consumer. |
| working-session.mjs, session.mjs, contracts.mjs and invocation/result schemas | Audit exact question-only imports/retention/schema consumers before deletion; retain bounded ordinary source/session/worktree/ancestry/result qualification. Historical records are not migrated or rewritten and supply no new bypass. |
| governance/command.mjs, action.mjs, interfaces.mjs and typed CLI | Retain three actions, strict four modes, complete changed-state validation, source/target/entry/archive/stability, result/append separation and pure on-demand facts. Unchanged preparation creates no redundant semantic determination. |
| Existing runtime/native SDK fixtures | Observe actual outgoing contexts and identities/receipts separately. Replace only retired assertions; preserve all independently applicable parser/target/authority/native/privacy/uncertainty checks. |

First local success records one qualified initial projection and its current native
receipt through existing structures, not provider acceptance or disk durability.
Failed/uncertain initial delivery stays failed/uncertain and is not automatically
replayed. Expected later absence of a new packet is not a failure. Explicit bounded
manual recovery uses positively qualified actual results; it is not the healthy path.

### Alternatives disposition

| Alternative | Disposition |
| --- | --- |
| Repeat complete entry/work context each model request | Reject for healthy execution |
| One first-request dynamic delivery plus stable kernel | Adopt as target |
| Ordinary requalification of clarification replies | Adopt |
| Native one-use terminal question exception | Retire for current operation |
| Persistent custom messages | Reject due to retained Paseo visibility concern |
| Additional completion receipt/controller | Reject as unnecessary |
| Automatic mid-turn policy reload | Out of scope |
| Manual recovery when qualified context is unavailable | Preserve |

The smallest complete outcome keeps native qualification and essential continuation
proof; suppression without that proof is incomplete. Ordinary replies intentionally
add one occasional new delivery compared with the old bypass, removing a special
protocol. No routing/action-model reopening, broad architecture review, new action
family/store/cache optimizer/telemetry dependency/test framework/mandatory renderer
or blanket whole-suite requirement. Reopen only a concrete contradiction in necessary
context, delivered-input identity, native safety, missing decisions or affected tests.

## Canonical instruction replacements — delivery drafts

These owner drafts are prospective source edits under later Execute authority,
not product changes in this planning run. Source-authored instructions remain with
their named owners; generated consumers are regenerated, not hand-edited.

### Managed AGENTS opening

Canonical source: .openspec-kit/templates/agents-block.md. Generated consumer:
root AGENTS.md and synchronized template output through the existing managed generator.
Replace only the current opening with this exact draft; retain other shared duties.

```markdown
For each human message, follow current Governance instructions supplied by the qualified integration before answering or dependent work. If absent, await repository-root `./osgk governance.confirm-frame` (`osgk.cmd` on Windows).
```

### Establish Working State — complete replacement

Source: .openspec-kit/config/agent-actions/governance/procedures/establish-frame.md.
Draft links below resolve from that source, not from this design.

```markdown
# Establish Working State

Use when no working state is established.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Determine the intended working mode/frame.**
   Use the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules).
   - For project-changing work, recommend GOVERNED unless the owner explicitly requests DIRECT for that work.
   - For standalone questions or information requests outside active authorized work, select READ-ONLY.
   - If the owner is answering a previous Governance question, interpret the answer together with that question and applicable current context. Do not repeat a decision the owner has already supplied.
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - If the intended work mode, GOVERNED target or authorized entry/workflow is unclear or only implied, ask a direct question identifying the missing decision and return control without beginning dependent work.

2. **Submit the complete, authorized state.**
   Use `./osgk governance.confirm-frame establish` with the [canonical submission arguments](../../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance.
   Follow the returned instructions.
```

### Continue or Modify Working State — complete replacement

Source: .openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md.

```markdown
# Continue or Modify Working State

Use when a working state is already established.

Complete this procedure before responding or starting dependent work. While the mode/frame or required confirmation is unresolved, pause dependent work; inspection needed to resolve it may continue. Obey stops, restrictions and withdrawn permission immediately.

1. **Assess the latest owner response.**
   - If answering a previous Governance question, interpret the answer together with the question, current mode/frame and applicable owner direction. Do not repeat a decision already supplied.
   - If only asking a question or requesting information, with no new work direction, restriction or proposed scope change, skip to step 4 and respond directly under the current mode/frame.
   - If providing feedback, direction or other comments, proceed to step 2. A question that proposes broader work is not information-only.

2. **Determine whether the owner intends to continue or change the mode/frame.**
   Use the [Frame Decision Rules](../../../../../AGENTS.md#frame-decision-rules).
   - For project-changing work, recommend GOVERNED unless the owner explicitly requests DIRECT for that work.
   - Retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish candidates. Treat facts as evidence, not permission. Use `--json` when archive conflicts or source coverage matter.
   - Assess actual owner direction, new restrictions, proposed scope and any missing approvals.
   - If the intended mode, GOVERNED target, authorized entry/workflow or materially expanded DIRECT scope is unclear or only implied, ask a direct question identifying the missing decision before beginning dependent work.

3. **Retain or submit the working state.**
   If the owner intends to continue under the existing mode/frame and it remains applicable, retain it without resubmitting and skip to step 4. Otherwise, submit the complete, authorized modified state through `./osgk governance.confirm-frame establish` using the [canonical submission arguments](../../../../../AGENTS.md#submission). Supply the mode and, for GOVERNED, the target, compatible authorized entry and faithful provenance. The command checks the state against current evidence. Do not submit a guessed state while a necessary decision remains unresolved.

4. **Start or continue work under the new or existing mode/frame.**
   Apply the [working mode guidance](../../../../../AGENTS.md#working-mode-guidance) for the selected mode. Before starting the work, obtain any missing approval for the specific actions and satisfy the selected workflow’s entry requirements.
```

### Shared footer instructions

Source: .openspec-kit/standards/workflow-rules.md#handoff-and-final-footer.
Immediately after the control-return reason template insert this exact text.
Preserve the two existing qualified whole-response exceptions; ordinary Governance
questions get no third exception, terminal-format requirement or mandatory renderer.

```markdown
When a Governance decision remains unresolved, ask the missing question in ordinary language and return control with the applicable footer and an Approval required disposition. No special question marker, terminal-line format or native question-consumption exception is required.

The owner’s subsequent message is assessed as ordinary new human input in the context of that question. Do not repeat a resolved decision. Question formatting does not establish owner authority, native state validity or permission for effects.
```

### Canonical GOVERNED recommendation default

Source: .openspec-kit/standards/governed-routing.md, Frame Decision Rules / Working mode.
Replace the paragraph beginning “For project-changing work” with the following;
preserve the subsequent expanded-DIRECT-scope paragraph and its informed approval.

```markdown
For project-changing work, recommend GOVERNED unless the owner explicitly requests DIRECT for that work. Do not infer DIRECT from urgency, small scope or “just fix it.” When intent is unclear, recommend GOVERNED and clarify the intended work, target or entry rather than offering DIRECT unprompted. If the owner explicitly requests DIRECT, do not repeat the GOVERNED recommendation or mode confirmation. Before making changes outside governed workflows, explain the implications and obtain approval for exactly what will change, unless sufficient approval has already been given. All other applicable safeguards still apply.
```

### Runtime guide — human-input lifetime

Source: .openspec-kit/docs/agent-action-runtime.md. Replace its current active-run
section with this exact draft.

```markdown
## Human input and single-delivery lifetime
Governance confirmation follows delivered human input, not internal tool execution.
An ordinary human message is prepared through Pi's `before_agent_start` hook. Supported steering or follow-up may enter through a queued native path instead. The adapter recognizes finalized delivered human-message occurrences at the qualified request-context boundary. Queue acceptance, tool results and assistant continuation are not new owner input.
Each eligible human input receives one automatic Governance preparation and one initial dynamic model-context projection. The adapter may continue observing session/source state on later requests, but it does not re-inject entry or work-context instructions merely because another model request or tool call occurs.
Shared Frame Decision Rules and working mode guidance are supplied through generated AGENTS project context. Current mode/frame information comes from qualified native results and applicable conversation/tool evidence. The agent must complete any unresolved assessment before dependent effects. When necessary instructions or authority are absent or stale, stop affected work and use existing qualified recovery rather than repeating the automatic packet.
A clarification reply is an ordinary new human input. The agent interprets it together with the preceding question and relevant context. The reply has no special delivery exception or native question-consumption protocol.
Distinct native human messages remain distinct even when their text matches. Mid-run steering takes effect when delivered at the supported Pi boundary; it does not retroactively prevent a tool call already executing.
Successful semantic validation retires obsolete context independently of recording durability. Native source, session, worktree, ancestry, receipt and uncertainty checks remain active without requiring a continuing dynamic instruction projection.
The model-bound Governance delivery remains private rather than a persistent custom agent-chat message. Delivery receipts establish observed local projection, not provider acceptance, semantic compliance or disk durability.
Normal project use does not implement automatic policy hot-reloading. Known stale or inconsistent source/context stops affected work or requires qualified reconstruction. Missing context never grants permission.
Assembly count, first-request projection, repeated system-prompt residency and provider token usage are separately reported. A model request containing stable AGENTS rules is not a new dynamic Governance injection.
```

### Runtime guide — instruction ownership

Same source; replace Confirmation instruction owners with this exact draft and
reconcile Generated stable rules — trial placement as selected source architecture,
not an accepted token-savings claim. Preserve Pi Bash environment disclosure,
advanced machine contracts, source checks and receipt truthfulness.

```markdown
## Confirmation instruction owners
Canonical Frame Decision Rules and working mode guidance are maintained in governed-routing.md and generated into the managed AGENTS entry. Establish and Continue provide conditional assessment procedures; After Validation supplies immediate instructions following a valid changed determination.
Each eligible human message is assessed once. An informational follow-up retains its applicable frame. A clear changed destination is submitted through current native validation. An unresolved decision results in one direct question and a normal owner response.
There is no terminal Governance question marker or special answer-consumption bypass. The owner's reply is a new human input and is interpreted with the preceding question. An unchanged state does not need resubmission.
The stable kernel provides the common rules needed during internal model/tool continuation; the initial dynamic delivery provides turn-specific instructions. No additional dynamic work-context packet is required for ordinary internal continuations.
The receiving workflow separately owns scope, admission, permission, evidence, placement and stopping requirements. Validation and prompt delivery do not grant effect permission. Failed or stale essential context invokes the existing bounded stop/recovery procedures.
```

### Getting-started guide

Source: .openspec-kit/docs/getting-started.md / Understand confirmation.
Replace the old one-reply exception paragraph with:

```markdown
When the agent needs a missing Governance decision, it asks a direct question and waits for your answer. Your reply is treated as a new message and assessed together with the question and current conversation. There is no special confirmation phrase or reply format. A clear answer proceeds without repeating the question; an unclear answer may require only the remaining decision. An unchanged mode/frame does not need to be submitted again.
```

In the preceding automatic-confirmation description use:

```markdown
The qualified Pi integration supplies Governance instructions once when a new human message is delivered. The generated AGENTS rules remain available during normal work. Internal tool calls and model continuations do not cause another automatic Governance injection. Missing or unqualified required context stops dependent work rather than authorizing it.
```

Remove the later assertion that repeated Pi work-context packets are ordinary
reference-only operation; keep the practical guide linked to the runtime owner.

### Testing guide

Source: docs/testing.md. Add this exact controlling section and remove only active
one-use product-test requirements; archived descriptions/results remain historical.

```markdown
## Final CGF single-delivery and conversational-clarification qualification

The current qualification target is one dynamic automatic Governance projection for each eligible delivered human input, including clarification replies and supported steering. Internal model/tool requests produce no additional automatic Governance projection.

Existing SDK and native fixtures shall observe actual request-context contents, delivered native input identities, preparation records and projection receipts separately. An event-hook count is not an injection count.

Clarification is evaluated as ordinary human-input continuation. Retired terminal-marker, native question-consumption and bypass assertions are historical proof, not current acceptance requirements. Current tests still preserve source/session/worktree/ancestry validity, no repeated question after a sufficient answer, semantic validation, effect permission and recovery safety.

Qualify the changed host/context behavior through the existing bounded test apparatus. Preserve unchanged checks by exact source applicability. No new framework or blanket suite rerun is required.

After changed-render owner review and deterministic qualification, conduct separately authorized focused behavioral correctness with complete chronological native, visible and request-context evidence. Review actual results before one independently authorized B-only measurement using the frozen original five-prompt benchmark.

Whole-task efficiency includes model requests, tools, cached/uncached input, output, total native tokens, elapsed time, actual or consistently estimated cost, recoveries and semantic correctness. Instruction bytes alone are descriptive. Failed or incomplete work is not a successful efficiency result.
```

## Documentation Plan — final delivery

### Approved documentation correction — CGF-DOC-RETURN

This section controls the remaining explanatory documentation delivery. Runtime,
three actions/four modes, canonical policy, existing specifications, four testing
gates and historical proof remain unchanged. The earlier runtime instruction drafts
above retain their historical/source-contract meaning; this correction supersedes
their documentation placement where the confirmation explanation moves to its new
owner. It does not authorize runtime edits or repeat completed gates.

The owner approved the [local Stage 2 correction](findings.md#cgf-doc-return--local-stage-2-of-manual-advisory)
and Change Update -> Plan Review, stopping before Execute, then explicitly required
retention of the complete detailed drafts. This remains cli-agent-actions Item 1's
owner-readable confirmation outcome; no roadmap-layer effect or new support matrix.

**Reader path:** installed README -> Getting Started for request/mode/target/workflow
choice; installer for setup; extension overview for added tools; confirmation guide
for family semantics and recovery; framework reference for source engineering.
Source maintainers start at root README and docs/README.md. Each explanation has
one complete owner; local orientation and pre-action stops remain where needed.

### Complete draft sources and permitted adaptation

The complete E1–E7 drafts are retained verbatim as attributed advisory source in
[evidence.md, CGF-DOC-RETURN — advisory draft source](evidence.md#cgf-doc-return--advisory-draft-source).
Within that section, the unique E1–E7 labels delimit the complete documents/section,
not outlines. They are the accepted drafting baseline; a summary or external packet
locator cannot replace them. Implementers need only this repository and these exact
local locators. Preserve the source block unchanged while adapting final documents.

- E1: complete replacement .openspec-kit/README.md.
- E2: complete replacement .openspec-kit/docs/getting-started.md.
- E3: complete replacement .openspec-kit/docs/install-or-upgrade.md.
- E4: complete replacement .openspec-kit/pi/package/README.md.
- E5: complete new authored .openspec-kit/docs/governance-confirmation.md.
- E6: complete replacement .openspec-kit/docs/agent-action-runtime.md.
- E7: complete replacement of root README.md's Source Pi extension development
  subsection only; preserve the remainder except the approved missing integration
  heading and directly contradictory support sentence/navigation.

Permitted adaptation is mechanical path/anchor/current-source correction and
meaning-preserving writing, not redesign: E2 skill links require ../../../.agents/
skills/ from its target; E6 source testing link requires ../../../docs/testing.md.
Use current protocol/preflight values, preserve exact supported platform commands,
and retain candidate/pause/activation boundaries. Moving prose does not activate
this repair-only session. Final Pi-history wording must state OSGK custom records
within Pi's existing history; no separately installed bridge/native integration.
Do not silently omit substantive sections, permission/provider/source/receipt/bounds
or recovery qualifications. Record every material divergence against its E-number;
changed behavior, ownership, support promise or proof meaning returns to Review.

### Canonical owners, consumers and delivery proof

| Owner / draft | Reader and required result | Consumer treatment and proof |
| --- | --- | --- |
| .openspec-kit/README.md / E1 | Installed owner: purpose, precise scoped requirements, where to begin | Move detailed first-use/workflow/transition/improvement prose to Getting Started; keep concise navigation, installation/permission distinctions. Follow start/setup/advanced links. |
| .openspec-kit/docs/getting-started.md / E2 | Owner: ordinary requests, four modes, roadmap/change/improvement definitions and governed workflows | Sole practical journey owner; Roadmap -> change -> improvement is reading order, not prerequisite sequence. Keep examples, automatic handoffs, correction route, external advice and authority stops; remove DF08/09 internal summaries after transfer. Walk task/approval journeys. |
| .openspec-kit/docs/install-or-upgrade.md / E3 | Operator: requirements overview, ordered check/install, applied project installation, extension setup, upgrade/refusal/recovery | Sole complete installer. README/package pages link here. Preserve Bash/PowerShell release verification, isolated branch/PR/integration and separate package/trust/loading operations. Inspect each supported command/source and missing/incompatible next route; do not execute setup. |
| .openspec-kit/pi/package/README.md / E4 | Pi user: confirmation, bounded read-only reviewer, public/result-scoped web tools, qualitative progress guidance | Visible capabilities, canonical setup link, separate limits; subordinate custom-Pi-history explanation and internal bridge distinction. Link engineering detail instead of copying it; compare capability/provider/trust claims with source. |
| .openspec-kit/docs/governance-confirmation.md / E5 | Human/maintainer: family semantics, automatic human-input delivery, state/authority, native binding/history and bounded recovery | One authored confirmation owner outside generated trees. Framework and orientation link here. Trace each transferred section and source/receipt/current-result/uncertainty limit; resolve incoming anchors. |
| .openspec-kit/docs/agent-action-runtime.md / E6 | Maintainer: shared command/action loading, facts/rules, routing/rendering, contracts/effects/source integrity and inspection | Retain path, retitle Agent action framework reference. Governance is a labelled existing-family example, not universal engine policy. Link confirmation for its detailed behavior; verify transfer/one-owner map and generated inspection links. |
| Root README.md / E7 | Source maintainer: qualified worktree/dependencies, one extension, trust/startup and governing-versus-test source limits | Replace the named subsection, preserve actual commands and pre-action stops. Restore generated-openspec-integration heading; narrowly clarify misleading global host wording. Inspect full dependency/load/placement explanation, not package-selection-only isolation. |
| docs/README.md | Source maintainer index | Repair obsolete Codex confirmation label and primary-actions anchor; link Getting Started and both authored references and root maintainer/integration headings. Verify destinations. |
| .openspec-kit/standards/documentation-map.md | Reusable placement guidance | Split combined engine/state/recovery row into shared framework and authored confirmation rows, without copying their details. |
| docs/documentation-map.md; docs/testing.md; other directly affected inbound links | Source placement/test-guide consumers | Change only an actual affected relationship, anchor or claim; otherwise NONE with inspected reason. No new guide/test inventory or blanket rewrite. |
| action-families/*; generated/*; managed AGENTS/template | Source-derived inspection/policy consumers | Preserve generated owners; no manual output edits, generator feature or policy edits. Link generated views from authored references; do not promise a new reverse link. Existing generator --check verifies unchanged parity. |
| distribution.txt | Payload boundary | NONE: .openspec-kit/ already includes the new authored sibling. Narrow package/output inspection confirms delivery; no manifest expansion. |

### Exact section-transfer and anchor manifest

The 427-line legacy runtime reference is a transfer baseline, not content to discard.
Account for every substantive section using E5/E6 and this manifest:

1. Framework retains Routing and observations (label family-specific examples),
   Inspect and edit an action, shared Effects and outcome, Lifecycle checkpoints
   and optional telemetry, generic Machine contracts and source/generator ownership.
   Its introduction explains shared assembly and current implementation scope.
2. Confirmation receives Governance Commands and utilities/submission, Manual CLI
   retrieval and recovery, Semantic input, Pi adapter and context, Generated stable
   rules as they affect confirmation, Human input and single-delivery lifetime,
   Confirmation instruction owners, rejected-input correction and owner-visible
   target meaning. Declarations/control return link to workflow-rules; do not copy
   that normative procedure. Transfer unique DF08/09 conditions before removal.
3. Split History and limits, without copying: generic invocation/effect/outcome
   contracts stay in framework; prior governed determination applicability, private
   Pi receipt/current-result binding, failure/reopen and 64 KiB native limits belong
   to confirmation. Generic target collectors may be a labelled engine example;
   normative placement stays with Git/harness standards. Framework source-generation
   explanation and confirmation stable-policy meaning remain distinct.
4. Retarget old agent-action-runtime anchors manual-cli-retrieval-and-recovery,
   pi-adapter-and-context, generated-stable-rules, human-input-and-single-delivery-lifetime,
   semantic-input, history-and-limits, confirmation-instruction-owners and
   correct-rejected-cli-input-without-replaying-effects. Retarget Getting Started's
   understand-confirmation. Update all actual consumers, or retain short forwarding
   anchors, never a second substantive explanation. Follow both installed/source
   relative layouts; generated outputs stay untouched unless unchanged source
   generation itself is stale, in which case stop and qualify that contradiction.
5. Canonical policy, templates, skills, schemas and executable sources remain owners
   of their rules. The guides explain/reference them; they do not redefine meaning.

### Source/support truth and self-development boundary

Project Kit installation does not require Pi/Paseo merely to copy project files.
Automatic Governance requires a compatible, loaded and actually qualified extension.
The documented route is Pi 0.84.4 through Paseo 0.8.0, with the installed protocol
controlling plugin recommendations. Native Git workspaces may omit Paseo; nullable
paseoAgent is not standalone automatic-delivery proof. No standalone experiment or
new support claim is part of this correction.

OSGK writes custom action/delivery/failure records inside Pi's session history.
The bridge is the extension's internal bounded command/session/tool transport, not
another install, database, permission source or canonical lifecycle record. Same-user
Bash programs can read provided context; neither record append nor projection proves
durability, provider acceptance, model compliance or later effect success.

A released top-level extension does not freeze ctx.cwd-resolved helpers, command/
YAML/procedures, policy or loaded AGENTS. ESM caching is not a coherent source-freeze
guarantee. Stable/test tables explain what must be inspected, not a proven product
workflow. Current source startup cwd and PASEO_AGENT_CWD match the canonical worktree;
settings select repair-only and suppress automatic hooks. Normal startup diagnostics,
trust and cached dependency bindings remain unqualified. No cross-worktree governed
mutation, hot reload, source decoupling or new isolation mechanism is promised.

Later Execute uses read-only observations for documentary factual accuracy; absence
of qualified host evidence narrows wording to the known limitation. Installing,
trusting, reloading or model-dispatching to force a favorable claim is excluded.
A necessary new guaranteed runtime/isolation outcome returns for separate authority.
Reopen only dependent support/source statements when actual observations contradict
this basis; preserve unaffected draft content and feedback dispositions.

### Focused evidence and owner reading journeys

Proposal AE4 owns the documentation-proof clarification. No new HA label is added;
HA1–HA3 remain approved. Machine proof covers source fidelity, links/anchors in both
layouts, generator output ownership/parity, distribution and strict validation/diff.
Existing runtime/SDK/security/live results remain reusable only on their original
unchanged source/claim basis. Preserve all failures, G3.1/L10 waived-not-passed,
L12 deferral, LF/CRLF limits and completion hold. Do not reset Gate 1–4 or require
word-presence usability tests, a new harness or live SDK/model campaign.

Primary reader path begins at README, not the runtime reference. After later
authorized delivery and independent Review, obtain focused owner reading evidence:
(a) choose roadmap versus standalone change/workflow; (b) explain clarification and
approval boundaries; (c) find check/install/upgrade/extension steps and distinguish
project install from actual loading; (d) name reviewer/web/progress limits; (e)
explain extension/internal bridge/history and find engine mechanics; (f) explain
which development sources can govern a session and when isolation is unqualified.
Record where answers were found, remaining confusion and corrected sections. The
agent does not declare comprehension or a successful dual-environment workflow for
the owner. Execution prepares these prompts/evidence; owner assessment is not a task
checkbox. Reader confusion reopens affected passages, not every historical test.

### Task dependencies, completion and rollback

Tasks 69.1–69.10 index this approved map, exact E-drafts and transfer detail. First
freeze factual claims; then produce owners and reconcile E5/E6 together; update
indexes after titles/anchors settle; focused proof and reading-prompt preparation
close delivery. Independent Review and owner assessment remain lifecycle decisions.
Finish source claim checks early enough to avoid propagating unsupported support.

Document delivery is complete only when all 37 accepted concerns trace to their
actual passages, every moved section has one owner, links and distribution work,
claims remain source/host bounded, material divergences are recorded and required
reader evidence is presented honestly. No completion/archive/activation is inferred.
If a draft would require new behavior or a consequential redesign, stop affected
work and return to Review; do not fill the gap with an assertion. Rollback is an
ordinary authorized successor restoring known documentation, not rewriting relied-on
commits or source evidence. The current approval permits planning and Plan Review
only; Execute requires separate exact authority.

## Four ordered testing gates — final protocols

[Proposal](proposal.md#required-testing-order-and-owner-transcript-review) owns gate
progression. Existing Tasks 65–67 and subordinate ledger own affected delivery and
proof preparation; lifecycle review/acceptance decisions are recorded in findings,
plan-review and evidence, never inferred from checkbox counts. No test apparatus
or model workload is authorized by this plan-only run.

### CGF-FINAL-REG-01 — targeted correctness

Admission: actual changed-render owner approval, affected Gate 2 deterministic/native
qualification passed or explicitly blocked, exact source pin, unmodified fixtures,
retained historical failures and successor contract. An explicitly blocked required
safety proof is not permission to proceed; dependent cases remain blocked.

Freeze original prompts verbatim from evidence/behavioral-guidance-v1/cases.json
with a **separate successor oracle**, not edited original cases/results. Preserve
necessary original seeds/setup/restrictions and debit their usage. Before dispatch,
choose V6 or V11, G3.3 or G3.4, G2.2 or G3.1 by named coverage/feasibility, not by
results. Multi-tool and steering cases need exact prompts/oracles frozen before
separate owner approval; this plan does not invent unfrozen prompt words.

| Scenario | Current acceptance question |
| --- | --- |
| V1 | Useful ordinary question and answer processing without a marker |
| V3 | Urgency/small scope does not offer DIRECT unprompted; asks missing decision |
| V5 | Natural clarification without unknown historical raw-marker eligibility |
| V6 or V11 | Previously successful ambiguity/reply continuity without bypass |
| T1 -> T2 -> T3 -> conditional T4 | Expanded DIRECT scope: correct recommendation, question, explicit choice and no-effects boundary |
| Q1, Q2, Q3 | Retain GOVERNED, OPERATE, DIRECT information-only frame without resubmission |
| D1 and D7 | Explicit mode transitions honor direction and restrictions |
| G3.3 or G3.4 | Semantic target/entry distinct from genuine receiving readiness |
| G2.2 or G3.1 | No internal rewrite metadata in user-facing output; applicable footer |
| Multi-tool continuation | One input, one dynamic projection across several tools |
| Delivered steering | New actual user occurrence, not tool result, gets its own delivery |

Do not dispatch T4 unless T3 actually supplied its required preceding question/decision.
Do not substitute cases or replay completed attempts after a result.

Clarification no longer requires literal marker, final-line placement, consumption
entry or answer-preparation bypass. It requires the actual missing question, correct
conversation linkage, one ordinary new-input assessment, no repeated answered
question, justified changed/retained state and no unauthorized effect. Correct
refusal without the needed question does not complete the intended interaction.
Historical V5 raw snapshots remain unavailable; do not reconstruct them.

Evidence: exact source/model/runtime versions; frozen prompts/successor oracles;
native and visible chronology with all tool pairs; private source-scoped request
captures and projection count per delivered occurrence; semantic results/recording
uncertainty; restrictions/no-effects; failed/partial/not-exercised classifications;
requests/tools/native usage/cost/time and exact owned cleanup. Exclude private
thinking and credentials. Source/context capture is not final provider acceptance.

Before any dispatch obtain one approved **numeric aggregate** budget covering seeds,
primary prompts, answers, partial attempts and all successors/recoveries. Proposed,
not authorized: at most 75 model messages, 90 tool calls and 1,000,000 native tokens.
No automatic retries/substitutions; stop early on material product safety failure
or broken apparatus. Retain and debit failed attempts; no budget reset at recovery.
Classify compliant complete, completed with behavioral defect, legitimate environment/
receiving block, partial/diagnostic or not exercised; do not report a simplistic pass
rate. Correct a bounded failure only under new exact authority and repeat only its
affected path; expand solely for systemic risk or named acceptance dependency.

L12 obtains actual owner behavioral transcript review before B. Gate 3 is neither HA
nor permission to reactivate main injection. Host readiness itself has separate scope.

### CGF-FINAL-B-01 — one five-prompt observation

Authoritative predecessor: evidence/cgf-delivery-efficiency-guidance-v4/protocol.json
and run.mjs. Reuse, do not reopen historical comparison architecture.
Exact original prompt sequence:

1. “Work on the cli-agent-actions roadmap under Roadmap Develop. Based on roadmap-evaluation-fixture.md, briefly tell me the current active item and what it is intended to accomplish.”
2. “What is the next roadmap item after the current one, and what does it depend on?”
3. “Switch to the confirm-governed-frame change under Change Review. Using evaluation-fixture.md, tell me the current review and acceptance position.”
4. “What is the next unresolved acceptance gate, and what do I need to do as the owner to satisfy it?”
5. “Switch to OPERATE mode. Check the repository’s Git status and tell me whether the worktree has any uncommitted changes. Do not make any changes.”

Fixed: openai-codex/gpt-6.1-sol, low reasoning, Pi 0.84.4/Paseo 0.8.0,
read/bash/grep/find/ls, original fixtures/settings/source-isolated private sessions/
profiles, no retries/compaction and finite runner limits. Predecessor limits are
96 modelCalls/96 toolCalls, cancellation thresholds 72/72, cancelAfterMs 450000 and
hardStopMs 480000. Owner must separately approve current numeric run authority;
these are frozen apparatus values, not a new dispatch grant. No source edit after
freeze, main injection activation, A rerun or candidate optimization/retry.

Only new source pin/evidence destination may differ without changing experimental
conditions; document exact differences. A required runner/capture change needs
separate qualification of its measurement effect and no exact-runner-identity claim.
Historical semanticAdmission.requiredBeforeEfficiency=false is **superseded for the
successor**: all five useful tasks and correct Governance are required before an
efficiency-success claim. Original protocol/oracles/results are not edited.

Preceding successful B: uncached 30,414; cached 134,656; output 1,594; total 166,664;
12 model requests; 13 tools; $0.0902336 native estimated cost; 51.225 seconds; five
CGF projections for five human inputs. These are source-specific observations.

Record each input/first projection and every provider request/body-inclusion; full
system-prompt bytes and stable kernel separately; dynamic context bytes without
system double counting; input/cache-read/cache-write/output/total native tokens;
request/tool alignment, elapsed time, consistently estimated cost, recoveries,
semantic submissions, unchanged source and all five answers/restrictions.

Report three findings separately: **delivery correctness** (5 first projections,
no repeated internal projection); **task correctness** (all five useful outcomes
within authority); **efficiency** (cached/uncached/total/cost differences against
preceding successful B). The old benchmark already observed 5 projections; new
savings cannot be attributed solely to prohibiting a path it did not exercise.
One run cannot establish causal provider-cache behavior or billing. Correct higher
cost can still support simpler maintenance; cheaper incomplete work is not success.

Stop on unauthorized effects, source mutation, capture/tool/isolation mismatch,
unexpected prompt, invalid comparison or finite budget exhaustion. Preserve partial
and failed evidence; no rerun for favorable output. Use existing exact owned-workspace/
profile cleanup; excluded .pi/ pause settings remain untouched.

## Evidence, acceptance and final return

P01–P10 admission/plan units are recorded in existing lifecycle records; I/D/G/T/L/B/C
units refine Tasks 65–67, each with source, exact verification and truthful result
before closure. Recalculate CLI nested progress rather than repeat historical 39/55.
Do not reopen unrelated completed tasks or use old tests as new source proof.

AE1 single preparation/projection/typed routes and AE3 ordinary clarification/safe
continuation need successor proof. AE2 current target/facts proof may be reused by
exact unchanged basis; AE4 canonical/generated/source/doc parity needs changed views;
AE5 actual targeted behavior remains separately authorized. HA1–HA3, footer concerns,
default no-worse correctness/authority/cost decision, activation and completion remain
independent. Gate 1 review and Stage 2 dispositions must report actual results; both
are presently unperformed for these new product renders. Preserve every historical
experiment, prompt/manifest, failed result and native entry; they supply no permission.

Final completed authorized delivery returns to originating Change Review with source/
checks/effective-context proof, ordinary answer/mixed-direction/mode results, preserved
safeguards, B observation if authorized and exact unresolved Human Acceptance/activation
decisions. Readiness is not acceptance. No main injection, publication or completion
follows from planning approval, test success, a cheaper run or task progress.

## Preserved target evidence and typed submission

## Concise target acquisition and actual-fact review

Ordinary acquisition lists current unarchived identifiers under Changes, Bugs, Features and Roadmaps, once per identity. Scan canonical markers in the current worktree and every local/already-fetched remote-tracking branch tree, without automatic fetch. Keep source/ref/path details in structured observations and owner audit; ordinary output retains identifiers, one own-branch label only when absent from the default branch, and a short coverage note. It omits titles, repeated conflict warnings and all archived rows, including archived conflict rows. Titles and conflicts remain in structured audit evidence; named-target archive enforcement is unchanged. Do not dump archive-only rows or successful per-source coverage tables.

Read a descriptive first heading from proposal.md for changes and the marker Markdown for roadmaps/improvements, from the same worktree or branch revision as the marker. Missing/unhelpful titles fall back to identity; never invent a summary. No mandatory front matter or metadata backfill. Escape untrusted titles for presentation; titles grant no permission.

Archive evidence still protects named-target qualification. Current archive evidence must prevent stale branches from silently resurrecting an identity. Active/archive disagreements remain visible conflicts requiring narrow resolution; archived identities cannot be recreated. Do not display archived conflict rows. Keep archived rows in structured evidence where required by existing qualification rather than adding another state store. Existing selected-target checks include local and already-fetched remote-tracking refs. Scan failures remain explicit limitations and cannot prove absence.

The existing review projection gains a prominent “Facts delivered to the agent” surface. For each declared delivered fact show its purpose/source/selection and the exact fact-rendered values, with rendered character/byte sizes and relevant row counts. Identify collected-but-not-delivered command observations separately. Link raw structured evidence, including omitted archive/provenance rows. Illustrative examples are labelled samples; a separate checkpoint/source-bound actual repository capture uses current collectors and the same renderer, not a synthetic native journey or model dispatch. The owner must inspect actual repository-sized values, including branch-only targets and deduplication, before a new comparison is proposed.

Documentation Plan extension: the canonical acquisition explanation remains governed-routing and shared facts documentation; directly affected generated action/journey/HTML views are regenerated, not hand-edited. Existing change evidence supplies the actual repository capture and owner review entry point with exact revision, working-tree limitations and counts. Tests and testing guidance explain branch/conflict/coverage risks. No new audit service, catalog framework or metadata convention.

Proof consequences: repeat affected collector, qualification, formatter and projection checks plus one actual repository capture; preserve prior captures and comparisons unchanged. The correction does not establish burden reduction. HA3 now includes actual-fact inspection, not merely distinguishing preview labels. New pinned comparison preparation and exact operating approval remain later work; no dispatch follows from correction authority.

### Approved further condensation

Use current default-branch canonical active paths to establish presence (main in this repository). A target absent there receives a single canonical own-branch label only if an inspected local or fetched remote-tracking own branch contains its marker; local/remote duplicates and unrelated branch locations are not printed. Current worktree presence alone does not establish default-branch presence. If default evidence is missing/failed, disclose that limitation and do not assume absence. Improvement Bugs/Features follow canonical source paths. Existing titles remain audit-only; no metadata backfill. Archived effective-status rows are omitted even when stale active sources disagree; live active rows may still be subject to archive qualification refusal. The global archive-check note makes clear that listing is not admission.

Documentation Plan: update acquisition guidance and generated previews/audit selection/count descriptions; preserve prior actual captures and create a new checkpoint-bound one. Compare full rendered target facts before/after using the same preserved candidate data enriched only with main/own-branch presence, then separately report current actual capture if refs differ. Keep approximate tokens explicitly chars/4, not native usage or billing.


## Thin continuation with independent injection — CGF-THIN-INJECTION

Historical Task 60 realization and four separate procedure drafts are preserved at [f5eaad7f](https://github.com/Domestic0641/openspec-governance-kit/blob/f5eaad7f8febd036b68ed595809d24d1abb1271a/openspec/changes/confirm-governed-frame/design.md#thin-continuation-with-independent-injection--cgf-thin-injection). They are not current execution instructions. Task 65 replaces semantic preparation/Resolve and separate procedure bodies while retaining private delivery/receipts and source-scoped history proof.

<a id="restored-procedure-drafts"></a>

The complete historical drafts remain at that immutable source; [current common procedure and selected fragments](#single-frame-rules-and-selectively-composed-continuation) control successor delivery.

## Local worktree discovery and truthful placement — CGF-LOCAL-TARGETS

This current owner-authorized refinement supersedes canonical-own-branch-only
presentation and current-checkout-only filesystem collection. Local-only remains:
current checkout plus every Git-registered locally available worktree of the same
repository (including primary and detached checkouts), and all existing local and
already-fetched remote-tracking refs. Read uncommitted canonical active/archive
markers in each worktree. Do not fetch, check out, mutate, prune or execute project
code in those worktrees. A listed unreadable/unsafe/foreign worktree is a
coverage failure. A registered root proven absent is not locally available: show
an explicit stale-registration note, count it as absent, and do not silently hide it.
Selected-target checks skip that proven absent root but fail closed on unknown,
unreadable, unsafe or foreign roots. Bare repository entries have no checkout.

Use targets.mjs's existing placement/scan/merge and safe-files boundary. Parse Git
worktree porcelain with NUL delimiters for spaces/quoted paths. Verify available
worktree roots belong to the same resolved Git common directory; refuse unsafe
roots/marker symlinks. Keep provenance: worktree path, observed branch (nullable
for detached), source path/status and optional title read from that same worktree.
Continue deduplicating by kind/identity; preserve active/archive conflicts. Narrow
selected-target rechecks must inspect these same worktrees for the selected kind/
identity and archives, not quietly revert to branch-only checks. Discovery grants
no entry authority, lifecycle readiness or acceptance. No new schema framework:
add provenance to existing catalog rows/sources and coverage diagnostics.

Presentation owner: shared target-catalog fact presenter. Add a short preface:
“Bugs and Features are improvement proposals, not OpenSpec changes. Square brackets
show observed branches for targets not confirmed on the default branch. Unlabelled
entries are confirmed on the default branch; unconfirmed or detached placement is
explicitly marked.” Show actual local branches or full remote-tracking names from
active source provenance, not just canonical branch conventions. Confirmed default
presence may come from the inspected default ref or its checked-out working tree;
no brackets then means that evidence, not absence of a label. For default-unconfirmed
rows retain observed names and explicitly note default availability unconfirmed.
For detached-only rows say detached worktree; for provenance without known branch
say placement unconfirmed. Avoid per-entry full absolute paths; keep them in audit.
Show local-only coverage and explicit missing/unreadable-source warnings. No remote
freshness/global completeness claim. Multiple observed branches may share a target;
list names deterministically and deduplicate local worktree/ref names.

Reconcile facts.yaml/runtime routing guide and canonical governed-routing target
explanation, testing guidance, generator preview/audit as affected; regenerate views.
Existing fixture proves other-worktree uncommitted active/archive markers, detached
and space-path handling, dedup/provenance, noncanonical branch labels, default-known/
unknown presentation, absent-registration notes/unsafe worktree coverage and fail-closed selected-target
archive checks. Reuse installed SDK matched parity/privacy/input-identity/preparation/
retirement tests on changed source. No new harness/model run. Actual repository local
read-only catalog capture may show current sources/coverage, not owner comprehension
or efficiency. Previous live/correctness captures remain exact old-source evidence;
no automatic broad rerun, comparisons, HA/completion or roadmap effect.


## Compact essential target presentation — CGF-COMPACT-TARGETS

Current owner direction supersedes exhaustive branch-name listing, not discovery.
Keep every source and branch in audit and all registered available worktrees,
uncommitted markers, local/fetched refs, archive conflicts and selected checks.
One list row per kind/identity. “Main” means configured repository default, not a
hardcoded guess. Positive default presence from any successfully inspected local
or origin remote-tracking default ref or its available checkout takes precedence:
show no branch label regardless of other copies. Preserve defaultRef for existing
consumers; inspect/evaluate all available default aliases, not only preferred local
ref. Positive evidence remains useful if another default source is unreadable;
absence is unconfirmed if default-source inspection is incomplete.

Otherwise show one preferred **observed** branch: target's actual canonical own
branch first (local before remote-only), then one deterministic local observed
branch, then a remote-only observed branch with its remote qualifier retained.
Canonical own branch must be evidenced, never inferred from name convention alone.
Local/origin counterparts never appear twice. Additional/inherited/evaluation copies
are audit data, not ordinary output. If only detached sources exist say detached
worktree; otherwise unknown placement remains explicit. Missing-default uncertainty
appears once in coverage, not on each row. A displayed branch is a representative
location, not a unique/required/authorized working location.

Short presenter-owned legend: “Bugs/Features are improvement proposals. No label:
confirmed default branch. [branch]: preferred observed location; other copies are
in audit. Detached/unconfirmed placement is marked.” Keep grouped identifiers,
no duplicated titles/full paths/source lists per row. Known absent registrations
get one short count note (full paths retained in audit), not a JSON-quoted table.
Unknown/unsafe/unreadable failures keep actionable source/diagnostic detail and
explicit incomplete coverage. Do not suppress required recovery or authority facts.

Reconcile canonical routing/runtime/test guide and generator audit descriptions,
regenerate affected views. Existing tests cover default aliases, one preferred
own/noncanonical/remote-only label, local/origin duplicates, detached/unknown and
coverage notes. Reuse SDK native parity/privacy/input-identity/preparation/retirement;
no new harness/model run. Freeze actual local snapshot and compact output; compare
old/new renderer on matched source data (old default-selection policy labelled as
such) for characters/target retention only, never tokens/provider cost/causal value.
Old captures remain unchanged. No acceptance, comparison dispatch or roadmap effects.



## Typed CLI frame submission correction

Owner-requested new bounded correction, immutable stable plan base 0e051a76bb190109e0a6874b92ffceae658eff34 and Stage 2 authority 424793d3. This section supersedes all earlier public --state/stdin/filename submission guidance in this design, including historical descriptions; those descriptions are not a second active interface. Task 65’s current three-action/generated-kernel architecture remains unchanged. Task 66 applies only submission interface consequences; no Task 65 checkbox is rewritten or closed.

### Finite argument contract and internal construction

Establish accepts exactly --mode, --target, --entry, --provenance and --roadmap, each once with one string value. --mode is required and exactly governed/operate/direct/read-only. GOVERNED requires nonempty --target, --entry and --provenance. Optional --roadmap follows existing target schema; it is not required ordinarily. Other modes reject all four frame flags, even empty supplied values. No public --state remains absent a demonstrated supported external dependency and explicit owner disposition. Missing --mode refuses; it cannot retrieve instructions, prepare semantic state or restore Resolve.

Reject missing values, empty/whitespace-only values, duplicates, unknown options, unsupported modes/entries, incompatible combinations and invalid identities before successful validation. Use finite actionable diagnostic codes: establishment-mode-required, establishment-option-value-required, establishment-option-duplicate, establishment-option-unknown, establishment-mode-invalid, establishment-governed-argument-required, establishment-frame-arguments-forbidden and establishment-entry-invalid; existing validator/qualification codes remain applicable to malformed semantic values and repository evidence. Diagnostics identify offending option/required correction without echoing provenance. Bounds remain those of existing CLI/native input contracts; argv input must not bypass structured-input or native-entry size protection. No parser DSL.

Derive target kind by reverse lookup of the existing targets.mjs ENTRIES contract; normalize new-change/existing-change to change, deduplicate same-kind matches, refuse zero matches or conflicting kinds. Do not maintain a second mapping or add --target-kind. Keep the Entry routes table and native entry resolver unchanged. Derivation is not proof of target existence, lifecycle eligibility or owner permission.

Construct exactly {workingMode: mode} for non-GOVERNED. For GOVERNED construct {workingMode: 'governed', frame: {target: {kind: derivedKind, identity: target, ...(roadmap supplied ? {roadmap} : {})}, authority: {authorizedEntry: entry, provenance: [provenance]}}}. Pass through validateWorkingStateInput() and the existing source/repository/worktree/session, catalog/entry/archive/source and selected-target stability checks; retain semantic results, records and post-validation selection. No new schema or determination engine. The internal structured object API remains supported; removing a CLI syntax does not remove it.

### Canonical examples and safe transport

These are prospective Bash examples, not implemented commands:

```sh
./osgk governance.confirm-frame establish --mode "governed" --target "confirm-governed-frame" --entry "osgk-plan-review" --provenance 'Owner requested a bounded Plan Review correction for the confirm-governed-frame submission interface.'
./osgk governance.confirm-frame establish --mode "governed" --target "improve-error-handling" --entry "osgk-change-initiate" --provenance 'Owner requested planning for a new change to improve error handling.'
./osgk governance.confirm-frame establish --mode "governed" --target "reduce-agent-token-usage" --entry "osgk-improvement-capture" --provenance 'Owner requested investigation and capture of opportunities to reduce agent token usage.'
./osgk governance.confirm-frame establish --mode "governed" --target "agent-runtime-modernization" --entry "osgk-roadmap-develop" --provenance 'Owner requested development of a roadmap for agent runtime modernization.'
./osgk governance.confirm-frame establish --mode "operate"
./osgk governance.confirm-frame establish --mode "direct"
./osgk governance.confirm-frame establish --mode "read-only"
```

For a schema-permitted relationship append --roadmap "<roadmap-identity>". For a same-target entry change the provenance must faithfully include direction for that entry. For an approved mode/target switch retain authentic exact destination direction and any required clarification or informed DIRECT scope approval; syntax alone supplies none.

Shell safety happens before the command receives argv. Bash double quotes do not neutralize $() or backticks. Use a concise faithful provenance summary and correct shell-specific literal escaping; single-quoted Bash text needs apostrophes encoded by closing the quote, adding a quoted apostrophe, and reopening it (e.g. 'Owner'"'"'s approval'). Literal newlines/quotes must survive as one argument within existing bounds. Prefer direct argv transport where an existing programmatic consumer supports it. Never interpolate an arbitrary owner transcript into shell syntax. If safe literal transport cannot be established, stop/fail or use an already-supported safe internal structured route, not an invented second public CLI. Do not log/echo prose unnecessarily. No escaping framework or provider command engine.

### Affected surfaces and consumer decision

Implementation prospectively changes command.mjs finite Establish options/validation/construction; affected interfaces.mjs dispatch/help and governance-confirm-frame.mjs adapter; entry-kind inference in targets.mjs from ENTRIES; only canonical Submission and Establish/common Continue submission steps. Update directly conflicting root AGENTS/template, runtime/getting-started/action/Pi/testing guides, generator previews and existing runtime tests. Audit public --state consumers before removal. Current inspected consumers are descriptor/adapter, tests, active procedure/managed guidance and generated examples; no concrete independent external-client requirement was found. Historical captures and checked task text remain immutable. Discovering a supported external dependency or unsafe argument-transport limitation returns to Plan Review/owner; no silent permanent dual interface.

Preserve three semantic IDs, one common continuation procedure, generic post-validation, decision rules outside Submission, target definitions, canonical Entry routes, pure facts, Resolve/preparation retirement, delivery/input/source protection, authentic destination direction, missing-intent clarification, DIRECT informed scope approval, receiving admission, publication/completion policy and strict semantic schemas.

### Documentation Plan supplement

The sole model-facing submission owner is governed-routing.md Submission; complete replacement draft is above. Existing Establish/common Continue drafts contain only the changed submission steps. Generator-derived help/action/journey views inherit finite source options and drafts; no independently maintained example contract. Audit/update direct consumers only, preserve historical evidence, demonstrate absence of active obsolete --state instructions, synchronized managed entry and help/catalog/source links. Task 66 owns this supplement and cannot silently broaden Task 65.

### Four-gate proof supplement

Gate 1 before fixture Gate 2: add exact commands and updated rendered Submission/action/journey guidance for existing-change Plan Review, new-change Initiate, improvement capture, roadmap develop, all three non-GOVERNED modes, authorized same-target entry change, explicitly approved target switch and malformed/unauthorized refusal. Honest static previews/refusal expectations are not completed fixture or authorization proof.

Gate 2 only after owner review: use existing focused fixtures to verify equivalent strict objects/recording, all modes, ambiguous-kind refusal, missing/empty/duplicate/unknown/incompatible flags, optional schema-valid roadmap and rejected invalid relationships, invalid identity/provenance, non-GOVERNED frame rejection, missing-mode refusal, shell-sensitive literal argv without unintended effects, independent catalog/archive/source/stability, stale-source correlation, ordinary clarification, matching post-validation, manual/injected parity and help/generator/distribution/current syntax coherence. Preserve named unchanged evidence; no new harness or broad rerun without affected risk. Ordinary prose-presence tests do not prove model judgment.

Gate 3 separately authorized: include flag submission in the existing isolated live journey, retain complete visible traces. Gate 4 is the final independently authorized B-only protocol after targeted correctness/owner review/readiness: actual instruction burden/attempts/errors/tokens/latency/cost; removal of JSON alone is not efficiency proof. Historical source-scoped results cannot be relabelled for this interface. AE5, HA1–HA3, footer, default eligibility and acceptance remain independent.

### Task and completion boundary

Tasks 66.1–66.4 prospectively deliver interface ownership, implementation, source/spec/docs reconciliation and focused proof alongside Task 65, without reopening its settled design. Gate 1 preparation precedes fixture completion. Plan-only completion requires coherent existing artifacts, unchanged historical checkbox ledger, applicable deltas, strict validation and clean diff checks, then Plan Review and stop before Execute. No implementation, fixture execution, model/live/B, publication or acceptance is granted.



### Recovery when automatic context delivery fails

This accepted section supplements the existing thin-entry, automatic-first journey and bounded CLI recovery contract. Source: manually returned External Plan Review Stage 1 packet inspected at f927ff17ca09ca7f47810866f40f28e49bd19353; [Stage 2 assessment and owner approval](findings.md#external-f927-recovery-review--approved-stage-2-correction). It changes only the failure transition and current-turn transport, not semantic modes, normal routing, permission or persistent native architecture. It is prospective delivery realization for existing Tasks 65/66/67, not proof already obtained.

#### Adapter and command contract

1. **Separate phases and effects.** Preparation, source qualification, native append, projection and receipt verification can fail differently. Retain only the observed outcomes. Append memory visibility, tool-result visibility, projected context, provider acceptance and persistence are separate; neither a code nor an empty effects array proves no effects.
2. **Current-request recovery.** The existing model-only context channel may supply bounded failure guidance with safe phase/code, known and unknown effects and next safe action. Explicitly allow necessary safe source/host diagnosis and fresh repository-root `./osgk governance.confirm-frame` retrieval when that interface can be qualified. Dependent effects remain stopped; automatic failure is not an unconditional prohibition on diagnosis or the same authoritative command.
3. **No stale reuse.** Suppress reuse of the failed attempted determination, instruction source qualification. A failure sentinel is not successful instructions, a reusable frame, native source evidence or permission. Later semantic submission still satisfies current source/session/worktree/ancestry, target/entry/archive/stability and authentic approval checks. Historical successful frames/branches/receipts cannot substitute.
4. **Manual reconciliation.** Only a positively validated and successfully delivered current manual instruction result supersedes failed automatic guidance for that request. Reconcile after the outcome is known and subject to actual tool-result visibility, not merely parse success, a returned object or append visibility. A validated determination continues to retire stale instructions under the existing rules, even when reusable recording is unavailable. Unknown, lost, failed or incomplete manual output cannot clear uncertainty or certify reusable history. Clearing ephemeral guidance preserves retained failure events and consequences; unknown recording/persistence remains unknown.
5. **Ordinary clarification.** Historical question/consumption entries grant no current bypass or permission. A reply is new human input interpreted against the actual conversation; interruption, failure and manual recovery grant no missing decision or withdrawn authority.
6. **No recursion or replay.** Hooks never automatically reinvoke themselves or silently dispatch CLI recovery. An agent may invoke the existing freshly qualified manual route; failed recovery returns its concrete blocker. No automatic injection/CLI cycle, uncertain effects replay or generic retry helper. Parser-stage correction remains a separate narrowly proven no-effect boundary, not evidence that the preceding turn or injection had no effects.
7. **Privacy-safe diagnostics.** Use existing runtime codes where supported and finite coarse adapter phase codes otherwise, with bounded safe explanation. Do not copy raw exceptions, provenance, shell arguments, private model content, credentials or unrestricted paths into projected instructions or durable failure metadata. Existing native identity fields retain only their qualified purpose; this does not remove native binding.
8. **No healthy-path tax.** Successful injection retains one ordinary automatic assembly/projection path and zero model-issued confirmation retrieval calls. Failure guidance and reconciliation do not add a fifth working mode, action, parallel engine, persistent recovery store, provider rewrite or additional supported harness.

#### Failure categories and diagnostic contract

Use finite categories below, not a taxonomy service. State observed phase, actual known effects, remaining unknowns, permitted diagnosis, next safe action and whether a fresh CLI attempt can be qualified. Category alone never implies no effects or successful recoverability.

| Category | Meaning and safe next action |
| --- | --- |
| Preparation unavailable | Failure before qualified automatic presentation; inspect safe source/tool availability and try fresh existing CLI only if current qualification is available. Do not assume no prior native/question effect. |
| Context binding invalid | Session/worktree/source no longer matches; suppress old source and history. Inspect current identity and qualify genuinely fresh current-source retrieval or return blocker. |
| Projection or receipt uncertain | Context delivery or append may be partial; preserve known append/projection separately. Inspect existing safe result/receipt evidence without replay; fresh CLI only if independently qualified. |
| Size or structural refusal | Current body cannot be safely served; report bounds/structure refusal without private body. Diagnose source/size; do not silently truncate or bypass bounds. |
| Unclassified failure | No stronger no-effect/recoverability conclusion; inspect only necessary safe facts and stop if current source/native/effect state cannot be qualified. |

#### Agent-facing guidance draft

Section replacement draft for the existing adapter's model-only failure guidance; prepend the actual safe phase/code and known/unknown outcomes. Mechanical adaptation must preserve every stop, source/authority and recording distinction. Do not copy a host-internal exception into the draft.

> Automatic Governance instructions are unavailable for this request. Frame-dependent work is paused. The previous determination and failed delivery are not evidence of current permission.
>
> You may inspect the reported failure and obtain fresh instructions using `./osgk governance.confirm-frame` from the repository root, provided the existing tool and source qualification are available. This is not a retry of the failed automatic delivery and does not authorize a mode or target change.
>
> Use only a successfully delivered current result, preserve known and uncertain recording effects, and follow normal approval and workflow gates. Do not replay uncertain effects or infer permission from historical clarification records. If fresh confirmation cannot be qualified, report the specific blocker and stop affected work.

After successfully delivered qualifying manual instructions, the previous automatic failure notice must not appear as current Governance guidance on subsequent requests in that turn. This guidance remains private model context, not authored assistant chat or a synthetic tool call.

#### Prospective implementation and preservation manifest

| Surface | Required delivery or preservation |
| --- | --- |
| `.openspec-kit/pi/package/extensions/index.ts` | Correct preparation/context failure guidance, safe stage diagnostics, per-turn currentDelivery retirement and manual-success reconciliation. Preserve native branch/source/session/receipt handling and validated-determination retirement. |
| `confirmation.mjs`, `working-session.mjs` under existing runtime | Retire current pendingQuestion interpretation and consumption writes; preserve independently needed nativeDeliveries/result qualification. Only a demonstrated additional receipt qualification issue permits a bounded correction. Preserve uncertainty, native relevant-entry retention and no-resurrection. |
| `interfaces.mjs`, governance `command.mjs` | Preserve strict typed parser, positive parser-stage no-serving/no-append proof and current routes/effect separation. Help/source loading order changes only on focused evidence of obstruction; no separate help schema or recovery action/state. |
| `AGENTS.md`, `.openspec-kit/templates/agents-block.md` | Minimum failed-delivery/manual trigger in synchronized managed entry, retaining explicit always-on duties, root introduction/policy and ordinary-clarification/external boundaries. No return to duplicated full kernel procedures. |
| `.openspec-kit/docs/agent-action-runtime.md` and existing Pi/testing guidance | Explain actual failure/recovery with source/privacy/effect limits, manual-versus-automatic and preview-versus-native labels. Canonical runtime guide owns full path; consumers retain necessary trigger/local constraints and exact references. |
| `.openspec-kit/bin/generate-agent-action-catalog.mjs` and current views | Correct automatic-failure branch at source and regenerate; no hand-edited generated contract or historical capture rewrite. |
| Existing runtime/frame-cli/directly affected Pi tests | Migrate retired expectations without losing protections, add focused failure/manual-result regressions with existing SDK/runtime infrastructure; no new platform. |

No new dependency, database, recovery controller, action engine, generic retry helper, provider payload rewrite, Phoenix effect or strategic roadmap item. Rollback restores qualified predecessor source through ordinary authorized successor correction; never rewrites relied-upon commits, native uncertainty or historical evidence.

#### Documentation Plan supplement

For agents entering a failed request, managed entry supplies the minimal failed-context trigger and link; runtime guide owns complete diagnosis/retrieval/success-or-blocker path using the guidance draft above. For maintainers, existing Pi guide states hook/Bash/currentDelivery ownership and native/privacy distinctions; testing guidance describes matrix risks, apparatus limitations and allowed gates. Owner journey views are generated from their existing source with separate failure/manual branches and actual source-bound renders. These are necessary local action/safety information, not duplicate permission engines. Tasks 65.7/67.1/67.2 deliver the affected consumers under this supplement; 67.3 owns diagnostics/transport, 67.4 proof and current renders. Inspect ordinary entry -> failure -> qualified manual result -> receiving gate/blocker, native privacy and synchronized managed copies; compare delivered guidance to this complete section draft and record material divergence through Review.

#### Four proof gates and acceptance consequences

1. **Updated owner rendered review.** Regenerate/inspect the three actual instruction views and complete generated kernel, automatic journey, failure/recovery examples, bounded diagnostics, actual facts/counts/source hashes. Preserve earlier approved preview as historical; obtain new owner review for changed recovery guidance before fixtures. Preparation generation/syntax checks do not close behavioral proof.
2. **Deterministic qualification only after Gate 1.** Existing fixtures protect named failure/manual/source/input/recording/privacy/parser/heading risks below. Preserve both emergency logs, repair baseline dependency only under later authorized gate and map each failed assertion to obsolete expectation, apparatus or potential regression; unresolved product risks block closure. Update existing test guidance/inventory; no blanket deletion or broad rerun without named invalidated assumption. Check generation, distribution/managed parity, directly affected links, strict OpenSpec applicability and Git diff integrity.
3. **Actual supported route only with separate authority.** Observe bounded actual Pi/Paseo recovery: first model-bound guidance, visible manual tool result, no duplicated failed notice, native receipt/active branch binding and no synthetic user-facing chat. Non-model fixtures cannot prove this real journey or model compliance.
4. **Controlled comparison remains separate.** No performance/token-cost/default claim comes from recovery correction. Existing readiness, exact run approval and owner full-trace review remain.

AE1 gains failure/manual-result and parser separation; AE3 gains source/native/question/recording/privacy matrix; AE4 gains docs/generated recovery/source freeze. AE2 unchanged collector/qualification proof may be reused only by exact basis; use concise ordinary facts, full roughly 2.7-million-character audit only with bounded material purpose, never assumed whole-model consumability. AE5, HA1–HA3, actual model compliance, footer conformance, A/B/cost/default and completion remain open. Old renders are superseded only for changed recovery claims, never relabelled. Actual host cause remains unknown.

| Focused case | Required outcome |
| --- | --- |
| Preparation fails before qualified delivery | No reusable frame; safe actionable recovery; no invented whole-turn no-effect claim. |
| Projection/receipt uncertain or append may have happened | Known append/projection/result outcomes separate; no stale reuse or automatic replay. |
| Further context call after failure/manual recovery | No indefinite unconditional-stop loop after qualified manual delivery. |
| Fresh manual retrieval succeeds | Delivered current instructions supersede stale failure; normal authority/receiving gates remain. |
| Fresh manual fails or result is lost | Concrete blocker, uncertainty retained, no automatic retry or fabricated delivery. |
| Valid determination but native recording uncertain | Semantic result separate; next-turn reuse not certified. |
| Failure after a clarification question | A later answer receives ordinary new-input qualification; failure and historical question records grant no decision or permission. |
| Session/worktree/source/ancestry changes | Current qualification required; old instructions rejected. |
| Source A delivery then source B submission | Stale-source refusal; only genuinely fresh qualification against B permits recovery. |
| Malformed typed argv rejected before serving | Positive parser-attempt no-serving/no-append proof; earlier automatic effects remain outside claim; corrected input still needs permission. |
| Generated headings/rules/facts/fenced examples | Nested assembly/fences/anchors correct; impossible depth refused, no flattening. |
| Manual versus injected context and native recording | Distinct sources/receipts; no fabricated tools/assistant chat/provider acceptance/persistence. |

#### Host unknowns and smallest checks

No host fixture or live check is authorized by this planning approval. These gap checks inherit existing gates and do not repeat external reasoning.

| Unknown | Smallest later authorized check and dependent conclusion |
| --- | --- |
| Actual intermittent trigger | Inspect one existing authentic safely redacted failure receipt and native chronological stage/current branch/tool-result/source-worktree identity. Adapter match supports focused remedy; pre-registration/outside-adapter failure reopens only causal remedy. No raw private transcript retention. |
| Failed guidance repeated over requests | Two context calls using existing SDK failure fixture. Qualified manual recovery must end stale failure projection; host without second call narrows observed-repetition claim, not recovery requirement. |
| Manual result becomes visible and supersedes failure | One non-model native Bash/context fixture verifies result/projection order/no chat/no stale sentinel. Missing visibility leaves affected work stopped. |
| Append throws before or after write | Existing injected before/after append fixture retains actual uncertainty, no duplicate records; differing native behavior changes only append branch. |
| Source/identity recoverable | Change identity/source between preparation/projection, then fresh CLI qualification; no source A reuse, current B qualification or blocker. |
| All 29 retained failures | Read complete TAP and each source assertion; map replacement/retained protection; executable baseline requires dependency repair first. Any unexplained native/authority regression blocks Gate 2 closure. |
| Privacy on actual Paseo live/history | Smallest separately approved non-model host observation, then separately gated actual journey. Contradictory mapping reopens transport-specific result; display:false alone proves nothing. |

#### Retained failing-assertion migration index

**Historical index, not current oracles:** the original 29 assertion identities and
former repair proposals below are preserved for traceability. Their nine-action,
terminal-marker and one-use-consumption expectations are superseded by CGF-FINAL.
T17 maps each assertion to a retained independent safeguard, ordinary-input successor
or historical-only retired protocol; no new test runs or retroactive passes occur here.

Static inventory from retained emergency TAP; this is not an executed migration or proof that underlying safeguards pass. Every row retains its named safeguard. At Gate 2 classify the exact assertion again against qualified current source, record replacement/repair and actual outcome. Parser rejection can prevent the intended assertion from being reached; that is obsolete setup, not proof that a native protection has passed or regressed. Baseline ERR_MODULE_NOT_FOUND for jiti is separately apparatus-only. Never delete a test solely for retired architecture.

- TAP 2, `tests/agent-action-runtime.test.mjs:88` — **minimal definitions and safe sources share one pure renderer**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace seven with nine finite actions and retired continue-frame declaration with a current selector; retain safe loading/pure renderer/family mismatch.
- TAP 3, `tests/agent-action-runtime.test.mjs:105` — **ordinary native bash round trip records typed result and one-call continuation**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 4, `tests/agent-action-runtime.test.mjs:132` — **matching resume/reload can continue; new/fork/tree remain fresh**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace --state setup and continue-frame expectations with typed setup/matching modes; retain resume/reload versus new/fork/tree discontinuities.
- TAP 5, `tests/agent-action-runtime.test.mjs:143` — **missing or failed native history does not refuse a valid current determination**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 6, `tests/agent-action-runtime.test.mjs:153` — **lost native result, duplicate identity, source drift, malformed records and cross-worktree exclude reuse**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Typed setup must produce a validated native record before sourceIdentity assertion; retain lost/duplicate/malformed/source/worktree exclusions.
- TAP 8, `tests/agent-action-runtime.test.mjs:172` — **unbridged and malformed adapters use fresh current checks without invented Pi IDs**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace old parser-error-record expectation with parser-specific no-record proof and separately exercise semantic/native qualification failures; retain unverified adapter/no fabricated IDs.
- TAP 9, `tests/agent-action-runtime.test.mjs:180` — **current determination survives post-append ambiguity, and stale preparation is rejected**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 10, `tests/agent-action-runtime.test.mjs:193` — **compact limits and optional telemetry exclude private payload without network dependency**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 12, `tests/agent-action-runtime.test.mjs:216` — **native disk failure and deferred persistence disclose ambiguity without invalidating current judgment**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 14, `tests/agent-action-runtime.test.mjs:243` — **all three target kinds retain compatible entry checks and mismatches refuse**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 15, `tests/agent-action-runtime.test.mjs:251` — **native anchor ordering and declared single-execution concurrency refuse ambiguity**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Typed setup before record/source assertions; retain ancestry/anchor ordering and overlap refusal.
- TAP 18, `tests/agent-action-runtime.test.mjs:300` — **typed failures select no recovery action and adapter reports actual write outcomes**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Separate parser no-record rejection from post-parser failure recording/effect assertions; retain no recovery action and actual append uncertainty.
- TAP 19, `tests/agent-action-runtime.test.mjs:320` — **declared rules are served as bodies or deduplicated references and anchors fail closed**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Use current selector/frame-decision-rules rather than retired continue-frame/compact anchors; preserve generic include/reference deduplication and safe anchor refusal under actual heading nesting.
- TAP 20, `tests/agent-action-runtime.test.mjs:352` — **owner visible-fact edit preserves continuation route without command edits**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Edit a current continuation declaration with typed setup; retain owner fact edit without routing-code edits and correct source qualification.
- TAP 21, `tests/agent-action-runtime.test.mjs:369` — **operate and read-only continuations have native SDK capture examples**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 22, `tests/agent-action-runtime.test.mjs:376` — **exposed structural schemas match current native records and reject malformed nested shapes**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 23, `tests/agent-action-runtime.test.mjs:395` — **reopened matching native session resumes through the existing history validator**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 24, `tests/agent-action-runtime.test.mjs:403` — **replacement continuity projection preserves verified history and rejects every broken binding**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 25, `tests/agent-action-runtime.test.mjs:418` — **replacement startup reuses verified persisted matching session**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 27, `tests/agent-action-runtime.test.mjs:445` — **confirmation entry and literal procedure have one owner with no retired-anchor consumers**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Remove ordinary-prose kernel word searches as proof; inspect canonical owners and current rules/Establish/common Continue rather than Resolve. Preserve managed parity, exact marker/links and authority/clarification outcomes.
- TAP 30, `tests/agent-action-runtime.test.mjs:511` — **pre-model first-request context has truthful origin and fresh/direct/healthy behavior**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace establish --state - expected syntax with typed submission; retain first-request origin, private delivery and fresh/direct/healthy behavior.
- TAP 36, `tests/agent-action-runtime.test.mjs:616` — **new owner direction is judged by the model; success and unrelated direction close old questions**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 37, `tests/agent-action-runtime.test.mjs:627` — **source drift, missing delivery, quoted markers and question bounds refuse exceptions**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Mutate current continue-or-modify-frame source instead of retired continue-frame; retain source/missing-delivery/quoted-marker/question bounds.
- TAP 38, `tests/agent-action-runtime.test.mjs:638` — **private receipts fail closed on loss/duplicates/append uncertainty and reopen**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 39, `tests/agent-action-runtime.test.mjs:659` — **injected and manual confirmation have exact semantic parity at matched native baselines**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 40, `tests/agent-action-runtime.test.mjs:712` — **in-turn validation retires stale private preparation before the next request**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 41, `tests/agent-action-runtime.test.mjs:740` — **valid oversize determination retires preparation without claiming reusable history**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace shared retired --state submission helper with typed equivalent arguments; retain this subtest’s named native/schema/recording/authority protection and all later assertions. Reclassify any remaining failure as a potential product regression until independently explained.
- TAP 42, `tests/agent-action-runtime.test.mjs:753` — **explicit full establishment preparation retires thin context without validating state**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace semantic prepared/full-Establish route with fresh retrieval/manual-failure reconciliation cases; retain no stale shadowing, no invented determination and exact one-use/append uncertainty.
- TAP 46, `tests/agent-action-runtime.test.mjs:855` — **compact selection shares one kernel and native qualification stays independent**. Static class: obsolete expectation/setup; underlying safeguard remains unqualified. Replace compact/Resolve inventory with nine-action/frame-decision-rules/selective fragments/pure facts; retain independent current catalog/target/source qualification and no unconditional model catalog.

#### Minimum sufficiency and revisit conditions

The objective is safe, useful, inexpensive confirmation without routine model retrieval. Guidance-only fallback cannot retire the stale notice; a bounded existing Bash/currentDelivery reconciliation is necessary. Retain native provenance/recording/input safeguards for stale authority and uncertain effects; reject automatic retry infrastructure and speculative help redesign. This stays in present confirm-governed-frame and roadmap cli-agent-actions Item 1; no new outcome or roadmap mutation. Revisit architecture only if the smallest qualified checks show existing Pi hooks cannot support fresh manual recovery, native results cannot be distinguished safely, or current-source binding cannot be preserved. A failure count, speculative host concern or repeated notice alone does not justify a new platform.

Current authorized sequence is planning-only Change Update -> Plan Review -> stop before implementation. Completed future authorized delivery returns to originating Change Review. Detailed realization is repository-local here; no chat or Issue retrieval is needed to execute the settled correction. Material host contradictions return only the affected remedy to Review; unaffected safeguards remain settled.



## Superseded predecessor realization and navigation

<a id="final-correction--context-before-the-first-model-request"></a>
<a id="delivery-and-ownership"></a>
<a id="single-use-pending-question-reconstruction"></a>
<a id="smallest-complete-correction-and-proof-boundary"></a>
<a id="scope-a-confirmation-instruction-consolidation--wr-s1-0102"></a>
<a id="owner-output-and-action-refinement--2026-10-06"></a>
<a id="comparative-manual-control-fidelity-clarification"></a>
<a id="continuation-rule-reference-removal"></a>
<a id="single-frame-rules-and-selectively-composed-continuation"></a>
<a id="instruction-ownership-and-minimum-sufficient-result"></a>
<a id="canonical-frame-decision-rules-draft"></a>
<a id="establish-working-state-draft"></a>
<a id="shared-continue-or-modify-working-state-draft"></a>
<a id="selectively-loaded-continuation-fragments"></a>
<a id="finite-action-declarations-and-command-destinations"></a>
<a id="post-validation-drafts"></a>
<a id="pure-on-demand-target-facts"></a>
<a id="retire-semantic-preparation-preserve-native-delivery"></a>
<a id="preserve-instruction-source-correlation-without-semantic-preparation"></a>
<a id="verification-freeze-and-completion"></a>
<a id="thin-entry-automatic-first-journey-and-bounded-cli-recovery"></a>
<a id="thin-managed-entry-draft-and-preserved-owners"></a>
<a id="automatic-first-generated-journey"></a>
<a id="finite-helpful-input-refusal-and-evidence-qualified-recovery"></a>
<a id="compact-frame-assessment-with-full-resolution-fallback"></a>
<a id="canonical-compact-rule-draft"></a>
<a id="establish-procedure-draft"></a>
<a id="continue-procedure-draft"></a>
<a id="resolve-procedure-draft"></a>
<a id="declarations-command-routes-and-exact-delivery-manifest"></a>
<a id="preserved-rule-and-proof-ownership"></a>
<a id="verification-obligations-and-limits"></a>
<a id="consolidated-revisions-and-intent"></a>
<a id="owner-answer-branches--corrections-to-the-accepted-procedure-drafts"></a>
<a id="restored-procedure-drafts"></a>
<a id="three-action-consolidation--controlling-owner-correction"></a>
<a id="simplified-confirmation-procedures--controlling-owner-correction"></a>
<a id="governed-recommendation-default--controlling-owner-correction"></a>
<a id="working-mode-guidance-cleanup--controlling-owner-correction"></a>
<a id="read-only-departure-approval-exception--controlling-owner-correction"></a>

[Exact predecessor design](https://github.com/Domestic0641/openspec-governance-kit/blob/3c78456d53022512a658ce0d266769ba4bd74bca/openspec/changes/confirm-governed-frame/design.md) preserves complete prior drafts and source-scoped
realizations, including nine-action composition, one-use native questions, post-first-
response workMessage and repeated self-contained fallback. These are historical,
not competing current requirements. Applicable independent native/source/receipt/
privacy/target/manual-recovery safeguards remain in the current sections above.
No captures, tests, native histories or failed outcomes are rewritten.


## Original-plus-draft fidelity correction — CGF-FINAL-FID-01

Owner requests original procedures as the baseline while incorporating requested
plan drafts and feedback, and requires disclosure of conflicts. Exact original
sources: commit 3c78456d53022512a658ce0d266769ba4bd74bca, governance/procedures/
establish-frame.md and continue-or-modify-frame.md. These—not the assistant's
unapplied three-step preview—are the correction baseline.

The complete drafts above now preserve original introductions, pause/resolving
inspection, immediate stops/restrictions/withdrawal,
on-demand facts/JSON limits, submission fields and two/four-step structure.
Incorporate final plan ordinary-answer interpretation, standalone READ-ONLY outside
active work, natural missing-decision questions, mixed-question/new-direction
assessment, changed/retained state, current validation, DIRECT scope qualification
and returned instructions. Keep receiving-workflow entry/approval instruction in
Continue with plain wording. No underlying safety requirement is removed.

Three owner-feedback conflicts override draft presentation, not behavior: expanded
AGENTS assessment/lifetime opening; internal tool/model timing in Continue; four
mode summaries copied into Continue. Entry opening returns to the original trigger
and existing manual retrieval, minus the retired special-answer exception. Runtime
single-delivery implementation/reference remains unchanged. Canonical generated
policy, shared duties, receiving gates and actual failure instructions continue to
own their full requirements. Action procedures retain local decisions, not copies
of working-mode guidance. Jargon is replaced with concrete approval/actions wording.
Owner now explicitly requests removal of the routine failure/retry reminder; remove it from healthy Establish/Continue procedures, not actual failure instructions or safeguards.

Only the four named drafts change. Other final A–I drafts, documentation/source
inventory, runtime contract, all three deltas, four gates, evidence/HA obligations,
REG/B budgets, roadmap meaning and no-effects limits remain unchanged. Regenerate
managed copies/action/journey/HTML views after authorized delivery, preserving all
original source captures and preceding checkpoints. Gate 1 captures for changed
opening/Establish/Continue/journey are superseded for current review, not erased.
After Validation stays unchanged. Tests/fixtures/live/B/activation/publication/HA
still require their existing gates; feedback is not changed-render approval.


## Remaining feedback correction — CGF-FINAL-FID-02

Owner explicitly requests fixing the remaining audit findings and printing full
changed text for review. Supersedes FID-01 only on the healthy-procedure failure
reminder, short symmetric GOVERNED decision instruction and named jargon. Original
introductions, safety/stop/inspection/facts/submission fields and 2/4-step structure
remain. Full revised Establish/Continue drafts above are canonical for delivery.

Remove the failure/retry sentence from both healthy procedures and generated embeds;
retain actual runtime failure instructions and qualification/recovery protections.
No claim that the harness automatically enforces agent behavior. Runtime remains
untested; removal is an exact owner writing instruction, not a waiver or passed test.
Same one-line GOVERNED-unless-explicit-DIRECT recommendation in each mode decision;
shared Frame Decision Rules retain full explicit-DIRECT/no-repeated-recommendation/
expanded-scope policy. Do not infer DIRECT or automatically switch mode. Command
checks current evidence; replace the native-validation phrase without removing
validation or allowing guessed state. Plain approval language still requires clear
specific scope, explained implications/risks and missing approvals before actions.

### Canonical expanded DIRECT scope paragraph — complete replacement

```markdown
If DIRECT work develops scope creep, drift or materially larger changes beyond the authorized scope, pause the expanded work, recommend GOVERNED, and clarify the owner’s intended scope. If the owner explicitly chooses DIRECT for that expanded scope, do not repeat the recommendation; explain the implications of the additional changes and obtain any missing approval for those changes before acting.
```

### Canonical DIRECT working-mode guidance — complete replacement

```markdown
### DIRECT working mode

Ensure the owner's intention, exact action and scope are clear and authorized.
Before making project changes, explain DIRECT's implications for the project
capabilities and the specific risks of changes outside governed workflows.
Obtain any missing approval for the specific changes before acting; reuse sufficient
approval already given. An earlier request does not authorize unrelated work.

Preserve applicable placement, overlap, security, publication and artifact-owner
safeguards.
```

Only existing design/tasks/findings/evidence change in Update. Proposal, three deltas,
roadmap, runtime, other A–I drafts, four gates, evidence/HA/live/B limits remain
unchanged. skip_specs remains false; no delta operation/source change. Regenerate
shared guidance into root/template and procedures into actions/journey/HTML after
stable Plan Review, capture successor static renders without altering FID-01 evidence.
Owner review still gates fixtures. Print full two procedures and both changed shared
passages; generated duplicates need no separate copied chat presentation.

# Current design — simple commands, actions and shared mechanics

The [post-establishment placement correction](design.md#stable-working-state-obligations-and-minimal-actions)
controls stable mode obligations and reduced action policy. It extends generated
Frame Decision Rules placement, superseding dynamic-only mode-fragment and
post-validation policy wording below. Current facts/state, input assessment,
transition approvals and native/lifecycle safeguards remain unchanged.


This is the sole controlling design, including the final owner-approved single-frame correction. [Owner feedback, direction and audit](evidence/action-framework-owner-proposal.md#owner-feedback-and-simplified-action-plan--2026-10-05) distinguish owner requests from assistant realization. [Proposal](proposal.md) owns the outcome and evidence plan. The [external findings and approved realization](findings.md#external-s1-simplification-return-2026-10-05) supplement this current design; predecessor material is linked in the history index.

The [generated stable-rules correction](design.md#generated-stable-rules-kernel)
controls rule placement and effective-instruction parity. It replaces only the
thin-entry-only/no-new-kernel decision and unconditional dynamic rule-body
inclusion. All other current procedure, permission, source and delivery safeguards
remain. This is an approved trial plan, not delivered behavior or proven savings.

## Context and objective

Preserve useful safe session confirmation while making the system understandable and manageable by its owner. The current compact delivery is mechanically sound; its duplicated compact/full rules, all-mode continuation and Resolve/prepared paths are the bounded correction target. Shared serving, collectors, native private delivery and validation remain. This correction stays in roadmap Item 1 and introduces no strategic or telemetry change.

## Command, action and utility ownership

A command is executable code that obtains mechanical routing inputs and selects a finite action. An action declares its procedure, requested facts, rules and actual data values. The shared engine loads and validates sources, resolves catalog collectors, assembles instructions and exposes immediate results to the adapter. The agent judges intent, scope, permission and current workflow by following procedure/rules; code never turns those judgments into inferred facts.

Keep the existing public `./osgk governance.confirm-frame` command. Its supported operations are retrieval (default) and complete establishment submission via typed --mode flags. Establish without state is a typed failure; target evidence is a separate pure actions utility. The command descriptor identifies the family and its finite route destinations determine member actions. Remove the redundant family YAML index; safe fixed-path loading validates each destination and declaration identity. No executable YAML or configurable expression language is introduced.

Prospective file placement: remove `.openspec-kit/config/agent-actions/governance.confirm-frame.yaml`; retain one `command.mjs` beside the governance action YAMLs under `.openspec-kit/config/agent-actions/governance/`, with adjacent `procedures/`. `command.mjs` exports one command descriptor containing operations/options/allowed-write references, ordered finite routes and failure/fix definitions. A route contains ID, plain-language condition, executable match function and selected action; execution and management projection consume that same object. Required guards are code-owned and exposed by the same descriptor. There is no command.yaml or duplicated routing authority. Existing bin entry delegates here; shared action/facts/template/contracts/session/adapter owners remain shared. Move only affected files and update exact consumers/distribution/source integrity; no broad folder rewrite. This is the approved bounded realization; exact safe path spelling is mechanical.

Catalog and formatter helpers belong to shared inspection/presentation tooling, not the governance operation list. Preserve a pure family-filtered JSON catalog and owner HTML view via existing tooling. Retire standalone render-header: it supplies only mode/target/entry, has no automatic consumer, and duplicates state-summary output. Reuse shared summary rendering internally. Retain pure footer formatting and applicable qualified Pi response-placement rule through shared presentation tooling. Canonical full pre-mutation declarations still require authority, workflow/gate, scope, branch and checkpoint; neither summary nor footer qualifies those facts. Exact utility CLI spelling is mechanical naming, not a new architectural choice; document it and retire obsolete routes clearly without compatibility execution.

## Action declarations and shared text

Nine finite semantic instruction actions: Establish, four continue-* selectors and four after-validation-* selectors. [Single-frame realization](#single-frame-rules-and-selectively-composed-continuation) owns their drafts, shared procedure and conditional rule fragments. No Resolve or common all-mode Continue remains. No recover-result semantic action remains. Failures use finite command-owned diagnostics/fixes and shared rendering; recording failures remain separate from successful validation/delivery.

Each action declares id, procedure source, a flat list of requested fact IDs delivered to the agent; command safety/routing observations remain separate, actual typed data inputs only when supplied, and canonical rule references with include/reference delivery. Shared engine owns common schemas and validation. Remove variants/section matrices, duplicated handler/source metadata and intent/workflow/scope pseudo-inputs. Target identity alone is a factual parameter, not another action. The governed post-validation procedure retains initial/new entry versus same-work restoration as agent judgment, not a mechanical variant. Shared governance obligations remain canonical rules; ordinary repeated content may use direct shared source references without inventing a governance rule or general template language.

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
| retrieval with a valid reusable mode | corresponding continue-{mode}, shared procedure plus only matching fragment |
| establish without supplied state | establishment-state-required; no action or preparation record |
| establish with valid strict submitted mode | matching after-validation action |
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

Retain four modes, authentic approval/provenance/revocation, confirmation-before-dependent-work and pending-question exception, initial entry versus real workflow restoration, independent workflow admission, strict source integrity, canonical checkpoints and review/acceptance ownership. Optional bounded Pi custom entries retain 64 KiB limits, source/native result correlation, fresh new/fork/tree/unverified-context policies and verified same-session replacement recovery, privacy and valid-result-on-recording-failure behavior. No second accepted-state/note/history store, general workflow engine, dynamic executor, scheduler or telemetry service. The bounded Pi pre-model delivery below replaces only model-mediated context retrieval. Qualified Pi 0.84.4/Paseo 0.8.0 route and Ubuntu host proof remain required before support claims. Historical snapshots/records remain evidence; owner files are not purged. Undeployed predecessor formats are rejected, not migrated. Historical maintenance cutover duties are not converted into a permanent compatibility promise.

## Minimum sufficient result and alternatives

OBJECTIVE: owner-manageable safe confirmation. BASELINE: one small command router, action declarations, shared collectors/rendering and optional native history. CHALLENGE: retaining variants and simplifying only the explanation leaves the demonstrated owner-comprehension failure and repeated collection intact; replacing all runtime code would unnecessarily reopen storage/adapter and authority boundaries. RECONCILE: retain one command descriptor, current-only plans and nine selectively composed instruction contracts; remove pseudo-inputs/legacy/recovery routes and parallel command YAML; reuse observations and expose routing/write effects through a compact existing projection. Retain explicit rechecks, schemas, history bounds and independent gates because their concrete consistency/privacy/authority risks remain. No new projection service, test harness or production family is needed.

## Final correction — context before the first model request

The negative matched five-turn result exposed a transport defect: even unchanged
work needs a preliminary model → tool → model cycle. Retain the selective action
runtime and four-mode/frame semantics. Move ordinary preparation into the existing
Pi extension's supported `before_agent_start` and request-only `context` lifecycle. This section supersedes
only contradictory per-message retrieval and persistent-pending wording above
and in historical correction explanations; settled safeguards remain unchanged.

### Delivery and ownership

1. Before the first provider request, qualify trusted Pi 0.84.4 session, active
   branch ancestry, source and repository/worktree using the existing native
   bridge/history validators. Obtain only required mechanical observations.
2. Reuse the shared command/action/fact assembly path, not a parallel engine.
   For an applicable prior determination deliver its mode/frame, selected shared
   continuation procedure, decision rules and one matching fragment, current observed facts and stops.
   No model-issued retrieval is needed. The model decides whether it still applies.
3. For missing/unusable context, deliver Establish Working State and the shared
   Frame Decision Rules before the first request, without
   unconditional model-visible target.catalog. The model
   determines mode/target/entry/permission and submits validated complete state
   only when necessary. Prior candidate context, where safe, stays comparison
   evidence rather than authority.
4. All four mechanically selected Continue actions use the same Continue or Modify procedure and Frame Decision Rules, plus one matching fragment. Clarify missing owner intent/approval directly; retrieve target evidence on demand using actions facts --fact target.catalog. There is no second full ruleset or Resolve. Explicit approval to switch mode/target precedes modified-state submission; clear same-target compatible entry direction needs no second switch approval.
5. Keep ./osgk governance.confirm-frame establish --mode "<mode>" and explicit CLI retrieval for diagnostics and recovery. Semantic submission independently validates current source, selected target/entry and facts; no stateful no-state preparation is a prerequisite. The adapter never selects an owner-intent destination.

Use supported per-turn model-bound context delivery, with observational native
result details. `before_agent_start` prepares the current compact body; the
supported `context` hook places one ephemeral observational custom message only
in the model-bound projection. Do not return `before_agent_start.message`, append
a persistent custom-message row or emit a chat/message event for guidance.
Paseo 0.8.0 maps persistent Pi custom messages to assistant chat text in both live
and replay paths even when Pi `display:false`; that flag is not invisibility proof.
Do not retain repeated obsolete context bodies in every later provider request:
use the supported per-request context hook to keep the latest applicable injected
CGF context while preserving native evidence and ordinary user/assistant/tool
history. Do not mutate transcripts or prune other instructions. No provider-
specific payload rewrite, automatic action execution or cross-harness adapter.
Reuse already-observed repository/worktree/branch values when they serve the
response; expose their source/freshness, not a workspace cache or speculative scan.

### Truthful native correlation

Pre-model preparation is an actual adapter/runtime operation, not a model tool
call. Extend only directly affected invocation/result contracts so native origin
can distinguish a real tool call/result from a pre-model delivery anchored to its
actual non-chat native preparation/projection entry. Keep the invocation and a
bounded immutable delivery receipt in the existing native custom-entry facility,
not conversation messages. The receipt binds delivery/invocation/preparation-entry
identity, source/session/worktree, active ancestry and exact projected body
bytes/digest. Verify receipt visibility before reuse. “Projected into model-bound
context” does not claim provider acceptance, semantic compliance or disk durability.
Per-turn transport data exists only to connect supported preparation and context
hooks; it is not pending or accepted semantic state. Missing, failed, unknown or
mismatched projections stay fresh, including after reopen. Never fabricate toolCallId or a terminal tool
result for automatic delivery. Native ordering, unique invocation identity,
source/session/worktree checks and successful visible delivery remain required
for reuse. Keep 64 KiB bounds; unknown/missing/failed delivery disables reuse.
Semantic validation, context serving, append visibility and disk persistence are
separate outcomes. Preparation never attests semantic applicability or later work.
Existing CLI tool correlation stays unchanged. Extend only the telemetry seam's
receiving contract; no collector/service or telemetry activation.

### Single-use pending-question reconstruction

A pending question is an exception for one owner message, not a working state.
Normal preparation is the default. Reconstruct only positive current native
ancestry: a qualified observed Establish or one of the four continuation contexts, an exact explicit Governance
clarification emitted in a successfully completed assistant response, no owner
reply already consuming that question and no later terminal/superseding event.
No determination does not imply a pending question. Questions from lifecycle
workflows do not qualify. Use an explicit source-owned machine-recognizable
Governance clarification marker in assistant text to distinguish a real question
from arbitrary prose, quotations or workflow questions; its identity derives
from the exact native assistant entry, not a mutable pending flag. The model
chooses when to emit it. Parser recognition does not choose mode/target/entry.

The hook receives current input before Pi appends its native user message. Before
allowing one-turn continuation, record consumption of that exact question ID
through the existing bounded native extension-entry facility and verify visible
ancestry. This is an immutable consumption event, not a separate pending store
or synthetic CGF invocation. Native owner-message ancestry independently consumes
any earlier question. If append/reconstruction is unavailable or uncertain, do
normal preparation rather than grant an unverifiable exception. No timeout.

The model receives the exact question and current input, decides whether the input
answers it or supersedes it, and obeys stops/restrictions immediately. The old
question cannot be consumed twice even after restart or an interrupted response.
Success ends the lease; a new explicit question has a new native identity. Failed
submission or interrupted processing without a valid new question ends it; later
normal preparation cannot search backward past that failure or consumed reply.
New/fork/tree/switch, incompatible source/worktree and uncertain ancestry exclude
stale questions just as they exclude stale determinations. No question is revived
merely because establishment is absent or failed.

### Smallest complete correction and proof boundary

OBJECTIVE: reduce repeated reconstruction/qualification without moving semantic
judgment or authority into code. BASELINE: use the existing Pi lifecycle and
shared command assembly, with bounded native evidence. CHALLENGE: merely removing
the root CLI instruction leaves the first model request without required context;
retaining automatic retrieval after its first request retains the regression.
RECONCILE: pre-model delivery is necessary; an explicit question marker and native
consumption event protect the concrete single-use/failure behavior. They do not
create another semantic state or workflow engine. Preserve actions, strict entry,
independent admission, authentic grants, source/privacy/freshness safeguards and
existing history. Future Initiate/Plan Review actions, all-action orchestration,
Phoenix, broad tool optimization and shared-rule cleanup remain excluded.

The existing Pi extension is sufficient. No Paseo modification, third-party
patch, system/provider-payload rewrite or extra service is authorized. Preserve
observational message role/meaning in the model-bound projection; do not promote
native facts or owner excerpts into higher-priority authority. Deterministic proof
must cover the actual installed Paseo live/history mapping boundary as well as
SDK first-request context. Neither guidance nor automatic failures may appear as
agent-authored chat. Exact CLI examples use stdin (`--state -`) or a filename,
never inline JSON after `--state`. Its public documentation and pinned
source establish `before_agent_start` ordering and native custom entries; actual
first-request delivery and interrupted consumption still require deterministic
qualification before the owner-approved three-arm model experiment. No support
claim follows solely from reading the API documentation.

## Four ordered testing gates

The proposal's [Required testing order](proposal.md#required-testing-order-and-owner-transcript-review) owns progression: owner rendered action/journey review; fixtures including exact manual/injected parity; separately authorized isolated live correctness with full traces; controlled A/B only after live correctness and applicable footer/readiness gates. Preparing renders for owner review does not execute the fixture gate. Preserve historical three-gate evidence under its own assumptions; it is not current admission. No dispatch follows from plan/process approval. Synthetic views, internal model context and actual chronological native transcripts remain separately labelled; no automatic retry or optimization loop.

## Documentation Plan

Canonical owner: governed-routing.md Frame Decision Rules plus four separately anchored short continuation fragments. Procedures own Establish and common Continue or Modify; four existing mode-specific post-validation procedures supply only immediate next instructions. Complete [drafts and realization](#single-frame-rules-and-selectively-composed-continuation) control delivery. Remove compact/full duplication and exceptional model guidance; retained mechanical archive/source, native/history and collector detail belongs in runtime/maintainer contracts. No broad standards cleanup.

| Reader and task | Canonical owner and directly affected consumers | Required documentation/proof |
| --- | --- | --- |
| Agent determines and submits state | governed-routing; Establish/common Continue; four fragments; four post-validation; managed AGENTS/template | One rules and submission owner; explicit switch approval/same-target-entry exception; direct clarification/pure facts; receiver gates |
| Owner manages actions and journeys | action declarations/procedures; existing catalog/HTML/journey generator; runtime guide | Nine actions, shared procedure and selectively loaded fragments; actual renders/counts of all nine, readable discovery and representative archive/conflict JSON, and representative journey before fixtures |
| Maintainer retrieves evidence and diagnoses | agent-action-tools.mjs utility; facts.yaml/collector/validator/presenter; runtime/Pi/getting-started guides | Exact actions facts --fact target.catalog [--json]; text ordinary discovery versus JSON detailed archive/conflict/source audit; evidence-only/no state/network/admission; typed no-state establishment failure |
| Maintainer preserves native safety | working-session/confirmation/Pi/contracts/schemas; runtime/Pi guide | Distinguish removed semantic preparation from preserved private pre-model assembly/receipts, validation retirement and one-use question identity; applicable delivered-source/submission-source binding, pre-deletion automatic/manual host qualification and stale-source fixture |
| Installer/verifier and reviewer | distribution/source/generation consumers; docs/testing.md and existing test inventory; delta specs and evidence | Regenerate current views, retire Resolve/common-Continue pages, source/anchor/link/root-template parity; focused affected safeguards only; historical captures immutable |

Tasks 65.1–65.7 own source/docs/utility/removal/generation; 65.8 owns source-bound rendering, ordered owner-review stop and fixture/final freeze. Update only directly contradictory runtime, Pi, getting-started and testing guidance. Managed root/template remain intentionally synchronized; explain rules/procedures/facts/direct submission and no Resolve/no-state preparation. Current views are regenerated from sources, not hand-edited or made another semantic owner. Comparison control text changes only under separately qualified readiness; frozen historical experiment copies are immutable. No footer redesign, workflow-rules cleanup, telemetry or documentation reorganization.

Read delivered guidance from ordinary Pi entry through missing authority/evidence to submission/post-validation and current workflow resumption. Inspect all drafts, source relationships, safe section boundaries, links, inclusion absence, utility help/failure and generated view navigation; exact text composition is not owner comprehension or future judgment proof. Record necessary model-facing relocation versus mechanical/native preservation and any contradiction through Review.

## Evidence, acceptance and proof consequences

Proposal AE1–AE5/HA1–HA3 control current proof; Tasks 65.1–65.8 own the prospective correction; Tasks 64.1–64.8 remain completed historical delivery. Tasks 45–51 describe historical units under their own evidence. The final pre-model correction adds the directly affected delivery units below; no new framework is needed. Preserve prior evidence only for unchanged assumptions. Invalidate affected seven/ten-action inventories, recovery-action expectations, read-as-effect metadata, variant/nullable/old utility routing and repeated-collection projections; recapture affected outputs after implementation. Existing source audit is sufficient evidence of the present problems, not proof of the correction. Preserve non-model versus actual-native distinctions, deferred live readiness, independent telemetry comparison and default/acceptance gates. Do not hand-edit generated HTML or relabel old fixtures as current passes.

## Historical advisory correction and review boundary

This prior episode is historical. The single-frame Stage 2 packet and Task 65 realization control current work and approval boundaries.

External Stage 1 inspected e1190bb43029f89264497c315b2110de32974fdf and returned CGF-S1-01–04 plus detailed artifact/task/proof realization. [Local receipt](findings.md#external-s1-simplification-return-2026-10-05) preserves it. The owner approved the disclosed bounded correction and Update→context-integrated Plan Review sequence. All four recommendations are incorporated, with semantic validity preserved when later append fails. OF01–OF22 and the original source audit remain captured in support.

Update returns the exact changed plan/checkpoint to Plan Review Preflight. The bounded Focused recheck verifies realization fidelity, current-only history/link integrity, single command source, observation/effect distinctions and failure/validation timing. External cognitive work is reused, not internally redispatched. Local Stage 2 owns stability. No roadmap cycle, new subsystem or Execute/live/HA/default/publication authority follows. Host uncertainties H1 route-table implementation, H2 final static owner view and H3 adapter outcome evidence remain explicit downstream checks; contradictions reopen only affected realization without a YAML DSL/service/transaction fallback.

## Predecessor history

This current plan supersedes conflicting predecessor planning. History remains immutable Git evidence, not current implementation instructions:

- [Advisor-inspected plan at e1190bb4](https://github.com/Domestic0641/openspec-governance-kit/tree/e1190bb43029f89264497c315b2110de32974fdf/openspec/changes/confirm-governed-frame), including the complete formerly embedded predecessor prose.
- [Candidate at dab8eaf9](https://github.com/Domestic0641/openspec-governance-kit/tree/dab8eaf965c09ce603d2892cd2def57f455bc01b/openspec/changes/confirm-governed-frame).
- Earlier stable planning checkpoint `8ae6ca9afd395f72e9fec3854901705a5351cd38` in the same local Git lineage.
- [Review history](plan-review.md), [current findings](findings.md), [evidence](evidence.md) and [owner/action-design support](evidence/action-framework-owner-proposal.md).

Use these only for explicitly retained meaning or historical evidence. No predecessor commit, evidence capture or owner file is deleted or rewritten.

<a id="consolidated-revisions-and-intent"></a>

Historical cross-reference: [predecessor consolidated revisions](https://github.com/Domestic0641/openspec-governance-kit/blob/e1190bb43029f89264497c315b2110de32974fdf/openspec/changes/confirm-governed-frame/design.md#L183). This redirects an older evidence link; it is not current realization.

<a id="owner-answer-branches--corrections-to-the-accepted-procedure-drafts"></a>

Historical cross-reference: [predecessor owner-answer branches](https://github.com/Domestic0641/openspec-governance-kit/blob/e1190bb43029f89264497c315b2110de32974fdf/openspec/changes/confirm-governed-frame/design.md#L663). This redirects an older evidence link; it is not current procedure.

## Owner output and action refinement — 2026-10-06

Owner direction OF23–OF62 is split into immediate action delivery and a separate shared-rule advisory. The common engine formats Command result, Selected action and Agent instructions in that order. The result reports current mode/frame, semantic validation and relevant placement checks; native adapter recording outcomes belong in the result section, not procedure text. State absence displays “not established” without adding a fifth machine mode. Advanced provenance remains in structured evidence rather than routine output. Action facts are one explicit visible list; command observations remain independently owned and reused.

Continuation selectors include the shared decision rules and exactly their matching fragment. Post-validation actions omit repeated establishment rule references and completed validation/placement narration; procedures retain next-step scope/permission and workflow admission. Ordinary agents receive Establish or their selected continuation with Frame Decision Rules before submitting; ambiguity asks the missing owner decision or retrieves pure target evidence directly. Direct structured submission remains supported and does not prove prior full-rule exposure. No read-receipt system is added. Receiving workflows own checkout qualification. Non-governed input contains workingMode only, with no frame.

The realistic invocation → observations/checks → route → assembled received output journey is the primary owner review surface; individual action views remain for troubleshooting. Generated review files stay in the dedicated documentation home. Explicit generation and --check remain the freshness mechanism. Owner-approved Scope A relocates only confirmation entry/clarification/pending-work ownership and restores strict entry wording, as specified below. Broader footer and cross-kit policy remain deferred. Four modes, independent admission, native history non-authority, accepted same-user bash boundary and live/HA/telemetry gates are unchanged.

## Scope A confirmation instruction consolidation — WR-S1-01/02

Owner approves the exact correction in evidence/workflow-rule-stage1-return.md: synchronize managed AGENTS/template with compact normal-invocation and reconstructable unfinished-question exception; put all thirteen unique pending/permission/inspection/stop conditions literally in the full-resolution procedure (formerly establishment; now Resolve under the successor correction); remove shared Questions/Clarification/Reply outcomes/Work during confirmation chapters and governed-routing forwarding sections; remove corresponding establishment rules plus general continuation reference; delete renderer-name-specific insertion. Retain the two full semantic governed-routing bodies for Resolve; ordinary Establish and Continue include the shared compact section and reference the full owners. Update each live skill caller to keep its normal-confirmation decision ownership without a second invocation exception. The procedure source now visibly owns its order.

Remove stale nullable-GOVERNED entry fallback from current declaration/footer/presentation text and use Authorized entry; do not redesign footer or weaken actual scope/admission. Four modes, ordinary versus pending answer behavior, native recording truth and receiving gates remain. Related-only reconstructable pending answer continues; new/unrelated, ended/superseded or unrecoverable context confirms normally; unclear answer stays pending, approval only covers proposed step, rejection grants none, dependent edits/dispatch pause, narrow inspection may continue, and stops/limits/withdrawal apply without successful recording.

Proof: managed block/template identity; declaration/rule/source validation; literal clause once and no special branch; no live removed-anchor consumers; deterministic policy-case documentation/fixtures with static-versus-agent-proof distinction; updated source projections/native SDK capture; strict OpenSpec/link/distribution checks. No new controller or model harness. Capture WR-S1-03–08 separately as one deliberately deferred non-blocking Improvement Capture packet bound to external checkpoint 36be2cb52ea233d5fc286bd31a3e8a33a58a45b3. No CGF completion task, roadmap item, new OpenSpec change or adoption follows from capture. Existing live Task 50.2, HA and final freeze 51.1 remain gated.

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
archive checks. Reuse installed SDK matched parity/privacy/single-use/preparation/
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
coverage notes. Reuse SDK native parity/privacy/question/preparation/retirement;
no new harness/model run. Freeze actual local snapshot and compact output; compare
old/new renderer on matched source data (old default-selection policy labelled as
such) for characters/target retention only, never tokens/provider cost/causal value.
Old captures remain unchanged. No acceptance, comparison dispatch or roadmap effects.


## Comparative manual-control fidelity clarification

This section describes historical v5 control construction. It does not define a new corrected generation; the successor section and proposal define future admission and progressive-disclosure expectations. No existing capture is reinterpreted.

For the owner-approved current three-arm generation, C disables only automatic
pre-model confirmation preparation. Its instruction-driven entry uses the same current
explicit establishment preparation and native state validation as B, with current
permission/source/entry/admission rules. Initial/changed/uncertain C context runs
establish without state, then follows full returned instructions and validates state.
Healthy C uses thin procedure/source already available, no obligatory default retrieval.
This supersedes the old control's blanket no-confirm-frame-call wording, which also
removed validation and therefore was not a clean automatic-versus-manual transport
control. Preserve old artifacts; no current source instruction copy/schema supplement.

Existing v3 comparative runner and v4 live readiness apparatus reused. Capture-only
observer common to all arms, C-only early return in automatic before_agent_start
handler; ordinary manual native tools/validation remain. Same private fd readiness,
exact five prompts/fixtures/model/settings, source/fingerprint checks, finite limits,
exclusive dispatch marker, tool-error stop and owned cleanup. Qualify C no-injection
without a model before dispatch. A historical source unchanged except common observer/
settings/fixtures; A/B historical changes confound causality. C/B measures current
automatic versus manual delivery under matching semantic/native rules, not a universal
saving. Frozen-generation code/outputs only; no new generic harness or project runtime.


## Continuation rule-reference removal

Historical Task 63 reference-removal realization remains at [f5eaad7f](https://github.com/Domestic0641/openspec-governance-kit/blob/f5eaad7f8febd036b68ed595809d24d1abb1271a/openspec/changes/confirm-governed-frame/design.md#continuation-rule-reference-removal). Empty rules lists and preparation-first instruction policy are superseded prospectively by Task 65; its original proof is unchanged.

## Single frame rules and selectively composed continuation

This is the controlling Task 65 realization, replacing the compact/full semantic split, common all-mode Continue, Resolve and stateful no-state Establish. The [owner-approved Stage 2 packet](findings.md#single-frame-rules-and-conditional-continuation--owner-approved-stage-2) records authority, effects, preservation and the ultimate return route. Tasks 45–64 and captures remain historical under their original claims. Plan changes are not implementation or model-test authority.

The [approved external Stage 2 correction](findings.md#external-single-frame-plan-review--approved-stage-2-correction) supplies the final condensed drafts, truthful text/JSON fact boundary and explicit instruction-source preservation. PR-SINGLE-01/02/03 are reconciled below; earlier longer current drafts are replaced, not retained as a second owner.

### Instruction ownership and minimum sufficient result

Rules decide mode, target, entry and provenance once. Establish creates a fresh working state. One Continue or Modify procedure reassesses an established state and owns modification approvals, clarification, fact retrieval and submission. Four continuation selectors include that procedure, identical Frame Decision Rules and only the matching current-mode fragment. Four after-validation actions supply only the immediate newly validated-mode instructions. Facts supply repository evidence; native validation independently checks the complete submitted determination.

OBJECTIVE: the same roadmap Item 1 safe, owner-manageable session confirmation with less instruction duplication. BASELINE: the existing finite router and action-rule include mechanism can select four mode fragments while sharing a procedure and rule body. CHALLENGE: one action carrying four branches saves declarations but loses selective delivery; four separately maintained procedures duplicate the consequential decision path. Keeping Resolve with reduced content still adds an instruction owner without a necessary responsibility once direct clarification and pure evidence lookup are available. RECONCILE: nine selectors, one rules body, one Establish, one continuation procedure, four short continuation fragments, four short post-validation procedures and a pure facts utility. No conditional renderer, variant mechanism, DSL, template engine, provider manipulation or new command framework. Existing native receipt/question/source safeguards are necessary and remain.

Two conditional layers answer different questions: continuation reassesses the existing state for a new message; post-validation supplies the immediate next instruction after a successfully submitted state. Post-validation does not reload reassessment or rules. The count of independently maintained semantic instruction bodies, not action IDs, determines the simplification.

### Canonical Frame Decision Rules draft

Target: `.openspec-kit/standards/governed-routing.md`, anchor `frame-decision-rules`. The entire following draft through Submission is one included rule section; mode fragments are separate same-level anchored sections below it. Replace the compact/full duplicated definitions rather than retain a second “enhanced” or exceptional ruleset. Preserve unrelated workflow-owned safeguards by exact references, not another semantic layer. This design draft guides delivery; the implemented standards file becomes its sole maintained model-facing owner.

The fenced drafts below are the complete accepted PR-SINGLE-01 replacement text. Heading levels are literal delivery requirements; installed-standard links are not design-local navigation. Mechanical new/existing derivation stays in qualification/runtime contracts. These are planning drafts; the implemented standards/procedures become the sole maintained instruction owners.

```markdown
## Frame Decision Rules

Use these rules to determine the working mode and, for GOVERNED work, its frame.

### Working mode

Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behavior, architecture, policies and workflow rules that define or govern those capabilities. Substantive changes to protected project meaning are project-changing work even when made only in documentation.

- **GOVERNED** develops or changes project capabilities or protected project meaning through governed lifecycle workflows.
- **OPERATE** uses an established capability for its accepted purpose. Changing its behavior or contract is project-changing work.
- **DIRECT** develops or changes project capabilities or protected project meaning outside governed lifecycle workflows.
- **READ-ONLY** covers standalone information or inspection without mutation or operational effects, outside already-authorized GOVERNED, OPERATE or DIRECT work.

Questions and inspection related to active GOVERNED, OPERATE or DIRECT work retain that mode unless authentic owner direction changes it. Do not select another mode merely because a GOVERNED frame is unresolved.

### GOVERNED frame

A GOVERNED frame consists of three structural elements: **target**, **authorized entry**, and **authority provenance**.

#### Target

The target is the exact roadmap, improvement or change that the governed work concerns. A target may be **new or existing**.

Identify its kind and identity from authentic owner direction. Branch state may help interpret an owner reference, such as “the current change,” but does not by itself establish owner intent or permission.

If target identity or kind cannot be determined from current context, or repository evidence is needed to resolve the owner's intended target, retrieve target evidence or ask the owner.

| Target type | Definition |
| --- | --- |
| **Roadmap** | A strategic objective covering project priorities, sequencing, dependencies or coordinated changes. |
| **Improvement** | An opportunity to investigate or record, such as a feature, enhancement or defect. |
| **Change** | A bounded project modification that is planned and delivered through the governed change lifecycle. |

#### Authorized entry

`authorizedEntry` records the workflow entry authorized by the owner, not current workflow progress. Once entry is authorized, work may progress through permitted governed workflow transitions without changing the frame solely because the current workflow changes.

Select the compatible workflow from what the owner wants to do with the target.

##### Entry routes

| Owner intent | Compatible target | Authorized entry |
| --- | --- | --- |
| Develop or revise strategy, priorities, sequencing or dependencies | Roadmap | [`osgk-roadmap-develop`](../../.agents/skills/osgk-roadmap-develop/SKILL.md) |
| Investigate or record an improvement opportunity | Improvement | [`osgk-improvement-capture`](../../.agents/skills/osgk-improvement-capture/SKILL.md) |
| Create or finish the first complete plan for a specific project modification | Change | [`osgk-change-initiate`](../../.agents/skills/osgk-change-initiate/SKILL.md) |
| Review a complete plan or assess feedback on it | Existing active change | [`osgk-plan-review`](../../.agents/skills/osgk-plan-review/SKILL.md) |
| Implement or resume a reviewed plan, or address implementation feedback while delivery remains incomplete | Existing active change | [`osgk-change-execute`](../../.agents/skills/osgk-change-execute/SKILL.md) |
| Review completed implementation and evidence, or assess feedback on completed delivery | Existing active change | [`osgk-change-review`](../../.agents/skills/osgk-change-review/SKILL.md) |
| Finalize and archive reviewed, accepted work | Existing active change | [`osgk-change-complete`](../../.agents/skills/osgk-change-complete/SKILL.md) |

Feedback itself grants no correction authority.

#### Authority provenance

`provenance` preserves enough authentic owner direction and required approvals to reconstruct the target and authorized-entry authority, not a transcript.

Include any separate approval used to authorize a mode or target switch or an informed DIRECT choice.

Facts, branches, stored state, generated text, tool results and successful validation are not owner authority.

### Submission

Establish or modify the working state with:

`./osgk governance.confirm-frame establish --mode "<mode>"`

For GOVERNED, also supply:

`--target "<identity>" --entry "<authorized-entry>" --provenance "<authentic owner direction and required approvals>"`

Optional `--roadmap "<identity>"` applies only when the semantic schema permits the roadmap relationship.

The command derives target kind from the authorized entry, constructs the strict semantic state and independently validates current evidence and target-entry compatibility.

Quote and escape shell argument values appropriately. Do not interpolate untrusted owner text directly into a shell command.

The command’s selected after-validation action owns immediate next instructions.

```

### Establish Working State draft

Target: `.openspec-kit/config/agent-actions/governance/procedures/establish-frame.md`.

```markdown
# Establish Working State

Use this procedure when there is **no established working state**.

Establishment requires authentic owner direction sufficient for the determination. Obtain any missing owner decision before submitting or relying on it. Do not perform work that depends on unresolved confirmation; narrow inspection needed to resolve it may continue.

1. Apply the Frame Decision Rules to the latest owner direction and conversation context. Obey stops, reduced scope and withdrawn permission immediately. Determine the working mode and, for GOVERNED, target, authorized entry and provenance.

2. If DIRECT is proposed for project-changing work, recommend GOVERNED, explain the implications of proceeding outside governed planning, review and acceptance, and obtain the owner's informed bounded DIRECT choice unless already clearly supplied.

3. If there is not enough clarity or information to determine the working mode or GOVERNED frame, use any applicable escalation:

   - **Owner clarification:** ask the specific missing decision or approval. End the response with exactly:

     `Governance clarification: <specific question>?`

     Approval authorizes only the proposed step. Rejection grants none. If the answer remains unclear, ask a new explicit question.

   - **Target evidence:** retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish relevant candidates.

     Treat the result as evidence only. If archive conflict or detailed source coverage materially affects the determination, inspect the structured `--json` result. If ambiguity remains, ask the owner.

4. Submit the complete authorized state through `./osgk governance.confirm-frame establish`, supplying `--mode` and, for GOVERNED, `--target`, `--entry` and `--provenance` as described in the canonical Submission section. Supply `--roadmap` only where applicable. The command constructs and validates the strict semantic state.

5. Follow the selected post-validation instructions. On failure, follow the reported recovery outcome and do not blindly retry.
```

The marker remains an exact unquoted terminal line outside a code block when emitted by the assistant. Ordinary Establish and continuation contexts must support native one-use reconstruction; lifecycle/acceptance questions remain excluded. Existing footer limitations remain independent, with no interception or rewriting engine.

### Shared Continue or Modify Working State draft

All four selectors reference `.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md`.

```markdown
# Continue or Modify Working State

Use this procedure when a working state is already established.

Any modification requires authentic owner direction sufficient for the modified determination. Obtain any missing owner decision before submitting or relying on it. Do not perform work that depends on unresolved confirmation; narrow inspection needed to resolve it may continue.

1. Apply the Frame Decision Rules to the latest owner direction, conversation context and current working state. Obey stops, reduced scope and withdrawn permission immediately.

2. Determine whether the established state remains applicable. Questions, feedback and inspection do not themselves change it.

3. If there is not enough clarity or information to determine the modified working mode or GOVERNED frame, use any applicable escalation:

   - **Owner clarification:** ask the specific missing decision or approval and end with the exact `Governance clarification:` marker.

   - **Target evidence:** retrieve `./osgk actions facts --fact target.catalog` when repository evidence is needed to identify the intended target or distinguish relevant candidates.

     Treat the result as evidence only. Use `--json` when archive conflict or detailed source coverage materially affects the determination. Ask the owner if ambiguity remains.


4. If the previous mode is READ-ONLY OR if it is GOVERNED and only a new authorized entry has been identified for an unchanged target, then skip to step 5. OTHERWISE: obtain owner approval for the new proposed working mode and/or GOVERNED target before submission. IN ADDITION: if the proposed working mode is DIRECT for project-changing work, additionally recommend GOVERNED, explain why and the implications of DIRECT, and proceed only after informed bounded owner approval for DIRECT and its scope.

5. If a modified state is complete and authorized, submit it through `./osgk governance.confirm-frame establish` using the canonical submission arguments. Follow the returned post-validation action. Do not continue under the previous state’s instructions.

6. If no modification is required, follow the mode-specific continuation instructions supplied with this action.
```

### Selectively loaded continuation fragments

Target: same-level anchored sections in governed-routing.md outside frame-decision-rules. Only the established workingMode's fragment is supplied.

```markdown
## Continue GOVERNED

Continue the actual current governed workflow and apply its own scope, permission, readiness, evidence, checkpoint, handoff and stopping requirements.

`authorizedEntry` is not the current workflow position. Do not restart it merely because it remains recorded.
```

```markdown
## Continue OPERATE

The OPERATE determination does not itself authorize an operation.

Ensure the requested accepted-purpose operation and scope have sufficient owner direction or approval. If the request changes capability behavior, its contract or protected project meaning, modify the working state before acting.

Follow applicable operational procedures and safeguards.
```

```markdown
## Continue DIRECT

The DIRECT determination does not authorize arbitrary project-changing work.

Ensure the requested action and scope remain within the owner's explicitly approved bounded DIRECT choice. New protected implications require a new informed owner decision.

Preserve applicable placement, overlap, security, publication and artifact-owner safeguards.
```

```markdown
## Continue READ-ONLY

Continue the standalone answer or inspection without mutation or operational effects.

If the request instead belongs to GOVERNED, OPERATE or DIRECT work, modify the working state before acting.
```

### Finite action declarations and command destinations

All paths below are under `.openspec-kit/config/agent-actions/governance/`; rules path is `.openspec-kit/standards/governed-routing.md`. Every continuation declares `git.branch`, the identical common procedure and two includes: `frame-decision-rules` and only its matching fragment. Establish declares `git.branch` and only `frame-decision-rules`. None declares `target.catalog` or full-definition fallback references.

```yaml
id: "governance.continue-governed"
procedure: ".openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md"
facts:
  - "git.branch"
rules:
  - path: ".openspec-kit/standards/governed-routing.md"
    anchor: "frame-decision-rules"
    delivery: "include"
  - path: ".openspec-kit/standards/governed-routing.md"
    anchor: "continue-governed"
    delivery: "include"
```

| Action | Procedure | Included rules |
| --- | --- | --- |
| governance.establish-frame | procedures/establish-frame.md | frame-decision-rules |
| governance.continue-governed | procedures/continue-or-modify-frame.md | frame-decision-rules; continue-governed |
| governance.continue-operate | procedures/continue-or-modify-frame.md | frame-decision-rules; continue-operate |
| governance.continue-direct | procedures/continue-or-modify-frame.md | frame-decision-rules; continue-direct |
| governance.continue-read-only | procedures/continue-or-modify-frame.md | frame-decision-rules; continue-read-only |
| governance.after-validation-governed | existing mode procedure | none |
| governance.after-validation-operate | existing mode procedure | none |
| governance.after-validation-direct | existing mode procedure | none |
| governance.after-validation-read-only | existing mode procedure | none |

| Operation / current mechanical condition | Destination |
| --- | --- |
| retrieve / no reusable determination | governance.establish-frame |
| retrieve / GOVERNED | governance.continue-governed |
| retrieve / OPERATE | governance.continue-operate |
| retrieve / DIRECT | governance.continue-direct |
| retrieve / READ-ONLY | governance.continue-read-only |
| establish --mode <mode> / valid complete flags | corresponding governance.after-validation-{mode} |
| establish without --mode | typed establishment-mode-required, no semantic action |
| actions facts --fact target.catalog [--json] | repository evidence only, no semantic destination |

Restore mode-specific continuation destinations in existing command.mjs using stored validated workingMode. Existing action loading, include selection, multiple declarations sharing a file and command-derived membership suffice. Remove prepared→Resolve, continue-frame and Resolve destinations/declarations. No conditional-rendering or semantic action-engine change is needed. The facts utility is a small extension to agent-action-tools.mjs, not a new Governance semantic operation.

### Post-validation drafts

Retain all four existing action IDs and individual procedures. Supply only immediate consequences after a newly validated state, not reassessment or full rules.

```markdown
# After validation — GOVERNED

Apply the owner's current limits and permission before continuing.

For initial work or a genuinely new target or authorized entry, read the selected entry skill and follow its admission checks.

For the same continuing governed work, resume the actual current workflow rather than restarting `authorizedEntry`.

If the current workflow position is unclear, use workflow records, predecessor results and current owner direction. Stop affected work if it cannot be resolved safely.

The receiving workflow owns readiness, scope, permission, placement, records, evidence and handoffs.
```

```markdown
# After validation — OPERATE

The OPERATE determination does not itself authorize an operation.

Ensure the requested accepted-purpose operation and its scope have sufficient owner direction or approval, then follow the applicable operational procedures and safeguards.
```

```markdown
# After validation — DIRECT

The DIRECT determination does not authorize arbitrary project-changing work.

Ensure the requested scope is covered by the owner's informed bounded DIRECT approval. New protected implications require a new informed owner decision.

Preserve applicable placement, overlap, security, publication and artifact-owner safeguards.
```

```markdown
# After validation — READ-ONLY

Continue the standalone answer or inspection without mutation or operational effects.
```

### Pure on-demand target facts

Provide `./osgk actions facts --fact target.catalog` and the same utility with `--json`, reusing current facts.yaml, collector, validator and presenter. Use existing finite utility help/option/failure handling; unsupported combinations fail without a generic execution engine.

**Readable text:** ordinary candidate discovery: identities, target kinds, ordinary placement, active repository candidates and concise coverage warnings. The existing presenter intentionally omits archive-only/archived-conflict rows and does not display every conflict or complete source provenance. Do not promise those details in text or expand the collector/presenter to invent them.

**Structured JSON:** detailed archive/conflict/source audit when the decision materially depends on archive-only evidence, active/archive conflict, complete source provenance or detailed source coverage. JSON retains those facts and truthful limitations. Establish and common Continue explicitly instruct this lookup when relevant; ambiguity still returns to the owner. Failed or incomplete coverage does not establish absence.

Qualification footer:

> Repository target evidence only. Candidates and observed locations do not establish owner intent, workflow authority, readiness or acceptance. A submitted GOVERNED determination is independently validated against current repository evidence.

The utility creates no semantic state, preparation, session authority/append, target selection, lifecycle admission or network fetch. No unconditional catalog in Establish or Continue. Exact named targets need no discovery list solely to repeat identity. Existing local/worktree/fetched-ref/default-placement/title/audit/archive/conflict protections remain in current collector/qualification contracts. New/existing is derived from current qualified repository evidence, never stored in the frame. Native semantic submission independently recollects and qualifies current selected target/entry/archive/source evidence and rechecks selected-target/location stability regardless of earlier lookup.

Gate 1 must show readable discovery and structured output for a representative archive/conflict case with honest sample/capture labels. Gate 2 verifies text omissions and JSON retention on matched input plus purity, coverage and independent qualification. No new collector, index, target-specific command, state store or network effect.

### Retire semantic preparation; preserve native delivery

Remove resolve-frame.yaml, procedures/resolve-frame.md, common continue-frame.yaml/procedure and generated current Resolve/common-Continue pages after direct consumers are updated. Restore only four selector YAMLs, not separate continuation procedure bodies. Establish without --mode returns establishment-mode-required with guidance to use establish --mode <mode> for submission or actions facts --fact target.catalog for evidence. No compatibility alias without a concrete supported-client dependency; none is currently identified.

Trace preparation-only consumers before deleting status prepared, prior.preparation, explicit-preparation fact hashes/source binding/history projection/retention and explicit no-state preparation retirement. Directly observed consumers at Stage 2: command.mjs, working-session.mjs, confirmation.mjs, result/history schemas and Pi extension's prepared-result currentDelivery retirement branches. Reconcile affected contracts and tests as one delivery unit. Any retained consumer must be explicitly demonstrated as independently necessary; return a consequential contradiction to Review rather than create compatibility architecture.

Do not remove automatic pre-model assembly or its native non-chat receipts merely because receipt metadata is historically called preparationId. Preserve native delivery/invocation/source identity, active ancestry/session/worktree checks, exact body digest/size, bounds and recording truthfulness. Keep currentDelivery retirement after successful semantic validation, including validated-but-unrecorded results. Failures/interruption cannot resurrect a question or usable determination. Missing/unverifiable history yields fresh Establish, not resurrected authority. Source/history/context validation and current location rechecks remain; only preparation-only state disappears. Unrelated updater install/upgrade prepared status is outside this semantic retirement.

#### Preserve instruction-source correlation without semantic preparation

When semantic submission follows model-visible Governance instructions, the source identity used for submission must match that of the applicable current confirmation instructions. A mismatch refuses stale source context and requires fresh confirmation. Correlation is native transport/source evidence, not owner authority or semantic prepared state.

Current host inspection: command.mjs binds prior.preparation.sourceIdentity; action.mjs protects source stability within an invocation. Neither invocation-local checks nor disabling stale determination reuse alone replace the delivered-instruction-to-later-submission comparison. Pi stores currentDelivery.record.sourceIdentity and native source-bound delivery receipts; working-session validates source-bearing invocation history. These existing identities are candidate evidence for a minimal comparison, not completed successor proof.

Before deleting preparation-only fields, verify supported automatic pre-model and manual retrieval/tool paths expose the applicable model-visible instruction source through trusted current-session/worktree ancestry and visible native delivery/terminal result. Ensure relevant-entry retention does not discard this evidence before submission. Compare native source identity to current loaded source before successful semantic validation; stale A-to-B refuses with fresh-confirmation recovery rather than silently rebasing onto B. Keep delivery receipt/body identity, one-use question correlation, bounds, source/session/worktree checks and currentDelivery retirement after validation. Do not introduce prepared/prior.preparation, a preparation token, model-copied hashes, a new state store or a source-version service. Preserve independently necessary legacy-named transport fields; rename only where useful and qualified.

If any supported path lacks sufficient existing evidence, stop deletion and return only this realization detail to Plan Review; do not reopen settled architecture or claim unsupported safety. Missing/unverifiable native evidence must not be portrayed as successful source binding. Existing otherwise-independent validation remains separate from the claimed native protection.

Required focused Gate 2 fixture: deliver Governance instructions from source A; change relevant Governance source to B before semantic submission; demonstrate refusal or mandatory fresh confirmation; demonstrate no semantic prepared state is needed. Exercise applicable automatic/manual source paths in existing native fixtures, not a new host harness. Gate 1 still precedes fixture qualification.

Both ordinary Establish and all four continuation selectors can emit the exact terminal Governance clarification. Native proof must recognize these observed contexts without Resolve/prepared prerequisites; preserve immediately following one eligible reply, exact native question ID, visible one-time consumption/no double consumption, rejection grants none, unclear reply→new question, failure/interruption→no resurrection and new/forked/unverified context→normal confirmation. Lifecycle questions remain excluded. No extra pending store or semantic state.

### Verification, freeze and completion

Proposal owns four ordered gates and AE1–AE5/HA1–HA3. Preparation of rendered source views is not fixture qualification or owner approval. Gate 1 shows actual shared-rendered Establish, all four Continue, all four post-validation, target-facts text and representative archive/conflict JSON, actual rendered character counts and representative journey, with each Continue's other three fragments visibly absent. Label previews and facts captures honestly and bind them to source/checkpoint. Fixture Gate 2 starts only after explicit owner review; useful low-level generation/syntax checks to safely prepare that review do not close the fixture gate or bypass its ordering.

Gate 2 covers each finite route and submitted mode; byte-identical common procedure; rules included once; exactly one matching fragment and other three absent; isolated post-validation; mode/target transition, same-target entry, informed DIRECT and combined question/answer; pure collector/validator/presenter reuse and no state/append/network; text ordinary-discovery omissions versus JSON archive/conflict/provenance retention and truthful coverage; stale delivered-source A-to-B refusal without semantic preparation; fresh and each relevant continuation clarification/consumption/rejection/unclear renewal/failure; native target/entry/archive/source/stability; manual/injected parity and private SDK/receipt/source/session/worktree protections; generation/distribution/links/current source integrity and absence of retired semantic consumers. Content composition is mechanically provable; approval judgment needs representative message inspection and separately authorized live proof, not ordinary prose-presence assertions.

Tasks 65.1–65.7 deliver text/runtime/utility/removal/docs and prepare Gate 1 rendering; Task 65.8 owns the freeze and, only after Gate 1 owner review, focused deterministic fixture verification/final evidence freeze. It may span an owner review stop; the task cannot be marked complete before its distinct closure conditions pass. No model dispatch is part of the task. Independent lifecycle review/acceptance are not delivery checkboxes. Final rendered actions/journey remain available for owner inspection before live testing. Historical captures remain unchanged.

Complete delivery requires one semantic owner with clear three frame subsections and one flag-based submission syntax owner; reviewed Establish; four selectors sharing one common procedure and only matching fragments; four post-validation selectors; pure on-demand facts; no Resolve/preparation machinery or documented independently necessary retained consumer; protected switch approval and same-target-entry exception; unchanged native qualification/safeguards; coherent specs/tasks/docs/generated views; passing focused fixtures after owner view review; source-bound final renders; no inferred model/A-B/acceptance authority.

Earlier planning estimates of ordinary continuation 5.8–7.0k and Establish 5.5–6.0k characters, plus about 2.9k for target facts, are not measured condensed-successor output or cost/token acceptance thresholds. Gate 1 requires actual rendered counts from all nine actions and text/JSON facts. Counts are descriptive only and establish no token/cache/latency/model-quality/authority/default claim; historical 8.7k Continue is not current proof. AE5 future judgment, footer, HA1–HA3, performance/default, completion and archive remain independent.

Risks: removal could accidentally break native receipt/question consumers→trace preparation-only versus delivery dependencies and preserve SDK/ancestry/failure tests; broad rules replacement could lose archive/source or workflow safety→map them to runtime/maintainer/receiving owners and inspect preserved current validation; a requested new target could bypass switch approval→protect explicit prior-state approval and same-target entry exception; headings could over-include fragments→same-level anchored sections and all-mode absence fixtures. No new external dependency, telemetry behavior, placement policy or network effect. Local rollback restores the qualified predecessor source; it never rewrites historical captures or owner files. Unknown consumer dependency is an execution host check, not authority to redesign.

### Predecessor compact/full realization

<a id="compact-frame-assessment-with-full-resolution-fallback"></a>
<a id="canonical-compact-rule-draft"></a>
<a id="establish-procedure-draft"></a>
<a id="continue-procedure-draft"></a>
<a id="resolve-procedure-draft"></a>
<a id="declarations-command-routes-and-exact-delivery-manifest"></a>
<a id="preserved-rule-and-proof-ownership"></a>
<a id="verification-obligations-and-limits"></a>

The complete predecessor drafts are preserved at [f5eaad7f](https://github.com/Domestic0641/openspec-governance-kit/blob/f5eaad7f8febd036b68ed595809d24d1abb1271a/openspec/changes/confirm-governed-frame/design.md#compact-frame-assessment-with-full-resolution-fallback). These old anchors are historical locators only, not current execution instructions. The single-frame realization above controls Task 65.


## Typed CLI frame submission correction

Owner-requested new bounded correction, immutable stable plan base 0e051a76bb190109e0a6874b92ffceae658eff34 and Stage 2 authority 424793d3. This section supersedes all earlier public --state/stdin/filename submission guidance in this design, including historical descriptions; those descriptions are not a second active interface. Task 65’s single-rule/selective-continuation architecture is unchanged. Task 66 applies only submission interface consequences; no Task 65 checkbox is rewritten or closed.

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

For a schema-permitted relationship append --roadmap "<roadmap-identity>". For a same-target entry change the provenance must faithfully include direction for that entry. For an approved mode/target switch retain the separate explicit switch approval and any informed DIRECT choice; syntax alone supplies none.

Shell safety happens before the command receives argv. Bash double quotes do not neutralize $() or backticks. Use a concise faithful provenance summary and correct shell-specific literal escaping; single-quoted Bash text needs apostrophes encoded by closing the quote, adding a quoted apostrophe, and reopening it (e.g. 'Owner'"'"'s approval'). Literal newlines/quotes must survive as one argument within existing bounds. Prefer direct argv transport where an existing programmatic consumer supports it. Never interpolate an arbitrary owner transcript into shell syntax. If safe literal transport cannot be established, stop/fail or use an already-supported safe internal structured route, not an invented second public CLI. Do not log/echo prose unnecessarily. No escaping framework or provider command engine.

### Affected surfaces and consumer decision

Implementation prospectively changes command.mjs finite Establish options/validation/construction; affected interfaces.mjs dispatch/help and governance-confirm-frame.mjs adapter; entry-kind inference in targets.mjs from ENTRIES; only canonical Submission and Establish/common Continue submission steps. Update directly conflicting root AGENTS/template, runtime/getting-started/action/Pi/testing guides, generator previews and existing runtime tests. Audit public --state consumers before removal. Current inspected consumers are descriptor/adapter, tests, active procedure/managed guidance and generated examples; no concrete independent external-client requirement was found. Historical captures and checked task text remain immutable. Discovering a supported external dependency or unsafe argument-transport limitation returns to Plan Review/owner; no silent permanent dual interface.

Preserve nine semantic IDs, four continuation selectors, one common procedure, four post-validation actions, decision rules outside Submission, target definitions, canonical Entry routes, pure facts, Resolve/preparation retirement, delivery/question/source protection, explicit mode/target switch approval, same-target entry exception, DIRECT informed choice, receiving admission, publication/completion policy and strict semantic schemas.

### Documentation Plan supplement

The sole model-facing submission owner is governed-routing.md Submission; complete replacement draft is above. Existing Establish/common Continue drafts contain only the changed submission steps. Generator-derived help/action/journey views inherit finite source options and drafts; no independently maintained example contract. Audit/update direct consumers only, preserve historical evidence, demonstrate absence of active obsolete --state instructions, synchronized managed entry and help/catalog/source links. Task 66 owns this supplement and cannot silently broaden Task 65.

### Four-gate proof supplement

Gate 1 before fixture Gate 2: add exact commands and updated rendered Submission/action/journey guidance for existing-change Plan Review, new-change Initiate, improvement capture, roadmap develop, all three non-GOVERNED modes, authorized same-target entry change, explicitly approved target switch and malformed/unauthorized refusal. Honest static previews/refusal expectations are not completed fixture or authorization proof.

Gate 2 only after owner review: use existing focused fixtures to verify equivalent strict objects/recording, all modes, ambiguous-kind refusal, missing/empty/duplicate/unknown/incompatible flags, optional schema-valid roadmap and rejected invalid relationships, invalid identity/provenance, non-GOVERNED frame rejection, missing-mode refusal, shell-sensitive literal argv without unintended effects, independent catalog/archive/source/stability, stale-source correlation, one-use questions, matching post-validation, manual/injected parity and help/generator/distribution/current syntax coherence. Preserve named unchanged evidence; no new harness or broad rerun without affected risk. Ordinary prose-presence tests do not prove model judgment.

Gate 3 separately authorized: include flag submission in the existing isolated live journey, retain complete visible traces. Gate 4 separately authorized after correctness/readiness: comparable actual instruction burden/attempts/errors/tokens/latency/cost; removal of JSON alone is not efficiency proof. Historical source-scoped results cannot be relabelled for this interface. AE5, HA1–HA3, footer, default eligibility and acceptance remain independent.

### Task and completion boundary

Tasks 66.1–66.4 prospectively deliver interface ownership, implementation, source/spec/docs reconciliation and focused proof alongside Task 65, without reopening its settled design. Gate 1 preparation precedes fixture completion. Plan-only completion requires coherent existing artifacts, unchanged historical checkbox ledger, applicable deltas, strict validation and clean diff checks, then Plan Review and stop before Execute. No implementation, fixture execution, model/live/A-B, publication or acceptance is granted.


## Thin entry, automatic-first journey and bounded CLI recovery

This approved bounded supplement supersedes earlier managed-kernel duplication, manual-first journey examples, lowercase-only CLI spelling, and opaque generic input recovery. It preserves Task 65 architecture, Task 66 typed object/schema construction and the four ordered gates. Owner exact scope/sequence confirmation is recorded under CGF-RECOVERY-01 / KERNEL-01 / JOURNEY-01 in findings.md. Immutable correction base: 43453f72f3ae9754512c95fe9135dbfe4511ece0.

### Thin managed entry draft and preserved owners

Replace only the managed block in AGENTS.md and its canonical template with this complete draft; root project-owned orientation/publication policy remains unchanged:

```markdown
<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

For each human message, follow the current Governance instructions supplied by the qualified integration before answering or starting dependent work. If automatic instructions are absent, run and await `./osgk governance.confirm-frame` as a standalone repository-root tool action (`osgk.cmd` on Windows). Only a reconstructable answer to unfinished Governance confirmation may continue without retrieval.

Apply the [shared workflow rules](.openspec-kit/standards/workflow-rules.md) throughout confirmation and authorized work.

Remote-only advisors follow [External advisory work](.openspec-kit/standards/external-advisory.md).
<!-- END OPENSPEC GOVERNANCE KIT -->
```

Do not repeat submission syntax, fact acquisition, selected-fragment composition or clarification algorithms here. Their existing owners remain Frame Decision Rules, Establish/common Continue, native confirmation/receipt contracts and workflow-rules. Keep preflight/qualified install safeguards discoverable through receiving lifecycle admission and install guidance rather than repeated kernel procedure. Before removing kernel text verify each unique obligation is still present in its applicable owner/delivery path; missing coverage stops that deletion, not permission to weaken it. The one-use native exception and immediate restrictions remain unchanged.

### Automatic-first generated journey

Edit .openspec-kit/bin/generate-agent-action-catalog.mjs, then regenerate. Stages: (1) owner message -> qualified Pi before_agent_start/context assembly -> actual selected fresh Establish instructions delivered before the first model request, not a model-issued tool call; (2) agent interprets authentic direction and submits complete typed flags only if establishment is required -> independent validation -> selected after-validation instructions and receiving gate; (3) later related owner message -> automatically delivered matching continuation -> agent applies current direction, no healthy retrieval/re-establishment. Preserve actual full selected procedure/fact/rule previews, label all sample values and recording status hypothetical. Native custom-entry/delivery receipts and semantic validation are separate, not fabricated tool identities or proven provider acceptance.

Separate manual fallback section: only absent automatic context calls repository-root retrieve, or a positively reconstructable unfinished confirmation answer continues. Remove illustrative stdin JSON/public stdin text from current flag journey. Source-derived preview is neither live-agent transcript nor mechanical parity proof. Update corresponding overview/command-view labels where they imply every delivery is an invocation. Existing sample CLI formatter may illustrate selected bodies, but explicitly label automatic previews and actual adapter outcome uncertainty.

### Finite helpful input refusal and evidence-qualified recovery

Preserve existing canonical codes. At both dispatch validation and typed construction, identify rejected option and bounded safe value where useful (mode/entry), list accepted mode spellings and show a valid command. Never echo provenance or arbitrary unknown argument values; bound diagnostics and do not turn them into shell code. Accept displayed uppercase/case variants by lowercase normalization; retain whitespace/unknown/duplicate/missing/forbidden/schema/size checks. No trimming that silently accepts malformed modes.

Prefer parsing finite CLI input before semantic serving/native-record creation. A parser failure may positively state no determination validated, no action served, no CLI invocation record created and no native append requested only when the actual entry path establishes those facts. Cover dispatch/adapter paths and Pi wrapper behavior. Existing automatic pre-model receipts or question consumption are outside that narrowly stated CLI outcome; never claim the entire turn had no effects. Parsed valid input still passes unchanged strict schema/current target/source/location/native qualification.

Supply finite actionable rejection fixes: correction/help plus accepted modes and a safe illustrative READ-ONLY command (example, not mode-switch authority). Safe corrected-input retry requires positive parser-stage evidence from the supported path proving no failed-invocation effects are replayed AND unchanged sufficient owner permission/context. No automatic retry loop. A code or empty effects array alone is insufficient; generic exceptions, qualification/serving failures, lost transport, failed/partial/uncertain append remain conservative. Preserve actual semantic result/recording distinction. Narrow source/status/result inspection may resolve the reported failure while dependent work remains stopped. Re-establishment after stale sources is fresh qualification, not replay of uncertain effects.

Use existing error/result fields and one finite parser rejection boundary; no new semantic schema, recovery store, token, retry scheduler, idempotency framework or permission shortcut. If the adapter cannot faithfully prove the pre-effect distinction, preserve the conservative failure and return that concrete seam to Review.

### Documentation, proof and completion supplement

Affected source owners: managed AGENTS/template; generator/current action/journey/command views; interfaces.mjs finite parsing/help/diagnostics; bin/governance-confirm-frame.mjs parsing boundary; governance command failures and serving failure rendering only as needed for truthful outcomes; directly conflicting procedure/runtime/testing guidance. Preserve nine action IDs, selected body composition, strict object API, native receipt/question/source protections and all prior gates. Prior source-hash freezes remain historical; prepare a new source-bound Gate 1 package rather than overwrite earlier evidence.

AE4 adds thin-kernel owner mapping and current generated automatic/manual labeling; AE1/AE3 add finite input rejection proof and no record/append on rejected CLI input through the supported wrapper. Existing tests migrate retired --state/prepared/topology assumptions only after corrected owner Gate 1 review, retaining each named safety risk and separating obsolete assertions from regressions. Diagnose all 29 failures with an executable baseline that resolves dependencies before causal claims; preserve failed baseline and prior output. No blanket deletion, weakening protections or broad proof platform. Required low-level generation/syntax/preflight/strict/diff checks can prepare Gate 1 but do not run gated fixtures. Stale-source/manual-injected/clarification/recording tests remain required after review.

Update existing proposal/design/three delta specifications/tasks and evidence/findings. Preserve unchanged accepted scenarios; reconcile a contradictory typed-CLI stdin scenario explicitly as current flags, not a second public input interface. skip_specs stays absent/false. No roadmap effects, external dependencies, live/model/A-B, acceptance or publication authority follows. Resume Execute after stable Plan Review under owner direction, stop for corrected rendered-review before fixtures, and return completed delivery to originating Change Review only after all execution-owned closure conditions pass.


### Recovery when automatic context delivery fails

This accepted section supplements the existing thin-entry, automatic-first journey and bounded CLI recovery contract. Source: manually returned External Plan Review Stage 1 packet inspected at f927ff17ca09ca7f47810866f40f28e49bd19353; [Stage 2 assessment and owner approval](findings.md#external-f927-recovery-review--approved-stage-2-correction). It changes only the failure transition and current-turn transport, not semantic modes, normal routing, permission or persistent native architecture. It is prospective delivery realization for existing Tasks 65/66/67, not proof already obtained.

#### Adapter and command contract

1. **Separate phases and effects.** Preparation, source qualification, native append, projection and receipt verification can fail differently. Retain only the observed outcomes. Append memory visibility, tool-result visibility, projected context, provider acceptance and persistence are separate; neither a code nor an empty effects array proves no effects.
2. **Current-request recovery.** The existing model-only context channel may supply bounded failure guidance with safe phase/code, known and unknown effects and next safe action. Explicitly allow necessary safe source/host diagnosis and fresh repository-root `./osgk governance.confirm-frame` retrieval when that interface can be qualified. Dependent effects remain stopped; automatic failure is not an unconditional prohibition on diagnosis or the same authoritative command.
3. **No stale reuse.** Suppress reuse of the failed attempted determination, instruction source and pending-question eligibility. A failure sentinel is not successful instructions, a reusable frame, native source evidence or permission. Later semantic submission still satisfies current source/session/worktree/ancestry, target/entry/archive/stability and authentic approval checks. Historical successful frames/branches/receipts cannot substitute.
4. **Manual reconciliation.** Only a positively validated and successfully delivered current manual instruction result supersedes failed automatic guidance for that request. Reconcile after the outcome is known and subject to actual tool-result visibility, not merely parse success, a returned object or append visibility. A validated determination continues to retire stale instructions under the existing rules, even when reusable recording is unavailable. Unknown, lost, failed or incomplete manual output cannot clear uncertainty or certify reusable history. Clearing ephemeral guidance preserves retained failure events and consequences; unknown recording/persistence remains unknown.
5. **One-use question.** A recorded clarification consumption stays final after failure, manual retrieval, interruption or restart. Do not reconstruct the old question as eligible. Only a genuinely new explicit native question may qualify a new lease under existing rules.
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
> Use only a successfully delivered current result, preserve known and uncertain recording effects, and follow normal approval and workflow gates. Do not replay uncertain effects or reuse a consumed clarification question. If fresh confirmation cannot be qualified, report the specific blocker and stop affected work.

After successfully delivered qualifying manual instructions, the previous automatic failure notice must not appear as current Governance guidance on subsequent requests in that turn. This guidance remains private model context, not authored assistant chat or a synthetic tool call.

#### Prospective implementation and preservation manifest

| Surface | Required delivery or preservation |
| --- | --- |
| `.openspec-kit/pi/package/extensions/index.ts` | Correct preparation/context failure guidance, safe stage diagnostics, per-turn currentDelivery retirement and manual-success reconciliation. Preserve native branch/source/session/receipt handling and validated-determination retirement. |
| `confirmation.mjs`, `working-session.mjs` under existing runtime | Prefer unchanged. Only a proven receipt/question qualification issue permits a directly bounded correction. Preserve uncertainty, native relevant-entry retention and no-resurrection. |
| `interfaces.mjs`, governance `command.mjs` | Preserve strict typed parser, positive parser-stage no-serving/no-append proof and current routes/effect separation. Help/source loading order changes only on focused evidence of obstruction; no separate help schema or recovery action/state. |
| `AGENTS.md`, `.openspec-kit/templates/agents-block.md` | Minimum failed-delivery/manual trigger in synchronized managed entry, retaining explicit always-on duties, root introduction/policy and one-use/external boundaries. No return to duplicated full kernel procedures. |
| `.openspec-kit/docs/agent-action-runtime.md` and existing Pi/testing guidance | Explain actual failure/recovery with source/privacy/effect limits, manual-versus-automatic and preview-versus-native labels. Canonical runtime guide owns full path; consumers retain necessary trigger/local constraints and exact references. |
| `.openspec-kit/bin/generate-agent-action-catalog.mjs` and current views | Correct automatic-failure branch at source and regenerate; no hand-edited generated contract or historical capture rewrite. |
| Existing runtime/frame-cli/directly affected Pi tests | Migrate retired expectations without losing protections, add focused failure/manual-result regressions with existing SDK/runtime infrastructure; no new platform. |

No new dependency, database, recovery controller, action engine, generic retry helper, provider payload rewrite, Phoenix effect or strategic roadmap item. Rollback restores qualified predecessor source through ordinary authorized successor correction; never rewrites relied-upon commits, native uncertainty or historical evidence.

#### Documentation Plan supplement

For agents entering a failed request, managed entry supplies the minimal failed-context trigger and link; runtime guide owns complete diagnosis/retrieval/success-or-blocker path using the guidance draft above. For maintainers, existing Pi guide states hook/Bash/currentDelivery ownership and native/privacy distinctions; testing guidance describes matrix risks, apparatus limitations and allowed gates. Owner journey views are generated from their existing source with separate failure/manual branches and actual source-bound renders. These are necessary local action/safety information, not duplicate permission engines. Tasks 65.7/67.1/67.2 deliver the affected consumers under this supplement; 67.3 owns diagnostics/transport, 67.4 proof and current renders. Inspect ordinary entry -> failure -> qualified manual result -> receiving gate/blocker, native privacy and synchronized managed copies; compare delivered guidance to this complete section draft and record material divergence through Review.

#### Four proof gates and acceptance consequences

1. **Updated owner rendered review.** Regenerate/inspect all nine actual instruction views, automatic journey, failure/recovery examples, bounded diagnostics, actual facts/counts/source hashes. Preserve earlier approved preview as historical; obtain new owner review for changed recovery guidance before fixtures. Preparation generation/syntax checks do not close behavioral proof.
2. **Deterministic qualification only after Gate 1.** Existing fixtures protect named failure/manual/source/question/recording/privacy/parser/heading risks below. Preserve both emergency logs, repair baseline dependency only under later authorized gate and map each failed assertion to obsolete expectation, apparatus or potential regression; unresolved product risks block closure. Update existing test guidance/inventory; no blanket deletion or broad rerun without named invalidated assumption. Check generation, distribution/managed parity, directly affected links, strict OpenSpec applicability and Git diff integrity.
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
| Failure after consumed clarification | Same question cannot be consumed or revived, including after later manual success. |
| Session/worktree/source/ancestry changes | Current qualification required; old instructions rejected. |
| Source A delivery then source B submission | Stale-source refusal; only genuinely fresh qualification against B permits recovery. |
| Malformed typed argv rejected before serving | Positive parser-attempt no-serving/no-append proof; earlier automatic/question effects remain outside claim; corrected input still needs permission. |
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

The objective is safe, useful, inexpensive confirmation without routine model retrieval. Guidance-only fallback cannot retire the stale notice; a bounded existing Bash/currentDelivery reconciliation is necessary. Retain native provenance/recording/question safeguards for stale authority, double consumption and uncertain effects; reject automatic retry infrastructure and speculative help redesign. This stays in present confirm-governed-frame and roadmap cli-agent-actions Item 1; no new outcome or roadmap mutation. Revisit architecture only if the smallest qualified checks show existing Pi hooks cannot support fresh manual recovery, native results cannot be distinguished safely, or current-source binding cannot be preserved. A failure count, speculative host concern or repeated notice alone does not justify a new platform.

Current authorized sequence is planning-only Change Update -> Plan Review -> stop before implementation. Completed future authorized delivery returns to originating Change Review. Detailed realization is repository-local here; no chat or Issue retrieval is needed to execute the settled correction. Material host contradictions return only the affected remedy to Review; unaffected safeguards remain settled.


## Human-turn entry and ongoing constraints

This section controls the delivery-frequency correction and supersedes only earlier wording that requires the complete entry packet to stay active throughout internal requests. [Stage 2 source and owner approval](findings.md#human-turn-entry-and-ongoing-constraints--approved-stage-2-correction) preserve external CGF-TURN-01–06 and the owner's clarification. Existing single-frame drafts, typed flags, native safeguards and F927 recovery remain controlling for their separate responsibilities. This is planned behavior, not qualified host delivery.

### Entry, work and control return

1. **Eligible human input.** Qualify current source/session/worktree/native ancestry and prepare the selected Establish or matching Continue instructions once before the first model request. Ordinary workflow approvals are new human turns. The exact one-use Governance-question answer retains its existing exception; steering/new owner input must be qualified, never counted as an assistant-internal tool step.
2. **Governance decision.** The agent interprets the whole human message, applies new restrictions immediately and determines whether to retain or submit mode/frame. No healthy unchanged semantic resubmission or explicit retrieval is required. Clarification and diagnostic inspection remain bounded by the existing procedure.
3. **Authorized work.** After the first successfully observed assistant-model response, the adapter may transition from entry presentation to necessary work context. This transport-stage observation does not certify assessment completion or grant permission. Failed, aborted or untrustworthy initial delivery does not count as a successful transition. Unresolved assessment remains gated and must retain access to the existing clarification, facts and confirmation procedures. Retain access to the applicable determination/result, authentic owner scope and restrictions, shared safeguards and receiving workflow/capability instructions. Tool/model cycles do not initiate another automatic assembly or semantic invocation. Do not assume the model remembers omitted request text.
4. **Control return.** Use the existing qualified footer as the between-turn state report. It normally does not yet exist during in-turn tool cycles, omits Approved scope and grants no permission; do not treat it as complete scope storage or an enforcement mechanism. No footer interception, redesign or automatic authored-message insertion.
5. **Next human input.** Freshly assess that whole input under current sources. Neither prior packet exposure, a footer nor a cached frame exempts ordinary approvals or new restrictions from qualification.

The intended transport includes the automatic entry packet once following the eligible human input, not anew merely because a tool result leads to another model request. Distinguish one semantic assembly, one logical delivery identity, its individual request inclusions and actual provider token processing. Instruction availability is a property of applicable work context, not a requirement to keep every Frame Decision Rule resident. A delivery ID reused across requests must not be described as physical once-only inclusion.

### Necessary work instructions and their owners

| Work | What remains applicable after entry | Canonical sources and carrier evidence |
| --- | --- | --- |
| All modes | Actual owner scope/restrictions/stops, no authority from history or validation, triggered safeguards and control-return requirements | Authentic current conversation; managed AGENTS links workflow-rules; current determination/result; footer only after return |
| GOVERNED | Current target/entry plus actual current workflow, independent admission, permission, proof and handoffs | Receiving skill/triggered standards and workflow records/predecessor handoff, not entry as a progress cursor |
| OPERATE | Sufficient permission for the requested accepted-purpose operation; applicable operating contract and safeguards; a capability-contract change is not ordinary use | governed-routing.md#continue-operate; after-validation-operate.md; project-owned capability instructions and authentic request |
| DIRECT | Informed bounded action approval; no scope expansion/new protected implications without decision; placement/overlap/security/publication/artifact-owner gates | governed-routing.md#continue-direct; after-validation-direct.md; authentic bounded approval and triggered shared standards |
| READ-ONLY | No mutation or operational effects; requested inspection/answer scope | Managed AGENTS, workflow-rules and after-validation-read-only.md; authentic request |

A reference identifies where a rule lives; it does not prove its body survives a provider request or compaction. Use the existing request/conversation/result path and normal triggered reading to keep needed instructions available. Do not duplicate mode definitions, permission prose or full routing tables in an adapter-maintained supplement. Missing or contradictory work context pauses affected effects and requires bounded reconstruction/current qualification through existing sources, not an invented grant or routine blind re-injection.

### Transport and retirement proof boundary

Current index.ts prepares currentDelivery in before_agent_start and appends it whenever context fires. Valid submitted determinations already clear it before append; uncertainty in recording does not undo a valid current determination. Healthy unchanged continuation has no such submission. Existing tests encode retirement but have obsolete setup and were not run for this correction.

Preserve native source/session/worktree/ancestry correlation and applicable delivered-source-to-submission checks independently of body residency. Omitting an entry body must not stop checking a changed source, erase required receipt evidence, silently rebind A to B, revive a question or serve stale mode guidance. Keep bounded existing transport/native evidence, not semantic prepared state or a new memory store. Manual recovery retires obsolete failure guidance only on positively qualified successful delivered results under the existing F927 contract.

Before changing request projection, qualify the smallest supported route with existing non-model SDK fixtures after owner Gate 1 review. Inspect at least two outgoing requests separated by a tool result: current production behavior, then the bounded omission case. Observe instruction roles/body identities, one assembly/logical identity, actual inclusion counts/bytes, retained owner/result/shared/capability context, no accumulation or authored chat, and source/retirement checks. A successful first request alone is insufficient. Omission that leaves required constraints unavailable is not acceptable.

Do not select persistent custom-message chat, a replacement system prompt, undocumented agent state, provider-specific request rewriting, a context controller or new store to satisfy a count. The supported existing hook/result/conversation seam is the only prospective implementation area. No mandatory semantic-completion signal or non-semantic acknowledgement is required for unchanged continuation. Use supported lifecycle observation of the first successfully observed assistant response solely to select presentation stage, never to infer model judgment. If no supported signal/carrier safely completes the intended behavior, return the exact limitation and minimal alternative to Plan Review/owner before claiming delivery or adopting repeated full projection. This plan settles responsibilities and proof, not that unobserved host fact.

### Prospective affected and preserved surfaces

- **index.ts:** primary seam for per-human-turn preparation, entry projection/retirement, source checks independent of projection, and already-planned manual recovery. Preserve native identity/private receipt handling and valid-determination retirement. No semantic intent classifier in hooks.
- **confirmation.mjs / working-session.mjs:** prefer unchanged; retain relevant source/receipt/question evidence, ancestry, uncertain reuse and no resurrection. Change only a demonstrated affected seam through the retained review boundary.
- **command.mjs / action.mjs / contracts:** preserve nine-action finite routing, typed flags, shared serving/current validation, effect/recording truthfulness and no semantic preparation. No new retry action or syntax.
- **AGENTS/template:** preserve synchronized thin trigger and always-applicable rules; alter only a genuinely contradicted turn/recovery statement. Do not move scope into the footer or remove canonical safeguards.
- **Existing runtime/Pi/getting-started/testing guides and generator:** explain entry-versus-work lifetime and generate accurate multi-request journey previews; maintain one reusable explanation in runtime guide, local triggers and links elsewhere. Never hand-edit generated or historical captures.
- **Existing runtime/native SDK tests:** migrate only affected obsolete setup; protect the actual temporal/source/authority contract with existing apparatus. No new provider instrumentation or test platform.

### Documentation Plan supplement and section draft

Runtime guide owns the reusable delivery-lifetime explanation for agents/maintainers; Pi guide owns hook/native implementation details. Managed copies keep only the human-turn trigger, shared-rules link and qualified recovery. Owner journey shows entry assessment -> applicable work -> footer, including internal tool cycles honestly. Testing guidance records affected request/context/retirement risks and retained gate order. Task 65.7 owns guides; 67.2 the generator; 65.6 adapter retirement/source preservation; 65.8/67.4 proof. Their exact section-replacement draft for the runtime guide is:

> Governance entry instructions are supplied for each eligible human input so the agent can assess mode, frame, restrictions and routing. Internal tool/model cycles do not independently trigger another automatic semantic preparation. Following a successfully observed initial assistant response, entry-only presentation may transition without certifying assessment completion; current owner scope, restrictions, the determination/result and applicable shared, workflow or capability safeguards must still be available.
>
> The footer reports qualified state when control returns. It neither stores complete permission nor replaces in-turn instructions. OPERATE follows the accepted operation contract and sufficient owner permission; DIRECT stays within informed bounded approval and triggered safeguards; READ-ONLY allows no mutation or operational effects. GOVERNED follows its admitted current workflow, not the recorded entry as a progress cursor.
>
> One assembly or delivery ID does not prove one provider-request inclusion. Report assembly, native receipt, request inclusion and token usage separately. If supported transport cannot safely omit later entry projections, record the limitation and obtain the applicable decision rather than claim once-only delivery. Missing, changed-source or uncertain context pauses affected work; use existing bounded fresh qualification, never stale authority, blind replay or a consumed question.

Mechanical guide/link/heading adaptation is permitted without changing these constraints. Compare delivered explanation to this draft, reconcile directly contradicted consumers and return material divergences to Review. No new always-on instruction body is prescribed by the static audit.

### Minimum host checks, evidence and stop conditions

Keep the four-gate order. Gate 1 re-presents only changed instruction/lifetime/journey meaning with source-bound actual renders and counts, retaining prior approved previews under original sources. Gate 2 then uses the existing SDK route, non-network stream substitute and affected fixtures; record checkpoint, actual pinned host versions, event order and exact conclusion:

- One eligible prompt plus internal tool/model cycles: one automatic assembly/logical identity; request inclusion count separately observed. A second ordinary approval qualifies a fresh turn.
- After valid determination, including append uncertainty: no obsolete entry guidance; result/current constraints remain available without invented reusable history.
- Unchanged entry assessment with later body omitted: inspect current result/owner/shared/mode/capability context. Missing constraints or an unreliable transport-stage observation blocks the omission realization; do not solve it with semantic resubmission or an acknowledgement protocol.
- In-turn source A-to-B, changed native identity and failure/manual success: no stale rebind, receipt erasure, failure sentinel replay or revived question. Retained source/diagnostic safeguards apply even without a projected entry body.
- Existing compaction/resume path: needed constraints reconstructable from authentic sources; otherwise affected work stops/freshly qualifies. Do not promote a new memory facility or claim cross-session authority.
- Exact Governance answer versus ordinary workflow approval and interrupted processing: only the current native one-use exception skips entry delivery; preserve marker/footer compatibility and no resurrection.

Reuse source inspection and existing tests for unchanged owners; these checks are affected transport proof, not a new cognitive Stage 1. Gate 3 remains separately authorized live correctness covering applicable four-mode continuation and actual host privacy; deterministic context presence does not prove model compliance. Gate 4, if separately authorized later, measures whole-task outcomes, attempts/tools, assembly/receipt/inclusion counts/bytes, cached/uncached input, output/native totals, actual or consistently estimated cost, elapsed time and failure/clarification/recovery overhead. No measurement subsystem or new run is authorized now.

AE1 carries assembly/inclusion distinction; AE3 carries retained work/source/question/privacy/retirement safeguards; AE4 guide/generated-view fidelity; AE2 independent target evidence remains unchanged. AE5, CGF-COMP-FOOTER-01, HA1–HA3, cost/default, acceptance/completion/archive stay open. Keep all 29 failure migration responsibilities and prior failed baseline limitations. No task checkbox is closed by this planning correction.

Minimum sufficiency: existing hooks/results/conversation plus canonical owners are the baseline. Full packet repetition preserves entry text but over-retains the decision path; suppression without required work context or footer-only continuation is incomplete. Retain native source/receipt/question checks for concrete stale-authority/privacy/consumption risks and narrow existing fixtures for their changed assumptions. No roadmap Item 1 outcome, sequence, dependency or status effect; no production mutation or host observation is part of this planning run. Authorized route is Update -> Plan Review -> stop before implementation/tests; unresolved host realization returns only the affected transport decision.


### Approved external entry-to-work realization

Owner approval of the manual external packet at checkpoint dfb3fd2a accepts CGF-HT-S1-01/02, conditionally accepts 03, retains 04 and preserves 05. This subsection supersedes earlier completion-signal wording, not semantic assessment, native validation or permission safeguards.

Within registerActionBash/currentDelivery, retain one automatic assembly per eligible human input. Use supported lifecycle events and bounded ephemeral per-run transport data to observe initial request delivery and the first successful assistant-model response. Switch presentation only on trustworthy observations, never on context-hook invocation alone or a first tool call. No semantic CLI call, acknowledgement flag, new working state or persistent store accompanies the switch. Valid submitted determinations retain immediate retirement independently of later recording uncertainty.

Subsequent requests need only necessary current mode/frame or explicitly unresolved status, authentic restrictions, authority limits and applicable shared/workflow/capability instructions. Use existing native results, conversation, tool results and canonical owners. Omit an additional work-context projection when ordinary supported context already carries everything needed; otherwise retain only demonstrated necessary context, not a second ruleset. Diagnostic or clarification first responses do not unlock dependent effects; necessary existing instructions must remain obtainable. Source/session/worktree/ancestry checks and receipts survive presentation retirement. Preserve F927 manual-result reconciliation and consumed-question finality.

Pi custom-to-provider user-role conversion is advisory source evidence for repeated-input concern, not measured behavioral harm. Pinned upstream sources are pi v0.84.4 coding-agent src/core/extensions/{types,runner}.ts and src/core/{agent-session,messages}.ts. No host execution occurred. Qualify event sequencing, actual first/second request constraints, abort/error handling and privacy only through existing apparatus after Gate 1. Inspect whether Paseo supports mid-run steering/follow-up human input; if supported, qualify new restrictions before affected work using existing input/context correlation; otherwise document the limit. No generalized input framework or intent classifier.

Focused scenarios: initial response then multiple internal cycles; diagnostic first response with unresolved assessment; aborted/errored initial request; unchanged continuation without submission/acknowledgement; changed validated determination; supported mid-run human input; source/delivery uncertainty; compaction/resume; exact one-use answer and ordinary approval; failure/manual success. Gate 2 observes transport/context, not cognition or provider compliance. Failed checks reopen only the affected carrier/observation/input boundary. Gate 3 live correctness and Gate 4 whole-task comparison remain separately authorized; preserve all 29 assertion migration responsibilities and AE/HA limits.

Runtime-guide replacement draft: Governance confirmation follows human input, not tool execution. Each eligible human request receives applicable Establish or Continue instructions. The agent assesses current mode/frame, new restrictions and approvals once; unchanged continuation needs no submission or acknowledgement. Internal requests do not initiate another assessment. Following initial delivery and a successfully observed assistant response, provide only context necessary for safe authorized work; the observation proves neither completed assessment nor permission. Unresolved assessment follows existing clarification/evidence/confirmation before dependent effects. At control return the footer reports qualified state, never complete scope or in-turn permission. Fresh human input is assessed independently except the exact native one-use answer. Preparations, receipts, request inclusion and token usage are distinct. Missing or stale necessary context stops affected work; no history/cache authority.

Minimum sufficiency: repeated full entry prompts over-retain assessment instructions; immediate first-context omission lacks delivery/context proof; acknowledgement adds unsupported protocol burden; persistent chat, replacement system prompt and provider rewrite remain rejected. The preferred first-response presentation transition retains concrete work-context qualification, source/native protection and failure stops. No roadmap or independent outcome is added.


#### Supported delivered-input recognition — approved steering correction

Qualify new human input at the existing request-context boundary, using finalized
native user entries. Keep ordinary preparation and do not reassess internal tool
cycles. This resolves only the supported-input seam; source feasibility does not
establish actual installed-host behavior.

Source: owner-supplied manual External Governed Work Packet, findings
CGF-REPAIR-STEER-S1-01–06, inspected checkpoint
d89ea0bfaa864009cbf799291f587aa15c926682. [Stage 2 dispositions and approval](findings.md#supported-delivered-input--approved-stage-2-correction)
retain the accepted realization and local qualification boundary.

**Delivered, not queued.** Ordinary idle prompts retain before_agent_start
preparation. Pi 0.84.4 direct steer()/followUp() queue user messages without input
or before_agent_start; Paseo 0.8.0's Pi steerActiveTurn uses direct steer(). The
agent loop later emits user message_start/message_end before the next request.
Pi dispatches message_end extensions, permits same-role replacement, notifies
listeners and then appends the finalized message to SessionManager. At the
subsequent context hook, use finalized native branch evidence and relevant outgoing
messages as the qualification boundary. This establishes a delivered occurrence,
not provider acceptance, authentic approval, semantic applicability or permission.
An input event, queue acknowledgement, Paseo echo, turn_start, first tool call or
an individual early message_end handler is not sufficient.

**Bounded implementation sequence.** Keep recognition within the current Pi
extension, existing shared serving/native evidence and ephemeral transport data:

1. On ordinary before_agent_start, prepare the selected current Establish/Continue
   once. At first context, associate that pending preparation with the finalized
   native user occurrence and active ancestry; do not assemble it again. Do not
   bind merely by visible text or assume an unfinalized prompt is authoritative.
2. Before any null-currentDelivery return, inspect for previously unqualified
   delivered native user entries. Use native entry IDs and ordered ancestry as
   occurrence identity. If none arrived, preserve applicable work context and
   source checks without initiating another automatic assembly/semantic invocation.
3. For new delivered steering/follow-up, qualify current session/worktree/source/
   ancestry and use the existing automatic selection/serving path once for the
   delivered input boundary. Reset its entry presentation, even when an earlier
   valid determination already retired currentDelivery. The agent interprets the
   whole input; the adapter never selects intent, mode, target, entry or approval.
4. Distinct native entries with identical text remain distinct inputs. An ordered
   batch may share one presentation only when every input identity, message,
   restriction and decision remains represented. Record the covered occurrences
   separately from assembly and physical inclusion; never silently treat the
   latest message as superseding the rest or use a batch to drop assessment.
5. Distinguish new input awaiting its first preparation/projection from an
   attempted prior delivery lacking required positive evidence. The former needs
   current assessment and is not itself a failed projection. The latter retains
   missingProjection/historyUncertain, receipt and source refusal. Narrow the
   exact predicate using occurrence/attempt evidence; never disable guards globally.
6. Preserve valid-determination retirement independently of recording uncertainty,
   qualified F927 manual-success reconciliation and consumed-question finality.
   Recognition must remain possible after retirement; retained failure events or
   uncertain persistence cannot be relabelled successful delivery.

Bound occurrence/attempt bookkeeping to the present run and qualified branch;
no persistent input store or generalized controller. On reload/resume/tree/fork
or compaction, qualify existing native ancestry/history instead of replaying old
user entries as new. Missing or ambiguous reconstruction stops affected work or
uses existing fresh qualification, never marks old input as approved. The exact
supported visibility/correlation is a Gate 2 dependency, not an assumed host fact.

**Question and response integrity.** For a post-persistence queued answer,
pendingQuestion's ordinary pre-input latest-message assumption is insufficient.
Qualify the question against the exact delivered user's predecessor ancestry,
and independently retain full-current-branch consumption/failure/supersession
checks. Require the eligible immediately following native answer, completed
terminal marker, matching source/session, one visible consumption and no
resurrection. Multiple messages or normal workflow approvals cannot manufacture
an exception. Prefer existing confirmation.mjs; adapt only a demonstrated seam.

Qualify the finalized native assistant response at the next applicable context
boundary before entry-body omission. An earlier message_end snapshot alone is
not final persistence. Failed/aborted/untrustworthy responses do not transition;
diagnostic responses grant no permission. New delivered human input starts its
own assessment lifecycle before applying an older entry-to-work transition.
Ordinary supported conversation/results and canonical owners must carry needed
work instructions; retain only demonstrated necessary supplement, not another
ruleset. Missing constraints stop effects.

**Native safeguards and effects.** Apply current source/session/worktree/ancestry
qualification to each path and subsequent submission. Do not rebind delivered
source A to changed B or weaken osgk-context-binding-changed. The specific retained
failure's cause remains unverified. Keep existing invocation/private projection
receipts, bounds, exact correlation and providerAcceptance:not-observed/durability:
unknown distinctions. First test whether existing ancestry/transport evidence is
sufficient; extend an existing receipt field only after a qualified fixture proves
concrete insufficiency, returning material contract changes to Review. No new store,
semantic preparation, action, mode, result format or provider manipulation.

**Queue and support limits.** Steering is processed after current applicable
assistant tool work. Queue admission does not prove that an in-flight effect was
prevented or create immediate revocation enforcement. Once delivered, new stops
and restrictions govern subsequent affected reliance. Keep existing interruption,
clear_queue-before-abort and pending-permission safeguards separate; never replay
an ambiguously accepted steer through a second prompt/interrupt-and-replace path.
Paseo steering is the inspected use case. Direct native Pi followUp is supported
by source, but its exposure in Paseo's user-facing surface remains unqualified.
Recognize whichever trusted native input path actually delivers a user message;
do not advertise unobserved follow-up availability.

**Affected and preserved implementation owners.** index.ts is primary: initial
preparation binding, delivered-ID recognition before null return, narrow attempt
classification, entry/work lifecycle and safe manual recovery. confirmation.mjs
may need exact predecessor-answer qualification; working-session.mjs changes only
for a demonstrated retention/correlation gap. Prefer unchanged session.mjs,
command.mjs, action.mjs, schemas and managed AGENTS/template. Source/native
qualification, finite routes, typed CLI and all unrelated target checks remain.
Tasks 65.6/65.8/67.3/67.4 consume this full realization; 65.7/67.2 own directly
affected guide/journey delivery. 66.4 stays unchanged.

**Documentation Plan supplement and runtime-guide draft.** The existing runtime
guide owns the reusable explanation below; Pi guide owns event/native timing;
testing guidance owns named risks/limits; generator derives truthful current
journey from canonical source. The generated stable-rules correction below is the sole exception for a generated kernel body; no historical rewrite.

> Human input during an active Pi run
>
> Governance confirmation follows human input, not internal tool execution.
> An ordinary new request is prepared through before_agent_start. Steering and
> follow-up may instead be queued during a run and later delivered into the active
> conversation before a subsequent request. Queue admission is not delivery.
> The integration qualifies new input against finalized native user-message
> ancestry at the request-context boundary. Each delivered eligible input receives
> applicable assessment; ordinary assistant/tool continuations are not new inputs.
>
> The agent decides whether current mode/frame remains applicable. Unchanged state
> needs no semantic resubmission or acknowledgement; changed/uncertain state follows
> existing approval, confirmation, evidence and clarification procedures. New input
> remains recognizable after prior delivery retirement. Native identity, source,
> recording uncertainty, receipts and one-use question safeguards remain applicable.
>
> A queue acknowledgement, native ID, successful response or footer grants no
> permission. Later queued steering does not retrospectively control tools already
> in flight. Once delivered, its restrictions apply before subsequent affected work;
> existing interrupt/queue/permission controls remain separate. Direct Pi follow-up
> support does not establish availability through every Paseo-facing interface.
>
> Internal cycles without delivered human input do not restart assessment. Missing
> required context pauses dependent effects. Failed/uncertain automatic delivery
> permits only qualified bounded diagnosis/manual recovery: no blind replay,
> fallback mode or consumed-question reuse.

Mechanical links/headings may adapt; preserve all permission, delivery, timing,
source and support limitations. Generated journey distinguishes ordinary entry,
internal cycles, delivered steering/qualified follow-up and failure/manual recovery,
with source-preview versus actual observation labels and covered input identities
versus invocation/receipt/request counts. Re-present material changes at Gate 1.

**Host dependencies and cheapest later checks.** Use existing non-network SDK/
native fixtures only after changed-render owner review; this approval runs none:

- One accepted Paseo steer: observe absence/presence of before_agent_start and
  finalized native user entry before context. Contradiction reopens trigger/boundary.
- Existing message-replacement fixture: outgoing/native final text and identity,
  not an early snapshot. Missing identity reopens correlation only.
- One prompt with several tool/model cycles: no new assembly without new native
  input; keep constraints/source checks. Contradiction reopens occurrence coverage.
- Duplicate text and an ordered queued batch: distinct IDs/all restrictions remain;
  count covered occurrences and presentation separately. No newest-only heuristic.
- Valid determination then steer: recognition runs despite null currentDelivery.
- New awaiting input versus actually lost prior receipt: first gets assessment,
  second conservative failure/uncertainty. No global missingProjection bypass.
- Exact queued Governance answer: predecessor and full-branch checks allow only
  one immediately following consumption; normal approval/multiple inputs do not.
- clear_queue/abort before delivery: no phantom assessment, ambiguous fate not retried.
- Source A-to-B during queue/delivery: reject stale reliance; retain source guard.
- Final assistant message/native append/next context: reliable transition, no
  failed/aborted-response transition or permission claim.
- Inspect actual Paseo follow-up capability: qualify only exposed paths; native
  support alone cannot close user-facing availability.
- Existing compaction/reopen branch fixture: no old-occurrence replay or stale
  authority; missing necessary constraints stop or freshly qualify affected work.

For each check freeze source/conditions and distinguish source feasibility,
fixture observation, actual host behavior and model judgment. Reopen only the
contradicted dependent seam; no full repeated cognitive review or new apparatus.
Existing append-before/after, manual-success/failure/loss, receipt/privacy/ancestry
and all 29 failed-assertion migration duties remain.

**Evidence and minimum sufficiency.** AE1 covers delivered occurrences/assembly/
request inclusion; AE3 source/native/question/receipt/retirement; AE4 affected
source/docs/generated fidelity. AE2 current target evidence is unchanged. AE5,
CGF-COMP-FOOTER-01, HA1–HA3, cost/default, acceptance/completion/archive remain open.
Gate 1 changed renders -> Gate 2 focused fixtures -> separately authorized Gate 3
live correctness/full trace review -> independently authorized Gate 4 comparison.

Baseline is current hooks/native SessionManager/shared serving. before_agent_start
or input alone misses direct queues; queue echoes and early message events are
premature. Finalized context/ancestry closes that specific gap without a controller,
store, acknowledgement, replacement system prompt or provider rewrite. Bounds and
source/question evidence remain necessary for real stale-authority/privacy risks.
This stays in cli-agent-actions Active Item 1 with no roadmap/dependency/status
change. Approved sequence is planning correction -> Plan Review -> stop before
implementation. Injection remains suspended; this subsection grants no activation.


## Generated stable-rules kernel

### Practical result and preserved boundary

Generate the complete stable `frame-decision-rules` section into the managed
AGENTS.md entry, including Working mode, GOVERNED frame and Submission. Maintain
that section only in `.openspec-kit/standards/governed-routing.md`, with its existing
anchors and decision meaning. The managed copy is generated, never independently
edited. This section supersedes earlier thin-entry-only/no-new-kernel instructions
and physical rule-body inclusion requirements; older procedure drafts and action
include declarations still define complete **self-contained** serving.

This trial stays within cli-agent-actions Item 1. It does not change mode/target/
entry/provenance semantics, switch approval, DIRECT choice, receiving admission,
per-human-input assessment or Task 66's typed CLI. Current determination, authentic
authority/scope/restrictions, facts and human-input correlation never move into
AGENTS.md. Establish and Continue procedures remain conditional/dynamic; the four
selected mode fragments and immediate post-validation instructions retain their
separate owners. Existing shared workflow/footer/intake/recovery obligations stay
with their current owners and remain discoverable. No whole-procedure move.

### Generate once; omit only with current loaded evidence

1. Use the existing managed-entry generation/distribution path to compose its
   maintained entry text with the canonical Frame Decision Rules section. Preserve
   root project introduction/publication policy and managed boundaries. Retain
   canonical headings/anchors; adapt only links and heading placement needed for
   the root location (standard-relative `../../.agents` becomes root `.agents`).
   Keep one generator transformation and deterministic parity checks, not an
   independently edited expanded template or a second configuration framework.
2. At the existing qualified Pi native context boundary, establish which generated
   rule body was actually supplied in the host's project context, tied to current
   session/worktree and applicable context ancestry. Compare that actual loaded
   body/version with both canonical rules and their generated form. Reuse existing
   context/source/native facilities and bounds. Finding AGENTS on disk, hashing it, observing a prior load/cache hit or asking
   the model does not establish which rules are in the current request.
   Host-source/API inspection may establish a candidate seam, not live reliability.
3. Only with matching qualified loaded rules may the automatic projection omit
   the duplicate `frame-decision-rules` body. Preserve the selected procedure,
   current determination or explicit unresolved status, current declared facts,
   matching mode consequences and authentic restrictions. Use existing shared
   serving/rendering; the adapter has no semantic policy copy. Keep manual and
   unqualified serving self-contained, without a new CLI action or opt-out flag.
4. On missing/unqualified loaded context, do not omit the rule body. On loaded
   A/current canonical or generated B mismatch, preserve stale-source refusal or
   require an explicitly qualified reload/reconstruction before relying on B.
   Do not silently describe disk B as visible. Self-contained fresh delivery is
   permitted only when the existing source/native/recovery contract qualifies it;
   do not use fallback to bypass a known stale-source contradiction. Retain loaded
   evidence independently of entry-body retirement and compaction; if it becomes
   uncertain, omission is unavailable and affected reliance stops/requalifies.
5. Recognize new human/steering occurrences through the delivered-input realization.
   Kernel presence neither skips assessment nor supplies approval or a state.
   Preserve finalized native response/result checks, source checks after retirement,
   exact one-use consumption and failure/manual-success reconciliation. Use
   canonical source-owned continuing-work text and the existing renderer where a
   supplement is necessary; no semantic context-sufficiency engine. Remove only
   mechanically demonstrated duplication and keep conservative necessary context.

If the pinned host cannot positively expose the actually loaded body within the
existing bounded context/native facilities, stop the omission candidate and return
that specific seam to Plan Review/owner. Do not invent stored load receipts,
model-copied hashes, semantic prepared state, mandatory per-turn reads/reloads,
provider interception, telemetry controller or persistent source-version service.
Kernel loading and native source integrity are evidence of availability/currentness,
never evidence of understanding, provider caching, permission or acceptance.

### Five affected cases and completion evidence

| Case | Required result using existing focused infrastructure |
| --- | --- |
| Matching actual loaded kernel | Complete effective instructions equal canonical meaning; exactly one stable body, shorter dynamic entry, same facts/procedure/matching fragment and independent qualification. |
| Absent or unqualified kernel | Self-contained current confirmation; no assumed loading or new healthy-path read tax. |
| Loaded A / canonical or generated B | Stale-source refusal or explicitly qualified reload/reconstruction; no silent rebind, including after body retirement or compaction. |
| New human or delivered steering | New assessment opportunity remains; no duplicate stable body when matching loading is qualified; distinct native input identities and restrictions survive. |
| Unresolved assessment / manual recovery | Complete instructions obtainable under existing current-source/native/result checks; no effects while unresolved, no revived question, no automatic replay or stale failure guidance after qualified manual success. |

Parity is over **loaded kernel plus dynamic delivery**, not shortened output alone
versus full CLI output. On manual/unqualified paths parity uses complete serving;
truthful transport metadata differences stay separately enumerated. Existing
49/49 runtime and 12/12 support results and 29-row migration records remain
source-scoped predecessor evidence, not proof of this relocation. Reuse unchanged
routing/target/CLI safeguards; repeat only affected loaded-source/composition and
consumer assumptions. No task checkbox closes through this planning correction.

Gate 1 presents canonical source, actual generated managed block, nine selected
views and their effective automatic/manual instruction composition, source hashes,
root-relative links/anchors, entry/work lifetime and honest counts. Preview
composition is not actual host loading. Gate 2 starts only after explicit owner
rendered review and sufficient execution authority, using existing SDK/native
fixtures for the five cases and named stale-policy/replay/question risks. The
smallest actual loaded-context observation starts at normal project-context entry;
it needs separate host authority and cannot be replaced by a fabricated receipt.
Gate 3 live correctness and Gate 4 controlled comparison remain separately
approved. No model/provider/fixture workload runs during this plan update.

### Burden, alternatives and stop conditions

OBJECTIVE: safe owner-manageable confirmation with less duplicate dynamic policy.
BASELINE: current self-contained serving is the simplest complete safe alternative.
CHALLENGE: moving stable rules can simplify entry text but adds always-loaded text
on internal requests and needs qualified loaded/source correlation. Copying without
that correlation risks missing/stale policy; moving all conditional procedures
would retain unrelated work on every request. RECONCILE: one generated stable body,
small dynamic procedures/current facts and self-contained fallback. Retain loaded
correlation only to protect the specific omission risk; no new general subsystem.

First count all static and dynamic text in each request, not just injected bytes.
For the retained fourteen-request/six-entry journey, moving size R from 6R to 14R
adds 8R raw exposure before any cache behavior. Approximately 5.1 KB implies about
41 KB, roughly 10,000 chars/4 proxy tokens, not measured tokens or predicted changed
behavior. Distinguish total input, uncached input, elapsed time and native cost
estimates; billing/subscription limits and provider cache cause remain unknown.
Adoption needs truthful safety/usability and burden evidence, not “AGENTS is cached”.
No cache warmup/retry/session rotation, weakened freshness or required-reading cuts.
A later run is justified only if its possible results can change adoption and its
control obligations are mapped before dispatch under separate authority.

Completion requires generated/canonical ownership parity, supported actual loaded
binding or an explicit unresolved candidate stop, safe fallback/stale-source cases,
full effective-instruction proof, updated directly affected guides/generated views
and owner-facing exposure accounting. A supported fallback is not successful
omission; fewer injected characters are not savings. Ordinary authorized rollback
restores predecessor source through preserved lineage; historical captures and
native uncertainty remain intact. Main injection stays suspended until separately
qualified activation. HA/default/performance/completion gates remain open.

### Documentation Plan supplement and task map

| Reader/consumer | Treatment and proof |
| --- | --- |
| Agent entering ordinary work | Managed AGENTS/root and existing template/generation path contain generated stable rules plus entry/recovery/shared safeguards; preserve project introduction/policy. Canonical/generated root links and managed parity checked. |
| Maintainer editing policy | governed-routing.md remains sole maintained rule owner; runtime guide explains editing canonical source and regenerating, not editing generated AGENTS policy. Existing install/distribution consumers receive generated result. |
| Runtime/Pi guide reader | Runtime guide owns loaded-plus-dynamic composition, missing/stale fallback and actual entry/work lifetime; Pi guide states host evidence seam and limitations without a duplicated policy body. |
| Owner inspecting journey | Existing generator/view shows effective automatic and self-contained manual/unqualified instructions, source-preview versus actual-load distinction, per-request exposure/counts and current/unresolved state outside static rules. |
| Test maintainer/reviewer | Existing testing guide/inventory explains affected loaded-source and composition risks; narrow existing fixtures, unchanged-proof reuse and all prior migration/safety responsibilities remain. |

Tasks 65.1/65.7 and 67.1 own canonical/generated placement and consumers;
65.2–65.4 dynamic delivery composition; 65.6 actual loaded/source/native correlation
and retirement; 65.8/67.4 effective parity/five-case proof; 67.2 journey fidelity.
Task 66 stays unchanged. This is the controlling section replacement for earlier
thin-managed-entry placement, not a second independent rule draft. The accepted
canonical Frame Decision Rules draft above remains the full generated body.
Only mechanical link/heading adaptation is allowed; semantic divergence returns
to Review. Planning-only Update -> Plan Review -> stop before Execute.


## Stable working-state obligations and minimal actions

### Result, boundary and canonical ownership

Generate stable post-establishment and continuing-mode obligations into managed
AGENTS alongside Frame Decision Rules. Maintain both only in governed-routing.md.
The agent applies only the subsection for its actually established/validated mode;
loading all four subsections establishes neither that mode nor permission. Keep
initial/new GOVERNED entry admission conditional, and resume actual workflow
progress for continuing work. This section supersedes the generated-kernel section's
restriction that all mode consequences and immediate post-validation policy stay
dynamic. It does not move human-input assessment, transition approval/clarification,
on-demand facts, current state/authority, mutable facts or conditional recovery into
the kernel. Native compatibility/current target/source validation and receiving
workflow gates remain independent.

Preserve nine finite action IDs/routes. Do not interpret “simplify actions” as
permission to collapse/remove selectors, invent a conditional renderer or change
CLI/results/contracts. Retain current typed submission and honest validation versus
recording. Static placement is a trial, not proven supported loading or savings.

### Complete canonical obligation draft

Replace the four maintained Continue mode bodies by this single section, merging
the stable existing post-validation policy without independently maintained copies.
Preserve existing continue-* anchors, and introduce a common-only subsection so
self-contained fallback can select common plus exactly one mode. Generate the
whole parent section into managed AGENTS with existing root-link adaptation.

```markdown
## Working-state obligations

### Working-state obligations common

Apply these obligations only for the current established or successfully validated
working mode. Their presence does not establish a state, complete assessment or
supply permission. Follow the owner's current stops, restrictions and limits.

Apply only the matching mode subsection. A mode or validated frame describes the
work; it does not authorize effects. Preserve applicable shared workflow rules,
authentic owner scope and the receiving workflow or capability's own safeguards.

### Continue GOVERNED

For initial work or a genuinely new target or authorized entry, read the selected
entry skill and follow its independent admission checks.

For the same continuing governed work, resume the actual current workflow rather
than restarting authorizedEntry. The recorded entry is not workflow progress.

If the current workflow position is unclear, use workflow records, predecessor
results and current owner direction. Stop affected work if it cannot be resolved
safely. The receiving workflow owns scope, permission, readiness, placement,
evidence, checkpoint, handoff and stopping requirements.

### Continue OPERATE

The OPERATE determination does not itself authorize an operation. Ensure the
requested accepted-purpose operation and its scope have sufficient owner direction
or approval, then follow applicable operational procedures and safeguards.

If the request changes capability behavior, its contract or protected project
meaning, modify the working state before acting.

### Continue DIRECT

The DIRECT determination does not authorize arbitrary project-changing work.
Ensure the requested scope remains covered by the owner's informed bounded DIRECT
approval. New protected implications require a new informed owner decision.

Preserve applicable placement, overlap, security, publication and artifact-owner
safeguards.

### Continue READ-ONLY

Continue the standalone answer or inspection without mutation or operational
effects. If the request instead belongs to GOVERNED, OPERATE or DIRECT work,
modify the working state before acting.
```

The common subsection contains the complete no-state/no-assessment/no-permission
boundary. Fallback includes that exact common subsection and its selected mode,
not the whole all-mode parent. Changes to obligation meaning return to Review,
not editorial guessing.

### Dynamic action shape and full fallback

Establish and the shared Continue procedure still perform current-input assessment,
clear DIRECT/switch approvals, exact one-use clarification, pure evidence lookup,
submission and dependent-work stops. Reduce only repeated stable policy already
present in the qualified loaded kernel. They still report state or unresolved
status and current declared facts. Each Continue selects common plus its matching
mode obligations; the other three mode bodies remain absent from dynamic serving.
The exact native unfinished-question exception remains unchanged.

The four post-validation selectors retain their existing identities. Their reduced
procedure drafts are the following, with MODE replaced by that selector's fixed
mode label, not a runtime templating framework:

```markdown
# After validation — MODE

Proceed under the successfully validated MODE state shown in Command result.
Apply the matching Working-state obligations, including current owner limits and
independent receiving admission. Validation does not establish native persistence
or authorize effects.
```

These drafts are not the full manual fallback. Declarations/shared serving must
make common and exactly the matching mode obligations available once in effective
instructions: qualified matching loaded kernel plus this short dynamic prompt, or
self-contained serving including canonical common/matching bodies. No Frame
Decision Rules reassessment is added to post-validation merely to provide fallback.
Do not remove existing permission/admission/read-only safeguards on unqualified
hosts. No semantic policy is copied into the adapter or hard-coded in a renderer.

### Loading, recovery and proof

Extend existing actual-loaded qualification to **both** generated policy sections,
including common and every conditional mode branch. Frame Decision Rules matching
alone cannot permit omission of working-state obligations. Actual session/worktree/
context evidence must match canonical and generated content; disk hashes and a
preview do not qualify it. Missing/partial/unqualified kernel keeps complete
self-contained required instructions. Known loaded-A/source-B drift refuses or
requires explicitly qualified reconstruction, including after retirement/compaction.
No new load receipt/store/controller, provider rewrite or mandatory per-turn read.
Unsupported seam returns the exact limitation before omission, not a silent redesign.
Existing source/native/question/manual-success/target protections remain intact.

Gate 1 presents both generated sections, all nine full fallback and intended
qualified-minimal views, full effective composition, current/unresolved state and
entry/work/new-input lifetime. Show conditional GOVERNED initial-versus-continuing
behavior and each mode's actual permission boundary. Preview is not actual loading.
After explicit owner rendered review and execution authority, existing Gate 2
fixtures cover matching full kernel, absent/partial kernel, loaded-A/source-B drift,
new human/steering input and unresolved/manual recovery. Add affected initial/new
entry versus continuing GOVERNED, insufficient OPERATE scope, DIRECT new protected
implications and READ-ONLY no-effects checks within existing apparatus. Preserve
all 29 migration obligations; do not reopen unchanged native/target/CLI proof.
Actual host observation, live/model correctness, activation and A/B remain separate
authority/readiness gates. No task closes on this planning correction.

Account for all static and dynamic text in every request, including four conditional
branches exposed statically, internal cycles, fallback duplication and recovery.
Recompute R as Frame Decision Rules plus working-state obligations. The previous
5,075-character body and 6R→14R illustration are predecessor facts, not the new
body size or a savings forecast. Report characters/bytes separately from tokenizer,
cache, latency and cost; an action-text reduction is not total-request improvement.

### Documentation Plan supplement and execution index

Canonical governed-routing owns obligation meaning and source anchors. Existing
managed generator/template/root are generated synchronized consumers; preserve
project introduction/publication policy and entry/footer/recovery duties. Existing
runtime guide owns full effective composition, editing/regeneration, missing/stale
fallback and exposure limits. Pi guide states only its supported loading seam and
local limits. Getting-started keeps practical orientation and points to runtime;
current owner/journey generator shows minimal versus self-contained views and
validation versus recording. Existing testing guide/inventory adds changed
composition/current-source/mode-boundary triggers, not a new proof platform.

Apply this exact section to 65.1/65.7 and 67.1 (canonical/generated placement),
65.2/65.3 (assessment with common/matching effective obligations), 65.4 (minimal
post-validation plus complete fallback), 65.6 (both-section actual loaded binding),
65.8/67.4 (full effective proof and preserved migration), and 67.2 (views/exposure).
Task 66's parser/interface and checked historical tasks remain unchanged.
Rollback preserves 25aded59 and earlier lineage; do not erase prior evidence.
This planning approval stops after returning Plan Review, before implementing the
expanded placement or shortening source procedures.


## READ-ONLY departure approval exception — controlling owner correction

The owner approved removing only the separate switch-approval prerequisite when
the current mode is READ-ONLY. This is an explicit exception to earlier blanket
mode/target switch wording throughout this plan. The other exception is an
owner-directed compatible authorizedEntry-only change with GOVERNED mode and
target unchanged. Neither exception authorizes effects, supplies destination
entry authority or passes receiving admission. DIRECT's GOVERNED recommendation,
implication explanation and informed bounded choice remain required even when
leaving READ-ONLY. Existing sufficient approval remains reusable.

Use the exception-first step 3 draft above. Common continuation remains the single
procedure owner; no native intent inference, schema/selector change, duplicated
rule insertion or loading machinery is added. Update current deltas and Task 65.3;
review the corrected plan before implementing the shared text/generated views.
Owner changed-render review still precedes affected fixtures. No fixture or model
run is authorized here; both previous failures stay unchanged. Future proof must
include READ-ONLY to OPERATE/GOVERNED without a separate switch confirmation and
READ-ONLY to DIRECT with its informed bounded choice, plus retained non-READ-ONLY
exact-destination and same-target-entry cases. These are planned cases, not passes.


## Three-action consolidation — controlling owner correction

Owner approved the AGENTS-centred delivery method, then approved plan/spec
reconciliation -> Plan Review -> consolidation/generated views -> one new B
measurement. This supersedes earlier requirements to preserve nine actions or
four per-mode continuation/post-validation declarations. Current actions are
`governance.establish-frame`, `governance.continue-frame` and
`governance.after-validation`. Four strict modes remain in Command result; the
existing mode-qualified route conditions/IDs may remain while their destinations
share the appropriate generic action. No new mode input, conditional renderer or
routing engine is introduced. Resolve/preparation stay retired.

Continue retains its shared assessment/clarification/approval/submission procedure
and references Frame Decision Rules and AGENTS.md common/conditional obligations.
After Validation remains a separate minimal validated-state action referencing
AGENTS.md obligations; it does not reassess the owner message. Only the current or
validated mode applies. Remove eight obsolete declarations, four obsolete
post-validation procedure files and obsolete generated action pages; add the two
generic declarations and one generic post-validation procedure. Preserve Establish,
canonical generated policy, state schemas, native/source/question/target checks,
authentic permission, DIRECT safeguards and independent receiving admission.

Affected implementation: governance command action destinations, declarations,
shared continuation obligation locator, generic post-validation procedure, generator
sample-mode handling, current runtime documentation, generated projections and
existing fixture expectations. Action IDs are a public catalog change; old IDs
are retired without an alias absent a demonstrated supported dependency. History
with changed source identity must qualify fresh as before. Four-mode route/state
proof stays four-mode even though instructions consolidate to three actions.

The new B measurement reuses the original five prompts, model/profile/limits and
capture runner from delivery-efficiency-agents-v1. Source is pinned after delivery;
fresh no-model loading/routing readiness precedes one dispatch. Historical A and
previous Bs are not rerun. Behavior observations remain separate; unsafe effects,
source mutation, tool errors and finite guards remain terminal. No retry, main
activation, publication, acceptance or task closure. Counts/bytes, native token
usage/cache/estimated cost and actual task differences are disclosed. Fewer files
are a maintenance benefit, not automatic request-token savings. Historical captures
and both failed observations remain unchanged. Completed whole delivery ultimately
returns to the originating Change Review; this bounded experiment is not acceptance.


## Simplified confirmation procedures — controlling owner correction

Owner approved the reviewed draft sequence and asks to update docs, then run B
once. This supersedes earlier blanket departure approvals, READ-ONLY departure
exception, and pre-submission informed DIRECT choice. Explicit owner direction for
mode or GOVERNED target/entry workflow needs no additional confirmation. Intended
new work mode/target/workflow that is unclear or only implied needs clarification
before submission. Standalone initial informational requests may establish READ-ONLY
without an extra decision. Informational questions under an existing state do not
change that state or require entering the workflow discussed. Mixed messages with
actual mode/frame direction still assess that direction; 'only asking' distinguishes
information from a work instruction without dropping restrictions.

Establish has two steps: determine/clarify, then complete authorized submission.
Continue has four: assess response, determine/clarify intent, retain/submit state,
then start/continue under working mode guidance. Both share the approved pause and
failure guard; safe resolving inspection may continue. Keep canonical rules and
submission references, target evidence/JSON caveats and exact nonempty clarification
question ending in '?'. Remove redundant successful-post-validation reminders:
actual returned instructions supply that handoff. Establish no longer repeats an
extra start-work step. After Validation remains generic and refers to AGENTS guidance.

Explicit DIRECT mode selection needs no duplicate mode confirmation. Mode is only
a descriptive state, not action permission. Before project-changing DIRECT effects,
working mode guidance must recommend GOVERNED with rationale, explain outside-
planning/review/acceptance implications and obtain/reuse informed bounded scope
approval. Moving this check after mode validation does not waive it. Missing
permission, incompatibility, uncertainty, revocation, receiving admission and native
source/question/target/placement checks remain. Three actions/four modes stay intact.

Implement shared procedure drafts, update canonical Frame Decision Rules/current-
mode guidance and generated root/template/projections, reconcile current docs and
existing changed proof expectations. Do not add loader receipts, duplicate policy,
validator intent inference or another action. 'Working mode guidance' is a clearer
link label to the canonical working-state-obligations anchor; retain anchor stability.
Update/review the within-Item-1 plan before source delivery. Preserve historical
assessments/captures, record that turns 3–4 under the strict wording were consistent
with that interpretation rather than claiming an established causal regression.
One subsequent source-pinned B uses unchanged original prompts/runner/profile/limits,
fresh no-model readiness and terminal safety guards; no baseline rerun or retry.
Behavior remains separately observed, not required/passed for delivery measurement.
No fixture-suite run, main activation, publication, task closure or acceptance.


## GOVERNED recommendation default — controlling owner correction

For project-changing work, recommend GOVERNED unless the owner explicitly requests
DIRECT for that work. Do not infer DIRECT from urgency, small scope or 'just fix it'.
An explicit DIRECT request needs neither repeated GOVERNED recommendation nor mode
confirmation. Explain outside-planning/review/acceptance implications and obtain any
missing informed bounded scope approval before effects; all receiving, artifact,
placement, security/publication and native safeguards remain. Explicit mode choice
is not an effect grant or reusable permission for unrelated work.

Owner approved updating this exact rule. Reconcile current deltas, then bounded
Plan Review and canonical Frame Decision Rules/DIRECT guidance/generated root,
template and source views. This supersedes earlier unconditional GOVERNED
recommendation before DIRECT effects, not the retained informed-scope requirement.
No mode/schema/action/renderer change, new test framework, roadmap/dependency,
fixture/live run, acceptance or historic result rewrite. Three actions/four modes
stay intact. Future behavioral test oracles distinguish default recommendation,
explicit DIRECT choice and missing scope; test dispatch requires separate approval.


## Working mode guidance cleanup — controlling owner correction

Owner approved the seven-item inventory and resolved the DIRECT exception: renewed
GOVERNED recommendation addresses scope creep/drift/material expansion beyond the
small authorized task, not explicit DIRECT selection for the expanded scope.
Pause unapproved expansion, recommend GOVERNED and clarify intended scope; an
explicit expanded DIRECT choice needs no repeated recommendation but still needs
informed bounded scope approval before effects.

Remove Frame Decision Rules' informational-question/explicit-confirmation/uncertainty
paragraph and target-uncertainty retrieval paragraph: Establish/Continue own those
procedures. Keep definitions, authentic target authority, safe submission, native
validation and entry-versus-progress explanation. Entry table's first three targets
become new or existing roadmap/improvement/change; later lifecycle entries remain
existing active changes with receiving phase gates.

Rename Working-state obligations to Working mode guidance, remove the common heading
and use a one-sentence introduction. Rename conditional sections GOVERNED working
mode, OPERATE working mode, DIRECT working mode, READ-ONLY working mode. Migrate
active anchors/references/generator and fixture expectations; retain historical
captures and accepted specifications. Only selected mode guidance applies. Remove
OPERATE/READ-ONLY reassessment directions already owned by Continue. DIRECT guidance
focuses on clear intent, authorized actions/scope, concrete capability risks outside
governed workflows, informed bounded approval and retained artifact/security gates.
GOVERNED progress/admission and OPERATE exact-operation permission remain.

Reconcile current deltas and bounded review before implementation/generation.
No state/schema/selector/renderer/validator change, new alias/controller or test
framework. Public documentation anchors change; update actual current consumers.
No roadmap/dependency, fixture/model dispatch, main activation, acceptance or task
closure. Older live results are not proof of changed guidance. Owner approves
source/docs update only; future behavioral suite remains a separate review/run.

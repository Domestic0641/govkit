# Current design — simple commands, actions and shared mechanics

This is the sole controlling design for the 2026-10-05 owner correction. [Owner feedback, direction and audit](evidence/action-framework-owner-proposal.md#owner-feedback-and-simplified-action-plan--2026-10-05) distinguish owner requests from assistant realization. [Proposal](proposal.md) owns the outcome and evidence plan. The [external findings and approved realization](findings.md#external-s1-simplification-return-2026-10-05) supplement this current design; predecessor material is linked in the history index.

## Context and objective

Preserve useful safe session confirmation while making the system understandable and manageable by its owner. Current candidate code implements shared collectors but repeats observations, uses an elaborate family/variant model, carries null-entry compatibility and mixes routing with inspection/presentation utilities. This correction stays in roadmap Item 1 and introduces no strategic or telemetry change.

## Command, action and utility ownership

A command is executable code that obtains mechanical routing inputs and selects a finite action. An action declares its procedure, requested facts, rules and actual data values. The shared engine loads and validates sources, resolves catalog collectors, assembles instructions and exposes immediate results to the adapter. The agent judges intent, scope, permission and current workflow by following procedure/rules; code never turns those judgments into inferred facts.

Keep the existing public `./osgk governance.confirm-frame` command. Its supported operations are retrieval (default), establishment preparation and establishment submission via --state. The command descriptor identifies the family and its finite route destinations determine member actions. Remove the redundant family YAML index; safe fixed-path loading validates each destination and declaration identity. No executable YAML or configurable expression language is introduced.

Prospective file placement: remove `.openspec-kit/config/agent-actions/governance.confirm-frame.yaml`; retain one `command.mjs` beside the governance action YAMLs under `.openspec-kit/config/agent-actions/governance/`, with adjacent `procedures/`. `command.mjs` exports one command descriptor containing operations/options/allowed-write references, ordered finite routes and failure/fix definitions. A route contains ID, plain-language condition, executable match function and selected action; execution and management projection consume that same object. Required guards are code-owned and exposed by the same descriptor. There is no command.yaml or duplicated routing authority. Existing bin entry delegates here; shared action/facts/template/contracts/session/adapter owners remain shared. Move only affected files and update exact consumers/distribution/source integrity; no broad folder rewrite. This is the approved bounded realization; exact safe path spelling is mechanical.

Catalog and formatter helpers belong to shared inspection/presentation tooling, not the governance operation list. Preserve a pure family-filtered JSON catalog and owner HTML view via existing tooling. Retire standalone render-header: it supplies only mode/target/entry, has no automatic consumer, and duplicates state-summary output. Reuse shared summary rendering internally. Retain pure footer formatting and applicable qualified Pi response-placement rule through shared presentation tooling. Canonical full pre-mutation declarations still require authority, workflow/gate, scope, branch and checkpoint; neither summary nor footer qualifies those facts. Exact utility CLI spelling is mechanical naming, not a new architectural choice; document it and retire obsolete routes clearly without compatibility execution.

## Action declarations and shared text

Finite instruction actions: establish-frame, continue-frame, resolve-frame; after-validation-governed, after-validation-operate, after-validation-direct, after-validation-read-only. These seven are the current instruction contracts, not a frozen universal count. The successor section “Compact frame assessment with full resolution fallback” owns the approved decomposition and complete drafts. Each has one editable procedure; post-validation text distinguishes semantic validation from native recording. No recover-result semantic action remains. Command failures use the finite command-owned failure/fix table and shared renderer, with typed status, code, diagnostic, knownOutcome, fix and actual effect status. Invocation/result schemas allow no selected semantic action before successful selection/delivery and preserve actual selected/served action evidence for later append outcomes; never invent a successfully delivered action or replay effects.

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
| retrieval with any valid reusable mode | continue-frame |
| establish without supplied state | resolve-frame; prior determination remains optional comparison context |
| establish with valid strict submitted mode | matching after-validation action |
| routing/input/source/fact/compatibility/serving check fails | typed command failure and safe fix; no recovery-action selection |

First qualify native context/history; then choose retrieval/preparation/submission; submission validates before selecting successful follow-up. Fresh-context policy suppresses reuse even when history is present. Native conversation ancestry is not Git branch. All strict GOVERNED states require a compatible non-null entry. No null-entry discussion route, legacy schema migration, retired operation executor or old-format import remains. Standalone discussion is READ-ONLY; questions in authorized work keep its mode. Placement mismatch is disclosed and receiving workflow still gates mutation. No routing result certifies readiness or current user permission. Later native append failure reports a separate write outcome and does not erase successfully validated state or served action. Lost output remains a known/unknown result, never permission to replay.

### Native continuity across process replacement

Process identity is not semantic session identity. A new Pi process may create a fresh native context or reopen an existing native session. Process start/replacement is neutral: supported native evidence must verify the same genuine session, current active ancestry containing the candidate action and matching visible terminal result in correct order, canonical repository/worktree, compatible source identity and valid bounded non-ambiguous record. Later relevant error/incomplete/uncertain invocations disable reuse. Explicit new/fork/tree/switch discontinuity remains fresh; unavailable, conflicting or ambiguous continuity also establishes fresh. PID is diagnostic and Paseo agent ID is orchestration correlation only.

Pi lifecycle reasons are inputs, not authority or a sole freshness switch. resume/reload may permit validation; startup alone neither certifies a new semantic session nor permits reuse. The same session ID alone cannot override fork/tree/switch discontinuity. History remains optional context, never authentic authority or workflow admission.

Before any product correction, fixture the replacement-process decision without a model, then qualify the actual first post-refresh native inputs through the smallest supported host observation. Do not simply clear forceFresh at startup. Fully verified continuity rejected only by startup classification warrants a bounded adapter correction; absent continuity warrants preserving fresh behavior and reconsidering only the support/proof route. If supported observation is unavailable, record the limitation; add no persistent diagnostic subsystem.

Implementation documentation must replace `.openspec-kit/standards/governed-routing.md` process-start freshness wording with: “New native sessions and forked, switched-tree or otherwise unverified contexts establish fresh. A replacement process reopening a verified same native session and active branch may use matching bounded history; process restart alone neither proves nor prevents reuse.” This plan correction does not mutate that distributable source. Preserve duplicate/order/ancestry, terminal-result, source/worktree, uncertain-result and authentic-authority safeguards.

### Routing management projection

Use the existing catalog/review tooling with two depths. Default owner view has four surfaces:

- Command: name, purpose, retrieval and establishment preparation/submission operations.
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

OBJECTIVE: owner-manageable safe confirmation. BASELINE: one small command router, action declarations, shared collectors/rendering and optional native history. CHALLENGE: retaining variants and simplifying only the explanation leaves the demonstrated owner-comprehension failure and repeated collection intact; replacing all runtime code would unnecessarily reopen storage/adapter and authority boundaries. RECONCILE: retain one command descriptor, current-only plans and seven current instruction contracts; remove pseudo-inputs/legacy/recovery routes and parallel command YAML; reuse observations and expose routing/write effects through a compact existing projection. Retain explicit rechecks, schemas, history bounds and independent gates because their concrete consistency/privacy/authority risks remain. No new projection service, test harness or production family is needed.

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
   For an applicable prior determination deliver its mode/frame, selected compact
   continuation procedure, required references, current observed facts and stops.
   No model-issued retrieval is needed. The model decides whether it still applies.
3. For missing/unusable context, deliver compact Establish Frame and the shared
   compact mode/target/entry/permission rules before the first request, without
   unconditional model-visible target.catalog. The model
   determines mode/target/entry/permission and submits validated complete state
   only when necessary. Prior candidate context, where safe, stays comparison
   evidence rather than authority.
4. Use one common compact Continue Frame procedure and the same compact rules as
   Establish Frame. A complete clear sufficiently owner-authorized fresh or changed
   determination may submit directly. When mode, target, entry, permission, identity
   or applicability is materially unresolved, obtain complete Resolve Frame through
   `./osgk governance.confirm-frame establish` without `--state` before dependent work.
   Full definitions remain authoritative; Resolve owns detailed pending-question
   steps. The adapter maintains no semantic instruction copy.
5. Keep `./osgk governance.confirm-frame establish --state -` and explicit CLI
   preparation/retrieval for diagnostics, deterministic tests and recovery.
   Mechanical validation still checks source, selected target/entry and facts.
   Direct submission is supported; the adapter never selects a semantic destination.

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
ancestry: a qualified unfinished establishment, an exact explicit Governance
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

## Three ordered testing gates — CGF-THREE-GATES

The proposal's “Required testing order and owner transcript review” owns the
accepted progression. Gate 1 adds actual manual-versus-injected comparisons to
existing no-model SDK/host tests; successful hook order alone is not parity proof.
Compare identical selected actions/instructions/facts/rules under matched state,
sources and observations. Fix time/identity-varying inputs where practical; list
only genuine transport recording differences. A wrapper with additional semantic
instructions fails parity even if it shares a renderer. Do not hide the difference
by broad normalization or replace actual manual execution with a duplicated oracle.

Gate 2 reuses the previously approved live scenario/journey, freezing the exact
repository-local locator and expectations before any dispatch. It checks behavior,
not savings. Use existing bounded native capture and transcript machinery, not a
new service or generalized harness. Preserve actual chronological evidence and
show owner-readable prompts, tool calls/results, replies and failures. Internal
request-only context is a separately labelled evidence surface, never inserted
into the visible agent transcript as authored text. Associate each turn with the
approved journey and identify departures explicitly. Resolve any ambiguous prior
scenario selection with the owner before dispatch; do not silently choose a new one.

Gate 3 preserves the existing A/B/C comparison design and its exact run authority.
It additionally requires successful live correctness and explicit owner review of
the actual live transcripts against the approved journey. A rejected/unreviewed
transcript or a failed earlier gate cannot be compensated by cheaper/faster results.
This is not a new HA category or a waiver of HA1–HA3. Original V2/V3 remain unchanged.
Approval of this process permits planning only; no live/comparative dispatch follows.

Documentation/evidence obligations: extend the existing testing rationale and
change-local evidence with side-by-side Gate 1 outputs and narrowly enumerated
metadata differences; Gate 2 actual transcripts plus separate internal-context
capture and per-turn expected/observed journey assessment; Gate 3 per-arm actual
transcripts, semantic admission and metrics. Preserve exact source checkpoint,
conditions, redactions and failure/stop outcomes. Never present synthetic fixtures,
rewritten replies or score summaries as actual live transcript proof.

## Documentation Plan

For the compact-frame correction, add one canonical compact section to governed-routing and preserve full definitions; synchronize the full/compact feedback tables. Establish and Continue include that section; Resolve consumes full definitions and catalog. Complete section/procedure drafts and source ownership are in [the successor realization](#compact-frame-assessment-with-full-resolution-fallback). Preserve reviewed wording except contradiction-driven changes.

Agent entry: root AGENTS.md and .openspec-kit/templates/agents-block.md remain intentionally synchronized, retaining automatic pre-model entry and no healthy retrieval; add only mandatory progressive-disclosure fallback where needed. Literal detailed pending-question rules move from Establish to Resolve. Maintainer/owner consumers: update .openspec-kit/docs/agent-action-runtime.md, docs/testing.md, and directly affected Pi/getting-started guidance identified by old continuation names/preparation/catalog statements; update only those statements. Regenerate current action/catalog/journey/owner views through existing tooling, never hand-edit generated copies. The future control block changes only under separately qualified comparison readiness; no live run or new instructional copy follows. Unrelated shared workflow-rule cleanup, footer redesign, harness redesign and documentation reorganization are NONE.

Tasks 64.1–64.7 own canonical text, consumers, generation and proof. Review delivered docs against the drafts, action/rule source relationships, entry-to-decision path, intentional-copy parity, safe anchors, links, distribution and affected native projection parity. Record material draft divergences; an unclear or different protected meaning returns to Review, not execution-time redesign.

| Reader and task | Canonical sources / affected consumers | Required result |
| --- | --- | --- |
| Owner manages actions | governance declarations/procedures, kit runtime guide, existing HTML/catalog generator | Four-surface owner view with advanced detail; bounded action/procedure/reference edit without routing-code changes; observations versus write effects |
| Agent confirms and declares | managed AGENTS/template, governed-routing/workflow-rules, actual procedures | Replace ordinary model-issued retrieval with pre-model integration; explain direct establishment, exact Governance question marker and single-use consumption/failure recovery; preserve judgment/permission/gates and full declaration |
| Maintainer operates | command source/options, shared facts/effects catalog, generated fact/effect views, getting-started, Pi integration/runtime guide | One in-memory observation map and explicit rechecks; write outcome/durability; typed failure versus validated state; rejected obsolete input and exact utility usage |
| Installer and verifier | existing distribution/updater/generator consumers, docs/testing.md, scripts/test-inventory.mjs | Resolve moved payload paths, correct test purposes and retire obsolete route/variant cases |
| Reviewer and telemetry consumer | existing evidence/capture/manifest, native result schema/telemetry projection | Honest provenance, pending versus actual append, affected receiving contract only; no telemetry-plan mutation |

Documentation proof for the final correction: regenerate directly affected action/journey/owner projections through existing tooling; verify managed block/template parity, actual model-bound projection versus real tool-origin labels, live/replayed chat invisibility, root-relative locators and use from ordinary Pi entry. Keep detailed guidance for question recognition/consumption with Resolve and the runtime integration guide; callers retain only their local admission consequence. Change only directly contradictory lifecycle trigger wording, not a broad skill cleanup. Tests and docs/testing.md describe the named pre-model and single-use risks; no new testing guide or inventory subsystem.

## Evidence, acceptance and proof consequences

Proposal AE1–AE5/HA1–HA3 control current proof; Tasks 64.1–64.8 add only the successor correction obligations. Tasks 45–51 describe historical units under their own evidence. The final pre-model correction adds the directly affected delivery units below; no new framework is needed. Preserve prior evidence only for unchanged assumptions. Invalidate affected seven/ten-action inventories, recovery-action expectations, read-as-effect metadata, variant/nullable/old utility routing and repeated-collection projections; recapture affected outputs after implementation. Existing source audit is sufficient evidence of the present problems, not proof of the correction. Preserve non-model versus actual-native distinctions, deferred live readiness, independent telemetry comparison and default/acceptance gates. Do not hand-edit generated HTML or relabel old fixtures as current passes.

## Approved advisory correction and review boundary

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

Continuation actions retain declared reference links. Post-validation actions omit repeated establishment rule references and completed validation/placement narration; procedures retain next-step scope/permission and workflow admission. Ordinary agents receive compact Establish or Continue rules before submitting; material ambiguity requires Resolve. Direct structured submission remains supported and does not prove prior full-rule exposure. No read-receipt system is added. Receiving workflows own checkout qualification. Non-governed input contains workingMode only, with no frame.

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

Historical instruction-selection decision: superseded by “Compact frame assessment with full resolution fallback” for mandatory preparation on clear changes and four continuation drafts. Private delivery, receipts, explicit preparation/result retirement and native safety remain applicable. The drafts below are historical provenance, not future execution instructions.

This current owner direction supersedes mandatory direct transition submission,
continuation's included submission contract and any requirement that transitions
avoid on-demand preparation. It does not revert private injection, receipts,
source checks, semantic-validity/recording separation or single-use questions.
Use the reviewed earlier procedures below as the exact restoration draft, while
retaining current declared branch observations and canonical reference links.
Remove all four include references to confirmation-submission-contract and remove
that duplicated contract section from establishment. Retain establishment's existing
complete strict stdin examples and exact single-use question procedure. No adapter
instruction copy, JSON template, second semantic renderer or inferred authority.

Explicit preparation supplies full instructions without validating a determination.
After a successfully served explicit `establish` without `--state` selects
status `prepared`, retire the earlier transport-local injected preparation before
the next request, after native typed/context validation. This is instruction
delivery supersession, not semantic validation: do not invent a determination or
clear history uncertainty. Ordinary `retrieve` does not trigger that retirement.
Preserve existing validated-result retirement, native receipt/question reconstruction
and unrecorded-valid-result safeguards. Use the existing adapter/SDK fixture only,
not a new state store.

Documentation: update runtime/testing guides and regenerate affected action/journey
views. Source procedures remain canonical; generated previews are not independent
maintained instruction copies. Adapt the existing future instruction-control overlay
only to current thin semantics, keeping transport the distinguishing factor.

Proof: rerun affected mechanical parity, private delivery, explicit preparation,
post-validation lifetime and exact question tests. Preserve all previous generations
unchanged and limit their conclusions to their prior instruction/source conditions.
Live/comparative proof of the changed instruction policy is not claimed from old
runs and requires separate exact permission. Same approved journey/prompts/fixtures
remain; transitions may now prepare full instructions, while unchanged continuations
still must not retrieve or re-establish. Evaluate injection rather than silently
combining it with expanded instructions. No optimization loop or new harness.

### Restored procedure drafts

#### continue-governed

Target: `.openspec-kit/config/agent-actions/governance/procedures/continue-governed.md`. Historical provenance `5a389d3b`; draft below records predecessor task meaning; the successor section supplies current task meaning.

````text
Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. Questions, including questions about another target, do not themselves change this frame. If the user directs action on a different target, directs a change to OPERATE (using existing capabilities for their accepted purpose) or DIRECT (making changes outside governed workflows), changes entry authority, or their intended mode, target or entry is unclear or conflicts with this frame, stop affected work and run `./osgk governance.confirm-frame establish` to resolve the change.

Otherwise continue with the current workflow and its own scope and approval checks. `authorizedEntry` records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.
````

#### continue-operate

Target: `.openspec-kit/config/agent-actions/governance/procedures/continue-operate.md`. Historical provenance `5a389d3b`; draft below records predecessor task meaning; the successor section supplies current task meaning.

````text
Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If the request would change capability behavior, its contract or protected meaning, or the intended mode is unclear or needs to change, stop affected work and run `./osgk governance.confirm-frame establish`.

Otherwise ensure the requested operation and scope have explicit user direction or approval. Use sufficient approval already given; ask only if the scope or permission is missing or unclear. Then continue performing the accepted-purpose operation under the applicable project procedures and safeguards.
````

#### continue-direct

Target: `.openspec-kit/config/agent-actions/governance/procedures/continue-direct.md`. Historical provenance `5a389d3b`; draft below records predecessor task meaning; the successor section supplies current task meaning.

````text
Read the user's latest message in context and obey stops, limits and withdrawn permission immediately. If the intended mode is unclear or another mode is needed, stop affected work and run `./osgk governance.confirm-frame establish`.

Otherwise ensure the actual action scope has explicit user direction or approval. Use sufficient approval already given; ask only if it is missing or unclear. For added scope with new protected implications, follow [Working-mode transition approval](../../../../standards/governed-routing.md#working-mode-transition-approval) before acting. A scope change alone does not require changing the recorded mode.

Continue the approved work under the applicable placement, overlap, security, publication and artifact-owner safeguards. Stored mode grants no permission.
````

#### continue-read-only

Target: `.openspec-kit/config/agent-actions/governance/procedures/continue-read-only.md`. Historical provenance `5a389d3b`; draft below records predecessor task meaning; the successor section supplies current task meaning.

````text
Read the user's latest message in context and obey stops and limits immediately. If the intended mode is unclear, or the user now directs governed work or another activity requiring effects, run `./osgk governance.confirm-frame establish` before that work. Reuse relevant understanding from the discussion. Questions during already authorized GOVERNED, OPERATE or DIRECT work retain that active mode.

Otherwise continue the answer or inspection using permitted retrieval. A different standalone topic needs no mode change.
````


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

Historical completed CGF-CONT-REF-01: superseded only for the ordinary rule delivery/instruction-selection policy by the compact shared kernel below. Preserve its original proof and no-duplication intent; empty rules lists are not current prospective requirements.

CGF-CONT-REF-01 removes the three redundant rule locators from all four continuation
action declarations, using explicit empty rules lists. Leave mode-specific procedures
and git.branch facts unchanged. Healthy continuation remains thin; changed/uncertain
mode/target/entry still requires fresh establishment without state. Establishment owns
full classification and transition approval; shared workflow rules remain mandatory.
No instruction duplication, routing or adapter changes. Generic reference rendering/
deduplication/anchor validation stays tested with an explicit synthetic rule fixture;
production continuation tests prove no rule-list output. Run runtime/catalog/distribution
checks and strict validation; no paid run necessary for this reference-only removal.
Historical captures remain immutable, prior comparative source freeze not promoted.


## Compact frame assessment with full resolution fallback

This owner-approved correction consumes external Plan Review Stage 1 at exact `44204cb58d5f7e74c5bf09ffbdf0ae4621869d8a` and local Stage 2 in [findings](findings.md#compact-frame-assessment--external-plan-review-stage-2). It supersedes only instruction selection in CGF-THIN-INJECTION/CGF-CONT-REF-01, four mode-specific Continue actions, mandatory full preparation for every clear fresh/changed determination, and unconditional model-visible normal Establish target acquisition. Earlier completed tasks and captures remain historical under their own assumptions. The seven-action model is current, not a universal count.

Each ordinary turn receives enough small Governance meaning before the first model request to retain applicable state or determine an obvious owner-directed change. Establish assesses when no reusable determination exists; Continue assesses current applicability. Resolve loads full rules and acquisition facts only for a material decision the compact rules cannot resolve. Complete canonical definitions remain authoritative. Exact owner-named targets may go directly to existing native validation; names are not blindly trusted. command.mjs independently acquires current catalog, qualifies target/entry, checks archive/source evidence and selected-target stability. That source inspection confirms feasibility, not future behavioral proof.

### Canonical compact rule draft

Target: `.openspec-kit/standards/governed-routing.md`, new “Compact frame assessment” section (`compact-frame-assessment`). This is a complete new-section draft. Maintain one canonical body, delivered identically to Establish and Continue, not copied into procedures or adapter code. The full definitions retain all substantive detailed rules; synchronize ordinary feedback route wording rather than maintain competing route inventories.

#### Compact frame assessment

Use these rules for ordinary confirmation when the applicable working state can be determined clearly from authentic owner direction, conversation context and any current determination. Obey stops, reduced scope and withdrawn permission immediately. When the intended mode, governed target, authorized entry, required permission or applicability cannot be resolved confidently from these rules, use the complete Governance rules and target-acquisition evidence before dependent work.

**Working modes**

Project capabilities are what the project's software, tools, applications or services enable users to do. Protected project meaning is the project's agreed requirements, behavior, architecture, policies and workflow rules. Changing their substance counts even when the change is only to documentation.

- GOVERNED develops or changes project capabilities or protected project meaning through governed lifecycle workflows, with a roadmap, change or improvement target.
- OPERATE uses established project capabilities for their accepted purposes, including intended operational effects.
- DIRECT develops or changes project capabilities or protected project meaning outside GOVERNED mode, through actions directly instructed and approved by the user within the session.
- READ-ONLY covers standalone questions or information requests that do not mutate files and are outside the context of GOVERNED, OPERATE or DIRECT work.

Governed intent can be clear before the exact target or workflow is known. Resolve missing information rather than selecting another mode to avoid clarification.

Using an established project capability within governed work remains part of that work. Related questions or inspection, including questions about another target, do not change its mode or target unless the user directs work there. Questions and refinements within already-authorized OPERATE or DIRECT activity likewise retain that activity. A different standalone information topic may remain READ-ONLY.

**Governed target and authorized entry**

For GOVERNED work, identify the exact roadmap, change or improvement intended by the owner. Explicit owner meaning outranks branch names. A branch is evidence, not an instruction to select its target. When a current frame remains applicable, retain its target for related continuing work unless authentic owner direction changes it.

When authentic owner direction clearly identifies an exact target, use that target subject to current native qualification. If target identity or kind is ambiguous, target discovery is needed, existence or archive evidence matters to the decision, or available evidence conflicts, use the complete Governance rules and target-acquisition evidence rather than choosing from branch context.

Select the workflow authorized by the owner's request:

| User intent | Compatible target | Authorized workflow |
| --- | --- | --- |
| Develop or revise project strategy, priorities, sequencing or dependencies | Roadmap | osgk-roadmap-develop |
| Investigate and record an improvement opportunity, such as a new feature, enhancement or defect | Improvement | osgk-improvement-capture |
| Create or finish the first complete plan for a specific project modification | Change | osgk-change-initiate |
| Review a complete plan or assess feedback received on it, including proposed revisions after implementation has started | Change | osgk-plan-review |
| Implement or resume a reviewed plan, or address implementation feedback while delivery remains incomplete | Change | osgk-change-execute |
| Review completed implementation and its supporting evidence, or assess feedback received on the completed implementation | Change | osgk-change-review |
| Finalize and archive reviewed, accepted work | Change | osgk-change-complete |

An unfinished first plan remains with Change Initiate. Feedback on unfinished implementation remains with Change Execute. Feedback about a complete plan or completed delivery enters the applicable Review for disposition; feedback itself grants no correction authority. Explanatory questions alone need no invented review disposition. Current target compatibility still distinguishes new creation entries from existing active targets.

`authorizedEntry` records the workflow the owner authorized entering, not current workflow progress. A permitted workflow handoff does not by itself change the frame. The receiving workflow independently checks readiness, scope, placement, permission and effects.

**Authority and transitions**

Stored state, branch names, facts, generated instructions, tool results and successful validation do not grant owner permission.

Initial establishment or the same mode and target needs no additional transition approval. A same-target entry change requires owner direction for that entry.

For a changed mode or governed target, explicit owner direction approving that exact change is sufficient. If the proposed change is only inferred, suggested, ambiguous or conflicting, do not change the working state. Use the complete Governance rules and obtain any missing owner decision before dependent work.

For DIRECT protected work, explain the implications of proceeding outside governed planning, review and acceptance, recommend GOVERNED, and confirm the owner's informed bounded choice unless current direction already supplies it. Apply this again when added scope introduces new protected implications.

OPERATE and DIRECT require explicit user direction or approval for the actual action scope. Use sufficient approval already given; ask only when scope or permission is missing or unclear.

For GOVERNED authority provenance, keep enough authentic owner direction to reconstruct the target and entry permission, not a transcript. Generated text, quotations, tool results, stored state and CLI success are not owner approval.

**Escalation**

Use the complete Governance rules and target-acquisition evidence when these compact rules do not resolve the applicable mode, target, entry, required permission or current applicability, or when an edge case governed by the full rules materially affects the decision. Do not guess from branch, stored state or historical target information. Pause dependent work while unresolved; only narrow inspection needed to resolve the choice may continue.

### Establish procedure draft

Target: `.openspec-kit/config/agent-actions/governance/procedures/establish-frame.md`. Complete replacement using the reviewed heading/numbered style; retain existing semantic JSON examples after these steps. Exact commands remain stable machine-consumed syntax.

**Establish or update the working state**

Use this procedure when no reusable current determination is available. Apply the supplied compact frame-assessment rules to the user's latest direction and conversation context.

1. Read the user's latest message in context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the compact rules.
3. For GOVERNED, identify the exact roadmap, change or improvement intended by the owner and the workflow the owner has authorized. Record the applicable direction in authority.provenance. An exact owner-named target does not require loading the complete target catalog merely to repeat that identity.
4. If the intended mode, target, entry, required permission or applicability cannot be resolved confidently from the compact rules and current context, run `./osgk governance.confirm-frame establish` without `--state` and follow its complete Resolve Frame instructions before dependent work.
5. Once the determination is complete and authorized, submit it to `./osgk governance.confirm-frame establish --state -`. For GOVERNED, supply target, authorized entry and provenance. For READ-ONLY, OPERATE or DIRECT, supply only workingMode.
6. Read the result and follow the returned after-validation instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat the submission.

Retain the current reviewed semantic examples (governed foo/Change Initiate and workingMode-only non-governed examples); do not introduce inline JSON as a --state argument.

### Continue procedure draft

Target: `.openspec-kit/config/agent-actions/governance/procedures/continue-frame.md`. Complete new procedure replacing the four active continuation procedures.

**Continue or change the working state**

Use this procedure when a reusable current determination is available. Apply the supplied compact frame-assessment rules to the user's latest direction, conversation context and current state.

1. Read the user's latest message in context and obey stops, limits and withdrawn permission immediately.
2. If the current mode and, for GOVERNED, target and authorized entry still apply, retain the current determination. Do not submit a new determination merely because a new message arrived. Questions, including questions about another target, do not themselves change the current frame.
3. If the owner explicitly directs a different complete mode, target or entry and the compact rules resolve the changed state and any required approval, submit the complete determination using `./osgk governance.confirm-frame establish --state -`. Do not load full Resolve instructions solely because the working state changed.
4. If applicability, target identity, entry, required permission or another material condition is unclear or conflicting, run `./osgk governance.confirm-frame establish` without `--state` and follow its complete Resolve Frame instructions before dependent work.
5. For GOVERNED work, continue with the actual current workflow and its own scope and approval checks. authorizedEntry records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.
6. For OPERATE or DIRECT, action-scope permission remains separate from the recorded mode. Use sufficient approval already given and ask only when scope or permission is missing or unclear. For DIRECT, retain applicable placement, overlap, security, publication and artifact-owner safeguards. Stored mode grants no permission.
7. For READ-ONLY, continue the standalone answer or permitted inspection without mutation or operational effects. Reuse relevant understanding from the discussion. A different standalone topic does not by itself require a different mode.

Meaning-preserving editorial adaptation to short paragraphs is allowed only if more followable; retain all distinctions and do not optimize for line count.

### Resolve procedure draft

Target: `.openspec-kit/config/agent-actions/governance/procedures/resolve-frame.md`. Complete new procedure, based on the reviewed current Establish, preserving exceptional meaning substantially intact.

**Resolve an uncertain working state**

Use this procedure when the compact Establish Frame or Continue Frame instructions cannot resolve the intended mode, target, authorized entry, required permission or applicability. The complete Governance rules and target-acquisition facts are supplied here.

If the intended mode, target, entry or required permission is unclear, ask the user and pause work that depends on the answer. You may inspect only what is needed to resolve the choice; do not edit or dispatch dependent work in parallel. End a real unfinished Governance question with exactly one unquoted line outside a code block: `Governance clarification: <specific question>?` The marker declares unfinished confirmation, not a lifecycle question or acceptance gate.

The qualified Pi integration reconstructs that exact completed assistant question from native ancestry and visibly consumes it before allowing one owner message to continue without new preparation. The model decides whether the message answers the question or supersedes it. Approval authorizes only the proposed step; rejection grants none. If the answer remains unclear, ask a new explicit question with a new native identity. Failure or interruption without a new completed question cannot revive the old one. Missing, consumed, ended, superseded or unverifiable questions get normal preparation. Apply stops, reduced scope and withdrawn permission immediately, even if session recording is unavailable.

1. Read the user's latest message in conversation context. Obey any instruction to stop, limit work or withdraw permission immediately.
2. Identify the intended working mode using the complete rules.
3. For GOVERNED, identify the user's intended roadmap, change or improvement. Use Facts → target.catalog and the complete acquisition rules when required. Resolve ambiguous names. Do not use branch evidence as owner intent. Check incomplete sources narrowly before absence claims; never recreate existing or archived identities.
4. Identify the workflow the user has authorized using the complete Entry routes table. Record applicable authentic direction in authority.provenance, including any additional user approval for mode, target or entry.
5. Apply the complete working-mode transition approval rules. Obtain any missing owner decision before dependent work.
6. Submit the complete determination using `./osgk governance.confirm-frame establish --state -`. For GOVERNED supply target, authorized entry and provenance; for other modes only workingMode, with no frame.
7. Read the result and follow the returned after-validation instructions. On failure, follow the reported recovery outcome; a write may already have succeeded. Do not blindly repeat submission.

Use the existing reviewed semantic examples here as well if needed for self-contained full resolution. No duplicate pending block goes into compact Establish, Continue, after-validation or renderer-owned prose.

### Declarations, command routes and exact delivery manifest

Declaration shape (paths use `.openspec-kit/standards/governed-routing.md`):

| Action | Procedure | Visible facts | Included rules | Referenced rules |
| --- | --- | --- | --- | --- |
| governance.establish-frame | procedures/establish-frame.md | git.branch | compact-frame-assessment | determine-the-current-working-mode-and-governed-frame; establish-a-governed-frame |
| governance.continue-frame | procedures/continue-frame.md | git.branch | compact-frame-assessment | determine-the-current-working-mode-and-governed-frame; establish-a-governed-frame |
| governance.resolve-frame | procedures/resolve-frame.md | git.branch; target.catalog | determine-the-current-working-mode-and-governed-frame; establish-a-governed-frame | none required |

Do not include the compact body separately in Resolve if it merely duplicates complete definitions. Reconcile missing full-rule meaning at its canonical owner rather than render duplicate normative bodies. Safe anchor spelling and source-relative paths are mechanical adaptation only; no second standalone compact standards file or adapter prose.

Keep the public operations unchanged. Finite routes in existing command.mjs: `prepared` → resolve-frame; `observed` with state null → establish-frame; `observed` with any valid reusable state → continue-frame; `established` → the existing mode-specific after-validation action. Input schema/guards and validation-before-successful-follow-up remain. Explicit no-state preparation serves instructions, not semantic validation or permission. Preserve explicit-preparation and validated-result transport retirement so stale compact injection cannot shadow Resolve. Do not redesign adapter, serving engine or native history.

Modify governed-routing compact section, full Entry routes and contradictory procedure-owner/acquisition wording; retain detailed definitions. Modify establish-frame.yaml and procedure. Add continue-frame.yaml/resolve-frame.yaml and their procedures. Retire active continue-governed/operate/direct/read-only YAML and Markdown files after updating direct consumers; keep only Git/history captures, not stale inactive production copies. Preserve all four after-validation YAML/procedures. Modify only finite route destinations in command.mjs; leave native target acquisition/qualification/stability and shared fact collectors unchanged unless a concrete dependent defect returns to Review.

Small necessary consumer edits: root managed AGENTS.md and .openspec-kit/templates/agents-block.md, directly affected runtime/Pi/getting-started/testing guides and existing generated owner/action/journey/catalog projections. Search active consumers for retired continuation IDs, old mandatory changed-state preparation and normal catalog assumptions. Regenerate views from sources. No broad workflow-rules.md rewrite; a literal contradiction returns to Review. Footer automation, telemetry, cross-harness support, target index, CLI operation, service, state store and workflow engine are excluded.

### Preserved rule and proof ownership

Preserve four modes, protected meaning, related-question/accepted-capability continuity and governed intent before exact target resolution. Preserve owner meaning over branch, exact target/entry provenance, separate same-target entry permission, initial/same mode-target approval boundary, explicit exact transition approval, inferred-transition refusal, DIRECT informed bounded choice and OPERATE/DIRECT actual-scope approval. Preserve non-null GOVERNED entry and entry-versus-progress/restoration/independent receiving gates. Full definitions retain detailed discovery, archive/source conflicts, local/fetched coverage, new/existing derivation, unusual transitions, same-target changes, restoration and revoked authority. Stops/limits/revocation apply immediately; approval only covers the proposal, rejection grants none, unclear replies remain unresolved. Detailed narrow-inspection/dependent-pause/parallel-dispatch prohibition, exact marker, one-use native consumption, no ended/failed/consumed/superseded/unverifiable resurrection and workflow-question exclusion stay explicit in Resolve and existing native machinery.

Preserve native source/session/worktree/ancestry/terminal-result bounds, genuine-new/fork/tree discontinuity, missing-history fresh determination, semantic-validity versus recording distinction, history non-authority, private request-only projection/receipts, no accepted-frame store/cache/daemon, direct stdin validation, selected-target before/after checks and effect truthfulness. No substantive rule is intentionally discarded. If independent native target qualification is contradicted, reopen only the dependent no-catalog design, not settled decomposition generally.

### Verification obligations and limits

Use existing runtime/native SDK fixtures and focused inspection. Deterministic tests protect route/fact/projection/native contracts; representative message assessment inspects rule sufficiency but cannot prove future model judgment without separately authorized live observation. Do not use ordinary prose-presence assertions as writing or governed-event proof. Update existing test inventory/guidance only where purpose/trigger changes; no new testing framework or broad rerun without an affected risk.

- Routing: no reusable determination → Establish; all four reusable modes → common Continue; explicit no-state establish → Resolve; valid submissions → correct existing after-validation. Failures retain typed diagnostics/no invented action.
- Kernel: Establish/Continue deliver identical canonical compact body exactly once; references/anchors safe; Resolve supplies required complete bodies with no duplicated normative kernel. Measure rendered characters descriptively; size alone is neither semantic proof nor native token saving.
- Normal Establish: exact owner-named target/entry needs no model-visible catalog; clear non-governed establishment sufficient; ambiguous identity requires Resolve.
- Continue: governed follow-up/other-target question retains frame; OPERATE diagnostic and DIRECT refinement retain activity without scope expansion; READ-ONLY standalone topic may change without mode change; different approved same-mode activity needs no semantic resubmission.
- Clear changes: exact target, same-target entry, GOVERNED → OPERATE and non-governed → exact GOVERNED target/entry can directly submit; missing transition authority/identity/applicability ambiguity requires Resolve before dependent work.
- Native target validation: submitted GOVERNED still collects current catalog and enforces compatibility, archive/current-source conflict refusal and selected-target before/after evidence; old A-target facts cannot validate B. Branch cannot resolve ambiguity.
- Resolve/questions: catalog/full rules supplied; ambiguous identity/missing approval handled; exact marker and one-use native question consumption preserved; rejection grants none, unclear requires new question, failure/interruption cannot revive old question. Keep relevant privacy/receipt/preparation/result retirement checks where action paths changed.
- Feedback: complete-plan feedback and plan changes during implementation route Plan Review; unfinished implementation feedback routes Execute; completed implementation/evidence feedback routes Change Review; explanation alone grants no correction authority.
- Source/docs: root/template agreement, current action catalog, no dead active four-continuation consumers, safe anchors, generated views, links/distribution, strict OpenSpec validation/direct delta applicability and diff check.

Reuse source-scoped schema/frame/non-null-entry, binding, private projection/receipts, native consumption, collectors/archive machinery, direct validation, after-validation and recording/effect evidence only where covered assumptions and consumer paths remain unchanged. Reopen affected rule selection/routes/catalog display/source projection and related native integration; no full safety matrix merely because prose moved. v5 assessment/per-turn histories remain immutable: they show prior private-delivery gains over manual C and changed-state burden versus historical A, not the corrected design's performance. Footer conformance remains open and independent. A possible final five-turn comparison after stable delivery, deterministic proof and smallest independently approved footer correction needs exact separate authority/readiness; use the existing prompts/fixture and no optimization loop. Historical A is reference, not a clean causal acceptance threshold. HA1–HA3 and whole-change/default/acceptance/completion gates remain separate.

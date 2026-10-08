# Confirmation runtime reference

The shared command assembly serves canonical instructions and current facts. The qualified Pi `before_agent_start` hook delivers them before the first model request; healthy continuation needs no model-issued retrieval. Explicit CLI retrieval remains available for diagnostics and recovery. The agent qualifies
owner direction and records a changed determination when needed. Prior Pi session
history is context; it supplies no permission and proves no later agent work.
See [Get started](getting-started.md#understand-confirmation) and the
[Governance rules](../standards/governed-routing.md).

## Commands and utilities

| Command | Immediate result |
| --- | --- |
| `./osgk governance.confirm-frame` | Retrieve the selected confirmation action using current observations and optional native context. |
| `./osgk governance.confirm-frame establish` | Refuse missing mode without semantic preparation. |
| `./osgk governance.confirm-frame establish --mode "<mode>"` | Validate complete semantic input and current checks; serve the matching after-validation action. Recording is separate. |
| `./osgk actions catalog --json` | Inspect the command descriptor, action sources, facts and effect definitions; no session writes. |
| `./osgk presentation render-footer --frame <path> --disposition <path>` | Format supplied validated data; no routing, qualification or session writes. |

Windows uses `osgk.cmd`. Catalog/formatting are separate utilities, not governance
operations. The redundant partial-header operation is retired. Canonical full
pre-mutation declarations and response footers still follow shared workflow rules;
a formatted summary does not supply their authority, scope or checkpoint checks.
Reset, snapshot and old formats have no execution compatibility.

## Routing and observations

The adjacent `config/agent-actions/governance/command.mjs` is the single command
definition. Its ordered route entries contain the condition, executable predicate
and selected action; execution and owner inspection consume the same entries.
The command module’s finite route destinations define family membership; no second YAML index is maintained.
It explicitly enrolls actions; files merely present in the folder are not members.
There is no parallel command YAML, variant matrix or configurable routing DSL.

| Condition | Action |
| --- | --- |
| Retrieval without usable context | `governance.establish-frame` |
| Missing mode on Establish | Typed refusal; no semantic action |
| Usable GOVERNED / OPERATE / DIRECT / READ-ONLY context | `governance.continue-frame`; current mode is in Command result |
| Complete submitted determination passes current checks | `governance.after-validation`; validated mode is in Command result |
| Routing/input/source/serving fails | Typed diagnostic, known outcome and fix; no recovery action |

Reads are observations: repository/worktree/branch, native context/history,
target catalog and selected facts. Shared catalog collectors fill one in-memory
invocation map. Additional action facts reuse existing observations. A necessary
submission recheck explicitly records baseline/current identity and purpose;
a changed relevant value refuses validation. It is not another state store.
Native conversation branch is distinct from Git branch; location grants no authority.
Native session binding comes from the Pi host context, not a second mandatory
runtime/session fact collection. Establish and Continue display branch only; Resolve is retired. Repository/worktree identities are command safety observations.

## Semantic input

GOVERNED has a target, compatible non-null entry and provenance:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":"osgk-change-initiate","provenance":["User requested: Plan example-change."]}}}
```

Other modes accept only `workingMode`, for example `{"workingMode":"operate"}`.
The CLI supplies schema identities; no binding, hash, token, scope or workflow
cursor is semantic input. Null entry and obsolete history disable reuse or reject
submission, without migration. Applicable native delivered-instruction source evidence is compared to current submission source; known stale instructions refuse. The agent owns authentic approval judgment.
Ordinary continuation records instructions-served, not a new determination or
proof of agent compliance. Receiving workflows retain their independent gates.

## Inspect and edit an action

Start at the [family documentation overview](action-families/README.md).
Its [agent journey](action-families/governance.confirm-frame/agent-journey.review.md)
shows when instructions arrive; the command and per-action review pages live in a dedicated documentation
folder and link to their editable sources. Previews use formatted Markdown and
the same complete CLI instruction formatter as execution: mode/frame summary,
Command result, Selected action, then Agent instructions with requested facts and rules. The native adapter updates the result section after append. Values
are labelled samples; Pi adds its actual append status after execution.
The [HTML source view](generated/governance-actions.html) also shows Command,
Routing, Actions and Effects. Expand advanced details for schemas, source
hashes, suppliers, raw JSON or captured fixture outputs. Synthetic previews and
non-model SDK captures are not live agent proof. The machine JSON is comprehensive.

To inspect one action without running confirmation:

```sh
./osgk actions catalog --action governance.continue-frame --json
```

Its editable source is `config/agent-actions/governance/continue-frame.yaml`.
To show the already available branch observation, change only its visible facts:

```yaml
id: governance.continue-frame
procedure: .openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md
facts:
  - git.branch
rules:
  - path: .openspec-kit/standards/governed-routing.md
    anchor: frame-decision-rules
    delivery: reference
  - path: .openspec-kit/standards/governed-routing.md
    anchor: working-state-obligations
    delivery: reference
```

Keep the action's other applicable rules when making that bounded edit. The
catalog validates safe sources and known fact/rule IDs. Every declared rule
is delivered: include inserts its body, while reference supplies a canonical
link without the body. Contextual links already in the procedure are reused
rather than repeated. Edit the procedure for its instruction text; edit routing
code only when intentionally changing routing.
The three Governance actions have no dynamic mode parameter: Command result
supplies the current or validated state, and the agent applies common and matching
mode obligations already loaded in AGENTS.md. No mode body is inserted into the
action. The shared renderer still validates declared scalar inputs for other
procedures that use them; intent and permission are not pseudo-input fields.
Regenerate views with
`node .openspec-kit/bin/generate-agent-action-catalog.mjs` after an authorized edit.

## Effects and outcome

The shared [effect catalog](generated/agent-action-effects.md) initially contains
one state-changing capability: native-action-entry-append. Source/fact/history
reads remain observations or inspection IO. Allowed capability is not an attempt
or accomplished write. Returned adapter details report attempted yes/no,
performed/failed/unavailable/uncertain outcome, reason and durability separately.
The entry is built before append and truthfully carries pending/unknown status;
the native delivery details or terminal native tool result own the later outcome. Visibility in memory does
not prove disk persistence. Append failure does not invalidate semantic validation,
replay an effect or restore permission. Catalog/presentation effects are none.

Shared action.mjs owns safe loading, source integrity and serving; facts.mjs owns
collectors and reuse; template/governance-family render source-owned procedures and
included rules. Every member and referenced rule participates in source integrity.
No dynamic executor, second registry, permanent observation store or telemetry
service is introduced. The initial instruction inventory has seven meaningful
actions; that count is not a generic contract.

## Pi adapter and context

The candidate targets pinned Pi 0.84.4 through Paseo 0.8.0 on the qualified host.
The existing project-trusted extension wraps public `createBashTool`, preserving
parameters, cancellation, updates and upstream execution. Its spawn hook replaces
inherited `OSGK_PI_ACTION_CONTEXT` with native session/header/call/branch metadata,
canonical cwd and separately observed Paseo identity. It never fabricates Codex
or Pi IDs.

The supported bridge trusts programs run through Pi's same-user bash tool.
When the bridge is available, every subprocess launched through that tool,
including ordinary non-OSGK commands, can read `OSGK_PI_ACTION_CONTEXT`. The
bounded envelope contains native session and tool-call identifiers, the
worktree, relevant ancestry and selected governance-action history. Programs
receiving it can read, copy, print or transmit that information. OSGK does not
claim confidentiality from code executed through this trusted bash boundary;
a private VPS does not isolate that code from inherited context.

Receiving the envelope grants no permission. History remains context, and
receiving workflows still check authentic authority and admission. This bridge
also does not protect against hostile same-user code that can replace the
extension or access session files. Subprocess isolation would require a
separately reviewed design change; it is not part of the current bridge.

For bridged operational invocations, the CLI carries an explicit
`osgk-action-transport/v1` JSON envelope through stdout. The wrapper decodes it,
returns rendered instructions and appends a compact native entry within that
same tool call. It does not scrape prose, parse shell commands or run a second
command. Upstream native output owns full output; the custom entry carries its
digest and call reference. Native overflow output remains upstream-owned.

The non-model SDK fixture proves this wrapper round trip and native
append/read/reopen behavior. Actual project-trust loading and the ordinary
Paseo launch/resume route remain separately gated qualification. These fixture
results do not certify product support or a Codex compatibility promise.

## Generated stable rules — trial placement

Hosted projects load repository AGENTS at session initialization and ordinarily
keep Governance policy stable during work. The three Governance actions contain
procedures and references to the relevant AGENTS sections, not inserted rule bodies.
There is no routine policy reread, loaded-policy receipt or matching-loader protocol
required to use these reference-only actions.

The managed entry and distributed template carry Frame Decision Rules and
[Working-state obligations](../standards/governed-routing.md#working-state-obligations)
from one canonical governed-routing source. Edit that source and regenerate with
`node .openspec-kit/bin/generate-agent-action-catalog.mjs`; `--check` verifies both
managed copies and the current views. Project introduction and publication policy
remain outside generation. Do not maintain independent policy copies.

Only obligations for the established or validated mode apply. GOVERNED initial/new
entry admission is distinct from continuing-workflow resumption. Authentic owner
permission, applicable receiving safeguards, typed submission and existing native
source/result/question checks remain independent of these references.

Kit self-development is the exceptional case: when maintainers change the policy
being evaluated, explicitly inspect the changed sections or use a fresh test session
where needed to evaluate the intended checkpoint. Do not silently mix old loaded
policy with newly generated source in test evidence. This is development-time
mitigation, not a new hosted-project controller, per-turn read or automatic reload.
No reload or activation is performed merely by generation.

The [generated journey](action-families/governance.confirm-frame/agent-journey.review.md#generated-stable-rules--trial-placement)
shows current reference-only delivery. Source generation does not prove actual host
behavior or model compliance. Owner changed-render review still precedes fixtures;
actual host/model/comparison observations and injection activation remain separately
gated. Injection stays suspended.

Count complete request exposure, including the always-loaded common and all four
mode branches, rather than only the smaller action text. Old entries did not each
contain every branch; the predecessor six-entry/fourteen-request 6R→14R illustration
is not an expanded-placement measurement. No token, cache or billing saving follows
from these source views.

## Human input during an active Pi run

Governance confirmation follows delivered human input, not internal tool cycles.
Ordinary requests prepare through `before_agent_start`; the next `context` boundary
binds that preparation to finalized native user entries without assembling again.
Direct Pi steering/follow-up can bypass that preparation hook. The candidate
recognizes their finalized active-branch user identities before returning for an
absent previous delivery. Identical text remains distinct; ordered batches retain
every occurrence and restriction. Queue admission is not delivery or permission.

The agent assesses the whole delivered input. Unchanged state needs no semantic
resubmission or acknowledgement. Internal assistant/tool cycles do not restart
assessment. Entry presentation transitions only after a successful finalized
assistant response is visible in native ancestry and outgoing context. This
observation proves neither completed assessment nor permission; unresolved
assessment and missing necessary instructions still stop dependent effects.

Queued Governance answers require the exact native predecessor question and full
current-branch consumption, failure and supersession checks. Ordinary approvals
are new inputs, not exceptions. New input awaiting first projection is distinct
from an earlier failed attempt; failure and uncertain history remain conservative.
Manual recovery requires the unique exact successful native and outgoing result,
fresh source/session/worktree and active-ancestry qualification. Lost, modified,
aborted or stale results cannot clear failure guidance. Recording uncertainty and
consumed questions remain unchanged by recovery.

Delivered restrictions govern subsequent affected reliance, not tools already in
flight. Existing interruption/queue/permission controls remain separate. Native Pi
follow-up support does not establish Paseo-facing availability. These are candidate
source contracts, not qualified installed-host behavior. Changed-render owner review
precedes deterministic fixtures; live correctness and comparison each need separate
authority. No reload or activation follows from this documentation.

## History and limits

Pi `appendEntry("osgk.action", record)` and `getBranch()` own persistence, ordering
and lifetime. The shared schema is `osgk-action-invocation/v1`. It contains
invocation/action/source identity, times, native correlation, bounded declared
inputs/facts, prior determination reference, structured immediate result,
digest-only output and recording status. Large fact values are explicitly
digest-only; they are not exact captures. No raw dialogue, shell command,
credentials, reasoning or transcript copy enters the custom entry.

Each entry and relevant projection is at most 64 KiB of serialized UTF-8.
Oversize or incomplete context is unusable, never silently truncated into
reusable history. There is no OSGK history directory, accepted-state/note store,
quota, expiry, cleanup lock, sequence allocator or transaction guarantee.

Only a matching current-branch determination with a visible terminal native tool
result can inform continuation. Pre-model instruction invocations instead require
a matching later non-chat native projection receipt, unique delivery identity and active ancestry.
Preparation uses `before_agent_start`; `context` adds one ephemeral observational
message only to the model-bound projection. No persistent guidance message or Pi
message event is emitted. Paseo 0.8.0 live/history mappings ignore Pi display:false
and would show persistent custom messages as agent chat; the private projection
does not reach those mappings. Non-chat `osgk.cgf-delivery` receipts bind preparation
entry, invocation/delivery/source/session/worktree and exact body bytes/digest.
Receipt visibility proves prepared request projection, not provider acceptance or
disk durability. The automatic adapter adds only a transport label and truthful
recording metadata. Its selected action, instructions, facts and rules come from
the same assembly as manual invocation. Establish and selective Continue include the same Frame Decision Rules and branch only; continuation includes canonical common and only its matching mode obligations; post-validation uses a minimal prompt with the same complete common/matching fallback. Clear authorized states submit through typed --mode, with --target, --entry and --provenance for GOVERNED and optional schema-qualified --roadmap. The command derives kind from native entry compatibility, constructs and validates the strict state. Uncertainty uses direct owner clarification or pure actions facts; --json facts supplies material archive/conflict/source audit. Safely escape shell values; double quotes do not neutralize Bash substitution. Native GOVERNED validation independently collects current catalog evidence and rechecks selected target. No Resolve or semantic preparation exists. Matched successful invocations must have exact
semantic parity; transport metadata must not add instructions. A user turn may
contain several model requests. Once a native tool validates a determination,
the adapter retires the initial preparation before the next request. It does not
replay an older mode/frame after the successful result or collect a replacement
preparation. Retirement depends on semantic validation, not append success;
uncertain or unavailable recording still forces fresh context on the next user
turn. Missing-mode establishment refuses without retiring valid current context. Ordinary tools and default retrieval do not retire current projection. Failure/uncertainty/missing projection disables reuse across
reopen; explicit fresh validation can recover. Their native correlation is `{sessionId, origin:"pre-model", deliveryId}`, with no
fabricated tool call or tool result. Real tools keep their existing call/result
correlation. The context hook removes only obsolete injected CGF messages from
outgoing requests, never from native history or other instructions. A later non-governed determination replaces
earlier governed context. Missing, malformed, duplicate, uncertain or mismatched
history requires fresh determination. New sessions, forks, tree changes and
unverified startup establish fresh. A native resume or extension reload permits
the existing history checks to evaluate matching session/worktree/branch/source
context; it does not make history valid by itself or clear a known uncertain
recording outcome. Still-live pause/reattach may retain verified branch context.
Branch location remains evidence, not owner intent.

Append return proves neither disk durability nor exactly-once completion.
`historyRecorded` is true, false or unknown, with a reason and durability
qualification. Pi may defer persistence; a failure can leave an in-memory entry
or occur after persistence. A valid current determination remains usable despite
recording failure. The next invocation suppresses uncertain reuse. The wrapper supports one active
bash execution per native session; overlap refuses visibly instead of selecting
an arbitrary latest result. Lost output
is recoverable only from an actually available matching native result. Unknown
results are never replayed and old permission is never restored.

## Lifecycle checkpoints and optional telemetry

Lifecycle owners retain canonical scope, plans, reviews, evidence, trusted
checkpoints and acceptance responsibilities. Historical snapshots remain Git
evidence. Installation neither starts history nor purges owner snapshots or old
private files.

`telemetryProjection(record)` exposes sanitized
`osgk-action-telemetry/v1` data to a separately authorized consumer. It performs no
network IO and cannot affect runtime correctness. Telemetry owns collection,
filtering and any outward service; it is never confirmation input.

## Machine contracts (advanced)

The JSON Schemas in `config/agent-actions/schemas/` describe the structural
contracts below. The runtime uses them to validate accepted shapes; JavaScript
also enforces relationships between fields, valid timestamps, matching native
identities, source checks and byte limits.

| Schema file | Contract |
| --- | --- |
| `governed-frame.schema.json` | GOVERNED target, non-null entry and provenance. |
| `working-state.schema.json` | Internal four-mode determination. |
| `working-state-input.schema.json` | Semantic submission; CLI supplies schema identities. |
| `working-confirmation-result.schema.json` | Immediate semantic result and recording status. |
| `action-invocation.schema.json` | Native action-history record: identity, route, fact captures, rechecks, output digest, effects and recording. |
| `action-invocation-result.schema.json` | Allowed working-confirmation, generic instruction or typed failure result inside an invocation. |
| `action-history-context.schema.json` | Selected native-history context, including delivered-source mismatch and prior determination reference. |

For real tool invocations, schemas require a string tool-call ID; JavaScript also requires
its result reference to name that same call. Schemas describe shape, not owner
authority or proof of agent compliance. Collected observations use the internal
`osgk-observation/v1` representation; the unused parallel v2 schema is retired.
Malformed `establish --mode` arguments returns the public
`establishment-schema-invalid` code and its submission fix.

## Declarations and control return

[Shared workflow rules](../standards/workflow-rules.md#declare-the-complete-state-before-mutation)
own the declaration/footer fields. The pure renderer changes no authority,
workflow phase or session history. Header input contains `state`; footer input
contains a validated governed frame or JSON `null` for non-governed work.
Disposition requires `kind`, lowercase `workingMode`, `recommendedNextAction`
and `reason`, plus authority evidence outside GOVERNED. Optional workflow gate,
branch and trusted checkpoint are presentation context. Unknown fields and
mode/frame contradictions refuse.

## Confirmation instruction owners

The managed entry uses current automatic context or, when absent, standalone CLI
retrieval. The model decides whether the context still applies, checks permission and enters the receiving workflow under its own gates.
A fresh or changed determination can be submitted directly with complete semantic
input and current validation; Establish and selective Continue share Frame Decision Rules, with direct clarification and pure facts for ambiguity.

A real unfinished question ends with `Governance clarification: <specific question>?`
outside quotations/code blocks. Its exact completed native assistant entry is the
question identity. Bounded reconstruction requires current source/session/worktree,
a visible instruction preparation and no consuming reply or later terminal event.
Before the hook grants one reply without preparation, it appends and verifies an
immutable `osgk.cgf-question-consumed` entry. Failed or ambiguous append defaults to
normal preparation. The model judges whether the reply answers or supersedes the
question. Only a new completed explicit question renews the exception. Consumption
survives restart and interruption before Pi appends the owner message. There is no
pending file, mutable pending flag, timeout or independent state store.

Establish and the common continuation procedure contain clarification, proposed-step
approval/rejection, pending answers and dependent-work restrictions. Narrow
inspection to resolve the choice is allowed; dependent edits or dispatch pause.
Stops, limits and withdrawn permission apply even if recording is unavailable.
The renderer includes declared semantic rules without special clarification
insertion. The receiving workflow owns its own decision after confirmation.


## Local target discovery and branch labels

Pure target facts and native GOVERNED validation read canonical target markers from the current checkout and each
available Git-registered worktree of the same repository, including uncommitted
files. It also inspects existing local and already-fetched remote-tracking branch
trees. It does not fetch or modify another checkout. Bare repository entries have
no working tree. Listed unsafe, foreign or unreadable checkouts are coverage
failures, not proof that their targets are absent. Proven absent registered roots
are explicitly noted, not counted as available/inspected checkouts; no automatic
Git metadata cleanup occurs. Selected-target consistency and
archive checks use the same local worktree scope.

The shared fact presenter explains improvement-proposal grouping and branch labels.
No label means positive default presence, including an inspected local or origin
default ref. Otherwise one preferred observed location is shown: target-own branch,
then a deterministic local fallback, then a qualified remote-only fallback. Other
copies, including duplicate local/origin names, stay in audit. Detached or unknown
placement stays explicit; missing default coverage is stated once. Routine absent
registrations use a short count note; incomplete-source failures retain actionable
diagnostics. Multiple sources merge by target identity, retaining full
worktree/path/branch/title provenance and archive conflicts in the audit. Listing
still grants neither authority nor workflow admission. This is a local snapshot,
not a globally current remote inventory or atomic cross-worktree transaction.


## Correct rejected CLI input without replaying effects

Finite input errors identify the rejected option, accepted modes and a valid example without echoing provenance. The public typed adapter parses before semantic serving. A positively established pre-serving rejection means that CLI attempt created no determination, served action, invocation record or native-append request. It does not erase earlier automatic-delivery receipts or question consumption in the same turn.

Only that proven boundary, with still-sufficient owner permission and current context, permits a corrected-input submission. An error code or empty effects list alone is not proof. A valid example supplies syntax, never approval to change modes. Lost results, serving/qualification failures and partial or uncertain recording require inspecting actual known state before any further effect; do not blindly replay or consume a question again. Narrow source, status and native-result inspection may continue while dependent work remains stopped. Recording failure does not erase an otherwise valid determination. No retry engine or exactly-once claim is introduced.


### Reference-only actions and stable project policy

Hosted projects load AGENTS when the session starts and normally keep Governance
policy stable during work. All three action rule declarations use reference delivery:
action and journey views contain procedures and AGENTS references, not rule bodies.
This supersedes earlier full-insertion candidate descriptions above. No routine
policy reread or additional loaded-policy qualification is required for thin actions.
The existing Pi work context reuses reference-only prepared instructions; injection
is not activated by these source changes.

When kit self-development changes policy during evaluation, use explicit inspection
of the changed sections or a fresh test session where necessary. Keep evaluated
snapshots distinct in evidence. This is a maintainer mitigation, not normal hosted-
project machinery or an automatic reload. Existing admission, permission and native
source/result/question safeguards remain. Actual host/model observations and fixtures
still require their own gates; smaller action text alone establishes no savings.


### Simplified confirmation and working mode guidance

Establish determines/clarifies intent and submits a complete authorized state.
Continue answers pure informational questions under the current state; actual
work direction uses Frame Decision Rules, clarifies unclear/implied intent and
retains or submits the state. Explicit mode or GOVERNED target/entry workflow
direction needs no repeated confirmation. Mixed messages still assess explicit
work direction. Both procedures pause dependent work while unresolved and retain
safe resolving inspection and failure recovery. Returned After Validation applies
[working mode guidance](../../AGENTS.md#working-state-obligations); validation grants
no action permission. DIRECT mode may validate without duplicate mode confirmation,
but GOVERNED recommendation, implications and informed bounded scope approval remain
required before project-changing effects. Native/receiving gates remain independent.

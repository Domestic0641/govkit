# Confirmation runtime reference

The command serves canonical instructions and current facts. The agent qualifies
owner direction and records a changed determination when needed. Prior Pi session
history is context; it supplies no permission and proves no later agent work.
See [Get started](getting-started.md#understand-confirmation) and the
[Governance rules](../standards/governed-routing.md).

## Commands and effects

| Command | Immediate result |
| --- | --- |
| `./osgk governance.confirm-frame` | Serve the applicable procedure using optional current-branch context. No semantic applicability is attested. |
| `./osgk governance.confirm-frame establish` | Serve acquisition instructions and current target facts; retain the prior determination for comparison. |
| `./osgk governance.confirm-frame establish --state -` | Validate complete current semantic input, required facts, target/entry compatibility and source; return the determination and after-establishment instructions together. |
| `./osgk governance.confirm-frame catalog --json` | Inspect declarations, exact instruction sources, variants, rule inclusion/reference, suppliers and effects without session or project effects. |
| `render-header --result <path>` / `render-footer --frame <path> --disposition <path>` | Pure presentation of supplied validated data. |

Windows uses `osgk.cmd`. Reset, snapshot and verify-snapshot are retired commands
and fail clearly. There is no tracked-frame checkpoint prerequisite.

Ordinary confirmation is one native bash tool call. Serving continuation records
`kind: instructions-served`, `determination: null` and
`semanticApplicability: not-recorded`. An actual submission validates a full
determination. Recording availability is separate from that semantic result.
Input validity never authenticates approval; the agent owns that judgment.

## Semantic input

The CLI accepts the existing four-mode union without mechanical IDs or tokens.
GOVERNED carries only target, authorized entry and provenance:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":"osgk-change-initiate","provenance":["User requested: Plan example-change."]}}}
```

Other modes accept only `workingMode`, for example `{"workingMode":"operate"}`.
Binding, generation, scope, hashes and native IDs are not semantic inputs. The
CLI supplies `osgk-working-state/v1` and `osgk-governed-frame/v5` identities.
Complete current checks permit fresh determination when preparation is missing.
An available stale preparation rejects submission; it is a diagnostic context,
not an authority token. Pending proposals never authorize affected work.

## Source ownership

The sole family index is
`config/agent-actions/governance.confirm-frame.yaml`. Seven explicit
`governance/*.yaml` action children and `governance/operations.yaml` declare
finite routes and effects. Markdown owns instructions. Every child, schema and
relevant rule/runtime source participates in source integrity.

Shared `action.mjs` loads, validates and serves; `template.mjs` renders declared
sources; `interfaces.mjs` dispatches and carries typed CLI results.
`governance-family.mjs` selects finite Governance variants. There is no dynamic
executor or second registry. Catalog distinguishes included rule text from
reference-only dependencies. No action-selection result admits a workflow.

## Pi adapter and context

The candidate targets pinned Pi 0.84.4 through Paseo 0.8.0 on the qualified host.
The existing project-trusted extension wraps public `createBashTool`, preserving
parameters, cancellation, updates and upstream execution. Its spawn hook replaces
inherited `OSGK_PI_ACTION_CONTEXT` with native session/header/call/branch metadata,
canonical cwd and separately observed Paseo identity. It never fabricates Codex
or Pi IDs. The same-user trusted tool is the boundary, not protection against
hostile code that can replace that user's extension.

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
result can inform continuation. A later non-governed determination replaces
earlier governed context. Missing, malformed, duplicate, uncertain or mismatched
history requires fresh determination. New/fork/tree/process-start/session-start
resume establishes fresh; still-live pause/reattach may retain verified branch
context. Branch location remains evidence, not owner intent.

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

## Declarations and control return

[Shared workflow rules](../standards/workflow-rules.md#declare-the-complete-state-before-mutation)
own the declaration/footer fields. The pure renderer changes no authority,
workflow phase or session history. Header input contains `state`; footer input
contains a validated governed frame or JSON `null` for non-governed work.
Disposition requires `kind`, lowercase `workingMode`, `recommendedNextAction`
and `reason`, plus authority evidence outside GOVERNED. Optional workflow gate,
branch and trusted checkpoint are presentation context. Unknown fields and
mode/frame contradictions refuse.

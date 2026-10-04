# Confirmation runtime reference

This reference is for maintainers of the confirmation command. User guidance is
in [Get started](getting-started.md#understand-confirmation). Agent decisions
come from the [governance rules](../standards/governed-routing.md) and returned
procedures. The runtime observes and validates state; it does not interpret the
user's message for the agent.

## Commands and outputs

| Command | Result and permitted effect |
| --- | --- |
| `./osgk governance.confirm-frame` | Select the current-state procedure, deliver its declared instructions and any acquisition facts, and replace the sole private observation note. No accepted-state or project write. |
| `./osgk governance.confirm-frame reset` | Clear accepted state under the observation guard and return the full establishment procedure with fresh context. |
| `./osgk governance.confirm-frame establish` | Return establishment instructions, full relevant rules and target facts. Retain accepted state for comparison; replace only the observation note. |
| `./osgk governance.confirm-frame establish --state -` | Validate complete semantic input against that fresh establishment observation; establish or replace state and refresh the note. Return after-establishment instructions. User approval is checked by the agent. |
| `./osgk governance.confirm-frame snapshot` | Project live GOVERNED state for a separately authorized checkpoint. See the checkpoint section below. |

The agent invokes commands according to the returned procedure. Invocation and
its clarification exception are defined in the managed `AGENTS.md` block; this
reference is not a second agent procedure. Windows uses `osgk.cmd`.

## State and input contracts

`osgk-working-state/v1` is a strict union. GOVERNED has `schema`, `workingMode`
and `frame`. Other modes have only `schema` and `workingMode`, with values
`operate`, `direct` or `read-only`. They reject target, scope and authority.
Private absence is `state: null`, not another mode. The CLI supplies schema
identifiers; establishment accepts semantic JSON without binding, generation,
session token or hash.

Non-governed example:

```json
{"workingMode":"operate"}
```

Governed example:

```json
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":"osgk-change-initiate","provenance":["User requested: Plan example-change."]}}}
```

The inner frame uses `osgk-governed-frame/v5`. Its semantic fields are `target`
and `authority`; their meaning belongs to the governance rules. JSON schemas
under `config/agent-actions/schemas/` define accepted shapes. Activity, approved
scope, restrictions and pending decisions remain in conversation or workflow
records. Repository/worktree/session binding mismatch prevents reuse. Branch is factual
placement evidence; it does not change the user's intent or mode. Standalone
discussion uses READ-ONLY; nullable entry remains readable legacy compatibility.

## Instruction assembly

Governance is one command family containing several semantic instruction actions. A command performs its declared mechanical operation and selects an action from the family manifest. The selected action supplies a complete source-owned procedure, typed inputs, applicable rule references and any bounded source variant.

The family manifest is `.openspec-kit/config/agent-actions/governance.confirm-frame.yaml`. It is the authoritative inventory of command routes, action relationships and session effects. Inspect it directly or use the family catalog operation. Reverse “selected by” views are derived, not independently maintained.

Ordinary confirmation mechanically observes and validates stored state/context. It does not decide whether the latest authentic user message still fits that state. The selected healthy action contains the mode meaning and boundaries the agent must assess. Healthy confirmation prints no all-mode selection, target catalog or generic completion layer.

Establishment, four healthy modes, after-establishment and recovery have seven declared instruction actions. Establishment handles both initial selection and changes; there is no separate qualification action. Reset returns acquisition directly. Successful establishment returns post-establishment guidance directly; no extra command is needed to obtain it. Post-establishment mode/entry variants are selected from validated results, but initial-versus-restored workflow meaning is qualified by the agent from workflow evidence.

Canonical definitions remain in the Governance/shared-workflow standards. Action procedures make their ordered application explicit. Rule references do not automatically imply full-body inclusion. Substantive guidance is not assembled ad hoc in JavaScript; code validates, selects declared sources, interpolates facts and performs known storage operations.

Parameters carry facts, not policies or permission. Bounded variants avoid duplicated actions where the job is unchanged. The runtime does not accept an arbitrary action, restoration or workflow-progress override from a caller.

Accepted state, observation note and checkpoint snapshot are different surfaces. The catalog reports their exact effects and implementation locations. State and note writes are individually atomic, not one multi-file transaction. Partial-success output identifies actual persisted state and never invents rollback.

Governance rules are stable during a supported session. This is not a hot-reload rule engine. Valid source references and an existing bounded integrity check are separate from generation, binding, branch and target-evidence safeguards. Adopt changed runtime sources through the supported qualified session boundary.

A–E may remain private observation-profile identifiers for compatibility; they are not the complete semantic action catalog. Current workflow/gate, scope, restrictions and decisions remain with their workflow/conversation owners rather than new frame fields.

Inspect without session effects:

```sh
./osgk governance.confirm-frame catalog
./osgk governance.confirm-frame catalog --action governance.after-establishment
```

Use `--json` for structured catalog data. Ordinary continuation JSON preserves
state and its A–E profile; its `renderedAgent` is non-enumerable. Readable CLI
output delivers the procedure. Establishment and preparation JSON include
`renderedAgent`. A typed state alone is not a complete instruction consumer.

The catalog includes complete editable section sources, finite variants, input
provenance, include/reference rules, command routes, derived incoming edges,
possible outgoing edges, effect contracts and exact implementation locators.
Reading a procedure creates no write; obtaining it through confirmation replaces
the sole observation note and may initialize private directory/lock infrastructure.
Catalog and pure header/footer rendering open no session storage.


## Private effects and sequential use

Confirmation writes or replaces at most one declared private observation note. It does not write accepted state, frame, provenance or project files. Reset writes empty state with an advanced generation only for nonempty state, then refreshes the note. Already-empty reset creates no accepted record and advances no generation. Establishment validates selected decision-bearing evidence, atomically writes complete state and refreshes the note. Short locks protect each comparison/write; no lock or authorization lease spans human waiting.

Use one active governance decision per bound session. A new confirmation supersedes the old pending decision; finish or abandon it, and never use a replacement note for an older answer or queued command. Changed accepted generations, wrong binding and unsafe or missing notes refuse stale effects. Two overlapping decisions with unchanged generation are unsupported: an older command can consume the newer note. This limitation is procedural and voluntary, not mechanical protection. Distinct bound sessions have separate records; project overlap rules still govern shared effects.

Current private storage is `osgk-working-state-record/v1`; the wrapper is `osgk-working-state/v1`. Only GOVERNED has the inner `osgk-governed-frame/v5`. Non-governed markers contain no frame, target, scope or authority. Explicit empty state is `state: null`, not a fifth mode. No transcript, directive registry, lifecycle ledger, mode history or supplemental receipt log is stored.

## Checkpoint current GOVERNED state

Only an authorized workflow checkpoint of live GOVERNED state calls `./osgk governance.confirm-frame snapshot`. It writes `.osgk/governed-frame.yaml` using `osgk-governed-frame-snapshot/v3` and returns path and SHA-256. It does not stage or commit. The workflow follows [Operations checkpoint rules](../standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run) to stage authorized paths and verify the committed blob.

Snapshot refuses absent and non-governed state. Legitimate DIRECT or operational checkpoints do not fabricate a frame or snapshot. A tracked historical snapshot remains unchanged evidence and never revives cleared state, supplies current permission or proves acceptance.

## Render declarations and control return

[Shared workflow rules](../standards/workflow-rules.md#declare-the-complete-state-before-mutation)
own the common Working mode, governed Target/Authorized workflow, Authority
evidence, applicable Current workflow / gate, Branch and Checkpoint fields.
Declarations add Approved scope; footers add Next recommended action and Control
returned because. No competing prompt/change/roadmap-driven mode is displayed.

The pure `render-header --result <path>` accepts a confirmation result with
`state`, including non-governed modes. It renders the supplied validated state;
prepared state is still the recorded comparison state, not an approved replacement. `render-footer --frame <path>
--disposition <path>` accepts a validated governed frame, or JSON `null` for a
non-governed mode. Disposition requires `kind` (Complete, Approval required or
Blocked), lowercase `workingMode`, `recommendedNextAction` and `reason`.
`authorityEvidence` is required outside GOVERNED; governed provenance is always
rendered and optional additional action approval may be supplied. Optional
`workflowGate`, `branch` and `trustedCheckpoint` provide applicable context.
Unknown legacy fields, missing authority and mode/frame contradictions refuse.
The renderer reads or writes no session state and grants no permission.

## Recover from failure

A branch change alone retains the current mode. The receiving workflow checks
checkout placement before effects. A branch change after an observation makes its
guarded write stale; obtain fresh establishment instructions before submitting a
replacement. Repository/worktree/session mismatches remain blockers.

For a changed mode, target or entry, obtain `establish` instructions without
input. Compare the proposed state with current state and verify user approval
where required. Existing exact direction is sufficient; do not ask again. Only
then submit complete state with `establish --state -`. Pending or rejected
proposals leave accepted state unchanged, while stops and revocations apply
immediately. A healthy note cannot authorize replacement. No reset is required;
use reset only for deliberate clearing.

Command failures stop dependent work. Malformed input, unsupported modes/entries,
incomplete selected evidence, changed source facts, invalid binding/core/schema,
stale observations and submission without establishment context cannot change accepted state.
For stale observations or changed sources, rerun ordinary confirmation and follow
the procedure for actual state; do not clear valid state solely to refresh it.

After a lost or truncated result, confirm actual state normally. Do not replay establishment or revive an old frame. If reset cleared state but context/note refresh or rendering failed, report cleared state separately from unavailable establishment context. If establishment persisted state but note refresh or rendering failed, report established state separately from unavailable continuation context. Stop dependent transitions; ordinary confirmation reads actual state and refreshes the note. Never roll back successful state writes or use a consumed establishment note. During an empty interval, permit only authorized clarification/inspection needed for establishment. Revocations apply even when storage reconciliation fails.

For an incompatible old private schema, leave the record and note untouched. Stop dependent work and return a handoff for the owner to start a genuinely fresh supported session in the same qualified workspace. Include current target/task context, authentic applicable permissions and restrictions, trusted checkpoint, unresolved decision and diagnostic. Transfer no old record, note, private tokens or authority inferred from them. Do not delete, repair, migrate or overwrite state, edit environment variables to invent identity, launch a replacement or monitor one.

The owner starts the fresh session. Its receiver confirms normally, verifies actual workspace/session binding, reconstructs applicable meaning from authentic handoff and repository evidence and follows Governance establishment. The handoff grants no authority and bypasses no gate. If a fresh supported session is unavailable, report that concrete blocker; there is no same-session escape command or legacy reader.

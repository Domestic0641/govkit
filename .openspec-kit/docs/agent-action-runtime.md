# Confirmation runtime reference

This reference is for maintainers of the confirmation command. User guidance is
in [Get started](getting-started.md#understand-confirmation). Agent decisions
come from the [governance rules](../standards/governed-routing.md) and returned
procedures. The runtime observes and validates state; it does not interpret the
user's message for the agent.

## Commands and outputs

| Command | Result and permitted effect |
| --- | --- |
| `./osgk governance.confirm-frame` | Select the current-state procedure, include observed facts and applicable rules, and replace the sole private observation note. No accepted-state or project write. |
| `./osgk governance.confirm-frame reset` | Clear accepted state under the observation guard and return the full establishment procedure with fresh context. |
| `./osgk governance.confirm-frame establish --state -` | Validate complete semantic input against empty state and observed evidence; write state and refresh the note. Return the established state and mode instructions. |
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
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}
```

The inner frame uses `osgk-governed-frame/v5`. Its semantic fields are `target`
and `authority`; their meaning belongs to the governance rules. JSON schemas
under `config/agent-actions/schemas/` define accepted shapes. Activity, approved
scope, restrictions and pending decisions remain in conversation or workflow
records. Branch or binding mismatch prevents ordinary state reuse; a passing
mechanical comparison does not establish that user intent is unchanged.

## Instruction assembly

Procedure files own ordered decisions. Action YAML selects procedures, facts
and effects. Fact definitions own presentation and limitations; suppliers
observe facts without deciding lifecycle readiness. Healthy continuation
obtains no target catalog or lifecycle readiness calls.

The renderer puts one short canonical paragraph above the procedure. It includes
holistic intent and confirmation-question continuity; detailed reply handling
belongs to [shared workflow rules](../standards/workflow-rules.md#questions-during-confirmation).
Selection prints all four mode definitions. Healthy continuation prints only the
current definition and transition rules, without mechanical identity Facts blocks.
Acquisition and branch reassessment show the readable target catalog with sources
and coverage limits. Fact definitions own its presenter.

A separate **After confirmation** section contains common completion, the selected
mode's canonical instructions and a short continuation reminder. It is
included after successful establishment and for unchanged continuation. The
reminder links to the full [Continue or stop rule](../standards/workflow-rules.md#continue-or-stop),
which remains authoritative without being repeated in each result. The kernel
keeps the standing shared-rules reference. OPERATE results carry no governed-only
reporting duties.

Source identity covers the introduction, shared question rule, continuation
reminder and full continuation rule,
recovery instructions, referenced rules and applicable mode instructions. Empty
observations cover all possible mode instructions. Changed sources invalidate
pending reset/establishment. Normal text omits routine private-record bookkeeping;
structured effect identifiers and the Private effects section below retain the
truthful mutation contract. No second instruction inventory is introduced.

Successful GOVERNED establishment resolves the entry table from that same
standard. `routes.mjs` checks the identifier, safe repository skill path and
matching frontmatter, then returns the identifier, path, purpose and derived
display name. One renderer supplies the selected skill's admission instruction;
null entry supplies discussion/inspection only. Established JSON carries the
same output in `renderedAgent`. No handoff or phase is stored in the frame.
Later workflow progression follows the workflow's own rules.

| Starting state | Procedure source |
| --- | --- |
| None, or verified same-session branch reassessment | [`governance-establish-state`](../config/agent-actions/procedures/governance-establish-state.md) |
| GOVERNED | [`governance-confirm-governed`](../config/agent-actions/procedures/governance-confirm-governed.md) |
| OPERATE | [`governance-confirm-operate`](../config/agent-actions/procedures/governance-confirm-operate.md) |
| DIRECT | [`governance-confirm-direct`](../config/agent-actions/procedures/governance-confirm-direct.md) |
| READ-ONLY | [`governance-confirm-read-only`](../config/agent-actions/procedures/governance-confirm-read-only.md) |

Internal A–E selectors remain. Reassessment selects A while preserving prior state in the result; only reset clears that state.
Generated fact references come from their source catalog. Use command help for
current options; do not hand-edit generated references.

## Private effects and sequential use

Confirmation writes or replaces at most one declared private observation note. It does not write accepted state, frame, provenance or project files. Reset atomically writes empty state with an advanced generation and refreshes the note. Establishment validates selected decision-bearing evidence, atomically writes complete state and refreshes the note. Short locks protect each comparison/write; no lock or authorization lease spans human waiting.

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
`state`, including non-governed modes. It refuses unresolved branch-reassessment
results rather than presenting their preserved record as a current frame. `render-footer --frame <path>
--disposition <path>` accepts a validated governed frame, or JSON `null` for a
non-governed mode. Disposition requires `kind` (Complete, Approval required or
Blocked), lowercase `workingMode`, `recommendedNextAction` and `reason`.
`authorityEvidence` is required outside GOVERNED; governed provenance is always
rendered and optional additional action approval may be supplied. Optional
`workflowGate`, `branch` and `trustedCheckpoint` provide applicable context.
Unknown legacy fields, missing authority and mode/frame contradictions refuse.
The renderer reads or writes no session state and grants no permission.

## Recover from failure

A branch change in an otherwise valid bound session returns
`reassessment-required`, Procedure A, prior state and previous/current branches.
It preserves accepted record bytes, refreshes only the existing observation and
returns the canonical reassessment instructions. Resolve current intent and
compare against the previous mode/target before any approved reset; the old
frame supplies no current authority. Existing explicit direction needs no repeat
approval. The existing guarded reset verifies observation, current branch,
generation and sources under lock, clears state and updates core, then returns
normal A for establishment. Another branch change, branch reversal or stale note
refuses the old reset. Snapshot refuses unresolved drift; establish still refuses
nonempty state. A core inconsistent with repository/worktree binding is a blocker,
not branch recovery. No new command or recovery history is stored.

Command failures stop dependent work. Malformed input, unsupported modes/entries,
incomplete selected evidence, changed source facts, invalid binding/core/schema,
stale observations and nonempty establishment cannot change accepted state.
For stale observations or changed sources, rerun ordinary confirmation and follow
the procedure for actual state; do not clear valid state solely to refresh it.

After a lost or truncated result, confirm actual state normally. Do not replay establishment or revive an old frame. If reset cleared state but context/note refresh or rendering failed, report cleared state separately from unavailable establishment context. If establishment persisted state but note refresh or rendering failed, report established state separately from unavailable continuation context. Stop dependent transitions; ordinary confirmation reads actual state and refreshes the note. Never roll back successful state writes or use a consumed empty-state note. During an empty interval, permit only authorized clarification/inspection needed for establishment. Revocations apply even when storage reconciliation fails.

For an incompatible old private schema, leave the record and note untouched. Stop dependent work and return a handoff for the owner to start a genuinely fresh supported session in the same qualified workspace. Include current target/task context, authentic applicable permissions and restrictions, trusted checkpoint, unresolved decision and diagnostic. Transfer no old record, note, private tokens or authority inferred from them. Do not delete, repair, migrate or overwrite state, edit environment variables to invent identity, launch a replacement or monitor one.

The owner starts the fresh session. Its receiver confirms normally, verifies actual workspace/session binding, reconstructs applicable meaning from authentic handoff and repository evidence and follows Governance establishment. The handoff grants no authority and bypasses no gate. If a fresh supported session is unavailable, report that concrete blocker; there is no same-session escape command or legacy reader.

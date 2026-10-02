# Agent action runtime

The runtime confirms one current working state for the supported bound agent session. [Routing](../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame) owns mode meaning and approval; the [frame standard](../standards/governed-frame.md) owns structure. Workflows own admission and lifecycle readiness. The command does not read or classify the newest message for the agent.

## Begin a governed turn

Before answering or doing task work for a new user message, run and await `./osgk governance.confirm-frame` from the repository root (`osgk.cmd` on Windows). Run it as a standalone tool action before dependent commands. Only a direct answer within a reconstructable question asked by unfinished frame confirmation resumes that same confirmation under [Procedural-response continuity](../standards/governed-routing.md#procedural-response-continuity). Answers to lifecycle, operational or DIRECT questions confirm normally. New or mixed requests reconfirm the whole message; holds and revocations apply immediately. A remote-only External Advisory actor follows its exact handoff instead.

The result selects Governance establishment when state is empty, or Governance confirmation for the current mode. It provides actual facts grouped by their use and complete referenced rule sections once. Read the latest human input in context, judge applicability and follow that procedure. “Terminate this confirmation procedure” means continue the qualified work or answer; it does not end the response. Healthy continuity needs no target catalog or lifecycle readiness calls.

GOVERNED is the normal route for protected meaning and related governed activity. OPERATE uses an accepted capability under its contract. DIRECT is bounded owner-approved project-changing work, including an informed exception where protected implications have been explained. READ-ONLY covers standalone information. Missing target or entry meaning does not turn governed work into another mode. No marker supplies permission or stores task/scope authority.

## Reset and establish

1. With no current state, follow Governance establishment to resolve the mode, target evidence where needed, compatible entry and missing owner approval. The supplied catalog identifies sources and actual coverage; absence from an incomplete catalog cannot establish nonexistence.
2. For an approved departure or changed governed entry, run `./osgk governance.confirm-frame reset`. It clears current state and returns the same complete establishment procedure, with fresh facts and rules. No second confirmation is needed. An inferred departure needs a reasoned recommendation and approval first; leaving GOVERNED needs explicit approval.
3. Establish complete state only when empty:

   ```sh
   ./osgk governance.confirm-frame establish --state -
   ```

   `--state -` reads semantic JSON from standard input. The CLI supplies schema identifiers and private guards; copy no generation, session token or hash. Select one non-governed input:

   ```json
   {"workingMode":"operate"}
   ```

   ```json
   {"workingMode":"direct"}
   ```

   ```json
   {"workingMode":"read-only"}
   ```

   Or supply complete governed meaning:

   ```json
   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Owner requested discussion of example-change."]}}}
   ```

4. Read the complete result. Successful establishment reports actual mode/frame and effects, then refreshes the sole observation note. For a new GOVERNED frame, follow the shared [initial authorized-entry handoff](../standards/governed-routing.md#initial-authorized-entry-handoff). Non-null entry names the exact selected skill to read now and enter through its own admission path. Reuse confirmed target/entry unless the receiver identifies a concrete contradiction; the receiver still owns readiness, scope, permissions and effects. Null entry explicitly enters no lifecycle workflow and continues governed discussion or inspection only.

The handoff uses route ID, skill path and purpose from Governance's sole
[Entry routes table](../GOVERNANCE.md#entry-routes), with a display name derived
from validated route words. All routes use one renderer. The established JSON
result includes the same text in `renderedAgent`; no handoff or phase is stored
in the frame. Initial handoff applies after establishment, not every unchanged
turn. Later automatic successors use their own gates under the originating
frame without forcing the current phase to match authorizedEntry.

Within unfinished frame confirmation, exact approval continues its proposed next step subject to independent permissions. Questions asked after confirmation by a receiving workflow or other activity require normal confirmation of the next owner answer. Rejection retains stored state and forbids the rejected effect. Unclear answers preserve the pending decision and ask for clarification. New/mixed answers reconfirm the whole message. Additional scope in the same DIRECT task needs concrete approval but no reset; a different activity can require reset even when its eventual mode label stays DIRECT or OPERATE.

## Private effects and sequential use

Confirmation writes or replaces at most one declared private observation note. It does not write accepted state, frame, provenance or project files. Reset atomically writes empty state with an advanced generation and refreshes the note. Establishment validates selected decision-bearing evidence, atomically writes complete state and refreshes the note. Short locks protect each comparison/write; no lock or authorization lease spans human waiting.

Use one active governance decision per bound session. A new confirmation supersedes the old pending decision; finish or abandon it, and never use a replacement note for an older answer or queued command. Changed accepted generations, wrong binding and unsafe or missing notes refuse stale effects. Two overlapping decisions with unchanged generation are unsupported: an older command can consume the newer note. This limitation is procedural and voluntary, not mechanical protection. Distinct bound sessions have separate records; project overlap rules still govern shared effects.

Current private storage is `osgk-working-state-record/v1`; the wrapper is `osgk-working-state/v1`. Only GOVERNED has the inner `osgk-governed-frame/v5`. Non-governed markers contain no frame, target, scope or authority. Explicit empty state is `state: null`, not a fifth mode. No transcript, directive registry, lifecycle ledger, mode history or supplemental receipt log is stored.

## Checkpoint current GOVERNED state

Only an authorized workflow checkpoint of live GOVERNED state calls `./osgk governance.confirm-frame snapshot`. It writes `.osgk/governed-frame.yaml` using `osgk-governed-frame-snapshot/v3` and returns path and SHA-256. It does not stage or commit. The workflow follows [Operations checkpoint rules](../standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run) to stage authorized paths and verify the committed blob.

Snapshot refuses absent and non-governed state. Legitimate DIRECT or operational checkpoints do not fabricate a frame or snapshot. A tracked historical snapshot remains unchanged evidence and never revives cleared state, supplies current permission or proves acceptance. Existing declaration/footer `Mode` fields describe prompt-driven, change-driven or roadmap-driven action; they are separate from `workingMode` and remain unchanged.

## Recover from failure

Command failure stops dependent work. Malformed input, unsupported modes/entries, incomplete selected evidence, changed source facts, wrong binding/core/schema, stale observations and nonempty establishment cannot change accepted state. For changed state, the recovery is: “Current governance state changed. Run `./osgk governance.confirm-frame` again.”

After a lost or truncated result, confirm actual state normally. Do not replay establishment or revive an old frame. If reset cleared state but context/note refresh or rendering failed, report cleared state separately from unavailable establishment context. If establishment persisted state but note refresh or rendering failed, report established state separately from unavailable continuation context. Stop dependent transitions; ordinary confirmation reads actual state and refreshes the note. Never roll back successful state writes or use a consumed empty-state note. During an empty interval, permit only authorized clarification/inspection needed for establishment. Revocations apply even when storage reconciliation fails.

For an incompatible old private schema, leave the record and note untouched. Stop dependent work and return a handoff for the owner to start a genuinely fresh supported session in the same qualified workspace. Include current target/task context, authentic applicable permissions and restrictions, trusted checkpoint, unresolved decision and diagnostic. Transfer no old record, note, private tokens or authority inferred from them. Do not delete, repair, migrate or overwrite state, edit environment variables to invent identity, launch a replacement or monitor one.

The owner starts the fresh session. Its receiver confirms normally, verifies actual workspace/session binding, reconstructs applicable meaning from authentic handoff and repository evidence and follows Governance establishment. The handoff grants no authority and bypasses no gate. If a fresh supported session is unavailable, report that concrete blocker; there is no same-session escape command or legacy reader.

## Sources and generated references

Procedure sources own the numbered decisions. Action YAML selects procedures, facts and declared effects; it does not duplicate semantic rules. Fact definitions own presentation and limitations; finite suppliers observe the selected facts without lifecycle admission calls. Runtime rendering includes complete referenced titled sections once. Generated action/fact references come from those sources, not hand-edited copies. Use `./osgk governance.confirm-frame --help` and operation help for the current command contract.


The shared rules already have a permanent home in
[`standards/governed-routing.md`](../standards/governed-routing.md). The command
renders applicable sections from that source. Governance defines the outer
contract; [shared workflow rules](../standards/workflow-rules.md) govern work
after confirmation.

| Starting state | Procedure source |
| --- | --- |
| None | [`governance-establish-state`](../config/agent-actions/procedures/governance-establish-state.md) |
| GOVERNED | [`governance-confirm-governed`](../config/agent-actions/procedures/governance-confirm-governed.md) |
| OPERATE | [`governance-confirm-operate`](../config/agent-actions/procedures/governance-confirm-operate.md) |
| DIRECT | [`governance-confirm-direct`](../config/agent-actions/procedures/governance-confirm-direct.md) |
| READ-ONLY | [`governance-confirm-read-only`](../config/agent-actions/procedures/governance-confirm-read-only.md) |

The internal A–E selectors remain unchanged for result and private-note compatibility; procedure files and reader-facing names describe their purpose.

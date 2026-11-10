# Working mode confirmation

Working mode confirmation helps the agent determine the work you intend, the
governed target and workflow that apply, and whether earlier context still applies.

This guide explains the confirmation mechanism, its Pi integration, available commands, OSGK's custom records within Pi session history, and recovery.

For the ordinary owner experience, begin with [Getting Started](getting-started.md). For the underlying shared command/action engine, see [Agent action framework](agent-action-runtime.md).

The authoritative working-mode and frame rules are maintained in the [OSGK agents-block template](../templates/agents-block.md#frame-decision-rules). The effective copy is in root [AGENTS.md](../../AGENTS.md#frame-decision-rules). This guide explains their operation; it does not independently redefine them.

## What confirmation establishes

Confirmation distinguishes four working modes:

- **GOVERNED:** Develop or change project capabilities or protected project meaning through governed workflows.
- **OPERATE:** Use an established capability for its accepted purpose.
- **DIRECT:** Make an explicitly authorized project change outside governed workflows.
- **READ-ONLY:** Undertake standalone information gathering or inspection without mutation or operational effects.

For GOVERNED work, a governed frame contains three structural elements.

| Element | Meaning |
|---|---|
| Target | The exact roadmap, change or improvement under consideration |
| Authorized entry | The workflow entry actually authorized by the owner |
| Authority provenance | Authentic owner direction and applicable approvals supporting the frame |

The authorized entry is not the same as current workflow progress.

A change that entered through Change Initiate can later be in Change Execute or Change Review without needing a new frame solely because the lifecycle has advanced.

Branch names, generated instructions, recorded history and successful validation do not independently establish owner intent or permission.

## Qualify the project-bundled extension

The Kit supplies `.pi/extensions/osgk.ts` and its compatible implementation in
that checkout; no separate OSGK package or bridge is required. Follow the
[agent integration qualification and legacy transition](pi-integration-agent.md).
Recognized consumer integrity or the exact source-development route qualifies
intended source. Actual loaded-extension inventory, trust and applicable native
source/session checks remain separate: correct files or one effective tool name
cannot establish a uniquely loaded instance or automatic delivery.

OSGK supplies no web tools. Independently selected research extensions remain
project-owned and are not inherited by isolated Stage 1. These selection changes
do not alter the authority, native history or instruction-delivery rules below.

## Automatic confirmation at human input

In the qualified Pi integration, confirmation guidance is delivered automatically for each eligible human input.

### Initial instruction delivery

When an ordinary human message is delivered, the extension prepares the appropriate Governance action using current project and session observations.

The selected instructions are privately projected into the first applicable model request for that human input.

The agent assesses each new owner message using the Governance instructions supplied by Pi. It does not need to run confirmation again whenever another message arrives.

Questions about ongoing work, formatting requests, factual inputs and workflow-local approvals generally leave an applicable qualified frame unchanged. The workflow handles action permissions separately from frame authority.

A genuine frame-authority change or an uncertain current context may require a new determination or recovery. Recovery uses authentic, still-applicable owner authority, not merely the latest question.

Depending on the request and applicable context, the agent may:
- Continue under the existing working mode or governed frame.
- Establish a new mode or frame.
- Validate an explicitly authorized change of direction.
- Ask one specific question when the intended action or necessary authority remains unclear.

The extension does not decide what the owner intended. It supplies instructions and mechanically qualified evidence for the agent's assessment.

### Later internal work

An ordinary tool call, model continuation or additional internal model request is not a new human message.

Once an eligible input has received its initial Governance delivery, the extension does not automatically inject another complete Governance body merely because the agent continues working.

The model relies on the project's stable Governance rules, current applicable conversation, qualified state evidence and relevant workflow instructions.

This avoids repeatedly serving the same dynamic instruction packet throughout one human turn.

The absence of a later packet is normal only when the required initial delivery and continuing context remain valid. Missing or uncertain essential context cannot be treated as successful healthy continuation.

### Clarification answers

An answer to an agent's clarification question is another ordinary human input.

For example:

> Agent: Is this request a new change or an update to the existing change?
>
> Owner: It's a correction to the existing change.

The agent interprets that answer with the preceding question and conversation.

There is no special phrase, one-use question marker or separate question-consumption protocol that must be satisfied before the answer can be processed.

A complete answer should resolve the identified ambiguity without restarting already settled work or asking the same question again.

### Steering and follow-up messages

Supported Pi steering or follow-up input may arrive through a path different from an ordinary `before_agent_start` event.

The adapter recognizes finalized delivered Pi user-message occurrences at the qualified request-context boundary.

Identical text in two separate delivered messages still represents two distinct occurrences.

A queued message that has not been delivered is not treated as current owner direction. Steering does not retroactively stop effects already underway before its supported delivery boundary.

## Stable policy and turn-specific instructions

OSGK separates stable Governance rules from the instructions selected for a particular human input.

### Stable Governance policy

The OSGK agents-block template maintains Frame Decision Rules and Working Mode Guidance. OSGK generates the effective root AGENTS.md copy from that template. These are not independently edited versions.

Governance action procedures supply the steps for each current decision and refer to the stable policy rather than reproducing it.

The running project must have the applicable policy actually available in its effective agent context. A source file being correct on disk does not prove that a running session has loaded that exact version.

Hosted projects normally load project policy when the session starts.

There is no automatic policy hot-reloading mechanism in this confirmation design.

### Turn-specific action instructions

The selected confirmation action supplies the practical instructions needed for the current determination, including relevant observations and references to canonical rules.

The normal automatic delivery happens once for the eligible human input.

The shared framework assembles these instructions; the Pi adapter handles delivery timing and association with the Pi session.

Stable policy must remain available alongside current conversation/results. No
routine policy reread or new loaded-policy receipt store is introduced.

When the rules a session loaded differ from
`.openspec-kit/templates/agents-block.md`, delivery continues. Each delivery
then starts with a warning that points the agent to the
template's Frame Decision Rules and Working mode guidance for the latest
instructions, and to regenerate `AGENTS.md` if it is out of date. The warning
grants no permission. Of the rules checks, only a session that never loaded the
OSGK managed block fails delivery; other failures are listed under
[Recovery classes](#recovery-classes).

During Kit self-development, a diverged session may therefore follow template
edits it did not load at start. For proof, explicitly inspect changed policy
or use an authorized fresh test session; do not treat a diverged session's
behavior as evidence about the loaded rules.
Generation does not lift candidate pause settings or authorize activation/reload.

### Why both matter

The stable rules provide common mode, authority and receiving-workflow obligations across continuing work.

The selected action handles the current assessment or validation.

Neither mechanism is a replacement for the receiving workflow's own admission, scope, approval, placement and evidence checks.

## The three confirmation actions

The `governance.confirm-frame` command selects one of three actions.

| Action | Purpose |
|---|---|
| `governance.establish-frame` | Establish a working state when no usable current determination exists. |
| `governance.continue-frame` | Assess and continue work when an applicable existing state is available, including evaluation of changed owner direction. |
| `governance.after-validation` | Supply immediate next instructions after a submitted state passes current semantic and source checks. |

There are four working modes but only three current confirmation actions.

The selected action is derived from the command's routing and validation rules. The agent does not select an action simply because a similarly named file exists.

### Establishing a state

Establishment requires a valid working mode and sufficient authentic owner direction.

For GOVERNED work, target identity, authorized entry and provenance are also required.

Missing information must be resolved through the appropriate question or safe inspection, not supplied by guessing.

### Continuing or changing a state

The agent evaluates the current owner input against the applicable previous state.

An informational follow-up normally retains the existing context.

A clear authorized change in mode, target or entry is validated against current facts.

An explicit DIRECT selection is respected as a mode choice without repeating a GOVERNED recommendation, although the exact project-changing effects still require sufficient informed approval.

A restriction, withdrawal or stop instruction takes effect immediately for affected work.

### After validation

A successfully validated state receives the matching after-validation instructions.

Validation does not automatically perform project work. It establishes the applicable state and passes control to the receiving workflow, which remains responsible for its own admission and effect authorization.

## Commands and submission

The repository-root command is:

`./osgk governance.confirm-frame`

On Windows, use `osgk.cmd`.

The command retrieves the currently selected confirmation action using available observations and any qualified Pi context.

### Establish a non-governed mode

For example:

```sh
./osgk governance.confirm-frame establish --mode READ-ONLY
```

### Establish a governed frame

A GOVERNED submission supplies an exact target, authorized entry and authentic provenance:

```sh
./osgk governance.confirm-frame establish \
  --mode GOVERNED \
  --target "example-change" \
  --entry "osgk-change-initiate" \
  --provenance "Owner requested a plan for example-change"
```

The command derives the target kind from the authorized entry and validates the state against current evidence.

An optional `--roadmap` value is accepted only when the governing semantic schema permits that relationship.

Arguments must be quoted and escaped for the actual shell. Do not interpolate untrusted owner text directly into a command.

The command supplies structural validation; the agent remains responsible for authentic owner authorization.

### Other commands

The pure catalog inspection utility is:

`./osgk actions catalog --json`

For the selected action:

`./osgk actions catalog --action governance.continue-frame --json`

Footer rendering is a separate, non-authorizing presentation utility:

`./osgk presentation render-footer --frame <path> --disposition <path>`

These utilities are not additional confirmation actions.

## Find an existing target locally

Use `./osgk actions facts --fact target.catalog` for concise discovery and add
`--json` when you need the full source audit or archive conflicts. Discovery
inspects the current checkout and present qualified same-repository registered
worktrees, including uncommitted markers. An unchecked-out local branch or fetched
remote ref is not an available target source. Missing registered checkouts are
reported separately from unsafe, foreign or unreadable sources. No fetch, checkout
or branch mutation occurs.

One row represents each identity; the audit retains every observed local copy,
marker digest, branch and archive conflict. No branch label means confirmed
presence in the available default checkout. If that checkout is unavailable,
default presence remains unknown. Local absence does not establish global absence
or prove that no archive exists elsewhere. Listing supplies evidence, not target
selection, permission or lifecycle readiness. Exact GOVERNED submission collects
and rechecks only the named kind/identity and its local placement, without titles
or an unrelated full catalog.

## Creating a target needs a separate GitHub check

Before creating a new change, improvement or roadmap identity, the agent follows
[the shared creation procedure](../standards/operations-and-handoffs.md#check-duplication-before-creating-a-target).
A complete observation covers the default branch, live branches and open unmerged
PR heads, including drafts. An exact active, archived or branch/PR match stops
creation for your reuse or disposition decision; it is not automatically checked
out or recreated. Incomplete access or changed source revisions stop creation.

A clean observation still requires the owning workflow's approval and placement
checks. Existing checked-out targets, ordinary continuation and existing-change
preflight do not run this scan and may continue when GitHub is unavailable.

## How OSGK uses Pi's session history

Pi already has a session record containing conversation and tool activity. **OSGK writes additional, custom entries into that same Pi session history** to track its own Governance-related activity. OSGK does not maintain a separate permanent history store or accepted-state database.

These custom records allow OSGK to identify which confirmation instruction was delivered, what Governance action was invoked and, subject to qualification, what earlier determination can inform the current human turn.

This should not be confused with lifecycle records. The canonical change plan, task ledger, review findings, acceptance and evidence remain in their existing repository-owned artifacts. Pi session records are supporting context, not a second authority source.

### The OSGK records

The extension can append records into Pi's existing session history using Pi's `appendEntry` mechanism. Examples include:

| Pi custom entry type | What OSGK records |
|---|---|
| `osgk.action` | A bounded Governance action invocation, including source and Pi session/tool correlation, relevant observations, immediate result and recording status. |
| `osgk.cgf-delivery` | A bounded receipt associating an automatic instruction preparation with its observed projection into model-bound context. |
| `osgk.cgf-failed` | A bounded diagnostic when the extension cannot reliably prepare or project the required automatic Governance instructions. |

A record's presence does not prove the model followed its instructions, that the provider accepted the final request or that the entry is durably saved to disk. These entries are evidence of the events and limitations actually observed by the adapter.

An `osgk.action` invocation uses the `osgk-action-invocation/v1` schema. It can include invocation/action/source identity, bounded declared inputs/facts, prior determination reference, immediate result, digest-only output and recording-status qualification. Large values may be represented by digests instead of full contents. The current applicable per-entry/projection size limit is 64 KiB of serialized UTF-8.

### How the extension connects a record to the right activity

The extension has access to Pi's session, branch and tool-call information. It passes a bounded selection of that information to OSGK's confirmation commands so that a returned result can be associated with the actual activity that produced it.

Internally, this connection is called the **Pi Bridge**. It is part of the installed OSGK extension, not another product, prerequisite or package. No one needs to install a separate bridge.

The bridge uses `OSGK_PI_ACTION_CONTEXT` for the current same-user Pi bash subprocess context and returns a structured `osgk-action-transport/v1` result. The CLI validates what it receives; the extension associates the validated result with the Pi tool call and relevant custom session-history entry.

The context may include Pi session and header identity, the current Pi session branch and ancestry, a tool-call or pre-model delivery identifier, the active worktree, source identity and any observed Paseo identity.

For a real tool invocation, native correlation requires a string tool-call ID
and a result reference naming that same call. Pre-model records instead use
`{sessionId, origin:"pre-model", deliveryId}` without a fabricated tool call/result.
The request-context hook removes only obsolete injected CGF messages from outgoing
requests, never native history or other instructions. Paseo's inspected display
mappings can expose persistent custom messages even with `display:false`; the
private request-only projection avoids that path, without claiming provider receipt.

### Confirmation in a Bash call

The qualified wrapper supports one canonical confirmation attempt per native Bash call. Standalone submission and unchanged output through `tee` remain supported. Extra output, redirection and indirect canonical execution that retain the wrapper’s qualified context use bounded private attempt/completion evidence, not a search through arbitrary stdout.

The existing canonical dispatcher establishes call/session/worktree/source-correlated attempt evidence **before semantic serving**. The writer supplies its matching completion. The wrapper associates it with the actual tool result and appends the existing native action record. Temporary transport exists only for that call and is cleaned up afterward; it is not accepted state, effect permission, native recording, provider receipt or disk-durability proof. No operator setup or extra confirmation call is needed.

Multiple attempts in one call, missing/conflicting completion or an unqualified association are reported as uncertain, not one successful transition or zero effects. Surviving native failure evidence prevents later recovery of an obsolete determination. Positively qualified parser refusal remains pre-serving; a shell pipeline cannot turn that CLI failure into success merely by hiding its exit status. A fully correlated target refusal with `archived-target-requires-owning-route`, `frame-target-invalid`, `target-entry-incompatible`, `establishment-entry-invalid` or `foreign-target-worktree` is also non-invalidating: it appends neither an `osgk.action` record nor an `osgk.cgf-failed` marker, so the earlier qualified state remains available. Every other semantic failure and every uncertain association still invalidates reuse. Ordinary unrelated Bash errors remain visible without invalidating otherwise qualified history.

The boundary is the qualified canonical ingress. Arbitrary activity outside it, detached/background execution and execution that discards the supplied context are not universally discovered or certified. Keep confirmation within the supported call lifetime. If context/source/native qualification is unavailable, stop affected work and use the existing recovery route; do not replay uncertain effects or treat a restart as repair.

### When earlier records may be reused

A prior record informs current work only when its session, source, worktree, branch/ancestry and relevant actual result/receipt conditions still match.

For ordinary tool invocations, a matching terminal Pi tool result must be available. For automatic pre-model delivery, applicable native projection receipts and delivery identifiers must match.

A validated changed determination supersedes the old contextual state even if the subsequent record append is uncertain. But uncertain recording restricts later reuse.

New sessions, forks and tree changes establish a fresh determination. Source drift,
missing or altered native results, or unverified startup also require fresh
qualification rather than presumed reuse. A Pi session resume or extension reload does not itself prove that earlier records are reusable.

The custom entries help OSGK maintain *continuity and truthful observations*. They do not create authority, permission, a new workflow phase or proof that governed work was accomplished.

### Current-result availability and uncertainty

After a valid native submission, the matching successful tool result normally
stays in the model context. The adapter keeps its tool-call reference and updates
it after validation, even if appending the history record is uncertain. When a
session compaction has summarized that result, the state qualifies only from its
single matching native `osgk.action` record, and only if the source, session,
worktree and kernel checks all still pass. The compaction summary text never
qualifies the state. Any other missing, altered, duplicate or errored current
result stops dependent continuation; it does not trigger another healthy
automatic packet.

Validation retires the old pre-model preparation without collecting a replacement.
Missing-mode Establish refuses before semantic serving and does not retire valid
context. A later non-governed determination replaces earlier governed context;
uncertain or unavailable recording still prevents reuse on a later human turn.

The wrapper supports one active Bash execution per native session. Overlap refuses
visibly rather than choosing an arbitrary latest result. Lost output is recoverable
only from the actual matching terminal result; unknown effects must not be replayed.
`historyRecorded` can be true, false or unknown, with separate reason and durability.
A failure can leave an entry visible in memory or occur after persistence.

Records exclude raw dialogue, shell commands, credentials, reasoning and transcript
copies. Oversize or incomplete context is unusable, not silently truncated into
reusable history. There is no OSGK history directory, expiry/quota/cleanup lock,
sequence allocator, accepted-state store or transaction/exactly-once guarantee.

### Same-user security boundary

Programs launched through the trusted Pi bash tool can receive the bridge's bounded context and may read or transmit it. The bridge is designed for trusted same-user execution; it is not a sandbox against hostile local code and it does not grant permission to modify the project.

## Instruction delivery and evidence

The Pi adapter projects dynamic Governance guidance privately into model-bound context.

It does not create an ordinary persistent Governance chat message.

A custom Pi delivery receipt can record observed preparation, source, session, worktree, delivery identity and projected body digest.

This provides evidence about the extension's local behavior, not provider acceptance or correct downstream model behavior.

When evaluating efficiency, distinguish:
- Instruction source size.
- Initial dynamic projection.
- Repeated stable system-prompt residency.
- Actual provider token processing and accounting.
- Whole-task outcome and resource usage.

A smaller instruction body alone does not demonstrate successful, cheaper or faster work.

## Within-turn continuation

The selected complete Governance procedure is supplied once for each eligible human message. If that turn uses tools, later model requests receive no injected Governance message while qualification passes, and no further complete procedure or semantic preparation. The Pi adapter still checks source, session, worktree, ancestry, system-prompt and native result/receipt evidence at each context boundary; a failed check delivers its existing failure notice. A validated state change replaces its frame. Authorized candidate edits keep the original frame, with no mid-turn guidance, as described under [source and recording failures](#source-and-recording-failures).

The managed project entry uses repository-root `./osgk governance.confirm-frame` (`osgk.cmd` on Windows) once only when no applicable Governance instructions were supplied for the current owner message. The returned action selects Continue, Establish or failure handling. A previous footer is not qualification, and clients without native integration cannot infer native continuity from manual retrieval.

## Manual confirmation and recovery

When automatic Governance instructions are absent, the agent can invoke:

`./osgk governance.confirm-frame`

from the repository root, or `.\osgk.cmd governance.confirm-frame` on Windows.

The agent follows this bounded route:

1. Retrieve instructions from the current repository root and follow the selected
   action. Repeated retrieval does not establish a missing mode.
2. If Establish is required, submit the complete authorized state using the
   [submission examples](#commands-and-submission). Resolve missing intent first;
   do not infer effect approval from a mode choice.
3. Follow the returned instructions and the receiving workflow's own checks.
   Inspect recording separately from semantic validation.
4. On source, native or serving failure or uncertainty, stop affected effects,
   inspect what actually happened and use qualified recovery. Do not replay an
   unknown effect, fabricate binding IDs or revive older permission.

The route uses only current source and context that are actually available.

If no verified Pi context from the extension exists, the command can still serve fresh instructions and validate explicit input, but it cannot automatically supply OSGK's Pi session-history entries or infer a previously established determination.

An unbound retrieval may therefore return Establish again.

Manual recovery is not a substitute for a loaded, functioning extension.

When native correlation is absent, the `History recorded: false` line gives the
most specific read-only Pi trust diagnosis available. With no Pi session it
keeps the generic trusted-wrapper message. With a Pi session it reports a saved
decline, the absence of a saved decision (including the worktree and suggested
parent for `/trust`), saved/global trust when the extension failed to load or
bind, or an unreadable trust status. Ask the owner to use Pi's `/trust` only for
a missing or declined decision, then start a new session; restart directly when
trust already covers the worktree. Never edit `trust.json`. Saved-decision
inspection cannot detect `--approve`, extension-provided trust or session-only
choices, so “no saved decision” does not assert that Pi treated the session as
untrusted.

### Recovery classes

An automatic failure names its code and, for a binding change, its cause:

`Automatic Governance instructions are unavailable (<code>[: <cause>]). Recovery: <class>. <fix>`

The class tells the agent what to do next. It is advice, not permission, and
the extension never retries automatically.

| Class | What the agent does |
| --- | --- |
| `retry-safe` | Rerun the command once, alone. |
| `re-establish` | Re-establish once with `./osgk governance.confirm-frame` under current owner authority. If the same code and cause recur, treat it as `stop`. |
| `new-session` | Report it; the work needs a new session in the governed worktree. Examples: the rules were never loaded, the session or worktree changed, or the runtime code changed under a running process. |
| `owner-action` | Ask the owner, for example to repair Pi settings or to say whether an interrupted command should continue. |
| `stop` | Stop dependent work and report it, for example a delivery over 64 KiB or a history over 4096 owner messages. |

A receipt uncertainty that follows an earlier failure in the same uncertain
period names the first failure (`Follows from <code>[: <cause>]`) and takes
its class. Other later failures name no origin. A recorded determination or a session reset clears the
origin.

The table in `.openspec-kit/pi/package/extensions/index.ts`
(`FAILURE_RECOVERY`) is the source; this section summarizes it.

### Correcting rejected input

`./osgk actions --help` and operation help show supported inspection commands
without semantic serving or a native history append. Unsupported inspection
operations/options and missing values report a proven refusal before dispatch,
with the supported correction. For example, replace `actions invalid` with
`actions --help`, then choose a listed operation under current permission.
These inspection commands create no confirmation attempt; their harmless parser
refusal does not reset otherwise qualified confirmation history. Source/fact
loading failures are not parser refusals and must not carry that assurance.

The qualified parser refusal must match its explicit transport marker, actual
session/tool call/worktree and current source. Only then can the adapter preserve
prior qualified history, return a tool error and omit an action/determination entry
for that rejected attempt. Earlier automatic-delivery receipts are not erased.
Missing, foreign, stale or unavailable refusal evidence makes history uncertain.
An error code or empty effects list alone does not prove this boundary.

A positively verified pre-serving argument rejection can establish that the rejected command did not create a new determination, serve an action or request a Pi session-history append.

Only after that exact boundary is established, and with sufficient current permission, may a corrected-input submission be appropriate.

A parser error message by itself does not prove the absence of every previous effect.

### Source and recording failures

An agent continues authorized Governance source edits without stopping merely
because the source fingerprint changed. After a qualified delivery, the adapter
retains the original source-bound frame. Edited rules do not become governing
instructions. No mid-turn candidate-edit guidance exists: within the same owner
turn, edits stay candidates and nothing is delivered about them. On the next
owner message the adapter's preparation reports and qualifies the source
change and adopts current source; if the loaded rules then differ from the
template, the [divergence warning](#turn-specific-action-instructions) points the
agent to the current template.

When source changed within the turn, apply these attribution rules as reference
text, whether you notice the change yourself or the next owner message's
preparation reports it:

1. Use native edit results, actual diffs and the approved scope to determine
   whether these are your own authorized edits. If so, continue the same work
   under the existing instructions and authority. Do not re-establish
   or require another owner message solely because of those edits.
2. If changes are unexpected, outside scope, unattributed or uncertain, stop
   dependent work and qualify the change. A hash, successful write or tool-call
   time window alone does not certify authorship or authorization. The adapter
   supplies evidence; it does not make that semantic judgment.
3. Keep applying current restrictions and native guards. Missing kernel,
   session/worktree, receipt or current-state-result evidence is still a real
   qualification failure. Candidate instruction files can be incomplete during
   editing without replacing the intact instructions already delivered;
   unavailable candidate identity is disclosed without inventing a hash or
   unsafe reads.

Fresh preparation for ordinary input, correlated steering/follow-up input,
explicit fresh confirmation or a new/reloaded session qualifies the then-current
source. This retires obsolete delivery and replaces stale preparation; new
semantic submission still requires applicable source qualification. If adopting
source B discards state established under A, the result reports both identities
after `Working mode: not established`. Reconstruct from the owner's
still-applicable authority without asking for an unchanged sufficient grant
again. Source changes grant no permission. Failed initial/fresh source
qualification retains the distinct `osgk-context-source-changed` diagnostic;
it does not certify successful delivery or automatic recovery.

Contract consumers can inspect optional nullable `sourceChangeReset` in the
[history context](../config/agent-actions/schemas/action-history-context.schema.json)
and [working result](../config/agent-actions/schemas/working-confirmation-result.schema.json).
Its `{from, to}` values retain full identities; the summary displays only their
first eight characters. Older records may omit it. The history projection uses
`null` when no determination was discarded solely for a source mismatch, and
clears the reason when a later current-source determination, observed null state,
or uncertain projection applies. Neither the field nor its message carries the
old determination across the source change.

Editing extension code does not reload the running extension or guarantee a
coherent set of imported candidate modules. Continuing authorized source edits
does not certify the edited implementation as governing runtime. Qualify an
appropriate reload or fresh process before relying on it. Long or irreversible
operations should use a qualified runtime that is not being edited concurrently.

On missing, stale, altered, duplicate or uncertain essential context:
- Stop affected work.
- Inspect the precise failure and any known effects.
- Recover using qualified fresh instructions or actual Pi results where possible.
- Do not fabricate binding identifiers, replay unknown effects or reinstate old permission.

Safe inspection necessary to understand the failure may continue even when
frame-dependent implementation is paused. Do not repeatedly call confirmation
without new evidence. The bounded diagnostic names the failing phase and cause,
attempt/completion presence, interruption and semantic/recording facts. `unknown`
means unestablished, never absent or safely unserved.

A `loaded-definition-mismatch` means the running process's definitions disagree
with edited source/configuration. Preserve edits, inspect the mismatch and qualify
a reload or fresh process before fresh native confirmation. Do not reset history,
automatically restart another agent, or treat successful unbound CLI validation as
proof that the running Pi adapter recovered.

Abort and timeout are distinct. Bash timeout is in seconds and passes to Pi
unchanged. An interruption after an observed attempt can leave serving unresolved;
a validated semantic result can coexist with an uncertain append or unknown disk
durability. Neither case grants replay permission.

Successful semantic validation and durable recording must remain distinct in any report.

## Declaration and control return

Confirmation determines the applicable working context.

The [Shared workflow rules](../standards/workflow-rules.md) own the complete pre-mutation state declaration, required final footer and specified whole-response exceptions.

The optional footer renderer formats supplied validated data. It does not perform mode selection, establish authority or replace workflow checks.

## Source maintenance and generated views

The confirmation rules, procedures and action definitions have different canonical owners.

| Content | Canonical source |
|---|---|
| Working modes, governed frame and mode guidance | `.openspec-kit/templates/agents-block.md` (maintained); root `AGENTS.md` (generated effective copy) |
| Establish and Continue procedures | `.openspec-kit/config/agent-actions/governance/procedures/` |
| Action facts and rule references | `.openspec-kit/config/agent-actions/governance/*.yaml` |
| Routing and state submission | `.openspec-kit/config/agent-actions/governance/command.mjs` |
| Shared action serving and validation | `.openspec-kit/lib/agent-action-runtime/` |
| Within-turn reminder wording (passive, not delivered) | [Passive Governance-family source](../config/agent-actions/governance/procedures/within-turn-reminder.md) |
| Pi delivery and custom session-history integration | `.openspec-kit/pi/package/extensions/index.ts` |
| Authored explanation | This guide |
| Generated action and journey views | `.openspec-kit/docs/action-families/` and the applicable generated catalog files |

After an authorized source change, regenerate applicable managed policy and action views using the existing generator:

`node .openspec-kit/bin/generate-agent-action-catalog.mjs`

Use its `--check` mode to detect stale generated output without changing it.

The generated action-family pages are inspection products, not independently authored sources of policy.

Regeneration does not automatically reload existing Pi sessions, grant activation or qualify live-model behavior.

## Self-development limitation

When OSGK is used to modify itself, the current Pi extension may read executable runtime helpers and Governance policy directly from its active checkout.

A released extension version does not necessarily freeze those checkout sources.

In-place edits may cause source-integrity refusal. An edit to the Governance
rules template no longer refuses: the session continues with the divergence
warning described in [Turn-specific action instructions](#turn-specific-action-instructions).

Source development must therefore distinguish actual governing dependencies from experimental files. See the source repository's [Pi extension development guidance](https://github.com/Domestic0641/openspec-governance-kit/blob/main/README.md#source-pi-extension-development).

A separate test session can help assess an experimental candidate. It does not automatically solve canonical governed-worktree placement or guarantee complete separation of the live governing environment.

## Related references

- [Getting Started](getting-started.md)
- [Agent action framework](agent-action-runtime.md)
- [Pi extension](../pi/package/README.md)
- [Frame Decision Rules](../templates/agents-block.md#frame-decision-rules)
- [Shared workflow rules](../standards/workflow-rules.md)
- [Generated Governance action views](action-families/governance.confirm-frame/README.md)
- [Governed Git lineage](governed-git-lineage.md)

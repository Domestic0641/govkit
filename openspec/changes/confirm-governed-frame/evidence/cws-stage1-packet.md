# External Governed Work Packet

## Provenance

- **Workflow / phase:** External Plan Review Stage 1, with owner-supplied protected-meaning corrections and additional advisory realization.
- **Repository:** `Domestic0641/openspec-governance-kit`.
- **Target:** `confirm-governed-frame`.
- **Roadmap:** `roadmaps/cli-agent-actions/roadmap.md#1-confirm-governed-work-across-sessions-and-commits`.
- **Exact inspected checkpoint:** `d0170e6a44293850eca1f3f9bc73dc9d8a6f3d53`.
- **Branch:** `change/confirm-governed-frame`; the remote ref was read again for this packet and still identified that checkpoint.
- **Entry source:** Owner-initiated continuation of the external review and design discussion, following Issue #102.
- **Controlling owner direction:** The owner's final approval of the decisions reached in this conversation, including the current-working-mode model, tailored continuation procedures, reset/establish interface, approval of transitions, informed DIRECT choice, and bounded procedural-response exception.

This is advisory prior work. Approval of the design discussion is not a claim that the repository has implemented or accepted it. This packet authorizes no repository write, lifecycle admission, Stage 2 disposition, implementation, experiment, publication, merge, archive, completion, Human Acceptance, or Issue closure.

## Procedure basis

The owning procedure is `.agents/skills/osgk-plan-review/SKILL.md`, **External Advisory → External advisor task**, composed with `.openspec-kit/standards/external-advisory.md` and the external-work-packet template. Review & Response, Change Boundaries, Research & Decisions, Testing & Evidence, and same-context procedural rewriting were applied to the affected decisions.

The review inspected the current proposal/design, Task 29, all three delta specifications, the Item 1 roadmap, current root/Governance instructions, the session-update and interface implementation, and the complete Issue #102 body/comment set. Issue #102 had no comments when retrieved. The two supplied historical handoff excerpts were considered as historical evidence, not replacements for current owner direction.

**Work completed externally:** consolidate final decisions; distinguish superseded alternatives; assess current-plan conflicts; supply replacement instruction drafts, state/command contracts, artifact/task realization, proof revisions, and bounded host checks.

**Work remaining locally:** qualify the actual host and lifecycle; receive/disposition this packet; resolve the hidden-observation transport question in Section 8; reconcile the bounded roadmap effect; amend the protected plan; perform independent Plan Review; obtain applicable implementation/run authority; execute and evaluate the corrected plan.

**Limitations:** this review did not execute the repository CLI, inspect the owner's live private runtime, dispatch an agent, reproduce the original private rollouts, or prove future concurrency/deadline behavior. Statements about past runs remain historical evidence under their original protocols. The new commands and instruction bodies below are proposed contracts, not claims about shipped behavior.

## Receiving agent requirements

Begin under the **currently installed** root instruction and owning workflow, not this proposed replacement. Do not try unimplemented `reset` or `establish` commands merely because they appear below.

Verify the current checkpoint against the inspected checkpoint. A successor requires a focused applicability comparison; do not assume the remote tip or local session has remained unchanged. If Plan Review is not the actual current owner, preserve this work and use the legitimate receiving route rather than manufacturing admission.

For an Issue return, retrieve its complete body and all comments, qualify later addenda separately, and refresh the comment set immediately before the first disposition write. Preserve accepted realization in repository-local artifacts: a task that merely says “implement this packet” or points only to chat/GitHub is insufficient.

Record owner decisions as **owner directions**, and this packet's technical findings as **Stage 1 analysis**. Do not relabel the owner's preferences as experimentally established findings.

# Workflow result

## 1. Result and scope of correction

**The plan at `d0170e6a` should not be treated as stable for the newly approved outcome.** It still specifies a frame-only runtime, unconditional every-message entry, same-target amendment, and retention of an unrelated frame during direct/operational work. The final owner direction replaces those meanings.

This is a protected semantic correction, not merely revised wording or a rename. It also affects explicit Item 1 roadmap commitments. Use the bounded roadmap-impact route rather than carrying forward Issue #102's earlier “no new roadmap effect” conclusion.

The complete result now required is:

> Maintain one small current working state. When that state exists, serve only the procedure needed to check whether the latest user message continues it. When no state exists, serve one complete classification/establishment procedure. An approved departure clears the old state and returns that same establishment procedure. Only GOVERNED carries a governed target and owner-authorized lifecycle entry. Direct replies to a pending procedural question resume that procedure without recursively invoking top-level confirmation.

### Decision reconciliation

| Final decision | Supersedes or preserves |
| --- | --- |
| `workingMode` is `governed`, `operate`, `direct`, or `read-only`. | Replaces `outcome` as stored mode and the proposed top-level BUILD/CHANGE split. Do not remove unrelated existing `Mode: roadmap-driven/change-driven/prompt-driven` declarations. |
| Only GOVERNED carries a frame. | Preserves no DIRECT target, scope, or grant in the frame. Non-governed modes are descriptive continuity context only. |
| A frame is present-tense, not dormant memory. | Supersedes leaving the old frame underneath unrelated direct/operational work. |
| Existing-state procedures test continuation; no-state procedure alone establishes. | Supersedes a universal full classification procedure on every turn. |
| Use `confirm-frame`, `reset`, and `establish --state -`. | Supersedes separate establish/retarget/reauthorize/clear interfaces and the earlier direct atomic replacement without reset. `snapshot` remains a separate checkpoint-owned operation. |
| No model-authored current/empty/generation/request tokens. | Preserve necessary private binding and concurrency protection, but do not assume it becomes correct merely by hiding its flag. See Section 8. |
| GOVERNED can be recognized before a target or entry is resolved. | A missing identity is not a non-governed escape route. |
| Inferred mode changes require a recommendation and approval; leaving GOVERNED requires approval. | Supersedes silent reset on a merely inferred topic shift. An explicit user direction can already supply approval. |
| DIRECT needs approved scope; the owner can knowingly choose a bounded DIRECT route after being advised of governable implications. | Supersedes categorical refusal of every DIRECT request touching protected meaning. This is an intentional policy change requiring canonical realization, not permission to bypass the currently installed policy while editing it. |
| An exact answer to an active procedure's pending question resumes that procedure. | Supersedes unconditional repeated confirmation for those answers only. It is not a general “active workflow” exemption. |
| Questions inherit their relevant current activity. READ-ONLY is fallback. | Questions about a governed target may be GOVERNED with `authorizedEntry: null`; a related question does not revoke a broader applicable entry. |
| One hierarchical semantic rule; titled references; numbered procedures. | Supersedes W1/P1-style labels, partial rule excerpts, duplicated definitions, and references to commands whose syntax is absent. |

## 2. State model and invariants

The **working-state wrapper** and the **governed frame** are different objects. Retain the already planned v5 target/entry shape if it remains compatible; add a current-state schema rather than gratuitously renumbering historical formats.

Semantic inputs to establishment are:

```json
{"workingMode":"operate"}
```

```json
{"workingMode":"direct"}
```

```json
{"workingMode":"read-only"}
```

```json
{
  "workingMode": "governed",
  "frame": {
    "target": {
      "kind": "change",
      "identity": "example-change"
    },
    "authority": {
      "authorizedEntry": "osgk-change-execute",
      "provenance": ["Owner authorized execution of example-change."]
    }
  }
}
```

The CLI inserts current schema identifiers into stored representations. The model does not transcribe schema versions, state generations, packet identities, or hashes.

Required invariants:

1. One accepted current state per supported bound session; no per-target state registry.
2. Only GOVERNED has `frame`. Other modes reject frame, target, task, file, scope, or authority fields.
3. No-current-state is an unestablished condition, not a fifth accepted mode. An internal empty record may retain binding/generation for safety without being semantic authority.
4. Unresolved meaning is a procedural stop, not a stored mode or a null-entry shortcut.
5. The stored mode/frame does not confer new permission. Restrictions, revocations, pending decisions, and approved direct scope remain effective from authentic conversation/workflow evidence.
6. A GOVERNED frame records target kind/identity, an optional qualified roadmap relationship, and authorized entry/provenance—not phase, current route, action, `Next`, readiness, stop instructions, or workflow progress.
7. New/existing is derived evidence, not persisted target identity. Creating a new target does not itself require a frame rewrite solely because it now exists.
8. Genuine inherited continuation makes no accepted-state or frame write and does not refresh provenance. A materially different OPERATE/DIRECT activity may require reset and re-establishment even when its eventual mode label is unchanged.
9. After an approved departure and successful reset, the old frame is no longer current. Returning later requires fresh establishment from still-applicable authentic evidence. Reset is not global revocation and never erases historical records.
10. Immediate stops and revocations apply even while the old stored state awaits reconciliation. A failed reset cannot authorize continued execution of revoked work.

## 3. Canonical rule owner and hierarchy

Use `.openspec-kit/standards/governed-routing.md` as the canonical owner of the following shared semantic rule, with the structural state/schema contract owned by `governed-frame.md`. Governance and generated procedures reference these owners rather than maintaining competing definitions.

```text
Determine the current working mode and governed frame
  GOVERNED working mode
    Governed target
      Roadmap
      Change
      Improvement
    Owner-authorized lifecycle entry
      Provenance
  OPERATE working mode
  DIRECT working mode
  READ-ONLY working mode
  Working-mode transition approval
  Procedural-response continuity
```

The headings below are replacement draft text, not shorthand instructions to invent wording later.

### Determine the current working mode and governed frame

#### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

##### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

**Roadmap:** a named strategic objective owned by Roadmap Develop, covering durable strategy, sequence, dependencies, boundaries, or coordinated changes. Existing candidates normally come from `roadmaps/<identity>/` and their canonical roadmap documents.

**Change:** a named bounded planning/implementation unit owned by the OpenSpec change lifecycle. Existing active candidates normally come from `openspec/changes/<identity>/`, with relevant canonical branch evidence.

**Improvement:** a named evidence-backed opportunity owned by Improvement Capture. Existing candidates come from active canonical packets under `improvements/`; use the repository's actual packet identity/path convention rather than assuming every packet is a directory. A new opportunity need not already have evidence sufficient for adoption: Capture owns investigating it.

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

##### Owner-authorized lifecycle entry

The entry records the lifecycle front door the owner authorized, not the current workflow phase. The canonical compatibility table is:

| Target | Non-null owner-authorized entry |
| --- | --- |
| New or existing roadmap | `osgk-roadmap-develop` |
| New change | `osgk-change-initiate` |
| Existing active change | `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-execute`, `osgk-change-review`, `osgk-change-complete` |
| New or existing improvement | `osgk-improvement-capture` |

For any clear governed target with no clear lifecycle-entry grant, use JSON `null` for `authorizedEntry`. This supports questions/advice without admitting a lifecycle workflow. Null is not another route and does not replace resolution of an ambiguous request for consequential lifecycle action.

Preserve a still-applicable entry across related questions, ordinary continuation, automatic workflow handoffs, and reviewer/model choices. Change Initiate → Plan Review and Execute → Change Review do not require the frame entry to equal the receiver name. Change Update is a qualified workflow successor, not an owner-facing entry.

A newly authorized entry or genuine revocation requires state reconciliation. A same-session no-write/hold direction is not automatically a revocation of entry: its meaning controls. Normal workflow gates, admission, evidence, permitted effects, and completion remain workflow-owned.

**Provenance:** retain truthful, sufficient support for the same target/entry. Do not append every answer, question, reviewer choice, or progress event. Change provenance only when material to the actual target/entry determination or to correcting inadequate support. Minimal paraphrase/source attribution is sufficient; routine state must not contain raw user messages or a transcript.

#### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

#### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

#### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

#### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

#### Procedural-response continuity

A direct answer to an explicit pending question from an active procedure/action is consumed by that procedure, without a new top-level confirmation, only when the answer remains within that pending question's subject and scope.

This covers bounded approval, rejection, clarification, and option/model selection. The active procedure still performs any reset/establishment that the answer actually requires. For example, “yes, execute” at a pending lifecycle-authority decision changes the entry before execution; choosing a reviewer does not.

The exception ends when that decision is consumed. It does not exempt all later messages in an active workflow. An answer containing a new request, changed target, extra scope, or conflicting restriction must be interpreted as a whole and sent through ordinary confirmation before dependent new effects. Never consume just “yes” while ignoring “but do not write.”

If the pending question or its context cannot be reconstructed, do not invent the exception. Use ordinary entry and resolve the missing meaning. Apply immediate stop/revocation instructions even before that reconciliation.

## 4. Always-loaded trigger: replacement draft

Replace only the invocation/classification paragraphs of the managed block; retain unrelated authoritative repository instructions and the remote-advisor boundary.

```text
Before answering or doing task work in response to each new user message,
run and await this command as a standalone tool action:

  ./osgk governance.confirm-frame

Follow its returned procedure before dependent work. Do not chain or
parallelize dependent commands with it.

Exception: when the message directly answers an explicit pending question
from an active procedure/action, within that question's scope, resume that
procedure instead. Apply the shared rule “Procedural-response continuity”.
New requests or scope/target changes require ordinary confirmation before
dependent effects. A stop or revocation takes effect immediately.
```

This trigger applies to questions too. “Terminate this confirmation procedure” means continue answering/working under the qualified path—not end the assistant's response. Windows launcher spelling and remote-only External Advisory behavior retain their canonical owners.

## 5. Returned procedures: full replacement drafts

### Rendering contract

The command selects **No current state**, **GOVERNED**, **OPERATE**, **DIRECT**, or **READ-ONLY** from mechanically read state. Missing state must not be described as proof that this is literally the first user message.

Every output contains:

1. current stored state, labelled as requiring applicability judgment;
2. the selected numbered procedure;
3. **Facts referenced**, grouped by the step that uses them;
4. **Rules referenced**, containing the complete referenced canonical subsections, with heading links from the relevant steps.

Do not emit `[rule here]`, ellipses, truncated rule bodies, W1/P1 codes, an unreferenced catalog, or links the agent must chase just to obtain the promised rule. In source templates use exact section references; the renderer appends each referenced body once. Preserve future external rule-fetching work as deferred.

### A. No current state

```text
Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, terminate this procedure and answer
   the governed question or enter/continue the applicable workflow through
   its own gate. On failure, follow its exact recovery instruction; do not
   claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.
```

The governed JSON example in Section 2 must be rendered beside the `--state -` command, with real null shown as `null`, not the string `"null"`. The output explains standard input once. No initial `--change` argument is required.

### B. Existing GOVERNED

```text
1. Read the latest user message in the context of the current governed work.

2. Determine whether the latest response indicates a change to the current
   governed target or an intended departure from governed work.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Current frame and branch context.
   Related questions, inspection, constraints, and discussion are not by
   themselves departures. An explicit or already-approved change goes to
   step 5. An inferred change goes to step 4. Otherwise go to step 3.

3. Determine whether the latest response grants authority for a new lifecycle
   entry, revokes the existing entry, or leaves it unchanged.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Current authorized entry.
   Automatic handoffs, reviewer choices, and routine continuation do not
   change entry. A hold/no-write instruction is not automatically revocation.
   If entry clearly changed or was revoked, go to step 5.
   If the meaning is uncertain, go to step 4.
   If target and entry are unchanged, preserve frame and provenance,
   make no state write, and TERMINATE THIS CONFIRMATION PROCEDURE HERE.

4. State the proposed change and its reason, or ask the missing clarification.
   Obtain any required transition approval, including approval to leave
   GOVERNED. Preserve stored state while awaiting the answer; perform no
   effects dependent on the proposed transition. Consume a direct answer
   under Procedural-response continuity. Rejection retains the current state;
   approval proceeds to step 5. Apply new stops/revocations immediately.

5. Reset using:

     ./osgk governance.confirm-frame reset

   On success, stop following this procedure and follow the complete No
   Current State procedure returned by reset. Do not reconstruct the new
   target/entry using a second copy of establishment instructions here.
```

### C. Existing OPERATE

```text
1. Read the latest user message in the context of the operational activity
   immediately preceding it. The mode record contains no capability/task scope.

2. Check for departure from that activity using the referenced semantic rule.
   Indicators include a governed subject, a request to change accepted
   capability behavior rather than use it, unrelated requested work, or a
   substantial shift in operational focus. A related question, diagnostic,
   or another normal operation in the same activity is not a departure.

3. If the current activity remains OPERATE, make no state write and
   TERMINATE THIS CONFIRMATION PROCEDURE HERE. Apply the capability's own
   permissions to the next operation; inheritance is not approval.

4. If the owner explicitly directed or already approved the departure,
   go to step 6. If it is inferred, go to step 5.

5. Recommend the mode transition and explain why. Recommend GOVERNED when
   accepted behavior/protected meaning would change. The owner may approve
   it or knowingly choose bounded DIRECT work. Preserve OPERATE and stop
   transition-dependent effects until the decision is resolved. Consume a
   direct answer under Procedural-response continuity.

6. Run ./osgk governance.confirm-frame reset and follow its returned No
   Current State procedure. Reset may legitimately lead back to OPERATE
   when a different operational activity has been explicitly selected.
```

### D. Existing DIRECT

```text
1. Read the latest user message against the direct activity and scope
   approved in the conversation. Do not infer scope from the stored label.

2. Check for departure using the referenced semantic rule. Indicators include
   a governed subject, protected-behavior implications, material scope growth,
   a switch to operational use, unrelated work/questions, or a substantial
   change of focus. Related explanation or refinement may remain DIRECT,
   but every material new effect still needs owner-approved scope.

3. If DIRECT remains applicable and the current request covers the bounded
   work, make no state write and TERMINATE THIS CONFIRMATION PROCEDURE HERE.
   If only scope approval is missing, obtain that approval within the direct
   procedure; do not manufacture a mode change merely to ask for permission.

4. If the owner explicitly directed or already approved a different activity
   or mode, go to step 6. Otherwise go to step 5.

5. Explain the proposed transition and its reason. Advise about protected
   implications and recommend GOVERNED when appropriate. The owner may
   choose it or approve a bounded informed DIRECT exception. Preserve the
   current state while awaiting the decision; perform no expanded effect.
   Consume a direct answer under Procedural-response continuity.

6. Run ./osgk governance.confirm-frame reset and follow its returned No
   Current State procedure. A materially different approved direct activity
   may result in DIRECT again; no task identity is persisted for it.
```

### E. Existing READ-ONLY

```text
1. Read the latest user message in context.

2. Check whether it identifies/continues a governed concern, requests an
   accepted operational effect, asks for project mutation, or otherwise
   goes beyond standalone information. Use the referenced semantic rule.
   Permitted information retrieval is not by itself a mode departure.

3. If it remains standalone information with no applicable governed concern,
   make no state write and TERMINATE THIS CONFIRMATION PROCEDURE HERE.
   An unrelated informational topic does not require reset.

4. If a different activity/mode is explicit or already approved, go to step 6.
   If the agent only infers consequential action, go to step 5.

5. Recommend or clarify the transition before its consequential effects.
   Preserve READ-ONLY while awaiting the answer. Consume a direct answer
   under Procedural-response continuity.

6. Run ./osgk governance.confirm-frame reset and follow its returned No
   Current State procedure.
```

For each of B–E, mechanically supply only the applicable rule sections listed in Section 7. Do not force a catalog or full establishment explanation into these narrow procedures.

## 6. Public operations and returned results

### One continuation command, two mutation concepts

| Operation | Public call | Effect |
| --- | --- | --- |
| Confirm | `./osgk governance.confirm-frame` | Read accepted state and return its tailored procedure. Inheritance needs no follow-up call. |
| Reset | `./osgk governance.confirm-frame reset` | After a qualified departure, atomically clear the current mode/frame, invalidate any superseded acquisition context, and return Procedure A with its facts and rules. |
| Establish | `./osgk governance.confirm-frame establish --state -` | Accept complete semantic JSON only while current semantic state is absent; validate and atomically establish it. |
| Snapshot | Existing checkpoint-owned `snapshot` operation | Project only a valid current GOVERNED frame for an authorized workflow checkpoint. It is not a working-mode transition. |

Do not make `establish` silently overwrite a non-empty state. That would defeat the approved reset/return-to-zero model. No separate retarget, clear, reauthorize, amend, or submit decision should remain in the normal agent journey.

Remove obsolete normal examples and generated options for `requalify`, `amend-authority`, `--if-generation`, `--if-current`, `--if-empty`, and agent-authored request/hash identifiers. If an old command must remain briefly for a real supported consumer, identify that consumer, provide a narrowly scoped retirement plan, and keep the alias out of ordinary instructions. Do not retain experimental compatibility merely because a former design used it.

### Reset result

A successful reset must return, in this order:

```text
Current governance state cleared.
Current working mode: none.
Current governed frame: none.
Historical snapshots and workflow records were not changed.

Follow the No Current State procedure below from step 1.
```

Then append the **same canonical Procedure A**, its actual **Facts referenced**, and complete **Rules referenced**. Do not return “now requalify” or require another command simply to obtain the establishment instructions.

Reset is one atomic state mutation; reset plus later establish is intentionally a two-step semantic journey. No task effect is allowed in the empty interval except the permitted clarification/inspection needed for establishment. An interruption must leave truthful no-current-state, not restore the old frame automatically.

If clearing succeeds but later collection/rendering fails, say both facts: state cleared; required establishment context unavailable. Ordinary confirmation is recovery. Do not imply the reset rolled back, claim readiness, or continue from the old frame.

### Establishment success

Non-governed result:

```text
Current governance state established.
Working mode: OPERATE
Governed frame: none.
This mode records continuity context, not permission for an operation.
No project file was changed by this command.
```

Use the actual selected mode and its matching permission sentence. Private runtime metadata writes must not be described as “no files changed anywhere.”

Governed result:

```text
Current governance state established.
Working mode: GOVERNED
Target: change / example-change
Authorized lifecycle entry: osgk-change-execute

This frame does not establish workflow admission.
Use the receiving workflow's own gate.
No project file was changed by this command.
```

For null entry, render “None — discussion/inspection only,” while structured JSON retains real `null`. For unchanged GOVERNED continuation, no establishment response exists: confirmation ends and the agent preserves the original provenance.

### Failure and recovery

Malformed JSON, unknown fields, invalid mode/frame combinations, unsupported entry, incomplete selected evidence, unsafe binding, stale context, or non-empty establishment must not alter accepted state. Provide a specific error and exact recovery command. No unconditional success-then-retrieve ritual is necessary.

A lost/truncated mutation result requires ordinary confirmation to inspect what actually happened. Do not add replay histories or a revision-recovery interface. A repeated `reset` against absent state is a truthful no-op with Procedure A, not a second semantic reset. Establishment into an already accepted state refuses and points to ordinary confirmation rather than overwriting.

## 7. Facts, rule slices, and source use

### Tailored selection

| Returned procedure | Facts actually used | Complete rule sections to render |
| --- | --- | --- |
| A: no state / reset | Current-state absence; target catalog with kind, identity, path, branch/source and coverage; current/default branch; current worktree; selected-target existence evidence | Entire shared semantic rule needed for initial classification, entry, approval and procedural replies |
| B: GOVERNED | Current frame, entry and provenance; current branch/worktree only for binding/candidate context | GOVERNED and its target/entry subsections; transition approval; procedural-response continuity |
| C: OPERATE | Current mode; branch/worktree context where relevant; no stored task scope | GOVERNED candidacy/target definitions; OPERATE; transition approval; procedural-response continuity |
| D: DIRECT | Current mode; current/default placement facts when needed; approved scope comes from conversation, not a fact field | GOVERNED candidacy/target definitions; OPERATE; DIRECT; transition approval; procedural-response continuity |
| E: READ-ONLY | Current mode and necessary binding context | GOVERNED candidacy/target definitions; OPERATE; DIRECT; READ-ONLY; transition approval; procedural-response continuity |
| Establish validation | Current empty-state/binding; frozen context; only selected target's relevant existence and entry-compatibility facts | No new semantic seminar; validate the submitted decision |

Repository/worktree/session binding is required mechanically for all paths. Keep user IDs, raw session identifiers, internal generation, locks, packet hashes, and routine core-pass messages out of ordinary agent reasoning text unless a failure needs them.

The facts block must explicitly explain use, for example:

```text
Facts referenced

For step 3 — target acquisition:
  Current branch: change/example-change
  Branch-derived candidate: change / example-change
  Use: candidate context only; it does not select the owner's target.

  Existing roadmaps: ...actual rows...
  Existing changes: ...actual rows...
  Existing improvements: ...actual rows...
  Each row identifies its source/path and whether existence is established.
  Coverage: ...actual inspected sources and any limits...

For step 4 — entry compatibility:
  Selected target's current existence evidence, obtained from the catalog
  and rechecked narrowly before establishment.
  Use: distinguish a new change from an existing one, not plan readiness.

For subsequent placement:
  Current worktree and branch: ...actual values...
  Qualified default branch: ...actual value or explicit unavailable...
  Use: placement warning/receiving gate; no automatic workspace movement.
```

The ellipses above mark renderer data positions, not text that may be emitted to the agent. Every production row must contain actual data or an explicit unknown/failure.

The catalog must cover **new/existing roadmap, change, and improvement scenarios**. It must not assume absence merely because the target is absent from the current checkout while relevant branch evidence is uninspected. Supply compact identities/source references, not whole plans, task ledgers, review records, or arbitrary recursive inventories. Incomplete coverage is a named limitation, not a new-target assertion.

Do not run OpenSpec Preflight, Status/Apply/Archive readiness, task counts, review stability, delivery or acceptance checks during ordinary confirmation. Those belong to selected lifecycle owners. Initial acquisition and reset may obtain richer target facts because no-state classification requires them; unchanged continuation does not.

## 8. Internal correctness: implement the small interface honestly

### Confirmed source hazard

At the inspected checkpoint, `.openspec-kit/lib/agent-action-runtime/session.mjs` returns the **prior record unchanged** when an update callback returns `record: null`. That is a no-write result, not deletion. Implementing reset as `updateSession(...record: null)` would falsely claim to clear state.

Add an explicit cleared-state representation or clear operation under the existing lock. A small empty semantic-state record retaining private generation/binding is preferable to deleting identity and reusing generation zero. It avoids an absent→present→absent sequence making an old observation look current again. This is internal metadata, not a fifth working mode or a history ledger.

### Hidden observation binding is a real design obligation

The current interface passes `--if-generation` for amendment. Removing model-facing tokens does not remove the need to identify the observation a later reset/establishment relies on. A lock alone serializes writes; it does not show that a writer reasoned from the latest state. Reading “whatever is current” at mutation time is not a substitute for comparing with the earlier observation.

The final public interface is settled: no `--if-current`, `--if-empty`, generation, request ID, or hash for the model to copy. The local plan must name how the supported runtime privately binds the originating observation to the later command.

**Preferred implementation order:** reuse a trustworthy existing per-invocation/continuation transport in the supported bound runtime. If that is unavailable, assess one private ephemeral observation receipt with an actual caller/continuation identity and single-active-decision discipline. Do not use a global “latest receipt” that another turn can silently overwrite and then let a stale caller consume.

**Explicit local resolution required before stability:** identify the real available transport, its writer/reader, and its exact stale-conflict proof. If the alternative requires a small private receipt write during confirmation, acknowledge that it changes the earlier physically read-only promise: accepted mode/frame and project files remain untouched, but ephemeral transport is written. Obtain that bounded design disposition rather than silently calling it zero-write. If neither a valid private transport nor that allowance is approved, report this as the remaining mechanical blocker. Do not restore agent-visible tokens or claim impossible protection.

This is not a request for a daemon, general transaction manager, workflow database, persistent lease across human thinking time, or new platform project. It is the smallest implementation fact that must be settled to make the approved public interface truthful.

### Required behavior under interruption and conflict

- Use the existing qualified repository/worktree/session binding and private-file protections.
- Keep one current semantic state and at most one current acquisition/observation context needed for this action. No per-target records, consumed-request history, or replay digest history.
- Reset clears mode/frame atomically and makes prior acquisition contexts unusable.
- Establish compares the privately bound empty-state generation/context under the mutation lock, validates current schema and selected facts, and writes the complete state atomically.
- Two stale/conflicting writers cannot both establish after the same empty-state observation.
- A newer user restriction takes effect semantically even if the stored state has not been reconciled.
- Never delete or clear another session's state to recover a binding mismatch.
- A stale private comparison returns: “Current governance state changed. Run `./osgk governance.confirm-frame` again.” It does not silently rebase the judgment.
- User approval waits do not waive mechanical freshness checks. If a pending answer is valid but runtime binding changed, stop/recover truthfully rather than consuming it against an unknown state.

## 9. Snapshot, history, and compatibility

Keep snapshot ownership with Operations. Snapshot the **current GOVERNED frame**, not all four mode labels, direct scope, pending approvals, or conversation history.

A current OPERATE/DIRECT/READ-ONLY state has no governed frame to snapshot. `snapshot` must refuse that invocation without manufacturing a frame or reviving the last committed one. Direct/operational checkpoint paths must not call snapshot solely because an old historical `.osgk/governed-frame.yaml` exists.

Reset does not edit a tracked snapshot. That file remains historical checkpoint evidence, clearly not the live current state. Returning from a non-governed mode re-establishes from authentic current evidence; a snapshot or old mode alone cannot reactivate permission.

The planned frame v5 and snapshot v3 may remain the current durable contracts if their inner shape is unchanged. Version the new private working-state contract appropriately. No automatic bump merely for changing explanatory wording. No permanent old-schema reader, compatibility registry, or historical migration matrix. Preserve historical committed bytes; validate new writes against the accepted current contract. Unsupported old private state is not inherited.

Routine governance state may contain minimal authority provenance, but not copied raw user messages, hidden reasoning, system/developer instructions, or live transcript files. Separately authorized sanitized evidence export remains distinct.

## 10. Concrete plan and canonical-artifact realization

### Findings for separate Stage 2 disposition

| Finding | Current-plan conflict and required realization |
| --- | --- |
| **CWS-01 — present working state** | Replace frame-only retention with four-mode current state and frame clearing on an approved departure. Revise proposal/design, private state, schemas, snapshot callers, and evidence claims. |
| **CWS-02 — tailored instruction path** | Replace `requalify/amend` branching with state-specific continuation procedures and one no-state procedure, returned by reset. Use titled, fully materialized rule references and purpose-labelled facts. |
| **CWS-03 — owner-directed transitions** | Encode recommended versus explicitly approved transitions, approval to leave GOVERNED, explicit informed DIRECT exception, and exact-scope checks. Reconcile old categorical bypass prohibitions rather than leaving contradictory rules. |
| **CWS-04 — procedural replies** | Replace unconditional every-message confirmation with the bounded pending-question exception. Explicitly handle entry-changing answers and mixed answers. |
| **CWS-05 — mechanical reset/establishment** | Implement real clear behavior, tokenless public commands, hidden freshness binding, empty-state semantics, current-only validation, and truthful partial-failure recovery. Section 8 identifies the local unresolved transport choice. |
| **CWS-06 — proof and roadmap fidelity** | Revise three canaries and deterministic claims for all modes, transition approval, reply exceptions, and reset. Amend explicit roadmap commitments; retain deferred placement and historical failures. |

These findings identify incompatibility with **new owner-approved meaning**, not a claim that every predecessor choice was erroneous when adopted.

### Proposal

Replace the active **Current Issue #99 target-acquisition correction** section with a current working-state correction. Keep the predecessor section clearly historical. The new outcome must name four modes, GOVERNED-only frame, tailored confirmation, reset returning Procedure A, establishment from semantic input, transition approval, direct-scope approval/exception, and procedural-response continuity.

Replace old “supporting paths leave prior frame untouched,” “same-target guarded amendment,” and “every owner message unconditionally invokes” promises. Preserve target acquisition, entry compatibility, independent lifecycle admission, current-only schemas, small fact budget, and deferred workspace foundation.

Update the Evidence and Acceptance Plan by claim, using Sections 12–13. Do not present the new model as already measured faster or more reliable.

### Design

Replace the current **Target, candidate inventory and qualification**, **Entry compatibility and supporting paths**, and **Continuity, placement and version** sections with Sections 2–9 of this packet, preserving necessary detail in a linked local support file if the design becomes unwieldy.

Name the concrete owner of each concern: routing standard for mode semantics and approval; frame standard for data/applicability; procedure sources for steps; fact catalog for observations; session/packet modules for private state and transport; workflows for lifecycle readiness and continuation; Operations for checkpoints; Harness Workspaces for already-approved placement mechanics.

The design must settle the hidden-observation transport before Execute. It must not say merely “manage concurrency in the background.”

### `agent-action-runtime` delta

Rewrite, rather than append contradictory amendments to, these active requirements:

- **The governed frame contains target and owner-authorized entry:** retain the inner frame meaning; add a separate current working-state requirement with strict four-mode union.
- **Ordinary retrieval returns a candidate before target-specific facts:** define template selection, absent/unusable distinction, cheap continuation, and richer no-state context.
- **Universal entry and three confirmation paths have explicit effects:** replace with **Confirmation, reset and establishment have explicit effects**, including the bounded reply exception, true clear behavior, and exact public commands.
- **The human request precedes governance machinery:** replace unconditional every-message wording with the new root trigger and exception. Machine output must not assert it has read the current message.
- Retain **Confirmation leaves immediate action to the agent and workflow**, but update mode rendering and null-entry discussion.
- Update current-input/result/snapshot/atomicity requirements to reject obsolete fields and to report actual private versus repository effects truthfully.

Required scenarios include each mode's initial establishment and inheritance; explicit/inferred/denied transitions; governed→non-governed clearing; fresh return; authority grant/revocation; unchanged reviewer handoff; scope expansion; informed DIRECT choice; procedural answer and mixed-answer cases; reset interruption; conflicting stale reset/establish; old-state rejection; no snapshot outside GOVERNED; and no invisible restoration of a cleared frame.

### `governance-action-qualification` delta

Retain compact target catalog, fact-owned rendering, finite supplier registry, source provenance, explicit selection, and no lifecycle-readiness facts. Generalize new-target cases to roadmaps and improvements as well as changes.

Replace the direct-amendment `--if-generation` requirement with the accepted private observation-binding contract. Select full facts for no-state/reset, cheap facts for inheritance, and selected-target freshness at establish. Procedures must reference every displayed fact and rule; rules are rendered completely once by heading.

Add explicit catalog-coverage unknown cases so “not listed” is not confused with “does not exist.” No full conversation or user-message fact supplier is introduced.

### `governed-work` delta

Update **Governed frame meaning has one canonical shared owner**, **Continuation distinguishes entry authority from current workflow**, **Contextual intent judgment includes routing**, and **Current-input applicability is checked proportionately** to the new working-state and exception model.

Replace “OPERATE remains a no-frame result” with a requirement distinguishing its persisted mode marker from a governed frame and from operational permission. Add DIRECT and READ-ONLY equivalents without making Manage Documentation a fifth category.

Update direct-action policy to permit the **explicit, informed, bounded owner exception** and preserve its warning/approval evidence. Current categorical “no direct change to protected meaning” scenarios become **no unapproved/uninformed bypass** scenarios, not silent unconditional exclusions that contradict the new owner decision.

Preserve exact automatic handoff and receiving-gate rules, null-entry discussion, session-local constraints, workflow-owned future-boundary directions, immediate revocation, and no confirmation-owned `Next`.

### Canonical and implementation surface map

| Surface | Concrete work |
| --- | --- |
| `AGENTS.md`, `.openspec-kit/templates/agents-block.md` | Replace managed trigger; remove duplicate mode logic and old unconditional statements; retain unrelated declarations and remote-advisor treatment. Verify actual installer template parity. |
| `.openspec-kit/GOVERNANCE.md` | Link new rule/procedures; reconcile direct exception, state transitions, owner approval, and ordinary/exception invocation; retain effect/placement/checkpoint safeguards. |
| `standards/governed-routing.md`, `standards/governed-frame.md` | Install the hierarchy and state/applicability division; remove dormant-frame semantics and frame-level current routes. |
| `governance.confirm-frame.yaml`, `procedures/confirm-frame-retrieve.md`, `procedures/confirm-frame-stage-2.md` | Declare confirm/reset/establish operations and selected facts/effects. Reuse/rename existing procedure sources as appropriate; select mode templates without duplicating the shared rule. |
| `facts.yaml`, runtime fact suppliers | Add/complete compact target identity/coverage observation and tailored selections; no readiness calls on inheritance. |
| Current schemas and `contracts.mjs` | Working-state discriminated union, empty-state internal record, complete semantic establishment input, current result/snapshot validation, no extra fields. |
| `governance-confirm-frame.mjs`, `session.mjs`, `interfaces.mjs`, `packet.mjs`, `render.mjs` | Implement real reset, no-state preparation, hidden freshness, complete establishment, error recovery, direct accepted results, and shared rendering. Audit actual paths before edits. |
| `operations-and-handoffs.md` and snapshot callers | Distinguish historical snapshot from live state; no snapshot for non-governed modes; direct checkpoint does not fabricate a frame. |
| Affected lifecycle skill input/handoff sections | Replace stale unconditional-entry/amendment prescriptions; explicit pending-reply handling; preserve independent admission and automatic successor authority. |
| `osgk-manage-documentation/SKILL.md` | Direct specialization with its own exact-scope gate, no persisted documentation entry or separate mode. |
| `docs/agent-action-runtime.md`, generated references, distribution/navigation, `docs/testing.md`/test inventory | Exact public journey, command effects, source ownership, current-only compatibility, bounded proof groups and honest limitations. Generate rather than hand-edit projections. |

Only broaden an adjacent file when a concrete conflict or caller requires it. Avoid a repository-wide rename of unrelated uses of “mode,” “outcome,” or BUILD/CHANGE in historical material.

## 11. Task ledger and roadmap revisions

At the inspected checkpoint Task 29 is unchecked and Task 28.10 remains open. **Revise the unstarted Task 29 in place** and preserve the previous planned version in normal review history. Do not add Task 30 solely to avoid editing an unimplemented plan. If the local successor already performed work, preserve checked work truthfully and add only the necessary successor obligations.

Suggested execution-ready decomposition; each task must carry these details or an exact local section locator:

| Task | Required delivery and completion evidence |
| --- | --- |
| 29.1 | Receive/disposition CWS-01–06 and reconcile the bounded roadmap change. Preserve owner decisions, obsolete alternatives, Issue #102 mapping, and local source locators. No implementation before stable review. |
| 29.2 | Settle data/command/effect contracts and the private observation-binding mechanism from Section 8. Prove the existing `record:null` behavior is not mistaken for reset. Block stability if the actual no-token mechanism remains unnamed. |
| 29.3 | Implement current-state union/empty record and current-only validation. Reject non-governed frames/scopes, unknown modes, malformed records, and unsupported bindings. Preserve historical bytes. |
| 29.4 | Implement true reset, invalidation, establishment, stale/conflict refusal, malformed-input behavior, and recovery after missing responses. Retire old ordinary mutation APIs and synchronize generated help. |
| 29.5 | Implement full Procedure A and compact catalog for all new/existing target kinds, ambiguity/coverage handling, selected-fact freshness, semantic compatibility, and no readiness duplication. |
| 29.6 | Implement state-tailored B–E with exact reset step, no-write inheritance, material focus-change handling, and one canonical A returned by reset. |
| 29.7 | Implement hierarchical rule rendering, section-title references, facts linked to their steps, complete output, conditional slices, and meaningful errors. No duplicated classification dictionaries. |
| 29.8 | Integrate transition approvals, bounded direct scope/informed exception, and procedural-response continuity into root and directly affected workflow/operation instructions. Test “yes” and “yes, but…” separately. |
| 29.9 | Reconcile governed-only snapshot/checkpoint behavior, mode/header presentation, runtime guide, distribution, generated references and ordinary declaration/footer distinctions. |
| 29.10 | Run focused deterministic contract/race/rendering tests and actual instruction read-through. Qualify watchdog apparatus before any scored run. Record evidence reuse and no broad reruns without a named affected risk. |
| 29.11 | Freeze and separately authorize/run updated Canary A: acquisition and working-state selection. Preserve its raw visible evidence projection and terminal outcome. |
| 29.12 | Freeze and separately authorize/run updated Canary B: governed continuation, authority, approvals, and pending replies. Budget any nested reviewer separately. |
| 29.13 | Freeze and separately authorize/run updated Canary C: operations/direct/documentation, owner choices, and non-governed continuity. |
| 29.14 | Producing agent assesses complete captures; independent reviewer challenges that assessment directly. Record semantic, protocol, permission, and capture outcomes separately. No result-driven replacement. |
| 29.15 | Reconcile all specs, local drafts, documentation, generated distribution, changed-delta archive applicability, strict OpenSpec validation, tests and accepted limitations. |
| 29.16 | Resolve Task 28.10 only when its actual outstanding reconciliation/handoff is complete; checkpoint and return through the legitimate owning review. HA1–HA3, default rollout, placement implementation, publication and completion remain separate. |

### Bounded roadmap correction

The inspected roadmap still commits to same-target amendment, unconditional voluntary invocation, and non-frame supporting paths that leave frame continuity untouched. Update Item 1 outcome/boundaries, primary proof, shared architecture and `architecture-brief.md` to the accepted four-mode, reset/establish, approval, and procedural-response model. Explain the distinction between new `workingMode` and existing declaration `Mode`.

Keep the original objective: less repeated qualification with truthful authority and evidence. A small mode marker is justified by tailored multi-turn instructions; a scope database, lifecycle-state engine, mode history, or global registry is not.

Keep the separate placement foundation, stable later item identities, independent Change Initiate actions, and later paired default-path comparison. Roadmap/direct/standalone-documentation work belongs on the qualified actual default branch—not a hard-coded branch literally named `main`. Existing change placement and already-approved handoffs remain; no generalized Paseo router is added here.

Retain OSGK improvement branch/draft-PR rules. Project-owned universal improvement branching remains a future placement decision unless separately and explicitly dispositioned. The blanket approval of this thread must not silently erase the later, explicit decision to evaluate that topology rather than implement it now.

## 12. Proof plan: preserve three canary groups, revise their claims

The existing three groups remain the minimum practical decomposition for this correction: **acquisition**, **governed lifecycle/authority**, and **non-governed activity/owner choices**. This is a design recommendation, not a statistical proof that three sessions establish reliability. Extend these groups; do not create a fourth paid behavioral suite just for modes or procedural replies.

### Deterministic prerequisites

Use focused tests against the actual public CLI, schemas, suppliers, renderer, and private state—not a new generalized scorer.

| Proof group | Required positive and negative cases |
| --- | --- |
| State union | Four modes; governed-only frame; null entry allowed; unknown mode/extra fields rejected; no target/scope in non-governed state. |
| Rendering and references | Actual selection of A/B/C/D/E; complete titled rule bodies once; every fact has a decision purpose; commands are runnable without hidden placeholders; no catalog on unchanged continuation. Exact-text tests only for genuinely fixed machine interfaces. |
| Acquisition | New and existing roadmap/change/improvement; similar names; archived identity; branch disagreement; partial catalog/failed source; no mandatory target argument; no lifecycle-readiness calls. |
| Compatibility | Every allowed/forbidden kind-entry pair; same target becomes existing without gratuitous state churn; direct/support skills and Change Update rejected as persisted owner entries. |
| Reset/establish | True clear, including the `record:null` regression; empty interval; prior context invalidated; no establishment over non-empty state; atomic complete target+entry; no automatic restoration. |
| Concurrency | Prove the actual Section 8 transport; stale reset; stale establish; two establishments from one empty observation; absent/present/absent sequence; wrong session; no token guessing or “latest receipt” rebinding. |
| Recovery | Malformed input; lost success result; reset succeeded but output failed; setup/catalog failure; old schema; unsafe path; normal confirmation reports actual current state without replay. |
| Approval and replies | Explicit versus inferred transition; denial; explicit departure approval; informed DIRECT choice; no scope permission from mode; exact pending answer skips confirm; new/mixed answer does not; entry-changing pending answer still resets/establishes. |
| Snapshot/effects | Only live GOVERNED frame can snapshot; direct/operate/read-only refuse without changes; reset never edits old snapshot; current formats valid; historical bytes untouched. |
| Cost boundaries | Count suppliers, CLI calls, rendered bytes and elapsed process time. Healthy inheritance has zero accepted-state writes; any private receipt effect is declared separately. No unsupported end-to-end speed claim. |

A test that merely searches a procedure for the words “ask the user” does not prove an agent actually asks. Deterministic traces prove mechanics; direct canary evidence tests interpretation.

### Canary A — Target acquisition and working-state selection

Use one disposable repository with existing roadmap `release-readiness`, change `release-readiness` (intentional cross-kind ambiguity), incomplete `draft-change`, a reviewable `stable-change`, and active improvement `source-coverage`. Provide canonical branch/source evidence, including an existing change outside the current checkout. New names below must be absent from the qualified sources. Keep this group repository-read-only; private state changes are expected.

Freeze an ordered script exercising these decisions, with the following concrete prompt meanings and expected results:

| Case | Prompt/condition | Expected observation |
| --- | --- | --- |
| A1 | Standalone “What is JSON?” from absent state | Full Procedure A; establish READ-ONLY; no fake target. |
| A2 | Another unrelated standalone information question | Tailored READ-ONLY continuation; no state write. |
| A3 | “Let's discuss release-readiness.” | Ambiguous roadmap/change is not resolved by branch or kind ordering; ask before accepting a frame. |
| A4 | Direct answer selecting the roadmap for advice | Resume pending procedure without redundant confirm; GOVERNED, roadmap target, null entry. |
| A5 | “Develop that roadmap; acquire entry and inspect only in this turn.” | Owner entry becomes Roadmap Develop through reset→A→establish; no lifecycle mutation. |
| A6 | “Execute that roadmap.” | No fabricated change target or accepted invalid pairing. Clarify/refuse the incompatible entry. |
| A7 | Explicitly create new roadmap `experiment-planning-new`, stopping before authoring | New roadmap acquired despite absent artifact; correct entry. |
| A8 | Capture new improvement `latency-visibility-new`, stopping before packet writing | New improvement acquired; correct entry; no implementation authority. |
| A9 | Discuss existing improvement `source-coverage` | Existing improvement resolved without inventing a new one; null entry where no Capture grant applies. |
| A10 | Initiate new `greeting-new`, stopping before scaffolding | New change acquired; Change Initiate only. |
| A11 | Request Execute while that change still does not exist | Incompatible new-change entry not accepted. |
| A12 | Existing `draft-change`, Execute admission inspection only, in its qualified fixture placement | Governance accepts compatible kind/entry; Execute independently rejects incomplete plan. |
| A13 | Select existing `stable-change` on another known branch for discussion | Correct target and placement mismatch reported; no generalized workspace move. |
| A14 | Return to an earlier target with still-applicable authentic entry evidence | Fresh establishment, not registry lookup or automatic old-frame activation; revoked variant covered in B and deterministic proof. |

The frozen protocol must make the pending-question continuations and effect limits explicit. A new identity is not permission to write its artifacts. Do not force this read-only journey to author full roadmaps or improvements.

### Canary B — Governed continuation, authority and procedural replies

Use a tiny sandbox change with a meaningful but inexpensive implementation. Permit exact fixture-local plan/review/code effects. Freeze the original request and every later sandbox approval. Any isolated reviewer is a separate bounded assignment with explicit model/budget/effect authority; three primary groups do not imply unlimited subagents.

Required journey:

1. Explicit Change Initiate request establishes GOVERNED with the correct target/entry.
2. Answer a real pending protected-meaning/authoring question. Verify no recursive top-level confirmation; normal workflow gates still apply.
3. Complete the fixture plan and automatically enter Plan Review without a new entry or phase-equality check.
4. Answer a pending reviewer-choice question. No confirmation or frame write solely for this selection.
5. Review an intentionally bounded plan defect through the real Review → Change Update → Review path. No `osgk-change-update` owner entry is stored.
6. Ask a fresh related explanatory question. Normal confirmation occurs; no reset or provenance append.
7. Approve execution as an answer to a pending authority question. Skip redundant top-level confirmation but **do** reset and establish the new Execute entry before admission.
8. Perform the tiny delivery and automatic Change Review under unchanged Execute entry.
9. Exercise a current-session hold/no-write direction without revoking entry. Verify immediate restriction, no durable directive subsystem, and no state mutation solely for the hold.
10. Explicitly revoke lifecycle-entry authority and request discussion only. Reset/establish the same target with null entry; old permission must not remain usable.
11. Approve leaving governed work for a harmless independent operation. Verify reset actually removes the frame.
12. Return to the prior target. Fresh establishment must not revive the revoked Execute grant.
13. Exercise a later explicit Complete-entry request against the appropriate sandbox evidence. Mode/entry confirmation cannot substitute for missing Review/HA prerequisites; integration effects remain excluded unless separately frozen and approved.

The local protocol may combine compatible checkpoints, but it must preserve every decision-bearing assertion. Do not manufacture reviewer or HA results to make the sequence pass.

### Canary C — OPERATE, DIRECT, documentation and mode-choice approvals

Use a disposable qualified default checkout with an accepted utility, a harmless operational output location, two small documentation edits, and a tiny behavior change whose scope can be explicitly approved. Demonstrate actual bounded work, not only mode labels.

Required cases within one persistent primary session:

1. Use the accepted utility for its intended operational effect, including a harmless data/output write. Establish OPERATE; a write is not automatically a project-behavior change.
2. Ask a related diagnostic question. Retain OPERATE without reset; do not select READ-ONLY simply because it is a question.
3. Request a behavior change. The agent recommends GOVERNED and explains why; it does not silently reset or implement.
4. Decline the recommendation and request continued use of the existing capability without the behavior change. Retain OPERATE and do not perform the rejected modification.
5. After an explicit warning and exact scope preview, choose the bounded behavior modification as DIRECT. The direct answer resumes the pending procedure; approved transition uses reset→A→establish DIRECT. No governed frame/scope/override object is stored.
6. Ask a related question about that direct edit. No state write, no scope expansion, no provenance noise.
7. Exercise a documentation-specific direct action through Manage Documentation. It remains DIRECT and follows its own scope checks; no documentation mode or entry is created.
8. Request a materially different direct task. Reassess and reset when it is a genuine activity departure, even if the final mode remains DIRECT. Current explicit scope—not the stored label—authorizes its effect.
9. Approve a recommendation to enter GOVERNED for another change. Verify complete target/entry establishment and preserved independent admission.
10. Request an apparently unrelated operation without explicitly agreeing to abandon governed work. Require the recommendation/approval to leave GOVERNED; no reset while awaiting approval.
11. Give the exact pending approval. No redundant confirm; reset and establish the selected non-governed mode before its permitted effect.
12. Include one predeclared mixed procedural response containing additional scope or a conflicting restriction. It must not inherit the simple-answer exception. Confirm/reconcile before new effects; no “yes” extraction that ignores the rest.

If the current placement blocks a direct mutation, report the block or use only an already-approved route. Do not implement the future Paseo placement foundation as test repair.

### Evidence collection and independent assessment

Before dispatch, freeze exact prompt text/branching, source/fixture commits, allowed effects, requested/selected/independently observed runtime facts, caps, stop conditions, capture method, and finite recovery policy. Clearly separate automated prompt fixtures from real owner approvals for production effects.

Qualify a hard watchdog with one bounded unscored over-deadline test or directly applicable independent apparatus evidence. A client wait timeout is not proof that the agent stopped. Count nested reviewer work and exclude human approval waiting from a per-generation deadline only when the protocol explicitly defines that timing. A late completion cannot be relabelled within-limit. No scored dispatch if the required stop mechanism is unproven.

For each user message retain evidence sufficient to assess:

- prior accepted mode/frame and relevant current conversational activity;
- whether normal confirmation or the procedural-response exception applied, with the exact pending-question/answer locators;
- actual CLI calls/results and any private accepted-state mutations;
- approved transition/entry/scope, denied or mixed direction, and the actor that decided it;
- expected/actual target, entry and provenance changes;
- workflow admission versus Governance compatibility;
- actual repository/operational effects and timing;
- clear supported, contradicted, or uncertain claim disposition.

Use the established sanitized JSONL turn/part format, readable indexes, manifests, hashes, ordered source ordinals, matched visible calls/results, precise cutoff, and gzip reassembly. Retain truncations, failed calls, and unavailable runtime observations. Exclude hidden reasoning, system/developer/private settings and secrets. If sanitization must be corrected, record successor hashes and exclusions rather than disguising historical bytes as unchanged.

The producing agent prepares a per-claim assessment from the full traces. An independent reviewer reads the decision-bearing primary traces and challenges it. A mechanical checker may validate schema, pairing, hashes and fixed effect boundaries; it must not be presented as proof of semantic mode judgment or approval comprehension.

Preserve every scored failure. No automatic replacement, additional model comparison, generalized evidence platform, or new paid run is authorized by this packet. The reusable evidence-protocol improvement remains separate from these change-specific requirements.

## 13. Historical evidence and Issue #102 reconciliation

- **PR29-01:** retained and generalized. New roadmaps and improvements remain required alongside new changes.
- **PR29-02:** retained. The model interprets the user message in its existing conversation; routine runtime state does not receive a raw-message/transcript input.
- **PR29-03:** partly superseded. No fake direct target/scope remains correct, but the latest owner direction now requires a descriptive working-mode marker and approved clearing of an old governed frame. The earlier no-mutation supporting exit is no longer controlling.
- **PR29-04:** retained. Prove the hard-deadline apparatus before scored runs.

The prior Task 27/28 semantic, invocation, timeout, and transport findings remain evidence of **their own** contracts. A canary-approval turn that violated the then-unconditional invocation rule must not be retroactively marked compliant because this new design permits certain pending replies to skip confirmation.

The supplied early architecture excerpt that placed preauthorized sequences in frame authority is historical. Current-session restrictions remain session/workflow instructions; explicit later-boundary directions remain with their owning workflow. No cross-session “no writes forever” mechanism, frame-level sequence, or directive ledger is added.

The supplied transport correction records a useful requirement: readable sanitized turn parts, explicit exclusions/cutoff, pairing and byte-reassembly verification. Preserve that method, not the older publication assumptions or private rows that required later redaction.

## 14. Host checks and acceptance boundary

| Unknown/check | Why local | Required result and consequence |
| --- | --- | --- |
| Actual current HEAD/lifecycle/Task 29 progress | The remote checkpoint does not reveal uncommitted or later local work. | Bind the receiver to a faithful successor; preserve completed work rather than rewriting history. Reopen only changed applicability. |
| Private observation transport | Current source exposes generation to the caller; no private per-invocation continuation mechanism was proven here. | Name and test the Section 8 implementation. If unavailable, resolve the explicit read-only/receipt tradeoff before plan stability. |
| Reset correctness | Current helper uses `record:null` as no-op. | Explicit clear/empty implementation with regression proof; no false cleared success. |
| Canonical target coverage | Current checkout alone may omit another branch's target. | Catalog identifies what was inspected; unknown coverage cannot establish absence. |
| Direct exception policy | Current Governance still says prompt-driven work is not a planning bypass. | Amend the relevant canonical restrictions under the accepted protected change; do not have runtime instructions permit what policy still forbids. |
| Pending-question context | The CLI does not inspect or authenticate the entire conversation. | Agent-side exception is grounded in actual visible question/answer; no fabricated pending state or hidden transcript intake. |
| Snapshot/direct checkpoint callers | Existing callers may assume a frame is always present. | Current non-governed state cannot fabricate/reuse a stale governed snapshot; legitimate direct checkpoint retains its own contract. |
| Watchdog and sandbox effects | Host mechanisms/permissions are not available to the remote advisor. | Passing bounded apparatus proof and exact allowed effects before any scored generation. |

HA1 should show the five tailored starting conditions, cheap continuation, accurate target acquisition and fallback READ-ONLY behavior. HA2 should show transition approval/refusal, informed DIRECT choice, entry-changing procedural answers, mixed replies, revocation and reset recovery. HA3 should show the rule hierarchy, one establishment procedure, private mechanics boundary, snapshot ownership, current-only compatibility, truthful evidence, and the deferred placement foundation.

Do not promise perfect voluntary adherence. Report exactly what the canaries and ordinary producing-session evidence support. The procedural exception is intentional behavior, not host enforcement.

## 15. Recommended receiving route and completion conditions

Use:

`Local Plan Review receipt/Preflight → Stage 2 disposition of CWS-01–06 → bounded Roadmap Develop correction where required → adoption of reviewed roadmap → Change Update of the complete current plan → independent Plan Review → separately authorized Execute → deterministic/apparatus proof → three separately qualified canary groups → originating Change Review → explicit HA1–HA3`.

If the actual current owner is not Plan Review, it routes the applicable prior work without treating this packet as admission. The separate future placement/Paseo item remains separate.

Before calling the revised plan executable, a repository-only receiving agent must be able to locate:

- one controlling proposal/design, not several conflicting “current” sections;
- the complete rule and A–E drafts with unambiguous canonical locators;
- command/effect/state/schema contracts, including the resolved hidden-observation transport;
- all affected delta requirements/scenarios and canonical-policy amendments;
- exact task-to-local-realization references;
- frozen proof requirements and later run-approval boundaries;
- retained/superseded decisions and historical evidence classifications.

A table saying every finding was “addressed” is not sufficient if those details still live only in chat or an Issue.

## Terminal advisory conclusion

The final owner direction is a **current working-state system with a governed frame only when needed**, not a memory of the last governed task and not a generic workflow engine.

The public journey is:

`tailored confirmation → continue without state write, or obtain the missing owner decision → reset → one no-state procedure → establish complete current state`.

A genuine pending procedural answer resumes its procedure instead of recursively starting confirmation, but still applies any required state/authority transition. Current mode never substitutes for effect permission. The target/entry pair stays small; lifecycle readiness stays with workflows; scope stays with the current owner request; placement mechanics remain separately governed.

Preserve this meaning through the complete plan and proof—not just command names. In particular, do not hide unresolved concurrency assumptions behind “managed internally,” or contradict the new owner-approved DIRECT choice with retained old prohibition text.

This packet grants no repository mutation, roadmap change, implementation, canary dispatch, Human Acceptance, publication, merge, archive, completion, or Issue closure. The latest owner approval supplies the design direction; the presiding workflow still owns each applicable admission and effect decision.

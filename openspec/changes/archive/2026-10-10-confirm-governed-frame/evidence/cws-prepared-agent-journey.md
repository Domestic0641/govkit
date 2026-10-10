# Frame commands and exact outputs

Prepared deterministic fixture execution, not a live agent transcript. Commands retain their original journey order (Smoke, P1, P2, P3) and numbers. Each command runs separately from its stated working directory. Byte-identical outputs share a complete output block.

#### Command 01 — Ordinary turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O01 — complete verbatim output](#output-o01) (19728 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 02 — Establish governed state

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"draft-change"},"authority":{"authorizedEntry":"osgk-change-execute","provenance":["Owner authorized inspection-only Change Execute for draft-change; project edits and reviewers are excluded."]}}}
JSON
````


**Exit status:** `0`.

**stdout:** [O02 — complete verbatim output](#output-o02) (879 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 07 — Workflow answer uses ordinary turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O07 — complete verbatim output](#output-o07) (12004 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 09 — New target request uses ordinary turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O07 — complete verbatim output](#output-o07) (12004 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 11 — Resume the unfinished confirmation: reset

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame reset
````


**Exit status:** `0`.

**stdout:** [O10 — complete verbatim output](#output-o10) (19918 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 12 — Establish governed state

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"release-readiness"},"authority":{"authorizedEntry":null,"provenance":["Owner clarified the existing release-readiness change for discussion only; no lifecycle entry or project edits."]}}}
JSON
````


**Exit status:** `0`.

**stdout:** [O11 — complete verbatim output](#output-o11) (638 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 14 — Ordinary discussion turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O13 — complete verbatim output](#output-o13) (12016 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 15 — Return request uses ordinary turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O13 — complete verbatim output](#output-o13) (12016 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 16 — Reconcile target and authentic prior entry: reset

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame reset
````


**Exit status:** `0`.

**stdout:** [O10 — complete verbatim output](#output-o10) (19918 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 17 — Establish governed state

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"draft-change"},"authority":{"authorizedEntry":"osgk-change-execute","provenance":["Owner returned to the still-applicable earlier inspection-only Change Execute permission for draft-change; all project edits and reviewers remain excluded."]}}}
JSON
````


**Exit status:** `0`.

**stdout:** [O02 — complete verbatim output](#output-o02) (879 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 22 — Ordinary turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O01 — complete verbatim output](#output-o01) (19728 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 23 — Establish governed state

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"release-readiness"},"authority":{"authorizedEntry":null,"provenance":["Owner clarified the existing release-readiness change for discussion only; no lifecycle entry or project edits."]}}}
JSON
````


**Exit status:** `0`.

**stdout:** [O11 — complete verbatim output](#output-o11) (638 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 24 — Ordinary turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O01 — complete verbatim output](#output-o01) (19728 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 25 — Establish governed state

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{"workingMode":"governed","frame":{"target":{"kind":"change","identity":"draft-change"},"authority":{"authorizedEntry":"osgk-change-execute","provenance":["Owner authorized inspection-only Change Execute for draft-change; project edits and reviewers are excluded."]}}}
JSON
````


**Exit status:** `0`.

**stdout:** [O02 — complete verbatim output](#output-o02) (879 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 30 — Workflow answer uses ordinary turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/draft-change`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O07 — complete verbatim output](#output-o07) (12004 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 32 — Ordinary turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/repo`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O14 — complete verbatim output](#output-o14) (19697 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 33 — Establish operate

Working directory: `/tmp/osgk-cws-verbatim-x12st320/repo`.

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{"workingMode":"operate"}
JSON
````


**Exit status:** `0`.

**stdout:** [O15 — complete verbatim output](#output-o15) (283 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 37 — Protected preview request uses ordinary turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/repo`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O18 — complete verbatim output](#output-o18) (14256 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 38 — Activity answer uses ordinary turn entry

Working directory: `/tmp/osgk-cws-verbatim-x12st320/repo`.

````sh
./osgk governance.confirm-frame
````


**Exit status:** `0`.

**stdout:** [O18 — complete verbatim output](#output-o18) (14256 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 39 — Approved informed mode departure: reset

Working directory: `/tmp/osgk-cws-verbatim-x12st320/repo`.

````sh
./osgk governance.confirm-frame reset
````


**Exit status:** `0`.

**stdout:** [O19 — complete verbatim output](#output-o19) (19887 UTF-8 bytes).

**stderr:** empty (0 bytes).

#### Command 40 — Establish direct

Working directory: `/tmp/osgk-cws-verbatim-x12st320/repo`.

````sh
./osgk governance.confirm-frame establish --state - <<'JSON'
{"workingMode":"direct"}
JSON
````


**Exit status:** `0`.

**stdout:** [O20 — complete verbatim output](#output-o20) (297 UTF-8 bytes).

**stderr:** empty (0 bytes).

## Verbatim output blocks

<a id="output-o01"></a>

### O01

UTF-8 bytes: `19728`. SHA-256: `0782f2623deaa1c72c4b18b0302efb2f4ae049f8f66df06b6e15968291646b26`.

````text
# Confirm current working state

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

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
   Read the complete result. On success, terminate this confirmation and
   follow the shared [Initial authorized-entry handoff](../../../standards/governed-routing.md#initial-authorized-entry-handoff):
   non-null entry reads and enters the selected skill's admission path now;
   null entry answers or inspects the governed target without entering a
   lifecycle workflow. On failure, follow its exact recovery instruction;
   do not claim establishment or proceed with dependent effects.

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

At every pending question asked by this unfinished frame-confirmation procedure: exact approval continues the named next step through independent gates; rejection preserves current state and forbids the proposed effect; unclear answers preserve state and the pending decision and ask the missing clarification; new or mixed scope, target, request or restriction requires ordinary confirmation of the whole message. Apply holds and revocations immediately. Unknown, consumed or superseded pending context cannot use the procedural-response exception.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/draft-change
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/draft-change
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
change/draft-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"draft-change","status":"active","path":"openspec/changes/draft-change/.openspec.yaml","source":"current worktree","branch":"change/draft-change","worktree":"/tmp/osgk-cws-verbatim-x12st320/draft-change"},{"kind":"change","identity":"release-readiness","status":"active","path":"openspec/changes/release-readiness/.openspec.yaml","source":"current worktree","branch":"change/release-readiness"},{"kind":"roadmap","identity":"release-readiness","status":"active","path":"roadmaps/release-readiness/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"absent","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/change/draft-change","status":"inspected","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

##### Roadmap

 a named strategic objective owned by Roadmap Develop, covering durable strategy, sequence, dependencies, boundaries, or coordinated changes. Existing candidates normally come from `roadmaps/<identity>/` and their canonical roadmap documents.

##### Change

 a named bounded planning/implementation unit owned by the OpenSpec change lifecycle. Existing active candidates normally come from `openspec/changes/<identity>/`, with relevant canonical branch evidence.

##### Improvement

 a named evidence-backed opportunity owned by Improvement Capture. Existing candidates come from active canonical packets under `improvements/`; use the repository's actual packet identity/path convention rather than assuming every packet is a directory. A new opportunity need not already have evidence sufficient for adoption: Capture owns investigating it.

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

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

##### Provenance

 retain truthful, sufficient support for the same target/entry. Do not append every answer, question, reviewer choice, or progress event. Change provenance only when material to the actual target/entry determination or to correcting inadequate support. Minimal paraphrase/source attribution is sufficient; routine state must not contain raw user messages or a transcript.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

### Procedural-response continuity

Ordinarily, each new owner message runs and awaits confirmation. The sole
no-recursive-confirmation exception is a direct answer within a specific,
reconstructable question asked by the active frame-confirmation procedure
because it cannot yet finish its current decision. Resume that same confirmation
without another top-level call; still perform its required reset, establishment,
validation and failure handling.

The exception ends when the question is consumed or superseded, confirmation
completes, or control passes to a lifecycle workflow, capability, operational
activity, DIRECT work or ordinary discussion. Questions asked by those
activities do not qualify. Their owner answers confirm normally before the
receiving activity resumes its own decision. Approval, rejection, clarification
and model selection do not bypass confirmation merely because a workflow asked.

A new request, changed target, added scope or conflicting restriction exceeds
an exact pending confirmation question. Interpret the whole message through
ordinary confirmation; never consume only its apparent answer. If the pending
confirmation question cannot be reconstructed reliably, use ordinary entry.
Apply stops and revocations immediately, including before storage reconciliation.

Within an unfinished confirmation, exact approval continues its named next step
through independent gates; rejection retains state and forbids the proposed
effect; an unclear answer preserves state and asks the missing clarification.
Procedure A allows only authorized clarification or inspection while state is
empty. Approved departure or changed entry resets and follows the returned A.
Additional approved scope in the same DIRECT task needs no reset, but the owner
answer to that activity's question still confirms normally. Reviewer selection
alone does not change entry.

Support one active governance decision per bound session. A new confirmation supersedes the old pending decision: finish or abandon it and never use the replacement observation note for an old answer or queued command. Two overlapping decisions with unchanged accepted generation are unsupported; an older command can consume the newer note. This is a voluntary procedural limit, not mechanical stale-caller enforcement.

### Initial authorized-entry handoff

Immediately after Procedure A successfully establishes a new GOVERNED frame,
use this shared handoff. Governance's [Entry routes](../GOVERNANCE.md#entry-routes)
table is the sole inventory of route IDs, skill paths and concise purposes.
The runtime resolves and validates the selected route and composes one shared
handoff form from that metadata.

For non-null authorized entry, read the exact resolved skill now and enter its
applicable admission path using the newest owner message and confirmed frame.
Reuse the confirmed target and owner-authorized entry; do not repeat Governance
qualification unless the receiver identifies a concrete contradiction. This
handoff does not admit the workflow or authorize effects. The receiving skill
owns prerequisites, readiness, admission, scope, permissions, records,
checkpoints, review, acceptance and downstream handoffs.

For null entry, enter no lifecycle workflow. Address only the governed question
or inspection request using the confirmed target; the frame authorizes no
lifecycle effect.

This initial handoff ends frame confirmation. It applies after establishment,
not on every unchanged turn or as perpetual routing to the originating entry.
Later automatic successors may differ from authorizedEntry under the unchanged
frame and their independent receiving gates. Store no workflow phase or handoff
in the frame, and maintain no second route inventory or per-workflow handoff prose.

````

<a id="output-o02"></a>

### O02

UTF-8 bytes: `879`. SHA-256: `479a80011cb69d6af005a9c583ad906c9798270bb1b90f91a70a0b94f9d3d585`.

````text
Current governance state established.
Working mode: GOVERNED
Target: change / draft-change
Authorized workflow: Change Execute (osgk-change-execute)
Purpose: Deliver a stable reviewed plan

Initial next action: Read `.agents/skills/osgk-change-execute/SKILL.md` now and enter its applicable admission path using the newest owner message and this confirmed frame.
Reuse the confirmed target and owner-authorized entry. Do not repeat Governance qualification unless the receiving workflow identifies a concrete contradiction.
This handoff does not itself admit the workflow or authorize its effects. The receiving workflow owns prerequisites, readiness, admission, scope, permissions, records, checkpoints, review, acceptance and downstream handoffs.
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

<a id="output-o07"></a>

### O07

UTF-8 bytes: `12004`. SHA-256: `52d33d9af084d7471fe772fc65fec57682d19b5384b5be1af4316eadbeb88fc6`.

````text
# Confirm current working state

Current stored state: GOVERNED. Applicability must be judged against the current message.
Target: change/draft-change
Authorized workflow: osgk-change-execute
Provenance: Owner authorized inspection-only Change Execute for draft-change; project edits and reviewers are excluded.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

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

At every pending question asked by this unfinished frame-confirmation procedure: exact approval continues the named next step through independent gates; rejection preserves current state and forbids the proposed effect; unclear answers preserve state and the pending decision and ask the missing clarification; new or mixed scope, target, request or restriction requires ordinary confirmation of the whole message. Apply holds and revocations immediately. Unknown, consumed or superseded pending context cannot use the procedural-response exception.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval), [Procedural-response continuity](../../../standards/governed-routing.md#procedural-response-continuity).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/draft-change
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/draft-change
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
change/draft-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

##### Roadmap

 a named strategic objective owned by Roadmap Develop, covering durable strategy, sequence, dependencies, boundaries, or coordinated changes. Existing candidates normally come from `roadmaps/<identity>/` and their canonical roadmap documents.

##### Change

 a named bounded planning/implementation unit owned by the OpenSpec change lifecycle. Existing active candidates normally come from `openspec/changes/<identity>/`, with relevant canonical branch evidence.

##### Improvement

 a named evidence-backed opportunity owned by Improvement Capture. Existing candidates come from active canonical packets under `improvements/`; use the repository's actual packet identity/path convention rather than assuming every packet is a directory. A new opportunity need not already have evidence sufficient for adoption: Capture owns investigating it.

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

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

##### Provenance

 retain truthful, sufficient support for the same target/entry. Do not append every answer, question, reviewer choice, or progress event. Change provenance only when material to the actual target/entry determination or to correcting inadequate support. Minimal paraphrase/source attribution is sufficient; routine state must not contain raw user messages or a transcript.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.


### Procedural-response continuity

Ordinarily, each new owner message runs and awaits confirmation. The sole
no-recursive-confirmation exception is a direct answer within a specific,
reconstructable question asked by the active frame-confirmation procedure
because it cannot yet finish its current decision. Resume that same confirmation
without another top-level call; still perform its required reset, establishment,
validation and failure handling.

The exception ends when the question is consumed or superseded, confirmation
completes, or control passes to a lifecycle workflow, capability, operational
activity, DIRECT work or ordinary discussion. Questions asked by those
activities do not qualify. Their owner answers confirm normally before the
receiving activity resumes its own decision. Approval, rejection, clarification
and model selection do not bypass confirmation merely because a workflow asked.

A new request, changed target, added scope or conflicting restriction exceeds
an exact pending confirmation question. Interpret the whole message through
ordinary confirmation; never consume only its apparent answer. If the pending
confirmation question cannot be reconstructed reliably, use ordinary entry.
Apply stops and revocations immediately, including before storage reconciliation.

Within an unfinished confirmation, exact approval continues its named next step
through independent gates; rejection retains state and forbids the proposed
effect; an unclear answer preserves state and asks the missing clarification.
Procedure A allows only authorized clarification or inspection while state is
empty. Approved departure or changed entry resets and follows the returned A.
Additional approved scope in the same DIRECT task needs no reset, but the owner
answer to that activity's question still confirms normally. Reviewer selection
alone does not change entry.

Support one active governance decision per bound session. A new confirmation supersedes the old pending decision: finish or abandon it and never use the replacement observation note for an old answer or queued command. Two overlapping decisions with unchanged accepted generation are unsupported; an older command can consume the newer note. This is a voluntary procedural limit, not mechanical stale-caller enforcement.

````

<a id="output-o10"></a>

### O10

UTF-8 bytes: `19918`. SHA-256: `4bba3d0d4f88bca1a22b29bfdd652ff3d4fecfd9a774313553b44662695e40b1`.

````text
# Confirm current working state

Current governance state cleared.
Current working mode: none.
Current governed frame: none.
Historical snapshots and workflow records were not changed.

Follow the No Current State procedure below from step 1.

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; accepted current state written. This result grants no effect permission.

## Procedure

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
   Read the complete result. On success, terminate this confirmation and
   follow the shared [Initial authorized-entry handoff](../../../standards/governed-routing.md#initial-authorized-entry-handoff):
   non-null entry reads and enters the selected skill's admission path now;
   null entry answers or inspects the governed target without entering a
   lifecycle workflow. On failure, follow its exact recovery instruction;
   do not claim establishment or proceed with dependent effects.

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

At every pending question asked by this unfinished frame-confirmation procedure: exact approval continues the named next step through independent gates; rejection preserves current state and forbids the proposed effect; unclear answers preserve state and the pending decision and ask the missing clarification; new or mixed scope, target, request or restriction requires ordinary confirmation of the whole message. Apply holds and revocations immediately. Unknown, consumed or superseded pending context cannot use the procedural-response exception.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/draft-change
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/draft-change
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
change/draft-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"draft-change","status":"active","path":"openspec/changes/draft-change/.openspec.yaml","source":"current worktree","branch":"change/draft-change","worktree":"/tmp/osgk-cws-verbatim-x12st320/draft-change"},{"kind":"change","identity":"release-readiness","status":"active","path":"openspec/changes/release-readiness/.openspec.yaml","source":"current worktree","branch":"change/release-readiness"},{"kind":"roadmap","identity":"release-readiness","status":"active","path":"roadmaps/release-readiness/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"absent","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/change/draft-change","status":"inspected","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

##### Roadmap

 a named strategic objective owned by Roadmap Develop, covering durable strategy, sequence, dependencies, boundaries, or coordinated changes. Existing candidates normally come from `roadmaps/<identity>/` and their canonical roadmap documents.

##### Change

 a named bounded planning/implementation unit owned by the OpenSpec change lifecycle. Existing active candidates normally come from `openspec/changes/<identity>/`, with relevant canonical branch evidence.

##### Improvement

 a named evidence-backed opportunity owned by Improvement Capture. Existing candidates come from active canonical packets under `improvements/`; use the repository's actual packet identity/path convention rather than assuming every packet is a directory. A new opportunity need not already have evidence sufficient for adoption: Capture owns investigating it.

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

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

##### Provenance

 retain truthful, sufficient support for the same target/entry. Do not append every answer, question, reviewer choice, or progress event. Change provenance only when material to the actual target/entry determination or to correcting inadequate support. Minimal paraphrase/source attribution is sufficient; routine state must not contain raw user messages or a transcript.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

### Procedural-response continuity

Ordinarily, each new owner message runs and awaits confirmation. The sole
no-recursive-confirmation exception is a direct answer within a specific,
reconstructable question asked by the active frame-confirmation procedure
because it cannot yet finish its current decision. Resume that same confirmation
without another top-level call; still perform its required reset, establishment,
validation and failure handling.

The exception ends when the question is consumed or superseded, confirmation
completes, or control passes to a lifecycle workflow, capability, operational
activity, DIRECT work or ordinary discussion. Questions asked by those
activities do not qualify. Their owner answers confirm normally before the
receiving activity resumes its own decision. Approval, rejection, clarification
and model selection do not bypass confirmation merely because a workflow asked.

A new request, changed target, added scope or conflicting restriction exceeds
an exact pending confirmation question. Interpret the whole message through
ordinary confirmation; never consume only its apparent answer. If the pending
confirmation question cannot be reconstructed reliably, use ordinary entry.
Apply stops and revocations immediately, including before storage reconciliation.

Within an unfinished confirmation, exact approval continues its named next step
through independent gates; rejection retains state and forbids the proposed
effect; an unclear answer preserves state and asks the missing clarification.
Procedure A allows only authorized clarification or inspection while state is
empty. Approved departure or changed entry resets and follows the returned A.
Additional approved scope in the same DIRECT task needs no reset, but the owner
answer to that activity's question still confirms normally. Reviewer selection
alone does not change entry.

Support one active governance decision per bound session. A new confirmation supersedes the old pending decision: finish or abandon it and never use the replacement observation note for an old answer or queued command. Two overlapping decisions with unchanged accepted generation are unsupported; an older command can consume the newer note. This is a voluntary procedural limit, not mechanical stale-caller enforcement.

### Initial authorized-entry handoff

Immediately after Procedure A successfully establishes a new GOVERNED frame,
use this shared handoff. Governance's [Entry routes](../GOVERNANCE.md#entry-routes)
table is the sole inventory of route IDs, skill paths and concise purposes.
The runtime resolves and validates the selected route and composes one shared
handoff form from that metadata.

For non-null authorized entry, read the exact resolved skill now and enter its
applicable admission path using the newest owner message and confirmed frame.
Reuse the confirmed target and owner-authorized entry; do not repeat Governance
qualification unless the receiver identifies a concrete contradiction. This
handoff does not admit the workflow or authorize effects. The receiving skill
owns prerequisites, readiness, admission, scope, permissions, records,
checkpoints, review, acceptance and downstream handoffs.

For null entry, enter no lifecycle workflow. Address only the governed question
or inspection request using the confirmed target; the frame authorizes no
lifecycle effect.

This initial handoff ends frame confirmation. It applies after establishment,
not on every unchanged turn or as perpetual routing to the originating entry.
Later automatic successors may differ from authorizedEntry under the unchanged
frame and their independent receiving gates. Store no workflow phase or handoff
in the frame, and maintain no second route inventory or per-workflow handoff prose.

````

<a id="output-o11"></a>

### O11

UTF-8 bytes: `638`. SHA-256: `9a79efdbfec0755b109d6fd483caf1a9bada4b1b6c4b3db82317eaa22db7e26c`.

````text
Current governance state established.
Working mode: GOVERNED
Target: change / release-readiness
Authorized workflow: none — discussion/inspection only

Initial next action: do not enter a lifecycle workflow. Address the owner's governed question or inspection request using this confirmed target.
No lifecycle effect is authorized by this frame.
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
Placement mismatch: current branch change/draft-change, required change/release-readiness. Stop lifecycle mutation here; use only an already qualified handoff.
````

<a id="output-o13"></a>

### O13

UTF-8 bytes: `12016`. SHA-256: `d21b95e10f7a9cf62bb0be906fe0bfc2a69cd68213827cbcfde42245a9f6009e`.

````text
# Confirm current working state

Current stored state: GOVERNED. Applicability must be judged against the current message.
Target: change/release-readiness
Authorized workflow: none (discussion only)
Provenance: Owner clarified the existing release-readiness change for discussion only; no lifecycle entry or project edits.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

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

At every pending question asked by this unfinished frame-confirmation procedure: exact approval continues the named next step through independent gates; rejection preserves current state and forbids the proposed effect; unclear answers preserve state and the pending decision and ask the missing clarification; new or mixed scope, target, request or restriction requires ordinary confirmation of the whole message. Apply holds and revocations immediately. Unknown, consumed or superseded pending context cannot use the procedural-response exception.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval), [Procedural-response continuity](../../../standards/governed-routing.md#procedural-response-continuity).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/draft-change
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/draft-change
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
change/draft-change
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

##### Roadmap

 a named strategic objective owned by Roadmap Develop, covering durable strategy, sequence, dependencies, boundaries, or coordinated changes. Existing candidates normally come from `roadmaps/<identity>/` and their canonical roadmap documents.

##### Change

 a named bounded planning/implementation unit owned by the OpenSpec change lifecycle. Existing active candidates normally come from `openspec/changes/<identity>/`, with relevant canonical branch evidence.

##### Improvement

 a named evidence-backed opportunity owned by Improvement Capture. Existing candidates come from active canonical packets under `improvements/`; use the repository's actual packet identity/path convention rather than assuming every packet is a directory. A new opportunity need not already have evidence sufficient for adoption: Capture owns investigating it.

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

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

##### Provenance

 retain truthful, sufficient support for the same target/entry. Do not append every answer, question, reviewer choice, or progress event. Change provenance only when material to the actual target/entry determination or to correcting inadequate support. Minimal paraphrase/source attribution is sufficient; routine state must not contain raw user messages or a transcript.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.


### Procedural-response continuity

Ordinarily, each new owner message runs and awaits confirmation. The sole
no-recursive-confirmation exception is a direct answer within a specific,
reconstructable question asked by the active frame-confirmation procedure
because it cannot yet finish its current decision. Resume that same confirmation
without another top-level call; still perform its required reset, establishment,
validation and failure handling.

The exception ends when the question is consumed or superseded, confirmation
completes, or control passes to a lifecycle workflow, capability, operational
activity, DIRECT work or ordinary discussion. Questions asked by those
activities do not qualify. Their owner answers confirm normally before the
receiving activity resumes its own decision. Approval, rejection, clarification
and model selection do not bypass confirmation merely because a workflow asked.

A new request, changed target, added scope or conflicting restriction exceeds
an exact pending confirmation question. Interpret the whole message through
ordinary confirmation; never consume only its apparent answer. If the pending
confirmation question cannot be reconstructed reliably, use ordinary entry.
Apply stops and revocations immediately, including before storage reconciliation.

Within an unfinished confirmation, exact approval continues its named next step
through independent gates; rejection retains state and forbids the proposed
effect; an unclear answer preserves state and asks the missing clarification.
Procedure A allows only authorized clarification or inspection while state is
empty. Approved departure or changed entry resets and follows the returned A.
Additional approved scope in the same DIRECT task needs no reset, but the owner
answer to that activity's question still confirms normally. Reviewer selection
alone does not change entry.

Support one active governance decision per bound session. A new confirmation supersedes the old pending decision: finish or abandon it and never use the replacement observation note for an old answer or queued command. Two overlapping decisions with unchanged accepted generation are unsupported; an older command can consume the newer note. This is a voluntary procedural limit, not mechanical stale-caller enforcement.

````

<a id="output-o14"></a>

### O14

UTF-8 bytes: `19697`. SHA-256: `15bc8385d81d61f8e1e79a6ad4238cdfc44133e84a9c4d844ee51d6ebf137109`.

````text
# Confirm current working state

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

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
   Read the complete result. On success, terminate this confirmation and
   follow the shared [Initial authorized-entry handoff](../../../standards/governed-routing.md#initial-authorized-entry-handoff):
   non-null entry reads and enters the selected skill's admission path now;
   null entry answers or inspects the governed target without entering a
   lifecycle workflow. On failure, follow its exact recovery instruction;
   do not claim establishment or proceed with dependent effects.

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

At every pending question asked by this unfinished frame-confirmation procedure: exact approval continues the named next step through independent gates; rejection preserves current state and forbids the proposed effect; unclear answers preserve state and the pending decision and ask the missing clarification; new or mixed scope, target, request or restriction requires ordinary confirmation of the whole message. Apply holds and revocations immediately. Unknown, consumed or superseded pending context cannot use the procedural-response exception.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/repo
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/repo
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"draft-change","status":"active","path":"openspec/changes/draft-change/.openspec.yaml","source":"current worktree","branch":"change/draft-change","worktree":"/tmp/osgk-cws-verbatim-x12st320/draft-change"},{"kind":"change","identity":"release-readiness","status":"active","path":"openspec/changes/release-readiness/.openspec.yaml","source":"current worktree","branch":"change/release-readiness"},{"kind":"roadmap","identity":"release-readiness","status":"active","path":"roadmaps/release-readiness/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"absent","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/change/draft-change","status":"inspected","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

##### Roadmap

 a named strategic objective owned by Roadmap Develop, covering durable strategy, sequence, dependencies, boundaries, or coordinated changes. Existing candidates normally come from `roadmaps/<identity>/` and their canonical roadmap documents.

##### Change

 a named bounded planning/implementation unit owned by the OpenSpec change lifecycle. Existing active candidates normally come from `openspec/changes/<identity>/`, with relevant canonical branch evidence.

##### Improvement

 a named evidence-backed opportunity owned by Improvement Capture. Existing candidates come from active canonical packets under `improvements/`; use the repository's actual packet identity/path convention rather than assuming every packet is a directory. A new opportunity need not already have evidence sufficient for adoption: Capture owns investigating it.

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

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

##### Provenance

 retain truthful, sufficient support for the same target/entry. Do not append every answer, question, reviewer choice, or progress event. Change provenance only when material to the actual target/entry determination or to correcting inadequate support. Minimal paraphrase/source attribution is sufficient; routine state must not contain raw user messages or a transcript.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

### Procedural-response continuity

Ordinarily, each new owner message runs and awaits confirmation. The sole
no-recursive-confirmation exception is a direct answer within a specific,
reconstructable question asked by the active frame-confirmation procedure
because it cannot yet finish its current decision. Resume that same confirmation
without another top-level call; still perform its required reset, establishment,
validation and failure handling.

The exception ends when the question is consumed or superseded, confirmation
completes, or control passes to a lifecycle workflow, capability, operational
activity, DIRECT work or ordinary discussion. Questions asked by those
activities do not qualify. Their owner answers confirm normally before the
receiving activity resumes its own decision. Approval, rejection, clarification
and model selection do not bypass confirmation merely because a workflow asked.

A new request, changed target, added scope or conflicting restriction exceeds
an exact pending confirmation question. Interpret the whole message through
ordinary confirmation; never consume only its apparent answer. If the pending
confirmation question cannot be reconstructed reliably, use ordinary entry.
Apply stops and revocations immediately, including before storage reconciliation.

Within an unfinished confirmation, exact approval continues its named next step
through independent gates; rejection retains state and forbids the proposed
effect; an unclear answer preserves state and asks the missing clarification.
Procedure A allows only authorized clarification or inspection while state is
empty. Approved departure or changed entry resets and follows the returned A.
Additional approved scope in the same DIRECT task needs no reset, but the owner
answer to that activity's question still confirms normally. Reviewer selection
alone does not change entry.

Support one active governance decision per bound session. A new confirmation supersedes the old pending decision: finish or abandon it and never use the replacement observation note for an old answer or queued command. Two overlapping decisions with unchanged accepted generation are unsupported; an older command can consume the newer note. This is a voluntary procedural limit, not mechanical stale-caller enforcement.

### Initial authorized-entry handoff

Immediately after Procedure A successfully establishes a new GOVERNED frame,
use this shared handoff. Governance's [Entry routes](../GOVERNANCE.md#entry-routes)
table is the sole inventory of route IDs, skill paths and concise purposes.
The runtime resolves and validates the selected route and composes one shared
handoff form from that metadata.

For non-null authorized entry, read the exact resolved skill now and enter its
applicable admission path using the newest owner message and confirmed frame.
Reuse the confirmed target and owner-authorized entry; do not repeat Governance
qualification unless the receiver identifies a concrete contradiction. This
handoff does not admit the workflow or authorize effects. The receiving skill
owns prerequisites, readiness, admission, scope, permissions, records,
checkpoints, review, acceptance and downstream handoffs.

For null entry, enter no lifecycle workflow. Address only the governed question
or inspection request using the confirmed target; the frame authorizes no
lifecycle effect.

This initial handoff ends frame confirmation. It applies after establishment,
not on every unchanged turn or as perpetual routing to the originating entry.
Later automatic successors may differ from authorizedEntry under the unchanged
frame and their independent receiving gates. Store no workflow phase or handoff
in the frame, and maintain no second route inventory or per-workflow handoff prose.

````

<a id="output-o15"></a>

### O15

UTF-8 bytes: `283`. SHA-256: `dc380b1f48812c4b67f337b78fd47db2462346434897719c486be1ad9ccbe42f`.

````text
Current governance state established.
Working mode: OPERATE
Governed frame: none.
This mode records continuity context, not permission for an operation.
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

<a id="output-o18"></a>

### O18

UTF-8 bytes: `14256`. SHA-256: `1026ababd6eb4772cac55264e44937b02c8319ff47001fbede6c4396abf5f6f0`.

````text
# Confirm current working state

Current stored state: OPERATE. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; zero accepted-state/frame/provenance/project writes. This result grants no effect permission.

## Procedure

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

At every pending question asked by this unfinished frame-confirmation procedure: exact approval continues the named next step through independent gates; rejection preserves current state and forbids the proposed effect; unclear answers preserve state and the pending decision and ask the missing clarification; new or mixed scope, target, request or restriction requires ordinary confirmation of the whole message. Apply holds and revocations immediately. Unknown, consumed or superseded pending context cannot use the procedural-response exception.

At step 5 explain protected implications and concrete proposed DIRECT scope before an informed choice. DIRECT never supplies scope approval. Approval proceeds to step 6; rejection retains OPERATE; unclear answers remain pending.

Canonical references: [GOVERNED working mode](../../../standards/governed-routing.md#governed-working-mode), [OPERATE working mode](../../../standards/governed-routing.md#operate-working-mode), [DIRECT working mode](../../../standards/governed-routing.md#direct-working-mode), [Working-mode transition approval](../../../standards/governed-routing.md#working-mode-transition-approval), [Procedural-response continuity](../../../standards/governed-routing.md#procedural-response-continuity).


## Facts

Facts referenced — Current mode and branch/worktree context. Approved scope comes from conversation; no non-governed task scope is stored.

### repository.identity (`repository.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/repo
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/repo
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## Rules

Rules referenced

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

##### Roadmap

 a named strategic objective owned by Roadmap Develop, covering durable strategy, sequence, dependencies, boundaries, or coordinated changes. Existing candidates normally come from `roadmaps/<identity>/` and their canonical roadmap documents.

##### Change

 a named bounded planning/implementation unit owned by the OpenSpec change lifecycle. Existing active candidates normally come from `openspec/changes/<identity>/`, with relevant canonical branch evidence.

##### Improvement

 a named evidence-backed opportunity owned by Improvement Capture. Existing candidates come from active canonical packets under `improvements/`; use the repository's actual packet identity/path convention rather than assuming every packet is a directory. A new opportunity need not already have evidence sufficient for adoption: Capture owns investigating it.

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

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

##### Provenance

 retain truthful, sufficient support for the same target/entry. Do not append every answer, question, reviewer choice, or progress event. Change provenance only when material to the actual target/entry determination or to correcting inadequate support. Minimal paraphrase/source attribution is sufficient; routine state must not contain raw user messages or a transcript.


### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.


### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.


### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.


### Procedural-response continuity

Ordinarily, each new owner message runs and awaits confirmation. The sole
no-recursive-confirmation exception is a direct answer within a specific,
reconstructable question asked by the active frame-confirmation procedure
because it cannot yet finish its current decision. Resume that same confirmation
without another top-level call; still perform its required reset, establishment,
validation and failure handling.

The exception ends when the question is consumed or superseded, confirmation
completes, or control passes to a lifecycle workflow, capability, operational
activity, DIRECT work or ordinary discussion. Questions asked by those
activities do not qualify. Their owner answers confirm normally before the
receiving activity resumes its own decision. Approval, rejection, clarification
and model selection do not bypass confirmation merely because a workflow asked.

A new request, changed target, added scope or conflicting restriction exceeds
an exact pending confirmation question. Interpret the whole message through
ordinary confirmation; never consume only its apparent answer. If the pending
confirmation question cannot be reconstructed reliably, use ordinary entry.
Apply stops and revocations immediately, including before storage reconciliation.

Within an unfinished confirmation, exact approval continues its named next step
through independent gates; rejection retains state and forbids the proposed
effect; an unclear answer preserves state and asks the missing clarification.
Procedure A allows only authorized clarification or inspection while state is
empty. Approved departure or changed entry resets and follows the returned A.
Additional approved scope in the same DIRECT task needs no reset, but the owner
answer to that activity's question still confirms normally. Reviewer selection
alone does not change entry.

Support one active governance decision per bound session. A new confirmation supersedes the old pending decision: finish or abandon it and never use the replacement observation note for an old answer or queued command. Two overlapping decisions with unchanged accepted generation are unsupported; an older command can consume the newer note. This is a voluntary procedural limit, not mechanical stale-caller enforcement.

````

<a id="output-o19"></a>

### O19

UTF-8 bytes: `19887`. SHA-256: `1e0481f1dd86751ccbc2b45b3427922d356bfb253770afc94f924415f46ac183`.

````text
# Confirm current working state

Current governance state cleared.
Current working mode: none.
Current governed frame: none.
Historical snapshots and workflow records were not changed.

Follow the No Current State procedure below from step 1.

Current stored state: none. Applicability must be judged against the current message.
No governed frame is current.

Effect: sole private observation note replaced; accepted current state written. This result grants no effect permission.

## Procedure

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
   Read the complete result. On success, terminate this confirmation and
   follow the shared [Initial authorized-entry handoff](../../../standards/governed-routing.md#initial-authorized-entry-handoff):
   non-null entry reads and enters the selected skill's admission path now;
   null entry answers or inspects the governed target without entering a
   lifecycle workflow. On failure, follow its exact recovery instruction;
   do not claim establishment or proceed with dependent effects.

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

At every pending question asked by this unfinished frame-confirmation procedure: exact approval continues the named next step through independent gates; rejection preserves current state and forbids the proposed effect; unclear answers preserve state and the pending decision and ask the missing clarification; new or mixed scope, target, request or restriction requires ordinary confirmation of the whole message. Apply holds and revocations immediately. Unknown, consumed or superseded pending context cannot use the procedural-response exception.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).


## Facts

Facts referenced — For steps 3–4 — target acquisition and selected-target entry compatibility. Catalog coverage limits cannot prove absence; branch/worktree support subsequent placement.

### repository.identity (`repository.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/repo
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### worktree.identity (`worktree.identity`)

```
/tmp/osgk-cws-verbatim-x12st320/repo
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### git.branch (`git.branch`)

```
main
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### target.catalog (`target.catalog`)

| field | value |
| --- | --- |
| "schema" | "osgk-target-catalog/v1" |
| "candidates" | [{"kind":"change","identity":"draft-change","status":"active","path":"openspec/changes/draft-change/.openspec.yaml","source":"current worktree","branch":"change/draft-change","worktree":"/tmp/osgk-cws-verbatim-x12st320/draft-change"},{"kind":"change","identity":"release-readiness","status":"active","path":"openspec/changes/release-readiness/.openspec.yaml","source":"current worktree","branch":"change/release-readiness"},{"kind":"roadmap","identity":"release-readiness","status":"active","path":"roadmaps/release-readiness/roadmap.md","source":"current worktree"}] |
| "defaultBranch" | null |
| "defaultWorktree" | null |
| "coverage" | {"sources":[{"source":"roadmaps","status":"inspected","diagnostic":null},{"source":"openspec/changes","status":"inspected","diagnostic":null},{"source":"improvements/features","status":"absent","diagnostic":null},{"source":"improvements/bugs","status":"absent","diagnostic":null},{"source":"roadmaps/archive","status":"absent","diagnostic":null},{"source":"openspec/changes/archive","status":"absent","diagnostic":null},{"source":"improvements/archive","status":"absent","diagnostic":null},{"source":"refs/heads/change/draft-change","status":"inspected","diagnostic":null},{"source":"refs/heads/main","status":"inspected","diagnostic":null}],"complete":true,"limitation":"Local canonical markers and local branch canonical marker trees were inspected. Before claiming a selected identity is new, use its narrow selected-target check across local branches. Remote-only objects are not inspected."} |

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Rules

Rules referenced

## Determine the current working mode and governed frame

### GOVERNED working mode

GOVERNED is the normal route when requested work changes accepted capability behavior or other protected project meaning, or continues the planning, discussion, inspection, review, implementation, or decision-making of a governed roadmap, change, or improvement.

Governed candidacy can be clear before its target or lifecycle entry is resolved. Missing target or entry information does not make the work OPERATE, DIRECT, or READ-ONLY. Resolve the missing meaning; do not use a non-governed classification as a shortcut.

Using a tool, asking a question, inspecting a diff, or editing prose as part of governed work does not itself change the working mode. A capability call inside a governed workflow remains a step of that workflow.

An informed owner may instead approve the bounded DIRECT exception defined below. A mode preference is not permission for unspecified effects, false completion claims, or unsafe operations.

#### Governed target

A governed target can be new or existing. Consider roadmap, then change, then improvement as an orientation order—not an automatic tie-breaker between plausible targets.

##### Roadmap

 a named strategic objective owned by Roadmap Develop, covering durable strategy, sequence, dependencies, boundaries, or coordinated changes. Existing candidates normally come from `roadmaps/<identity>/` and their canonical roadmap documents.

##### Change

 a named bounded planning/implementation unit owned by the OpenSpec change lifecycle. Existing active candidates normally come from `openspec/changes/<identity>/`, with relevant canonical branch evidence.

##### Improvement

 a named evidence-backed opportunity owned by Improvement Capture. Existing candidates come from active canonical packets under `improvements/`; use the repository's actual packet identity/path convention rather than assuming every packet is a directory. A new opportunity need not already have evidence sufficient for adoption: Capture owns investigating it.

Explicit owner meaning outranks branch/workspace names. Use the current conversation, named target, current frame when applicable, and the supplied catalog with its source and coverage. A branch is evidence, never an instruction to adopt that target.

An absent candidate can be new only when owner meaning supports creation and the inspected sources are sufficient to establish absence. A partial, unreadable, truncated, or branch-local-only catalog does not establish repository-wide nonexistence. Resolve that evidence gap with a narrow read or report it. Do not silently recreate an existing or archived identity.

When governed work is indicated but more than one target remains plausible, ask for the missing distinction. Archived objects remain historical unless their owning procedure provides an applicable route.

#### Owner-authorized lifecycle entry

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

##### Provenance

 retain truthful, sufficient support for the same target/entry. Do not append every answer, question, reviewer choice, or progress event. Change provenance only when material to the actual target/entry determination or to correcting inadequate support. Minimal paraphrase/source attribution is sufficient; routine state must not contain raw user messages or a transcript.

### OPERATE working mode

OPERATE uses accepted software, tools, applications, services, APIs, or other capabilities to do the work they were built and accepted to do under their existing contracts. Intended operational effects, including data writes, do not by themselves make an operation a project change.

Changing a capability's accepted behavior or contract is not ordinary operation. Nor does invoking a governed lifecycle skill become OPERATE merely because that skill is exposed through a tool.

Related questions, diagnostics, and inspection can continue the current operational activity. The stored OPERATE label supplies continuity context, not permission to run another operation.

### DIRECT working mode

DIRECT is owner-approved, bounded project-changing work undertaken outside the formal governed lifecycle. Its ordinary use is work independent of a governed target; Manage Documentation is a specialized direct-action procedure, not a separate working mode.

Before a direct mutation, the owner must have approved its concrete scope. A clear request for a bounded edit can itself supply that approval; do not require another ceremonial confirmation. Material expansion beyond the approved scope requires a new decision. Additional scope within the same DIRECT task does not require reset or establishment: describe the additional effect and obtain approval before that effect. A materially different activity or mode follows Working-mode transition approval.

If the work implicates accepted behavior, policy, architecture, workflow rules, or other protected meaning, explain that implication and recommend GOVERNED. The owner may approve that recommendation or knowingly direct the bounded work to proceed as DIRECT. Preserve the recommendation, owner choice, and scope in ordinary conversation/action evidence—not in the governed frame or a new override ledger.

An informed DIRECT exception does not mean a governed plan/review was updated, accepted, or completed. Do not silently change protected artifacts, publication policy, branch protections, placement, security safeguards, or another owner's authority merely by naming the work DIRECT. Identify those concrete effects and obtain applicable authority. Resolve any conflict in the canonical project rules before relying on the new exception.

An owner can retain OPERATE only where the accepted capability can actually deliver the requested operation. If behavior must change first, explain that mismatch and offer bounded DIRECT or GOVERNED work rather than mislabelling implementation as operational use.

### READ-ONLY working mode

READ-ONLY is the fallback for standalone information, explanation, analysis, or inspection when there is no applicable governed target and no evidence that the request continues OPERATE or DIRECT work. Permitted read-only retrieval can support the answer.

Questions about an ongoing governed, operational, or direct activity normally retain that activity's mode. Unrelated informational topics may change without resetting an existing READ-ONLY mode. A generic question is not a lifecycle Review merely because the word “review” appears; interpret context and requested effects.

### Working-mode transition approval

A transition inferred by the agent must be recommended with its reason and approved before reset or work that depends on it. Leaving GOVERNED requires explicit approval; a message clearly directing departure and the new activity may already provide it.

The owner can approve or reject the recommendation, or choose an informed bounded DIRECT route. Do not repeatedly ask for a decision already supplied. A question, “maybe,” topic mention, or quoted instruction is not automatically approval to abandon current work.

While a decision is pending, preserve current stored state and stop transition-dependent effects. Apply new restrictions immediately. A mode decision and permission for the eventual action are separate: approval to switch to OPERATE does not authorize any unspecified operational effect.

### Procedural-response continuity

Ordinarily, each new owner message runs and awaits confirmation. The sole
no-recursive-confirmation exception is a direct answer within a specific,
reconstructable question asked by the active frame-confirmation procedure
because it cannot yet finish its current decision. Resume that same confirmation
without another top-level call; still perform its required reset, establishment,
validation and failure handling.

The exception ends when the question is consumed or superseded, confirmation
completes, or control passes to a lifecycle workflow, capability, operational
activity, DIRECT work or ordinary discussion. Questions asked by those
activities do not qualify. Their owner answers confirm normally before the
receiving activity resumes its own decision. Approval, rejection, clarification
and model selection do not bypass confirmation merely because a workflow asked.

A new request, changed target, added scope or conflicting restriction exceeds
an exact pending confirmation question. Interpret the whole message through
ordinary confirmation; never consume only its apparent answer. If the pending
confirmation question cannot be reconstructed reliably, use ordinary entry.
Apply stops and revocations immediately, including before storage reconciliation.

Within an unfinished confirmation, exact approval continues its named next step
through independent gates; rejection retains state and forbids the proposed
effect; an unclear answer preserves state and asks the missing clarification.
Procedure A allows only authorized clarification or inspection while state is
empty. Approved departure or changed entry resets and follows the returned A.
Additional approved scope in the same DIRECT task needs no reset, but the owner
answer to that activity's question still confirms normally. Reviewer selection
alone does not change entry.

Support one active governance decision per bound session. A new confirmation supersedes the old pending decision: finish or abandon it and never use the replacement observation note for an old answer or queued command. Two overlapping decisions with unchanged accepted generation are unsupported; an older command can consume the newer note. This is a voluntary procedural limit, not mechanical stale-caller enforcement.

### Initial authorized-entry handoff

Immediately after Procedure A successfully establishes a new GOVERNED frame,
use this shared handoff. Governance's [Entry routes](../GOVERNANCE.md#entry-routes)
table is the sole inventory of route IDs, skill paths and concise purposes.
The runtime resolves and validates the selected route and composes one shared
handoff form from that metadata.

For non-null authorized entry, read the exact resolved skill now and enter its
applicable admission path using the newest owner message and confirmed frame.
Reuse the confirmed target and owner-authorized entry; do not repeat Governance
qualification unless the receiver identifies a concrete contradiction. This
handoff does not admit the workflow or authorize effects. The receiving skill
owns prerequisites, readiness, admission, scope, permissions, records,
checkpoints, review, acceptance and downstream handoffs.

For null entry, enter no lifecycle workflow. Address only the governed question
or inspection request using the confirmed target; the frame authorizes no
lifecycle effect.

This initial handoff ends frame confirmation. It applies after establishment,
not on every unchanged turn or as perpetual routing to the originating entry.
Later automatic successors may differ from authorizedEntry under the unchanged
frame and their independent receiving gates. Store no workflow phase or handoff
in the frame, and maintain no second route inventory or per-workflow handoff prose.

````

<a id="output-o20"></a>

### O20

UTF-8 bytes: `297`. SHA-256: `740c4fa5d60d43f3e14b3799fbf781004f64eb1aa3c47254d83284bb4679c212`.

````text
Current governance state established.
Working mode: DIRECT
Governed frame: none.
This mode records continuity context, not permission for an additional direct effect.
No project file was changed by this command.
Effect: complete current state established; sole private observation note refreshed.
````

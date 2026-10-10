# Human Acceptance journey: target and authority frame

## Current CWS inspection path — pending HA1–HA3

Begin with the [corrected plan and retained evidence](../evidence.md#accepted-cws-correction-realization--2026-10-02),
the [current runtime guide](../../../../../.openspec-kit/docs/agent-action-runtime.md)
and the [historical A/B/C assessment](cws-canary-assessment.md). The old protocols
and terminal outcomes remain historical. Required future evidence uses focused
mechanics, small semantic probes and one short integration smoke; no uninterrupted
A14/B13/C12 success is required. Preparation and deterministic checks do not
establish behavioral success or Human Acceptance.

For HA1, inspect absence plus the four modes, complete A establishment, tailored
B–E continuation, acquisition and READ-ONLY fallback. New non-null GOVERNED
establishment should show the exact selected skill loaded through the shared
initial handoff and its independent admission gate. Null enters no lifecycle
workflow. Later automatic successors retain the originating entry.

For HA2, distinguish a direct answer to a specific unfinished frame-confirmation
question (same confirmation resumes without recursion) from a lifecycle or
activity answer (normal confirmation first). Inspect approved/denied transitions,
informed bounded DIRECT with visible file/effect scope, mixed replies, immediate
revocation and recovery. Neither a mode nor a frame supplies effect permission.
B2's frozen bypass expectation is superseded, not passed; producing-session
ordinal 600 confirms a workflow answer correctly. C4 supports rejection and
non-mutation, not future workflow-answer bypass; C5's hidden scope is a preparation
defect, and its effect remains unrun.

For HA3, inspect canonical rule and route ownership, one shared renderer,
private-note effects, zero accepted-state/project writes during unchanged
continuation, live-GOVERNED snapshots and preserved captures. Reset and
establishment refresh the sole note. New confirmation supersedes its prior
decision; overlapping same-session decisions with unchanged generation remain
unsupported. Old private schemas need an owner-started fresh supported session.

Use applicable retained observations plus separately authorized small probes
and the final integration smoke, each with truthful outcomes and limits. Ordinary
probes use proportional capture; the final smoke needs full primary JSONL and
independent trace challenge through originating Change Review. Reuse qualified
watchdog evidence unless its mechanism changes. None of this replaces independent
Change Review or the owner's HA1–HA3 decisions. Roadmap update is deferred: the
corrected change is standalone and claims no current roadmap fit or effects.
The sections below preserve observations of predecessor contracts.

## Historical v5 inspection path — predecessor HA guidance

Begin with the Task 29 delivery evidence and, when available, the separately
authorized A/B/C canary captures. The current frame has
`target.kind` (`roadmap`, `improvement`, or `change`), `target.identity`, an
optional roadmap relationship, and compatible `authorizedEntry` with owner
provenance. Ordinary entry is read only. Full `requalify` acquires a target
without requiring `--change`; its compact repository catalog and branch are
evidence for the agent, while the newest owner message remains in the
conversation. New/existing state and placement stay outside the frame.

For HA1, inspect whether the agent identifies the right target and entry,
keeps ordinary questions and operations write free, and handles direct work
without a fake frame. For HA2, inspect unchanged automatic handoffs, guarded
later entry amendments, current-session restrictions, candidate ambiguity,
placement mismatch and hard-stop behavior. For HA3, compare the current v5
private state and v3 checkpoint projection with historical committed bytes,
independent workflow gates, the Task 28 timeout failure and the separate
placement foundation. Scripted tests and earlier captures do not substitute
for the new observations or owner acceptance. HA1–HA3 remain pending.

For historical comparison, read the [Task 27 claim-specific assessment](task27-claim-assessment.md), then its linked Task 26 successor captures. The Task 25 direct review, three observed calls, and script journey below remain historical evidence. Open their Stage 2 and Stage 1 outputs when you need the full text. Long outputs are collapsed and have visible start and end labels.

This is an owner inspection surface, not acceptance or authority. The generated examples use script-supplied judgments; only the separately labeled observed calls show what this agent actually invoked and read in one Codex-through-Paseo turn. `<WORKTREE>`, `<PRIVATE_RUNTIME>`, `<PRIVATE_PACKET_DIR>`, `<TEST_AGENT>`, `<TEST_THREAD>`, `<CODEX_THREAD>`, `<PASEO_AGENT>`, and `<OPENSPEC_EXECUTABLE>` replace environment-specific values. Request hashes identify unredacted packets.

## Evidence labels

- **Generated:** deterministic CLI output and rendered instructions from a temporary script binding.
- **Diagnostic:** direct record, packet, retry, and failure checks.
- **Client-observed:** this turn's retrieval, complete instruction read, and judgment submission, as shown below; one sequence is not a reliability claim.
- **Owner-accepted:** none. HA1–HA3 remain pending.

## Observed agent tool calls in this turn

This is one real Codex-through-Paseo sequence for the owner's readability request. It shows tool calls and the text returned to the agent. Private paths and client IDs are redacted. The agent's judgment is its own interpretation of the request; these observations do not establish repeated voluntary invocation, correct model judgment in other turns, or HA1–HA3.

1. **Retrieve the current frame.** The agent called `tools.exec_command` through `functions.exec` with:

   ```sh
   node .openspec-kit/bin/osgk.mjs governance.confirm-frame retrieve
   ```

   **CLI output begins**

   ```text
   # Governed-frame Stage 2 required

   Reason: qualification-identity-mismatch

   Read the complete Markdown instructions at:
   `<PRIVATE_PACKET_DIR>/d1d6e9b2e229331ef3c41d84ed93d49f289b61b19e70376e77301fe309ecd5e0.md`

   - Request: `d1d6e9b2e229331ef3c41d84ed93d49f289b61b19e70376e77301fe309ecd5e0`
   - Diagnostics: `<PRIVATE_PACKET_DIR>/d1d6e9b2e229331ef3c41d84ed93d49f289b61b19e70376e77301fe309ecd5e0.packet`
   - Bytes: 19474
   - SHA-256: `48958ec862d110c175be0236691cf161cda5fc0ae42a782055c84244cd4b2906`
   - Accepted revision: 2

   After reading the file, submit the applicable complete-frame, operation, or unresolved result with `osgk governance.confirm-frame submit`.
   ```

   **CLI output ends.** This response was a pointer to the instruction, not the instruction itself.

2. **Read the complete instruction.** The agent called `tools.exec_command` with `cat <PRIVATE_PACKET_DIR>/d1d6e9b2e229331ef3c41d84ed93d49f289b61b19e70376e77301fe309ecd5e0.md`. The [complete redacted text it saw](ha-observed-stage2.md) is a separate file so the call sequence stays readable. That file records the original byte count and SHA-256, plus the exact redactions. It begins `# Establish the current frame` and ends `OSGK_CONFIRM_FRAME_PACKET_COMPLETE`.

3. **Submit the agent's judgment.** The agent wrote this JSON to a private input file, then called `tools.exec_command` with `node .openspec-kit/bin/osgk.mjs governance.confirm-frame submit --judgment <PRIVATE_JUDGMENT.json>`:

   ```json
   {
     "request": "d1d6e9b2e229331ef3c41d84ed93d49f289b61b19e70376e77301fe309ecd5e0",
     "outcome": "qualified",
     "frame": {
       "schema": "osgk-governed-frame/v3",
       "target": {
         "identity": "confirm-governed-frame",
         "roadmap": "roadmaps/cli-agent-actions/roadmap.md#item-1"
       },
       "authority": {
         "grant": "Improve the existing confirm-governed-frame Human Acceptance journey's readability by making long CLI-output boundaries and sections easy to see, and include the agent's actual command invocation, judgment submission, and what it saw after each invocation where observed. Keep generated/script-supplied examples distinct from real Codex-through-Paseo tool observations, and preserve HA1\u2013HA3, restoration, completion, archive, and publication as pending. Treat this as delivered-document feedback entering Change Review Stage 2 and follow only its qualified within-plan correction route.",
         "provenance": [
           "Current owner request: the HA journey is hard to read; show CLI output boundaries and include agent tool calls, submission, and observed responses.",
           "Stable bounded CRB2 Change Review at 60b9d6f4447afddbbe8da16c33d9e4390f385280."
         ]
       }
     },
     "route": "osgk-change-review"
   }
   ```

   **CLI output begins**

   ```text
   Governed Frame
   - **Confirmation result:** qualified; source revision 2
   - **Target:** confirm-governed-frame (roadmaps/cli-agent-actions/roadmap.md#item-1)
   - **Authority:** Improve the existing confirm-governed-frame Human Acceptance journey's readability by making long CLI-output boundaries and sections easy to see, and include the agent's actual command invocation, judgment submission, and what it saw after each invocation where observed. Keep generated/script-supplied examples distinct from real Codex-through-Paseo tool observations, and preserve HA1–HA3, restoration, completion, archive, and publication as pending. Treat this as delivered-document feedback entering Change Review Stage 2 and follow only its qualified within-plan correction route.
   - **Observed workspace:** change/confirm-governed-frame at 60b9d6f4447afddbbe8da16c33d9e4390f385280; dirt 0
   - **Next:** Read `.agents/skills/osgk-change-review/SKILL.md` and enter its applicable admission path. Use the newest human message and the confirmed frame. This route neither admits the action nor enlarges authority.

   Accepted revision: 3. Recover accepted revision 3; obtain fresh confirmation before current reliance.
   ```

   **CLI output ends.** The returned route entered Change Review's own gate; the CLI result did not approve the documentation edit or decide Human Acceptance.

## Current corrected script example

The public command generated these complete instructions in a fresh temporary binding. A script supplied the generic frame and judgment. The outputs show the corrected target and printed-command guidance. Paths and IDs use the placeholders above; request hashes identify the unredacted originals. This is Generated evidence, not Client-observed or Owner-accepted evidence.

### Current Stage 2

<details>
<summary>Current Stage 2 — complete generated CLI instruction</summary>

**CLI output begins**

``````markdown
# Establish the current frame

## Procedure

1. Read this complete instruction. Stage 2 has already begun; do not retrieve
   again merely because a governing rule describes normal entry. Start with
   the newest authentic human request. Treat the prior frame as a candidate,
   not continuing permission.
2. Establish the exact target, then the owner's applicable authority. Preserve
   material limits, conditions, exclusions, pauses, required returns, and
   permitted continuation in the grant, with supporting provenance. Assessment
   is not implementation consent. Apply clear current restrictions immediately.
3. Choose the current entry route from that meaning and relevant workflow
   evidence. Routing neither admits a workflow nor determines its exact effects.
   Do not add currentAction, status, route, sequence, checkpoint, or workflow
   history to the frame. Use only the facts and rules needed for this decision.
4. If meaning is unresolved, return the specific reason and ask a question only
   when an owner decision is genuinely missing. Do not guess consequential
   permission. A pure accepted operation may return `operate`; a simultaneous
   development restriction must be handled before relying on an older grant.
5. Submit the applicable complete-frame, operation, or unresolved result using
   the exact request, JSON example, and command below. Do not submit section
   patches or repeat mechanical metadata. If newly necessary evidence or a
   changed target invalidates this request, obtain a fresh request for the
   intended target before submission. A request bound to one target cannot
   certify a different target or reuse its facts. An unbound first request
   needs target-specific facts before it can establish an OpenSpec change.
   Use the complete printed command, including selected rule options; when
   their applicability changes, obtain a fresh request.

Issued request: `b8535cdf5fc68688730a3efe364f59ccc52ff5ac2baa2be510754560010d3eb1`

Submit one JSON object using `osgk governance.confirm-frame submit --judgment <private-file>` or standard input:

```json
{
  "request": "b8535cdf5fc68688730a3efe364f59ccc52ff5ac2baa2be510754560010d3eb1",
  "outcome": "qualified",
  "frame": {
    "schema": "osgk-governed-frame/v3",
    "target": {
      "identity": "example-change"
    },
    "authority": {
      "grant": "The exact current owner permission and limits.",
      "provenance": [
        "Current owner direction."
      ]
    }
  },
  "route": "osgk-change-review"
}
```

For an accepted operation use {"request":"b8535cdf5fc68688730a3efe364f59ccc52ff5ac2baa2be510754560010d3eb1","outcome":"operate"}. For unresolved meaning use {"request":"b8535cdf5fc68688730a3efe364f59ccc52ff5ac2baa2be510754560010d3eb1","outcome":"unresolved","reason":"The specific missing meaning.","question":"The exact owner decision, if needed."}. Unknown or branch-specific extra fields are refused.

6. Follow the returned result. Successful qualification updates private session
   state, not Git, and returns a short header and exact workflow entry instruction.
   Place the header before substantive governed content, apply the receiving
   workflow's gate, and address the human request. An unresolved result permits
   no work relying on the unresolved meaning; an operational result follows
   the capability's own contract.
7. Follow the stated recovery instruction after failure or an uncertain
   response. Replay only an identical payload. Historical recovery does not
   provide a current route or revive revoked authority.

## Facts

Prior candidate frame, if available, shown exactly once:

```json
null
```

### Repository root (`repository.identity`)

Path:

```
<WORKTREE>
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
<WORKTREE>
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Observed commit (`git.head`)

```
ba43c7a7e6fd510c8fc21be65fb11da699d32d86
```

Source: git rev-parse HEAD · freshness: `every-confirmation`

Use: Observed HEAD is distinct from the trusted checkpoint.

### Worktree changes (`git.changes`)

Index/worktree columns and paths (verbatim):

```
 M .openspec-kit/bin/governance-confirm-frame.mjs
 M .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-2.md
 M .openspec-kit/docs/agent-action-runtime.md
 M .openspec-kit/lib/agent-action-runtime/inheritance.mjs
 M .openspec-kit/lib/agent-action-runtime/packet.mjs
 M .openspec-kit/lib/agent-action-runtime/template.mjs
 M tests/agent-action-runtime.test.mjs
```

Source: git status --porcelain=v1 --untracked-files=all · freshness: `every-confirmation`

Use: Dirt requires semantic attribution; presence alone proves no authority.

### Codex through Paseo adapter (`runtime.codex-paseo`)

| field | value |
| --- | --- |
| "status" | "supported" |
| "codexThread" | "<TEST_THREAD>" |
| "paseoAgent" | "<TEST_AGENT>" |

Source: CODEX_THREAD_ID and PASEO_AGENT_ID · freshness: `every-confirmation`

Use: Environment bindings identify only the supported development adapter.

### Session binding (`session.binding`)

**repository**

```
<WORKTREE>
```

**worktree**

```
<WORKTREE>
```

**codexThread**

```
<TEST_THREAD>
```

**paseoAgent**

```
<TEST_AGENT>
```

Source: current user, repository, worktree, Codex thread, Paseo agent · freshness: `every-confirmation`

Use: A matching binding permits lookup, not inheritance or authority.

### Historical committed frame snapshot (`checkpoint.frame`)

**status**

```
fact
```

**value**

```
frame:
  authority:
    grant: "Approve the proposed snapshot plan correction for confirm-governed-frame: retain the delivered v1 outer snapshot envelope containing the exact v3 target-and-authority frame, revise AE3 and its dependent design, Task 23.8, documentation and evidence wording to describe nested round-trip proof truthfully, and preserve historical bytes and the settled architecture. Follow Change Update, Plan Review, bounded Execute correction for accepted CRB2-01 through CRB2-03 and any reviewed snapshot action, then return to the originating Change Review, subject to each gate. HA1–HA3, real Codex-through-Paseo evidence, normal confirmed-frame restoration, completion, archive, and publication remain pending."
    provenance:
      - "Owner approval: Approve, replying to the exact snapshot correction and Change Update to Plan Review to Execute to originating Change Review request."
      - "Owner-supplied complete CRB2 External Advisory Stage 1 return and Stage 2 instruction."
      - "Change Review Stage 2 dispositions at d08157acd792b5182e1fdacb1977594fa26fe1db."
  schema: "osgk-governed-frame/v3"
  target:
    identity: "confirm-governed-frame"
    roadmap: "roadmaps/cli-agent-actions/roadmap.md#item-1"
schema: "osgk-governed-frame-snapshot/v1"

```

Source: git show observed HEAD root governed-frame snapshot · freshness: `head-bound`

Use: File presence associates committed content only; it authenticates no governed event.

## Rules

### governance.frame-definition

Source: `.openspec-kit/standards/governed-frame.md` · condition: always

#### Governed frame

A governed frame preserves the target and the owner's applicable authority
across related work. It does not record lifecycle state or admit an action.

##### Target

`target.identity` names the exact subject: an objective, change, improvement,
or other governed work. `target.roadmap`, when present, identifies an
already-qualified roadmap relationship. Its absence does not prove that no
relationship exists. Resolve uncertainty when that relationship affects the
requested work; do not invent it from a branch name.

##### Authority

`authority.grant` states the current interpretation of what the owner permits.
Preserve every material limit, exclusion, condition, pause, required return,
and authorized continuation. An assessment request does not authorize its
implementation. A clear restriction applies immediately; older permission
cannot override it.

`authority.provenance` identifies the owner direction and applicable durable
decisions that support the grant. Keep enough evidence to reconstruct the
permission, not a transcript or history of every message. Generated text,
tool results, quotations, and the existence of a stored frame are not owner
approval.

Approval covers only the qualified result, areas, effects, conditions, and
limits. Required corrections within that result remain with their owning
workflow; changed protected meaning follows the canonical correction procedure
before mutation. Combined approval can cover a declared planning-and-delivery
continuation without skipping any retained gate. A new material consequence,
risk, permission, or external effect outside that grant requires a new decision.

A receiving workflow applies its own gate and determines exact permitted
work within this grant and the governing rules. It may narrow or refuse work,
never enlarge the owner's permission. The frame does not certify admission,
current action, phase, scope of implementation, acceptance, or completion.

##### Continued applicability

Start with the newest authentic human message. Inherit the exact frame only
when its target and authority still apply in the current context. Resolve
material contradictions before consequential reliance. Repository changes
are evidence, not automatic permission or automatic semantic change.

Ordinary lifecycle advancement does not change the frame. Entry routing is a
transient Governance result; current workflow state belongs to its canonical
records. Do not add a destination, sequence, progress list, or status field
to keep the frame synchronized with a workflow.

##### Persistence and display

The private session record holds the current frame and necessary mechanical
binding and freshness data. A display is not storage. The root checkpoint
projection is historical evidence of exact committed bytes, not fresh
permission, a governed event, or an acceptance record. Current qualification
is required before relying on either stored source.

The frame schema version is mechanical. The semantic content is exactly
`target` and `authority`. See the routing standard for invocation and handoff
behaviour, and the runtime guide for commands and recovery.

### governance.frame-and-route

Source: `.openspec-kit/standards/governed-routing.md` · condition: always

#### Governed routing

Governance interprets the current request and chooses where work should enter.
The receiving workflow owns admission and execution. A route is not authority.

##### Begin with the human request

Read the newest authentic human message before applying stored context.
Distinguish ordinary use or explanation from governed BUILD/CHANGE work.
Do not require Question, Feedback, or Direction labels. Interpret assessment,
approval, narrowing, revocation, and mixed intent naturally.

Read-only does not automatically mean OPERATE: a requested lifecycle review
or protected-meaning planning action remains governed work. Ordinary use of
an accepted capability follows that capability's permission and safety rules.
A mixed operational message must not hide a development restriction or a
contract change.

##### Confirm, then route

For a governed user turn, run the confirmation command before other task
operations, except the minimum trusted bootstrap or recovery needed to invoke
it. Use the newest message, exact prior frame, and relevant evidence to
confirm target, then authority. Collect additional evidence only when it can
resolve those meanings or the entry route.

Return one entry route after inheritance or qualification. Use the current
request and canonical workflow evidence; do not infer an active phase from a
branch, checked tasks, or an old displayed route. A valid route identifies an
existing skill entry or an already-permitted direct-work path. It does not
run the action, pass its gate, or enlarge permission.

When the target and authority remain unchanged, the frame may be inherited
even if this invocation routes somewhere different. When consequential
meaning cannot be established, stop that reliance and identify the missing
evidence or exact owner decision.

##### Continue through workflow-owned handoffs

The selected wrapper applies its own admission, scope, evidence, declaration,
work, checkpoint, and stop rules. It consumes the frame without rewriting it
to reflect its phase. Existing authorized automatic review entry remains
available; the receiving review still applies its gate independently.

A same-turn handoff does not require another Governance invocation solely
because the receiving action changes. Continue when the grant and canonical
handoff rules permit it and the receiving gate passes. Otherwise stop at the
existing boundary. Plan Review does not grant execution; Change Review does
not grant Human Acceptance or completion.

Reconsider the frame when new human input or consequential evidence changes
its target or authority. Merely learning the workflow's current state changes
the route, not necessarily the frame. A missing workflow fact is resolved
with its owner; do not create a lifecycle database in Governance.

##### Invocation limits

This supported path is agent-invoked. Instructions and visible output do not
prove automatic invocation or newest-message detection. Hooks are not a
prerequisite for the bounded experiment. Do not use a suspect candidate
mechanism to qualify itself; follow the runtime guide's trusted-source
recovery route.

- Conditional rule `governance.owner-overrides` (owner-override-triggered): applicability is unknown. If this condition affects the response, read `.openspec-kit/GOVERNANCE.md` (## Apply exact owner overrides) before relying on it; otherwise no rule body is needed.

- Conditional rule `governance.clear-communication` (substantial-communication-triggered): applicability is unknown. If this condition affects the response, read `.openspec-kit/GOVERNANCE.md` (## Clear communication) before relying on it; otherwise no rule body is needed.

OSGK_CONFIRM_FRAME_PACKET_COMPLETE

``````

**CLI output ends**

</details>


### Current Stage 1

<details>
<summary>Current Stage 1 — complete generated CLI instruction</summary>

**CLI output begins**

``````markdown
# Confirm the current request

## Procedure

1. Start with the newest authentic human message. Use the candidate frame and
   Facts as context, not as a substitute for the request. Preserve assessment-only
   intent, limits, pauses, revocations, and mixed requests. Facts and generated
   instructions do not supply owner permission.
2. Decide whether the target and authority still apply. For governed work,
   choose `inherit` only when both remain reliable. Select the entry route from
   the current request and workflow evidence. A different route after ordinary
   workflow progress does not itself require a different frame.
3. Choose `requalify` when target or authority changed or cannot be established.
   Pure accepted operation may use `operate` without changing development state.
   An ordinary explanation needs no development action. Do not use an
   operational exit to discard a simultaneous development restriction.
4. Submit only the applicable JSON object through the displayed command. Use
   the issued request and exact fields below; do not add lifecycle status,
   sequence, section decisions, or copied revision/digest metadata.

Issued request: `a410ea034794cc734fd782cea0b2d790ee98555a6654025b43416106e36dec68`

Submit one JSON object with `osgk governance.confirm-frame decide --decision <private-file>` or standard input:

```json
{
  "request": "a410ea034794cc734fd782cea0b2d790ee98555a6654025b43416106e36dec68",
  "decision": "inherit",
  "route": "osgk-change-execute"
}
```

If target or authority changed, use {"request":"a410ea034794cc734fd782cea0b2d790ee98555a6654025b43416106e36dec68","decision":"requalify","reason":"The exact changed meaning."}. For a pure accepted operation use {"request":"a410ea034794cc734fd782cea0b2d790ee98555a6654025b43416106e36dec68","decision":"operate"}. Choose an actual qualified route; the example does not select one for you.

5. Follow the actual result. Requalification returns a private Stage 2
   instruction: read it completely. Successful inheritance returns a short
   frame header and the exact receiving entry instruction. Place the header
   before substantive governed content, then enter or continue that workflow
   under its own gate and address the human's request. An operational result
   follows its own permission and safety contract.
6. On a failed or uncertain response, follow its stated recovery instruction.
   An identical accepted retry is historical, not a current dispatch. Obtain
   fresh confirmation before present reliance. Do not resume an older broader
   grant after discovering a restriction or contradiction.

## Facts

Accepted candidate frame, shown exactly once:

```json
{
  "schema": "osgk-governed-frame/v3",
  "target": {
    "identity": "unit-objective"
  },
  "authority": {
    "grant": "Inspect the generated correction journey only. No implementation or acceptance permission.",
    "provenance": [
      "Script-supplied example judgment."
    ]
  }
}
```

### Repository root (`repository.identity`)

Path:

```
<WORKTREE>
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
<WORKTREE>
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Observed commit (`git.head`)

```
ba43c7a7e6fd510c8fc21be65fb11da699d32d86
```

Source: git rev-parse HEAD · freshness: `every-confirmation`

Use: Observed HEAD is distinct from the trusted checkpoint.

### Session binding (`session.binding`)

Binding matched; no distinct mismatches.

Source: current user, repository, worktree, Codex thread, Paseo agent · freshness: `every-confirmation`

Use: A matching binding permits lookup, not inheritance or authority.

## Rules

- `governance.frame-definition`: read `.openspec-kit/standards/governed-frame.md` (# Governed frame) before relying on it.

- `governance.frame-and-route`: read `.openspec-kit/standards/governed-routing.md` (# Governed routing) before relying on it.

- Conditional rule `governance.owner-overrides` (owner-override-triggered): applicability is unknown. If this condition affects the response, read `.openspec-kit/GOVERNANCE.md` (## Apply exact owner overrides) before relying on it; otherwise no rule body is needed.

- Conditional rule `governance.clear-communication` (substantial-communication-triggered): applicability is unknown. If this condition affects the response, read `.openspec-kit/GOVERNANCE.md` (## Clear communication) before relying on it; otherwise no rule body is needed.

``````

**CLI output ends**

</details>

## Historical generated script journey

The following sequence was generated before the CRB2 correction. It remains useful as attributed historical evidence. Use the current corrected script example above for current instruction wording.

## 1. First establishment

The first retrieval found no accepted v3 record and returned Stage 2. The full generated instruction appeared as follows:

<details>
<summary>Historical Stage 2 — complete generated CLI instruction</summary>

**CLI output begins**

``````markdown
# Establish the current frame

## Procedure

1. Read this complete instruction. Stage 2 has already begun; do not retrieve
   again merely because a governing rule describes normal entry. Start with
   the newest authentic human request. Treat the prior frame as a candidate,
   not continuing permission.
2. Establish the exact target, then the owner's applicable authority. Preserve
   material limits, conditions, exclusions, pauses, required returns, and
   permitted continuation in the grant, with supporting provenance. Assessment
   is not implementation consent. Apply clear current restrictions immediately.
3. Choose the current entry route from that meaning and relevant workflow
   evidence. Routing neither admits a workflow nor determines its exact effects.
   Do not add currentAction, status, route, sequence, checkpoint, or workflow
   history to the frame. Use only the facts and rules needed for this decision.
4. If meaning is unresolved, return the specific reason and ask a question only
   when an owner decision is genuinely missing. Do not guess consequential
   permission. A pure accepted operation may return `operate`; a simultaneous
   development restriction must be handled before relying on an older grant.
5. Submit the applicable complete-frame, operation, or unresolved result using
   the exact request, JSON example, and command below. Do not submit section
   patches or repeat mechanical metadata. If newly necessary evidence or a
   changed target invalidates this request, obtain a fresh request before
   submission rather than claiming the old context is still current.

Issued request: `bb9c41924a9097ea32a63961c2ea254e021bd7b24518bd2ccb7368452f947413`

Submit one JSON object using `osgk governance.confirm-frame submit --judgment <private-file>` or standard input:

```json
{
  "request": "bb9c41924a9097ea32a63961c2ea254e021bd7b24518bd2ccb7368452f947413",
  "outcome": "qualified",
  "frame": {
    "schema": "osgk-governed-frame/v3",
    "target": {
      "identity": "example-change"
    },
    "authority": {
      "grant": "The exact current owner permission and limits.",
      "provenance": [
        "Current owner direction."
      ]
    }
  },
  "route": "osgk-change-review"
}
```

For an accepted operation use {"request":"bb9c41924a9097ea32a63961c2ea254e021bd7b24518bd2ccb7368452f947413","outcome":"operate"}. For unresolved meaning use {"request":"bb9c41924a9097ea32a63961c2ea254e021bd7b24518bd2ccb7368452f947413","outcome":"unresolved","reason":"The specific missing meaning.","question":"The exact owner decision, if needed."}. Unknown or branch-specific extra fields are refused.

6. Follow the returned result. Successful qualification updates private session
   state, not Git, and returns a short header and exact workflow entry instruction.
   Place the header before substantive governed content, apply the receiving
   workflow's gate, and address the human request. An unresolved result permits
   no work relying on the unresolved meaning; an operational result follows
   the capability's own contract.
7. Follow the stated recovery instruction after failure or an uncertain
   response. Replay only an identical payload. Historical recovery does not
   provide a current route or revive revoked authority.

## Facts

Prior candidate frame, if available, shown exactly once:

```json
null
```

### Repository root (`repository.identity`)

Path:

```
<WORKTREE>
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
<WORKTREE>
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Observed commit (`git.head`)

```
59ae227f44fa443e3891383efec6c0576fee41a2
```

Source: git rev-parse HEAD · freshness: `every-confirmation`

Use: Observed HEAD is distinct from the trusted checkpoint.

### Worktree changes (`git.changes`)

Index/worktree columns and paths (verbatim):

```
 M .agents/skills/osgk-change-complete/SKILL.md
 M .agents/skills/osgk-change-execute/SKILL.md
 M .agents/skills/osgk-change-initiate/SKILL.md
 M .agents/skills/osgk-change-review/SKILL.md
 M .agents/skills/osgk-change-update/SKILL.md
 M .agents/skills/osgk-manage-documentation/SKILL.md
 M .agents/skills/osgk-plan-review/SKILL.md
 M .agents/skills/osgk-roadmap-develop/SKILL.md
 M .openspec-kit/GOVERNANCE.md
 M .openspec-kit/README.md
 M .openspec-kit/bin/governance-confirm-frame.mjs
 M .openspec-kit/config/agent-actions/governance.confirm-frame.yaml
 M .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-1.md
 M .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-2.md
 D .openspec-kit/config/agent-actions/schemas/authority.schema.json
 D .openspec-kit/config/agent-actions/schemas/compatibility.schema.json
 M .openspec-kit/config/agent-actions/schemas/confirmation-result.schema.json
 M .openspec-kit/config/agent-actions/schemas/governed-frame.schema.json
 M .openspec-kit/config/agent-actions/schemas/inheritance-check.schema.json
 M .openspec-kit/config/agent-actions/schemas/inheritance-decision.schema.json
 M .openspec-kit/config/agent-actions/schemas/judgment.schema.json
 M .openspec-kit/config/agent-actions/schemas/observation.schema.json
 M .openspec-kit/config/agent-actions/schemas/record.schema.json
 D .openspec-kit/config/agent-actions/schemas/session-status.schema.json
 M .openspec-kit/docs/agent-action-runtime.md
 M .openspec-kit/lib/agent-action-runtime/action.mjs
 M .openspec-kit/lib/agent-action-runtime/contracts.mjs
 M .openspec-kit/lib/agent-action-runtime/inheritance.mjs
 M .openspec-kit/lib/agent-action-runtime/interfaces.mjs
 M .openspec-kit/lib/agent-action-runtime/packet.mjs
 M .openspec-kit/lib/agent-action-runtime/render.mjs
 M .openspec-kit/lib/agent-action-runtime/session.mjs
 M .openspec-kit/lib/agent-action-runtime/template.mjs
 M .openspec-kit/standards/governed-frame.md
 M .openspec-kit/standards/governed-routing.md
 M .openspec-kit/templates/agents-block.md
 M .osgk/governed-frame.yaml
 M AGENTS.md
 M docs/testing.md
 M openspec/changes/confirm-governed-frame/evidence.md
 M openspec/changes/confirm-governed-frame/evidence/ha-agent-journey.md
 M openspec/changes/confirm-governed-frame/findings.md
 M roadmaps/cli-agent-actions/roadmap.md
 M scripts/test-inventory.mjs
 M tests/agent-action-runtime.test.mjs
?? .openspec-kit/lib/agent-action-runtime/routes.mjs
```

Source: git status --porcelain=v1 --untracked-files=all · freshness: `every-confirmation`

Use: Dirt requires semantic attribution; presence alone proves no authority.

### Codex through Paseo adapter (`runtime.codex-paseo`)

| field | value |
| --- | --- |
| "status" | "supported" |
| "codexThread" | "<TEST_AGENT>" |
| "paseoAgent" | "<TEST_AGENT>" |

Source: CODEX_THREAD_ID and PASEO_AGENT_ID · freshness: `every-confirmation`

Use: Environment bindings identify only the supported development adapter.

### Session binding (`session.binding`)

**repository**

```
<WORKTREE>
```

**worktree**

```
<WORKTREE>
```

**codexThread**

```
<TEST_AGENT>
```

**paseoAgent**

```
<TEST_AGENT>
```

Source: current user, repository, worktree, Codex thread, Paseo agent · freshness: `every-confirmation`

Use: A matching binding permits lookup, not inheritance or authority.

### Historical committed frame snapshot (`checkpoint.frame`)

**status**

```
fact
```

**value**

```
frame:
  authority:
    authorizedEffect: "review-record-only"
    authorizedSequence: []
    provenance:
      - "owner External Stage 1 receipt and Change Review Stage 2 direction dated 2026-09-25"
      - "owner direction to correct roadmap Item 1 now"
      - "owner approval of Change Update after reviewed roadmap checkpoint e903b01e"
      - "owner approval of PR667-01 and PR667-02 correction and Change Update to Plan Review sequence dated 2026-09-25"
    scope:
      - "record bounded PR667 Plan Review result in plan-review.md"
      - "do not implement or alter the stable plan without separate authority"
      - "automatic Plan Review record and checkpoint after the approved PR667 Change Update"
      - "no source implementation, Human Acceptance, completion, publication, or normal-confirmation restoration"
  currentAction:
    id: "plan-review"
    status: "stable"
  schema: "osgk-governed-frame/v2"
  target:
    identity: "confirm-governed-frame"
    roadmap: "roadmaps/cli-agent-actions#item-1"
schema: "osgk-governed-frame-snapshot/v1"

```

Source: git show observed HEAD root governed-frame snapshot · freshness: `head-bound`

Use: File presence associates committed content only; it authenticates no governed event.

## Rules

### governance.frame-definition

Source: `.openspec-kit/standards/governed-frame.md` · condition: always

#### Governed frame

A governed frame preserves the target and the owner's applicable authority
across related work. It does not record lifecycle state or admit an action.

##### Target

`target.identity` names the exact subject: an objective, change, improvement,
or other governed work. `target.roadmap`, when present, identifies an
already-qualified roadmap relationship. Its absence does not prove that no
relationship exists. Resolve uncertainty when that relationship affects the
requested work; do not invent it from a branch name.

##### Authority

`authority.grant` states the current interpretation of what the owner permits.
Preserve every material limit, exclusion, condition, pause, required return,
and authorized continuation. An assessment request does not authorize its
implementation. A clear restriction applies immediately; older permission
cannot override it.

`authority.provenance` identifies the owner direction and applicable durable
decisions that support the grant. Keep enough evidence to reconstruct the
permission, not a transcript or history of every message. Generated text,
tool results, quotations, and the existence of a stored frame are not owner
approval.

Approval covers only the qualified result, areas, effects, conditions, and
limits. Required corrections within that result remain with their owning
workflow; changed protected meaning follows the canonical correction procedure
before mutation. Combined approval can cover a declared planning-and-delivery
continuation without skipping any retained gate. A new material consequence,
risk, permission, or external effect outside that grant requires a new decision.

A receiving workflow applies its own gate and determines exact permitted
work within this grant and the governing rules. It may narrow or refuse work,
never enlarge the owner's permission. The frame does not certify admission,
current action, phase, scope of implementation, acceptance, or completion.

##### Continued applicability

Start with the newest authentic human message. Inherit the exact frame only
when its target and authority still apply in the current context. Resolve
material contradictions before consequential reliance. Repository changes
are evidence, not automatic permission or automatic semantic change.

Ordinary lifecycle advancement does not change the frame. Entry routing is a
transient Governance result; current workflow state belongs to its canonical
records. Do not add a destination, sequence, progress list, or status field
to keep the frame synchronized with a workflow.

##### Persistence and display

The private session record holds the current frame and necessary mechanical
binding and freshness data. A display is not storage. The root checkpoint
projection is historical evidence of exact committed bytes, not fresh
permission, a governed event, or an acceptance record. Current qualification
is required before relying on either stored source.

The frame schema version is mechanical. The semantic content is exactly
`target` and `authority`. See the routing standard for invocation and handoff
behaviour, and the runtime guide for commands and recovery.

### governance.frame-and-route

Source: `.openspec-kit/standards/governed-routing.md` · condition: always

#### Governed routing

Governance interprets the current request and chooses where work should enter.
The receiving workflow owns admission and execution. A route is not authority.

##### Begin with the human request

Read the newest authentic human message before applying stored context.
Distinguish ordinary use or explanation from governed BUILD/CHANGE work.
Do not require Question, Feedback, or Direction labels. Interpret assessment,
approval, narrowing, revocation, and mixed intent naturally.

Read-only does not automatically mean OPERATE: a requested lifecycle review
or protected-meaning planning action remains governed work. Ordinary use of
an accepted capability follows that capability's permission and safety rules.
A mixed operational message must not hide a development restriction or a
contract change.

##### Confirm, then route

For a governed user turn, run the confirmation command before other task
operations, except the minimum trusted bootstrap or recovery needed to invoke
it. Use the newest message, exact prior frame, and relevant evidence to
confirm target, then authority. Collect additional evidence only when it can
resolve those meanings or the entry route.

Return one entry route after inheritance or qualification. Use the current
request and canonical workflow evidence; do not infer an active phase from a
branch, checked tasks, or an old displayed route. A valid route identifies an
existing skill entry or an already-permitted direct-work path. It does not
run the action, pass its gate, or enlarge permission.

When the target and authority remain unchanged, the frame may be inherited
even if this invocation routes somewhere different. When consequential
meaning cannot be established, stop that reliance and identify the missing
evidence or exact owner decision.

##### Continue through workflow-owned handoffs

The selected wrapper applies its own admission, scope, evidence, declaration,
work, checkpoint, and stop rules. It consumes the frame without rewriting it
to reflect its phase. Existing authorized automatic review entry remains
available; the receiving review still applies its gate independently.

A same-turn handoff does not require another Governance invocation solely
because the receiving action changes. Continue when the grant and canonical
handoff rules permit it and the receiving gate passes. Otherwise stop at the
existing boundary. Plan Review does not grant execution; Change Review does
not grant Human Acceptance or completion.

Reconsider the frame when new human input or consequential evidence changes
its target or authority. Merely learning the workflow's current state changes
the route, not necessarily the frame. A missing workflow fact is resolved
with its owner; do not create a lifecycle database in Governance.

##### Invocation limits

This supported path is agent-invoked. Instructions and visible output do not
prove automatic invocation or newest-message detection. Hooks are not a
prerequisite for the bounded experiment. Do not use a suspect candidate
mechanism to qualify itself; follow the runtime guide's trusted-source
recovery route.

- Conditional rule `governance.owner-overrides` (owner-override-triggered): applicability is unknown. If this condition affects the response, read `.openspec-kit/GOVERNANCE.md` (## Apply exact owner overrides) before relying on it; otherwise no rule body is needed.

- Conditional rule `governance.clear-communication` (substantial-communication-triggered): applicability is unknown. If this condition affects the response, read `.openspec-kit/GOVERNANCE.md` (## Clear communication) before relying on it; otherwise no rule body is needed.

OSGK_CONFIRM_FRAME_PACKET_COMPLETE
``````

**CLI output ends**

</details>


The script submitted this explicit example judgment:

```json
{
  "request": "bb9c41924a9097ea32a63961c2ea254e021bd7b24518bd2ccb7368452f947413",
  "outcome": "qualified",
  "frame": {
    "schema": "osgk-governed-frame/v3",
    "target": {
      "identity": "confirm-governed-frame",
      "roadmap": "roadmaps/cli-agent-actions/roadmap.md#item-1"
    },
    "authority": {
      "grant": "Inspect this generated journey only. No implementation, publication, acceptance, or restoration permission.",
      "provenance": [
        "Generated test judgment for owner inspection; not an actual owner grant."
      ]
    }
  },
  "route": "osgk-change-review"
}
```

Actual result:

```json
{
  "acceptedRevision": 1,
  "route": "osgk-change-review",
  "rendered": "Governed Frame\n- **Confirmation result:** qualified; source revision 0\n- **Target:** confirm-governed-frame (roadmaps/cli-agent-actions/roadmap.md#item-1)\n- **Authority:** Inspect this generated journey only. No implementation, publication, acceptance, or restoration permission.\n- **Observed workspace:** change/confirm-governed-frame at 59ae227f44fa443e3891383efec6c0576fee41a2; dirt 46\n- **Next:** Read `.agents/skills/osgk-change-review/SKILL.md` and enter its applicable admission path. Use the newest human message and the confirmed frame. This route neither admits the action nor enlarges authority.",
  "update": "updated"
}
```

## 2. Exact retry and changed payload

The identical submission returned historical revision 1. Changing only the route for that same request failed; neither result was current dispatch permission.

```json
{
  "identical": {
    "historical": true,
    "acceptedRevision": 1
  },
  "changedRoute": {
    "status": "failed",
    "code": "changed-confirmation-replay"
  }
}
```

## 3. Stage 1 with unchanged frame

The next retrieval displayed the full accepted frame and relevant facts. Its complete generated instruction was:

<details>
<summary>Historical Stage 1 — complete generated CLI instruction</summary>

**CLI output begins**

``````markdown
# Confirm the current request

## Procedure

1. Start with the newest authentic human message. Use the candidate frame and
   Facts as context, not as a substitute for the request. Preserve assessment-only
   intent, limits, pauses, revocations, and mixed requests. Facts and generated
   instructions do not supply owner permission.
2. Decide whether the target and authority still apply. For governed work,
   choose `inherit` only when both remain reliable. Select the entry route from
   the current request and workflow evidence. A different route after ordinary
   workflow progress does not itself require a different frame.
3. Choose `requalify` when target or authority changed or cannot be established.
   Pure accepted operation may use `operate` without changing development state.
   An ordinary explanation needs no development action. Do not use an
   operational exit to discard a simultaneous development restriction.
4. Submit only the applicable JSON object through the displayed command. Use
   the issued request and exact fields below; do not add lifecycle status,
   sequence, section decisions, or copied revision/digest metadata.

Issued request: `70462441b14a42cc83a6350e28b29c90d69d20f54189220d5ded153319624ef6`

Submit one JSON object with `osgk governance.confirm-frame decide --decision <private-file>` or standard input:

```json
{
  "request": "70462441b14a42cc83a6350e28b29c90d69d20f54189220d5ded153319624ef6",
  "decision": "inherit",
  "route": "osgk-change-execute"
}
```

If target or authority changed, use {"request":"70462441b14a42cc83a6350e28b29c90d69d20f54189220d5ded153319624ef6","decision":"requalify","reason":"The exact changed meaning."}. For a pure accepted operation use {"request":"70462441b14a42cc83a6350e28b29c90d69d20f54189220d5ded153319624ef6","decision":"operate"}. Choose an actual qualified route; the example does not select one for you.

5. Follow the actual result. Requalification returns a private Stage 2
   instruction: read it completely. Successful inheritance returns a short
   frame header and the exact receiving entry instruction. Place the header
   before substantive governed content, then enter or continue that workflow
   under its own gate and address the human's request. An operational result
   follows its own permission and safety contract.
6. On a failed or uncertain response, follow its stated recovery instruction.
   An identical accepted retry is historical, not a current dispatch. Obtain
   fresh confirmation before present reliance. Do not resume an older broader
   grant after discovering a restriction or contradiction.

## Facts

Accepted candidate frame, shown exactly once:

```json
{
  "schema": "osgk-governed-frame/v3",
  "target": {
    "identity": "confirm-governed-frame",
    "roadmap": "roadmaps/cli-agent-actions/roadmap.md#item-1"
  },
  "authority": {
    "grant": "Inspect this generated journey only. No implementation, publication, acceptance, or restoration permission.",
    "provenance": [
      "Generated test judgment for owner inspection; not an actual owner grant."
    ]
  }
}
```

### Repository root (`repository.identity`)

Path:

```
<WORKTREE>
```

Source: git rev-parse --show-toplevel · freshness: `session-binding`

Use: Identifies the local filesystem root, not a remote or global repository identity; grants no authority.

### Canonical worktree (`worktree.identity`)

Path:

```
<WORKTREE>
```

Source: realpath(repository root) · freshness: `session-binding`

Use: Identifies the canonical worktree only.

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

### Observed commit (`git.head`)

```
59ae227f44fa443e3891383efec6c0576fee41a2
```

Source: git rev-parse HEAD · freshness: `every-confirmation`

Use: Observed HEAD is distinct from the trusted checkpoint.

### Session binding (`session.binding`)

Binding matched; no distinct mismatches.

Source: current user, repository, worktree, Codex thread, Paseo agent · freshness: `every-confirmation`

Use: A matching binding permits lookup, not inheritance or authority.

### Change identity agreement (`change.identity`) — added

| field | value |
| --- | --- |
| "requested" | "confirm-governed-frame" |
| "identity" | "confirm-governed-frame" |
| "root" | "<WORKTREE>/openspec/changes/confirm-governed-frame" |
| "status" | "confirm-governed-frame" |
| "apply" | "confirm-governed-frame" |

Source: Status and Apply Instructions · freshness: `invocation`

Use: Identity agreement grants no authority.

### OpenSpec health (`openspec.health`) — added

| field | value |
| --- | --- |
| "healthy" | true |
| "status" | [] |

Source: OpenSpec Doctor · freshness: `invocation`

Use: Health does not establish readiness.

### OpenSpec runtime (`openspec.runtime`) — added

| field | value |
| --- | --- |
| "executable" | "<HOME>/.hermes/node/lib/node_modules/@fission-ai/openspec/bin/openspec.js" |
| "version" | "1.8.0" |
| "requiredVersion" | "1.8.0" |
| "status" | "ready" |
| "compatible" | true |

Source: OpenSpec compatibility preflight · freshness: `invocation`

Use: Runtime identity does not establish plan quality.

### OpenSpec schema agreement (`openspec.schema`) — added

| field | value |
| --- | --- |
| "identity" | "spec-driven" |
| "source" | "package" |
| "preflight" | "spec-driven" |
| "status" | "spec-driven" |
| "apply" | "spec-driven" |

Source: OpenSpec schema diagnostics · freshness: `invocation`

Use: Schema identity does not establish plan quality.

### Planning artifacts (`plan.artifacts`) — added

| id | outputPath | status | requires |
| --- | --- | --- | --- |
| "proposal" | "proposal.md" | "done" | [] |
| "specs" | "specs/**/*.md" | "done" | ["proposal"] |
| "design" | "design.md" | "done" | ["proposal"] |
| "tasks" | "tasks.md" | "done" | ["specs","design"] |

Source: Status artifact inventory · freshness: `invocation`

Use: Artifact presence is structural only.

### Apply progress (`plan.progress`) — added

| field | value |
| --- | --- |
| "total" | 156 |
| "complete" | 144 |
| "remaining" | 12 |
| "state" | "ready" |

Source: Apply task progress · freshness: `invocation`

Use: Task state is not proof review or acceptance.

## Rules

- `governance.frame-definition`: read `.openspec-kit/standards/governed-frame.md` (# Governed frame) before relying on it.

- `governance.frame-and-route`: read `.openspec-kit/standards/governed-routing.md` (# Governed routing) before relying on it.

- Conditional rule `governance.owner-overrides` (owner-override-triggered): applicability is unknown. If this condition affects the response, read `.openspec-kit/GOVERNANCE.md` (## Apply exact owner overrides) before relying on it; otherwise no rule body is needed.

- Conditional rule `governance.clear-communication` (substantial-communication-triggered): applicability is unknown. If this condition affects the response, read `.openspec-kit/GOVERNANCE.md` (## Clear communication) before relying on it; otherwise no rule body is needed.
``````

**CLI output ends**

</details>


The script first used the Stage 1 operation exit, which left revision 1 unchanged:

```json
{
  "decision": "operate",
  "result": {
    "schema": "osgk-frame-operation-result/v2",
    "decision": "operate",
    "request": "70462441b14a42cc83a6350e28b29c90d69d20f54189220d5ded153319624ef6",
    "frameRevision": 1,
    "developmentStateChanged": false
  }
}
```

A fresh Stage 1 request then inherited the same frame with route `osgk-change-execute`:

```json
{
  "request": "70462441b14a42cc83a6350e28b29c90d69d20f54189220d5ded153319624ef6",
  "decision": "inherit",
  "route": "osgk-change-execute"
}
```

```json
{
  "acceptedRevision": 2,
  "route": "osgk-change-execute",
  "rendered": "Governed Frame\n- **Confirmation result:** inherited; source revision 1\n- **Target:** confirm-governed-frame (roadmaps/cli-agent-actions/roadmap.md#item-1)\n- **Authority:** Inspect this generated journey only. No implementation, publication, acceptance, or restoration permission.\n- **Observed workspace:** change/confirm-governed-frame at 59ae227f44fa443e3891383efec6c0576fee41a2; dirt 46\n- **Next:** Read `.agents/skills/osgk-change-execute/SKILL.md` and enter its applicable admission path. Use the newest human message and the confirmed frame. This route neither admits the action nor enlarges authority."
}
```

## 4. Changed authority

A fresh Stage 1 decision explicitly requested requalification. Stage 2 received a new private instruction, then the script supplied a complete narrowed frame. The accepted result preserved the target and changed only the grant; the route returned to Change Review.

```json
{
  "stage1Request": "e1ff2c1a20b30f4400d6b2881c1861026b589e4849798ed691e4a904ba15b0ef",
  "decision": "requalify",
  "reason": "A generated new owner message narrows authority.",
  "stage2Request": "d0c74c763efc96f6de2143611422be6fd8654ef3b0e0b23fe79cbf2a46c57028"
}
```

```json
{
  "acceptedRevision": 3,
  "frame": {
    "schema": "osgk-governed-frame/v3",
    "target": {
      "identity": "confirm-governed-frame",
      "roadmap": "roadmaps/cli-agent-actions/roadmap.md#item-1"
    },
    "authority": {
      "grant": "Review the completed delivery only; do not implement corrections, publish, accept, or complete.",
      "provenance": [
        "Generated test judgment for owner inspection; not an actual owner grant."
      ]
    }
  },
  "route": "osgk-change-review",
  "rendered": "Governed Frame\n- **Confirmation result:** qualified; source revision 2\n- **Target:** confirm-governed-frame (roadmaps/cli-agent-actions/roadmap.md#item-1)\n- **Authority:** Review the completed delivery only; do not implement corrections, publish, accept, or complete.\n- **Observed workspace:** change/confirm-governed-frame at 59ae227f44fa443e3891383efec6c0576fee41a2; dirt 46\n- **Next:** Read `.agents/skills/osgk-change-review/SKILL.md` and enter its applicable admission path. Use the newest human message and the confirmed frame. This route neither admits the action nor enlarges authority."
}
```

## 5. Stage 2 operation and unresolved authority

A fresh requalification request entered Stage 2. Its operation exit did not revise the frame. A separate Stage 2 request returned an unresolved reason and owner question, also without a frame update.

```json
{
  "operate": {
    "schema": "osgk-frame-operation-result/v2",
    "decision": "operate",
    "request": "e2537eae52e4d81557b88cac4c74db82d1ee80da8ab0f8ff97681fd3d1dd61a7",
    "frameRevision": 3,
    "developmentStateChanged": false
  },
  "unresolved": {
    "acceptedRevision": 3,
    "reason": "Generated example has no current execution grant.",
    "question": "Authorize execution of the reviewed plan, or retain review-only work?",
    "rendered": "Governed Frame\n- **Confirmation result:** unresolved; accepted revision unchanged at 3\n- **Reason:** Generated example has no current execution grant.\n- **Owner decision:** Authorize execution of the reviewed plan, or retain review-only work?\n- **Permitted continuation:** Read-only work that does not rely on the unresolved meaning.\n- **Historical accepted frame:** revision 3; not current qualification\n- **Observed workspace:** change/confirm-governed-frame at 59ae227f44fa443e3891383efec6c0576fee41a2; dirt 46"
  }
}
```

## 6. Record, recovery, and checkpoint boundary

The private record after the changed-authority judgment contained one v3 frame, compact observations, and latest accepted retry metadata. It contained no currentAction, compatibility projection, Governance session status, or route history. The two operation exits and unresolved response did not change its accepted revision.

```json
{
  "schema": "osgk-governed-frame-record/v2",
  "revision": 3,
  "frame": {
    "schema": "osgk-governed-frame/v3",
    "target": {
      "identity": "confirm-governed-frame",
      "roadmap": "roadmaps/cli-agent-actions/roadmap.md#item-1"
    },
    "authority": {
      "grant": "Review the completed delivery only; do not implement corrections, publish, accept, or complete.",
      "provenance": [
        "Generated test judgment for owner inspection; not an actual owner grant."
      ]
    }
  },
  "lastAccepted": {
    "request": "d0c74c763efc96f6de2143611422be6fd8654ef3b0e0b23fe79cbf2a46c57028",
    "payloadDigest": "510c976e64dd27ba9c65da725b4b6efa31202b1eb8d18000c380ca6b725f87df",
    "outcome": "qualified",
    "route": "osgk-change-review"
  }
}
```

Actual `recover --revision 3` output was historical only:

```json
{
  "historical": true,
  "acceptedRevision": 3,
  "presentReliance": "Fresh retrieval required for current reliance."
}
```

The source worktree checkpoint remains owned by the lifecycle workflow: confirmation made no tracked-file edit, and the existing committed snapshot at the reviewed-plan base is historical v2 content. The Execute checkpoint must project the v3 frame, stage only approved paths, commit once, and verify the exact committed blob. The temporary generated grant above is not the authority to use for that checkpoint.

## 7. Limits and owner decisions

Generated and diagnostic results cover CLI behavior under the temporary binding. They do not prove voluntary invocation on every governed turn, the model’s semantic choices, Paseo UI behavior, Pi production behavior, or owner satisfaction. HA1 asks whether this actual journey reduces reconstruction and corrective prompting without weakening authority handling. HA2 asks about recovery and stated supported-platform limits. HA3 asks about the canonical guidance, fact migration, and owner-facing documentation. All remain pending independent Change Review and explicit owner decision.

## 8. Corrected Task 24 journey slots — 2026-09-26

### Generated in a controlled change-branch fixture

A fresh temporary Git repository used `change/v18-fixture`, an existing
`openspec/changes/v18-fixture/` directory, a fresh Codex thread/Paseo agent
binding, and the public `governance.confirm-frame` dispatcher. The first
`retrieve` bound `v18-fixture` as evidence without a `--change` option. Its
Stage 2 instruction was 10,886 bytes and ended in the completion marker. One
`submit --judgment -` call accepted a fixture grant on the first attempt at
revision 1 and returned the verbatim header beginning:

```text
Governed Frame
- **Confirmation result:** qualified; source revision 0
- **Target:** v18-fixture
- **Authority:** Inspect the fixture only.
```

The initial path used two CLI calls, one instruction read, and zero failed
calls. A later `retrieve` measured the saved Stage 1 instruction at 6,709
bytes and found its completion marker. Against the recorded O8 baseline of
30,484 instruction bytes, eight calls, and two failed calls, the generated
initial path read 10,886 bytes with two calls and zero failures. Stage 2 is
below the 12,000-byte size goal; Stage 1 exceeds the 6,000-byte goal by 709
bytes. Those goals are diagnostic, not grounds to remove needed rules. The
fixture proves CLI and generated-instruction behavior only.

### Client-observed in the first owner-started fresh session

Pending after corrected delivery and independent Change Review. Record the
actual Codex-through-Paseo request, calls, failed calls, bytes read, first-try
result, verbatim header, and whether the agent returned to the human task.
Report unavailable resume, compaction, Windows, Pi, or native Codex evidence
as unavailable. Do not substitute the fixture above for this observation or
for HA1–HA3.

## 9. Current Task 25 four-turn fixture observation — 2026-09-27

The [direct review](task25-direct-review.md) is the owner-readable entry point
for the two trials and one counted session. It quotes the four requests,
locates each CLI call and answer in the sanitized captures, records the
accepted counted-session authority amendment that the frozen checker missed,
and separates direct compliance judgments from the invalid historical score.
The [run facts](../../../../../evaluation/confirm-governed-frame/run-facts.json)
preserve capture hashes, original private-report hashes, placement, Git
effects, timing, and usage without committing private paths or IDs. All three
sessions used a temporary installed-consumer change; none was an authorized
file-edit journey or the first owner-started session requested by the pending
HA1 slot above. The direct review reports no reliability rate, default
decision, or Human Acceptance. HA1–HA3 remain for the owner after independent
Change Review.
# Current Task 28 acceptance preparation

The captured journeys below are historical observations of earlier frame
contracts. Their original command outputs and snapshot bytes remain evidence
of those runs. The current frame presents **Target** and **Authorized workflow**.
Its entry is a Governance identifier or null for discussion. The agent makes
no frame write for a question, operation, current-session stop or no-write
direction, phase progression, or automatic handoff. An authentic same-target
entry change uses guarded amendment; a changed target uses requalification.
The originating entry remains unchanged when Change Initiate hands a complete
plan to Plan Review, which applies its own gate. Current checkpoints use a v4
frame in a v2 snapshot; the later roadmap target-enrichment contract is v5.
HA1–HA3 remain pending after delivery and independent review.

For HA1, present the Task 28 subject's ten observed first-entry calls together
with the producing Execute session's missed entry after the owner approved the
canary at source ordinal 1052. The approval left the Execute frame applicable
and authorized the bounded run, but the agent proceeded to dependent calls and
evidence writes without beginning that owner turn with confirmation. This is
contrary evidence about voluntary invocation, not a frame-runtime defect.

For HA2, present the T10 duration of 190.518 seconds against the approved
180-second limit, the late stop that found the subject idle, and the preserved
failed run without a retry. For HA3, distinguish deterministic handoff proof
from the subject journey, then present the workflow-owned roadmap stop and the
absence of a host-level first-call guarantee. These observations do not decide
HA1–HA3 or justify a default rollout.

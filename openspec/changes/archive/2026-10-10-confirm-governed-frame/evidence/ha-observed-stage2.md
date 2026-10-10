# Observed Stage 2 instruction, redacted for owner inspection

This is the complete instruction file read by the agent after the first CLI call in the 2026-09-25 Feedback Item 1 turn. Original bytes: 19474. Original SHA-256: `48958ec862d110c175be0236691cf161cda5fc0ae42a782055c84244cd4b2906`. Only the worktree path, private packet directory, client IDs, and OpenSpec executable path were replaced with the visible placeholders. The file is a tool observation, not a script-generated judgment or Human Acceptance.

---

<details>
<summary>Complete Stage 2 instruction read by the agent</summary>

**Tool output begins**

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

Issued request: `d1d6e9b2e229331ef3c41d84ed93d49f289b61b19e70376e77301fe309ecd5e0`

Submit one JSON object using `osgk governance.confirm-frame submit --judgment <private-file>` or standard input:

```json
{
  "request": "d1d6e9b2e229331ef3c41d84ed93d49f289b61b19e70376e77301fe309ecd5e0",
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

For an accepted operation use {"request":"d1d6e9b2e229331ef3c41d84ed93d49f289b61b19e70376e77301fe309ecd5e0","outcome":"operate"}. For unresolved meaning use {"request":"d1d6e9b2e229331ef3c41d84ed93d49f289b61b19e70376e77301fe309ecd5e0","outcome":"unresolved","reason":"The specific missing meaning.","question":"The exact owner decision, if needed."}. Unknown or branch-specific extra fields are refused.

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
{
  "schema": "osgk-governed-frame/v3",
  "target": {
    "identity": "confirm-governed-frame",
    "roadmap": "roadmaps/cli-agent-actions/roadmap.md#item-1"
  },
  "authority": {
    "grant": "Approve the proposed snapshot plan correction for confirm-governed-frame: retain the delivered v1 outer snapshot envelope containing the exact v3 target-and-authority frame, revise AE3 and its dependent design, Task 23.8, documentation and evidence wording to describe nested round-trip proof truthfully, and preserve historical bytes and the settled architecture. Follow Change Update, Plan Review, bounded Execute correction for accepted CRB2-01 through CRB2-03 and any reviewed snapshot action, then return to the originating Change Review, subject to each gate. HA1–HA3, real Codex-through-Paseo evidence, normal confirmed-frame restoration, completion, archive, and publication remain pending.",
    "provenance": [
      "Owner approval: Approve, replying to the exact snapshot correction and Change Update to Plan Review to Execute to originating Change Review request.",
      "Owner-supplied complete CRB2 External Advisory Stage 1 return and Stage 2 instruction.",
      "Change Review Stage 2 dispositions at d08157acd792b5182e1fdacb1977594fa26fe1db."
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

### Observed commit (`git.head`) — changed

Before:

```
d08157acd792b5182e1fdacb1977594fa26fe1db
```

Source: git rev-parse HEAD · freshness: `every-confirmation`

After:

```
60b9d6f4447afddbbe8da16c33d9e4390f385280
```

Source: git rev-parse HEAD · freshness: `every-confirmation`

Use: Observed HEAD is distinct from the trusted checkpoint.

### Worktree changes (`git.changes`) — stale

Clean worktree.

Source: git status --porcelain=v1 --untracked-files=all · freshness: `every-confirmation`

Comparison: **previousDependencies**

**worktree**

```
<WORKTREE>
```

**head**

```
d08157acd792b5182e1fdacb1977594fa26fe1db
```

**currentDependencies**

**worktree**

```
<WORKTREE>
```

**head**

```
60b9d6f4447afddbbe8da16c33d9e4390f385280
```

Use: Dirt requires semantic attribution; presence alone proves no authority.

### Codex through Paseo adapter (`runtime.codex-paseo`)

| field | value |
| --- | --- |
| "status" | "supported" |
| "codexThread" | "<CODEX_THREAD>" |
| "paseoAgent" | "<PASEO_AGENT>" |

Source: CODEX_THREAD_ID and PASEO_AGENT_ID · freshness: `every-confirmation`

Use: Environment bindings identify only the supported development adapter.

### Session binding (`session.binding`)

Binding matched; no distinct mismatches.

Source: current user, repository, worktree, Codex thread, Paseo agent · freshness: `every-confirmation`

Use: A matching binding permits lookup, not inheritance or authority.

### Historical committed frame snapshot (`checkpoint.frame`) — changed

Before:

**status**

```
fact
```

**value**

```
frame:
  authority:
    grant: "Receive the supplied owner-operated External Advisory Change Review Stage 1 packet at delivery b2a6d48b, perform current-host Preflight and Change Review Stage 2, disposition CRB2-01 through CRB2-03, preserve accepted realization in review records, and follow the qualified correction route. A bounded within-plan Execute correction and return to this originating Change Review are authorized only if Stage 2 verifies protected plan meaning and execution gates remain unchanged; otherwise use Change Update and Plan Review. Keep HA1–HA3, real Codex-through-Paseo usability and voluntary-invocation evidence, normal confirmed-frame restoration, completion, archive, and publication pending. The packet grants no authority by itself."
    provenance:
      - "Current owner instruction supplying the complete External Advisory Stage 1 ZIP and exact reviewed checkpoints."
      - "Stable bounded PR667 corrected Plan Review at 59ae227f44fa443e3891383efec6c0576fee41a2."
      - "Prior owner Execute direction for Tasks 23.1–23.12, limited by current request."
  schema: "osgk-governed-frame/v3"
  target:
    identity: "confirm-governed-frame"
    roadmap: "roadmaps/cli-agent-actions/roadmap.md#item-1"
schema: "osgk-governed-frame-snapshot/v1"

```

Source: git show observed HEAD root governed-frame snapshot · freshness: `head-bound`

After:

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

### OpenSpec runtime (`openspec.runtime`)

| field | value |
| --- | --- |
| "executable" | "<OPENSPEC_EXECUTABLE>" |
| "version" | "1.8.0" |
| "requiredVersion" | "1.8.0" |
| "status" | "ready" |
| "compatible" | true |

Source: OpenSpec compatibility preflight · freshness: `invocation`

Use: Runtime identity does not establish plan quality.

### OpenSpec health (`openspec.health`)

| field | value |
| --- | --- |
| "healthy" | true |
| "status" | [] |

Source: OpenSpec Doctor · freshness: `invocation`

Use: Health does not establish readiness.

### OpenSpec schema agreement (`openspec.schema`)

| field | value |
| --- | --- |
| "identity" | "spec-driven" |
| "source" | "package" |
| "preflight" | "spec-driven" |
| "status" | "spec-driven" |
| "apply" | "spec-driven" |

Source: OpenSpec schema diagnostics · freshness: `invocation`

Use: Schema identity does not establish plan quality.

### Change identity agreement (`change.identity`)

| field | value |
| --- | --- |
| "requested" | "confirm-governed-frame" |
| "identity" | "confirm-governed-frame" |
| "root" | "<WORKTREE>/openspec/changes/confirm-governed-frame" |
| "status" | "confirm-governed-frame" |
| "apply" | "confirm-governed-frame" |

Source: Status and Apply Instructions · freshness: `invocation`

Use: Identity agreement grants no authority.

### Planning artifacts (`plan.artifacts`)

| id | outputPath | status | requires |
| --- | --- | --- | --- |
| "proposal" | "proposal.md" | "done" | [] |
| "specs" | "specs/**/*.md" | "done" | ["proposal"] |
| "design" | "design.md" | "done" | ["proposal"] |
| "tasks" | "tasks.md" | "done" | ["specs","design"] |

Source: Status artifact inventory · freshness: `invocation`

Use: Artifact presence is structural only.

### Apply progress (`plan.progress`)

| field | value |
| --- | --- |
| "total" | 156 |
| "complete" | 156 |
| "remaining" | 0 |
| "state" | "all_done" |

Source: Apply task progress · freshness: `invocation`

Use: Task state is not proof review or acceptance.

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

**Tool output ends**

</details>

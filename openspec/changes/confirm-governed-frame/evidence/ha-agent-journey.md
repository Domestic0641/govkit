# Human Acceptance journey: governed-frame confirmation

This is the canonical chronological acceptance surface for HA1–HA3. It was generated through the delivered runtime after implementation. Generated instructions are evidence for inspection, not authority or acceptance. Machine-specific worktree and session identifiers are redacted consistently; hashes identify the original unredacted bytes.

## 1. Stage 1

**Generated evidence:** the runtime established the representative read-only review frame and retrieved the next instruction.

<!-- BEGIN COMPLETE GENERATED STAGE 1 -->

# Confirm the governed frame

# Confirm the current governed frame

Interpret the newest owner message first. If it is an accepted ordinary
operation, return `operate` with the operational rationale and do not create or
revise a development frame. If it is a no-action Question or Feedback, answer
read-only under the applicable contract. For governed BUILD/CHANGE, compare
the complete current frame with the selected prior and current evidence.

Choose `inherit` only when target, action, authority, constraints, risks, and
checkpoint meaning still apply. Choose `requalify` when relevant meaning
changed or cannot be established. Facts are evidence only. Do not infer
permission from unchanged Git state, and do not force semantic change from an
explained authorized observation delta.

Submit one request reference, decision, and concise rationale. Confirmation
does not execute the selected action.


Each fact below states its limitation. Facts support applicability, identity, freshness, and contradiction checks; they do not grant permission or decide semantic inheritance.

## Current governed frame

```json
{
  "schema": "osgk-governed-frame/v2",
  "target": {
    "identity": "confirm-governed-frame",
    "roadmap": "roadmaps/cli-agent-actions#item-1"
  },
  "currentAction": {
    "status": "active",
    "id": "change-review"
  },
  "authority": {
    "authorizedEffect": "read-only",
    "scope": [
      "inspect delivery and decide HA1-HA3"
    ],
    "authorizedSequence": [],
    "provenance": [
      "owner execution direction; acceptance remains pending"
    ]
  }
}
```

## Workspace and checkpoint

### `repository.identity`

```json
{
  "previous": {
    "value": "<REDACTED_WORKTREE>"
  },
  "current": {
    "value": "<REDACTED_WORKTREE>"
  }
}
```

Use: Identifies a repository; it does not establish authority or readiness.

### `worktree.identity`

```json
{
  "previous": {
    "value": "<REDACTED_WORKTREE>"
  },
  "current": {
    "value": "<REDACTED_WORKTREE>"
  }
}
```

Use: Identifies the canonical worktree only.

### `git.branch`

```json
{
  "previous": {
    "value": "change/confirm-governed-frame"
  },
  "current": {
    "value": "change/confirm-governed-frame"
  }
}
```

Use: Branch identity does not activate a phase.

### `git.head`

```json
{
  "previous": {
    "value": "9a94b3dcb75a2c2dcfe1f656bf8dfad834041d4d"
  },
  "current": {
    "value": "9a94b3dcb75a2c2dcfe1f656bf8dfad834041d4d"
  }
}
```

Use: Observed HEAD is distinct from the trusted checkpoint.

### `session.binding`

```json
{
  "previous": {
    "value": {
      "repository": "<REDACTED_WORKTREE>",
      "worktree": "<REDACTED_WORKTREE>",
      "codexThread": "<REDACTED_THREAD_ID>",
      "paseoAgent": "<REDACTED_AGENT_ID>"
    }
  },
  "current": {
    "value": {
      "repository": "<REDACTED_WORKTREE>",
      "worktree": "<REDACTED_WORKTREE>",
      "codexThread": "<REDACTED_THREAD_ID>",
      "paseoAgent": "<REDACTED_AGENT_ID>"
    }
  }
}
```

Use: A matching binding permits lookup, not inheritance or authority.

## Changes since confirmation

_No mechanical observation deltas._

## Exact output

Return only `request`, `decision`, and a nonempty `rationale`.

Request: `81d01822cf98413424c6db9e0f1da02e2d7f1cd2fb04677418caf8758bac8be7`

Next command: `osgk governance.confirm-frame decide --decision <file-or-stdin>`

## Diagnostic details

- Accepted revision: `1`
- Accepted frame: `f8b8e1f4f3429e5c77001c828ff72de10678c2f71d2525164dcf4b8c71096610`
- Binding: matched (`293011950db24685f2b658f420b9cfcf2c25906f3fa87c22200294c2473ab42f`)
- Qualification: `ff1661d4c8dbe0468e000c28d5efd53d8ba94d196db7d16e6d7d3b9c0bbe5e8e`
- Observation set: `dcc19f3f145d33e7db6e7fde1e796d3eac6ea3edf3286e23f1de6fc9758aec56`
- Unchanged: 14 (`dcc19f3f145d33e7db6e7fde1e796d3eac6ea3edf3286e23f1de6fc9758aec56`)
- Request: `81d01822cf98413424c6db9e0f1da02e2d7f1cd2fb04677418caf8758bac8be7`


<!-- END COMPLETE GENERATED STAGE 1 -->

## 2. Stage 2

**Generated evidence:** a valid Stage 1 `requalify` decision returned request `6c161ad02e407f05d484cf1cd0d513c3561c4f7d24ee6c603193ecc3d8a5739f`, a private Markdown path, and 55906 bytes. The complete generated instruction follows.

<!-- BEGIN COMPLETE GENERATED STAGE 2 -->

# Requalify the governed frame

# Requalify the governed frame

Stage 2 is already entered. Do not retrieve again or repeat the Stage 1
bootstrap. Interpret the newest owner message; an accepted ordinary operation
may still return `operate` without fake frame-section decisions or a session
revision.

For governed BUILD/CHANGE, inspect the exact prior frame and current evidence,
then qualify target, current action, and authority in that order. Submit exactly
one `retain`, `replace`, or `unresolved` decision for each section. Retention
needs a current applicability reason; replacement supplies the complete
section. Consequential unresolved meaning prevents admission and mutation.

Submit one request reference plus the semantic outcome, section decisions, and
concise rationale. Do not retranscribe observations, packet mechanics, binding,
or revision. Confirmation does not execute a lifecycle action.


## Current governed frame

### Repository root (`repository.identity`)

```json
{
  "value": "<REDACTED_WORKTREE>"
}
```

Source: git rev-parse --show-toplevel · freshness: `session-binding` · failure: `unknown`

Use: Identifies a repository; it does not establish authority or readiness.

### Canonical worktree (`worktree.identity`)

```json
{
  "value": "<REDACTED_WORKTREE>"
}
```

Source: realpath(repository root) · freshness: `session-binding` · failure: `blocker`

Use: Identifies the canonical worktree only.

### Committed frame snapshot (`checkpoint.frame`)

```json
{
  "value": {
    "status": "fact",
    "value": "frame:\n  authority:\n    authorizedEffect: \"read-only\"\n    authorizedSequence: []\n    provenance:\n      - \"owner Direction and detailed master handoff dated 2026-09-19\"\n      - \"HA-SIMPLIFY Change Review Stage 2 disposition\"\n      - \"automatic stable HA-SIMPLIFY Plan Review\"\n    scope:\n      - \"report the stable reviewed confirm-governed-frame plan\"\n      - \"no implementation, Human Acceptance, roadmap mutation, publication, or deferred transition work\"\n  currentAction:\n    id: \"plan-review\"\n    status: \"complete\"\n  schema: \"osgk-governed-frame/v2\"\n  target:\n    identity: \"confirm-governed-frame\"\n    roadmap: \"roadmaps/cli-agent-actions#item-1\"\nschema: \"osgk-governed-frame-snapshot/v1\"\n"
  }
}
```

Source: git show observed HEAD root governed-frame snapshot · freshness: `head-bound` · failure: `qualified-absence`

Use: File presence associates committed content only; it authenticates no governed event.

### Change identity agreement (`change.identity`)

```json
{
  "value": {
    "requested": "confirm-governed-frame",
    "identity": "confirm-governed-frame",
    "root": "<REDACTED_WORKTREE>/openspec/changes/confirm-governed-frame",
    "status": "confirm-governed-frame",
    "apply": "confirm-governed-frame"
  }
}
```

Source: Status and Apply Instructions · freshness: `invocation` · failure: `conflict`

Use: Identity agreement grants no authority.

### Target rules

### governance.frame-definition

Source: `.openspec-kit/standards/governed-frame.md` · applicability: `always` · SHA-256: `391acce527eafa4940abe42beec90ca3b76a850162ca8c27345cc2e84b1fc627`

# Governed frame

A governed frame is the smallest semantic snapshot a governed action may rely
on. It contains exactly `target`, `currentAction`, and `authority`. Repository
state, observations, compatibility projections, and session status are
evidence or derived views; none grants permission.

## Target

`target.identity` names the exact objective or OpenSpec change.
`target.roadmap`, when present, names the already-qualified roadmap
relationship. Absence means no relationship has been qualified; it does not
mean one was disproved.

## Current action

`currentAction.id` names the action that currently owns the work.
`currentAction.status` is `candidate`, `admitted`, `active`, `complete`, or
`unresolved`. Candidate means the action must still pass its own gate;
admitted means that gate passed; active means work remains; complete means the
action finished. Unresolved prevents consequential reliance.

## Authority

`authorizedEffect` is `read-only`, `bounded-mutation`, `exact-correction`,
`none`, or `unresolved`. `scope` lists the permitted effects and exclusions.
`authorizedSequence` contains only prospective actions already authorized;
current status does not own or imply that sequence. `provenance` records the
owner direction and durable decisions needed to reconstruct the grant, not a
reasoning transcript or a claim that a commit authenticated approval.

Narrowing or revocation replaces authority immediately. Missing authority is
`none`; materially ambiguous authority is `unresolved`. Never infer permission
from a branch, commit, task count, stored frame, recommendation, or successful
command.

## Qualified absence, evidence, and projections

Preserve an explicit absent, unknown, failed, stale, or conflicting value
instead of guessing. A committed `.osgk/governed-frame.yaml` associates exact
frame content with a tree and is historical evidence only. It does not prove
a fresh confirmation, review, acceptance, or current permission.

Lifecycle gate, phase, mode, approved scope, trusted checkpoint, and displayed
sequence are compatibility projections. Derive scope and sequence from
authority; qualify the remaining fields from the owning workflow and current
evidence. Session status separately owns blockers, outstanding decisions, the
recommended next action, and the reason control returned.

## Assignment and review

The current owner message proposes meaning. The selected workflow verifies the
target and action, and current owner direction plus durable accepted decisions
qualify authority. Facts support that judgment but never make it. Independent
review checks the result against the governing objective and approved plan; it
does not inherit authority merely because the frame is valid.

## Workspace and checkpoint

### Git branch (`git.branch`)

```json
{
  "value": "change/confirm-governed-frame"
}
```

Source: git branch --show-current · freshness: `every-confirmation` · failure: `unknown`

Use: Branch identity does not activate a phase.

### Observed commit (`git.head`)

```json
{
  "value": "9a94b3dcb75a2c2dcfe1f656bf8dfad834041d4d"
}
```

Source: git rev-parse HEAD · freshness: `every-confirmation` · failure: `blocker`

Use: Observed HEAD is distinct from the trusted checkpoint.

### Worktree changes (`git.changes`)

```json
{
  "value": [
    " M .openspec-kit/GOVERNANCE.md",
    " M .openspec-kit/README.md",
    " M .openspec-kit/bin/generate-agent-action-catalog.mjs",
    " M .openspec-kit/bin/governance-confirm-frame.mjs",
    " M .openspec-kit/config/agent-actions/facts.yaml",
    " M .openspec-kit/config/agent-actions/governance.confirm-frame.yaml",
    " M .openspec-kit/config/agent-actions/rules.yaml",
    " M .openspec-kit/config/agent-actions/schemas/inheritance-decision.schema.json",
    " M .openspec-kit/config/agent-actions/schemas/judgment.schema.json",
    " M .openspec-kit/config/agent-actions/templates/governance.confirm-frame.stage1.md",
    " M .openspec-kit/config/agent-actions/templates/governance.confirm-frame.stage2.md",
    " M .openspec-kit/docs/agent-action-runtime.md",
    " M .openspec-kit/docs/generated/agent-action-facts.md",
    " M .openspec-kit/lib/agent-action-runtime/action.mjs",
    " M .openspec-kit/lib/agent-action-runtime/contracts.mjs",
    " M .openspec-kit/lib/agent-action-runtime/inheritance.mjs",
    " M .openspec-kit/lib/agent-action-runtime/interfaces.mjs",
    " M .openspec-kit/lib/agent-action-runtime/packet.mjs",
    " M .openspec-kit/lib/agent-action-runtime/template.mjs",
    " M .openspec-kit/standards/documentation-map.md",
    " M docs/README.md",
    " M tests/agent-action-runtime.test.mjs",
    " M tests/documentation-target-review.test.mjs",
    "?? .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-1.md",
    "?? .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-2.md",
    "?? .openspec-kit/standards/governed-frame.md",
    "?? .openspec-kit/standards/governed-routing.md"
  ]
}
```

Source: git status --porcelain=v1 --untracked-files=all · freshness: `every-confirmation` · failure: `blocker`

Use: Dirt requires semantic attribution; presence alone proves no authority.

### OpenSpec runtime (`openspec.runtime`)

```json
{
  "value": {
    "executable": "<REDACTED_OPENSPEC_EXECUTABLE>",
    "version": "1.8.0",
    "requiredVersion": "1.8.0",
    "status": "ready",
    "compatible": true
  }
}
```

Source: OpenSpec compatibility preflight · freshness: `invocation` · failure: `unknown`

Use: Runtime identity does not establish plan quality.

### OpenSpec health (`openspec.health`)

```json
{
  "value": {
    "healthy": true,
    "status": []
  }
}
```

Source: OpenSpec Doctor · freshness: `invocation` · failure: `blocker`

Use: Health does not establish readiness.

### OpenSpec schema agreement (`openspec.schema`)

```json
{
  "value": {
    "identity": "spec-driven",
    "source": "package",
    "preflight": "spec-driven",
    "status": "spec-driven",
    "apply": "spec-driven"
  }
}
```

Source: OpenSpec schema diagnostics · freshness: `invocation` · failure: `conflict`

Use: Schema identity does not establish plan quality.

### Planning artifacts (`plan.artifacts`)

```json
{
  "value": [
    {
      "id": "proposal",
      "outputPath": "proposal.md",
      "status": "done",
      "requires": []
    },
    {
      "id": "specs",
      "outputPath": "specs/**/*.md",
      "status": "done",
      "requires": [
        "proposal"
      ]
    },
    {
      "id": "design",
      "outputPath": "design.md",
      "status": "done",
      "requires": [
        "proposal"
      ]
    },
    {
      "id": "tasks",
      "outputPath": "tasks.md",
      "status": "done",
      "requires": [
        "specs",
        "design"
      ]
    }
  ]
}
```

Source: Status artifact inventory · freshness: `invocation` · failure: `unknown`

Use: Artifact presence is structural only.

### Apply progress (`plan.progress`)

```json
{
  "value": {
    "total": 136,
    "complete": 122,
    "remaining": 14,
    "state": "ready"
  }
}
```

Source: Apply task progress · freshness: `invocation` · failure: `unknown`

Use: Task state is not proof review or acceptance.

### governance.frame-and-route

Source: `.openspec-kit/standards/governed-routing.md` · applicability: `always` · SHA-256: `62a395bd1e77aff5be94352621a2234272b41da895e7b7e5fc6d61abb8b9ead0`

# Governed routing

Route the newest input contextually. Labels and repository status are evidence,
not a second router.

## Five-step algorithm

1. Interpret the whole newest message as Question, Feedback, or Direction and
   distinguish ordinary OPERATE use from BUILD/CHANGE work. A mixed message
   keeps both meanings; a contract-changing operation becomes BUILD/CHANGE.
2. Identify the apparent target and compare it with the complete current frame.
   Preserve qualified absence and uncertainty.
3. Choose the continuation: same-action work when meaning and authority still
   apply; an authorized successor only after its receiving gate passes; or full
   requalification when target, protected meaning, authority, consequence, or
   checkpoint reliability changes.
4. Qualify target, current action, then authority. Derive compatibility fields
   only after those semantic owners are settled. Consequential unresolved
   meaning stops mutation; nonreliant read-only work may continue.
5. Enter the receiving action through its own gate. Confirmation never
   executes a lifecycle action, and a stored next-action pointer never admits
   it.

## Examples and boundaries

An unchanged worktree with owner revocation requires requalification because
meaning changed. An explained authorized HEAD advance may retain the frame if
the action and authority still apply. Unexplained dirt beside a historical
snapshot remains unresolved until attributed. An accepted ordinary operation
returns through the operation contract without creating or revising a
development frame. A successor preserves target, constraints, provenance,
remaining sequence, and narrowed receiving authority only after its gate
succeeds; wrong target, checkpoint, route, effect, an explicit return, or a
failed gate prevents advancement.

Owner overrides must name the target, result, and waived repository
prerequisite. Record the prerequisite as waived and preserve its risk; an
override cannot fabricate evidence or bypass platform and safety controls.

Prompt-driven, change-driven, and roadmap-driven modes describe the qualified
work relationship. Questions, Feedback, and Direction do not by themselves
select a mode or grant effects. Direct entry remains available when the
receiving workflow independently qualifies its inputs and gate.

Inspect only evidence needed to resolve target, scope, route, authority, or a
contradiction. Do not collect a whole implementation diff by default.
Independent review remains required after delivery and owns its own scope and
rigor decision.

## Changes since confirmation

### Codex through Paseo adapter (`runtime.codex-paseo`)

```json
{
  "value": {
    "status": "supported",
    "codexThread": "<REDACTED_THREAD_ID>",
    "paseoAgent": "<REDACTED_AGENT_ID>"
  }
}
```

Source: CODEX_THREAD_ID and PASEO_AGENT_ID · freshness: `every-confirmation` · failure: `unsupported`

Use: Environment bindings identify only the supported development adapter.

### Session binding (`session.binding`)

```json
{
  "value": {
    "repository": "<REDACTED_WORKTREE>",
    "worktree": "<REDACTED_WORKTREE>",
    "codexThread": "<REDACTED_THREAD_ID>",
    "paseoAgent": "<REDACTED_AGENT_ID>"
  }
}
```

Source: current user, repository, worktree, Codex thread, Paseo agent · freshness: `every-confirmation` · failure: `blocker`

Use: A matching binding permits lookup, not inheritance or authority.

### governance.owner-overrides

Source: `.openspec-kit/GOVERNANCE.md` · applicability: `owner-override-triggered` · SHA-256: `ff0aefb0f444ab053678a3b4a0bfe53543b851e538be5cb3d868e91bf67d7694`

## Apply exact owner overrides

The owner may waive a repository-required prerequisite for one named target
and result. The instruction must name:

- the target;
- the requested result; and
- the specific prerequisite to waive, or all remaining
  repository-required prerequisites for that target and result.

Before acting, state each skipped prerequisite and risk. Record `waived`,
never `passed`, and do not request the same confirmation again.

An override cannot bypass platform, system, sandbox, or safety controls;
authorize another person or external system; expand the named target or
result; make a false statement true; fabricate evidence; or make a failed
operation successful. Silence, status files, urgency, an ordinary skill
invocation, or “finish this” is not an override.

### governance.clear-communication

Source: `.openspec-kit/GOVERNANCE.md` · applicability: `substantial-communication-triggered` · SHA-256: `3d56082a3836176edd9f2f10c0a17f9917e2658eecde8557a9a7a9d3306a8691`

## Clear communication

- Before presenting substantial or consequential communication—including
  reasoning, reviews, recommendations, plans, handoffs, or Explore results,
  invoke the [same-context rewrite](../.agents/skills/osgk-same-context-rewrite/SKILL.md)
  over the specific passages the reader needs to understand the decision,
  requested action, consequences, or explanation. It must make an actual rewrite
  attempt in the producing conversation, then return the rewritten text and a
  reconciliation of every target. Routine acknowledgements, progress updates,
  tool narration, and tentative brainstorming are outside this trigger.
- Remove background or repeated reasoning the reader does not need. Check every
  specialist, technical, domain, project-specific, or internal governance
  term: is it necessary, and will this audience understand it? If not, state
  the concrete action, condition, consequence, or decision instead.
- Do not simplify away important conditions, distinctions, responsibilities,
  consequences, permissions, uncertainty, safety rules, authority boundaries,
  or stops. If a rewrite might change any of them, do not apply it until the
  normal confirmation or correction process allows the change.
- Lead every consequential recommendation, decision, approval request, or
  handoff with the practical result: what the owner can decide or do, what
  would change, and the important consequence or boundary. Explain necessary
  internal terms in ordinary language before relying on them.
- Put required declarations, authorization summaries, evidence labels, and
  lifecycle footers after the material explanation they support. Complete
  metadata never substitutes for an understandable account of the decision.
- Use familiar words, direct sentences, and short, scannable paragraphs or
  lists. Omit context and routine narration that does not help someone act,
  decide, or verify.

Even when the communication appears clear and complete, make the bounded
rewrite attempt and return its reconciliation. Do not create a worksheet,
score, log, hidden draft, controlled vocabulary, or fixed response format; the
rewritten communication is the result.

Use the [documentation writing rules](standards/documentation.md#documentation-requirements)
for durable instructions and human guidance.

## Reconcile target, action, and authority

1. Stage 1 has selected requalification, or an action-owned categorical condition entered Stage 2 directly.
2. Interpret the newest owner message already present in the conversation.
3. Stage 2 retrieval has already occurred; do not invoke retrieval again because the included Governance text describes the normal entry path.
4. Read this complete packet, its declared schemas, the selected skill, and only the triggered standards before judgment.
5. Use observations as current mechanical evidence only; compare the prior record historically and do not treat either as permission.
6. Apply every canonical rule to the newest owner message and the current target.
7. Submit one complete judgment through standard input or one named file using the submission schemas and exactly one retain, replace, or unresolved decision for every frame section.
8. Retain only with a current applicability reason; replace with the complete section; use unresolved when necessary meaning cannot be qualified.
9. Stop consequential work when unresolved meaning can affect permission, scope, route, or safety.
10. On an uncertain response recover the accepted revision or replay the identical judgment; do not apply an accepted judgment twice.
11. Render the returned header before substantive content and render control return from the resulting frame plus fresh observations and the actual disposition.

Previous accepted record:

```json
{
  "schema": "osgk-governed-frame-record/v1",
  "revision": 1,
  "binding": {
    "user": "1001",
    "repository": "<REDACTED_WORKTREE>",
    "worktree": "<REDACTED_WORKTREE>",
    "codexThread": "<REDACTED_THREAD_ID>",
    "paseoAgent": "<REDACTED_AGENT_ID>"
  },
  "frame": {
    "schema": "osgk-governed-frame/v2",
    "target": {
      "identity": "confirm-governed-frame",
      "roadmap": "roadmaps/cli-agent-actions#item-1"
    },
    "currentAction": {
      "status": "active",
      "id": "change-review"
    },
    "authority": {
      "authorizedEffect": "read-only",
      "scope": [
        "inspect delivery and decide HA1-HA3"
      ],
      "authorizedSequence": [],
      "provenance": [
        "owner execution direction; acceptance remains pending"
      ]
    }
  },
  "compatibility": {
    "lifecycleGate": "completed delivery under review",
    "phase": "review",
    "mode": "roadmap-driven",
    "approvedScope": "inspect delivery and decide HA1-HA3",
    "trustedCheckpoint": "delivery checkpoint generated by Execute",
    "authorizedSequence": []
  },
  "observations": [
    {
      "schema": "osgk-observation/v1",
      "definition": "repository.identity",
      "value": "<REDACTED_WORKTREE>",
      "definitionDigest": "6871df3d1289941f5739c879bcf9a5fe3fd687a815b7bce60ea358a6f749a841",
      "supplier": "git",
      "source": "git rev-parse --show-toplevel",
      "limitation": "Identifies a repository; it does not establish authority or readiness.",
      "freshness": "session-binding",
      "failure": "unknown",
      "applicability": "always",
      "observedAt": "2026-09-19T22:23:19.478Z",
      "dependencies": {
        "repository": "<REDACTED_WORKTREE>"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "worktree.identity",
      "value": "<REDACTED_WORKTREE>",
      "definitionDigest": "93dcfacbe7890c269eea886b47e717569662ac870eb07f195c7bebbc1acefa25",
      "supplier": "git",
      "source": "realpath(repository root)",
      "limitation": "Identifies the canonical worktree only.",
      "freshness": "session-binding",
      "failure": "blocker",
      "applicability": "always",
      "observedAt": "2026-09-19T22:23:19.478Z",
      "dependencies": {
        "repository": "<REDACTED_WORKTREE>",
        "worktree": "<REDACTED_WORKTREE>"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "git.branch",
      "value": "change/confirm-governed-frame",
      "definitionDigest": "9c07a716075d78f7657ce7d7bfb6757c426fef6444119e7ba975e01c098c846e",
      "supplier": "git",
      "source": "git branch --show-current",
      "limitation": "Branch identity does not activate a phase.",
      "freshness": "every-confirmation",
      "failure": "unknown",
      "applicability": "always",
      "observedAt": "2026-09-19T22:23:19.478Z",
      "dependencies": {
        "worktree": "<REDACTED_WORKTREE>"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "git.head",
      "value": "9a94b3dcb75a2c2dcfe1f656bf8dfad834041d4d",
      "definitionDigest": "2677c154c1afbf09135ade9883cad9d71eede67e3746107613501cf9da4e8b81",
      "supplier": "git",
      "source": "git rev-parse HEAD",
      "limitation": "Observed HEAD is distinct from the trusted checkpoint.",
      "freshness": "every-confirmation",
      "failure": "blocker",
      "applicability": "always",
      "observedAt": "2026-09-19T22:23:19.478Z",
      "dependencies": {
        "worktree": "<REDACTED_WORKTREE>"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "git.changes",
      "value": [
        " M .openspec-kit/GOVERNANCE.md",
        " M .openspec-kit/README.md",
        " M .openspec-kit/bin/generate-agent-action-catalog.mjs",
        " M .openspec-kit/bin/governance-confirm-frame.mjs",
        " M .openspec-kit/config/agent-actions/facts.yaml",
        " M .openspec-kit/config/agent-actions/governance.confirm-frame.yaml",
        " M .openspec-kit/config/agent-actions/rules.yaml",
        " M .openspec-kit/config/agent-actions/schemas/inheritance-decision.schema.json",
        " M .openspec-kit/config/agent-actions/schemas/judgment.schema.json",
        " M .openspec-kit/config/agent-actions/templates/governance.confirm-frame.stage1.md",
        " M .openspec-kit/config/agent-actions/templates/governance.confirm-frame.stage2.md",
        " M .openspec-kit/docs/agent-action-runtime.md",
        " M .openspec-kit/docs/generated/agent-action-facts.md",
        " M .openspec-kit/lib/agent-action-runtime/action.mjs",
        " M .openspec-kit/lib/agent-action-runtime/contracts.mjs",
        " M .openspec-kit/lib/agent-action-runtime/inheritance.mjs",
        " M .openspec-kit/lib/agent-action-runtime/interfaces.mjs",
        " M .openspec-kit/lib/agent-action-runtime/packet.mjs",
        " M .openspec-kit/lib/agent-action-runtime/template.mjs",
        " M .openspec-kit/standards/documentation-map.md",
        " M docs/README.md",
        " M tests/agent-action-runtime.test.mjs",
        " M tests/documentation-target-review.test.mjs",
        "?? .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-1.md",
        "?? .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-2.md",
        "?? .openspec-kit/standards/governed-frame.md",
        "?? .openspec-kit/standards/governed-routing.md"
      ],
      "definitionDigest": "9fdad371c4e699070c7a28c63f8fbe29f848d0bdeebc8f50442768b8965acc76",
      "supplier": "git",
      "source": "git status --porcelain=v1 --untracked-files=all",
      "limitation": "Dirt requires semantic attribution; presence alone proves no authority.",
      "freshness": "every-confirmation",
      "failure": "blocker",
      "applicability": "always",
      "observedAt": "2026-09-19T22:23:19.478Z",
      "dependencies": {
        "worktree": "<REDACTED_WORKTREE>",
        "head": "9a94b3dcb75a2c2dcfe1f656bf8dfad834041d4d"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "runtime.codex-paseo",
      "value": {
        "status": "supported",
        "codexThread": "<REDACTED_THREAD_ID>",
        "paseoAgent": "<REDACTED_AGENT_ID>"
      },
      "definitionDigest": "7196ab374ddd6ac0ede6e839b44e6c5bbe6987faf0527906d6368cbbca3dd22e",
      "supplier": "environment",
      "source": "CODEX_THREAD_ID and PASEO_AGENT_ID",
      "limitation": "Environment bindings identify only the supported development adapter.",
      "freshness": "every-confirmation",
      "failure": "unsupported",
      "applicability": "always",
      "observedAt": "2026-09-19T22:23:19.478Z",
      "dependencies": {
        "worktree": "<REDACTED_WORKTREE>"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "session.binding",
      "value": {
        "repository": "<REDACTED_WORKTREE>",
        "worktree": "<REDACTED_WORKTREE>",
        "codexThread": "<REDACTED_THREAD_ID>",
        "paseoAgent": "<REDACTED_AGENT_ID>"
      },
      "definitionDigest": "25a2011b8a7dafd4f98097afbf5993f6920952a8f859acb1d231d0b0a8de4e7e",
      "supplier": "caller",
      "source": "current user, repository, worktree, Codex thread, Paseo agent",
      "limitation": "A matching binding permits lookup, not inheritance or authority.",
      "freshness": "every-confirmation",
      "failure": "blocker",
      "applicability": "always",
      "observedAt": "2026-09-19T22:23:19.478Z",
      "dependencies": {
        "repository": "<REDACTED_WORKTREE>",
        "worktree": "<REDACTED_WORKTREE>"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "checkpoint.frame",
      "value": {
        "status": "fact",
        "value": "frame:\n  authority:\n    authorizedEffect: \"read-only\"\n    authorizedSequence: []\n    provenance:\n      - \"owner Direction and detailed master handoff dated 2026-09-19\"\n      - \"HA-SIMPLIFY Change Review Stage 2 disposition\"\n      - \"automatic stable HA-SIMPLIFY Plan Review\"\n    scope:\n      - \"report the stable reviewed confirm-governed-frame plan\"\n      - \"no implementation, Human Acceptance, roadmap mutation, publication, or deferred transition work\"\n  currentAction:\n    id: \"plan-review\"\n    status: \"complete\"\n  schema: \"osgk-governed-frame/v2\"\n  target:\n    identity: \"confirm-governed-frame\"\n    roadmap: \"roadmaps/cli-agent-actions#item-1\"\nschema: \"osgk-governed-frame-snapshot/v1\"\n"
      },
      "definitionDigest": "54e68b067302f5c42ab744ebeb8086cacab7a28212971ffc55e44d09e75e3a05",
      "supplier": "git",
      "source": "git show observed HEAD root governed-frame snapshot",
      "limitation": "File presence associates committed content only; it authenticates no governed event.",
      "freshness": "head-bound",
      "failure": "qualified-absence",
      "applicability": "always",
      "observedAt": "2026-09-19T22:23:19.478Z",
      "dependencies": {
        "repository": "<REDACTED_WORKTREE>",
        "head": "9a94b3dcb75a2c2dcfe1f656bf8dfad834041d4d"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "openspec.runtime",
      "value": {
        "executable": "<REDACTED_OPENSPEC_EXECUTABLE>",
        "version": "1.8.0",
        "requiredVersion": "1.8.0",
        "status": "ready",
        "compatible": true
      },
      "definitionDigest": "5683bfff9ce338dafab27534d4c29cf26043a22660ea7673e396b35c4f18d17d",
      "supplier": "osgk-preflight",
      "source": "OpenSpec compatibility preflight",
      "limitation": "Runtime identity does not establish plan quality.",
      "freshness": "invocation",
      "failure": "unknown",
      "applicability": "openspec-target",
      "observedAt": "2026-09-19T22:23:28.498Z",
      "dependencies": {
        "change": "confirm-governed-frame"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "openspec.health",
      "value": {
        "healthy": true,
        "status": []
      },
      "definitionDigest": "2cfba96d515635e0167299664c7f1bb36944006ea9aa0f96970c12edde6ff4fa",
      "supplier": "osgk-preflight",
      "source": "OpenSpec Doctor",
      "limitation": "Health does not establish readiness.",
      "freshness": "invocation",
      "failure": "blocker",
      "applicability": "openspec-target",
      "observedAt": "2026-09-19T22:23:28.498Z",
      "dependencies": {
        "change": "confirm-governed-frame"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "openspec.schema",
      "value": {
        "identity": "spec-driven",
        "source": "package",
        "preflight": "spec-driven",
        "status": "spec-driven",
        "apply": "spec-driven"
      },
      "definitionDigest": "e66fd4c9b6c5589a27fb6175bbee5732b0c9849542d3b00ab98c2df34ef1efb5",
      "supplier": "osgk-preflight",
      "source": "OpenSpec schema diagnostics",
      "limitation": "Schema identity does not establish plan quality.",
      "freshness": "invocation",
      "failure": "conflict",
      "applicability": "openspec-target",
      "observedAt": "2026-09-19T22:23:28.498Z",
      "dependencies": {
        "change": "confirm-governed-frame"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "change.identity",
      "value": {
        "requested": "confirm-governed-frame",
        "identity": "confirm-governed-frame",
        "root": "<REDACTED_WORKTREE>/openspec/changes/confirm-governed-frame",
        "status": "confirm-governed-frame",
        "apply": "confirm-governed-frame"
      },
      "definitionDigest": "5d966004242afbce75c8ec1c20e091545577d7cedd7d9072ca7550b6f5e00573",
      "supplier": "openspec",
      "source": "Status and Apply Instructions",
      "limitation": "Identity agreement grants no authority.",
      "freshness": "invocation",
      "failure": "conflict",
      "applicability": "openspec-change",
      "observedAt": "2026-09-19T22:23:28.498Z",
      "dependencies": {
        "change": "confirm-governed-frame"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "plan.artifacts",
      "value": [
        {
          "id": "proposal",
          "outputPath": "proposal.md",
          "status": "done",
          "requires": []
        },
        {
          "id": "specs",
          "outputPath": "specs/**/*.md",
          "status": "done",
          "requires": [
            "proposal"
          ]
        },
        {
          "id": "design",
          "outputPath": "design.md",
          "status": "done",
          "requires": [
            "proposal"
          ]
        },
        {
          "id": "tasks",
          "outputPath": "tasks.md",
          "status": "done",
          "requires": [
            "specs",
            "design"
          ]
        }
      ],
      "definitionDigest": "ea39969ff1a4087a43beb7c9fb28284da67776a63d73eec43ee9d3c3504cbfad",
      "supplier": "openspec-status",
      "source": "Status artifact inventory",
      "limitation": "Artifact presence is structural only.",
      "freshness": "invocation",
      "failure": "unknown",
      "applicability": "openspec-change",
      "observedAt": "2026-09-19T22:23:28.498Z",
      "dependencies": {
        "change": "confirm-governed-frame"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "plan.progress",
      "value": {
        "total": 136,
        "complete": 122,
        "remaining": 14,
        "state": "ready"
      },
      "definitionDigest": "475e1cf8cb24c46b0bae09db36f23432e96b61e1a790d4d6f520ba5da932c880",
      "supplier": "openspec-apply",
      "source": "Apply task progress",
      "limitation": "Task state is not proof review or acceptance.",
      "freshness": "invocation",
      "failure": "unknown",
      "applicability": "openspec-change",
      "observedAt": "2026-09-19T22:23:28.498Z",
      "dependencies": {
        "change": "confirm-governed-frame"
      }
    }
  ],
  "qualificationDigest": "ff1661d4c8dbe0468e000c28d5efd53d8ba94d196db7d16e6d7d3b9c0bbe5e8e",
  "semanticResult": {
    "schema": "osgk-frame-confirmation-result/v1",
    "outcome": "requalified",
    "source": "agent-judgment",
    "sourceRevision": 0,
    "contextDigest": "f6758a587240773fedd5de9c3a8b519351695344c93c24d7e8df5abf9dd69f9e",
    "resultingFrame": {
      "schema": "osgk-governed-frame/v2",
      "target": {
        "identity": "confirm-governed-frame",
        "roadmap": "roadmaps/cli-agent-actions#item-1"
      },
      "currentAction": {
        "status": "active",
        "id": "change-review"
      },
      "authority": {
        "authorizedEffect": "read-only",
        "scope": [
          "inspect delivery and decide HA1-HA3"
        ],
        "authorizedSequence": [],
        "provenance": [
          "owner execution direction; acceptance remains pending"
        ]
      }
    },
    "contradictions": []
  },
  "sessionStatus": {
    "outstandingDecisions": [
      "HA1",
      "HA2",
      "HA3"
    ],
    "blockers": [],
    "recommendedNextAction": "owner Human Acceptance",
    "controlReturnReason": "review completed; acceptance pending"
  }
}
```

## Submit the semantic judgment

```json
{
  "interface": "one structured BUILD/CHANGE judgment on standard input or one file; ordinary operations and no-action input exit before retrieval",
  "classification": [
    "build-change"
  ],
  "sections": [
    "target",
    "currentAction",
    "authority"
  ],
  "decisions": [
    "retain",
    "replace",
    "unresolved"
  ],
  "schemas": {
    ".openspec-kit/config/agent-actions/schemas/authority.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/authority.schema.json",
      "sha256": "57d290ed088e5efce464d85cc406c380f956c0026777f9f837208acc895a4f5c"
    },
    ".openspec-kit/config/agent-actions/schemas/compatibility.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/compatibility.schema.json",
      "sha256": "58eb0c36a1d75343261d756b8ea77a00e7db1a9966e4bc1028402b01e9abb45e"
    },
    ".openspec-kit/config/agent-actions/schemas/confirmation-result.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/confirmation-result.schema.json",
      "sha256": "37e0922c5df8f2bb9f240aa70ed807cc77c2a040f89e984fd22c7b9227066a9a"
    },
    ".openspec-kit/config/agent-actions/schemas/governed-frame.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/governed-frame.schema.json",
      "sha256": "0da9c3cdd7879962fe99490eb7be319ae75e2c72e9e2810837829e18b5e6f154"
    },
    ".openspec-kit/config/agent-actions/schemas/judgment.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/judgment.schema.json",
      "sha256": "ea3c0b5b37a7aa59c9b38ac2e74b37e3618bf6b32f2664aa820913c46d4d415d"
    },
    ".openspec-kit/config/agent-actions/schemas/observation.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/observation.schema.json",
      "sha256": "432ff540df377bb8734c90ef2ec8d48fe9c07083f31c50ec0c3f2ab5c784c044"
    },
    ".openspec-kit/config/agent-actions/schemas/record.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/record.schema.json",
      "sha256": "3f9e1983ef7d102459e08a885bb87107d55699525e23319423f4b36ac1acd9bf"
    },
    ".openspec-kit/config/agent-actions/schemas/session-status.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/session-status.schema.json",
      "sha256": "10ec191a5b20438f1899d6785f665d535e9455e190d9976b07e3ac1e358257fd"
    }
  }
}
```

## Diagnostic details

<!-- OSGK_PACKET_METADATA_BEGIN -->
```json
{
  "schema": "osgk-agent-context/v1",
  "action": "governance.confirm-frame",
  "order": [
    "procedure",
    "action",
    "prior-record",
    "observations",
    "canonical-rules",
    "submission"
  ],
  "qualificationDigest": "ff1661d4c8dbe0468e000c28d5efd53d8ba94d196db7d16e6d7d3b9c0bbe5e8e",
  "contextDigest": "b92bac2fed7fa95f075e0f5efda64fc7ab8249b82543da1e6feb75834169c121",
  "completionMarker": "OSGK_CONFIRM_FRAME_PACKET_COMPLETE",
  "priorRevision": 1
}
```
<!-- OSGK_PACKET_METADATA_END -->

Action contract:

```json
{
  "schema": "osgk-agent-action/v1",
  "id": "governance.confirm-frame",
  "purpose": "Confirm the governed frame before a governed response.",
  "safetyFallback": ".openspec-kit/GOVERNANCE.md",
  "inputSchema": "osgk-governed-frame-record/v1",
  "resultSchema": "osgk-frame-confirmation-result/v1",
  "consumer": "frame-confirmation",
  "facts": [
    "repository.identity",
    "worktree.identity",
    "git.branch",
    "git.head",
    "git.changes",
    "runtime.codex-paseo",
    "session.binding",
    "checkpoint.frame"
  ],
  "rules": [
    "governance.frame-definition",
    "governance.frame-and-route",
    "governance.owner-overrides",
    "governance.clear-communication"
  ],
  "contextOrder": [
    "procedure",
    "action",
    "prior-record",
    "observations",
    "canonical-rules",
    "submission"
  ],
  "permittedEffects": [
    "session-read",
    "session-compare-and-swap"
  ],
  "failureRoute": "governance-requalification",
  "stage1Template": ".openspec-kit/config/agent-actions/templates/governance.confirm-frame.stage1.md",
  "stage2Template": ".openspec-kit/config/agent-actions/templates/governance.confirm-frame.stage2.md",
  "stage1Procedure": ".openspec-kit/config/agent-actions/procedures/confirm-frame-stage-1.md",
  "stage2Procedure": ".openspec-kit/config/agent-actions/procedures/confirm-frame-stage-2.md",
  "stage1Order": [
    "procedure",
    "frame",
    "selected-observations",
    "changes",
    "selected-rules",
    "submission"
  ],
  "stage2Order": [
    "procedure",
    "frame",
    "selected-observations",
    "selected-rules",
    "changes",
    "submission"
  ],
  "anchors": [
    "previous-frame",
    "inheritance-evidence",
    "deltas",
    "inheritance-guidance",
    "owner-message-guidance",
    "target-evidence",
    "target-rules",
    "action-evidence",
    "action-rules",
    "authority-context",
    "authority-rules",
    "reconciliation-guidance",
    "output-contract",
    "technical-appendix",
    "completion-marker"
  ],
  "factMappings": [
    "repository.identity@target-evidence",
    "worktree.identity@target-evidence",
    "checkpoint.frame@target-evidence",
    "git.branch@action-evidence",
    "git.head@action-evidence",
    "git.changes@action-evidence",
    "runtime.codex-paseo@authority-context",
    "session.binding@authority-context",
    "openspec.runtime@action-evidence",
    "openspec.health@action-evidence",
    "openspec.schema@action-evidence",
    "change.identity@target-evidence",
    "plan.artifacts@action-evidence",
    "plan.progress@action-evidence"
  ],
  "ruleMappings": [
    "governance.frame-definition@target-rules",
    "governance.frame-and-route@action-rules",
    "governance.owner-overrides@authority-rules",
    "governance.clear-communication@authority-rules"
  ],
  "automaticConditions": [
    "accepted-observation-baseline-unavailable",
    "observation-definition-baseline-unverifiable",
    "accepted-record-unusable",
    "session-binding-mismatch",
    "qualification-identity-mismatch",
    "mechanical-target-identity-conflict"
  ],
  "stage1Facts": [
    "repository.identity",
    "worktree.identity",
    "git.branch",
    "git.head",
    "session.binding"
  ],
  "procedure": [
    "Stage 1 has selected requalification, or an action-owned categorical condition entered Stage 2 directly.",
    "Interpret the newest owner message already present in the conversation.",
    "Stage 2 retrieval has already occurred; do not invoke retrieval again because the included Governance text describes the normal entry path.",
    "Read this complete packet, its declared schemas, the selected skill, and only the triggered standards before judgment.",
    "Use observations as current mechanical evidence only; compare the prior record historically and do not treat either as permission.",
    "Apply every canonical rule to the newest owner message and the current target.",
    "Submit one complete judgment through standard input or one named file using the submission schemas and exactly one retain, replace, or unresolved decision for every frame section.",
    "Retain only with a current applicability reason; replace with the complete section; use unresolved when necessary meaning cannot be qualified.",
    "Stop consequential work when unresolved meaning can affect permission, scope, route, or safety.",
    "On an uncertain response recover the accepted revision or replay the identical judgment; do not apply an accepted judgment twice.",
    "Render the returned header before substantive content and render control return from the resulting frame plus fresh observations and the actual disposition."
  ],
  "frameSections": [
    "target",
    "currentAction",
    "authority"
  ],
  "decisionModes": [
    "retain",
    "replace",
    "unresolved"
  ]
}
```

Raw observations:

```json
[
  {
    "schema": "osgk-observation/v1",
    "definition": "repository.identity",
    "value": "<REDACTED_WORKTREE>",
    "definitionDigest": "6871df3d1289941f5739c879bcf9a5fe3fd687a815b7bce60ea358a6f749a841",
    "supplier": "git",
    "source": "git rev-parse --show-toplevel",
    "limitation": "Identifies a repository; it does not establish authority or readiness.",
    "freshness": "session-binding",
    "failure": "unknown",
    "applicability": "always",
    "observedAt": "2026-09-19T22:23:37.562Z",
    "dependencies": {
      "repository": "<REDACTED_WORKTREE>"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "worktree.identity",
    "value": "<REDACTED_WORKTREE>",
    "definitionDigest": "93dcfacbe7890c269eea886b47e717569662ac870eb07f195c7bebbc1acefa25",
    "supplier": "git",
    "source": "realpath(repository root)",
    "limitation": "Identifies the canonical worktree only.",
    "freshness": "session-binding",
    "failure": "blocker",
    "applicability": "always",
    "observedAt": "2026-09-19T22:23:37.562Z",
    "dependencies": {
      "repository": "<REDACTED_WORKTREE>",
      "worktree": "<REDACTED_WORKTREE>"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "git.branch",
    "value": "change/confirm-governed-frame",
    "definitionDigest": "9c07a716075d78f7657ce7d7bfb6757c426fef6444119e7ba975e01c098c846e",
    "supplier": "git",
    "source": "git branch --show-current",
    "limitation": "Branch identity does not activate a phase.",
    "freshness": "every-confirmation",
    "failure": "unknown",
    "applicability": "always",
    "observedAt": "2026-09-19T22:23:37.562Z",
    "dependencies": {
      "worktree": "<REDACTED_WORKTREE>"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "git.head",
    "value": "9a94b3dcb75a2c2dcfe1f656bf8dfad834041d4d",
    "definitionDigest": "2677c154c1afbf09135ade9883cad9d71eede67e3746107613501cf9da4e8b81",
    "supplier": "git",
    "source": "git rev-parse HEAD",
    "limitation": "Observed HEAD is distinct from the trusted checkpoint.",
    "freshness": "every-confirmation",
    "failure": "blocker",
    "applicability": "always",
    "observedAt": "2026-09-19T22:23:37.562Z",
    "dependencies": {
      "worktree": "<REDACTED_WORKTREE>"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "git.changes",
    "value": [
      " M .openspec-kit/GOVERNANCE.md",
      " M .openspec-kit/README.md",
      " M .openspec-kit/bin/generate-agent-action-catalog.mjs",
      " M .openspec-kit/bin/governance-confirm-frame.mjs",
      " M .openspec-kit/config/agent-actions/facts.yaml",
      " M .openspec-kit/config/agent-actions/governance.confirm-frame.yaml",
      " M .openspec-kit/config/agent-actions/rules.yaml",
      " M .openspec-kit/config/agent-actions/schemas/inheritance-decision.schema.json",
      " M .openspec-kit/config/agent-actions/schemas/judgment.schema.json",
      " M .openspec-kit/config/agent-actions/templates/governance.confirm-frame.stage1.md",
      " M .openspec-kit/config/agent-actions/templates/governance.confirm-frame.stage2.md",
      " M .openspec-kit/docs/agent-action-runtime.md",
      " M .openspec-kit/docs/generated/agent-action-facts.md",
      " M .openspec-kit/lib/agent-action-runtime/action.mjs",
      " M .openspec-kit/lib/agent-action-runtime/contracts.mjs",
      " M .openspec-kit/lib/agent-action-runtime/inheritance.mjs",
      " M .openspec-kit/lib/agent-action-runtime/interfaces.mjs",
      " M .openspec-kit/lib/agent-action-runtime/packet.mjs",
      " M .openspec-kit/lib/agent-action-runtime/template.mjs",
      " M .openspec-kit/standards/documentation-map.md",
      " M docs/README.md",
      " M tests/agent-action-runtime.test.mjs",
      " M tests/documentation-target-review.test.mjs",
      "?? .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-1.md",
      "?? .openspec-kit/config/agent-actions/procedures/confirm-frame-stage-2.md",
      "?? .openspec-kit/standards/governed-frame.md",
      "?? .openspec-kit/standards/governed-routing.md"
    ],
    "definitionDigest": "9fdad371c4e699070c7a28c63f8fbe29f848d0bdeebc8f50442768b8965acc76",
    "supplier": "git",
    "source": "git status --porcelain=v1 --untracked-files=all",
    "limitation": "Dirt requires semantic attribution; presence alone proves no authority.",
    "freshness": "every-confirmation",
    "failure": "blocker",
    "applicability": "always",
    "observedAt": "2026-09-19T22:23:37.562Z",
    "dependencies": {
      "worktree": "<REDACTED_WORKTREE>",
      "head": "9a94b3dcb75a2c2dcfe1f656bf8dfad834041d4d"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "runtime.codex-paseo",
    "value": {
      "status": "supported",
      "codexThread": "<REDACTED_THREAD_ID>",
      "paseoAgent": "<REDACTED_AGENT_ID>"
    },
    "definitionDigest": "7196ab374ddd6ac0ede6e839b44e6c5bbe6987faf0527906d6368cbbca3dd22e",
    "supplier": "environment",
    "source": "CODEX_THREAD_ID and PASEO_AGENT_ID",
    "limitation": "Environment bindings identify only the supported development adapter.",
    "freshness": "every-confirmation",
    "failure": "unsupported",
    "applicability": "always",
    "observedAt": "2026-09-19T22:23:37.562Z",
    "dependencies": {
      "worktree": "<REDACTED_WORKTREE>"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "session.binding",
    "value": {
      "repository": "<REDACTED_WORKTREE>",
      "worktree": "<REDACTED_WORKTREE>",
      "codexThread": "<REDACTED_THREAD_ID>",
      "paseoAgent": "<REDACTED_AGENT_ID>"
    },
    "definitionDigest": "25a2011b8a7dafd4f98097afbf5993f6920952a8f859acb1d231d0b0a8de4e7e",
    "supplier": "caller",
    "source": "current user, repository, worktree, Codex thread, Paseo agent",
    "limitation": "A matching binding permits lookup, not inheritance or authority.",
    "freshness": "every-confirmation",
    "failure": "blocker",
    "applicability": "always",
    "observedAt": "2026-09-19T22:23:37.562Z",
    "dependencies": {
      "repository": "<REDACTED_WORKTREE>",
      "worktree": "<REDACTED_WORKTREE>"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "checkpoint.frame",
    "value": {
      "status": "fact",
      "value": "frame:\n  authority:\n    authorizedEffect: \"read-only\"\n    authorizedSequence: []\n    provenance:\n      - \"owner Direction and detailed master handoff dated 2026-09-19\"\n      - \"HA-SIMPLIFY Change Review Stage 2 disposition\"\n      - \"automatic stable HA-SIMPLIFY Plan Review\"\n    scope:\n      - \"report the stable reviewed confirm-governed-frame plan\"\n      - \"no implementation, Human Acceptance, roadmap mutation, publication, or deferred transition work\"\n  currentAction:\n    id: \"plan-review\"\n    status: \"complete\"\n  schema: \"osgk-governed-frame/v2\"\n  target:\n    identity: \"confirm-governed-frame\"\n    roadmap: \"roadmaps/cli-agent-actions#item-1\"\nschema: \"osgk-governed-frame-snapshot/v1\"\n"
    },
    "definitionDigest": "54e68b067302f5c42ab744ebeb8086cacab7a28212971ffc55e44d09e75e3a05",
    "supplier": "git",
    "source": "git show observed HEAD root governed-frame snapshot",
    "limitation": "File presence associates committed content only; it authenticates no governed event.",
    "freshness": "head-bound",
    "failure": "qualified-absence",
    "applicability": "always",
    "observedAt": "2026-09-19T22:23:37.562Z",
    "dependencies": {
      "repository": "<REDACTED_WORKTREE>",
      "head": "9a94b3dcb75a2c2dcfe1f656bf8dfad834041d4d"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "openspec.runtime",
    "value": {
      "executable": "<REDACTED_OPENSPEC_EXECUTABLE>",
      "version": "1.8.0",
      "requiredVersion": "1.8.0",
      "status": "ready",
      "compatible": true
    },
    "definitionDigest": "5683bfff9ce338dafab27534d4c29cf26043a22660ea7673e396b35c4f18d17d",
    "supplier": "osgk-preflight",
    "source": "OpenSpec compatibility preflight",
    "limitation": "Runtime identity does not establish plan quality.",
    "freshness": "invocation",
    "failure": "unknown",
    "applicability": "openspec-target",
    "observedAt": "2026-09-19T22:23:46.477Z",
    "dependencies": {
      "change": "confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "openspec.health",
    "value": {
      "healthy": true,
      "status": []
    },
    "definitionDigest": "2cfba96d515635e0167299664c7f1bb36944006ea9aa0f96970c12edde6ff4fa",
    "supplier": "osgk-preflight",
    "source": "OpenSpec Doctor",
    "limitation": "Health does not establish readiness.",
    "freshness": "invocation",
    "failure": "blocker",
    "applicability": "openspec-target",
    "observedAt": "2026-09-19T22:23:46.477Z",
    "dependencies": {
      "change": "confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "openspec.schema",
    "value": {
      "identity": "spec-driven",
      "source": "package",
      "preflight": "spec-driven",
      "status": "spec-driven",
      "apply": "spec-driven"
    },
    "definitionDigest": "e66fd4c9b6c5589a27fb6175bbee5732b0c9849542d3b00ab98c2df34ef1efb5",
    "supplier": "osgk-preflight",
    "source": "OpenSpec schema diagnostics",
    "limitation": "Schema identity does not establish plan quality.",
    "freshness": "invocation",
    "failure": "conflict",
    "applicability": "openspec-target",
    "observedAt": "2026-09-19T22:23:46.477Z",
    "dependencies": {
      "change": "confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "change.identity",
    "value": {
      "requested": "confirm-governed-frame",
      "identity": "confirm-governed-frame",
      "root": "<REDACTED_WORKTREE>/openspec/changes/confirm-governed-frame",
      "status": "confirm-governed-frame",
      "apply": "confirm-governed-frame"
    },
    "definitionDigest": "5d966004242afbce75c8ec1c20e091545577d7cedd7d9072ca7550b6f5e00573",
    "supplier": "openspec",
    "source": "Status and Apply Instructions",
    "limitation": "Identity agreement grants no authority.",
    "freshness": "invocation",
    "failure": "conflict",
    "applicability": "openspec-change",
    "observedAt": "2026-09-19T22:23:46.477Z",
    "dependencies": {
      "change": "confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "plan.artifacts",
    "value": [
      {
        "id": "proposal",
        "outputPath": "proposal.md",
        "status": "done",
        "requires": []
      },
      {
        "id": "specs",
        "outputPath": "specs/**/*.md",
        "status": "done",
        "requires": [
          "proposal"
        ]
      },
      {
        "id": "design",
        "outputPath": "design.md",
        "status": "done",
        "requires": [
          "proposal"
        ]
      },
      {
        "id": "tasks",
        "outputPath": "tasks.md",
        "status": "done",
        "requires": [
          "specs",
          "design"
        ]
      }
    ],
    "definitionDigest": "ea39969ff1a4087a43beb7c9fb28284da67776a63d73eec43ee9d3c3504cbfad",
    "supplier": "openspec-status",
    "source": "Status artifact inventory",
    "limitation": "Artifact presence is structural only.",
    "freshness": "invocation",
    "failure": "unknown",
    "applicability": "openspec-change",
    "observedAt": "2026-09-19T22:23:46.477Z",
    "dependencies": {
      "change": "confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "plan.progress",
    "value": {
      "total": 136,
      "complete": 122,
      "remaining": 14,
      "state": "ready"
    },
    "definitionDigest": "475e1cf8cb24c46b0bae09db36f23432e96b61e1a790d4d6f520ba5da932c880",
    "supplier": "openspec-apply",
    "source": "Apply task progress",
    "limitation": "Task state is not proof review or acceptance.",
    "freshness": "invocation",
    "failure": "unknown",
    "applicability": "openspec-change",
    "observedAt": "2026-09-19T22:23:46.477Z",
    "dependencies": {
      "change": "confirm-governed-frame"
    }
  }
]
```

OSGK_CONFIRM_FRAME_PACKET_COMPLETE


<!-- END COMPLETE GENERATED STAGE 2 -->

## 3. Evidence boundaries

- **Generated:** the two instructions above and the structured CLI results.
- **Diagnostic:** automated tests, strict OpenSpec validation, generated-catalog drift checks, and whitespace checks recorded in `evidence.md`.
- **Client-observed:** pending; a supported Codex-through-Paseo client must separately observe Stage 1, Stage 2, file reading, result placement, and OPERATE.
- **Owner-accepted:** pending; generated and diagnostic evidence cannot decide HA1–HA3.

The snapshot remains a schema-plus-frame checkpoint projection. It is not a receipt, action history, fresh confirmation, review, or acceptance record. No production successor transition, host hook, Pi-native state, receipt system, or general history system is included.

## 4. Supporting journey cases

Before those decisions, the executable journey establishes these supporting
cases without turning them into owner acceptance:

- unchanged observations still require semantic comparison with the newest
  message; changed observations show old-to-new values and may still inherit
  when their meaning is explained and authorized;
- Stage 1 and Stage 2 each return a brief `operate` result without creating or
  revising a development record or snapshot;
- a test-only receiving action advances only after its own gate passes and
  preserves target, constraints, provenance, and narrowed authority; wrong
  target/checkpoint, failed gate, explicit return, unexpected route, or missing
  effect authority refuses advancement;
- the schema-plus-frame checkpoint projection remains historical evidence;
  exact retry returns the accepted revision, recovery is historical, and fresh
  qualification is required before present reliance.

## 5. Owner decisions

1. **HA1 — reconstruction burden:** Do Stage 1 and Stage 2 make the target, current action, authority, relevant evidence, changes, and required judgment understandable with less reconstruction?
2. **HA2 — recovery and limits:** Are request verification, stale-state refusal, exact retry, privacy, snapshot limits, and both OPERATE exits understandable and acceptable?
3. **HA3 — contract migration:** Do you accept the new frame/routing standards, two procedure sources, fact-owned presentation, one-reference submission, and receiving-owned successor boundary while the listed deferred capabilities remain excluded?

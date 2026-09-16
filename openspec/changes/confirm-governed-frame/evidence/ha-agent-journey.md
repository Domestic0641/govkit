# Human Acceptance journey: compact inheritance and conditional requalification

This is the single chronological owner-review surface for the corrected Item 1
interaction. It separates Generated, Diagnostic, Client-observed, and Owner
acceptance evidence. Private runtime paths, thread identities, and machine-home
prefixes are redacted; semantic values, digests, commands, and decisions remain
visible. Human Acceptance 1–3 remains pending.

## 1. Owner input and safe execution basis

- **Owner input:** `Execute`.
- **Diagnostic:** the presiding workflow classified this as BUILD/CHANGE and
  limited delivery to reviewed Tasks 19.1–19.8 at checkpoint
  `ee65b8468a256b23738821539611b4503e7d4c7a`.
- **Diagnostic:** the installed global `osgk` launcher was unavailable while
  this mechanism was being changed. The agent therefore used the documented
  invocation-safety path and read the reliable Governance and workflow sources
  directly. That fallback granted no additional authority.

## 2. Stage 1: ordinary compact inheritance

Command:

```sh
osgk governance.confirm-frame retrieve --change confirm-governed-frame
```

Complete no-change agent-facing output from the deterministic renderer:

```markdown
# Governed-frame inheritance check

- Accepted revision: `1`
- Inheritance available: **yes**
- Binding: matched (`cb791002824a322ed2438292b6b69d5f7a29f0237673f8baae77348cb164b95f`)
- Qualification identity: `ea8ada42a7f95a8f2f600da5fcf3a7fabfe909d57bbbc8baade4c52c8d90ec9e`
- Changed observations: 0
- Checked and unchanged: 8 (`4bc8078fd25aabd794a4446d3f3d9e32300c04e4caacff98f5540b5aeb1b6801`)
- Observation set: `4bc8078fd25aabd794a4446d3f3d9e32300c04e4caacff98f5540b5aeb1b6801`
- Compact packet: `158b170755919a4a53d3c567a5c254c690a078edbd8a40da27b84dcfaaa555f3`

## Decision

Return exactly one decision: `inherit` or `requalify`.

Next command: `osgk governance.confirm-frame decide --decision <file-or-stdin>`
```

- **Generated measurement:** 718 UTF-8 bytes and 54 whitespace-delimited
  words. The frozen comparison bases are the 5,390-byte managed kernel and the
  51,852-byte delivered full packet. The compact result is 86.7% smaller than
  the kernel and 98.6% smaller than the former packet.
- **Diagnostic limitation:** no supported model tokenizer is installed in this
  repository, so this delivery records exact bytes and words and does not label
  an estimate as a model-token count. Human Acceptance can inspect the complete
  text directly.
- **Diagnostic:** the structured `--json` representation contains the same
  accepted revision, binding digest, observation-set digest, unchanged count
  and digest, compact digest, delta list, blockers, and choices. It contains no
  full Governance, schema, accepted record, or unchanged observation values.

Exact decision input:

```json
{
  "decision": "inherit",
  "sourceRevision": 1,
  "compactDigest": "158b170755919a4a53d3c567a5c254c690a078edbd8a40da27b84dcfaaa555f3",
  "observationSetDigest": "4bc8078fd25aabd794a4446d3f3d9e32300c04e4caacff98f5540b5aeb1b6801",
  "bindingDigest": "cb791002824a322ed2438292b6b69d5f7a29f0237673f8baae77348cb164b95f",
  "rationale": "The complete accepted frame remains applicable."
}
```

Command:

```sh
osgk governance.confirm-frame decide --change confirm-governed-frame \
  --decision <REDACTED_PRIVATE_PATH>/inheritance-decision.json
```

Complete successful result in default agent form:

```text
Governed Frame
**Confirmation:** inherited from agent judgment at accepted revision 2
**Target:** confirm-governed-frame (roadmaps/cli-agent-actions#item-1)
**Current action:** change-execute (active)
**Authorized effect:** bounded-mutation
**Authorized sequence:** change-review [retained gate]

Accepted revision: 2. Recover accepted revision 2; do not repeat the decision.
```

An exact replay returns revision 2 with `update.status: exact-retry`. It does
not advance state again. A decision whose observation or compact digest becomes
stale returns `stale-inheritance-decision`; the accepted revision remains 2.

## 3. Delta-only observation cases

Focused checks independently compare every observation by stable ID, value,
presence, typed failure, freshness dependencies, and definition digest. The
agent-facing result includes only the following changed entries and an
unchanged count/digest:

| Current difference | Stage 1 delta kind |
| --- | --- |
| value changed | `changed` |
| new stable ID | `added` |
| prior stable ID absent | `removed` |
| value replaced by typed failure | `newly-unavailable` |
| typed failure replaced by value | `newly-available` |
| typed failure changed | `failure-changed` |
| prior dependencies no longer reusable | `stale` |
| definition/implementation contract digest changed | `definition-changed` |

The independent multi-delta fixture produced six displayed deltas and one
unchanged observation; the unchanged value itself did not enter the Stage 1
view. Missing, unusable, wrong-session, and pre-delta baselines enter Stage 2
or the bounded safe stop instead of silently permitting inheritance.

## 4. Stage 2: full requalification only when needed

Exact decision input:

```json
{
  "decision": "requalify",
  "sourceRevision": 2,
  "compactDigest": "<current compact digest>",
  "observationSetDigest": "<current observation-set digest>",
  "bindingDigest": "<current binding digest>",
  "rationale": "The changed meaning requires complete requalification."
}
```

Command:

```sh
osgk governance.confirm-frame decide --change confirm-governed-frame \
  --decision <REDACTED_PRIVATE_PATH>/requalification-decision.json
```

Complete default descriptor output:

```markdown
# Governed-frame Stage 2 required

Reason: agent-requested-requalification

Read the complete Markdown instructions at:

`<REDACTED_PRIVATE_PATH>/b7fb5f95b5103da45931b47467f3988a191063c5cd143f7a5a873f379fff9b34.packet`

- Bytes: 46277
- SHA-256: `b7fb5f95b5103da45931b47467f3988a191063c5cd143f7a5a873f379fff9b34`
- Accepted revision: 2

After reading the file, submit the section judgment with `osgk governance.confirm-frame submit`.
```

The complete privacy-safe Stage 2 instructional file captured at the execution
checkpoint follows. It is included once. Retry and recovery refer to its
revision and SHA-256 instead of repeating the same 46,277 bytes. Bounded review
subsequently added the qualification-identity digest shown in Stage 1 to the
packet's mechanical metadata and accepted record; the human instructional body
below is unchanged.

<!-- BEGIN COMPLETE STAGE 2 INSTRUCTIONS -->
# Governed-frame Stage 2 requalification

Read this complete file, then submit one section decision for target, current action, and authority.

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
  "contextDigest": "4bf068cc94d23d82c8ddee047f6ba8c9a2bea0107f6cb7615f734dae6304a80a",
  "completionMarker": "OSGK_CONFIRM_FRAME_PACKET_COMPLETE",
  "priorRevision": null
}
```
<!-- OSGK_PACKET_METADATA_END -->

## Procedure

- Stage 1 has already selected requalification or found inheritance mechanically unavailable.
- Interpret the newest owner message already present in the conversation.
- Before development-frame retrieval, handle an ordinary accepted operation under its own contract and handle no-action input read-only; neither uses this submission.
- Stage 2 retrieval has already occurred; do not invoke retrieval again because the included Governance text describes the normal entry path.
- Read this complete packet, its declared schemas, the selected skill, and only the triggered standards before judgment.
- Use observations as current mechanical evidence only; compare the prior record historically and do not treat either as permission.
- Apply every canonical rule to the newest owner message and the current target.
- Submit one complete judgment through standard input or one named file using the submission schemas and exactly one retain, replace, or unresolved decision for every frame section.
- Retain only with a current applicability reason; replace with the complete section; use unresolved when necessary meaning cannot be qualified.
- Stop consequential work when unresolved meaning can affect permission, scope, route, or safety.
- On an uncertain response recover the accepted revision or replay the identical judgment; do not apply an accepted judgment twice.
- Render the returned header before substantive content and render control return from the resulting frame plus fresh observations and the actual disposition.

## Action contract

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
  "procedure": [
    "Stage 1 has already selected requalification or found inheritance mechanically unavailable.",
    "Interpret the newest owner message already present in the conversation.",
    "Before development-frame retrieval, handle an ordinary accepted operation under its own contract and handle no-action input read-only; neither uses this submission.",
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

## Prior accepted record

```json
null
```

## Current observations

```json
[
  {
    "schema": "osgk-observation/v1",
    "definition": "repository.identity",
    "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
    "definitionDigest": "6871df3d1289941f5739c879bcf9a5fe3fd687a815b7bce60ea358a6f749a841",
    "supplier": "git",
    "source": "git rev-parse --show-toplevel",
    "limitation": "Identifies a repository; it does not establish authority or readiness.",
    "freshness": "session-binding",
    "failure": "unknown",
    "applicability": "always",
    "observedAt": "2026-09-16T03:24:05.050Z",
    "dependencies": {
      "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "worktree.identity",
    "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
    "definitionDigest": "93dcfacbe7890c269eea886b47e717569662ac870eb07f195c7bebbc1acefa25",
    "supplier": "git",
    "source": "realpath(repository root)",
    "limitation": "Identifies the canonical worktree only.",
    "freshness": "session-binding",
    "failure": "blocker",
    "applicability": "always",
    "observedAt": "2026-09-16T03:24:05.050Z",
    "dependencies": {
      "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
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
    "observedAt": "2026-09-16T03:24:05.050Z",
    "dependencies": {
      "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "git.head",
    "value": "ee65b8468a256b23738821539611b4503e7d4c7a",
    "definitionDigest": "2677c154c1afbf09135ade9883cad9d71eede67e3746107613501cf9da4e8b81",
    "supplier": "git",
    "source": "git rev-parse HEAD",
    "limitation": "Observed HEAD is distinct from the trusted checkpoint.",
    "freshness": "every-confirmation",
    "failure": "blocker",
    "applicability": "always",
    "observedAt": "2026-09-16T03:24:05.050Z",
    "dependencies": {
      "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "git.changes",
    "value": [
      " M .openspec-kit/bin/governance-confirm-frame.mjs",
      " M .openspec-kit/bin/osgk.mjs",
      " M .openspec-kit/config/agent-actions/governance.confirm-frame.yaml",
      " M .openspec-kit/config/agent-actions/schemas/observation.schema.json",
      " M .openspec-kit/docs/agent-action-runtime.md",
      " M .openspec-kit/lib/agent-action-runtime/contracts.mjs",
      " M .openspec-kit/lib/agent-action-runtime/facts.mjs",
      " M .openspec-kit/lib/agent-action-runtime/interfaces.mjs",
      " M .openspec-kit/lib/agent-action-runtime/packet.mjs",
      " M tests/agent-action-runtime.test.mjs",
      "?? .openspec-kit/config/agent-actions/schemas/inheritance-check.schema.json",
      "?? .openspec-kit/config/agent-actions/schemas/inheritance-decision.schema.json",
      "?? .openspec-kit/lib/agent-action-runtime/inheritance.mjs"
    ],
    "definitionDigest": "9fdad371c4e699070c7a28c63f8fbe29f848d0bdeebc8f50442768b8965acc76",
    "supplier": "git",
    "source": "git status --porcelain=v1 --untracked-files=all",
    "limitation": "Dirt requires semantic attribution; presence alone proves no authority.",
    "freshness": "every-confirmation",
    "failure": "blocker",
    "applicability": "always",
    "observedAt": "2026-09-16T03:24:05.050Z",
    "dependencies": {
      "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "head": "ee65b8468a256b23738821539611b4503e7d4c7a"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "runtime.codex-paseo",
    "value": {
      "status": "supported",
      "codexThread": "<REDACTED_THREAD>",
      "paseoAgent": "<REDACTED_AGENT>"
    },
    "definitionDigest": "7196ab374ddd6ac0ede6e839b44e6c5bbe6987faf0527906d6368cbbca3dd22e",
    "supplier": "environment",
    "source": "CODEX_THREAD_ID and PASEO_AGENT_ID",
    "limitation": "Environment bindings identify only the supported development adapter.",
    "freshness": "every-confirmation",
    "failure": "unsupported",
    "applicability": "always",
    "observedAt": "2026-09-16T03:24:05.050Z",
    "dependencies": {
      "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "session.binding",
    "value": {
      "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "codexThread": "<REDACTED_THREAD>",
      "paseoAgent": "<REDACTED_AGENT>"
    },
    "definitionDigest": "25a2011b8a7dafd4f98097afbf5993f6920952a8f859acb1d231d0b0a8de4e7e",
    "supplier": "caller",
    "source": "current user, repository, worktree, Codex thread, Paseo agent",
    "limitation": "A matching binding permits lookup, not inheritance or authority.",
    "freshness": "every-confirmation",
    "failure": "blocker",
    "applicability": "always",
    "observedAt": "2026-09-16T03:24:05.051Z",
    "dependencies": {
      "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "checkpoint.frame",
    "value": {
      "status": "fact",
      "value": "frame:\n  authority:\n    authorizedEffect: \"read-only\"\n    authorizedSequence: []\n    provenance:\n      - \"owner direction: Approve the two-stage delta-observation plan correction\"\n      - \"trusted delivery checkpoint 9bf88004192a05129fcf8ac6700e8b30871e24a3\"\n    scope: []\n  currentAction:\n    id: \"plan-review\"\n    status: \"active\"\n  schema: \"osgk-governed-frame/v2\"\n  target:\n    identity: \"confirm-governed-frame\"\n    roadmap: \"roadmaps/cli-agent-actions#item-1\"\nschema: \"osgk-governed-frame-snapshot/v1\"\n"
    },
    "definitionDigest": "54e68b067302f5c42ab744ebeb8086cacab7a28212971ffc55e44d09e75e3a05",
    "supplier": "git",
    "source": "git show observed HEAD root governed-frame snapshot",
    "limitation": "File presence associates committed content only; it authenticates no governed event.",
    "freshness": "head-bound",
    "failure": "qualified-absence",
    "applicability": "always",
    "observedAt": "2026-09-16T03:24:05.051Z",
    "dependencies": {
      "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "head": "ee65b8468a256b23738821539611b4503e7d4c7a"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "openspec.runtime",
    "value": {
      "executable": "<REDACTED_HOME>/.hermes/node/lib/node_modules/@fission-ai/openspec/bin/openspec.js",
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
    "observedAt": "2026-09-16T03:24:13.864Z",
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
    "observedAt": "2026-09-16T03:24:13.865Z",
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
    "observedAt": "2026-09-16T03:24:13.865Z",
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
      "root": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame/openspec/changes/confirm-governed-frame",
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
    "observedAt": "2026-09-16T03:24:13.865Z",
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
    "observedAt": "2026-09-16T03:24:13.865Z",
    "dependencies": {
      "change": "confirm-governed-frame"
    }
  },
  {
    "schema": "osgk-observation/v1",
    "definition": "plan.progress",
    "value": {
      "total": 114,
      "complete": 106,
      "remaining": 8,
      "state": "ready"
    },
    "definitionDigest": "475e1cf8cb24c46b0bae09db36f23432e96b61e1a790d4d6f520ba5da932c880",
    "supplier": "openspec-apply",
    "source": "Apply task progress",
    "limitation": "Task state is not proof review or acceptance.",
    "freshness": "invocation",
    "failure": "unknown",
    "applicability": "openspec-change",
    "observedAt": "2026-09-16T03:24:13.865Z",
    "dependencies": {
      "change": "confirm-governed-frame"
    }
  }
]
```

## Applicable governing instructions

### governance.frame-definition

Source: `.openspec-kit/GOVERNANCE.md` · applicability: `always` · SHA-256: `3e2a3f2348c137aa9fa391feebd66c65031d0a393a2302355f685ca476b952e8`

## Understand the governed frame

A **governed frame** is the verified snapshot of the work, its current
position, and the agent's authority. Keep it visible and reconstructable from
durable records. Do not create hidden session state, a controller, or a
lifecycle database.

The governed frame contains only these semantic fields:

- **Target:** Exact objective, OpenSpec change, documentation surface, or
  prompt-driven subject, plus its optional qualified roadmap relationship. The
  owner message proposes it; the selected artifact or action skill verifies it.
- **Authority:** Current permission: read-only assessment, bounded mutation,
  exact correction, or exact sequence. Authority is the sole owner of current
  permission and prospective or pre-authorized sequences, including retained
  gates, conditions, required returns, stops, exclusions, pauses, revocations,
  and provenance. Use current Direction and durable approval or decision records.
Mechanical observations, compatibility projections, session status, history,
and generic validity data stay outside the frame. Approved scope comes from
authority. Current observations and packet identity support applicability but
never become another semantic owner.

The live session record separately owns outstanding owner decisions, current
blockers, the recommended next action, and the control-return reason. If one of
those values limits permission, reflect that restriction in authority or its
canonical durable owner.

Lifecycle position or gate, current phase, operating mode, approved scope,
trusted checkpoint, and an Authorized sequence shown to current consumers form
the qualified compatibility projection. The sequence is projected from
authority; these fields are not another writable authority or status source.
OpenSpec status, tasks, evidence, review records, checkpoints, the qualified
target, and roadmap relationships support their qualification. Only the current
conversation enters a phase, and observed HEAD remains distinct from the trusted
checkpoint.

Roadmaps, OpenSpec artifacts, support records, owner decisions, and Git
checkpoints provide evidence for the frame. They never activate a phase,
approve an action, or authorize mutation by themselves.

Prefer each field's named authoritative source over summaries or remembered
state. Current owner Direction replaces earlier authority only for its exact
qualified result. If authoritative sources conflict, mark the field
conflicting and requalify it through the current lifecycle owner; do not route
or mutate from that field.

### governance.frame-and-route

Source: `.openspec-kit/GOVERNANCE.md` · applicability: `always` · SHA-256: `254ce99666a1e235ebad10e99393a4257069f747ba9c65c353f99324741d7d85`

## Establish the frame once and process later messages within it

Complete the procedure below for the first message about a target or when a
requalification trigger occurs. For a related later message, classify it,
preserve every reliable frame field, and perform only the qualification,
authority, action, or stop steps it requires.

After this contract establishes or requalifies a complete reliable frame, use
the managed `AGENTS.md` kernel for the related continuation cases it names.
Do not reread this contract merely to resume already-authorized in-phase work,
apply an exact recorded owner decision, or route the owner's separate request
for the exact next lifecycle action recorded by the current gate or authorized
sequence. Frame reuse preserves qualified facts; by itself it never supplies
missing approval, invokes a skill, enters a phase, or skips that skill's exact
gate.

When work modifies or migrates a governed task, transition, CLI, or this
confirmation path, bypass the affected mechanism and consult the known root or
last-reliable Governance, skill, standard, and workflow records directly. For
an unaffected installed dispatcher, `--safety` may point to an action-declared
qualified Markdown fallback without using candidate frame, result, or renderer
state. The dispatcher validates only containment, ordinary non-link file type,
and readability; it grants no authority. An unavailable or unqualified
fallback returns `safety-fallback-unavailable` and never falls through to the
candidate action. Resume ordinary confirmation only after reviewed delivery,
applicable Human Acceptance, and an explicit scoped owner decision. This rule
adds no persistent mode, restoration configuration, controller, or registry.

On the supported Codex-through-Paseo development path, first classify the
newest input. An ordinary accepted operation or no-action Question/Feedback
continues read-only under its own contract without development-frame retrieval
or submission. For BUILD/CHANGE, and only when the full-Governance exception
above does not apply, the agent invokes `osgk governance.confirm-frame
retrieve` at the beginning of the governed response.
The command returns a private packet-file descriptor; the agent reads that file
and submission verifies its bytes, digest, manifest, and completion marker
mechanically. The packet includes each applicable bounded canonical rule with
its source identity. The agent interprets the newest owner message already
present in the conversation and submits one `retain`, `replace`, or `unresolved` decision for every frame
section. Retention requires a current applicability reason; replacement supplies
the complete section; relevant unresolved meaning stops consequential work. The
agent places the returned text beginning
`Governed Frame` before substantive response content. If permission is
materially ambiguous, ask the owner rather than guessing. If the
agent observes steering, new owner input, or contradictory consequential
evidence during the response, it reconfirms the affected meaning before
relying on it. This duty does not claim automatic host-level newest-message
detection. Missing or unsupported temporary state returns to reconstruction or
an explicit stop. Recover an accepted revision or replay the identical judgment
after an uncertain response; do not apply the judgment twice. Persisted state,
command success, and rendered text never grant authority.

### 1. Identify the message and apparent target

Identify the message's operative meaning, apparent target, and focus before
comparing it with an existing frame. The target remains provisional until
relevant evidence or the requested skill verifies it.

Interpret input by what it asks for:

- **Question:** asks for explanation, inspection, analysis, or status. It is
  read-only unless the same message also contains clear Direction.
- **Feedback:** supplies an observation, concern, suggestion, possible defect,
  or alternative. It requests assessment and grants no mutation authority.
- **Direction:** states a desired result, chosen option, correction, approval,
  or requested action. It may authorize mutation only after materiality,
  consequence, scope, permission, and safety checks cover the exact result.

Approval, Decision, Phase request, Correction, and Sequence are Direction
subtypes. None bypasses qualification or grants authority beyond its exact
target, result, and effects.

Before looking for or reconstructing a governed frame, the agent classifies
any requested action as BUILD/CHANGE or OPERATE; the user need only state the
requested outcome. BUILD/CHANGE requires changing source,
architecture, governed behavior, defining configuration, specifications, agent
or workflow definitions, governing operational policy, or deployment contract;
continue through steps 2–7. OPERATE is ordinary use of an already accepted
project capability under its project-owned operational contract, even when it
changes project data or operational state, calls an API, sends an intended
notification, or produces output. OPERATE creates no Governance Kit frame,
phase, or development mode. Stop this procedure and use the project's own
authority, safety, and external-effect rules. The classification grants no
permission. If the operation cannot complete without changing its contract,
reclassify it as BUILD/CHANGE before mutation.

When a Question or Feedback proposes no action, do not force it into either
class. Continue read-only handling against the relevant governed frame when
one applies.

For example, “Could Package X simplify this?” is Feedback unless it clearly
directs adoption. “Replace the approved mechanism with Package X” is
Direction, but its plan and delivery effects must be reconciled before
mutation.

### 2. Find the current visible frame

Start with the conversation's latest complete declaration or footer. Use
durable records to verify or reconstruct its facts.

- If no visible reliable frame exists, build one in step 3.
- If the target or focus differs, reconstruct the frame around the new
  apparent target before judging the request.
- For the same unfinished phase, preserve that phase provisionally while
  checking for a requalification trigger.
- Otherwise, do not infer a phase from repository status or earlier unrelated
  work.

### 3. Preserve, reconstruct, or requalify the frame

Preserve the frame only when its target, lifecycle position,
[protected plan meaning](standards/review-and-response.md#key-terms),
authority, scope, risk, consequences, and checkpoint remain reliable.

Fully reconstruct or requalify it when:

- no reliable frame exists;
- the target or focus changes;
- the lifecycle position or gate changes unexpectedly or outside the recorded
  next action or authorized sequence;
- protected approved-plan meaning may change;
- authority, scope, risk, or consequences expand materially;
- an outstanding decision is resolved or replaced without a previously
  qualified exact option and return route; or
- repository drift makes the trusted checkpoint unreliable.

Use the sources in [Understand the governed frame](#understand-the-governed-frame).
Mark an unknown field as unknown; do not invent it. Read only enough to make
the frame reliable. The action-specific skill performs later exact checks.

For a related turn with no trigger, keep the verified field values. A related
Question remains read-only in the current phase; related Feedback is assessed
there; related Direction still passes steps 4 through 7.

### 4. Determine the mode and current lifecycle owner

For BUILD/CHANGE and related governed read-only handling, use one mode:

- **Prompt-driven:** Work outside a formally entered or continued phase,
  including questions, inspections, explanations, and small direct edits.
- **Change-driven:** One qualified standalone OpenSpec change without an
  approved roadmap relationship.
- **Roadmap-driven:** Roadmap development or any qualified change durably
  linked to an approved roadmap item.

Identify the workflow that owns the verified lifecycle position:

- Multi-change objective or strategic correction: Roadmap Develop.
- No plan or incomplete first plan: Change Initiate, including related input.
- Complete pre-execution plan: Plan Review for independent assessment, Change
  Update for correction, or Change Execute for approved delivery.
- Active unfinished execution: Change Execute. Preserve related input there;
  send plan-changing input to Plan Review Stage 2 for assessment, then route
  an authorized correction through Change Update and back to Plan Review.
  Resume only after the corrected plan is stable.
- Completed execution awaiting review: Change Review; Change Execute only for
  an exact authorized within-plan remediation.
- Passing review with acceptance outstanding: Change Review.
- Reviewed and explicitly accepted delivery: Change Complete.
- Standalone documentation assessment or behavior-preserving update: Manage
  Documentation. Active-change documentation stays with that lifecycle owner.
- Work outside these governed positions: prompt-driven handling or the
  separately qualified owner named by the applicable standard.

This map identifies a broad owner. It does not prove that a requested skill's
exact prerequisites pass.

### 5. Prequalify a requested skill

Run this step when Direction requests a governed skill or lifecycle action,
after steps 1 through 4 produce a reliable frame. If the current reliable
frame already records that skill as the exact next lifecycle action and its
projection below is unchanged, the route is already prequalified; invoke the
skill for its full gate without repeating this contract. If the projection has
changed, requalify before invoking it.

Project only these confirmed frame fields:

- target;
- lifecycle position or gate;
- current phase;
- mode;
- apparent authority; and
- trusted checkpoint.

Compare that projection with the requested skill's broad purpose and lifecycle
entry position in step 4. Current phase alone never decides compatibility.

The request is **clearly incompatible** only when the projection proves a
contradiction, for example:

- the requested skill targets different work and the frame has not yet been
  requalified around it;
- the lifecycle position excludes the action, such as active unfinished
  execution paired with Change Complete;
- the mode conflicts with the target, such as Roadmap Develop for a bounded
  implementation correction with no strategic effect;
- invoking the skill would bypass the current lifecycle owner or a retained
  gate; or
- the trusted checkpoint proves that the request refers to a superseded
  result and requalification has not resolved it.

When a contradiction is proven, reject or redirect before invoking the skill
and state the conflicting field and eligible owner or missing requalification.
Otherwise, including when an exact fact remains unknown, invoke the skill as a
candidate for its full eligibility check. A complete pre-execution plan, for
example, may be broadly compatible with Change Execute before dependency or
overlap checks.

Coarse prequalification performs no independent discovery. The requested
skill owns exact OpenSpec status, artifacts, prerequisites, paths, evidence
dependencies, overlap, safety, approval, and eligibility. Candidacy enters no
phase, proves no eligibility, approves nothing, and grants no mutation.

### 6. Determine what authority permits

[Protected meaning](standards/review-and-response.md#key-terms) is settled
consequential intent and constraints recovered from authoritative roadmaps,
stable plans, accepted specifications, and recorded owner decisions or
accepted dispositions. A finding remains advisory until accepted or
incorporated, and delivery evidence does not silently redefine intent. A
within-plan correction preserves protected meaning without an important new
effect. The [review and response standard](standards/review-and-response.md#stage-2--assess-decide-and-route)
defines the complete impact-reconciliation method.

Apply these authority rules:

- Approval covers only the qualified target, result, paths or areas, effects,
  and sequence.
- A skill defines procedure; it does not grant permission.
- Question and Feedback never authorize mutation by themselves.
- Direction authorizes only the smallest qualified result it clearly states.
- Approval for an exact result covers required corrections within the listed
  files or areas and directly related rules, including coherent planning
  corrections and evidence invalidated by them.
- Direct mutation is allowed only when the result is clear, it is a
  within-plan correction, it adds no material consequence, the current
  qualified phase owns the affected surface, current approval covers the exact
  path and effect, and ordinary overlap and safety checks pass.
- A possible change to settled consequential plan meaning triggers the shared
  correction procedure before mutation.
- Request a new owner decision when a correction creates another result,
  expands beyond approved paths or directly related rules, importantly changes
  behavior, architecture, permissions, risk, destructive or external effects,
  or exposes another unresolved consequential choice.

One exact Direction may authorize a declared sequence across qualified
planning and delivery steps. Do not repeat the approval while no new material
choice, risk, effect, or scope appears and every retained gate passes.

### 7. Declare the complete state before mutation

After exact skill qualification and before state-changing work, emit this
declaration. For a prompt-driven direct mutation, emit it after repository
instructions and applicable standards establish scope, permission, overlap,
safety, and evidence needs. Render it as the point-form list below, with every
field on its own line; do not collapse the fields into a prose paragraph.

- **Phase:** `<current phase; None outside a formal phase>`
- **Lifecycle position / gate:** `<current lifecycle position or gate>`
- **Approval evidence:** `<exact owner instruction, approved artifact, or recorded approval>`
- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`
- **Change / roadmap:** `<selected change or roadmap item; None when none>`
- **Approved scope:** `<authorized effects and exact paths or areas>`
- **Checkpoint / commit:** `<trusted starting checkpoint and current status>`

This is the complete required declaration surface; preserve the frame's other
values in the conversation and durable records. The declaration establishes or
requalifies the visible frame but does not enter a phase, approve work, qualify
a skill, or authorize mutation. Owner Direction and the qualifying workflow
supply those facts.

Use exactly this point-form Markdown presentation: one bullet per field, bold
labels, the listed order, and one lifecycle-specific value per line. Do not
replace it with prose or a comma-separated summary. A declaration includes
`Approved scope`; the final footer omits `Approved scope`, adds `Next
recommended action`, and keeps `Control returned because` as a separate line.

Lifecycle phases are `planning`, `update`, `execution`, `review`, and
`completion`; Roadmap Develop reports `roadmap development`. Supporting
actions may use `Phase: None`. Upstream Apply, Verify, Sync, Archive, Explore,
and Update create no Governance Kit phase; embedded Change Update retains its
parent phase.

### 8. Perform the selected action

Follow the selected skill and only its qualified scope:

- [Roadmap Develop](../.agents/skills/osgk-roadmap-develop/SKILL.md)
- [Change Initiate](../.agents/skills/osgk-change-initiate/SKILL.md)
- [Plan Review](../.agents/skills/osgk-plan-review/SKILL.md)
- [Change Update](../.agents/skills/osgk-change-update/SKILL.md)
- [Change Execute](../.agents/skills/osgk-change-execute/SKILL.md)
- [Change Review](../.agents/skills/osgk-change-review/SKILL.md)
- [Change Complete](../.agents/skills/osgk-change-complete/SKILL.md)
- [Manage Documentation](../.agents/skills/osgk-manage-documentation/SKILL.md)

Every selected skill reads root `AGENTS.md`. It reads this complete contract
when the managed kernel requires it; otherwise it inherits the reliable frame
and reads its task-specific artifacts, standards, and evidence. If exact skill
inputs contradict an inherited field, stop frame reuse and return to
requalification before mutation.

For a qualified prompt-driven direct action, follow repository instructions
and applicable standards, mutate only the declared scope, and retain
`Phase: None`. Use Change Initiate for durable core, public, architectural,
integration, migration, or security outcomes and Roadmap Develop for
multi-change strategy. Prompt-driven work is not a planning bypass.

Apply linked standards when needed. Keep exact skill qualification, artifact
mechanics, correction analysis, overlap, and checkpoint procedures with their
owners.

### 9. Continue or stop

Continue while safe approved work remains. A task, routine checkpoint, or
uncertainty resolvable by authorized inspection is not a stop.

An automatic mutation-to-review handoff is not a control-return point. After
the mutation owner creates its working commit and frozen scope packet, its
mutation phase ends and the presiding agent immediately enters the owning
review's Preflight in the same turn. No additional owner invocation or prompt
is required. The mutation workflow does not select Stage 1 mode, launch a
reviewer, perform review, or certify the result; the owning review does that
only after its own gate passes.

Return control only when:

- **Complete:** The whole authorized action is finished and no in-scope work
  remains.
- **Approval required:** One named owner permission or material decision is
  the remaining condition.
- **Blocked:** A concrete safety, access, external-state, or inseparable
  overlap condition prevents progress and no safe in-scope action can resolve
  it.

Do not expand scope, switch lifecycle owners, begin an unapproved next action,
push, publish, deploy, perform destructive recovery, or alter unrelated work.
Use the [operations standard](standards/operations-and-handoffs.md) for
overlap, explicit-path checkpoints, durable records, and detailed handoffs.

### 10. Return control with the visible frame

#### Handoff and final footer

Give the detailed handoff required by the selected skill and Operations
standard. Then add one thematic break and this concise footer:

- **Phase:** `<current phase; None outside a formal phase>`
- **Lifecycle position / gate:** `<current lifecycle position or gate>`
- **Approval evidence:** `<concise instruction or approval reference>`
- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`
- **Change / roadmap:** `<selected target; None when none>`
- **Branch:** `<exact current branch name | none (detached HEAD at <commit>) | not applicable outside Git>`
- **Checkpoint / commit:** `<trusted checkpoint and remaining dirt>`
- **Next recommended action:** `<one eligible next action; None when none>`

Then add:

`**Control returned because:** <Complete | Approval required | Blocked> — <concrete reason>.`

The sole presentation exception is a qualified governed-agent-first final
response used wholly as an owner-operated external-agent handoff under
Operations' shared external-advisory procedure. After Operations successfully
publishes and verifies the exact outbound checkpoint, that final response
contains only the prescribed external-handoff heading, read-only authority
statement, brief handoff, and end marker. Transient progress updates may
precede it only when higher-priority runtime instructions require them. The
final response contains no ordinary Governance footer, owner-only commentary,
or instruction to extract part of the response. This changes presentation
only; it omits no qualification and grants no authority.

On the supported Codex-through-Paseo path, obtain fresh workspace observations,
supply the qualified frame and control-return disposition to the deterministic
renderer, and place its exact footer in the assistant response. CLI or TUI
display is not response-placement proof.

The footer omits `Approved scope`. Re-read the branch at control return and
report location only; it supplies neither authority nor checkpoint trust. Keep
each value and the control-return reason to one concise line. The footer
activates no phase, qualifies no skill, approves nothing, and grants no mutation.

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

## Submission contract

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
      "sha256": "232c88565081a63b166e9b61544e6c124df81dacaf88da26a22629f0be41d6a4"
    },
    ".openspec-kit/config/agent-actions/schemas/observation.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/observation.schema.json",
      "sha256": "432ff540df377bb8734c90ef2ec8d48fe9c07083f31c50ec0c3f2ab5c784c044"
    },
    ".openspec-kit/config/agent-actions/schemas/record.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/record.schema.json",
      "sha256": "d9a39bf3c9c04934357cadbe01fe2bf8c8e7fb6ac98c175e8e8b796cfaae6961"
    },
    ".openspec-kit/config/agent-actions/schemas/session-status.schema.json": {
      "path": ".openspec-kit/config/agent-actions/schemas/session-status.schema.json",
      "sha256": "10ec191a5b20438f1899d6785f665d535e9455e190d9976b07e3ac1e358257fd"
    }
  }
}
```

OSGK_CONFIRM_FRAME_PACKET_COMPLETE

<!-- END COMPLETE STAGE 2 INSTRUCTIONS -->

## 5. Stage 2 judgment, result, and rendering

The agent reads the complete file above, applies the included governing rules,
and submits exactly one `retain`, `replace`, or `unresolved` decision for each
of `target`, `currentAction`, and `authority`. Submission rechecks the path,
bytes, SHA-256, marker, manifest, action contract, source revision, and freshly
assembled context digest before accepting semantic content.

A successful submission persists the accepted record before returning its
revision and recovery instruction. The returned `Governed Frame` header is
placed before substantive assistant content. An unresolved result is
non-admitted, names the exact owner decision, permits only stated read-only
continuation, and leaves the accepted revision unchanged.

## 6. Recovery, mismatch, safety, checkpoint, and footer

- **Generated:** exact Stage 1 replay returns the existing accepted revision.
- **Generated:** `recover --revision <n>` returns the byte-identical historical
  accepted record and rendering by revision; present reliance still requires a
  fresh Stage 1 check.
- **Generated:** stale revision, changed observation digest, changed binding,
  changed packet bytes, changed schema/rule identity, foreign packet path, and
  incomplete section judgment fail without replacing the prior record.
- **Generated:** invocation-scoped `--safety` bypasses candidate state and
  rendering; an unusable fallback returns `safety-fallback-unavailable` without
  candidate fallthrough.
- **Diagnostic:** the governed checkpoint writes only the transitional snapshot
  schema plus the exact v2 frame, commits it in scope, and verifies the exact
  Git blob. File presence alone proves neither authority nor acceptance.
- **Client-observed: pending:** placement of the returned header before
  substantive content and the final footer in the Paseo client.
- **Owner acceptance: pending:** HA1 reduction in reconstruction burden, HA2
  recovery/limits comprehension, and HA3 Governance/fact migration approval.

The control-return footer is rendered from the accepted frame, fresh workspace
observations, and the actual disposition. It is not stored authority. Human
Acceptance will inspect its exact client placement after independent Change
Review finds the corrected delivery technically stable.
